import {summarizeEffort} from './effortInput';
import {historyAdapter} from './historyAdapter';
import {createProductCloud} from './productCloud';
import {date} from './utils';
import {weeks,weekGoals,referenceLoads} from './data/plano';
import {state} from './state';
import {activePlan,weekIndex,weekKey} from './planState';
import {rowId} from './migrations';
import {LIBRARY} from './library';
import {esc} from './utils';
import {productPanel} from './productPanel';
import {commitProduct,productData} from './productStorage';
import {makeRow,normalizeExercise,numberInput,type Evidence} from './productWeek';

let cloud:ReturnType<typeof createProductCloud>|undefined;
export function initProductCloud(){
 cloud??=createProductCloud({namespace:'anafitness',history:historyAdapter,key:'fitness46-ana-tassi-v1',get:productData,write:commitProduct,
  canApplyPlan:week=>week>date()&&!Object.keys(state.weekChecks).some(key=>key.startsWith(week+':'))&&
   !Object.keys(state.exerciseEdits).some(key=>key.startsWith(week+':'))&&!Object.values(productData().series).some(set=>set.week===week),
 });
 return cloud;
}
export function renderProduct(root:HTMLElement,close:()=>void) {
 const catalog=()=>LIBRARY.map(([name,muscle,equipment])=>({name,muscle,equipment}));
 root.innerHTML='<div id="product-local"></div><section class="card" id="product-cloud"></section>';
 initProductCloud().mount(root.querySelector<HTMLElement>('#product-cloud')!);
 productPanel(root.querySelector<HTMLElement>('#product-local')!,{
  get:productData,commit:commitProduct,catalog,close,esc,
  healthCount:()=>state.measurements.length+(state.healthMetrics?.length??0),
  source:()=>{
   const week=weekKey();
   return {week,index:weekIndex,plan:productData().plans[week]??activePlan().map(day=>day[2].map(row=>
    makeRow(row[0],row,[...catalog(),...productData().custom],rowId(row), referenceLoads[row[0]]?.[0]??null)
   ))};
  },
  evidence:week=>{
   const evidence:Record<string,Evidence>={};
   const sets=Object.values(productData().series).filter(item=>item.week===week);
   for(const item of sets){
    const match=sets.filter(s=>s.exerciseId===item.exerciseId&&s.day===item.day);
    const log=(state.loadLog??[]).find(log=>log.week===week&&log.key===week+':'+item.day+':'+item.exerciseId);
    if(match.some(s=>s.reps===null||s.load!==item.load)||item.load===null)continue;
    const candidate={completed:match.length,reps:Math.min(...match.map(s=>s.reps!)),load:item.load,feeling:log?.fb,...summarizeEffort(match)};
    const previous=evidence[item.exerciseId];
    if(previous&&previous.feeling!=='dor'&&candidate.feeling!=='dor')evidence[item.exerciseId]={...candidate,feeling:'pesado'};
    else if(previous?.feeling!=='dor')evidence[item.exerciseId]=candidate;
   }
   return evidence;
  },
  canApprove:week=>!Object.keys(state.exerciseEdits).some(key=>key.startsWith(week+':'))&&
   !Object.keys(state.weekChecks).some(key=>key.startsWith(week+':'))&&!Object.values(productData().series).some(set=>set.week===week),
  recovery:week=>(weekGoals[weeks.indexOf(week)]?.[2]??1)<1,
 });
}

export function productLibrary() {return productData().custom;}
export function addCustomExercise(name:string,muscle:string,equipment:string,video:string) {
 if([...LIBRARY.map(x=>x[0]),...productLibrary().map(x=>x.name)].some(x=>normalizeExercise(x)===normalizeExercise(name)))return 'Esse exercício já está na biblioteca.';
 if(video){try{if(new URL(video).protocol!=='https:')return 'Use um endereço HTTPS.';}catch{return 'Informe um endereço HTTPS válido.';}}
 if(!commitProduct({...productData(),custom:[...productLibrary(),{name,muscle,equipment,video}]}))return 'Não foi possível gravar.';
 return 'Exercício criado.';
}
export const parseWeight = numberInput;
