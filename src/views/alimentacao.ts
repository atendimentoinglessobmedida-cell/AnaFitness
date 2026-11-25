import { state } from '../state';
import { esc, date } from '../utils';
export function renderAlimentacao(v: HTMLElement) {

    v.innerHTML = `<h2>Alimentação</h2><div class="notice">Registre refeições e sensações, sem contagem obrigatória de calorias. Recomendações individualizadas devem considerar avaliação nutricional.</div><div class="card"><form id="meal-form"><label>Data</label><input type="date" name="date" value="${date()}" required><label>Refeição</label><select name="type"><option>Café da manhã</option><option>Almoço</option><option>Lanche</option><option>Jantar</option><option>Outro</option></select><label>O que comeu?</label><textarea name="description" required placeholder="Alimentos, bebidas e observações"></textarea><button class="button">Salvar refeição</button></form></div><div class="card"><h3>Meu diário</h3>${
      state.meals
        .slice()
        .reverse()
        .map(
          (m, i) =>
            `<div class="entry"><strong>${esc(m.type)} · ${esc(m.date)}</strong><p>${esc(m.description)}</p><button class="button ghost" data-delete="meals:${state.meals.length - 1 - i}">Excluir</button></div>`
        )
        .join('') || '<p class="muted">Sem registros por enquanto.</p>'
    }</div>`;
}
