import { state } from './state';
import { weekKey, isDeload } from './planState';
import type { LoadLogEntry } from './types';

export const norm = (n: string) => n.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
export const stepFor = (load: number) => (load >= 12 ? 2.5 : 1);

export function logSession(entry: LoadLogEntry) {
  const log = (state.loadLog ||= []);
  const i = log.findIndex(e => e.key === entry.key);
  if (i >= 0) log[i] = entry; else log.push(entry);
}

// Sugestão de carga para a semana atual, com base na última sessão registrada em semanas anteriores.
export function suggestedLoad(name: string): { load: number; why: string } | undefined {
  if (isDeload()) return undefined;
  const n = norm(name), wk = weekKey();
  const hist = (state.loadLog || [])
    .filter(e => norm(e.name) === n && e.week < wk && e.load > 0)
    .sort((a, b) => a.week.localeCompare(b.week) || a.date.localeCompare(b.date));
  const last = hist[hist.length - 1];
  if (!last) return undefined;
  const base = last.load;
  if (last.fb === 'dor') return { load: 0, why: 'dor relatada: pause este movimento e revise com orientação profissional' };
  return {load:base,why:'mantenha a última carga tolerada; revise a próxima semana antes de progredir'};
}
