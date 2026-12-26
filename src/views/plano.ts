import {coreCircuit,showCoreCircuit} from '../data/coreCircuit';
import {methodWeek,holidayRest} from '../data/planoRecesso';
import {reviewWeek} from '../weeklyReview';
import {availableWeeks,plannedExercise} from '../planState';
import {exerciseRest} from '../exerciseRest';
import { state } from '../state';
import { esc } from '../utils';
import { weeklyPlan, phases, referenceLoads, weekGoals } from '../data/plano';
import { suggestedLoad } from '../progression';
import { moverHTML } from './mover';
import { weekIndex, selectedPlanDay, weekKey, datesForWeek, defaultRest, restSetting, goalPct, isDeload, goalLoad, activePlan, editKey, planForDay, previousExercise } from '../planState';
const PELOTON_WEEKLY = [
  [['Bike Indoor · Low Impact Ride 20–30 min','https://www.onepeloton.com/classes/cycling'],['Core · 10 min Andy Speer','https://www.onepeloton.com/app']],
  [['Corrida HIIT · tiros curtos 20–25 min','https://www.onepeloton.com/classes/running'],['Yoga · 10 min Focus Flow Hips','https://www.onepeloton.com/classes/yoga-for-cross-training']],
  [['Bike Indoor · Low Impact Ride 20–30 min','https://www.onepeloton.com/classes/cycling'],['Yoga · 15 min Focus Flow Riders','https://www.onepeloton.com/classes/yoga-for-cross-training']],
  [['Bike · Low Impact Ride 15–20 min','https://www.onepeloton.com/classes/cycling'],['Core · 10 min Callie Gullickson','https://www.onepeloton.com/classes/bodyweight-exercises']],
  [['Corrida progressiva · 20–25 min opcional','https://www.onepeloton.com/classes/running'],['Yoga · 10 min Restorative','https://www.onepeloton.com/classes/10-minute-workouts']],
  [['Caminhada inclinada · 30 min (sábado ou domingo)','https://www.onepeloton.com/classes/running'],['Core · 15 min Robin Arzón','https://www.onepeloton.com/classes']],
  [['Caminhada leve de recuperação opcional','https://www.onepeloton.com/classes/running'],['Yoga · 10 min For Runners','https://www.onepeloton.com/classes/yoga-for-cross-training']]
];
const ANA_RUNNING_PROGRESS = [
 'Terça · HIIT: 5 min aquecer; 6 × (1 min forte + 2 min recuperação); 5 min desacelerar. Velocidade dos tiros conforme esforço 7–8/10.',
 'Sexta · progressivo opcional: 5 min aquecer; 3 blocos de 4 min aumentando gradualmente a velocidade, separados por 2 min confortáveis; 5 min desacelerar. Não fazer se o funcional já for intenso.',
 'Sábado · caminhada inclinada: 30 min, inclinação 12%, velocidade 6 km/h. Se sábado for descanso, fazer domingo; reduzir se necessário.',
 'Domingo · recuperação ou caminhada inclinada semanal se sábado foi descanso; não repetir nos dois dias.'
];
function pelotonDayHTML(di:number) {
  const links = PELOTON_WEEKLY[di].map(([name,url]) => '<a class="button ghost" style="display:inline-block;margin:4px;white-space:normal" target="_blank" rel="noopener noreferrer" href="'+url+'">'+esc(name)+' ↗</a>').join('');
  return '<section class="card"><h3>🎧 Aulas Peloton · '+esc(weeklyPlan[di][0])+'</h3><p class="muted">Referências opcionais para corrida, bike, core e yoga. Core e yoga duram preferencialmente 10–15 minutos. Escolha a aula no catálogo e confirme a duração.</p><div style="display:flex;flex-wrap:wrap;gap:6px">'+links+'</div>' + ([1,4,5,6].includes(di) ? '<p><strong>Cardio estruturado:</strong> '+esc(ANA_RUNNING_PROGRESS[[1,4,5,6].indexOf(di)])+'</p>'+ (di<5?'<p class="muted">Progressão: semanas 1–2 tiros controlados; semanas 3–4, se sem sintomas, aumentar 0,3–0,5 km/h nos tiros; semanas 5–6 consolidar. Não aumentar duração e velocidade juntas.</p>':'') : '') + '<p class="muted">Substitua o cardio equivalente, sem duplicar Bike Indoor ou funcional. Com dor, inchaço ou cansaço, escolha yoga suave ou descanso. Algumas aulas exigem assinatura.</p></section>';
}
function weekGoalHTML() {
  const g = weekGoals[weekIndex];
  if (!g) return '';
  const pct = Math.round((g[2] - 1) * 100);
  return '<section class="card"><h3>🎯 Meta da semana · '+esc(phases[weekIndex])+'</h3><p>Séries nos principais: <strong>'+g[0]+'</strong> · repetições: <strong>'+esc(g[1])+'</strong> · cargas: <strong>'+(pct===0?'base':(pct>0?'+':'−')+Math.abs(pct)+'% sobre a base')+'</strong></p><p>'+esc(g[3])+'</p></section>';
}
export function renderPlano(v: HTMLElement) {
    const week = weekKey();
    const restDay = holidayRest(week,4) ? 4 : Number.isInteger(state.weekRestDays[week]) ? state.weekRestDays[week] : defaultRest();
    const now = new Date(); const today = new Date(now.getFullYear(),now.getMonth(),now.getDate());
    const isToday = (i:number) => {const d = new Date(week+'T00:00:00'); d.setDate(d.getDate()+i); return d.getTime()===today.getTime();};
    const planDates=datesForWeek(); const plan=activePlan();
    const count = plan.reduce((sum, _day, i) => sum + (i === restDay ? 0 : planForDay(i).length), 0);
    const completed = plan.reduce((sum, _day, di) => sum + (di === restDay ? 0 : planForDay(di).filter((_, ei) => state.weekChecks[editKey(di,ei)]).length), 0);
    const di = selectedPlanDay;
    const [day, title, , finish] = plan[di];
    const items = planForDay(di);
    const review = reviewWeek(Object.values(state.productV2?.series??{}),week);
    const method=methodWeek(week,di);
    const holiday=holidayRest(week,di);
    const dayCompleted = items.filter((_, ei) => state.weekChecks[editKey(di,ei)]).length;
    const duration=week==='2026-12-14'?['40–50','45–55','30–40','65–80','30–40','70–85','25–40'][di]:'40–50';
    v.innerHTML = `<section class="plan-hero"><div class="plan-eyebrow">MEU TREINO</div><h2>Semana ${planDates[0]} a ${planDates[6]} 💜</h2><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="button ghost" data-week-shift="-1" ${weekIndex===0?'disabled':''}>← Anterior</button><button class="button ghost" data-week-shift="1" ${weekIndex===availableWeeks().length-1?'disabled':''}>Próxima →</button></div><div class="plan-progress"><div class="plan-progress-top"><span>Progresso da semana</span><strong>${completed} de ${count} exercícios</strong></div><div class="plan-track"><span style="width:${Math.round(100 * completed / Math.max(1,count))}%"></span></div></div></section>
      <button class="button" data-tab="hoje" style="width:100%;min-height:52px;margin:8px 0;font-size:17px">▶ Iniciar treino de hoje</button>
      ${holiday?'<p class="notice">01/01 · Academia fechada: descanso. Fichas já aprovadas e histórico permanecem salvos.</p>':''}
      ${method?`<details class="ana-week-help"><summary>Revisão semanal pelos resultados</summary><p>Meta: consistência e recuperação, não aumentar carga à força. Registre cada série (kg, repetições e reserva), no mesmo equipamento.</p><p>${esc(review)}</p><p>Revisão: compare registros da semana anterior e avalie sono, energia, dor e inchaço. Escolha até 3 ajustes: manter/reduzir carga diante de sintomas; progredir primeiro em repetições somente se duas sessões comparáveis e confortáveis; reduzir volume ou trocar exercício se a recuperação piorar. Priorize orientação do personal.</p><p>Alimentação: antes, faça um lanche/refeição habitual que tolere; depois, refeição com proteína, carboidrato e água. Não é dieta prescrita.</p></details>`:''}
      <details class="ana-week-help"><summary>Meta e orientações</summary>${weekGoalHTML()}</details>
      <details class="ana-week-help"><summary>Cargas de referência e segurança · ver mais</summary><p>Estimativas iniciais para ajustar no treino, não médias comprovadas para dois anos de prática. Os valores em kg variam entre máquinas. No leg press, conte somente as anilhas adicionadas no total; nos halteres, confira a indicação por halter. Ajuste com o profissional para terminar as séries com 2–3 repetições em reserva e sem dor. Com piora de dor cervical ou inchaço, reduza a carga ou interrompa. Seus valores salvos têm prioridade.</p></details>
      <div class="plan-day-nav" role="group" aria-label="Selecionar dia de treino">${plan.map(([_d], i) => `<button type="button" data-plan-day="${i}" class="${i === di ? 'selected' : ''}" aria-pressed="${i === di}"><span>${['SEG','TER','QUA','QUI','SEX','SÁB','DOM'][i]}</span><strong>${planDates[i]}</strong>${isToday(i)?'<small aria-label="Hoje">Hoje</small>':''}</button>`).join('')}</div>
      <details class="ana-week-help"><summary>Alterar dia de descanso</summary><p>Escolha o dia de folga desta semana, sem perder o plano dos demais dias.</p><button type="button" data-rest-day="${di}" class="button ghost">${restDay === di ? '✓ Descanso selecionado — tocar para remover' : 'Marcar ' + esc(day) + ' como descanso'}</button>${[0,2,4].includes(restDay) ? '<p class="notice">Este descanso cai em dia de aula (bike seg/qua, funcional sex à noite). Confirme se quer mesmo faltar.</p>' : ''}<p class="muted">Descanso padrão das próximas semanas:</p><div style="display:flex;gap:6px;flex-wrap:wrap">${[['0','Segunda'],['4','Sexta'],['-1','Sem descanso fixo'],['auto','Automático']].map(([n,l]) => { const cur = restSetting(); const on = n === 'auto' ? cur === null : cur === Number(n); return '<button type="button" data-default-rest="'+n+'" class="button '+(on?'':'ghost')+'">'+(on?'✓ ':'')+l+'</button>'; }).join('')}</div></details>
      <details class="ana-week-help ana-workout-options"><summary>Organizar treino</summary><div class="ana-actions"><button class="button ghost" data-tab="biblioteca">Buscar exercício</button><button class="button ghost" data-tab="produto">Planejar semana</button></div>${moverHTML(di, plan)}</details>
      <section class="plan-workout"><div class="plan-heading"><div><span class="plan-kicker">${planDates[di]} · ${esc(day.toUpperCase())}</span><h3>${esc(title)}</h3><p>${holiday?'Descanso programado · sem treino':`${items.length} atividades · cerca de ${duration} min, ajustável`}</p></div><span class="plan-count">${dayCompleted}/${items.length}</span></div>
      <div class="plan-exercises">${items.map(([name,dose],ei) => { const key = editKey(di,ei); const checked = !!state.weekChecks[key];
        const ownEdit=state.exerciseEdits[editKey(di,ei)];
        const prior=previousExercise(name);
        const edit=ownEdit||prior||{};
        const interval=exerciseRest(edit.name || name, edit.interval);
        const strength=/^\d+\s*[×x]/.test(dose)||!!edit.sets;
        const reference = ei < plan[di][2].length ? referenceLoads[name as keyof typeof referenceLoads] : undefined;
        const hasSavedLoad = Object.prototype.hasOwnProperty.call(edit, 'load');
        const sug = !ownEdit ? suggestedLoad(edit.name || name) : undefined;
        const planned=plannedExercise(di,ei);
        const load = ownEdit && hasSavedLoad ? edit.load : planned ? (planned.load ?? '') : sug ? String(sug.load) : (hasSavedLoad ? edit.load : (reference ? String(goalLoad(reference[0])) : ''));
        const loadUnit = edit.loadUnit || (reference ? reference[1] : 'kg');
        name = edit.name || name;
        dose = ownEdit?.dose || (key.includes(":bracos-natal-") ? dose : undefined) || (prior?.sets && prior?.reps ? prior.sets+' × '+prior.reps : prior?.dose) || dose;
        const progression=!method&&weekKey()>='2026-11-30'&&weekKey()<='2027-02-22'&&!isDeload()&&!ownEdit&&prior?.previousCompleted&&Number.isInteger(Number(prior.reps))&&Number(prior.reps)>=8&&Number(prior.reps)<=15&&Number(prior.load)>0&&!/abdominal|prancha/i.test(name);
        const nextReps=String(Math.min(15,Number(prior?.reps||12)+1));
        return `<article class="plan-exercise ${checked ? 'is-done' : ''}"><label class="plan-exercise-main"><input type="checkbox" data-plan-check="${key}" ${checked ? 'checked' : ''}><span class="plan-exercise-info"><strong>${esc(name)}</strong>${strength?'':`<small>${esc(dose)}</small>`}<span style="display:flex;flex-wrap:wrap;gap:6px;margin-top:7px"><span class="tag">Séries: ${esc((key.includes(":bracos-natal-") ? ownEdit?.sets : edit.sets) || (String(dose).match(/^(\d+)\s*[×x]/)||[])[1] || '—')}</span><span class="tag">Repetições: ${esc((key.includes(":bracos-natal-") ? ownEdit?.reps : edit.reps) || (String(dose).match(/^[0-9]+\s*[×x]\s*([^,]+)/)||[])[1] || '—')}</span><span class="tag">Carga: ${load !== '' ? esc(load)+' kg · '+esc(loadUnit.replace(/^kg\s*/i,'')) : '—'}${sug ? ' (sugerida)' : (!hasSavedLoad && load !== '' ? (weekIndex>0&&goalPct()!==1 ? ' (meta da semana)' : ' (referência)') : '')}</span>${strength?`<span class="tag">Descanso entre séries: ${esc(interval)}</span>`:''}${weekIndex>0&&reference&&goalPct()!==1?`<span class="tag">Meta: ${goalLoad(reference[0])} kg</span>`:''}</span></span></label>
         ${progression?`<details class="exercise-editor"><summary>Progressão opcional</summary><p>Último exercício marcado como concluído. ${Number(prior.reps)<15?'Sugestão: '+nextReps+' repetições com a mesma carga.':'Sugestão: manter as repetições e a carga tolerada.'} Não há registro suficiente para confirmar facilidade ou recuperação.</p><form data-progression="${editKey(di,ei)}"><input type="hidden" name="name" value="${esc(name)}"><input type="hidden" name="sets" inputmode="numeric" value="${esc(edit.sets||'3')}"><input type="hidden" name="loadUnit" value="${esc(loadUnit)}"><input type="hidden" name="interval" value="${esc(interval)}"><label>Repetições<input name="reps" inputmode="numeric" value="${nextReps}" required></label><label>Carga (kg)<input name="load" inputmode="decimal" type="number" min="0" step="any" value="${esc(load)}" required></label><label><input type="checkbox" required> Completei o treino anterior com boa técnica, 2–3 repetições em reserva e sem piora de sintomas.</label><button class="button" type="submit">Aprovar ajuste</button></form></details>`:''}
        <details class="exercise-editor"><summary>✎ Editar carga, séries e descanso</summary>
          <form data-exercise-edit="${editKey(di,ei)}">
            <label>Nome<input name="name" value="${esc(name)}" required></label>
            <div class="edit-fields">
              <label>Séries<input name="sets" inputmode="numeric" type="number" min="1" max="100" value="${esc((key.includes(":bracos-natal-") ? ownEdit?.sets : edit.sets) || (String(dose).match(/^(\d+)\s*[×x]/)||[])[1] || '')}"></label>
              <label>Repetições<input name="reps" inputmode="numeric" value="${esc((key.includes(":bracos-natal-") ? ownEdit?.reps : edit.reps) || (String(dose).match(/^[0-9]+\s*[×x]\s*([^,]+)/)||[])[1] || '')}" placeholder="10–12"></label>
              <label>Carga (kg)<div style="display:flex;align-items:center;gap:6px"><button type="button" class="button ghost" data-load-step="-1" aria-label="Diminuir carga em 1 kg">−</button><input name="load" inputmode="decimal" type="number" min="0" step="any" value="${esc(load)}" style="min-width:0;flex:1"><button type="button" class="button ghost" data-load-step="1" aria-label="Aumentar carga em 1 kg">+</button></div></label>
            </div>
            <label>Como contar a carga<input name="loadUnit" value="${esc(loadUnit)}" placeholder="kg por halter, total ou por lado"></label>
            <label>Intervalo de descanso<input name="interval" value="${esc(strength?interval:edit.interval||'')}" placeholder="60–90 s"></label>
            <label>Duração / orientação<input name="dose" value="${esc(dose)}"></label>
            <button class="button" type="submit">Salvar exercício</button>
          </form>
        </details><details class="exercise-editor"><summary>▶ Demonstração e técnica</summary><p>Consulte o vídeo do movimento e ajuste postura e amplitude conforme sua orientação profissional.</p><p><a href="https://musclewiki.com/exercises" target="_blank" rel="noopener noreferrer">Biblioteca visual MuscleWiki ↗</a> · <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + ' execução correta exercício')}" target="_blank" rel="noopener noreferrer">Buscar demonstração específica ↗</a></p><small>Referências externas; interrompa se houver dor ou piora do inchaço.</small></details><div class="plan-exercise-links"><a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(name + ' exercício musculação execução')}" target="_blank" rel="noopener noreferrer">▧ Imagens</a><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(name + ' exercício execução correta')}" target="_blank" rel="noopener noreferrer">▷ Vídeos</a></div></article>`; }).join('')}</div>
      ${!(week==='2026-12-28'||week==='2026-12-21'&&di===6)?`<details class="ana-week-help"><summary>Videoaulas opcionais</summary>${pelotonDayHTML(di)}</details>`:''}
      <div class="plan-finish"><span>🚲</span><div><strong>Para finalizar</strong><p>${esc(finish)}</p></div></div></section>
      ${showCoreCircuit(week,di)?`<details class="card"><summary>Circuito de core em casa · opcional</summary><p>Complementar e reutilizável, sem substituir a ficha do dia. ${esc(coreCircuit.rounds)}. Faça na ordem, sem pausa entre movimentos (ou descanse quando precisar). ${esc(coreCircuit.interval)}.</p><ol>${coreCircuit.exercises.map(x=>'<li><strong>'+esc(x.name)+' · '+esc(x.dose)+'</strong><br><small>'+esc(x.technique)+'</small></li>').join('')}</ol><p>Qualidade antes de velocidade. Pare se houver dor ou desconforto; não faça em dia de descanso nem compense treino perdido.</p><button class="button ghost" data-tab="treinos">Registrar atividade realizada</button></details>`:''}
      <details class="card"><summary>Adicionar exercício manualmente</summary>
        <form id="add-exercise-form">
          <label>Nome do exercício<input name="name" required></label>
          <label>Séries, repetições ou duração<input name="dose" required placeholder="3 × 12 ou 10 minutos"></label>
          <button class="button" type="submit">Adicionar ao treino de ${esc(day)}</button>
        </form>
        <p><button class="button ghost" data-tab="treinos">Registrar atividade e consultar histórico</button> <button class="button" data-tab="corrida">Registrar corrida com foto e vídeo</button></p>
      </details>
      <details class="plan-tips"><summary>Treine sem dor e respeite a recuperação · ver mais</summary><p>Aqueça por 3–5 minutos. Prefira cargas que deixem 2–3 repetições em reserva.</p><p>Com lipedema e dor/inchaço, reduza intensidade ou interrompa se os sintomas piorarem. Evite movimentos que provoquem dor cervical. Ajuste o plano com o profissional responsável.</p><p>O plano oferece atividades nos sete dias, mas a meta habitual é seis sessões e um dia de descanso escolhido conforme recuperação. O descanso não deve ser compensado com excesso de exercício.</p></details>`;
  }
