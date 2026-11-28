/// <reference types="vite/client" />
import {ask} from "./feedback";
import {mergeProductSeries} from './productMerge';
import {syncAction} from "./syncDecision";
import { state, saveListeners } from './state';
import { backup, saveStoredState } from './backup';
import { migrateState } from './migrations';
import { esc } from './utils';

// Sincronização opcional com o Supabase, sem login: um código secreto longo, gerado neste
// aparelho, identifica os dados. Sem as variáveis de ambiente, o app funciona só local.
const BASE = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '');
const ANON = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const syncEnabled = !!BASE && !!ANON;

const CODE_KEY = 'fitness46-sync-code';
const META_KEY = 'fitness46-sync-meta';
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
interface Meta { remote: string | null; dirty: boolean; lastOk?: string }
interface Row { data: unknown; updated_at: string }

export const normalizeCode = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, '');
export const formatCode = (c: string) => (c.match(/.{1,4}/g) || []).join('-');
export function newCode(): string {
  const b = new Uint8Array(20); crypto.getRandomValues(b);
  let bits = '', out = '';
  for (const x of b) bits += x.toString(2).padStart(8, '0');
  for (let i = 0; i < 160; i += 5) out += ALPHABET[parseInt(bits.slice(i, i + 5), 2)];
  return out;
}
const getCode = () => { try { return localStorage.getItem(CODE_KEY); } catch { return null; } };
const readMeta = (): Meta => { try { const m = JSON.parse(localStorage.getItem(META_KEY) || 'null'); if (m && typeof m.dirty === 'boolean') return m as Meta; } catch { /* novo */ } return { remote: null, dirty: true }; };
const writeMeta = (m: Meta) => localStorage.setItem(META_KEY, JSON.stringify(m));

let status = '';
let busy = false;
let showCode = false;
let timer: ReturnType<typeof setTimeout> | undefined;
let rerender: () => void = () => {};

async function rpc<T>(fn: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(BASE + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: ANON!, Authorization: 'Bearer ' + ANON! }, body: JSON.stringify(body) });
  const text = await res.text();
  if (!res.ok) { let msg = text; try { msg = JSON.parse(text).message || text; } catch { /* texto puro */ } throw new Error(msg); }
  return (text ? JSON.parse(text) : null) as T;
}
const fetchRemote = async (code: string): Promise<Row | null> => (await rpc<Row[]>('get_state', { p_code: code }))[0] || null;
const when = (iso: string) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

async function push(code: string, expected: string | null) {
  const snapshot = JSON.stringify(state);
  const updated = await rpc<string>('put_state', { p_code: code, p_data: JSON.parse(snapshot), p_expected: expected });
  writeMeta({ remote: updated, dirty: JSON.stringify(state) !== snapshot, lastOk: new Date().toISOString() });
}
function pull(row: Row): never {
  backup('import');
  const next=migrateState(structuredClone(row.data as Record<string, unknown>));
  if(state.productV2){
   if(!next.productV2)next.productV2=state.productV2;
   else if(state.productV2.version===1&&next.productV2.version===1){
    const {series,conflicts}=mergeProductSeries(state.productV2,next.productV2);
    if(conflicts.length)throw new Error('Há séries divergentes. As duas cópias foram preservadas; exporte o backup antes de resolver');
    next.productV2={...next.productV2,series};
   }else throw new Error('Versão de dados de treino incompatível');
  }
  saveStoredState(next);
  writeMeta({ remote: row.updated_at, dirty: false, lastOk: new Date().toISOString() });
  location.reload();
  throw new Error('recarregando');
}

// Compara nuvem e aparelho e decide, sem nunca sobrescrever em silêncio.
async function reconcile(code: string) {
  const row = await fetchRemote(code);
  const meta = readMeta();
  const action = syncAction(meta.remote, meta.dirty, row?.updated_at ?? null);
  if (action === 'create' || action === 'push') { await push(code, row?.updated_at ?? null); return; }
  if (action === 'keep' || !row) return;
  if (action === 'pull') pull(row);
  if (await ask('Há alterações diferentes neste aparelho e na nuvem. Restaurar a cópia da nuvem neste aparelho? Será guardado um backup local.', 'Restaurar da nuvem')) pull(row);
  throw new Error('Conflito mantido. Nenhuma cópia foi alterada');
}

async function run(label: string, job: () => Promise<void>) {
  if (busy) return;
  busy = true; status = label + '…'; rerender();
  try { await job(); status = 'Sincronizado.'; }
  catch (e) { if (!(e instanceof Error && e.message === 'recarregando')) status = 'Falha: ' + (e instanceof Error ? e.message : 'erro desconhecido') + '. Seus dados continuam salvos neste aparelho.'; }
  finally { busy = false; rerender(); }
}
const syncNow = () => { const c = getCode(); if (c) void run('Sincronizando', () => reconcile(c)); };

export function syncHTML(): string {
  if (!syncEnabled) return '';
  const code = getCode(), meta = readMeta();
  const head = '<div class="card"><h3>☁️ Nuvem (backup automático)</h3>';
  if (!code) {
    return head + '<p>Guarda uma cópia dos seus dados online e permite usar em outro aparelho, sem login. O app cria um <strong>código secreto</strong>; quem tiver o código acessa os dados.</p><button class="button" data-sync="on">Ativar nuvem neste aparelho</button><hr><p><strong>Já tenho um código de outro aparelho</strong></p><input id="sync-code-input" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters"><p><button class="button ghost" data-sync="use">Usar este código</button></p>' + (status ? '<p class="muted">' + esc(status) + '</p>' : '') + '</div>';
  }
  return head + '<p>Nuvem ativa. ' + (meta.lastOk ? 'Última sincronização: ' + esc(when(meta.lastOk)) + '.' : '') + (meta.dirty ? ' Há alterações ainda não enviadas.' : '') + '</p>' + (status ? '<p class="muted">' + esc(status) + '</p>' : '') + '<button class="button" data-sync="now">Sincronizar agora</button> <button class="button ghost" data-sync="show">' + (showCode ? 'Ocultar código' : 'Mostrar meu código') + '</button>' + (showCode ? '<p style="font-family:monospace;font-size:15px;word-break:break-all;user-select:all"><strong>' + esc(formatCode(code)) + '</strong></p><p class="muted">Guarde em local seguro (gerenciador de senhas ou nota protegida). Sem ele não dá para abrir seus dados em outro aparelho.</p>' : '') + '<p><button class="button ghost" data-sync="off">Desativar neste aparelho</button></p></div>';
}

export function registerSync(render: () => void) {
  rerender = render;
  if (!syncEnabled) return;
  saveListeners.push(() => {
    if (!getCode()) return;
    writeMeta({ ...readMeta(), dirty: true });
    clearTimeout(timer);
    timer = setTimeout(() => { const c = getCode(), m = readMeta(); if (c && !busy) void run('Enviando', () => push(c, m.remote)).then(() => undefined); }, 5000);
  });
  document.addEventListener('click', async e => {
    const t = e.target instanceof Element ? e.target.closest('button') : null;
    const a = t?.dataset.sync;
    if (!t || a === undefined) return;
    if (a === 'now') { syncNow(); return; }
    if (a === 'show') { showCode = !showCode; render(); return; }
    if (a === 'off') { if (await ask('Desativar a nuvem neste aparelho? Os dados daqui continuam salvos; a cópia online permanece.')) { localStorage.removeItem(CODE_KEY); localStorage.removeItem(META_KEY); showCode = false; status = ''; render(); } return; }
    if (a === 'on') {
      const code = newCode();
      void run('Ativando', async () => {
        await push(code, null);
        localStorage.setItem(CODE_KEY, code); showCode = true;
      });
      return;
    }
    if (a === 'use') {
      const code = normalizeCode((document.getElementById('sync-code-input') as HTMLInputElement | null)?.value || '');
      if (code.length !== 32) { status = 'Código inválido: deve ter 32 letras e números.'; render(); return; }
      void run('Buscando', async () => {
        const row = await fetchRemote(code);
        if (!row) throw new Error('código não encontrado');
        if (!await ask('Substituir os dados deste aparelho pelos da nuvem (' + when(row.updated_at) + ')? Uma cópia de segurança fica guardada neste aparelho.')) return;
        localStorage.setItem(CODE_KEY, code);
        pull(row);
      });
    }
  });
}
export function initSync() { if (syncEnabled && getCode()) syncNow(); }
