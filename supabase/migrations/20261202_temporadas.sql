-- Precios por temporada
-- Correr una sola vez en Supabase: SQL Editor -> New query -> pegar todo -> Run

create table if not exists public.temporadas (
  id bigint generated always as identity primary key,
  nombre text not null,
  fecha_desde date not null,               -- primera noche de la temporada
  fecha_hasta date not null,               -- última noche de la temporada (incluida)
  created_at timestamptz not null default now(),
  constraint temporadas_fechas_ok check (fecha_hasta >= fecha_desde)
);

create table if not exists public.temporada_precios (
  temporada_id bigint not null references public.temporadas(id) on delete cascade,
  alojamiento_id integer not null references public.alojamientos(id) on delete cascade,
  precio_por_noche numeric not null check (precio_por_noche >= 0),
  primary key (temporada_id, alojamiento_id)
);

-- El sitio público solo puede leer; el panel escribe con la service role key
alter table public.temporadas enable row level security;
alter table public.temporada_precios enable row level security;

drop policy if exists "temporadas lectura publica" on public.temporadas;
create policy "temporadas lectura publica" on public.temporadas for select using (true);

drop policy if exists "temporada_precios lectura publica" on public.temporada_precios;
create policy "temporada_precios lectura publica" on public.temporada_precios for select using (true);
