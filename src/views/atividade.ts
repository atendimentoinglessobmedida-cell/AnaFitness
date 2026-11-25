import { state } from '../state';
import { esc, date } from '../utils';
export function renderAtividade(v: HTMLElement) {

    v.innerHTML = `<h2>Treinos e atividades</h2><div class="notice">Plano ainda não prescrito: registre atividades reais e combine com orientação profissional. Após conhecer sua rotina, montaremos sua semana personalizada.</div><div class="card"><h3>Registrar atividade</h3><form id="workout-form"><label>Data</label><input name="date" type="date" value="${date()}" required><label>Atividade</label><select name="name"><option>Musculação</option><option>Caminhada</option><option>Corrida</option><option>Bicicleta</option><option>Pilates</option><option>Funcional</option><option>Outra atividade</option></select><div class="fields"><div><label>Duração (min)</label><input name="minutes" type="number" min="1" required></div><div><label>Esforço (1–10)</label><input name="effort" type="number" min="1" max="10" value="5"></div></div><label>Observações / exercícios realizados</label><textarea name="notes" placeholder="Como foi a atividade?"></textarea><p><button class="button">Salvar atividade</button></p></form></div><div class="card"><h3>Histórico</h3>${
      state.workouts.length
        ? state.workouts
            .slice()
            .reverse()
            .map(
              (w, i) =>
                `<div class="entry"><div class="row"><strong>${esc(w.name)}</strong><span class="tag">${esc(w.date)}</span></div><small>${esc(w.minutes)} min · esforço ${esc(w.effort)}/10</small><p>${esc(w.notes)}</p><button class="button ghost" data-delete="workouts:${state.workouts.length - 1 - i}">Excluir</button></div>`
            )
            .join('')
        : '<p class="muted">Nenhuma atividade registrada ainda.</p>'
    }</div>`;
}
