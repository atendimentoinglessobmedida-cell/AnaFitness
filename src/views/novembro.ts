import { state } from '../state';
import { esc } from '../utils';
import { novemberPlan } from '../data/plano';
export function renderNovembro(v: HTMLElement) {
 {
    v.innerHTML = `<h2>Novembro 2026 · 9 a 30</h2><p class="muted">Unidade exclusiva: Bluefit Vila Galvão, Guarulhos. Plano sugerido para emagrecimento, preservação muscular e manejo de sintomas. Bike Indoor e Funcional somente nesta unidade, com horários ainda sujeitos à confirmação.</p><div class="notice">Bluefit Vila Galvão: Ana prefere Bike Indoor nas manhãs de segunda e quarta e Funcional às 6h50 nas sextas. Esses horários são relatados, não confirmados na grade oficial. Confirme antes de comparecer. Nos dias de aula, substitua o cardio planejado, não some treinos intensos. Se houver dor ou inchaço maior, reduza ou descanse.</div><p><a href="https://www.bluefit.com.br/academia/vila-galvao" target="_blank" rel="noopener noreferrer">Consultar grade oficial da Bluefit Vila Galvão ↗</a></p>${novemberPlan.map(([day,task]) => `<div class="entry"><strong>${day.split('-').reverse().slice(0,2).join('/')} · ${esc(task)}</strong><p class="muted">${task.includes('confirmar') ? 'Aula sugerida, não confirmada pela academia.' : 'Planejamento sugerido; adapte conforme disposição.'}</p></div>`).join('')}<div class="notice">Progressão: começar com bicicleta leve a moderada, em ritmo conversável, e aumentar duração gradualmente apenas se não houver piora de sintomas. Funcional sem saltos e sem movimentos que causem dor cervical ou nas pernas. Revise com profissional habilitado.</div>`;
  }
}
