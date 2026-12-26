-- Install once on the dedicated private Supabase project. No client grants.
begin;
create table public.aio_bank (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 email text not null,
 kind text not null check(kind in ('register','seniors','assistance','organizations','students','home-care','contact','assignment','opportunity','letter','certificate','note')),
 state text not null default 'review' check(state in ('review','approved','declined','assigned','submitted','completed')),
 details jsonb not null check(jsonb_typeof(details)='object'),
 reference uuid references public.aio_bank(id) on delete cascade,
 request_id uuid references public.aio_bank(id) on delete cascade,
 minutes integer not null default 0 check(minutes between 0 and 1439),
 shared boolean not null default false,
 reviewed_by uuid references auth.users(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 check(not shared or (kind='certificate' and state='approved')),
 check((state='review') or reviewed_by is not null),
 check(kind <> 'assignment' or (reference is not null and request_id is not null)),
 check(minutes=0 or (kind='assignment' and state in ('submitted','completed')))
);
alter table public.aio_bank enable row level security;
revoke all on public.aio_bank from public, anon, authenticated;
grant select,insert,update,delete on public.aio_bank to service_role;
create index aio_owner on public.aio_bank(owner_id,kind,state);
create index aio_queue on public.aio_bank(kind,state,created_at);
create unique index aio_active_role on public.aio_bank(reference,request_id,(details->>'date'),(details->>'time')) where kind='assignment' and state!='declined';
create unique index aio_profile on public.aio_bank(owner_id) where kind in ('register','seniors') and state!='declined';
create unique index aio_certificate on public.aio_bank(reference) where kind='certificate';
create function public.aio_guard() returns trigger language plpgsql set search_path='' as $$
begin
 new.updated_at=clock_timestamp();
 if new.kind='assignment' and new.state in ('assigned','submitted','completed') and (tg_op='INSERT' or old.state<>new.state) then
   perform 1 from public.aio_bank where id=new.reference and owner_id=new.owner_id and state='approved' and kind in ('register','seniors') for share;
   if not found then raise exception 'Approval required'; end if;
   if tg_op='INSERT' then
     perform 1 from public.aio_bank where id=new.request_id and state='approved' and kind in ('assistance','organizations','students','opportunity') for share;
     if not found then raise exception 'Request not eligible'; end if;
   end if;
   if new.state='completed' then
     perform pg_advisory_xact_lock(hashtext(new.owner_id::text));
     if exists (select 1 from public.aio_bank where owner_id=new.owner_id and kind='assignment' and state='completed' and id<>new.id and details->>'date'=new.details->>'date' and details->>'start'<new.details->>'end' and details->>'end'>new.details->>'start') then raise exception 'Overlapping hours'; end if;
   end if;
 end if;
 return new;
end $$;
revoke all on function public.aio_guard() from public,anon,authenticated;
create trigger aio_guard before insert or update on public.aio_bank for each row execute function public.aio_guard();
commit;
