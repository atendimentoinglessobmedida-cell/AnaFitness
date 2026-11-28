import {notify} from '../feedback';
import { state, save } from '../state';
import { esc, date } from '../utils';
function renderSaudeOriginal(v: HTMLElement) {

    v.innerHTML = `<h2>Saúde e bem-estar</h2><div class="card"><h3>Meu diário de saúde</h3><form id="health-form"><label>Data</label><input type="date" name="date" value="${date()}" required><label>Assunto</label><select name="type"><option>Sono</option><option>Disposição</option><option>Exames</option><option>Consulta</option><option>Bem-estar</option><option>Outro</option></select><label>Registro</label><textarea name="description" required placeholder="Anotações pessoais"></textarea><button class="button">Salvar registro</button></form></div><div class="card"><h3>Registros</h3>${
      state.notes
        .slice()
        .reverse()
        .map(
          (n, i) =>
            `<div class="entry"><strong>${esc(n.type)} · ${esc(n.date)}</strong><p>${esc(n.description)}</p><button class="button ghost" data-delete="notes:${state.notes.length - 1 - i}">Excluir</button></div>`
        )
        .join('') || '<p class="muted">Nenhum registro ainda.</p>'
    }</div><section class="card"><h3>Comparativo de exames, sono, dieta e medidas</h3><p class="muted">Registre valores e compare a evolução do mesmo indicador entre datas. Comparação numérica não equivale a diagnóstico.</p><form id="health-metric-form"><label>Categoria<select name="category"><option>Exames</option><option>Sono</option><option>Dieta</option><option>Medidas</option></select></label><label>Indicador<input name="name" placeholder="Ex.: LDL, horas dormidas, água, cintura" required></label><div class="fields"><label>Valor<input name="value" type="number" step="any" required></label><label>Unidade<input name="unit" placeholder="mg/dL, h, L, cm" required></label></div><label>Data<input name="date" type="date" value="${date()}" required></label><label>Observações<textarea name="notes" placeholder="Jejum, sono, alimentação, contexto..."></textarea></label><button class="button" type="submit">Salvar indicador</button></form></section><section class="card"><h3>Histórico comparativo</h3>${(state.healthMetrics||[]).slice().sort((a,b)=>b.date.localeCompare(a.date)).map(x=>{const older=(state.healthMetrics||[]).filter(y=>y.name.toLowerCase()===x.name.toLowerCase()&&y.unit===x.unit&&y.date<x.date).sort((a,b)=>b.date.localeCompare(a.date))[0];const delta=older?' · Diferença para '+esc(older.date)+': '+(Number(x.value)-Number(older.value)).toFixed(2)+' '+esc(x.unit):'';return '<div class="entry"><strong>'+esc(x.category)+' · '+esc(x.name)+': '+esc(x.value)+' '+esc(x.unit)+'</strong><p>'+esc(x.date)+delta+'</p><small>'+esc(x.notes)+'</small></div>'}).join('')||'<p class="muted">Nenhum indicador registrado.</p>'}</section><p class="notice">O aplicativo não substitui profissionais de saúde. Seus dados ficam apenas no navegador usado, sem sincronização ou criptografia clínica.</p>`;
}

type BodyField='weight'|'waist'|'hip'|'thigh'|'arm';
const fields: [BodyField,string,string][]=[['weight','Peso','kg'],['waist','Cintura','cm'],['hip','Quadril','cm'],['thigh','Coxa','cm'],['arm','Braço','cm']];
type BodyRow=(typeof state.measurements)[number]&Partial<Record<BodyField,string>>;
const mondayKey=(d:string)=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()-(x.getUTCDay()+6)%7);return x.toISOString().slice(0,10);};
const fmt=(n:number)=>n.toLocaleString('pt-BR',{maximumFractionDigits:3});
export function renderSaude(v:HTMLElement){
 const original=document.createElement('div');renderSaudeOriginal(original);
 const rows=state.measurements as BodyRow[];
 const sorted=rows.map((m,i)=>({m,i})).sort((a,b)=>b.m.date.localeCompare(a.m.date));
 const weeks=[...new Set(sorted.map(x=>mondayKey(x.m.date)))];
 const weekly=weeks.map(w=>({w,m:sorted.find(x=>mondayKey(x.m.date)===w)!.m}));
 const latest=weekly[0],prior=weekly[1];
 v.innerHTML='<h2>Saúde</h2><section class="card"><h3>Medidas corporais</h3><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+fields.map(([k,label,unit])=>{const a=latest?.m[k],b=prior?.m[k];const delta=a&&b?Number(a)-Number(b):null;return '<div style="padding:8px;background:#f5eff9;border-radius:10px"><small>'+label+'</small><div style="font-size:22px;font-weight:700">'+(a?esc(a)+' '+unit:'—')+'</div><small>'+(delta===null?'Sem comparação':(delta>0?'+':'')+fmt(delta)+' '+unit+' vs. semana registrada anterior')+'</small></div>';}).join('')+'</div></section><section class="card"><h3 id="body-title">Registrar medidas</h3><form id="body-measures"><input type="hidden" name="index" value=""><label>Data<input type="date" name="date" value="'+date()+'" required></label><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+fields.map(([k,l,u])=>'<label>'+l+' ('+u+')<input name="'+k+'" type="number" min="0.1" step="any" '+(k==='weight'?'required':'')+'></label>').join('')+'</div><button class="button" type="submit">Salvar medidas</button> <button class="button ghost" type="button" id="body-cancel">Novo registro</button></form></section><section class="card"><h3>Evolução semanal</h3>'+weekly.map(({w,m},i)=>'<details><summary>Semana de '+esc(w)+' · '+esc(m.weight)+' kg</summary>'+fields.map(([k,l,u])=>{const a=m[k],b=weekly[i+1]?.m[k];const d=a&&b?Number(a)-Number(b):null;return '<p>'+l+': '+(a?esc(a)+' '+u:'—')+(d===null?'':' · '+(d>0?'+':'')+fmt(d)+' '+u)+'</p>';}).join('')+'</details>').join('')+'<h3>Histórico editável</h3>'+sorted.map(({m,i})=>'<div class="entry"><strong>'+esc(m.date)+' · '+esc(m.weight)+' kg</strong> <button class="button ghost" data-body-edit="'+i+'">Editar</button></div>').join('')+'</section><details class="card"><summary>Diário, exames e outros indicadores</summary><div id="health-original"></div></details>';
 v.querySelector('#health-original')!.append(original);
 const form=v.querySelector<HTMLFormElement>('#body-measures')!;
 const input=(k:string)=>form.elements.namedItem(k) as HTMLInputElement;
 v.querySelectorAll<HTMLButtonElement>('[data-body-edit]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.bodyEdit),m=rows[i];input('index').value=String(i);input('date').value=m.date;fields.forEach(([k])=>input(k).value=m[k]||'');v.querySelector('#body-title')!.textContent='Editar medidas';form.scrollIntoView({block:'center'});});
 v.querySelector<HTMLButtonElement>('#body-cancel')!.onclick=()=>{form.reset();input('index').value='';v.querySelector('#body-title')!.textContent='Registrar medidas';};
 form.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();const idx=input('index').value;const d=input('date').value;const i=idx!==''?Number(idx):rows.findIndex(m=>m.date===d);if(rows.some((m,j)=>m.date===d&&j!==i)){notify('Já existe um registro nesta data. Edite o registro existente.');return;}const m:BodyRow={...(i>=0?rows[i]:{}),date:d,weight:input('weight').value};fields.forEach(([k])=>{m[k]=input(k).value;});if(i>=0)rows[i]=m;else rows.push(m);save();renderSaude(v);});
}
