import { renderHistorico } from './views/historico';
import { renderDesafioPeso } from './views/desafioPeso';
import { renderAgenda } from './views/agenda';
import {launch} from './trainingKit';
import {activePlan} from './planState';
import {productData} from './productStorage';
import {renderProduct,initProductCloud} from './productView';
import './pwa';
import {renderLibrary,normLibrary} from './library';
import {renderHub,renderLoads} from './hub';
import {awarenessCard,awarenessSettings} from './awareness';
import {restoreWorkoutDrafts} from './workoutMetrics';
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
import { weekKey, defaultRest, extraKey, shiftWeek, selectDay, getSelectedDay, todayPlan, planHasEnded } from './planState';
import { renderPlano } from './views/plano';
import { rewards46 } from './views/conquistas';
const el = document.getElementById('app')!;
const anaNavHistory: string[]=[];
let focusedToday=false;
let libraryFromWorkout=false;

state.healthMetrics ||= [];
const tabs = [
  ['inicio', 'Início'],
  ['desafio-peso', 'Desafio de perda de peso'],
  ['agenda', 'Agenda integrada'],
  ['historico', 'Histórico de atividades e corridas'],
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
  ['produto','Plano semanal e evolução'],
];
function render() {
  el.innerHTML = `<style>
  body{background:#faf8fc} header{background:white;color:#39234d;padding:12px 16px;border-bottom:1px solid #eee5f2} header .avatar{width:46px;height:46px;border-radius:12px} header h1{font-size:23px;margin:0} header p{font-size:12px;color:#786c81} main.wrap{padding:12px 14px 100px;max-width:760px} .ana-bottom{position:fixed;bottom:0;left:0;right:0;z-index:20;display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:white;border-top:1px solid #e9e0ef;box-shadow:0 -4px 18px #39235e0a} .ana-bottom button{border:0;border-radius:12px;padding:8px 4px;font-size:12px;display:grid;gap:3px;justify-items:center} .ana-bottom button span{font-size:20px} .ana-menu{display:grid;gap:8px} .ana-menu button{text-align:left;justify-content:space-between;background:white;color:#39234d;border:1px solid #eee5f2;width:100%} .plan-hero{padding:14px!important;background:#f0e8f7!important;color:#39234d!important;border:1px solid #e5d8eb;box-shadow:none!important} .plan-hero h2{font-size:21px;margin:4px 0 8px} .plan-hero p{font-size:12px} .plan-hero .plan-eyebrow{display:none} .plan-progress{background:#fff!important;color:#39234d!important} .plan-day-nav{margin:12px 0!important} .plan-day-nav button{padding:8px 2px!important;min-width:0} .plan-exercise{padding:12px!important;box-shadow:none!important} .plan-heading{padding:12px!important} .exercise-editor{margin-top:3px} .exercise-editor summary{padding:6px 0} .plan-rest{margin:8px 0!important} footer{padding-bottom:90px!important} .ana-back{margin:0 0 10px} .ana-week-help{font-size:13px;margin:8px 0} .ana-week-help summary{cursor:pointer;color:#75459a} 
  </style><header class="${state.tab==='inicio'?'ana-home-header':''}"><div class="wrap brand"><img class="avatar" src="${import.meta.env.BASE_URL}resources/fitness46-icon.png" alt="AnaFitness"><div><h1>AnaFitness</h1><p>${state.tab==='inicio'?'Seu treino. Sua evolução.':'Projeto Fitness 46'}</p></div><button class="button ghost ana-header-profile" style="margin-left:auto" data-tab="perfil" aria-label="Meu perfil">Perfil</button></div></header><main class="wrap">${['inicio','plano','evolucao','saude','mais'].includes(state.tab)?'':'<button class="button ghost ana-back" id="ana-back">← Voltar</button>'}${state.tab==='hoje'&&!focusedToday?'<p><button class="button" type="button" data-tab="corrida">Registrar corrida</button></p>':''}<div id="view"></div></main><nav class="ana-bottom" aria-label="Navegação principal">${[['inicio','Hoje','⌂'],['plano','Minha semana','▤'],['evolucao','Evolução','↗'],['saude','Saúde','♡'],['mais','Mais','☰']].map(([id,label,icon])=>`<button data-tab="${id}" class="${(state.tab===id||(id==='mais'&&!['inicio','plano','evolucao','saude'].includes(state.tab)))?'active':''}"><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}</nav>`;
  const v = document.getElementById('view')!;
  if(state.tab!=='hoje')focusedToday=false;
  document.body.classList.toggle('ana-focus',focusedToday);
  v.classList.toggle('ana-focus-view',focusedToday);
  if (state.tab === 'mais') {
    const groups = [
      ['Treino e atividades', ['inicio','treinos','biblioteca','novembro','ciclo','conquistas','produto','desafio-peso','agenda','historico']],
      ['Vídeos e áudio', ['videoaulas','complementares','videoaulas-antigas','videos','spotify']],
      ['Bem-estar e conta', ['lipedema','alimentacao','perfil','consciencia']],
    ] as const;
    v.innerHTML = '<h2>Mais opções</h2><label>Buscar opção<input id="ana-menu-search" type="search"></label><div class="ana-menu"></div>';
    const results = v.querySelector('.ana-menu')!;
    const search = v.querySelector<HTMLInputElement>('#ana-menu-search')!;
    const refresh = () => {
      const matches = groups.map(([title,ids]) => [title, tabs.filter(([id,label]) =>
        (ids as readonly string[]).includes(id) && normLibrary(title + ' ' + label).includes(normLibrary(search.value))
      )] as const).filter(([,items]) => items.length);
      results.innerHTML = matches.map(([title,items]) => '<section><h3>'+title+'</h3>'+items.map(([id,label]) =>
        '<button class="button" data-tab="'+id+'">'+esc(label)+' <span aria-hidden="true">›</span></button>'
      ).join('')+'</section>').join('') || '<p role="status">Nenhuma opção encontrada.</p>';
    };
    search.addEventListener('input',refresh);
    refresh();
  }
  if (state.tab === 'videoaulas') renderHub(v,false,render);
  if (state.tab === 'complementares') renderHub(v,true,render);
  if (state.tab === 'videoaulas-antigas') renderVideoaulas(v);
  if (state.tab === 'produto') renderProduct(v,()=>{state.tab='plano';render();});
  if (state.tab === 'cargas') renderLoads(v);
  if (state.tab === 'conquistas') v.innerHTML = productData().gamification?rewards46():'<section class="card"><p>Motivação desativada.</p><button data-tab="produto" class="button">Abrir preferências</button></section>';
  if (state.tab === 'lipedema') renderLipedema(v!);
  if (state.tab === 'inicio'){
    renderInicio(v);
    launch(v,'anafitness',()=>Object.values(productData().series),()=>activePlan()[getSelectedDay()][2].map(x=>x.join(' · ')).join('\n'));
  }
  if (state.tab === 'desafio-peso') renderDesafioPeso(v);
  if (state.tab === 'agenda') renderAgenda(v);
  if (state.tab === 'historico') renderHistorico(v);

  if (state.tab === 'treinos' || state.tab === 'corrida') renderAtividade(v, state.tab === 'corrida');

  if (state.tab === 'plano') renderPlano(v);
  if (state.tab === 'biblioteca') renderLibrary(v,libraryFromWorkout);
  if (state.tab === 'novembro') renderNovembro(v!);
  if (state.tab === 'ciclo') renderCiclo(v!);
  if (state.tab === 'hoje' && planHasEnded()) {
    v.innerHTML='<section class="card"><h2>O plano Nov–Fev terminou</h2><p>As semanas anteriores continuam disponíveis. Você pode registrar novas atividades avulsas.</p><button class="button" data-tab="plano">Rever semanas</button> <button class="button ghost" data-tab="treinos">Registrar atividade</button></section>';
  } else if (state.tab === 'hoje') {
    renderHoje(v);
  }

  if (state.tab === 'videos') renderVideos(v!);

  if (state.tab === 'spotify') v.innerHTML = spotify46HTML();
  if (state.tab === 'alimentacao') renderAlimentacao(v!);

  if (state.tab === 'evolucao') {
    renderEvolucao(v);
    v.insertAdjacentHTML('afterbegin','<div class="ana-actions"><button class="button" data-tab="produto">Cargas por exercício e metas</button><button class="button ghost" data-tab="cargas">Histórico de cargas</button><button class="button ghost" data-tab="historico">Atividades e corridas</button></div>');
  }

  if (state.tab === 'saude') renderSaude(v!);

  if (state.tab === 'perfil') renderPerfil(v!);
  if(state.tab==='consciencia')awarenessSettings(v);
  if(state.tab==='hoje'&&!planHasEnded()){
    awarenessCard(v);
    const toggle=document.createElement('button');
    toggle.className='button ghost';
    toggle.id='ana-focus-toggle';
    toggle.textContent=focusedToday?'Sair da tela cheia':'Treinar em tela cheia';
    toggle.onclick=()=>{
      focusedToday=!focusedToday;
      render();
      if (focusedToday) document.getElementById('ana-focus-toggle')?.focus();
      else document.querySelector<HTMLElement>('.ana-workout-options summary')?.focus();
    };
    if (focusedToday) v.prepend(toggle);
    else {
      const options = document.createElement('details');
      options.className = 'ana-workout-options';
      options.innerHTML = '<summary>Opções do treino</summary><div class="ana-actions"><button class="button ghost" data-tab="biblioteca">Buscar exercício</button><button class="button ghost" data-tab="videoaulas">Vídeos</button><button class="button ghost" data-tab="complementares">Atividades complementares</button></div>';
      options.querySelector('.ana-actions')?.append(toggle);
      v.append(options);
    }
  }
  restoreWorkoutDrafts(v);

}

document.addEventListener('click',e=>{const t=e.target instanceof Element?e.target.closest<HTMLButtonElement>('button[data-tab="hoje"]'):null;if(t)todayPlan();},true);
document.addEventListener('click',event=>{
 const button=event.target instanceof Element?event.target.closest('button[data-tab="biblioteca"]'):null;
 if(button)libraryFromWorkout=state.tab==='plano'||state.tab==='hoje';
},true);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&focusedToday){focusedToday=false;render();document.querySelector<HTMLElement>('.ana-workout-options summary')?.focus();}});

state.tab='inicio';

registerHoje(render);
registerEvolucao(render);
registerMover(render);
registerSync(render);
registerEvents({render,weekKey,defaultRest,extraKey,anaNavHistory,shiftWeek,selectDay,getSelectedDay});
function openRunLink() {
  if (location.hash !== '#corrida' || state.tab === 'corrida') return;
  anaNavHistory.push(state.tab);
  state.tab = 'corrida';
  render();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', openRunLink);
if (location.hash === '#corrida' && state.tab !== 'corrida') openRunLink();
else render();
initSync();
initProductCloud();
