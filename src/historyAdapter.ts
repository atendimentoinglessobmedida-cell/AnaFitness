import {state} from './state';
import {backup,saveStoredState} from './backup';
import {mergeHistoryConflicts,type HistoryAdapter} from './historyTransport';
import {historyFields,isHistoryRecord,type HistoryEvent} from './historySync';

export const historyAdapter:HistoryAdapter={
 rules:{
  treinos:{path:['workouts'],shape:'list',accept:v=>historyFields(v,'date','name')},
  medidas:{path:['measurements'],shape:'list',accept:v=>historyFields(v,'date')},
  alimentação:{path:['meals'],shape:'list',accept:v=>historyFields(v,'date','description')},
  notas:{path:['notes'],shape:'list',accept:v=>historyFields(v,'date','description')},
  saúde:{path:['healthMetrics'],shape:'list',accept:v=>historyFields(v,'date','name','value')},
  lipedema:{path:['lipedemaLogs'],shape:'list',accept:isHistoryRecord},
  cargas:{path:['loadLog'],shape:'list',accept:v=>historyFields(v,'key','name','week')&&isHistoryRecord(v)&&typeof v.load==='number'},
  ajustes:{path:['exerciseEdits'],shape:'map',accept:isHistoryRecord},
  exercícios:{path:['extraExercises'],shape:'map',accept:v=>Array.isArray(v)&&v.every(row=>Array.isArray(row)&&row.length>=2&&row.every(item=>typeof item==='string'))},
  conclusão:{path:['weekChecks'],shape:'map',accept:v=>typeof v==='boolean'},
  descanso:{path:['weekRestDays'],shape:'map',accept:v=>typeof v==='number'&&Number.isInteger(v)&&v>=-1&&v<=6},
  trocas:{path:['settings','swaps'],shape:'map',accept:v=>Array.isArray(v)&&v.every(row=>Array.isArray(row)&&row.length===2&&row.every(i=>Number.isInteger(i)&&i>=0&&i<7))},

 },
 get:()=>state as unknown as Record<string,unknown>,
 commit:(next,conflicts)=>{
  try{
   const old=state as unknown as Record<string,unknown>;
   const prior=Array.isArray(old.historyConflicts)?old.historyConflicts as HistoryEvent[]:[];
   const incoming=mergeHistoryConflicts(prior,conflicts);
   const copy={...next,historyConflicts:incoming};
   if(prior.length!==incoming.length)backup('import');
   saveStoredState(copy);
   Object.assign(state,copy);
   return true;
  }catch{return false;}
 },
};
