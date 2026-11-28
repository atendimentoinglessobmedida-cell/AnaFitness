import {notify} from '../feedback';
import { state, save } from '../state';
import { esc } from '../utils';
import type { PlanDay } from '../data/plano';
import { weekIndex, weekKey } from '../planState';

const NAMES = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
const hasData = (wk: string, day: number) =>
  Object.entries(state.weekChecks).some(([k, v]) => v && k.startsWith(wk + ':' + day + ':')) ||
  Object.keys(state.exerciseEdits).some(k => k.startsWith(wk + ':' + day + ':'));

export function moverHTML(di: number, plan: PlanDay[]): string {
  if (weekIndex === 0) return '';
  const swaps = state.settings?.swaps?.[weekKey()] || [];
  const buttons = plan.map((d, i) => i === di ? '' : '<button type="button" class="button ghost" style="text-align:left;width:100%;margin:3px 0" data-swap="' + di + ':' + i + '">Trocar com ' + esc(d[0]) + ' · ' + esc(d[1]) + '</button>').join('');
  const list = swaps.map(([a, b], i) => '<li>' + NAMES[a] + ' ↔ ' + NAMES[b] + (i === swaps.length - 1 ? ' <button type="button" class="button ghost" data-unswap="1">Desfazer</button>' : '') + '</li>').join('');
  return '<details class="ana-week-help"><summary>Mover a sessão deste dia</summary><p>Faltou ou vai faltar em ' + esc(plan[di][0]) + '? Troque o treino com outro dia desta semana. A troca só vale para dias sem registros, para não perder cargas e marcações. A aula de bike (seg e qua) e o funcional (sex à noite) só existem nesses dias; em outro dia, faça bicicleta ergométrica ou funcional adaptado.</p>' + buttons + (list ? '<p><strong>Trocas desta semana:</strong></p><ul>' + list + '</ul>' : '') + '</details>';
}

export function registerMover(render: () => void) {
  document.addEventListener('click', e => {
    const t = e.target instanceof Element ? e.target.closest('button') : null;
    if (!t || (t.dataset.swap === undefined && t.dataset.unswap === undefined)) return;
    const wk = weekKey();
    state.settings ||= {};
    const all = (state.settings.swaps ||= {});
    const list = (all[wk] ||= []);
    const blocked = () => notify('Já existem registros nesse dia. Para não perder cargas e marcações, a troca só vale para dias sem registros.');
    if (t.dataset.swap !== undefined) {
      const [a, b] = t.dataset.swap.split(':').map(Number);
      if (!(a >= 0 && a <= 6 && b >= 0 && b <= 6) || a === b) return;
      if (hasData(wk, a) || hasData(wk, b)) { blocked(); return; }
      list.push([a, b]);
    } else {
      const last = list[list.length - 1];
      if (!last) return;
      if (hasData(wk, last[0]) || hasData(wk, last[1])) { blocked(); return; }
      list.pop();
      if (!list.length) delete all[wk];
    }
    save();
    render();
  });
}
