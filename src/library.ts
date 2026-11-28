import {addCustomExercise,productLibrary} from './productView';
import {commitProduct,productData} from './productStorage';
import {state,save} from './state';
import {esc} from './utils';
import {newExtraId} from './migrations';
import {planForDay,extraKey,editKey,activePlan,getSelectedDay,todayPlan} from './planState';
import {notify} from './feedback';

export const LIBRARY = [
  ['Supino máquina','Peito','Máquina','Ajuste o banco; mantenha ombros estáveis e empurre sem travar os cotovelos.'],
  ['Crucifixo halteres','Peito','Halteres','Abra os braços de modo controlado e mantenha leve flexão dos cotovelos.'],
  ['Puxada alta','Costas','Máquina','Puxe em direção ao peito sem balançar o tronco.'],
  ['Remada sentada','Costas','Máquina','Mantenha coluna neutra e aproxime os cotovelos do tronco.'],
  ['Remada com halteres','Costas','Halteres','Apoie o tronco e puxe o cotovelo para trás.'],
  ['Elevação lateral','Ombros','Halteres','Eleve os braços sem impulso, respeitando amplitude confortável.'],
  ['Desenvolvimento ombros','Ombros','Halteres','Empurre acima da cabeça sem arquear excessivamente as costas.'],
  ['Rosca bíceps','Bíceps','Halteres','Mantenha cotovelos próximos ao tronco e evite balanço.'],
  ['Rosca Scott','Bíceps','Máquina','Mantenha os braços apoiados e controle a descida.'],
  ['Tríceps polia','Tríceps','Máquina','Estabilize os cotovelos e estenda os braços.'],
  ['Coice tríceps polia','Tríceps','Máquina','Mantenha o braço superior imóvel e estenda o cotovelo.'],
  ['Agachamento búlgaro com apoio','Pernas','Peso corporal','Use apoio firme para equilíbrio e desça em amplitude confortável.'],
  ['Agachamento goblet com peso','Pernas','Halteres','Segure o halter junto ao peito e desça com controle.'],
  ['Swing com kettlebell','Glúteos','Kettlebell','Inicie o movimento pelo quadril; use carga leve se já domina a técnica.'],
  ['Levantamento terra romeno com halteres','Posteriores','Halteres','Leve o quadril para trás e mantenha os pesos próximos às pernas.'],
  ['Step-up em caixa baixa','Pernas','Peso corporal','Use caixa estável e apoio firme, suba e desça com controle.'],
  ['Rosca martelo com halteres','Bíceps','Halteres','Mantenha as palmas voltadas para dentro e os cotovelos junto ao tronco.'],
  ['Tríceps coice com halter e apoio','Tríceps','Halteres','Apoie uma mão no banco e estenda o cotovelo sem balanço.'],
  ['Agachamento leve','Pernas','Peso corporal','Desça em amplitude confortável com joelhos acompanhando os pés.'],
  ['Leg press','Pernas','Máquina','Mantenha quadril apoiado e evite travar os joelhos.'],
  ['Flexora sentada','Posteriores','Máquina','Flexione os joelhos lentamente, sem levantar o quadril.'],
  ['Extensora','Quadríceps','Máquina','Estenda os joelhos de forma controlada, sem trancos.'],
  ['Panturrilha','Panturrilhas','Máquina','Suba e desça com controle, sem impulsos.'],
  ['Ponte de glúteos','Glúteos','Peso corporal','Eleve o quadril contraindo glúteos, sem hiperestender a lombar.'],
  ['Prancha abdominal','Core','Peso corporal','Mantenha abdômen ativo e quadril alinhado.'],
  ['Bird dog','Core','Peso corporal','Estenda braço e perna opostos sem rodar a bacia.'],
  ['Abdominal máquina','Core','Máquina','Flexione o tronco de forma controlada, sem puxar com os braços.'],
  ['Abdominal invertido','Core','Peso corporal','Eleve a bacia lentamente, sem balanço.'],
  ['Corrida contínua confortável','Cardio','Esteira','Mantenha intensidade que permita conversar; reduza se houver fadiga.'],
  ["Face pull na polia","Ombros","Polia","Puxe a corda em direção ao rosto, sem arquear a lombar.","facepull deltoide posterior"],
  ["Supino reto com barra","Peito","Barra","Controle a descida.","bench press"],
  ["Supino inclinado com halteres","Peito","Halteres","Mantenha os ombros estáveis.","supino inclinado"],
  ["Fly máquina","Peito","Máquina","Controle a amplitude.","voador peck deck crucifixo"],
  ["Remada curvada","Costas","Barra","Mantenha coluna neutra.","remada barra"],
  ["Remada unilateral","Costas","Halteres","Apoie o tronco.","serrote"],
  ["Pullover","Costas","Halteres","Controle a amplitude.","pulôver"],
  ["Remada alta","Ombros","Barra","Use amplitude confortável.","upright row"],
  ["Crucifixo inverso","Ombros","Máquina","Controle o movimento.","voador inverso dorsal"],
  ["Elevação frontal","Ombros","Halteres","Evite balanço.","front raise"],
  ["Rosca martelo","Bíceps","Halteres","Mantenha punhos neutros.","hammer curl"],
  ["Rosca direta","Bíceps","Barra","Evite balanço.","bíceps curl"],
  ["Rosca alternada","Bíceps","Halteres","Alterne os braços.","curl"],
  ["Tríceps francês","Tríceps","Halteres","Controle a flexão do cotovelo.","frances"],
  ["Tríceps testa","Tríceps","Barra","Mantenha cotovelos estáveis.","skull crusher"],
  ["Tríceps corda","Tríceps","Polia","Estenda os cotovelos.","pushdown"],
  ["Agachamento sumô","Pernas","Halteres","Mantenha joelhos alinhados.","sumo"],
  ["Agachamento Smith","Pernas","Máquina","Ajuste a posição dos pés.","smith"],
  ["Stiff","Posteriores","Barra","Faça a dobradiça do quadril.","terra romeno rdl"],
  ["Flexora deitada","Posteriores","Máquina","Controle a flexão dos joelhos.","mesa flexora"],
  ["Abdutora","Glúteos","Máquina","Controle a abertura das pernas.","abdução"],
  ["Adutora","Pernas","Máquina","Controle o fechamento das pernas.","adução"],
  ["Abdução na polia","Glúteos","Polia","Mantenha a pelve estável.","abdutor cabo"],
  ["Glúteo na máquina","Glúteos","Máquina","Evite arquear a lombar.","coice"],
  ["Hip thrust","Glúteos","Máquina","Eleve o quadril com controle.","elevação pélvica"],
  ["Afundo","Pernas","Halteres","Mantenha equilíbrio e alinhamento.","passada lunge"],
  ["Step-up","Pernas","Peso corporal","Suba em apoio firme.","degrau"],
  ["Abdominal nas paralelas","Core","Peso corporal","Eleve os joelhos sem balanço.","paralela"],
  ["Abdominal curto","Core","Peso corporal","Flexione o tronco suavemente.","crunch"],
  ["Dead bug","Core","Peso corporal","Mantenha lombar estável.","inseto morto"],
  ["Pallof press","Core","Polia","Resista à rotação do tronco.","anti rotação"],
  ["Prancha lateral","Core","Peso corporal","Mantenha quadril alinhado.","side plank"],
  ["Bicicleta ergométrica","Cardio","Bicicleta","Ajuste banco e resistência.","bike"],
  ["Caminhada inclinada","Cardio","Esteira","Ajuste inclinação ao esforço.","caminhada esteira"],
  ["Elíptico","Cardio","Máquina","Mantenha ritmo confortável.","transport"],
  ["Corrida intervalada","Cardio","Esteira","Alterne esforço e recuperação.","hiit tiros"],
  ["Supino com halteres","Peito","Halteres","Controle a descida.","supino halteres"],
  ["Puxada neutra","Costas","Polia","Puxe sem balanço.","pulldown"],
  ["Panturrilha sentada","Panturrilhas","Máquina","Controle a amplitude.","gêmeos"],
  ["Abdominal bicicleta","Core","Peso corporal","Alterne os lados sem puxar o pescoço.","bicycle crunch"],
];
export const normLibrary=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
export function renderLibrary(v:HTMLElement,selectedWorkout=false){
 const catalog=[...LIBRARY.map(x=>[...x]),...productLibrary().map(x=>[x.name,x.muscle,x.equipment,'Exercício próprio',x.video??''])];
 for(const day of activePlan())for(const [name,dose] of day[2])if(!catalog.some(x=>normLibrary(x[0])===normLibrary(name)))catalog.push([name,'Meu plano','Outros',dose]);
 const groups=['Todos',...new Set(catalog.map(x=>x[1]))], equipment=['Todos',...new Set(catalog.map(x=>x[2]))];
 const opts=(a:string[])=>a.map(x=>'<option>'+esc(x)+'</option>').join('');
 v.innerHTML='<section class="card"><h2>Biblioteca de exercícios</h2><label>Buscar<input id="ana-lib-query" type="search" placeholder="Ex.: face pull, glúteos, polia"></label><details><summary>Filtros</summary><label>Grupo muscular<select id="ana-lib-group">'+opts(groups)+'</select></label><label>Equipamento<select id="ana-lib-equipment">'+opts(equipment)+'</select></label></details><label>Lista<select id="ana-lib-list"><option value="todos">Todos</option><option value="favorites">Favoritos</option><option value="recent">Recentes</option></select></label><details><summary>Criar exercício próprio</summary><form id="ana-custom"><label>Nome<input name="name" required></label><label>Grupo<input name="muscle" required></label><label>Equipamento<input name="equipment" required></label><label>Link do vídeo<input name="video" type="url"></label><button class="button">Criar exercício</button></form></details></section><div id="ana-lib-results"  aria-live="polite"></div>';
 const q=v.querySelector<HTMLInputElement>('#ana-lib-query')!,g=v.querySelector<HTMLSelectElement>('#ana-lib-group')!,e=v.querySelector<HTMLSelectElement>('#ana-lib-equipment')!,out=v.querySelector<HTMLElement>('#ana-lib-results')!;
 const list=v.querySelector<HTMLSelectElement>('#ana-lib-list')!;
 const refresh=()=>{
 const rows=catalog.map((x,i)=>({x,i})).filter(({x})=>(list.value==='todos'||(list.value==='favorites'?productData().favorites:productData().recent).includes(normLibrary(x[0])))&&(g.value==='Todos'||x[1]===g.value)&&(e.value==='Todos'||x[2]===e.value)&&normLibrary(q.value).split(' ').every(t=>normLibrary(x.join(' ')).includes(t)||normLibrary(x.join(' ')).replace(/ /g,'').includes(t)));
 out.innerHTML='<small>'+rows.length+' exercícios</small>'+rows.map(({x,i})=>'<article class="card" style="padding:10px;margin:6px 0;display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><strong>'+esc(x[0])+'</strong><br><small>'+esc(x[1])+' · '+esc(x[2])+'</small><details><summary>Técnica</summary><p>'+esc(x[3])+'</p><a target="_blank" rel="noopener noreferrer" href="'+esc((x[4]?.startsWith('https://')?x[4]:('https://www.youtube.com/results?search_query='+encodeURIComponent(x[0]+' execução correta'))))+'">Ver vídeo ↗</a></details></div><button class="button" style="min-width:48px;min-height:48px" aria-label="Adicionar '+esc(x[0])+' ao treino selecionado" data-ana-lib-add="'+i+'">＋</button><button class="button ghost" aria-label="Favorito: '+esc(x[0])+'" aria-pressed="'+productData().favorites.includes(normLibrary(x[0]))+'" data-ana-lib-favorite="'+i+'">♡</button></article>').join('')+(rows.length?'':'<p>Nenhum exercício encontrado.</p>');
 };
 list.addEventListener('change',refresh);
 v.querySelector<HTMLFormElement>('#ana-custom')?.addEventListener('submit',event=>{
  event.preventDefault();
  const fields=new FormData(event.currentTarget as HTMLFormElement);
  const [name,muscle,equipment,video]=['name','muscle','equipment','video'].map(key=>String(fields.get(key)??'').trim());
  if(!name||!muscle||!equipment){notify('Preencha nome, grupo e equipamento.');return;}
  const message=addCustomExercise(name,muscle,equipment,video);
  notify(message);
  if(message==='Exercício criado.')renderLibrary(v,selectedWorkout);
 });
 q.addEventListener('input',refresh);g.addEventListener('change',refresh);e.addEventListener('change',refresh);
 out.addEventListener('click',event=>{
 const button=event.target instanceof Element?event.target.closest<HTMLButtonElement>('button[data-ana-lib-add],button[data-ana-lib-favorite]'):null;if(!button)return;
 if(button.dataset.anaLibFavorite!==undefined){
  const name=normLibrary(catalog[Number(button.dataset.anaLibFavorite)][0]);
  const p=productData(),found=p.favorites.includes(name);
  if(commitProduct({...p,favorites:found?p.favorites.filter(item=>item!==name):[...p.favorites,name]})){
   if(list.value==='favorites')refresh();else button.setAttribute('aria-pressed',String(!found));
  }
  return;
 }
 const x=catalog[Number(button.dataset.anaLibAdd)];if(!x)return;
 const di=selectedWorkout?getSelectedDay():todayPlan();if(di===null){notify('O plano terminou ou ainda não começou. Consulte Semana ou registre uma atividade avulsa.');return;}
 const rows=planForDay(di);
 if(rows.some((row,i)=>normLibrary(state.exerciseEdits[editKey(di,i)]?.name||row[0])===normLibrary(x[0]))){notify('Este exercício já está no treino de hoje.');return;}
 (state.extraExercises[extraKey(di)] ||= []).push([x[0],x[1]==='Cardio'?'15 min':'3 × 12',newExtraId()]);
 save();const p=productData(),name=normLibrary(x[0]);
 commitProduct({...p,recent:[name,...p.recent.filter(item=>item!==name)].slice(0,25)});button.textContent='✓';button.disabled=true;
 });
 refresh();
}
