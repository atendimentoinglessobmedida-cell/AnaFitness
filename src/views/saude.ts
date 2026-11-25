import { state } from '../state';
import { esc, date } from '../utils';
export function renderSaude(v: HTMLElement) {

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
