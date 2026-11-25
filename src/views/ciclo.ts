import { esc } from '../utils';
import { weeks, phases, weekGoals, referenceLoads, loadAt } from '../data/plano';
export function renderCiclo(v: HTMLElement) {
  const dt = (w: string) => new Date(w + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  const cols: [number, string][] = [[4, '14/12'], [10, '25/01'], [14, '22/02']];
  const rows = Object.entries(referenceLoads)
    .filter(([n]) => !/Elevação lateral/.test(n))
    .map(([n, ref]) => { const b = ref[0] as number; return '<tr><td>' + esc(n) + '</td><td>' + b + '</td>' + cols.map(([i]) => '<td>' + loadAt(b, weekGoals[i]![2]) + '</td>').join('') + '</tr>'; })
    .join('');
  const wk = weeks.map((w, i) => {
    const g = weekGoals[i];
    if (!g) return '';
    return '<div class="entry"><div class="row"><strong>' + dt(w) + ' · ' + esc(phases[i]) + '</strong></div><small>' + g[0] + ' séries · ' + esc(g[1]) + ' rep · cargas ' + (g[2] === 1 ? 'base' : Math.round(g[2] * 100) + '% da base') + '</small><p>' + esc(g[3]) + '</p></div>';
  }).join('');
  v.innerHTML = '<h2>Plano Dezembro a Fevereiro</h2><div class="notice">Cargas-alvo em kg, sobre as cargas-base do app. Só suba quando completar 12 repetições com 2–3 em reserva e sem dor ou inchaço. Valide com o personal e com o médico.</div><div class="card"><h3>Semana-tipo</h3><p>Seg: Bike Indoor + Inferiores A reduzido · Ter: Superiores A · Qua: Bike Indoor + core e mobilidade · Qui: Inferiores B · Sex: Funcional à noite · Sáb: Superiores B + caminhada · Dom: recuperação. Descanso: segunda ou sexta, ou nenhum, em Meu Treino.</p></div><div class="card"><h3>Cargas-alvo (kg)</h3><div style="overflow-x:auto"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr><th align="left">Exercício</th><th>Base</th>' + cols.map(c => '<th>' + c[1] + '</th>').join('') + '</tr>' + rows + '</table></div></div><div class="card"><h3>Semana a semana</h3>' + wk + '</div>';
}
