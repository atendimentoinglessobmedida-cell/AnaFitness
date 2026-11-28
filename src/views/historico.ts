import { state } from '../state';
import { esc } from '../utils';

export function renderHistorico(view: HTMLElement) {
  const activities = state.workouts.map(item => ({date:item.date,title:item.name,minutes:item.minutes,notes:item.notes ?? ''}));
  const challenge = state.challenge10k;
  const runs = Object.entries(challenge?.logs ?? {}).map(([key,log]) => {
    const [week, session] = key.split(':');
    const date = new Date(challenge?.start + 'T12:00:00');
    const offset = session === 'leve' ? 0 : session === 'longo' ? 4 : challenge?.friday[Number(week)] ? 2 : 3;
    date.setDate(date.getDate() + Number(week)*7 + offset);
    return {
      date:Number.isFinite(date.getTime()) ? date.toISOString().slice(0,10) : log.savedAt.slice(0,10),
      title:'Desafio 10 km · ' + session,
      minutes:log.metrics.duration,
      notes:[log.metrics.distance ? log.metrics.distance + ' km' : '',log.metrics.pace ? log.metrics.pace + ' min/km' : '',log.completed ? 'Concluído' : 'Registrado'].filter(Boolean).join(' · '),
    };
  });
  const entries = [...activities,...runs].sort((a,b)=>b.date.localeCompare(a.date));
  view.innerHTML = `<section class="card"><h2>Histórico de atividades e corridas</h2>${entries.map(item=>`<div class="entry"><strong>${esc(item.title)}</strong><p>${esc(item.date)}${item.minutes ? ' · ' + esc(item.minutes) + ' min' : ''}</p><small>${esc(item.notes)}</small></div>`).join('') || '<p>Nenhum registro por enquanto.</p>'}</section>`;
}
