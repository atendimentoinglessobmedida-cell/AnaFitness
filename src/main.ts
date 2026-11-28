import { save } from './state';
import { weeks } from './data/plano';
import { newExtraId } from './migrations';
import { planForDay, editKey, activePlan } from './planState';
import { renderVideoaulas } from './views/videoaulas';
import { renderLipedema } from './views/lipedema';
import { renderInicio } from './views/inicio';
import { renderAtividade } from './views/atividade';
import { renderNovembro } from './views/novembro';
import { renderCiclo } from './views/ciclo';
import { renderHoje, registerHoje } from './views/hoje';
import { registerEvolucao } from './views/evolucaoCharts';
import { registerMover } from './views/mover';
import { registerSync, initSync } from './sync';
import { renderVideos } from './views/videos';
import { renderAlimentacao } from './views/alimentacao';
import { renderEvolucao } from './views/evolucao';
import { renderSaude } from './views/saude';
import { renderPerfil } from './views/perfil';
import './styles.css';
import { registerEvents } from './events';
import { state } from './state';
import { esc } from './utils';
import { spotify46HTML } from './views/spotify';
import { weekKey, defaultRest, extraKey, shiftWeek, selectDay, getSelectedDay } from './planState';
import { renderPlano } from './views/plano';
import { rewards46 } from './views/conquistas';
const el = document.getElementById('app')!;
const anaNavHistory: string[]=[];
state.healthMetrics ||= [];
const tabs = [
  ['inicio', 'Início'],
  ['treinos', '＋ Atividade'],
  ['videoaulas', 'Vídeos por objetivo'],
  ['complementares','Atividades complementares'],
  ['videoaulas-antigas','Videoaulas anteriores'],
  ['conquistas', '🏆 Conquistas'],
  ['plano', 'Meu Treino'],
  ['biblioteca', 'Biblioteca de exercícios'],
  ['lipedema', '💜 Lipedema'],
  ['novembro', 'Novembro 2026'],
  ['ciclo', 'Plano Dez–Fev'],
  ['videos', 'Vídeos We Flow'],
  ['spotify', 'Spotify Fitness'],
  ['alimentacao', 'Alimentação'],
  ['evolucao', 'Evolução'],
  ['saude', 'Saúde'],
  ['perfil', 'Perfil'],
  ['consciencia','Consciência em Movimento'],
];
function render() {
  el.innerHTML = `<style>
  body{background:#faf8fc} header{background:white;color:#39234d;padding:12px 16px;border-bottom:1px solid #eee5f2} header .avatar{width:46px;height:46px;border-radius:12px} header h1{font-size:23px;margin:0} header p{font-size:12px;color:#786c81} main.wrap{padding:12px 14px 100px;max-width:760px} .ana-bottom{position:fixed;bottom:0;left:0;right:0;z-index:20;display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:white;border-top:1px solid #e9e0ef;box-shadow:0 -4px 18px #39235e0a} .ana-bottom button{border:0;border-radius:12px;padding:8px 4px;font-size:12px;display:grid;gap:3px;justify-items:center} .ana-bottom button span{font-size:20px} .ana-menu{display:grid;gap:8px} .ana-menu button{text-align:left;justify-content:space-between;background:white;color:#39234d;border:1px solid #eee5f2;width:100%} .plan-hero{padding:14px!important;background:#f0e8f7!important;color:#39234d!important;border:1px solid #e5d8eb;box-shadow:none!important} .plan-hero h2{font-size:21px;margin:4px 0 8px} .plan-hero p{font-size:12px} .plan-hero .plan-eyebrow{display:none} .plan-progress{background:#fff!important;color:#39234d!important} .plan-day-nav{margin:12px 0!important} .plan-day-nav button{padding:8px 2px!important;min-width:0} .plan-exercise{padding:12px!important;box-shadow:none!important} .plan-heading{padding:12px!important} .exercise-editor{margin-top:3px} .exercise-editor summary{padding:6px 0} .plan-rest{margin:8px 0!important} footer{padding-bottom:90px!important} .ana-back{margin:0 0 10px} .ana-week-help{font-size:13px;margin:8px 0} .ana-week-help summary{cursor:pointer;color:#75459a} 
  </style><header><div class="wrap brand"><img class="avatar" src="/resources/fitness46-icon.png" alt="AnaFitness"><div><h1>AnaFitness</h1><p>Projeto Fitness 46</p></div><button class="button ghost" style="margin-left:auto" data-tab="perfil" aria-label="Meu perfil">Perfil</button></div></header><main class="wrap">${['hoje','plano','cargas','saude','mais'].includes(state.tab)?'':'<button class="button ghost ana-back" id="ana-back">← Voltar</button>'}<div id="view"></div></main><nav class="ana-bottom" aria-label="Navegação principal">${[['hoje','Hoje','✓'],['plano','Semana','▤'],['cargas','Cargas','↗'],['saude','Saúde','♡'],['mais','Mais','☰']].map(([id,label,icon])=>`<button data-tab="${id}" class="${(state.tab===id||(id==='mais'&&!['hoje','plano','cargas','saude'].includes(state.tab)))?'active':''}"><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}</nav>`;
  const v = document.getElementById('view')!;
  if(state.tab==='mais') v.innerHTML='<h2>Mais opções</h2><div class="ana-menu">'+tabs.filter(([id])=>!['hoje','plano','cargas','saude'].includes(id)).map(([id,label])=>'<button class="button" data-tab="'+id+'">'+esc(label)+' <span>›</span></button>').join('')+'</div>';
  if (state.tab === 'videoaulas') renderHub(v,false);
  if (state.tab === 'complementares') renderHub(v,true);
  if (state.tab === 'videoaulas-antigas') renderVideoaulas(v);
  if (state.tab === 'cargas') renderLoads(v);
  if (state.tab === 'conquistas') v.innerHTML = rewards46();
  if (state.tab === 'lipedema') renderLipedema(v!);
  if (state.tab === 'inicio') renderInicio(v!);

  if (state.tab === 'treinos') renderAtividade(v!);












  if (state.tab === 'plano') { renderPlano(v!); v.insertAdjacentHTML('afterbegin','<button class="button ghost" data-tab="biblioteca" style="width:100%;margin-bottom:8px">＋ Buscar exercício na biblioteca</button>'); }
  if (state.tab === 'biblioteca') renderLibrary(v);
  if (state.tab === 'novembro') renderNovembro(v!);
  if (state.tab === 'ciclo') renderCiclo(v!);
  if (state.tab === 'hoje') { renderHoje(v); v.insertAdjacentHTML('afterbegin','<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><button class="button ghost" data-tab="plano">Semana / editar exercícios</button><button class="button ghost" data-tab="biblioteca">＋ Exercício</button><button class="button ghost" data-tab="videoaulas">Vídeos</button><button class="button ghost" data-tab="complementares">Complementares</button></div>'); }


  if (state.tab === 'videos') renderVideos(v!);










  if (state.tab === 'spotify') v.innerHTML = spotify46HTML();
  if (state.tab === 'alimentacao') renderAlimentacao(v!);










  if (state.tab === 'evolucao') renderEvolucao(v!);










  if (state.tab === 'saude') renderSaude(v!);










  if (state.tab === 'perfil') renderPerfil(v!);
  if(state.tab==='consciencia')awarenessSettings(v);
  if(state.tab==='hoje')awarenessCard(v);

}

const LIBRARY = [
  ['Supino máquina','Peito','Máquina','Ajuste o banco; mantenha ombros estáveis e empurre sem travar os cotovelos.'],
  ['Crucifixo halteres','Peito','Halteres','Abra os braços de modo controlado e mantenha leve flexão dos cotovelos.'],
  ['Puxada alta','Costas','Máquina','Puxe em direção ao peito sem balançar o tronco.'],
  ['Remada sentada','Costas','Máquina','Mantenha coluna neutra e aproxime os cotovelos do tronco.'],
  ['Remada com halteres','Costas','Halteres','Apoie o tronco e puxe o cotovelo para trás.'],
  ['Elevação lateral','Ombros','Halteres','Eleve os braços sem impulso, respeitando amplitude confortável.'],
  ['Desenvolvimento ombros','Ombros','Halteres','Empurre acima da cabeça sem arquear excessivamente as costas.'],
  ['Rosca bíceps','Bíceps','Halteres','Mantenha cotovelos próximos ao tronco e evite balanço.'],
  ['Rosca Scott','Bíceps','Máquina','Mantenha os braços apoiados e controle a descida.'],
  ['Tríceps polia','Tríceps','Máquina','Estabilize os cotovelos e estenda os braços.'],
  ['Coice tríceps polia','Tríceps','Máquina','Mantenha o braço superior imóvel e estenda o cotovelo.'],
  ['Agachamento leve','Pernas','Peso corporal','Desça em amplitude confortável com joelhos acompanhando os pés.'],
  ['Leg press','Pernas','Máquina','Mantenha quadril apoiado e evite travar os joelhos.'],
  ['Flexora sentada','Posteriores','Máquina','Flexione os joelhos lentamente, sem levantar o quadril.'],
  ['Extensora','Quadríceps','Máquina','Estenda os joelhos de forma controlada, sem trancos.'],
  ['Panturrilha','Panturrilhas','Máquina','Suba e desça com controle, sem impulsos.'],
  ['Ponte de glúteos','Glúteos','Peso corporal','Eleve o quadril contraindo glúteos, sem hiperestender a lombar.'],
  ['Prancha abdominal','Core','Peso corporal','Mantenha abdômen ativo e quadril alinhado.'],
  ['Bird dog','Core','Peso corporal','Estenda braço e perna opostos sem rodar a bacia.'],
  ['Abdominal máquina','Core','Máquina','Flexione o tronco de forma controlada, sem puxar com os braços.'],
  ['Abdominal invertido','Core','Peso corporal','Eleve a bacia lentamente, sem balanço.'],
  ['Corrida contínua confortável','Cardio','Esteira','Mantenha intensidade que permita conversar; reduza se houver fadiga.'],
  ["Face pull na polia","Ombros","Polia","Puxe a corda em direção ao rosto, sem arquear a lombar.","facepull deltoide posterior"],
  ["Supino reto com barra","Peito","Barra","Controle a descida.","bench press"],
  ["Supino inclinado com halteres","Peito","Halteres","Mantenha os ombros estáveis.","supino inclinado"],
  ["Fly máquina","Peito","Máquina","Controle a amplitude.","voador peck deck crucifixo"],
  ["Remada curvada","Costas","Barra","Mantenha coluna neutra.","remada barra"],
  ["Remada unilateral","Costas","Halteres","Apoie o tronco.","serrote"],
  ["Pullover","Costas","Halteres","Controle a amplitude.","pulôver"],
  ["Remada alta","Ombros","Barra","Use amplitude confortável.","upright row"],
  ["Crucifixo inverso","Ombros","Máquina","Controle o movimento.","voador inverso dorsal"],
  ["Elevação frontal","Ombros","Halteres","Evite balanço.","front raise"],
  ["Rosca martelo","Bíceps","Halteres","Mantenha punhos neutros.","hammer curl"],
  ["Rosca direta","Bíceps","Barra","Evite balanço.","bíceps curl"],
  ["Rosca alternada","Bíceps","Halteres","Alterne os braços.","curl"],
  ["Tríceps francês","Tríceps","Halteres","Controle a flexão do cotovelo.","frances"],
  ["Tríceps testa","Tríceps","Barra","Mantenha cotovelos estáveis.","skull crusher"],
  ["Tríceps corda","Tríceps","Polia","Estenda os cotovelos.","pushdown"],
  ["Agachamento sumô","Pernas","Halteres","Mantenha joelhos alinhados.","sumo"],
  ["Agachamento Smith","Pernas","Máquina","Ajuste a posição dos pés.","smith"],
  ["Stiff","Posteriores","Barra","Faça a dobradiça do quadril.","terra romeno rdl"],
  ["Flexora deitada","Posteriores","Máquina","Controle a flexão dos joelhos.","mesa flexora"],
  ["Abdutora","Glúteos","Máquina","Controle a abertura das pernas.","abdução"],
  ["Adutora","Pernas","Máquina","Controle o fechamento das pernas.","adução"],
  ["Abdução na polia","Glúteos","Polia","Mantenha a pelve estável.","abdutor cabo"],
  ["Glúteo na máquina","Glúteos","Máquina","Evite arquear a lombar.","coice"],
  ["Hip thrust","Glúteos","Máquina","Eleve o quadril com controle.","elevação pélvica"],
  ["Afundo","Pernas","Halteres","Mantenha equilíbrio e alinhamento.","passada lunge"],
  ["Step-up","Pernas","Peso corporal","Suba em apoio firme.","degrau"],
  ["Abdominal nas paralelas","Core","Peso corporal","Eleve os joelhos sem balanço.","paralela"],
  ["Abdominal curto","Core","Peso corporal","Flexione o tronco suavemente.","crunch"],
  ["Dead bug","Core","Peso corporal","Mantenha lombar estável.","inseto morto"],
  ["Pallof press","Core","Polia","Resista à rotação do tronco.","anti rotação"],
  ["Prancha lateral","Core","Peso corporal","Mantenha quadril alinhado.","side plank"],
  ["Bicicleta ergométrica","Cardio","Bicicleta","Ajuste banco e resistência.","bike"],
  ["Caminhada inclinada","Cardio","Esteira","Ajuste inclinação ao esforço.","caminhada esteira"],
  ["Elíptico","Cardio","Máquina","Mantenha ritmo confortável.","transport"],
  ["Corrida intervalada","Cardio","Esteira","Alterne esforço e recuperação.","hiit tiros"],
  ["Supino com halteres","Peito","Halteres","Controle a descida.","supino halteres"],
  ["Puxada neutra","Costas","Polia","Puxe sem balanço.","pulldown"],
  ["Panturrilha sentada","Panturrilhas","Máquina","Controle a amplitude.","gêmeos"],
  ["Abdominal bicicleta","Core","Peso corporal","Alterne os lados sem puxar o pescoço.","bicycle crunch"],
];
const normLibrary=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function renderLibrary(v:HTMLElement){
 const catalog=LIBRARY.map(x=>[...x]);
 for(const day of activePlan())for(const [name,dose] of day[2])if(!catalog.some(x=>normLibrary(x[0])===normLibrary(name)))catalog.push([name,'Meu plano','Outros',dose]);
 const groups=['Todos',...new Set(catalog.map(x=>x[1]))], equipment=['Todos',...new Set(catalog.map(x=>x[2]))];
 const opts=(a:string[])=>a.map(x=>'<option>'+esc(x)+'</option>').join('');
 v.innerHTML='<section class="card"><h2>Biblioteca de exercícios</h2><label>Buscar<input id="ana-lib-query" type="search" placeholder="Ex.: face pull, glúteos, polia"></label><details><summary>Filtros</summary><label>Grupo muscular<select id="ana-lib-group">'+opts(groups)+'</select></label><label>Equipamento<select id="ana-lib-equipment">'+opts(equipment)+'</select></label></details></section><div id="ana-lib-results" aria-live="polite"></div>';
 const q=v.querySelector<HTMLInputElement>('#ana-lib-query')!,g=v.querySelector<HTMLSelectElement>('#ana-lib-group')!,e=v.querySelector<HTMLSelectElement>('#ana-lib-equipment')!,out=v.querySelector<HTMLElement>('#ana-lib-results')!;
 const refresh=()=>{
 const rows=catalog.map((x,i)=>({x,i})).filter(({x})=>(g.value==='Todos'||x[1]===g.value)&&(e.value==='Todos'||x[2]===e.value)&&normLibrary(q.value).split(' ').every(t=>normLibrary(x.join(' ')).includes(t)||normLibrary(x.join(' ')).replace(/ /g,'').includes(t)));
 out.innerHTML='<small>'+rows.length+' exercícios</small>'+rows.map(({x,i})=>'<article class="card" style="padding:10px;margin:6px 0;display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><strong>'+esc(x[0])+'</strong><br><small>'+esc(x[1])+' · '+esc(x[2])+'</small><details><summary>Técnica</summary><p>'+esc(x[3])+'</p><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query='+encodeURIComponent(x[0]+' execução correta')+'">Ver vídeo ↗</a></details></div><button class="button" style="min-width:48px;min-height:48px" aria-label="Adicionar '+esc(x[0])+' ao treino de hoje" data-ana-lib-add="'+i+'">＋</button></article>').join('')+(rows.length?'':'<p>Nenhum exercício encontrado.</p>');
 };
 q.addEventListener('input',refresh);g.addEventListener('change',refresh);e.addEventListener('change',refresh);
 out.addEventListener('click',event=>{
 const button=event.target instanceof Element?event.target.closest<HTMLButtonElement>('button[data-ana-lib-add]'):null;if(!button)return;
 const x=catalog[Number(button.dataset.anaLibAdd)];if(!x)return;
 const now=new Date(),di=(now.getDay()+6)%7;const mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-di);const key=[mon.getFullYear(),String(mon.getMonth()+1).padStart(2,'0'),String(mon.getDate()).padStart(2,'0')].join('-');
 const idx=weeks.indexOf(key);if(idx<0){alert('Hoje está fora do período do plano disponível.');return;}
 shiftWeek(idx-weeks.indexOf(weekKey()));selectDay(di);
 const rows=planForDay(di);
 if(rows.some((row,i)=>normLibrary(state.exerciseEdits[editKey(di,i)]?.name||row[0])===normLibrary(x[0]))){alert('Este exercício já está no treino de hoje.');return;}
 (state.extraExercises[extraKey(di)] ||= []).push([x[0],x[1]==='Cardio'?'15 min':'3 × 12',newExtraId()]);
 save();button.textContent='✓';button.disabled=true;
 });
 refresh();
}


 // Clear editable workout metrics on focus, restoring untouched values on blur.
 const metricOriginals = new WeakMap<HTMLInputElement,string>();
 document.addEventListener('focusin',event=>{
  const input=event.target;
  if(!(input instanceof HTMLInputElement)||!input.matches('input[name="sets"],input[name="reps"],input[name="load"]')||input.readOnly||input.disabled)return;
  if(!input.closest('form[data-exercise-edit],form[data-progression],form[data-hoje-metrics]'))return;
  metricOriginals.set(input,input.value);
  input.value='';
 });
 document.addEventListener('focusout',event=>{
  const input=event.target;
  if(!(input instanceof HTMLInputElement)||!metricOriginals.has(input))return;
  if(input.value.trim()==='')input.value=metricOriginals.get(input)||'';
  metricOriginals.delete(input);
 });
 // Restore blank focused metrics before keyboard submission as well.
 document.addEventListener('submit',event=>{
  const form=event.target;
  if(!(form instanceof HTMLFormElement))return;
  form.querySelectorAll<HTMLInputElement>('input[name="sets"],input[name="reps"],input[name="load"]').forEach(input=>{
   if(metricOriginals.has(input)&&input.value.trim()==='')input.value=metricOriginals.get(input)||'';
  });
 },true);


const CARDIO_CATS=[["Corrida leve","corrida leve esteira guiada",30],["Perda de gordura","caminhada corrida moderada esteira",30],["Treino de 5 km","treino corrida 5 km esteira",30],["Melhorar o pace","treino ritmo tempo run esteira",25],["Preparação 10 km","treino corrida 10 km resistência",40],["HIIT e intervalados","treino intervalado esteira",25],["Bike Indoor","bike indoor baixo impacto",30],["Spinning","aula spinning bicicleta ergométrica",30]], COMPLEMENT_CATS=[["Funcional","treino funcional baixo impacto",15,[["Agachamento livre","3×12"],["Step-up","2×12"],["Flexão inclinada","2×12"]]],["Pilates","pilates estabilidade",15,[["Ponte de glúteos","3×12"],["Hundred adaptado","2×30 s"],["Clam shell","2×12"]]],["Yoga","yoga suave",15,[["Gato-vaca","2×10"],["Postura da criança","2×30 s"]]],["Alongamento","alongamento corpo inteiro",10,[["Alongamento de panturrilha","2×30 s"],["Alongamento peitoral","2×30 s"]]],["Core","treino core estabilidade",10,[["Dead bug","3×12"],["Bird dog","3×12"],["Prancha","3×30 s"]]],["Mobilidade e recuperação","mobilidade corpo inteiro",10,[["Rotação torácica","2×10"],["Mobilidade de tornozelo","2×12"]]]];

type HubRow=[string,string,number, [string,string][]?];
let hubChoice='';
function todayPlan(){
 const now=new Date(),di=(now.getDay()+6)%7,mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-di);
 const key=[mon.getFullYear(),String(mon.getMonth()+1).padStart(2,'0'),String(mon.getDate()).padStart(2,'0')].join('-');
 const idx=weeks.indexOf(key);if(idx<0)return null;
 shiftWeek(idx-weeks.indexOf(weekKey()));selectDay(di);return di;
}
function renderHub(v:HTMLElement,complement:boolean){
 const cats=(complement?COMPLEMENT_CATS:CARDIO_CATS) as HubRow[];
 const search=(q:string)=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
 const add=(n:string,d:string)=>'<button class="button" data-hub-add="'+esc(JSON.stringify([n,d]))+'">＋ Adicionar ao treino de hoje</button>';
 const selected=cats.find(x=>x[0]===hubChoice);
 v.innerHTML='<section class="card"><h2>'+(complement?'Atividades complementares':'Vídeos por objetivo')+'</h2><p>Escolha uma modalidade. Prefira intensidade confortável e não acumule sessões intensas.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+cats.map(x=>'<button class="button ghost" data-hub-cat="'+esc(x[0])+'">'+esc(x[0])+'</button>').join('')+'</div><p><button class="button ghost" data-tab="'+(complement?'videoaulas':'complementares')+'">'+(complement?'Corrida e bike':'Funcional, pilates, yoga e core')+'</button></p></section>';
 if(selected){const [n,q,m,ex]=selected;v.insertAdjacentHTML('beforeend','<section class="card"><h2>'+esc(n)+'</h2><h3>Videoaulas</h3><p>Duração sugerida: '+m+' min. Busca temática, não vídeo individual verificado.</p><p><a target="_blank" rel="noopener noreferrer" href="'+search(q+' '+m+' minutos')+'">Buscar aulas no YouTube ↗</a></p>'+add(n+' · aula guiada',m+' min')+(ex?'<h3>Exercícios individuais</h3>'+ex.map(([name,dose])=>'<article class="entry"><strong>'+esc(name)+'</strong><p>'+esc(dose)+'</p><p><a target="_blank" rel="noopener noreferrer" href="'+search(name+' execução correta')+'">Ver técnica ↗</a></p>'+add(name,dose)+'</article>').join(''):'')+'</section>');}
 v.onclick=e=>{const t=e.target instanceof Element?e.target.closest<HTMLButtonElement>('button'):null;if(!t)return;if(t.dataset.hubCat){hubChoice=t.dataset.hubCat;renderHub(v,complement);}if(t.dataset.hubAdd){const [n,d]=JSON.parse(t.dataset.hubAdd) as [string,string];const di=todayPlan();if(di===null){alert('Data fora do plano disponível.');return;}if(planForDay(di).some(x=>normLibrary(x[0])===normLibrary(n))){alert('Já está no treino de hoje.');return;}(state.extraExercises[extraKey(di)]||=[]).push([n,d,newExtraId()]);state.tab='plano';save();render();}};
}
function renderLoads(v:HTMLElement){
 const rows=Object.entries(state.exerciseEdits).filter(([k,x])=>state.weekChecks[k]&&x.name&&x.load!==undefined&&x.load!==''&&Number.isFinite(Number(x.load))).map(([k,x])=>({name:x.name!,load:Number(x.load),week:k.slice(0,10),sets:x.sets||'',reps:x.reps||'',unit:x.loadUnit||'kg'}));
 const logs=(state.loadLog||[]).filter(x=>x.load>0).map(x=>({name:x.name,load:x.load,week:x.date,sets:String(x.sets),reps:x.reps,unit:'kg'}));
 const all=[...rows,...logs].sort((a,b)=>b.week.localeCompare(a.week));
 const names=[...new Set(all.map(x=>x.name))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 v.innerHTML='<section class="card"><h2>Evolução de cargas</h2><p>Consulte cargas registradas em exercícios concluídos. Sugestões não contam como resultados.</p><label>Buscar exercício<input id="load-search" type="search"></label></section><div id="load-results"></div>';
 const q=v.querySelector<HTMLInputElement>('#load-search')!,out=v.querySelector<HTMLElement>('#load-results')!;
 const refresh=()=>{out.innerHTML=names.filter(n=>normLibrary(n).includes(normLibrary(q.value))).map(n=>{const entries=all.filter(x=>x.name===n);const last=entries[0];return '<details class="card"><summary><strong>'+esc(n)+'</strong> · '+last.load+' kg</summary>'+entries.map(x=>'<p>'+esc(x.week)+' · '+x.load+' kg · '+esc(x.sets)+' × '+esc(x.reps)+' · '+esc(x.unit)+'</p>').join('')+'</details>';}).join('')||'<p>Nenhuma carga registrada para esta busca.</p>';};q.oninput=refresh;refresh();
}
document.addEventListener('click',e=>{const t=e.target instanceof Element?e.target.closest<HTMLButtonElement>('button[data-tab="hoje"]'):null;if(t)todayPlan();},true);
if(todayPlan()!==null)state.tab='hoje';

const awarenessPrompts=[
'Como pode melhorar ainda mais?','O que mais é possível hoje?','Corpo, o que você gostaria de fazer hoje?','Que contribuição posso ser para o meu corpo hoje?','E se cuidar do meu corpo pudesse ser leve e prazeroso?','Que possibilidades ainda não considerei?','O que posso escolher hoje que contribuirá para o meu bem-estar?','Que movimento me traz alegria?','Como posso respeitar meu ritmo hoje?','O que posso celebrar no meu progresso?','E se eu não precisasse me comparar?','Que escolha me aproxima do bem-estar?','Como posso acolher meu corpo como ele está?','O que posso fazer com mais presença?','Que pequena escolha faz sentido agora?','Como posso reconhecer minha força?','O que meu corpo está me comunicando?','Que espaço posso criar para descansar?','Como posso aproveitar este momento?','E se a constância fosse mais importante que a perfeição?'];
const awarenessStarts=['Que possibilidade encontro','Que escolha posso fazer','Como posso cultivar','O que posso descobrir','Que espaço posso abrir','Como posso trazer','Que contribuição posso oferecer','O que posso experimentar','Como posso reconhecer','Que atitude posso escolher'];
const awarenessEnds=['ao me movimentar com presença?','para respeitar meu ritmo?','ao cuidar do meu corpo?','para acolher meus limites?','durante meu treino de hoje?','para valorizar pequenas conquistas?','ao reservar tempo para descansar?','para tornar minha rotina mais prazerosa?'];
const awarenessBank=[...awarenessPrompts,...awarenessStarts.flatMap(a=>awarenessEnds.map(b=>a+' '+b))];
const awarenessKey='ana-awareness-v1';
type AwarenessPrefs={enabled:boolean;favorites:string[];custom:string[]};
let awareness:AwarenessPrefs={enabled:true,favorites:[],custom:[]};
try{const raw=JSON.parse(localStorage.getItem(awarenessKey)||'null');if(raw&&Array.isArray(raw.favorites)&&Array.isArray(raw.custom))awareness={enabled:raw.enabled!==false,favorites:raw.favorites.filter((x:unknown)=>typeof x==='string'),custom:raw.custom.filter((x:unknown)=>typeof x==='string')};}catch{}
const storeAwareness=()=>{try{localStorage.setItem(awarenessKey,JSON.stringify(awareness));}catch{alert('Não foi possível salvar a preferência neste dispositivo.');}};
let awarenessOffset=0;
function awarenessCard(v:HTMLElement){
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
function awarenessSettings(v:HTMLElement){
 v.innerHTML='<section class="card"><h2>Consciência em Movimento</h2><p>Perguntas de reflexão inspiradas no Access Consciousness e textos originais. Não são orientações terapêuticas.</p><label><input id="aw-enabled" type="checkbox" '+(awareness.enabled?'checked':'')+'> Mostrar inspirações no treino</label><form id="aw-custom"><label>Minha frase<input name="phrase" maxlength="240" required></label><button class="button">Adicionar frase</button></form><h3>Favoritas</h3>'+awareness.favorites.map(x=>'<p>'+esc(x)+'</p>').join('')+'<h3>Minhas frases</h3>'+awareness.custom.map(x=>'<p>'+esc(x)+'</p>').join('')+'<small>Preferências guardadas neste dispositivo.</small></section>';
 v.querySelector<HTMLInputElement>('#aw-enabled')!.onchange=e=>{awareness.enabled=(e.target as HTMLInputElement).checked;storeAwareness();};
 v.querySelector<HTMLFormElement>('#aw-custom')!.onsubmit=e=>{e.preventDefault();const phrase=String(new FormData(e.currentTarget as HTMLFormElement).get('phrase')||'').trim();if(phrase&&!awareness.custom.includes(phrase)){awareness.custom.push(phrase);storeAwareness();}awarenessSettings(v);};
}

registerHoje(render);
registerEvolucao(render);
registerMover(render);
registerSync(render);
registerEvents({render,weekKey,defaultRest,extraKey,anaNavHistory,shiftWeek,selectDay,getSelectedDay});
render();
initSync();
