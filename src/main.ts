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
  ['videoaulas', '▶ Videoaulas'],
  ['conquistas', '🏆 Conquistas'],
  ['plano', 'Meu Treino'],
  ['lipedema', '💜 Lipedema'],
  ['novembro', 'Novembro 2026'],
  ['ciclo', 'Plano Dez–Fev'],
  ['videos', 'Vídeos We Flow'],
  ['spotify', 'Spotify Fitness'],
  ['alimentacao', 'Alimentação'],
  ['evolucao', 'Evolução'],
  ['saude', 'Saúde'],
  ['perfil', 'Perfil'],
];
function render() {
  el.innerHTML = `<style>
  body{background:#faf8fc} header{background:white;color:#39234d;padding:12px 16px;border-bottom:1px solid #eee5f2} header .avatar{width:46px;height:46px;border-radius:12px} header h1{font-size:23px;margin:0} header p{font-size:12px;color:#786c81} main.wrap{padding:12px 14px 100px;max-width:760px} .ana-bottom{position:fixed;bottom:0;left:0;right:0;z-index:20;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:white;border-top:1px solid #e9e0ef;box-shadow:0 -4px 18px #39235e0a} .ana-bottom button{border:0;border-radius:12px;padding:8px 4px;font-size:12px;display:grid;gap:3px;justify-items:center} .ana-bottom button span{font-size:20px} .ana-menu{display:grid;gap:8px} .ana-menu button{text-align:left;justify-content:space-between;background:white;color:#39234d;border:1px solid #eee5f2;width:100%} .plan-hero{padding:14px!important;background:#f0e8f7!important;color:#39234d!important;border:1px solid #e5d8eb;box-shadow:none!important} .plan-hero h2{font-size:21px;margin:4px 0 8px} .plan-hero p{font-size:12px} .plan-hero .plan-eyebrow{display:none} .plan-progress{background:#fff!important;color:#39234d!important} .plan-day-nav{margin:12px 0!important} .plan-day-nav button{padding:8px 2px!important;min-width:0} .plan-exercise{padding:12px!important;box-shadow:none!important} .plan-heading{padding:12px!important} .exercise-editor{margin-top:3px} .exercise-editor summary{padding:6px 0} .plan-rest{margin:8px 0!important} footer{padding-bottom:90px!important} .ana-back{margin:0 0 10px} .ana-week-help{font-size:13px;margin:8px 0} .ana-week-help summary{cursor:pointer;color:#75459a} 
  </style><header><div class="wrap brand"><img class="avatar" src="/resources/fitness46-icon.png" alt="AnaFitness"><div><h1>AnaFitness</h1><p>Projeto Fitness 46</p></div><button class="button ghost" style="margin-left:auto" data-tab="perfil" aria-label="Meu perfil">Perfil</button></div></header><main class="wrap">${['plano','treinos','evolucao','mais'].includes(state.tab)?'':'<button class="button ghost ana-back" id="ana-back">← Voltar</button>'}<div id="view"></div></main><nav class="ana-bottom" aria-label="Navegação principal">${[['plano','Meu treino','▤'],['treinos','Atividade','＋'],['evolucao','Evolução','↗'],['mais','Mais','☰']].map(([id,label,icon])=>`<button data-tab="${id}" class="${(state.tab===id||(id==='mais'&&!['plano','treinos','evolucao'].includes(state.tab)))?'active':''}"><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}</nav>`;
  const v = document.getElementById('view')!;
  if(state.tab==='mais') v.innerHTML='<h2>Mais opções</h2><div class="ana-menu">'+tabs.filter(([id])=>!['plano','treinos','evolucao'].includes(id)).map(([id,label])=>'<button class="button" data-tab="'+id+'">'+esc(label)+' <span>›</span></button>').join('')+'</div>';
  if (state.tab === 'videoaulas') renderVideoaulas(v!);
  if (state.tab === 'conquistas') v.innerHTML = rewards46();
  if (state.tab === 'lipedema') renderLipedema(v!);
  if (state.tab === 'inicio') renderInicio(v!);

  if (state.tab === 'treinos') renderAtividade(v!);












  if (state.tab === 'plano') renderPlano(v!);
  if (state.tab === 'novembro') renderNovembro(v!);
  if (state.tab === 'ciclo') renderCiclo(v!);
  if (state.tab === 'hoje') renderHoje(v!);


  if (state.tab === 'videos') renderVideos(v!);










  if (state.tab === 'spotify') v.innerHTML = spotify46HTML();
  if (state.tab === 'alimentacao') renderAlimentacao(v!);










  if (state.tab === 'evolucao') renderEvolucao(v!);










  if (state.tab === 'saude') renderSaude(v!);










  if (state.tab === 'perfil') renderPerfil(v!);

}
registerHoje(render);
registerEvolucao(render);
registerMover(render);
registerSync(render);
registerEvents({render,weekKey,defaultRest,extraKey,anaNavHistory,shiftWeek,selectDay,getSelectedDay});
render();
initSync();
