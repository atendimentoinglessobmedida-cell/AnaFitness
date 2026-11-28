import {notify} from './feedback';
import { backup, loadStoredState, saveStoredState, exportOriginalData } from './backup';
import { migrateState, SCHEMA_VERSION } from './migrations';
import type { AppState } from './types';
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
export const saveListeners: (() => void)[] = [];
export const save = () => {
 if(storageBlocked)throw new Error('Gravação bloqueada.');
 try { saveStoredState(state); } catch(error) { stopUnsafeOperation(error); }
 for(const f of saveListeners){try{f();}catch{/* listeners opcionais */}}
};
