-- Schéma initial RelanceFacile
-- À exécuter dans Supabase > SQL Editor

create extension if not exists "uuid-ossp";

-- Profil utilisateur (complète auth.users géré par Supabase Auth)
create table if not exists public.user_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  nom_entreprise text,
  plan text not null default 'essai' check (plan in ('essai', 'starter')),
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.clients (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users (id) on delete cascade,
  nom text not null,
  email text not null,
  entreprise text,
  created_at timestamptz not null default now()
);

create table if not exists public.factures (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users (id) on delete cascade,
  client_id uuid not null references public.clients (id) on delete cascade,
  montant numeric(10, 2) not null,
  date_emission date not null default current_date,
  date_echeance date not null,
  statut text not null default 'en_attente' check (statut in ('en_attente', 'en_retard', 'payee')),
  created_at timestamptz not null default now()
);

create table if not exists public.relances (
  id uuid primary key default uuid_generate_v4(),
  facture_id uuid not null references public.factures (id) on delete cascade,
  type text not null check (type in ('rappel', 'ferme', 'mise_en_demeure')),
  date_envoi timestamptz not null default now(),
  statut_envoi text not null default 'en_attente' check (statut_envoi in ('envoye', 'echec', 'en_attente'))
);

create table if not exists public.sequences_config (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  jours_rappel int not null default 3,
  jours_relance_ferme int not null default 15,
  jours_mise_en_demeure int not null default 30,
  actif boolean not null default true
);

-- Row Level Security : chaque utilisateur ne voit et ne modifie que ses propres données.
alter table public.user_profiles enable row level security;
alter table public.clients enable row level security;
alter table public.factures enable row level security;
alter table public.relances enable row level security;
alter table public.sequences_config enable row level security;

create policy "user_profiles_self" on public.user_profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "clients_self" on public.clients
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "factures_self" on public.factures
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "relances_self" on public.relances
  for all using (
    exists (
      select 1 from public.factures f
      where f.id = relances.facture_id and f.user_id = auth.uid()
    )
  );

create policy "sequences_config_self" on public.sequences_config
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Création automatique d'un profil + séquence par défaut à l'inscription.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.user_profiles (id, email) values (new.id, new.email);
  insert into public.sequences_config (user_id) values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
