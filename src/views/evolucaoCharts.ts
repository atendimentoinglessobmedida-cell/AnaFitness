import { state } from '../state';
import { esc, date } from '../utils';
import { weeks } from '../data/plano';
import { norm } from '../progression';

interface Pt { x: string; y: number }
const num = (v: unknown) => { const n = Number(String(v ?? '').replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : NaN; };
const short = (iso: string) => { const [, m, d] = iso.split('-'); return d + '/' + m; };
const COLOR = '#793a94';

function lineSvg(points: Pt[], unit: string): string {
  if (points.length < 2) return '<p class="muted">Registre ao menos 2 valores para ver o gráfico.</p>';
  const W = 320, H = 150, L = 38, R = 10, T = 12, B = 26;
  const ys = points.map(p => p.y);
  let lo = Math.min(...ys), hi = Math.max(...ys);
  if (lo === hi) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.15; lo -= pad; hi += pad;
  const X = (i: number) => L + (i * (W - L - R)) / (points.length - 1);
  const Y = (y: number) => T + ((hi - y) / (hi - lo)) * (H - T - B);
  const path = points.map((p, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.y).toFixed(1)).join(' ');
  const dots = points.map((p, i) => '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(p.y).toFixed(1) + '" r="3.5" fill="' + COLOR + '"><title>' + esc(short(p.x) + ': ' + p.y + ' ' + unit) + '</title></circle>').join('');
  const first = points[0], last = points[points.length - 1], delta = Math.round((last.y - first.y) * 10) / 10;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfico de evolução" style="width:100%;height:auto"><line x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '" stroke="#d9cde2"/><text x="' + (L - 4) + '" y="' + (T + 4) + '" font-size="10" text-anchor="end" fill="#786c81">' + Math.round((hi - pad) * 10) / 10 + '</text><text x="' + (L - 4) + '" y="' + (H - B) + '" font-size="10" text-anchor="end" fill="#786c81">' + Math.round((lo + pad) * 10) / 10 + '</text><path d="' + path + '" fill="none" stroke="' + COLOR + '" stroke-width="2.5"/>' + dots + '<text x="' + L + '" y="' + (H - 8) + '" font-size="10" fill="#786c81">' + short(first.x) + '</text><text x="' + (W - R) + '" y="' + (H - 8) + '" font-size="10" text-anchor="end" fill="#786c81">' + short(last.x) + '</text></svg><p class="muted">Variação: ' + (delta > 0 ? '+' : '') + delta + ' ' + esc(unit) + ' desde ' + short(first.x) + '.</p>';
}

function barsSvg(rows: { label: string; value: number }[]): string {
  const max = Math.max(1, ...rows.map(r => r.value));
  const W = 320, H = 130, B = 22, bw = (W - 20) / rows.length;
  const bars = rows.map((r, i) => { const h = ((H - B - 14) * r.value) / max; const x = 10 + i * bw; return '<rect x="' + (x + 4).toFixed(1) + '" y="' + (H - B - h).toFixed(1) + '" width="' + (bw - 8).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="4" fill="' + COLOR + '"/><text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - B - h - 3).toFixed(1) + '" font-size="10" text-anchor="middle" fill="#39234d">' + r.value + '</text><text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 7) + '" font-size="9" text-anchor="middle" fill="#786c81">' + esc(r.label) + '</text>'; }).join('');
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Exercícios concluídos por semana" style="width:100%;height:auto">' + bars + '</svg>';
}

// Histórico de cargas: edições salvas por semana + sessões registradas no modo treino.
function loadHistory(): Map<string, { label: string; pts: Map<string, number> }> {
  const out = new Map<string, { label: string; pts: Map<string, number> }>();
  const add = (name: string, day: string, load: number) => {
    if (!name || !Number.isFinite(load)) return;
    const k = norm(name);
    const e = out.get(k) || { label: name, pts: new Map<string, number>() };
    e.pts.set(day, load); out.set(k, e);
  };
  for (const [key, v] of Object.entries(state.exerciseEdits || {})) {
    const m = /^(\d{4}-\d{2}-\d{2}):/.exec(key);
    if (m && v?.name) add(v.name, m[1], num(v.load));
  }
  for (const e of state.loadLog || []) add(e.name, e.date, e.load > 0 ? e.load : NaN);
  return out;
}

let selected = '';
export function chartsHTML(): string {
  const meas = state.measurements.slice().sort((a, b) => a.date.localeCompare(b.date));
  const weight: Pt[] = meas.map(m => ({ x: m.date, y: num(m.weight) })).filter(p => !Number.isNaN(p.y));
  const waist: Pt[] = meas.map(m => ({ x: m.date, y: num(m.waist) })).filter(p => !Number.isNaN(p.y));
  const hist = loadHistory();
  const names = Array.from(hist.entries()).filter(([, e]) => e.pts.size >= 2).sort((a, b) => a[1].label.localeCompare(b[1].label, 'pt-BR'));
  if (!names.find(([k]) => k === selected)) selected = names[0]?.[0] || '';
  const sel = selected ? hist.get(selected) : undefined;
  const loadPts: Pt[] = sel ? Array.from(sel.pts.entries()).sort((a, b) => a[0].localeCompare(b[0])).map(([x, y]) => ({ x, y })) : [];
  const today = date();
  const wk = weeks.filter(w => w <= today).slice(-8);
  const done: Record<string, number> = {}, days: Record<string, Set<string>> = {};
  for (const [k, v] of Object.entries(state.weekChecks || {})) {
    if (!v) continue;
    const p = k.split(':'); if (p.length < 3) continue;
    done[p[0]] = (done[p[0]] || 0) + 1; (days[p[0]] ||= new Set()).add(p[1]);
  }
  const bars = wk.map(w => ({ label: short(w), value: done[w] || 0 }));
  const lastDays = wk.length ? days[wk[wk.length - 1]]?.size || 0 : 0;
  const cutoff = new Date(today + 'T12:00:00'); cutoff.setDate(cutoff.getDate() - 28);
  const cut = cutoff.toISOString().slice(0, 10);
  const pain: Record<string, number> = {};
  for (const e of state.loadLog || []) if (e.fb === 'dor' && e.date >= cut) pain[e.name] = (pain[e.name] || 0) + 1;
  const painList = Object.entries(pain).sort((a, b) => b[1] - a[1]);
  return '<div class="card"><h3>Peso</h3>' + lineSvg(weight, 'kg') + '</div>'
    + (waist.length ? '<div class="card"><h3>Cintura</h3>' + lineSvg(waist, 'cm') + '</div>' : '')
    + '<div class="card"><h3>Carga por exercício</h3>' + (names.length ? '<label>Exercício<select id="evo-ex">' + names.map(([k, e]) => '<option value="' + esc(k) + '"' + (k === selected ? ' selected' : '') + '>' + esc(e.label) + '</option>').join('') + '</select></label>' + lineSvg(loadPts, 'kg') : '<p class="muted">Salve cargas em pelo menos duas semanas, ou use o modo treino de hoje, para ver a evolução.</p>') + '</div>'
    + '<div class="card"><h3>Exercícios concluídos por semana</h3>' + (bars.length ? barsSvg(bars) + '<p class="muted">Dias ativos nesta semana: ' + lastDays + '.</p>' : '<p class="muted">Sem semanas registradas ainda.</p>') + '</div>'
    + (painList.length ? '<div class="notice"><strong>⚠️ Dor nas últimas 4 semanas</strong><p>' + painList.map(([n, c]) => esc(n) + ' (' + c + 'x)').join(' · ') + '. Converse com o personal e com o médico sobre esses movimentos.</p></div>' : '');
}

export function registerEvolucao(render: () => void) {
  document.addEventListener('change', e => {
    const t = e.target;
    if (t instanceof HTMLSelectElement && t.id === 'evo-ex') { selected = t.value; render(); }
  });
}
