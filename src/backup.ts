export const STORAGE_KEY = 'fitness46-ana-tassi-v1';
const prefix = STORAGE_KEY + '-backup-';
const exportKey = STORAGE_KEY + '-last-export';
const stamp = () => { const d = new Date(); return String(d.getFullYear()) + String(d.getMonth()+1).padStart(2,'0') + String(d.getDate()).padStart(2,'0'); };
const obj = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v);
export function validateState(v: unknown): v is Record<string, unknown> & {profile: Record<string, unknown> & {name: string}} {
 return obj(v) && obj(v.profile) && typeof v.profile.name === 'string' &&
 ['workouts','measurements','meals','notes','plan'].every(k=>Array.isArray(v[k])) &&
 obj(v.weekChecks) && ['exerciseEdits','extraExercises','weekRestDays','anaPreviousWeekBackup'].every(k=>v[k]===undefined||obj(v[k])) &&
 ['healthMetrics','lipedemaLogs','loadLog'].every(k=>v[k]===undefined||Array.isArray(v[k]));
}
export function parseImportedBackup(text: string) {
 const data: unknown = JSON.parse(text);
 if(!validateState(data))throw new Error('Formato de backup AnaFitness inválido.');
 return data;
}
export function loadStoredState() {
 const raw=localStorage.getItem(STORAGE_KEY);
 if(raw===null)return null;
 const data: unknown=JSON.parse(raw);
 if(!validateState(data))throw new Error('Formato dos dados existentes inválido.');
 return data;
}
export function backup(reason?: 'import'|'migration') {
 const raw=localStorage.getItem(STORAGE_KEY);
 if(raw===null)return;
 const key=prefix+stamp()+(reason?'-'+reason+'-'+Date.now():'');
 if(localStorage.getItem(key)===null) {
  localStorage.setItem(key,raw);
  if(localStorage.getItem(key)!==raw)throw new Error('Falha na verificação do backup.');
 }
}
export function saveStoredState(state: unknown) {
 if(!validateState(state))throw new Error('Formato dos novos dados inválido.');
 loadStoredState();
 backup();
 localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
}
function download(raw:string,name:string) {
 const url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download=name;
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function exportBackup(state:unknown) {
 download(JSON.stringify(state,null,2),'fitness46-ana-backup-'+stamp()+'.json');
}
export function exportOriginalData() {
 const raw=localStorage.getItem(STORAGE_KEY);
 if(raw===null)throw new Error('Nenhum dado original encontrado.');
 download(raw,'fitness46-ana-original-'+stamp()+'.json');
}
export function confirmBackupExport(){localStorage.setItem(exportKey,new Date().toISOString());}
export function shouldRemindBackup(){
 try {const raw=localStorage.getItem(exportKey);const t=raw?Date.parse(raw):NaN;return !Number.isFinite(t)||t>Date.now()||Date.now()-t>=30*86400000;}catch{return true;}
}
export function getLastExportDate(){
 try {const raw=localStorage.getItem(exportKey);const t=raw?Date.parse(raw):NaN;return Number.isFinite(t)?new Date(t).toLocaleDateString('pt-BR'):'Nenhuma exportação confirmada.';}catch{return 'Data indisponível.';}
}

export function availableBackups() {
 try {
  return Array.from({length:localStorage.length},(_,i)=>localStorage.key(i) ?? '')
    .filter(key=>backupKey(key))
    .sort((a,b)=>b.localeCompare(a));
 } catch { return []; }
}
function backupKey(key:string) {
 return key.startsWith(prefix) && /^\d{8}(?:-(?:import|migration)-\d+)?$/.test(key.slice(prefix.length));
}
export function exportLocalCopy(key:string) {
 if (!backupKey(key)) throw new Error('Cópia inválida.');
 const raw=localStorage.getItem(key);
 if (raw === null) throw new Error('Cópia indisponível neste aparelho.');
 download(raw, 'anafitness-' + key.slice(prefix.length) + '.json');
}
