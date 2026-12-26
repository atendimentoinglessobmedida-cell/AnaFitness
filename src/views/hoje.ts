import {holidayRest} from '../data/planoRecesso';
import {effortFields,readSetEffort} from '../effortInput';
import {commitProduct,productData} from '../productStorage';
import {numberInput,isPersonalRecord} from '../productWeek';
import {notify} from '../feedback';
import {rowId} from '../migrations';
import {plannedExercise} from '../planState';
import {exerciseRest} from '../exerciseRest';
import {clearSavedWorkoutDraft} from '../workoutMetrics';
import { state, save } from '../state';
import { esc } from '../utils';
import { referenceLoads } from '../data/plano';
import { activePlan, editKey, planForDay, previousExercise, goalLoad, getSelectedDay } from '../planState';
import type { ExerciseEdit, Feeling } from '../types';
import { suggestedLoad, logSession } from '../progression';
import { weekKey } from '../planState';
import { date } from '../utils';

const SK = 'fitness46-hoje-sessao';
interface Session { sets: Record<string, number>; skip: Record<string, boolean>; fb?: string | null; }
const readSession = (): Session => {
  try { const s = JSON.parse(sessionStorage.getItem(SK) || 'null'); if (s && s.sets && s.skip) return s as Session; } catch { /* sessão nova */ }
  return { sets: {}, skip: {} };
};
const writeSession = (s: Session) => { try { sessionStorage.setItem(SK, JSON.stringify(s)); } catch { /* opcional */ } };

let restEnd = 0;
let restExercise = '';

interface Info { why: string; ei: number; key: string; name: string; dose: string; sets: number; reps: string; load: string; unit: string; interval: string; strength: boolean; done: boolean; base: ExerciseEdit; }
function info(di: number, ei: number): Info {
  const rows = planForDay(di);
  const [rawName, rawDose] = rows[ei];
  const key = editKey(di, ei);
  const own = state.exerciseEdits[key];
  const prior = previousExercise(rawName);
  const edit: ExerciseEdit = own || prior || {};
  const reference = ei < activePlan()[di][2].length ? referenceLoads[rawName] : undefined;
  const hasLoad = Object.prototype.hasOwnProperty.call(edit, 'load');
  const sug = !own ? suggestedLoad(edit.name || rawName) : undefined;
  const planned=plannedExercise(di,ei);
  const load = own && hasLoad ? String(edit.load??'') : planned ? String(planned.load??'') : sug ? String(sug.load) : (hasLoad ? String(edit.load ?? '') : (reference ? String(goalLoad(reference[0])) : ''));
  const unit = edit.loadUnit || (reference ? reference[1] : 'kg');
  const name = edit.name || rawName;
  const dose = own?.dose || (prior?.sets && prior?.reps ? prior.sets + ' × ' + prior.reps : prior?.dose) || rawDose;
  const sm = /^(\d+)\s*[×x]\s*([^,]+)/.exec(dose);
  const strength = !!sm || !!edit.sets;
  const sets = Math.max(1, Number(edit.sets || sm?.[1] || 1));
  const reps = String(edit.reps || sm?.[2] || '');
  const interval = exerciseRest(name,edit.interval);
  const { previousCompleted: _ignored, ...base } = edit;
  void _ignored;
  return { why: sug?.why || '', ei, key, name, dose, sets, reps, load, unit, interval, strength, done: !!state.weekChecks[key], base };
}
const restSeconds = (interval: string) => { const n = (interval.match(/\d+/g) || []).map(Number); return n.length ? Math.max(...n) : 60; };
const fmt = (s: number) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const timerText = () => { const r = Math.ceil((restEnd - Date.now()) / 1000); return restEnd && r > 0 ? 'Descanso após ' + restExercise + ' · ' + fmt(r) : ''; };

export function renderHoje(v: HTMLElement) {
  const di = getSelectedDay();
  const [day, title] = activePlan()[di];
  if(holidayRest(weekKey(),di)){
    v.innerHTML='<section class="card"><h2>01/01 · Descanso</h2><p>Academia fechada. Não compense a sessão; histórico e ficha aprovada continuam disponíveis.</p><button class="button ghost" data-tab="plano">Meu treino</button></section>';
    return;
  }
  const sess = readSession();
  const infos = planForDay(di).map((_, ei) => info(di, ei));
  const doneCount = infos.filter(i => i.done).length;
  const pending = infos.filter(i => !i.done);
  const active = pending.filter(i => !sess.skip[i.key]);
  const cur = active[0];
  const head = '<h2>Treino de ' + esc(day) + '</h2><p class="muted">' + esc(title) + '</p><div class="plan-progress"><div class="plan-progress-top"><span>Progresso de hoje</span><strong>' + doneCount + ' de ' + infos.length + '</strong></div><div class="plan-track"><span style="width:' + Math.round(100 * doneCount / Math.max(1, infos.length)) + '%"></span></div></div>';
  if (sess.fb) {
    const f = infos.find(i => i.key === sess.fb);
    if (f) {
      v.innerHTML = head + '<section class="card" style="text-align:center"><h3>Como foi ' + esc(f.name) + '?</h3><p class="muted">Isso ajusta a carga sugerida na próxima semana.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0"><button class="button" style="min-height:56px" data-hoje-fb="facil">😀 Foi fácil</button><button class="button" style="min-height:56px" data-hoje-fb="ok">🙂 Ok</button><button class="button ghost" style="min-height:56px" data-hoje-fb="pesado">😮‍💨 Pesado</button><button class="button ghost" style="min-height:56px" data-hoje-fb="dor">⚠️ Com dor</button></div><button class="button ghost" data-hoje-fbskip="1">Pular avaliação</button></section>';
      return;
    }
  }
  if (!pending.length) {
    v.innerHTML = head + '<section class="card"><h3>🎉 Treino concluído</h3><p>Todos os exercícios de hoje foram marcados. Registre a atividade para guardar no histórico.</p><button class="button" data-tab="treinos">Registrar atividade</button> <button class="button ghost" data-tab="plano">Voltar para Meu Treino</button></section>';
    return;
  }
  if (!cur) {
    v.innerHTML = head + '<section class="card"><h3>Exercícios pulados</h3><p>Você pulou ' + pending.length + ' exercício(s). Quer retomar agora?</p><button class="button" data-hoje-unskip="1">Retomar pulados</button></section>';
    return;
  }
  const n = countSets(cur.key,sess);
  const next = Math.min(cur.sets, n + 1);
  const loadNum = Number(cur.load);
  const hasLoad = cur.load !== '' && Number.isFinite(loadNum);
  const step = hasLoad && loadNum >= 12 ? 2.5 : 1;
  const why = cur.why ? '<small>💡 ' + esc(cur.why) + '</small>' : '';
  const ctl = cur.strength ? '<div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:14px 0"><button class="button ghost" style="font-size:26px;min-width:64px;min-height:56px" data-hoje-load="' + cur.ei + ':-' + step + '" aria-label="Diminuir carga">−</button><div style="text-align:center"><div style="font-size:34px;font-weight:700">' + (hasLoad ? esc(cur.load) : '—') + '</div><small>kg · ' + esc(cur.unit.replace(/^kg\s*/i, '')) + '</small><br>' + why + '</div><button class="button ghost" style="font-size:26px;min-width:64px;min-height:56px" data-hoje-load="' + cur.ei + ':' + step + '" aria-label="Aumentar carga">+</button></div>' : '';
  const action = cur.strength
    ? '<button class="button" style="width:100%;min-height:56px;font-size:18px" data-hoje-set="' + cur.ei + '">✓ Concluí a série ' + next + ' de ' + cur.sets + '</button>'
    : '<button class="button" style="width:100%;min-height:56px;font-size:18px" data-hoje-done="' + cur.ei + '">✓ Concluí este exercício</button>';
  const rest = infos.filter(i => i !== cur && !i.done).map(i => '<li>' + esc(i.name) + ' · ' + esc(i.dose) + (i.strength ? ' · descanso entre séries: ' + esc(i.interval) : '') + (sess.skip[i.key] ? ' (pulado)' : '') + '</li>').join('');
  v.innerHTML = head + '<section class="card" style="text-align:center"><span class="tag">Exercício ' + (doneCount + 1) + ' de ' + infos.length + '</span><h3 style="font-size:22px;margin:10px 0 4px">' + esc(cur.name) + '</h3><p>' + esc(cur.dose) + (cur.strength ? ' · séries feitas: ' + n + '/' + cur.sets : '') + '</p>' + (cur.strength ? '<p class="muted">Descanso entre séries: ' + esc(cur.interval) + '</p>' : '') + ctl + (cur.strength?effortFields:'') + (cur.strength?'<form data-hoje-metrics="'+cur.ei+'" style="text-align:left"><div class="edit-fields"><label>Séries<input name="sets" inputmode="numeric" type="number" min="1" max="30" required value="'+cur.sets+'"></label><label>Repetições<input name="reps" inputmode="numeric" required value="'+esc(cur.reps)+'"></label><label>Carga (kg)<input name="load" inputmode="decimal" type="number" min="0" step="any" value="'+esc(cur.load)+'"></label></div><button class="button ghost" type="submit">Salvar ajustes</button></form>':'') + action + '<p id="hoje-timer" role="timer">' + esc(timerText()) + '</p><button class="button ghost" data-hoje-skiprest="1"' + (timerText() ? '' : ' hidden') + '>Pular descanso</button> <button class="button ghost" data-hoje-skip="' + cur.ei + '">Pular exercício</button><p class="muted"><a href="https://www.youtube.com/results?search_query=' + encodeURIComponent(cur.name + ' exercício execução correta') + '" target="_blank" rel="noopener noreferrer">▷ Ver técnica</a>' + '</p></section>' + (rest ? '<details class="ana-week-help"><summary>Próximos exercícios</summary><ol>' + rest + '</ol></details>' : '') + '<p><button class="button ghost" data-tab="plano">Sair do modo treino</button></p>';
  const b=v.querySelector<HTMLButtonElement>('[data-hoje-set]');
  if(b){
    const when=new Date(weekKey()+'T12:00:00Z');when.setUTCDate(when.getUTCDate()+di);
    attach(b,cur.name,()=>Object.values(productData().series),when.toISOString().slice(0,10),()=>next,cur.sets,Number(String(cur.reps).split('–').pop())||0,hasLoad?loadNum:null);
  }
}

import {attach,type Line} from '../trainingKit';
function countSets(key:string,session:Session) {
 const prefix=key+':set:';
 return Math.max(session.sets[key]??0,...Object.values(productData().series).filter(item=>item.id.startsWith(prefix)).map(item=>item.number));
}

export function registerHoje(render: () => void) {
  setInterval(() => {
    const el = document.getElementById('hoje-timer');
    if (!el || !restEnd) return;
    const r = Math.ceil((restEnd - Date.now()) / 1000);
    if (r > 0) { el.textContent = 'Descanso após ' + restExercise + ' · ' + fmt(r); return; }
    restEnd = 0;
    el.textContent = '✓ Descanso concluído.';
    document.querySelector<HTMLButtonElement>('[data-hoje-skiprest]')?.setAttribute('hidden','');
    try { navigator.vibrate?.([200, 100, 200]); } catch { /* sem vibração */ }
  }, 1000);
  document.addEventListener('submit',e=>{
   const form=e.target;if(!(form instanceof HTMLFormElement)||form.dataset.hojeMetrics===undefined)return;
   e.preventDefault();const i=info(getSelectedDay(),Number(form.dataset.hojeMetrics));const d=new FormData(form);
   const sets=String(d.get('sets')||i.sets),reps=String(d.get('reps')||i.reps),load=String(d.get('load')??i.load);
   state.exerciseEdits[i.key]={...i.base,name:i.name,sets,reps,load,loadUnit:i.unit,interval:i.interval,dose:sets+' × '+reps};save();clearSavedWorkoutDraft(form);render();
  });
  document.addEventListener('click', e => {
    const t = e.target instanceof Element ? e.target.closest('button') : null;
    if (!t || state.tab !== 'hoje') return;
    const d = t.dataset;
    const di = getSelectedDay();
    const at = (ei: string) => info(di, Number(ei));
    if (d.hojeSet !== undefined) {
      const i = at(d.hojeSet); const sess = readSession();
      const form=document.querySelector<HTMLFormElement>('form[data-hoje-metrics="'+i.ei+'"]');
      if(form&&!form.reportValidity())return;
      const fields=form?new FormData(form):undefined;
      const sets=numberInput(fields?.get('sets'))??i.sets;
      const line:Line|undefined=t.dataset.line?JSON.parse(t.dataset.line):undefined;
      const reps=line?.reps??numberInput(fields?.get('reps'))??numberInput(i.reps);
      const load=line?.load??numberInput(fields?.get('load'))??numberInput(i.load);
      const n=countSets(i.key,sess)+1;
      if(n>sets){notify('As séries deste exercício já foram registradas.');return;}
      const id=i.key+':set:'+n;
      const product=productData();
      const card=t.closest('section');
      const effort=card?readSetEffort(card):{};
      if(!effort)return;
      const entry={...effort,...line,id,week:weekKey(),day:di,exerciseId:rowId(planForDay(di)[i.ei]),name:i.name,reps,load,number:n,at:new Date().toISOString()};
      if(!commitProduct({...product,series:{...product.series,[id]:entry}}))return;
      delete t.dataset.line;
      sess.sets[i.key]=n;
      let lastOfAll=false;
      if(n>=sets){
       state.exerciseEdits[i.key]={...i.base,name:i.name,sets:String(sets),reps:String(reps??i.reps),load:String(load??''),loadUnit:i.unit,interval:i.interval,dose:sets+' × '+(reps??i.reps)};
       state.weekChecks[i.key]=true;
       sess.fb=i.key;
       save();
       lastOfAll=planForDay(di).every((_,ei)=>state.weekChecks[editKey(di,ei)]||sess.skip[editKey(di,ei)]);
      }
      writeSession(sess);
      notify(product.gamification&&isPersonalRecord(Object.values(product.series),entry)?'Série salva. Nova maior carga registrada para este exercício.':'Série salva neste aparelho.');
      restExercise = i.name;
      restEnd = lastOfAll ? 0 : Date.now() + restSeconds(i.interval) * 1000;
      render(); return;
    }
    if (d.hojeDone !== undefined) { const i = at(d.hojeDone); state.weekChecks[i.key] = true; save(); restEnd = 0; render(); return; }
    if (d.hojeSkip !== undefined) { const i = at(d.hojeSkip); const sess = readSession(); sess.skip[i.key] = true; writeSession(sess); restEnd = 0; render(); return; }
    if (d.hojeFbskip !== undefined) { writeSession({ ...readSession(), fb: null }); render(); return; }
    if (d.hojeFb !== undefined) {
      const sess = readSession(); const i = planForDay(di).map((_, ei) => info(di, ei)).find(x => x.key === sess.fb);
      if (i) { logSession({ key: i.key, date: date(), week: weekKey(), name: i.name, load: Number(i.load) || 0, sets: i.sets, reps: i.reps, fb: d.hojeFb as Feeling }); save(); }
      writeSession({ ...sess, fb: null }); render(); return;
    }
    if (d.hojeUnskip !== undefined) { writeSession({ ...readSession(), skip: {} }); render(); return; }
    if (d.hojeSkiprest !== undefined) { restEnd = 0; const el = document.getElementById('hoje-timer'); if (el) el.textContent = ''; t.hidden = true; return; }
    if (d.hojeLoad !== undefined) {
      const [ei, delta] = d.hojeLoad.split(':'); const i = at(ei);
      const cur = Number(i.load); const next = Math.max(0, Math.round(((Number.isFinite(cur) ? cur : 0) + Number(delta)) * 100) / 100);
      state.exerciseEdits[i.key] = { ...i.base, name: i.name, sets: String(i.sets), reps: i.reps, load: String(next), loadUnit: i.unit, interval: i.interval, dose: i.dose };
      save(); render();
    }
  });
}
