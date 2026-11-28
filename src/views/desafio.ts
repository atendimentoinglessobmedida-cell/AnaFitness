import { state, save } from '../state';
import { notify } from '../feedback';
import { esc } from '../utils';
import { completeRunMetrics } from '../runMetrics';

const easy = [30,35,35,30,40,40,45,35,40,30];
const long = [5,5.5,6,5,7,7.5,8,6.5,9,10];
const intervals = ['6 × 1 min','8 × 1 min','6 × 2 min','5 × 1 min','6 × 2 min','5 × 2 min','6 × 2 min','5 × 1 min','4 × 3 min','Trote leve ou descanso'];
let week = 0;

export interface Challenge10k {
  start: string;
  friday: Record<number, boolean>;
  logs: Record<string, {metrics: Record<string, string>; completed: boolean; savedAt: string}>;
}

export function renderDesafio(view: HTMLElement) {
  const challenge: Challenge10k = state.challenge10k ?? {start: '', friday: {}, logs: {}};
  function commit() {
    state.challenge10k = challenge;
    save();
    renderDesafio(view);
  }
  const sessions = [
    ['leve','Corrida leve',easy[week] + ' min',0],
    ['intervalado',challenge.friday[week] ? 'Intervalado · sexta' : 'Intervalado · sábado',intervals[week],challenge.friday[week] ? 2 : 3],
    ['longo','Corrida longa',long[week] + ' km',4],
  ] as const;
  function dateFor(offset: number) {
    const date = new Date(challenge.start + 'T12:00:00');
    if (!Number.isFinite(date.getTime())) return '';
    date.setDate(date.getDate() + week * 7 + offset);
    return date.toLocaleDateString('pt-BR');
  }
  view.innerHTML = `
    <section class="card"><h2>Desafio 10 km</h2>
    <p>Plano de 10 semanas. Use ritmo conversável nas corridas leves e longas e ajuste o intervalo ao seu condicionamento.</p>
    <form data-challenge-start><label>Data de início (quarta-feira)<input name="start" type="date" value="${esc(challenge.start)}" required></label><button class="button">Salvar data</button></form>
    <h3>Semana ${week + 1} de 10</h3>
    <div class="ana-actions"><button class="button ghost" data-run-week="-1" ${week === 0 ? 'disabled' : ''}>Semana anterior</button><button class="button ghost" data-run-week="1" ${week === 9 ? 'disabled' : ''}>Próxima semana</button></div>
    <button class="button ghost" data-run-switch>Mover intervalado para ${challenge.friday[week] ? 'sábado' : 'sexta'}</button>
    <p><a href="https://www.onepeloton.com/classes/running" target="_blank" rel="noopener noreferrer">Aulas de corrida Peloton ↗</a></p></section>
    ${sessions.map(([id,title,target,offset]) => {
      const key = week + ':' + id;
      const log = challenge.logs[key];
      return `<form class="card" data-run-key="${key}"><h3>${title}</h3><p>${dateFor(offset)} · Meta: ${target}</p>
      <div class="fields">${[['distance','Distância (km)','0.01'],['duration','Tempo (min)','0.01'],['effort','Esforço (0–10)','1']].map(([name,label,step]) => `<label>${label}<input name="${name}" type="number" min="0" step="${step}" ${name === 'effort' ? 'max="10"' : ''} value="${esc(log?.metrics[name] ?? '')}"></label>`).join('')}</div>
      ${log?.metrics.pace ? `<p>Ritmo: ${esc(log.metrics.pace)} min/km · ${esc(log.metrics.speed)} km/h</p>` : ''}
      <label><input type="checkbox" name="completed" ${log?.completed ? 'checked' : ''}> Treino concluído</label>
      <button class="button">Salvar corrida</button></form>`;
    }).join('')}
    <section class="card"><h3>Histórico do desafio</h3>${Object.entries(challenge.logs).map(([key,log]) => {
      const [index, kind] = key.split(':');
      return `<p>Semana ${Number(index)+1} · ${esc(kind)} · ${esc(log.metrics.distance || '—')} km · ${esc(log.metrics.duration || '—')} min · ${log.completed ? 'Concluído' : 'Registrado'}</p>`;
    }).join('') || '<p>Nenhuma corrida registrada no desafio.</p>'}</section>`;
  view.querySelectorAll<HTMLButtonElement>('[data-run-week]').forEach(button => {
    button.onclick = () => { week += Number(button.dataset.runWeek); renderDesafio(view); };
  });
  view.querySelector<HTMLButtonElement>('[data-run-switch]')!.onclick = () => {
    challenge.friday[week] = !challenge.friday[week];
    commit();
  };
  view.querySelector<HTMLFormElement>('[data-challenge-start]')!.onsubmit = event => {
    event.preventDefault();
    const start = String(new FormData(event.currentTarget as HTMLFormElement).get('start'));
    if (new Date(start + 'T12:00:00').getDay() !== 3) { notify('Escolha uma quarta-feira para iniciar.'); return; }
    challenge.start = start;
    commit();
  };
  view.querySelectorAll<HTMLFormElement>('[data-run-key]').forEach(form => {
    form.onsubmit = event => {
      event.preventDefault();
      const values = new FormData(form);
      const metrics = completeRunMetrics(Object.fromEntries(['distance','duration','effort'].map(key => [key,String(values.get(key) ?? '')])));
      if (!metrics || !Object.values(metrics).some(Boolean) && !values.has('completed')) {
        notify('Informe os dados da corrida ou marque a sessão como concluída.');
        return;
      }
      challenge.logs[form.dataset.runKey!] = {metrics, completed:values.has('completed'), savedAt:new Date().toISOString()};
      commit();
      notify('Corrida salva no desafio.');
    };
  });
}
