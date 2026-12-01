import { save, state } from '../state';
import { esc } from '../utils';

const habits = [
  'Escolha um horário para se pesar, se quiser acompanhar o peso.',
  'Planeje refeições que incluam uma fonte de proteína e alimentos ricos em fibras.',
  'Mantenha as atividades planejadas e reserve tempo para descansar.',
  'Revise a tendência do peso, as medidas e como você se sentiu no período.',
];

function localDate() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function shiftDate(start: string, days: number) {
  const date = new Date(start + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const formatDate = (date: string) => esc(date.split('-').reverse().join('/'));
const formatNumber = (value: number) => value.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

export function renderDesafioPeso(view: HTMLElement) {
  const savedStart = state.weightChallenge?.start;
  const start = typeof savedStart === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(savedStart) &&
    Number.isFinite(Date.parse(savedStart + 'T12:00:00Z')) ? savedStart : undefined;
  view.innerHTML = `
    <section class="card">
      <h2>Desafio de perda de peso</h2>
      <p>Quatro semanas para acompanhar seus hábitos, peso e cintura. O registro de medidas é opcional e o desafio não exige perder uma quantidade fixa de quilos.</p>
      ${start ? `<p>${formatDate(start)} a ${formatDate(shiftDate(start,27))}</p>
        <button class="button" type="button" data-tab="saude">Registrar peso e cintura</button>` :
        '<button class="button" type="button" data-start-weight-challenge>Começar desafio</button>'}
    </section>
  `;

  if (!start) {
    view.querySelector<HTMLButtonElement>('[data-start-weight-challenge]')!.onclick = () => {
      state.weightChallenge = { start: localDate() };
      save();
      renderDesafioPeso(view);
      const heading = view.querySelector('h2')!;
      heading.tabIndex = -1;
      heading.focus();
    };
    return;
  }

  const today = localDate();
  const measurements = state.measurements.filter(item => item.date >= start && item.date <= shiftDate(start,27) && item.date <= today)
    .sort((a,b) => a.date.localeCompare(b.date));
  const weights = measurements.map(item => Number(String(item.weight ?? '').replace(',','.'))).filter(value => Number.isFinite(value) && value > 0);
  const difference = weights.length > 1 ? weights.at(-1)! - weights[0] : undefined;
  view.insertAdjacentHTML('beforeend', `
    <section class="card">
      <h3>Seu acompanhamento</h3>
      <p>${difference === undefined ? 'Registre o peso em duas datas para acompanhar a diferença.' : 'Variação entre o primeiro e o último peso: ' + formatNumber(difference) + ' kg.'}</p>
      ${habits.map((habit,index) => {
        const from = shiftDate(start,index*7);
        const through = shiftDate(from,6);
        const entries = measurements.filter(item => item.date >= from && item.date <= through && (item.weight || item.waist));
        return `<div class="entry"><h4>Semana ${index+1} · ${formatDate(from)} a ${formatDate(through)}</h4>
          <p>${habit}</p>${entries.length ? entries.map(item => `<p>${formatDate(item.date)} · ${[item.weight ? esc(item.weight) + ' kg' : '',item.waist ? esc(item.waist) + ' cm de cintura' : ''].filter(Boolean).join(' · ')}</p>`).join('') : '<p>Sem medidas registradas nesta semana.</p>'}</div>`;
      }).join('')}
    </section>`);
}
