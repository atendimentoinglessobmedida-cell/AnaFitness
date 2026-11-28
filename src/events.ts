import {treadmillNotes} from './treadmillForm';
import {clearSavedWorkoutDraft} from './workoutMetrics';
import {notify,ask} from './feedback';
import { refreshExercise, refreshProgress } from './exerciseRender';
import { state, save, base } from './state';
import { backup, saveStoredState, exportBackup, confirmBackupExport, exportLocalCopy } from './backup';
import { migrateState, newExtraId } from './migrations';
import type { Activity, Meal, Measurement, HealthNote, HealthMetric, Profile } from './types';
const formValues = (form: HTMLFormElement): Record<string,string> => Object.fromEntries(Array.from(new FormData(form).entries(), ([key,value])=>[key,String(value)]));
export interface EventContext {
 render: () => void;
 weekKey: () => string;
 defaultRest: () => number;
 shiftWeek: (delta: number) => void;
 selectDay: (day: number) => void;
 getSelectedDay: () => number;
 extraKey: (day: number) => string;
 anaNavHistory: string[];
}
export function registerEvents({render,weekKey,defaultRest,shiftWeek,selectDay,getSelectedDay,extraKey,anaNavHistory}: EventContext) {
document.addEventListener('change', e => { if (e.target instanceof HTMLInputElement && e.target.dataset.planCheck !== undefined) { state.weekChecks[e.target.dataset.planCheck] = e.target.checked; save(); e.target.closest('.plan-exercise')?.classList.toggle('is-done',e.target.checked); refreshProgress(); } });
document.addEventListener('click', async e => {
  const t = e.target instanceof Element ? e.target.closest('button') : null;
  if (!t) return;
  if (t.hasAttribute('data-backup-import')) {
    document.getElementById('ana-import')?.click();
    return;
  }
  if(t.dataset.loadStep!==undefined){
    const input=t.closest('form')?.querySelector<HTMLInputElement>('input[name="load"]');
    if(input){const n=input.valueAsNumber;input.value=String(Math.max(0,Math.round(((Number.isFinite(n)?n:0)+Number(t.dataset.loadStep))*100)/100));input.dispatchEvent(new Event('input',{bubbles:true}));}
    return;
  }
  if (t.dataset.defaultRest !== undefined) {
    state.settings ||= {};
    if (t.dataset.defaultRest === 'auto') delete state.settings.defaultRest; else state.settings.defaultRest = Number(t.dataset.defaultRest);
    save();
    render();
    return;
  }
  if (t.dataset.restDay !== undefined) {
    const week = weekKey();
    const currentRest = Number.isInteger(state.weekRestDays[week]) ? state.weekRestDays[week] : defaultRest();
    state.weekRestDays[week] = currentRest === Number(t.dataset.restDay) ? -1 : Number(t.dataset.restDay);
    save();
    render();
    return;
  }
  if (t.dataset.weekShift !== undefined) { shiftWeek(Number(t.dataset.weekShift)); render(); return; }
  if (t.dataset.planDay !== undefined) { selectDay(Number(t.dataset.planDay)); render(); return; }
  if (t.id === 'ana-back') { state.tab=anaNavHistory.pop()||'plano'; save(); render(); return; }
  if (t.dataset.tab) {
    if(state.tab!==t.dataset.tab)anaNavHistory.push(state.tab);
    state.tab = t.dataset.tab;
    save();
    render();
  }
  if (t.dataset.delete) {
    const [k, i] = t.dataset.delete.split(':');
    if (k !== 'workouts' && k !== 'meals' && k !== 'measurements' && k !== 'notes') return;
    const list = state[k] as (Activity|Meal|Measurement|HealthNote)[];
    const index = Number(i);
    const item = list[index];
    if (!item || !(await ask('Excluir este registro?', 'Excluir registro'))) return;
    const currentIndex = list.indexOf(item);
    if (currentIndex < 0) return;
    list.splice(currentIndex, 1);
    save();
    render();
    notify('Registro excluído.', () => {
      if (!list.includes(item)) list.splice(Math.min(currentIndex, list.length), 0, item);
      save();
      render();
    });
  }
  if (t.dataset.localCopy) {
    try { exportLocalCopy(t.dataset.localCopy); } catch (error) { notify(String(error)); }
    return;
  }
  if (t.id === 'export') {
    try {
      exportBackup(state);
      if(await ask('O arquivo de backup foi salvo corretamente?')){
        confirmBackupExport();
        render();
      }
    } catch(error) { notify(String(error)); }
  }
});
document.addEventListener('submit', e => {
  const form = e.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id === 'health-metric-form') {e.preventDefault();const d=formValues(form);(state.healthMetrics ||= []).push(d as unknown as HealthMetric);save();render();return;}
  if (form.id === 'lipedema-form') { e.preventDefault(); const d=formValues(form); (state.lipedemaLogs ||= []).push(d);save();render();return; }
  if(form.matches('[data-progression]')){
    e.preventDefault();
    if(!form.reportValidity())return;
    const values=formValues(form);
    values.dose=values.sets+' × '+values.reps;
    state.exerciseEdits[form.dataset.progression!]=values;
    save();clearSavedWorkoutDraft(form);refreshExercise(form);return;
  }
  if (form.matches('[data-exercise-edit]')) {
    e.preventDefault();
    state.exerciseEdits[form.dataset.exerciseEdit!] = formValues(form);
    save();
    clearSavedWorkoutDraft(form);
    refreshExercise(form);
    return;
  }
  if (form.id === 'add-exercise-form') {
    e.preventDefault();
    const data = formValues(form);
    if (!String(data.name).trim() || !String(data.dose).trim()) return;
    (state.extraExercises[extraKey(getSelectedDay())] ||= []).push([String(data.name).trim(), String(data.dose).trim(), newExtraId()]);
    save();
    render();
    return;
  }
  if (!form.id) return;
  const map = {
    'workout-form': 'workouts',
    'meal-form': 'meals',
    'measure-form': 'measurements',
    'health-form': 'notes',
    'profile-form': 'profile',
  };
  const key = map[form.id as keyof typeof map];
  if (!key) return;
  e.preventDefault();
  const d = formValues(form);
  if (key === 'profile') state.profile = d as unknown as Profile;
  else if(key==='workouts') {
    const notes = treadmillNotes(form,d.notes ?? '',d.name);
    if (notes === null) return;
    state.workouts.push({...d,notes} as unknown as Activity);
  }
  else if(key==='meals')state.meals.push(d as unknown as Meal);
  else if(key==='measurements')state.measurements.push(d as unknown as Measurement);
  else if(key==='notes')state.notes.push(d as unknown as HealthNote);
  save();
  render();
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

document.addEventListener('change', async e => {
  const input = e.target;
  if (!(input instanceof HTMLInputElement) || input.id !== 'ana-import' || !input.files?.[0]) return;
  try {
    const file = input.files[0];
    if (file.size > 5000000) throw new Error('Arquivo muito grande.');
    const data = JSON.parse(await file.text());
    const obj = (v: unknown) => v !== null && typeof v === 'object' && !Array.isArray(v);
    const arrays = ['workouts','measurements','meals','notes','plan'];
    const maps = ['weekChecks','exerciseEdits','extraExercises','weekRestDays'];
    if (!obj(data) || !obj(data.profile) || typeof data.profile.name !== 'string' ||
        !arrays.every(k => Array.isArray(data[k])) || !obj(data.weekChecks) ||
        !maps.every(k => data[k] === undefined || obj(data[k])) ||
        !['healthMetrics','lipedemaLogs'].every(k => data[k] === undefined || Array.isArray(data[k])))
      throw new Error('Formato de backup AnaFitness inválido.');
    if (!await ask('Restaurar o backup de ' + data.profile.name + '? Os dados atuais serão substituídos, com uma cópia de segurança local.')) return;
    const restored = {...structuredClone(base), ...data, tab:'inicio', exerciseEdits:data.exerciseEdits || {}, extraExercises:data.extraExercises || {}, weekRestDays:data.weekRestDays || {}};
    backup('import');
    saveStoredState(migrateState(restored));
    location.reload();
  } catch (err) {
    notify('Não foi possível importar: ' + (err instanceof Error ? err.message : 'arquivo inválido'));
  } finally { input.value = ''; }
});

}
