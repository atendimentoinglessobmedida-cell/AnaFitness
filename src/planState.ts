import { state } from './state';
import { weeks, weekGoals, loadAt, type PlanDay } from './data/plano';
import { planForWeek, stableKey } from './migrations';
const todayLocal=new Date(); const todayKey=[todayLocal.getFullYear(),String(todayLocal.getMonth()+1).padStart(2,'0'),String(todayLocal.getDate()).padStart(2,'0')].join('-');
export let weekIndex=Math.max(0,weeks.findLastIndex(w=>w<=todayKey));
export let selectedPlanDay=(todayLocal.getDay()+6)%7;
export const weekKey =()=>weeks[weekIndex];
export const datesForWeek =()=>Array.from({length:7},(_,i)=>{const d=new Date(weekKey()+'T12:00:00');d.setDate(d.getDate()+i);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});});
export const restSetting =():number|null=>{const v=state.settings?.defaultRest;return Number.isInteger(v)?(v as number):null;};
export const defaultRest =()=>restSetting()??(weekIndex===0?4:weekIndex===1?0:6);
export const goalPct =()=>weekGoals[weekIndex]?.[2]??1;
export const isDeload =()=>goalPct()<1;
export const goalLoad =(base:number)=>weekIndex===0?base:loadAt(base,goalPct());
// Plano da semana com as trocas de sessão (a posição do dia mantém o nome e as chaves salvas).
export const activePlan =():PlanDay[]=>{
 const base=planForWeek(weekIndex);
 const swaps=state.settings?.swaps?.[weekKey()];
 if(!swaps?.length)return base;
 const p=base.map(d=>[...d] as PlanDay);
 for(const [a,b] of swaps){
  const ta=[p[a][1],p[a][2],p[a][3]] as const;
  p[a][1]=p[b][1];p[a][2]=p[b][2];p[a][3]=p[b][3];
  p[b][1]=ta[0];p[b][2]=ta[1];p[b][3]=ta[2];
 }
 return p;
};
export const editKey =(di:number,ei:number)=>stableKey(weekKey(),di,planForDay(di)[ei]);
export const extraKey =(di:number)=>weekIndex===0?String(di):weekKey()+':'+di;
const normalizedExercise=(n:unknown)=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function previousExercise(name: string){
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



export const planForDay = (di:number) => [...activePlan()[di][2], ...(state.extraExercises[extraKey(di)] || [])];

export function shiftWeek(delta:number){weekIndex=Math.max(0,Math.min(weeks.length-1,weekIndex+delta));selectedPlanDay=0;}
export function selectDay(day:number){selectedPlanDay=day;}
export const getSelectedDay=()=>selectedPlanDay;
