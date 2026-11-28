import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
const root='dist';
const resources=join(root,'resources');
await mkdir(resources,{recursive:true});
const source=join(resources,'fitness46-icon.png');
for(const size of [192,512]) await sharp(source).resize(size,size,{fit:'contain',background:'#f8f5fb'}).png().toFile(join(resources,'icon-'+size+'.png'));
async function walk(dir){const entries=await readdir(dir,{withFileTypes:true});const out=[];for(const e of entries){const p=join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else out.push(p);}return out;}
const files=await walk(root);
for(const path of files.filter(p=>p.endsWith('.png')&&!/icon-(192|512)\.png$/.test(p))){const original=await readFile(path);const optimized=await sharp(original).resize({width:1200,height:1200,fit:'inside',withoutEnlargement:true}).png({compressionLevel:9,palette:true,quality:90}).toBuffer();if(optimized.length<original.length)await writeFile(path,optimized);}
const all=await walk(root);
const isOcr=p=>p.split('\\').join('/').startsWith(root+'/ocr/');
const paths=all.filter(p=>/\.(html|js|css|png|webp|jpg|jpeg|svg|json|woff2?)$/.test(p)&&!p.endsWith('/sw.js')&&!isOcr(p)).sort();
const ocrHash=createHash('sha256');for(const p of all.filter(isOcr).sort())ocrHash.update(p).update(await readFile(p));
const ocrCache='anafitness-ocr-'+ocrHash.digest('hex').slice(0,12);
const hash=createHash('sha256');for(const p of paths)hash.update(p).update(await readFile(p));
const version=hash.digest('hex').slice(0,16);
const urls=paths.map(p=>'/'+p.slice(root.length+1).replaceAll('\\','/'));
const sw=`const CACHE='anafitness-static-${version}';
const OCR_CACHE='${ocrCache}';
const ASSETS=${JSON.stringify(urls)};
self.addEventListener('message',event=>{if(event.data==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('anafitness-static-')&&k!==CACHE)||(k.startsWith('anafitness-ocr-')&&k!==OCR_CACHE)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.open(CACHE).then(c=>c.match('/index.html'))));return;}
 if(url.pathname.startsWith('/ocr/')){event.respondWith(caches.open(OCR_CACHE).then(c=>c.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok)c.put(req,res.clone());return res;}))));return;}
 if(ASSETS.includes(url.pathname))event.respondWith(caches.open(CACHE).then(c=>c.match(url.pathname)).then(r=>r||fetch(req)));
});`;
await writeFile(join(root,'sw.js'),sw);
