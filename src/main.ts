import { renderVideoaulas } from './views/videoaulas';
import { renderLipedema } from './views/lipedema';
import { renderInicio } from './views/inicio';
import { renderAtividade } from './views/atividade';
import { renderNovembro } from './views/novembro';
import { renderVideos } from './views/videos';
import { renderAlimentacao } from './views/alimentacao';
import { renderEvolucao } from './views/evolucao';
import { renderSaude } from './views/saude';
import { renderPerfil } from './views/perfil';
import './styles.css';
import { registerEvents } from './events';
import { state } from './state';
import { esc, date } from './utils';
import { spotify46HTML } from './views/spotify';
import { weeks, phases, referenceLoads } from './data/plano';
import { planForWeek, stableKey } from './migrations';
const todayLocal=new Date(); const todayKey=[todayLocal.getFullYear(),String(todayLocal.getMonth()+1).padStart(2,'0'),String(todayLocal.getDate()).padStart(2,'0')].join('-');
let weekIndex=Math.max(0,weeks.findLastIndex(w=>w<=todayKey));
let selectedPlanDay=(todayLocal.getDay()+6)%7;
const weekKey=()=>weeks[weekIndex];
const datesForWeek=()=>Array.from({length:7},(_,i)=>{const d=new Date(weekKey()+'T12:00:00');d.setDate(d.getDate()+i);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});});
const defaultRest=()=>weekIndex===0?4:weekIndex===1?0:6;
const activePlan=()=>planForWeek(weekIndex);
const editKey=(di,ei)=>stableKey(weekKey(),di,planForDay(di)[ei]);
const extraKey=(di:number)=>weekIndex===0?String(di):weekKey()+':'+di;
const normalizedExercise=n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function previousExercise(name){
 if(weekIndex===0)return undefined;
 const norm=normalizedExercise(name);
 const candidates=Object.entries(state.exerciseEdits||{}).filter(([k,v])=>v&&normalizedExercise(v.name)===norm&&(!/^\d{4}-/.test(k)||k.slice(0,10)<weekKey()));
 const ranked=candidates.map(([k,v],i)=>({v,k,week:/^\d{4}-/.test(k)?k.slice(0,10):weeks[0],i,done:!!state.weekChecks[/^\d{4}-/.test(k)?k:weeks[0]+':'+k]})).sort((a,b)=>b.week.localeCompare(a.week)||Number(b.done)-Number(a.done)||b.i-a.i);
 const archived=Object.values({...state.anaPreviousWeekBackup?.exerciseEdits,...state.legacyHistoryV1?.unresolvedEdits}).find(v=>normalizedExercise(v.name)===norm);
 const previous=ranked[0]?.v||archived;
 if(!previous)return undefined;
 const result={...previous};
 if(!result.sets&&norm==='panturrilha na maquina')result.sets='2';
 if(!result.reps&&norm==='panturrilha na maquina')result.reps='15';
 if(norm.includes('abdominal')&&norm.includes('supra')){result.sets='3';result.reps='20';}
 if(norm==='cadeira abdutora'&&ranked.length&&ranked[0].week===weeks[0]){const loads=ranked.filter(x=>x.week===weeks[0]).map(x=>Number(x.v.load)).filter(x=>x>0);if(loads.length)result.load=String(Math.min(...loads));}
 result.previousCompleted=!!ranked[0]?.done;
 return result;
}



const planForDay = di => [...activePlan()[di][2], ...(state.extraExercises[extraKey(di)] || [])];
const el = document.getElementById('app');
function rewards46(){
 const checks=Object.entries({...state.legacyHistoryV1?.unresolvedChecks,...state.weekChecks}).filter(([k,v])=>v);const weeks={};checks.forEach(([k])=>{const w=k.split(':')[0];(weeks[w]||=new Set()).add(k.split(':')[1]);});
 const completedDays=Object.values(weeks).reduce((n,s)=>n+s.size,0);
 const weekly=Object.values(weeks).filter(s=>s.size>=6).length;
 const xp=completedDays*50+weekly*100;
 const level=Math.floor(xp/250)+1;
 const achievements=[completedDays>=1?'Primeiro treino':'',completedDays>=10?'10 dias ativos':'',weekly>=1?'Semana consistente':''].filter(Boolean);
 return '<h2>🏆 Minhas conquistas · TreinoFlow Rewards</h2><div class="card"><h3>Nível '+level+' · '+xp+' XP · ⭐ '+achievements.length+' conquistas</h3><p>Treino com atividade marcada: +50 XP · semana com 6 dias ativos: +100 XP.</p><p>Próximo nível: '+(level*250)+' XP</p><p>Conquistas: '+(achievements.length?achievements.map(esc).join(' · '):'Comece registrando atividades')+'</p><p>O descanso é parte do plano. Não há penalidade por repouso, aula cancelada ou sintomas; sem rankings competitivos obrigatórios.</p></div>';
}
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
  ['videos', 'Vídeos We Flow'],
  ['spotify', 'Spotify Fitness'],
  ['alimentacao', 'Alimentação'],
  ['evolucao', 'Evolução'],
  ['saude', 'Saúde'],
  ['perfil', 'Perfil'],
];
function render() {
  el.innerHTML = `<style>
  body{background:#faf8fc} header{background:white;color:#39234d;padding:12px 16px;border-bottom:1px solid #eee5f2} header .avatar{width:46px;height:46px;border-radius:12px} header h1{font-size:23px;margin:0} header p{font-size:12px;color:#786c81} main.wrap{padding:12px 14px 100px;max-width:760px} .ana-bottom{position:fixed;bottom:0;left:0;right:0;z-index:20;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:white;border-top:1px solid #e9e0ef;box-shadow:0 -4px 18px #39235e0a} .ana-bottom button{border:0;border-radius:12px;padding:8px 4px;font-size:12px;display:grid;gap:3px;justify-items:center} .ana-bottom button span{font-size:20px} .ana-menu{display:grid;gap:8px} .ana-menu button{text-align:left;justify-content:space-between;background:white;color:#39234d;border:1px solid #eee5f2;width:100%} .plan-hero{padding:14px!important;background:#f0e8f7!important;color:#39234d!important;border:1px solid #e5d8eb;box-shadow:none!important} .plan-hero h2{font-size:21px;margin:4px 0 8px} .plan-hero p{font-size:12px} .plan-hero .plan-eyebrow{display:none} .plan-progress{background:#fff!important;color:#39234d!important} .plan-day-nav{margin:12px 0!important} .plan-day-nav button{padding:8px 2px!important;min-width:0} .plan-exercise{padding:12px!important;box-shadow:none!important} .plan-heading{padding:12px!important} .exercise-editor{margin-top:3px} .exercise-editor summary{padding:6px 0} .plan-rest{margin:8px 0!important} footer{padding-bottom:90px!important} .ana-back{margin:0 0 10px} .ana-week-help{font-size:13px;margin:8px 0} .ana-week-help summary{cursor:pointer;color:#75459a} 
  </style><header><div class="wrap brand"><img class="avatar" src="/resources/fitness46-icon.png" alt="AnaFitness"><div><h1>AnaFitness</h1><p>Projeto Fitness 46</p></div><button class="button ghost" style="margin-left:auto" data-tab="perfil" aria-label="Meu perfil">Perfil</button></div></header><main class="wrap">${['plano','evolucao','mais'].includes(state.tab)?'':'<button class="button ghost ana-back" id="ana-back">← Voltar</button>'}<div id="view"></div></main><nav class="ana-bottom" aria-label="Navegação principal">${[['plano','Meu treino','▤'],['evolucao','Evolução','↗'],['mais','Mais','☰']].map(([id,label,icon])=>`<button data-tab="${id}" class="${(state.tab===id||(id==='mais'&&!['plano','evolucao'].includes(state.tab)))?'active':''}"><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}</nav>`;
  const v = document.getElementById('view');
  if(state.tab==='mais') v.innerHTML='<h2>Mais opções</h2><div class="ana-menu">'+tabs.filter(([id])=>!['plano','evolucao'].includes(id)).map(([id,label])=>'<button class="button" data-tab="'+id+'">'+esc(label)+' <span>›</span></button>').join('')+'</div>';
  if (state.tab === 'videoaulas') renderVideoaulas(v!);
  if (state.tab === 'conquistas') v.innerHTML = rewards46();
  if (state.tab === 'lipedema') renderLipedema(v!);
  if (state.tab === 'inicio') renderInicio(v!);

  if (state.tab === 'treinos') renderAtividade(v!);












const PELOTON_WEEKLY = [
  [['Bike Indoor · Low Impact Ride 20–30 min','https://www.onepeloton.com/classes/cycling'],['Core · 10 min Andy Speer','https://www.onepeloton.com/app']],
  [['Corrida HIIT · tiros curtos 20–25 min','https://www.onepeloton.com/classes/running'],['Yoga · 10 min Focus Flow Hips','https://www.onepeloton.com/classes/yoga-for-cross-training']],
  [['Bike Indoor · Low Impact Ride 20–30 min','https://www.onepeloton.com/classes/cycling'],['Yoga · 15 min Focus Flow Riders','https://www.onepeloton.com/classes/yoga-for-cross-training']],
  [['Bike · Low Impact Ride 15–20 min','https://www.onepeloton.com/classes/cycling'],['Core · 10 min Callie Gullickson','https://www.onepeloton.com/classes/bodyweight-exercises']],
  [['Corrida progressiva · 20–25 min opcional','https://www.onepeloton.com/classes/running'],['Yoga · 10 min Restorative','https://www.onepeloton.com/classes/10-minute-workouts']],
  [['Corrida HIIT progressiva · 20–30 min (ou bike)','https://www.onepeloton.com/classes/running'],['Core · 15 min Robin Arzón','https://www.onepeloton.com/classes']],
  [['Corrida de recuperação opcional · 15–20 min','https://www.onepeloton.com/classes/running'],['Yoga · 10 min For Runners','https://www.onepeloton.com/classes/yoga-for-cross-training']]
];
const ANA_RUNNING_PROGRESS = [
 'Terça · HIIT: 5 min aquecer; 6 × (1 min forte + 2 min recuperação); 5 min desacelerar. Velocidade dos tiros conforme esforço 7–8/10.',
 'Sexta · progressivo opcional: 5 min aquecer; 3 blocos de 4 min aumentando gradualmente a velocidade, separados por 2 min confortáveis; 5 min desacelerar. Não fazer se o funcional já for intenso.',
 'Sábado · HIIT progressivo: 5 min aquecer; 5 × (2 min forte + 2 min recuperação); 5 min desacelerar. Esforço 7–8/10, sem sprint máximo.',
 'Domingo · recuperação opcional, sem HIIT; preferir yoga se houver fadiga.'
];
function pelotonDayHTML(di) {
  const links = PELOTON_WEEKLY[di].map(([name,url]) => '<a class="button ghost" style="display:inline-block;margin:4px;white-space:normal" target="_blank" rel="noopener noreferrer" href="'+url+'">'+esc(name)+' ↗</a>').join('');
  return '<section class="card"><h3>🎧 Aulas Peloton · '+esc(weeklyPlan[di][0])+'</h3><p class="muted">Referências opcionais para corrida, bike, core e yoga. Core e yoga duram preferencialmente 10–15 minutos. Escolha a aula no catálogo e confirme a duração.</p><div style="display:flex;flex-wrap:wrap;gap:6px">'+links+'</div>' + ([1,4,5,6].includes(di) ? '<p><strong>Corrida estruturada:</strong> '+esc(ANA_RUNNING_PROGRESS[[1,4,5,6].indexOf(di)])+'</p><p class="muted">Progressão: semanas 1–2 tiros controlados; semanas 3–4, se sem sintomas, aumentar 0,3–0,5 km/h nos tiros; semanas 5–6 consolidar. Não aumentar duração e velocidade juntas.</p>' : '') + '<p class="muted">Substitua o cardio equivalente, sem duplicar Bike Indoor ou funcional. Com dor, inchaço ou cansaço, escolha yoga suave ou descanso. Algumas aulas exigem assinatura.</p></section>';
}
  if (state.tab === 'plano') {
    const week = weekKey();
    const restDay = Number.isInteger(state.weekRestDays[week]) ? state.weekRestDays[week] : defaultRest();
    const planDates=datesForWeek(); const plan=activePlan();
    const count = plan.reduce((sum, day, i) => sum + (i === restDay ? 0 : planForDay(i).length), 0);
    const completed = plan.reduce((sum, day, di) => sum + (di === restDay ? 0 : planForDay(di).filter((_, ei) => state.weekChecks[editKey(di,ei)]).length), 0);
    const di = selectedPlanDay;
    const [day, title, , finish] = plan[di];
    const items = planForDay(di);
    const dayCompleted = items.filter((_, ei) => state.weekChecks[editKey(di,ei)]).length;
    v.innerHTML = `<section class="plan-hero"><div class="plan-eyebrow">MEU TREINO</div><h2>Semana ${planDates[0]} a ${planDates[6]} 💜</h2><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="button ghost" data-week-shift="-1" ${weekIndex===0?'disabled':''}>← Anterior</button><button class="button ghost" data-week-shift="1" ${weekIndex===weeks.length-1?'disabled':''}>Próxima →</button></div><p>${phases[weekIndex]} · cargas editáveis, descanso flexível e registros por semana.</p><div class="plan-progress"><div class="plan-progress-top"><span>Progresso da semana</span><strong>${completed} de ${count} exercícios</strong></div><div class="plan-track"><span style="width:${Math.round(100 * completed / Math.max(1,count))}%"></span></div></div></section>
      <details class="ana-week-help"><summary>Cargas de referência e segurança</summary><p>Estimativas iniciais para ajustar no treino, não médias comprovadas para dois anos de prática. Os valores em kg variam entre máquinas. No leg press, conte somente as anilhas adicionadas no total; nos halteres, confira a indicação por halter. Ajuste com o profissional para terminar as séries com 2–3 repetições em reserva e sem dor. Com piora de dor cervical ou inchaço, reduza a carga ou interrompa. Seus valores salvos têm prioridade.</p></details>
      <div class="plan-day-nav" role="group" aria-label="Selecionar dia de treino">${plan.map(([d], i) => `<button type="button" data-plan-day="${i}" class="${i === di ? 'selected' : ''}" aria-pressed="${i === di}"><span>${['SEG','TER','QUA','QUI','SEX','SÁB','DOM'][i]}</span><strong>${planDates[i]}</strong></button>`).join('')}</div>
      <details class="ana-week-help"><summary>Alterar dia de descanso</summary><p>Escolha o dia de folga desta semana, sem perder o plano dos demais dias.</p><button type="button" data-rest-day="${di}" class="button ghost">${restDay === di ? '✓ Descanso selecionado — tocar para remover' : 'Marcar ' + esc(day) + ' como descanso'}</button></details>
      <section class="plan-workout"><div class="plan-heading"><div><span class="plan-kicker">${planDates[di]} · ${esc(day.toUpperCase())}</span><h3>${esc(title)}</h3><p>${items.length} atividades · cerca de 40–50 min, ajustável</p></div><span class="plan-count">${dayCompleted}/${items.length}</span></div>
      <div class="plan-exercises">${items.map(([name,dose],ei) => { const key = editKey(di,ei); const checked = !!state.weekChecks[key];
        const ownEdit=state.exerciseEdits[editKey(di,ei)];
        const prior=previousExercise(name);
        const edit=ownEdit||prior||{};
        const defaultInterval=/leg press|hip thrust|agachamento/i.test(name)?'90–120 s':/abdominal|prancha/i.test(name)?'45–60 s':'60–90 s';
        const interval=edit.interval||defaultInterval;
        const strength=/^\d+\s*[×x]/.test(dose)||!!edit.sets;
        const reference = ei < plan[di][2].length ? referenceLoads[name] : undefined;
        const hasSavedLoad = Object.prototype.hasOwnProperty.call(edit, 'load');
        const load = hasSavedLoad ? edit.load : (reference ? String(reference[0]) : '');
        const loadUnit = edit.loadUnit || (reference ? reference[1] : 'kg');
        name = edit.name || name;
        dose = ownEdit?.dose || (prior?.sets && prior?.reps ? prior.sets+' × '+prior.reps : prior?.dose) || dose;
        const progression=weekKey()>='2026-11-30'&&weekKey()<='2026-12-21'&&!ownEdit&&prior?.previousCompleted&&Number.isInteger(Number(prior.reps))&&Number(prior.reps)>=8&&Number(prior.reps)<=15&&Number(prior.load)>0&&!/abdominal|prancha/i.test(name);
        const nextReps=Number(prior?.reps)<15?String(Number(prior?.reps)+1):'12';
        return `<article class="plan-exercise ${checked ? 'is-done' : ''}"><label class="plan-exercise-main"><input type="checkbox" data-plan-check="${key}" ${checked ? 'checked' : ''}><span class="plan-exercise-info"><strong>${esc(name)}</strong><small>${esc(dose)}</small><span style="display:flex;flex-wrap:wrap;gap:6px;margin-top:7px"><span class="tag">Séries: ${esc(edit.sets || (String(dose).match(/^(\\d+)\\s*[×x]/)||[])[1] || '—')}</span><span class="tag">Repetições: ${esc(edit.reps || (String(dose).match(/^[0-9]+\\s*[×x]\\s*([^,]+)/)||[])[1] || '—')}</span><span class="tag">Carga: ${load !== '' ? esc(load)+' kg · '+esc(loadUnit.replace(/^kg\s*/i,'')) : '—'}${!hasSavedLoad && load !== '' ? ' (referência)' : ''}</span>${strength?`<span class="tag">Descanso: ${esc(interval)}</span>`:''}</span>${weekIndex>0?`<small>${ownEdit?'Editado nesta semana':prior?'Referência do histórico · mantenha se confortável':'Sem histórico correspondente · ajuste a carga com orientação'}</small>`:''}</span></label>
         ${progression?`<details class="exercise-editor"><summary>Progressão opcional</summary><p>Último exercício marcado como concluído. ${Number(prior.reps)<15?'Sugestão: '+nextReps+' repetições com a mesma carga.':'Sugestão: avaliar o menor incremento disponível na mesma máquina e retornar a 12 repetições.'} Não há registro suficiente para confirmar facilidade ou recuperação.</p><form data-progression="${editKey(di,ei)}"><input type="hidden" name="name" value="${esc(name)}"><input type="hidden" name="sets" value="${esc(edit.sets||'3')}"><input type="hidden" name="loadUnit" value="${esc(loadUnit)}"><input type="hidden" name="interval" value="${esc(interval)}"><label>Repetições<input name="reps" value="${nextReps}" required></label><label>Carga (kg)<input name="load" type="number" min="0" step="any" value="${esc(load)}" required></label><label><input type="checkbox" required> Completei o treino anterior com boa técnica, 2–3 repetições em reserva e sem piora de sintomas.</label><button class="button" type="submit">Aprovar ajuste</button></form></details>`:''}
        <details class="exercise-editor"><summary>✎ Editar séries, repetições, carga e descanso</summary>
          <form data-exercise-edit="${editKey(di,ei)}">
            <label>Nome<input name="name" value="${esc(name)}" required></label>
            <div class="edit-fields">
              <label>Séries<input name="sets" type="number" min="1" max="100" value="${esc(edit.sets || (String(dose).match(/^(\\d+)\\s*[×x]/)||[])[1] || '')}"></label>
              <label>Repetições<input name="reps" value="${esc(edit.reps || (String(dose).match(/^[0-9]+\\s*[×x]\\s*([^,]+)/)||[])[1] || '')}" placeholder="10–12"></label>
              <label>Carga (kg)<input name="load" type="number" min="0" step="any" value="${esc(load)}"></label>
            </div>
            <label>Como contar a carga<input name="loadUnit" value="${esc(loadUnit)}" placeholder="kg por halter, total ou por lado"></label>
            <label>Intervalo de descanso<input name="interval" value="${esc(strength?interval:edit.interval||'')}" placeholder="60–90 s"></label>
            <label>Duração / orientação<input name="dose" value="${esc(dose)}"></label>
            <button class="button" type="submit">Salvar exercício</button>
          </form>
        </details><details class="exercise-editor"><summary>▶ Demonstração e técnica</summary><p>Consulte o vídeo do movimento e ajuste postura e amplitude conforme sua orientação profissional.</p><p><a href="https://musclewiki.com/exercises" target="_blank" rel="noopener noreferrer">Biblioteca visual MuscleWiki ↗</a> · <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + ' execução correta exercício')}" target="_blank" rel="noopener noreferrer">Buscar demonstração específica ↗</a></p><small>Referências externas; interrompa se houver dor ou piora do inchaço.</small></details><div class="plan-exercise-links"><a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(name + ' exercício musculação execução')}" target="_blank" rel="noopener noreferrer">▧ Imagens</a><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + ' exercício execução correta')}" target="_blank" rel="noopener noreferrer">▷ Vídeos</a></div></article>`; }).join('')}</div>
      ${pelotonDayHTML(di)}
      <div class="plan-finish"><span>🚲</span><div><strong>Para finalizar</strong><p>${esc(finish)}</p></div></div></section>
      <section class="card">
        <h3>Adicionar exercício</h3>
        <form id="add-exercise-form">
          <label>Nome do exercício<input name="name" required></label>
          <label>Séries, repetições ou duração<input name="dose" required placeholder="3 × 12 ou 10 minutos"></label>
          <button class="button" type="submit">Adicionar ao treino de ${esc(day)}</button>
        </form>
        <p><button class="button ghost" data-tab="treinos">Registrar atividade e consultar histórico</button></p>
      </section>
      <details class="plan-tips"><summary>Orientações para treinar com segurança</summary><p>Aqueça por 3–5 minutos. Prefira cargas que deixem 2–3 repetições em reserva. Descanse 60–90 segundos entre séries principais.</p><p>Com lipedema e dor/inchaço, reduza intensidade ou interrompa se os sintomas piorarem. Evite movimentos que provoquem dor cervical. Ajuste o plano com o profissional responsável.</p><p>O plano oferece atividades nos sete dias, mas a meta habitual é seis sessões e um dia de descanso escolhido conforme recuperação. O descanso não deve ser compensado com excesso de exercício.</p></details>`;
  }
  if (state.tab === 'novembro') renderNovembro(v!);


  if (state.tab === 'videos') renderVideos(v!);










  if (state.tab === 'spotify') v.innerHTML = spotify46HTML();
  if (state.tab === 'alimentacao') renderAlimentacao(v!);










  if (state.tab === 'evolucao') renderEvolucao(v!);










  if (state.tab === 'saude') renderSaude(v!);










  if (state.tab === 'perfil') renderPerfil(v!);

}
registerEvents({render,weekKey,defaultRest,extraKey,anaNavHistory,shiftWeek:delta=>{weekIndex=Math.max(0,Math.min(weeks.length-1,weekIndex+delta));selectedPlanDay=0;},selectDay:day=>{selectedPlanDay=day;},getSelectedDay:()=>selectedPlanDay});
render();
