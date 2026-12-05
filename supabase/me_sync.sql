-- Me · synchronisation chiffrée entre tes appareils
-- À coller dans Supabase › SQL Editor, puis « Run » (une seule fois).
-- Une seule table : un bloc de données chiffré par tes appareils (Supabase ne peut pas le lire).
-- Aucun accès direct à la table : tout passe par trois fonctions, et il faut connaître
-- l'identifiant secret (64 caractères, dérivé de ta clé de jumelage) pour lire ou écrire.

create table if not exists public.me_sync (
  id text primary key check (id ~ '^[0-9a-f]{64}$'),
  rev bigint not null default 1,
  data text not null check (length(data) <= 8000000),
  updated_at timestamptz not null default now()
);
alter table public.me_sync enable row level security;
revoke all on table public.me_sync from anon, authenticated;

-- numéro de version actuel (0 si rien n'a encore été envoyé)
create or replace function public.me_rev(space text) returns bigint
language sql stable security definer set search_path = public as $$
  select coalesce((select s.rev from public.me_sync s where s.id = space), 0);
$$;

-- lire le bloc chiffré
create or replace function public.me_pull(space text) returns table(rev bigint, data text)
language sql stable security definer set search_path = public as $$
  select s.rev, s.data from public.me_sync s where s.id = space;
$$;

-- écrire le bloc, seulement si personne n'a écrit depuis la version lue (sinon -1 : on relit et on fusionne)
create or replace function public.me_push(space text, base_rev bigint, payload text) returns bigint
language plpgsql security definer set search_path = public as $$
declare r bigint;
begin
  if space !~ '^[0-9a-f]{64}$' then
    raise exception 'identifiant invalide';
  end if;
  if base_rev = 0 then
    insert into public.me_sync (id, rev, data) values (space, 1, payload)
      on conflict (id) do nothing
      returning me_sync.rev into r;
  else
    update public.me_sync s set rev = s.rev + 1, data = payload, updated_at = now()
      where s.id = space and s.rev = base_rev
      returning s.rev into r;
  end if;
  return coalesce(r, -1);
end;
$$;

revoke all on function public.me_rev(text), public.me_pull(text), public.me_push(text, bigint, text) from public;
grant execute on function public.me_rev(text), public.me_pull(text), public.me_push(text, bigint, text) to anon, authenticated;
notify pgrst, 'reload schema';
