import {CalendarDays, createElement, Dumbbell, History} from 'lucide';
import { activePlan, planForDay, todayPlan } from '../planState';
import { state } from '../state';
import { esc } from '../utils';
import { backupPanel } from './perfil';

export function renderInicio(view: HTMLElement) {
  const day = todayPlan();
  const workout = day === null ? undefined : activePlan()[day];
  const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(new Date());
  const runs = state.workouts.filter(workout => workout.name === 'Corrida').length;
  const shortcuts = [
    ['desafio-peso', 'Desafio de perda de peso', 'Peso e cintura em quatro semanas'],
    ['evolucao', '📈 Evolução', 'Resultados e histórico'],
    ['saude', '♡ Saúde', 'Indicadores e medidas'],
    ['videoaulas', '▶ Videoaulas', 'Execução e mobilidade'],
  ];
  view.innerHTML = `
    <div class="ana-home">
      <p class="ana-home-kicker">Sua jornada fitness</p>
      <h2>Seu treino, <em>seu ritmo.</em></h2>
      <p class="muted">Consulte seu plano e seus registros.</p>
      <section class="ana-home-feature">
        <p class="ana-home-kicker">Treino em destaque · ${esc(weekday)}</p>
        <h3>${esc(workout?.[1] ?? 'Seu plano semanal')}</h3>
        <p>${day === null ? 'Consulte as semanas do seu plano.' : 'Planejamento atual · ' + planForDay(day).length + ' atividades'}</p>
        <dl class="ana-home-stats">
          <div><dt>Atividades</dt><dd>${state.workouts.length}</dd></div>
          <div><dt>Medições</dt><dd>${state.measurements.length}</dd></div>
          <div><dt>Corridas</dt><dd>${runs}</dd></div>
        </dl>
        <button class="button ana-home-wide ana-home-open" type="button" data-tab="${workout ? 'hoje' : 'plano'}">Abrir meu treino →</button>
      </section>
      <nav class="ana-home-shortcuts" aria-label="Acessos de treino">
        <button class="card" type="button" data-tab="plano"><strong>Treino semanal</strong></button>
        <button class="card" type="button" data-tab="cargas"><strong>Histórico de cargas</strong></button>
      </nav>
      <button class="button ghost ana-home-wide" type="button" data-tab="corrida">Registrar corrida</button>
      <button class="button ghost ana-home-wide" type="button" data-tab="treinos">Adicionar atividade</button>
      <div class="ana-home-shortcuts">
        ${shortcuts.map(([tab, title, description]) => `<button class="card" type="button" data-tab="${tab}"><strong>${title}</strong><small>${description}</small></button>`).join('')}
      </div>
      ${backupPanel()}
    </div>`;
  view.querySelector('.ana-home-open')?.prepend(createElement(Dumbbell, {'aria-hidden':'true'}));
  view.querySelector('.ana-home-shortcuts [data-tab="plano"] strong')?.prepend(createElement(CalendarDays, {'aria-hidden':'true'}));
  view.querySelector('.ana-home-shortcuts [data-tab="cargas"] strong')?.prepend(createElement(History, {'aria-hidden':'true'}));
}
