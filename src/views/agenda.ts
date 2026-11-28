import { state, save } from '../state';
import { esc } from '../utils';
import { ask, notify } from '../feedback';

export interface AgendaItem { day: number; title: string; start: string; end: string; kind: string }
const names = ['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
let selectedDay = (new Date().getDay() + 6) % 7;
const minutes = (time: string) => Number(time.slice(0,2))*60+Number(time.slice(3));
const format = (time: number) => String(Math.floor(time/60)).padStart(2,'0') + ':' + String(time%60).padStart(2,'0');

export function renderAgenda(view: HTMLElement) {
  const agenda = state.agenda ?? [];
  const items = agenda.filter(item => item.day === selectedDay).sort((a,b) => a.start.localeCompare(b.start));
  const windows: string[] = [];
  let cursor = 360;
  for (const item of items) {
    const start = Math.min(1260, minutes(item.start));
    if (start - cursor >= 30) windows.push(format(cursor) + '–' + format(start));
    cursor = Math.max(cursor, minutes(item.end));
  }
  if (1260 - cursor >= 30) windows.push(format(cursor) + '–21:00');
  view.innerHTML = `<section class="card"><h2>Agenda integrada</h2><p>Organize trabalho, treinos e aulas confirmadas.</p><div class="ana-actions">${names.map((name,day) => `<button class="button ${day === selectedDay ? '' : 'ghost'}" data-agenda-day="${day}" aria-pressed="${day === selectedDay}">${name}</button>`).join('')}</div>
    <h3>${names[selectedDay]}</h3><p><strong>Janelas livres (30 min ou mais)</strong> · ${windows.join(' · ') || 'Nenhuma'}</p>
    ${items.map((item,i) => `<div class="entry"><strong>${esc(item.title)}</strong><p>${esc(item.kind)} · ${esc(item.start)}–${esc(item.end)}</p><button class="button ghost" data-agenda-remove="${i}">Excluir compromisso</button></div>`).join('') || '<p>Nenhum compromisso registrado.</p>'}</section>
    <form class="card" id="agenda-entry"><h3>Adicionar compromisso</h3><label>Nome<input name="title" required maxlength="100"></label><label>Tipo<select name="kind"><option>Trabalho</option><option>Treino</option><option>Aula Bluefit</option><option>Outro</option></select></label><div class="fields"><label>Início<input name="start" type="time" required></label><label>Fim<input name="end" type="time" required></label></div><button class="button">Salvar compromisso</button></form>
    <details class="card"><summary>Ideias de treino e aulas Bluefit</summary><ul><li>Pilates ou mobilidade em dias leves.</li><li>Bike Indoor como opção de cardio com menos impacto.</li><li>Funcional em substituição a outra sessão intensa.</li><li>Step-up com apoio, remada unilateral e terra romeno como variações de força.</li></ul><p>Confirme o dia e horário com a unidade antes de registrar a aula.</p><button class="button ghost" data-tab="biblioteca">Ver biblioteca de exercícios</button></details>`;
  view.querySelectorAll<HTMLButtonElement>('[data-agenda-day]').forEach(button => {
    button.onclick = () => { selectedDay = Number(button.dataset.agendaDay); renderAgenda(view); };
  });
  view.querySelectorAll<HTMLButtonElement>('[data-agenda-remove]').forEach(button => {
    button.onclick = async () => {
      const item = items[Number(button.dataset.agendaRemove)];
      if (!await ask('Excluir “' + item.title + '” da agenda?')) return;
      state.agenda = (state.agenda ?? []).filter(entry => entry !== item);
      save();
      renderAgenda(view);
    };
  });
  view.querySelector<HTMLFormElement>('#agenda-entry')!.onsubmit = event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const field = (name: string) => String(form.get(name) ?? '').trim();
    const item = {day:selectedDay,title:field('title'),start:field('start'),end:field('end'),kind:field('kind')};
    if (!item.title || item.start >= item.end) { notify('Informe o nome e um horário final após o início.'); return; }
    (state.agenda ??= []).push(item);
    save();
    renderAgenda(view);
  };
}
