import { state } from './state';
import { applyRecesso } from './data/planoRecesso';
import { weeks, weekGoals, loadAt, strengthOptions, strengthOptionsStart, type PlanDay } from './data/plano';
import { planForWeek, stableKey } from './migrations';
export const weekendCardioStart = weeks[1];
export const availableWeeks = () => [...new Set([...weeks,...Object.keys(state.productV2?.plans??{})])].sort();
export const plannedExercise = (day:number,index:number) => state.productV2?.plans[weekKey()]?.[day]?.[index];

export function planHasEnded(now = new Date()) {
 const end = new Date(availableWeeks().at(-1)+'T00:00:00');
 end.setDate(end.getDate()+7);
 return now >= end;
}
const todayLocal=new Date(); const todayKey=[todayLocal.getFullYear(),String(todayLocal.getMonth()+1).padStart(2,'0'),String(todayLocal.getDate()).padStart(2,'0')].join('-');
export let weekIndex=Math.max(0,availableWeeks().findLastIndex(w=>w<=todayKey));
export let selectedPlanDay=(todayLocal.getDay()+6)%7;
export const weekKey =()=>availableWeeks()[weekIndex];
export const datesForWeek =()=>Array.from({length:7},(_,i)=>{const d=new Date(weekKey()+'T12:00:00');d.setDate(d.getDate()+i);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});});
export const restSetting =():number|null=>{const v=state.settings?.defaultRest;return Number.isInteger(v)?(v as number):null;};
export const defaultRest =()=>restSetting()??(weekIndex===0?4:weekIndex===1?0:6);
export const goalPct =()=>weekGoals[weekIndex]?.[2]??1;
export const isDeload =()=>goalPct()<1;
export const goalLoad =(base:number)=>weekIndex===0?base:Math.min(base,loadAt(base,goalPct()));
// Plano da semana com as trocas de sessão (a posição do dia mantém o nome e as chaves salvas).
export const activePlan = (cardioStart = weekendCardioStart):PlanDay[]=>{
 const base=planForWeek(weekIndex);
 const approved=state.productV2?.plans[weekKey()];
 if(approved)return base.map(([name,focus,,note],di):PlanDay=>[name,focus,approved[di].map(row=>{
  const paused=row.reason?.startsWith('Dor ou inchaço relatado.');
  const dose=paused?row.reason!:row.sets&&row.reps?row.sets+'×'+row.reps:row.original[1]??'Ajustar';
  return [row.name,dose,row.id];
 }),note]);
 const swaps=state.settings?.swaps?.[weekKey()];
 const p=base.map(d=>[...d] as PlanDay);
 for(const [a,b] of (swaps||[])){
  const ta=[p[a][1],p[a][2],p[a][3]] as const;
  p[a][1]=p[b][1];p[a][2]=p[b][2];p[a][3]=p[b][3];
  p[b][1]=ta[0];p[b][2]=ta[1];p[b][3]=ta[2];
 }
 // Recurring weekend cardio from 28 November; keep historical weeks unchanged.
 if(weekKey()>=cardioStart&&weekKey()!=='2026-12-14'){
  const rest=Number.isInteger(state.weekRestDays[weekKey()])?state.weekRestDays[weekKey()]:defaultRest();
  const target=rest===5?6:5;
  const other=target===5?6:5;
  const name='Esteira — caminhada inclinada';
  const dose='30 min · inclinação 12% · velocidade 6 km/h; reduzir se esforço excessivo, dor ou inchaço';
  const cardio=/corrida|hiit|caminhada ou bicicleta|bicicleta ou elíptico/i;
  for(const i of [target,other]){
   const rows=p[i][2].map(x=>[...x]);
   const pos=rows.findIndex(x=>cardio.test(x[0]));
   if(i===target){if(pos>=0)rows.splice(pos,1,[name,dose]);else rows.unshift([name,dose]);}
   else if(pos>=0)rows.splice(pos,1,['Caminhada leve opcional','Ritmo confortável; sem repetir a caminhada inclinada semanal']);
   p[i][2]=rows;
   p[i][3]=i===target?'Caminhada inclinada semanal; não acumular corrida ou outro cardio intenso. '+p[i][3]:'Recuperação; caminhada inclinada programada no outro dia do fim de semana. '+p[i][3];
  }
 }

 if (weekKey() >= strengthOptionsStart) {
  for (const day of p) {
   const choices = strengthOptions[day[1]];
   if (!choices) continue;
   day[2] = [...day[2], ...choices];
   day[3] += ' Variações de força: escolha uma opção para substituir um movimento semelhante na sessão. Comece com carga leve e termine com 2–3 repetições em reserva.';
  }
 }

 // Só troca o plano padrão. A semana aprovada é tratada acima; registros e
 // rascunhos locais continuam exibidos na sessão original.
 const week=weekKey();
 const edits=[...Object.keys(state.exerciseEdits),...Object.keys(state.weekChecks)];
 const recorded=Object.values(state.productV2?.series??{});
 let draftKeys:string[]=[];
 try{
  const drafts:unknown=JSON.parse(sessionStorage.getItem('fitness46-ana-metric-drafts-v1')??'[]');
  if(Array.isArray(drafts))draftKeys=drafts.map(row=>String(row?.[0]??''));
 }catch{/* O navegador pode indisponibilizar armazenamento de sessão. */}
 return applyRecesso(week,p,day=>{
  const prefix=week+':'+day+':';
  // Manter a ficha de Natal ao ajustar a carga ou marcar uma série dela.
  const ownKey=prefix+'bracos-natal-';
  if(week==='2026-12-21'&&day===4&&
    (edits.some(k=>k.startsWith(ownKey))||draftKeys.some(k=>k.includes(ownKey)))&&
    !edits.some(k=>k.startsWith(prefix)&&!k.startsWith(ownKey))&&
    !swaps?.some(([a,b])=>a===day||b===day))return false;
  return !!swaps?.some(([from,to])=>from===day||to===day)||
   !!state.extraExercises[week+':'+day]?.length||
   edits.some(key=>key.startsWith(prefix))||
   recorded.some(set=>set.week===week&&set.day===day)||
   draftKeys.some(key=>key.includes(':'+prefix));
 });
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

export function shiftWeek(delta:number){weekIndex=Math.max(0,Math.min(availableWeeks().length-1,weekIndex+delta));selectedPlanDay=0;}
export function selectDay(day:number){selectedPlanDay=day;}
export const getSelectedDay=()=>selectedPlanDay;

export function todayPlan(){
 const now=new Date(),di=(now.getDay()+6)%7,mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-di);
 const key=[mon.getFullYear(),String(mon.getMonth()+1).padStart(2,'0'),String(mon.getDate()).padStart(2,'0')].join('-');
 const list=availableWeeks();
 const idx=list.indexOf(key);if(idx<0)return null;
 shiftWeek(idx-list.indexOf(weekKey()));selectDay(di);return di;
}
