import {state} from './state';
import {esc} from './utils';
import {planForDay,getSelectedDay,editKey} from './planState';
import {notify} from './feedback';

const awarenessPrompts=[
'Como pode melhorar ainda mais?','O que mais é possível hoje?','Corpo, o que você gostaria de fazer hoje?','Que contribuição posso ser para o meu corpo hoje?','E se cuidar do meu corpo pudesse ser leve e prazeroso?','Que possibilidades ainda não considerei?','O que posso escolher hoje que contribuirá para o meu bem-estar?','Que movimento me traz alegria?','Como posso respeitar meu ritmo hoje?','O que posso celebrar no meu progresso?','E se eu não precisasse me comparar?','Que escolha me aproxima do bem-estar?','Como posso acolher meu corpo como ele está?','O que posso fazer com mais presença?','Que pequena escolha faz sentido agora?','Como posso reconhecer minha força?','O que meu corpo está me comunicando?','Que espaço posso criar para descansar?','Como posso aproveitar este momento?','E se a constância fosse mais importante que a perfeição?'];
const awarenessStarts=['Que possibilidade encontro','Que escolha posso fazer','Como posso cultivar','O que posso descobrir','Que espaço posso abrir','Como posso trazer','Que contribuição posso oferecer','O que posso experimentar','Como posso reconhecer','Que atitude posso escolher'];
const awarenessEnds=['ao me movimentar com presença?','para respeitar meu ritmo?','ao cuidar do meu corpo?','para acolher meus limites?','durante meu treino de hoje?','para valorizar pequenas conquistas?','ao reservar tempo para descansar?','para tornar minha rotina mais prazerosa?'];
const awarenessBank=[...awarenessPrompts,...awarenessStarts.flatMap(a=>awarenessEnds.map(b=>a+' '+b))];
const awarenessKey='ana-awareness-v1';
type AwarenessPrefs={enabled:boolean;favorites:string[];custom:string[]};
let awareness:AwarenessPrefs={enabled:true,favorites:[],custom:[]};
try{const raw=JSON.parse(localStorage.getItem(awarenessKey)||'null');if(raw&&Array.isArray(raw.favorites)&&Array.isArray(raw.custom))awareness={enabled:raw.enabled!==false,favorites:raw.favorites.filter((x:unknown)=>typeof x==='string'),custom:raw.custom.filter((x:unknown)=>typeof x==='string')};}catch{}
const storeAwareness=()=>{try{localStorage.setItem(awarenessKey,JSON.stringify(awareness));}catch{notify('Não foi possível salvar a preferência neste dispositivo.');}};
let awarenessOffset=0;
export function awarenessCard(v:HTMLElement){
 if(!awareness.enabled)return;
 const bank=[...awarenessBank,...awareness.custom];
 const now=new Date();const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
 const completed=planForDay(getSelectedDay()).every((_,i)=>state.weekChecks[editKey(getSelectedDay(),i)]);
 const contextual=completed?'Como posso celebrar o cuidado que tive comigo hoje?':state.tab==='hoje'&&v.querySelector('[data-hoje-set]')?'Que escolha respeita meu corpo nesta série?':'';
 const phrase=contextual&&awarenessOffset===0?contextual:bank[(day+awarenessOffset)%bank.length];
 const card=document.createElement('aside');card.className='card';card.style.cssText='background:#f5eff9;border:1px solid #e6d9ef;padding:10px 14px;margin:8px 0';
 card.innerHTML='<p style="margin:6px 0;color:#674481;font-style:italic">'+esc(phrase)+'</p><details><summary>Inspiração</summary><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="button ghost" data-awareness-next>Outra inspiração</button><button class="button ghost" data-awareness-fav>'+ (awareness.favorites.includes(phrase)?'♥ Favorita':'♡ Favoritar')+'</button></div></details>';
 card.querySelector('[data-awareness-next]')?.addEventListener('click',()=>{awarenessOffset++;card.remove();awarenessCard(v);});
 card.querySelector('[data-awareness-fav]')?.addEventListener('click',()=>{awareness.favorites=awareness.favorites.includes(phrase)?awareness.favorites.filter(x=>x!==phrase):[...awareness.favorites,phrase];storeAwareness();card.remove();awarenessCard(v);});
 v.appendChild(card);
}
export function awarenessSettings(v:HTMLElement){
 v.innerHTML='<section class="card"><h2>Consciência em Movimento</h2><p>Perguntas de reflexão inspiradas no Access Consciousness e textos originais. Não são orientações terapêuticas.</p><label><input id="aw-enabled" type="checkbox" '+(awareness.enabled?'checked':'')+'> Mostrar inspirações no treino</label><form id="aw-custom"><label>Minha frase<input name="phrase" maxlength="240" required></label><button class="button">Adicionar frase</button></form><h3>Favoritas</h3>'+awareness.favorites.map(x=>'<p>'+esc(x)+'</p>').join('')+'<h3>Minhas frases</h3>'+awareness.custom.map(x=>'<p>'+esc(x)+'</p>').join('')+'<small>Preferências guardadas neste dispositivo.</small></section>';
 v.querySelector<HTMLInputElement>('#aw-enabled')!.onchange=e=>{awareness.enabled=(e.target as HTMLInputElement).checked;storeAwareness();};
 v.querySelector<HTMLFormElement>('#aw-custom')!.onsubmit=e=>{e.preventDefault();const phrase=String(new FormData(e.currentTarget as HTMLFormElement).get('phrase')||'').trim();if(phrase&&!awareness.custom.includes(phrase)){awareness.custom.push(phrase);storeAwareness();}awarenessSettings(v);};
}
