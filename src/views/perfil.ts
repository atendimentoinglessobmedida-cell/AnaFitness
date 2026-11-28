import { state } from '../state';
import { esc } from '../utils';
import { syncHTML } from '../sync';
import { shouldRemindBackup, getLastExportDate, availableBackups } from '../backup';
function archivedHistory(){const h=state.legacyHistoryV1;if(!h)return '';const edits=Object.entries(h.unresolvedEdits||{}),checks=Object.entries(h.unresolvedChecks||{});if(!edits.length&&!checks.length)return '';return '<details><summary>Histórico anterior preservado ('+(edits.length+checks.length)+' registros)</summary><p>Identificação original; não atribuída automaticamente ao plano atual.</p>'+edits.map(([k,v])=>'<p><strong>'+esc(v.name||k)+'</strong> · '+esc(k)+' · '+esc(v.sets||'—')+' séries · '+esc(v.reps||'—')+' repetições · '+esc(v.load||'—')+' kg · '+esc(v.interval||'—')+'</p>').join('')+checks.map(([k,v])=>'<p>'+esc(k)+' · '+(v?'Concluído':'Não concluído')+'</p>').join('')+'</details>';}
export function renderPerfil(v: HTMLElement) {

    v.innerHTML = `<h2>Meu perfil</h2><div class="card"><form id="profile-form"><label>Nome</label><input name="name" value="${esc(state.profile.name)}" required><div class="fields"><div><label>Idade</label><input name="age" type="number" min="18" max="110" value="${esc(state.profile.age)}"></div><div><label>Altura (cm) — opcional</label><input name="height" type="number" min="100" max="230" value="${esc(state.profile.height)}"></div></div><label>Objetivo</label><textarea name="goal">${esc(state.profile.goal)}</textarea><label>Quantos dias por semana pode se exercitar?</label><select name="days"><option value="">Ainda não definido</option>${[1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${String(state.profile.days) === String(n) ? 'selected' : ''}>${n} dia(s)</option>`).join('')}</select><label>Atividades atuais, limitações ou preferências</label><textarea name="routine">${esc(state.profile.routine || '')}</textarea><button class="button">Salvar perfil</button></form></div>${backupPanel()}`;
  v.insertAdjacentHTML('beforeend', syncHTML());
}

export function backupPanel() {
  const keys = availableBackups();
  const copies = (title:string, matches:string[]) => `<details><summary>${title}</summary>${matches.slice(0,10).map(key => {
    const date = key.match(/(\d{4})(\d{2})(\d{2})/)?.slice(1).reverse().join('/');
    const timestamp = Number(key.split('-').at(-1));
    const time = key.includes('-import-') ? ' · ' + new Date(timestamp).toLocaleTimeString('pt-BR') : '';
    return `<button class="button ghost" type="button" data-local-copy="${esc(key)}">Exportar ${date}${esc(time)}</button>`;
  }).join('') || '<p>Nenhuma cópia neste aparelho.</p>'}</details>`;
  return `<div class="card ana-backup"><h3>Backup dos seus dados</h3>${state.legacyHistoryV1 && (Object.keys(state.legacyHistoryV1.unresolvedEdits||{}).length+Object.keys(state.legacyHistoryV1.unresolvedChecks||{}).length)>0?'<p class="notice">Registros históricos sem correspondência segura foram preservados no backup JSON, sem atribuição a outro exercício.</p>':''}${shouldRemindBackup()?'<div class="notice">Recomendamos exportar uma cópia dos seus dados pelo menos uma vez por mês.</div>':''}${archivedHistory()}<p class="muted">Último backup confirmado: ${esc(getLastExportDate())}</p><button class="button ghost" id="export">Exportar meus dados</button><button class="button ghost" type="button" data-backup-import>Importar backup</button><input id="ana-import" type="file" accept=".json,application/json" hidden><p class="muted">A restauração substitui os dados atuais somente após confirmação. Uma cópia anterior fica neste navegador.</p><p class="muted">Sem a nuvem ativada, para usar em outro aparelho é necessário transferir o backup.</p>${copies('Cópias anteriores à importação',keys.filter(key=>key.includes('-import-')))}${copies('Cópias diárias recentes',keys.filter(key=>/\d{8}$/.test(key) && !/-(import|migration)-/.test(key)))}</div>`;
}
