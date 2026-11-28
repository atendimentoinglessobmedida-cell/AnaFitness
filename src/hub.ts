import {state,save} from './state';
import {esc} from './utils';
import {newExtraId} from './migrations';
import {planForDay,extraKey,todayPlan} from './planState';
import {notify} from './feedback';
import {normLibrary} from './library';

const CARDIO_CATS=[["Corrida leve","corrida leve esteira guiada",30],["Perda de gordura","caminhada corrida moderada esteira",30],["Treino de 5 km","treino corrida 5 km esteira",30],["Melhorar o pace","treino ritmo tempo run esteira",25],["Preparação 10 km","treino corrida 10 km resistência",40],["HIIT e intervalados","treino intervalado esteira",25],["Bike Indoor","bike indoor baixo impacto",30],["Spinning","aula spinning bicicleta ergométrica",30]], COMPLEMENT_CATS=[["Funcional","treino funcional baixo impacto",15,[["Agachamento livre","3×12"],["Step-up","2×12"],["Flexão inclinada","2×12"]]],["Pilates","pilates estabilidade",15,[["Ponte de glúteos","3×12"],["Hundred adaptado","2×30 s"],["Clam shell","2×12"]]],["Yoga","yoga suave",15,[["Gato-vaca","2×10"],["Postura da criança","2×30 s"]]],["Alongamento","alongamento corpo inteiro",10,[["Alongamento de panturrilha","2×30 s"],["Alongamento peitoral","2×30 s"]]],["Core","treino core estabilidade",10,[["Dead bug","3×12"],["Bird dog","3×12"],["Prancha","3×30 s"]]],["Mobilidade e recuperação","mobilidade corpo inteiro",10,[["Rotação torácica","2×10"],["Mobilidade de tornozelo","2×12"]]]];

type HubRow=[string,string,number, [string,string][]?];
let hubChoice='';
export function renderHub(v:HTMLElement,complement:boolean,render:()=>void){
 const cats=(complement?COMPLEMENT_CATS:CARDIO_CATS) as HubRow[];
 const search=(q:string)=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
 const add=(n:string,d:string)=>'<button class="button" data-hub-add="'+esc(JSON.stringify([n,d]))+'">＋ Adicionar ao treino de hoje</button>';
 const selected=cats.find(x=>x[0]===hubChoice);
 v.innerHTML='<section class="card"><h2>'+(complement?'Atividades complementares':'Vídeos por objetivo')+'</h2><p>Escolha uma modalidade. Prefira intensidade confortável e não acumule sessões intensas.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+cats.map(x=>'<button class="button ghost" data-hub-cat="'+esc(x[0])+'">'+esc(x[0])+'</button>').join('')+'</div><p><button class="button ghost" data-tab="'+(complement?'videoaulas':'complementares')+'">'+(complement?'Corrida e bike':'Funcional, pilates, yoga e core')+'</button></p></section>';
 if(selected){const [n,q,m,ex]=selected;v.insertAdjacentHTML('beforeend','<section class="card"><h2>'+esc(n)+'</h2><h3>Videoaulas</h3><p>Duração sugerida: '+m+' min. Busca temática, não vídeo individual verificado.</p><p><a target="_blank" rel="noopener noreferrer" href="'+search(q+' '+m+' minutos')+'">Buscar aulas no YouTube ↗</a></p>'+add(n+' · aula guiada',m+' min')+(ex?'<h3>Exercícios individuais</h3>'+ex.map(([name,dose])=>'<article class="entry"><strong>'+esc(name)+'</strong><p>'+esc(dose)+'</p><p><a target="_blank" rel="noopener noreferrer" href="'+search(name+' execução correta')+'">Ver técnica ↗</a></p>'+add(name,dose)+'</article>').join(''):'')+'</section>');}
 v.onclick=e=>{const t=e.target instanceof Element?e.target.closest<HTMLButtonElement>('button'):null;if(!t)return;if(t.dataset.hubCat){hubChoice=t.dataset.hubCat;renderHub(v,complement,render);}if(t.dataset.hubAdd){const [n,d]=JSON.parse(t.dataset.hubAdd) as [string,string];const di=todayPlan();if(di===null){notify('Data fora do plano disponível.');return;}if(planForDay(di).some(x=>normLibrary(x[0])===normLibrary(n))){notify('Já está no treino de hoje.');return;}(state.extraExercises[extraKey(di)]||=[]).push([n,d,newExtraId()]);state.tab='plano';save();render();}};
}
export function renderLoads(v:HTMLElement){
 const rows=Object.entries(state.exerciseEdits).filter(([k,x])=>state.weekChecks[k]&&x.name&&x.load!==undefined&&x.load!==''&&Number.isFinite(Number(x.load))).map(([k,x])=>({name:x.name!,load:Number(x.load),week:k.slice(0,10),sets:x.sets||'',reps:x.reps||'',unit:x.loadUnit||'kg'}));
 const logs=(state.loadLog||[]).filter(x=>x.load>0).map(x=>({name:x.name,load:x.load,week:x.date,sets:String(x.sets),reps:x.reps,unit:'kg'}));
 const all=[...rows,...logs].sort((a,b)=>b.week.localeCompare(a.week));
 const names=[...new Set(all.map(x=>x.name))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 v.innerHTML='<section class="card"><h2>Evolução de cargas</h2><p>Consulte cargas registradas em exercícios concluídos. Sugestões não contam como resultados.</p><label>Buscar exercício<input id="load-search" type="search"></label></section><div id="load-results"></div>';
 const q=v.querySelector<HTMLInputElement>('#load-search')!,out=v.querySelector<HTMLElement>('#load-results')!;
 const refresh=()=>{out.innerHTML=names.filter(n=>normLibrary(n).includes(normLibrary(q.value))).map(n=>{const entries=all.filter(x=>x.name===n);const last=entries[0];return '<details class="card"><summary><strong>'+esc(n)+'</strong> · '+last.load+' kg</summary>'+entries.map(x=>'<p>'+esc(x.week)+' · '+x.load+' kg · '+esc(x.sets)+' × '+esc(x.reps)+' · '+esc(x.unit)+'</p>').join('')+'</details>';}).join('')||'<p>Nenhuma carga registrada para esta busca.</p>';};q.oninput=refresh;refresh();
}
