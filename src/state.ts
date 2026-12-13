import {notify} from './feedback';
import { backup, loadStoredState, saveStoredState, exportOriginalData } from './backup';
import { migrateState, SCHEMA_VERSION } from './migrations';
import type { AppState } from './types';
import {weeks} from './data/plano';
import {planForWeek} from './migrations';
import {makeRow} from './productWeek';
export const base: AppState = {
  profile: {
    name: 'Ana Tassi',
    age: '46',
    goal: 'Perda de peso com fortalecimento e condicionamento',
    weight: '',
    waist: '',
    height: '',
    days: '',
  },
  workouts: [],
  measurements: [],
  meals: [],
  notes: [],
  weekChecks: {},
  exerciseEdits: {},
  extraExercises: {},
  weekRestDays: {},
  plan: [],
  tab: 'inicio',
};
let storageBlocked = false;
export function stopUnsafeOperation(error: unknown): never {
 storageBlocked = true;
 const message = error instanceof Error ? error.message : String(error);
 const root = document.getElementById('app');
 if(root){
  root.innerHTML='<main class="wrap"><section class="card"><h2>Proteção dos seus dados</h2><p id="storage-error"></p><p>Os dados existentes não serão substituídos por um estado vazio.</p><button class="button" id="recover-original">Exportar dados originais</button><p><button class="button ghost" id="retry-storage">Tentar novamente</button></p></section></main>';
  root.querySelector('#storage-error')!.textContent=message;
  root.querySelector('#recover-original')!.addEventListener('click',()=>{try{exportOriginalData();}catch(e){notify(String(e));}});
  root.querySelector('#retry-storage')!.addEventListener('click',()=>location.reload());
 }
 throw new Error(message);
}
export let state: AppState;
try {
 backup();
 state = {...structuredClone(base), ...(loadStoredState() || {})} as AppState;
} catch(error) {
 stopUnsafeOperation(error);
}
state.tab = 'plano';
state.exerciseEdits ||= {};
state.extraExercises ||= {};
state.weekRestDays ||= {};
state.settings ||= {};
if(state.schemaVersion!==SCHEMA_VERSION){
 try { backup('migration'); const migrated=migrateState(state); saveStoredState(migrated); state=migrated as AppState; }
 catch(error){stopUnsafeOperation(error);}
}
// Replanejamento solicitado para 14–20/12. O histórico anterior é guardado e
// nenhuma semana já iniciada é sobrescrita. As cargas continuam vindo dos
// registros locais através dos nomes estáveis dos exercícios.
if(!state.anaDec14LongPlanApplied){
 const target='2026-12-14';
 const started=Object.keys(state.weekChecks).some(key=>key.startsWith(target+':'))||
  Object.keys(state.exerciseEdits).some(key=>key.startsWith(target+':'))||
  Object.values(state.productV2?.series??{}).some(set=>set.week===target);
 if(!started){
  const index=weeks.indexOf(target),rows=planForWeek(index).map(day=>day[2]);
  if(state.productV2?.plans[target]){
   const previous=structuredClone(state.productV2.plans[target]);
   (state.productV2.planHistory??={})[target]=[...(state.productV2.planHistory?.[target]??[]),previous];
   state.productV2.plans[target]=rows.map((day,di)=>day.map((row,ri)=>
    makeRow(row[0],row,[],'ana-dec14-'+di+'-'+ri,null)));
  }
 }
 state.anaDec14LongPlanApplied=true;
 try { backup('migration'); saveStoredState(state); } catch(error) { stopUnsafeOperation(error); }
}
export const saveListeners: (() => void)[] = [];
export const save = () => {
 if(storageBlocked)throw new Error('Gravação bloqueada.');
 try { saveStoredState(state); } catch(error) { stopUnsafeOperation(error); }
 for(const f of saveListeners){try{f();}catch{/* listeners opcionais */}}
};
