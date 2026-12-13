import { weeklyPlan, originalAnaPlan, weeks, weekGoals, type PlanDay } from './data/plano';
import {PLANO_ANA_2026_12_14} from './data/planoDec14';
export const SCHEMA_VERSION = 2;
const firstWeek = weeks[0];
type Row = readonly (string | undefined)[];
type Data = Record<string, any>;
export const exerciseId = (name: string) => encodeURIComponent(name.normalize('NFC').trim().toLocaleLowerCase('pt-BR'));
export const rowId = (row: Row) => row[2] || 'plan-' + exerciseId(row[0] ?? '');
export const stableKey = (week: string, day: number, row: Row) => week+':'+day+':'+rowId(row);
export function planForWeek(index: number): PlanDay[] {
 if(weeks[index]==='2026-12-14')return structuredClone(PLANO_ANA_2026_12_14);
 return index===0?weeklyPlan:weeklyPlan.map((d,i): PlanDay=>{
 const source=i===4?weeklyPlan[0]:d;
 const items=source[2].filter(x=>!x[0].includes('alternativa opcional')).map(x=>[...x]);
 if(i===4)items[items.length-1]=['Funcional de baixo impacto (se houver)','15–20 min, substitui cardio'];
 if(i===5||i===6)items[0]=['Caminhada ou bicicleta confortável','15–25 min, ritmo conversável'];
 return [d[0],i===4?'Superiores + funcional adaptado':source[1].replace(' · realizado',''),items,'Ajuste à recuperação; não some aulas ao cardio. '+((weekGoals[index]?.[2]??1)<1?'Reduza volume e intensidade.':index>=3?'Progrida somente se confortável, mantendo 2–3 repetições em reserva.':'Mantenha cargas toleradas.')];
 });
}
export function newExtraId(){return 'extra-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
export function migrateState(input: Data): Data {
 if(input.schemaVersion===SCHEMA_VERSION)return input;
 if(input.schemaVersion!==undefined && input.schemaVersion!==1)throw Error('Versão de dados não suportada.');
 const state=structuredClone(input);
 const originalEdits=structuredClone(state.exerciseEdits||{});
 const originalChecks=structuredClone(state.weekChecks||{});
 state.exerciseEdits ||= {};state.weekChecks ||= {};state.extraExercises ||= {};state.weekRestDays ||= {};
 if(!state.anaScheduleNov17Applied){
  const old={...state.exerciseEdits},checks={...state.weekChecks};
  state.anaPreviousWeekBackup={exerciseEdits:old,weekChecks:Object.fromEntries(Object.entries(checks).filter(([k])=>k.startsWith('2026-11-16:')))};
  const next={...old},nextChecks={...checks};
  for(let d=0;d<7;d++)for(let j=0;j<weeklyPlan[d][2].length;j++){
   const name=weeklyPlan[d][2][j][0],sources:number[][]=[];
   originalAnaPlan.forEach((rows,od)=>rows.forEach((x,oj)=>{if(x[0]===name)sources.push([od,oj]);}));
   const source=sources.find(([od,oj])=>old[od+':'+oj])||sources[0];
   const key=d+':'+j,check=firstWeek+':'+key;
   if(source&&old[source[0]+':'+source[1]])next[key]={...old[source[0]+':'+source[1]]};else delete next[key];
   if(sources.some(([od,oj])=>checks[firstWeek+':'+od+':'+oj]))nextChecks[check]=true;else delete nextChecks[check];
  }
  state.exerciseEdits=next;state.weekChecks=nextChecks;state.weekRestDays[firstWeek]=4;state.anaScheduleNov17Applied=true;
 }
 for(const [key,rows] of Object.entries(state.extraExercises) as [string,string[][]][]){
  if(!Array.isArray(rows))throw Error('Exercícios adicionais inválidos.');
  state.extraExercises[key]=rows.map((row,i)=>{if(!Array.isArray(row)||typeof row[0]!=='string')throw Error('Exercício adicional inválido.');return [row[0],row[1],row[2]||'extra-legacy-'+i];});
 }
 const edits:Data={},checks:Data={},unresolvedEdits:Data={},unresolvedChecks:Data={},mapped:Data={};
 const resolve=(key:string)=>{
  const m=/^(?:(\d{4}-\d{2}-\d{2}):)?([0-6]):(\d+)$/.exec(key);
  if(!m)return;
  const week=m[1]||firstWeek,day=Number(m[2]),index=Number(m[3]),wi=weeks.indexOf(week);
  if(wi<0)return;
  const rows=[...planForWeek(wi)[day][2],...(state.extraExercises[wi===0?String(day):week+':'+day]||[])] as Row[];
  const row=rows[index];if(!row||rows.filter(x=>rowId(x)===rowId(row)).length!==1)return;
  return {row,key:stableKey(week,day,row),legacy:week+':'+day+':'+index};
 };
 for(const [key,value] of Object.entries(state.exerciseEdits)){
  const r=resolve(key),v=value as Data;
  if(!r||typeof v?.name!=='string'||exerciseId(v.name)!==exerciseId(r.row[0] ?? '')||Object.hasOwn(edits,r.key)){unresolvedEdits[key]=value;continue;}
  edits[r.key]=value;mapped[r.legacy]=r.key;
 }
 for(const [key,value] of Object.entries(state.weekChecks)){
  // Only migrate checks whose exercise identity is independently supported by a matching edit.
  const r=resolve(key);
  if(!r||mapped[r.legacy]!==r.key||Object.hasOwn(checks,r.key)){unresolvedChecks[key]=value;continue;}
  checks[r.key]=value;
 }
 state.legacyHistoryV1={exerciseEdits:originalEdits,weekChecks:originalChecks,unresolvedEdits,unresolvedChecks};
 state.exerciseEdits=edits;state.weekChecks=checks;state.schemaVersion=SCHEMA_VERSION;
 return state;
}
