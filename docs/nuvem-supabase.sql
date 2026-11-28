-- AnaFitness · nuvem sem login (Supabase). Cole no SQL Editor e execute uma vez.
-- O app gera um código secreto de 32 caracteres; o servidor guarda apenas o hash dele.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.app_state (
  code_hash  text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.app_state enable row level security;   -- sem policies: acesso direto negado
revoke all on public.app_state from anon, authenticated;

create or replace function public.get_state(p_code text)
returns table (data jsonb, updated_at timestamptz)
language sql security definer set search_path = public, extensions as $$
  select s.data, s.updated_at
  from public.app_state s
  where length(p_code) = 32 and s.code_hash = encode(digest(p_code, 'sha256'), 'hex');
$$;

create or replace function public.put_state(p_code text, p_data jsonb, p_expected timestamptz default null)
returns timestamptz
language plpgsql security definer set search_path = public, extensions as $$
declare
  h   text := encode(digest(p_code, 'sha256'), 'hex');
  cur timestamptz;
  nw  timestamptz := now();
begin
  if length(p_code) <> 32 then raise exception 'codigo_invalido'; end if;
  select updated_at into cur from public.app_state where code_hash = h for update;
  if found then
    if p_expected is distinct from cur then raise exception 'conflito'; end if;
    update public.app_state set data = p_data, updated_at = nw where code_hash = h;
  else
    insert into public.app_state (code_hash, data, updated_at) values (h, p_data, nw);
  end if;
  return nw;
end;
$$;

revoke all on function public.get_state(text) from public;
revoke all on function public.put_state(text, jsonb, timestamptz) from public;
grant execute on function public.get_state(text) to anon;
grant execute on function public.put_state(text, jsonb, timestamptz) to anon;

-- A versão por séries e planos é opcional. Aplique docs/nuvem-produto-v2.sql
-- em uma segunda etapa, preservando app_state, get_state e put_state.
