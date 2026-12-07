import {addExerciseEvolution, exerciseSessionDate, type ExerciseSample} from '../exerciseEvolution';
import {productData} from '../productStorage';
import { state } from '../state';
import { esc, date } from '../utils';
import { chartsHTML } from './evolucaoCharts';
function savedExerciseSamples(): ExerciseSample[] {
  const samples: ExerciseSample[] = Object.values(productData().series).map(set=>({
    name:set.name,date:exerciseSessionDate(set.week,set.day),load:set.load,reps:set.reps,
  }));
  const daysWithSeries = new Set(samples.map(sample=>sample.date+'|'+sample.name.trim().toLowerCase()));
  for (const entry of state.loadLog ?? []) {
    if (daysWithSeries.has(entry.date+'|'+entry.name.trim().toLowerCase())) continue;
    samples.push({
      name:entry.name, date:entry.date, load:entry.load,
      reps:/^\d+$/.test(String(entry.reps ?? '').trim()) ? Number(entry.reps) : null,
    });
  }
  return samples;
}

export function renderEvolucao(v: HTMLElement) {

    v.innerHTML = `<h2>Minha evolução</h2><p class="muted">Observe tendências ao longo de semanas, sem se prender às oscilações diárias.</p>${chartsHTML()}<div class="card"><form id="measure-form"><label>Data</label><input type="date" name="date" value="${date()}" required><div class="fields"><div><label>Peso (kg)</label><input name="weight" type="number" min="1" step=".1" required></div><div><label>Cintura (cm) — opcional</label><input name="waist" type="number" min="1" step=".1"></div></div><label>Como me sinto?</label><textarea name="notes" placeholder="Energia, sono, roupas, disposição..."></textarea><button class="button">Registrar medidas</button></form></div><div class="card"><h3>Histórico de medidas</h3>${
      state.measurements
        .slice()
        .reverse()
        .map(
          (m, i) =>
            `<div class="entry"><div class="row"><strong>${esc(m.weight)} kg</strong><span class="tag">${esc(m.date)}</span></div><small>Cintura: ${esc(m.waist || 'não informada')} cm</small><p>${esc(m.notes)}</p><button class="button ghost" data-delete="measurements:${state.measurements.length - 1 - i}">Excluir</button></div>`
        )
        .join('') || '<p class="muted">Adicione sua primeira medição.</p>'
    }</div>`;
    addExerciseEvolution(v, 'card', savedExerciseSamples);
}
