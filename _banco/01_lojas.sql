-- Gestão das lojas de previas.site. Tudo fica no esquema "lojas", fora da API.
-- O site só conversa com o banco pelas funções public.lj_*. Cada função da gerência descobre a loja pelo token.
create schema if not exists lojas;
revoke all on schema lojas from public;

create table lojas.loja (
  slug text primary key, tipo text not null check (tipo in ('comida','agenda')), nome text not null, item_nome text default 'Item',
  whatsapp text not null default '', endereco text default '', fuso text not null default 'America/Rio_Branco',
  aviso text default '', pausado boolean not null default false, mostrar_precos boolean not null default false, teste boolean not null default true,
  entrega boolean not null default true, retirada boolean not null default true, pedido_minimo numeric(10,2) not null default 0,
  min_entrega int, min_retirada int, pagamentos text[] not null default '{Pix,Dinheiro,Cartão}',
  passo_min int not null default 30 check (passo_min between 5 and 240), intervalo_min int not null default 0 check (intervalo_min between 0 and 240),
  antecedencia_horas int not null default 1 check (antecedencia_horas between 0 and 720), dias_max int not null default 30 check (dias_max between 1 and 120),
  cancelamento_horas int not null default 12 check (cancelamento_horas between 0 and 720), confirmacao_auto boolean not null default false,
  seq int not null default 0, senha_hash text, atualizado_em timestamptz not null default now());
create table lojas.sessoes (token_hash text primary key, loja text not null references lojas.loja on delete cascade, expira_em timestamptz not null);
create table lojas.login_falhas (id bigint generated always as identity primary key, loja text not null, em timestamptz not null default now());
create table lojas.semana (id bigint generated always as identity primary key, loja text not null references lojas.loja on delete cascade,
  dia smallint not null check (dia between 0 and 6), inicio time not null, fim time not null);
create table lojas.profissionais (id int generated always as identity primary key, loja text not null references lojas.loja on delete cascade,
  nome text not null, servicos int[] not null default '{}', ativo boolean not null default true, ordem int not null default 0);
create table lojas.excecoes (id bigint generated always as identity primary key, loja text not null references lojas.loja on delete cascade, data date not null,
  tipo text not null check (tipo in ('fechado','bloqueio','especial')), inicio time, fim time, profissional_id int references lojas.profissionais on delete cascade, motivo text,
  check (tipo = 'fechado' or (inicio is not null and fim is not null)));
create table lojas.servicos (id int generated always as identity primary key, loja text not null references lojas.loja on delete cascade, ref text,
  nome text not null, descricao text default '', duracao_min int not null default 60 check (duracao_min between 5 and 720), preco numeric(10,2) check (preco >= 0),
  ativo boolean not null default true, ordem int not null default 0);
create table lojas.agendamentos (id uuid primary key default gen_random_uuid(), loja text not null references lojas.loja on delete cascade, codigo text not null unique,
  servico_ids int[] not null, servicos text not null, duracao_min int not null, preco numeric(10,2), data date not null, inicio time not null,
  profissional_id int references lojas.profissionais on delete set null, nome text not null, whatsapp text not null default '', detalhes text default '', obs text default '',
  status text not null default 'pendente' check (status in ('pendente','confirmado','concluido','faltou','cancelado')),
  origem text not null default 'site', notas text default '', visto boolean not null default false, exemplo boolean not null default false,
  criado_em timestamptz not null default now(), atualizado_em timestamptz not null default now());
create table lojas.grupos (id int generated always as identity primary key, loja text not null references lojas.loja on delete cascade, chave text not null, nome text not null,
  tipo text not null check (tipo in ('um','varios','avulso')), obrigatorio boolean not null default false, ordem int not null default 0, unique (loja, chave));
create table lojas.opcoes (id int generated always as identity primary key, loja text not null references lojas.loja on delete cascade,
  grupo_id int not null references lojas.grupos on delete cascade, ref text, nome text not null, descricao text default '', preco numeric(10,2) check (preco >= 0),
  ativo boolean not null default true, ordem int not null default 0);
create table lojas.areas (id int generated always as identity primary key, loja text not null references lojas.loja on delete cascade, nome text not null,
  taxa numeric(10,2) check (taxa >= 0), ativo boolean not null default true, ordem int not null default 0);
create table lojas.pedidos (id uuid primary key default gen_random_uuid(), loja text not null references lojas.loja on delete cascade, codigo text not null unique, numero int not null,
  tipo text not null check (tipo in ('entrega','retirada')), nome text not null, whatsapp text not null default '', endereco text default '', area text, taxa numeric(10,2),
  pagamento text, troco text default '', itens jsonb not null, subtotal numeric(10,2) not null default 0, total numeric(10,2) not null default 0, a_combinar boolean not null default false,
  obs text default '', status text not null default 'novo' check (status in ('novo','preparo','saiu','entregue','cancelado')), passos jsonb not null default '{}',
  origem text not null default 'site', notas text default '', visto boolean not null default false, exemplo boolean not null default false,
  criado_em timestamptz not null default now(), atualizado_em timestamptz not null default now());
create index on lojas.agendamentos (loja, data);
create index on lojas.pedidos (loja, criado_em);
create index on lojas.opcoes (loja, grupo_id);
create index on lojas.opcoes (grupo_id);
create index on lojas.semana (loja, dia);
create index on lojas.excecoes (loja, data);
create index on lojas.excecoes (profissional_id);
create index on lojas.agendamentos (profissional_id);
create index on lojas.servicos (loja);
create index on lojas.profissionais (loja);
create index on lojas.areas (loja);
create index on lojas.sessoes (loja);
create index on lojas.login_falhas (loja, em);
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'lojas' loop execute format('alter table lojas.%I enable row level security', t); end loop;
end $$;

-- ---------- apoio ----------
create function lojas.digitos(t text) returns text language sql immutable set search_path = pg_catalog as $$ select regexp_replace(coalesce(t,''), '\D', '', 'g') $$;
create function lojas.min_de(t time) returns int language sql immutable set search_path = pg_catalog as $$ select (extract(hour from t)*60 + extract(minute from t))::int $$;
create function lojas.hora(m int) returns text language sql immutable set search_path = pg_catalog as $$ select lpad(((m/60)%24)::text,2,'0')||':'||lpad((m%60)::text,2,'0') $$;
create function lojas.agora(p_loja text) returns timestamp language sql stable set search_path = lojas, pg_temp as $$ select now() at time zone fuso from loja where slug = p_loja $$;
create function lojas.codigo() returns text language plpgsql volatile set search_path = lojas, extensions, pg_temp as $$
declare a text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; b bytea := gen_random_bytes(8); c text := '';
begin for i in 0..7 loop c := c || substr(a, 1 + get_byte(b, i) % 31, 1); end loop; return c; end $$;
create function lojas.checar(p_token text) returns text language plpgsql stable set search_path = lojas, extensions, pg_temp as $$
declare l text; begin
  select loja into l from sessoes where token_hash = encode(digest(coalesce(p_token,''), 'sha256'), 'hex') and expira_em > now();
  if l is null then raise exception 'SESSAO: entre novamente na gestão.'; end if; return l; end $$;
create function lojas.whats_ok(t text) returns text language plpgsql immutable set search_path = lojas, pg_temp as $$
declare w text := digitos(t); begin
  if length(w) in (12,13) and left(w,2) = '55' then w := substr(w,3); end if;
  if length(w) not in (10,11) then raise exception 'Confira o WhatsApp: coloque o DDD e o número.'; end if; return w; end $$;

-- Turnos de um dia, em minutos. Fim menor ou igual ao início passa da meia-noite.
create function lojas.periodos(p_loja text, p_data date) returns table (i int, f int) language plpgsql stable set search_path = lojas, pg_temp as $$
begin
  if exists (select 1 from excecoes e where e.loja = p_loja and e.data = p_data and e.tipo = 'fechado') then return; end if;
  if exists (select 1 from excecoes e where e.loja = p_loja and e.data = p_data and e.tipo = 'especial') then
    return query select min_de(e.inicio), min_de(e.fim) + case when e.fim <= e.inicio then 1440 else 0 end from excecoes e where e.loja = p_loja and e.data = p_data and e.tipo = 'especial' order by 1;
  else
    return query select min_de(s.inicio), min_de(s.fim) + case when s.fim <= s.inicio then 1440 else 0 end from semana s where s.loja = p_loja and s.dia = extract(dow from p_data)::int order by 1;
  end if;
end $$;
create function lojas.aberto(p_loja text) returns jsonb language plpgsql stable set search_path = lojas, pg_temp as $$
declare a timestamp := agora(p_loja); d date := a::date; m int := min_de(a::time); r record;
  nomes text[] := '{domingo,segunda,terça,quarta,quinta,sexta,sábado}';
begin
  if (select pausado from loja where slug = p_loja) then return jsonb_build_object('aberto', false, 'texto', 'A loja pausou os pedidos por enquanto.'); end if;
  if exists (select 1 from periodos(p_loja, d) p where m >= p.i and m < p.f) or exists (select 1 from periodos(p_loja, d-1) p where m+1440 < p.f) then
    return jsonb_build_object('aberto', true, 'texto', 'Aberto agora'); end if;
  for k in 0..7 loop
    select p.i into r from periodos(p_loja, d+k) p where k > 0 or p.i > m order by p.i limit 1;
    if found then return jsonb_build_object('aberto', false, 'texto', 'Fechado agora. Abre ' || case k when 0 then 'hoje' when 1 then 'amanhã' else nomes[1+extract(dow from d+k)::int] end || ' às ' || hora(r.i) || '.'); end if;
  end loop;
  return jsonb_build_object('aberto', false, 'texto', 'Fechado agora.');
end $$;

-- ---------- agenda ----------
create function lojas.ocupado(p_loja text, p_prof int, p_data date, p_ini int, p_dur int, p_ignorar uuid) returns boolean language sql stable set search_path = lojas, pg_temp as $$
  select exists (select 1 from agendamentos a, loja l where l.slug = p_loja and a.loja = p_loja and a.data = p_data and a.status in ('pendente','confirmado')
      and a.profissional_id is not distinct from p_prof and (p_ignorar is null or a.id <> p_ignorar)
      and p_ini < min_de(a.inicio) + a.duracao_min + l.intervalo_min and min_de(a.inicio) < p_ini + p_dur + l.intervalo_min)
    or exists (select 1 from excecoes e where e.loja = p_loja and e.data = p_data and e.tipo = 'bloqueio' and (e.profissional_id is null or e.profissional_id = p_prof)
      and p_ini < min_de(e.fim) and min_de(e.inicio) < p_ini + p_dur) $$;
-- Quem pode atender: a pessoa pedida ou, sem preferência, quem tem menos horários no dia.
create function lojas.quem(p_loja text, p_servs int[], p_prof int, p_data date, p_ini int, p_dur int, p_ignorar uuid) returns int language sql stable set search_path = lojas, pg_temp as $$
  select p.id from profissionais p where p.loja = p_loja and p.ativo and (p_prof is null or p.id = p_prof) and (p.servicos = '{}' or p.servicos @> p_servs)
    and not ocupado(p_loja, p.id, p_data, p_ini, p_dur, p_ignorar)
  order by (select count(*) from agendamentos a where a.profissional_id = p.id and a.data = p_data and a.status in ('pendente','confirmado')), p.ordem, p.id limit 1 $$;
create function lojas.livres(p_loja text, p_servs int[], p_prof int, p_data date, p_dur int, p_admin boolean, p_ignorar uuid) returns int[] language plpgsql stable set search_path = lojas, pg_temp as $$
declare l loja; a timestamp; r int[] := '{}'; p record; t int;
begin
  select * into l from loja where slug = p_loja; a := agora(p_loja);
  if coalesce(p_dur,0) <= 0 or p_data is null then return r; end if;
  if not p_admin and (p_data < a::date or p_data > a::date + l.dias_max) then return r; end if;
  for p in select * from periodos(p_loja, p_data) loop
    t := p.i;
    while t + p_dur <= least(p.f, 1440) loop
      if not (t = any(r)) and (p_admin or p_data + make_interval(mins => t) >= a + make_interval(hours => l.antecedencia_horas))
        and quem(p_loja, p_servs, p_prof, p_data, t, p_dur, p_ignorar) is not null then r := r || t; end if;
      t := t + l.passo_min;
    end loop;
  end loop;
  return (select coalesce(array_agg(x order by x), '{}') from unnest(r) x);
end $$;
create function lojas.soma(p_loja text, p_servs int[], p_todos boolean, out ids int[], out nomes text, out dur int, out preco numeric) language sql stable set search_path = lojas, pg_temp as $$
  select array_agg(id order by ordem, id), string_agg(nome, ' + ' order by ordem, id), sum(duracao_min)::int, case when bool_and(preco is not null) then sum(preco) end
  from servicos where loja = p_loja and id = any(p_servs) and (ativo or p_todos) $$;
create function lojas.j_ag(a lojas.agendamentos) returns jsonb language sql stable set search_path = lojas, pg_temp as $$
  select jsonb_build_object('id',a.id,'codigo',a.codigo,'servico_ids',a.servico_ids,'servicos',a.servicos,'duracao',a.duracao_min,'preco',a.preco,'data',a.data,'hora',to_char(a.inicio,'HH24:MI'),
    'fim',hora(min_de(a.inicio)+a.duracao_min),'profissional_id',a.profissional_id,'profissional',(select nome from profissionais where id = a.profissional_id),'nome',a.nome,'whatsapp',a.whatsapp,
    'detalhes',a.detalhes,'obs',a.obs,'status',a.status,'origem',a.origem,'notas',a.notas,'visto',a.visto,'exemplo',a.exemplo,'criado_em',a.criado_em) $$;
create function lojas.j_ped(p lojas.pedidos) returns jsonb language sql stable set search_path = lojas, pg_temp as $$ select to_jsonb(p) - 'loja' $$;

-- ---------- site ----------
create function public.lj_vitrine(p_loja text) returns jsonb language plpgsql stable security definer set search_path = lojas, pg_temp as $$
declare l loja; pr boolean;
begin
  select * into l from loja where slug = p_loja; if not found then raise exception 'Loja não encontrada.'; end if; pr := l.mostrar_precos;
  return jsonb_build_object('tipo',l.tipo,'nome',l.nome,'whatsapp',l.whatsapp,'endereco',l.endereco,'aviso',l.aviso,'teste',l.teste,'precos',pr,'hoje',agora(p_loja)::date,
    'item_nome',l.item_nome,'entrega',l.entrega,'retirada',l.retirada,'pedido_minimo',case when pr then l.pedido_minimo else 0 end,'min_entrega',l.min_entrega,'min_retirada',l.min_retirada,'pagamentos',to_jsonb(l.pagamentos),
    'dias_max',l.dias_max,'cancelamento_horas',l.cancelamento_horas,'pausado',l.pausado,
    'aberto', case when l.tipo = 'comida' then aberto(p_loja) end,
    'grupos', coalesce((select jsonb_agg(jsonb_build_object('id',g.id,'chave',g.chave,'nome',g.nome,'tipo',g.tipo,'obrigatorio',g.obrigatorio,
      'opcoes',coalesce((select jsonb_agg(jsonb_build_object('id',o.id,'ref',o.ref,'nome',o.nome,'descricao',o.descricao,'ativo',o.ativo,'preco',case when pr then o.preco end) order by o.ordem,o.id) from opcoes o where o.grupo_id = g.id),'[]')) order by g.ordem) from grupos g where g.loja = p_loja),'[]'),
    'areas', coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'nome',a.nome,'taxa',case when pr then a.taxa end) order by a.ordem,a.id) from areas a where a.loja = p_loja and a.ativo),'[]'),
    'servicos', coalesce((select jsonb_agg(jsonb_build_object('id',s.id,'ref',s.ref,'nome',s.nome,'descricao',s.descricao,'duracao',s.duracao_min,'preco',case when pr then s.preco end) order by s.ordem,s.id) from servicos s where s.loja = p_loja and s.ativo),'[]'),
    'equipe', coalesce((select jsonb_agg(jsonb_build_object('id',p.id,'nome',p.nome,'servicos',p.servicos) order by p.ordem,p.id) from profissionais p where p.loja = p_loja and p.ativo),'[]'));
end $$;
create function public.lj_dias(p_loja text, p_servicos int[], p_prof int default null) returns jsonb language plpgsql stable security definer set search_path = lojas, pg_temp as $$
declare s record; l loja; h date; r jsonb := '{}';
begin
  select * into l from loja where slug = p_loja; if not found or l.pausado then return r; end if;
  select * into s from soma(p_loja, p_servicos, false); if s.dur is null then return r; end if; h := agora(p_loja)::date;
  for k in 0..l.dias_max loop r := r || jsonb_build_object((h+k)::text, coalesce(array_length(livres(p_loja, s.ids, p_prof, h+k, s.dur, false, null),1),0)); end loop;
  return r;
end $$;
create function public.lj_horarios(p_loja text, p_servicos int[], p_data date, p_prof int default null) returns jsonb language plpgsql stable security definer set search_path = lojas, pg_temp as $$
declare s record; begin
  select * into s from soma(p_loja, p_servicos, false); if s.dur is null or (select pausado from loja where slug = p_loja) then return '[]'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('hora',hora(m),'fim',hora(m+s.dur)) order by m) from unnest(livres(p_loja, s.ids, p_prof, p_data, s.dur, false, null)) m),'[]');
end $$;
create function public.lj_agendar(p_loja text, d jsonb) returns jsonb language plpgsql security definer set search_path = lojas, pg_temp as $$
declare l loja; s record; w text; t int; dt date; pf int; a agendamentos; ids int[];
begin
  if coalesce(d->>'site','') <> '' then raise exception 'Não foi possível concluir.'; end if;
  select * into l from loja where slug = p_loja and tipo = 'agenda'; if not found then raise exception 'Loja não encontrada.'; end if;
  if l.pausado then raise exception 'A agenda online está pausada. Chame a loja no WhatsApp.'; end if;
  select array_agg(distinct x::int) into ids from jsonb_array_elements_text(coalesce(d->'servicos','[]')) x;
  select * into s from soma(p_loja, ids, false);
  if s.dur is null or array_length(s.ids,1) <> array_length(ids,1) then raise exception 'Escolha pelo menos um serviço disponível.'; end if;
  if length(trim(coalesce(d->>'nome',''))) < 2 then raise exception 'Escreva seu nome.'; end if;
  w := whats_ok(d->>'whatsapp');
  if coalesce(d->>'hora','') !~ '^\d{2}:\d{2}$' or coalesce(d->>'data','') !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'Escolha o dia e o horário.'; end if;
  dt := (d->>'data')::date; t := split_part(d->>'hora',':',1)::int*60 + split_part(d->>'hora',':',2)::int;
  perform pg_advisory_xact_lock(hashtext('lojas:'||p_loja), dt - date '2000-01-01');
  if not (t = any(livres(p_loja, s.ids, (d->>'prof')::int, dt, s.dur, false, null))) then raise exception 'Esse horário acabou de ser ocupado. Escolha outro.'; end if;
  if (select count(*) from agendamentos where loja = p_loja and whatsapp = w and status in ('pendente','confirmado') and data >= agora(p_loja)::date) >= 3 then
    raise exception 'Você já tem 3 horários marcados. Para marcar mais, chame a loja no WhatsApp.'; end if;
  if (select count(*) from agendamentos where loja = p_loja and origem = 'site' and not exemplo and criado_em > now() - interval '1 hour') >= 60 then raise exception 'Muitos agendamentos agora. Tente de novo em alguns minutos.'; end if;
  pf := quem(p_loja, s.ids, (d->>'prof')::int, dt, t, s.dur, null);
  insert into agendamentos (loja,codigo,servico_ids,servicos,duracao_min,preco,data,inicio,profissional_id,nome,whatsapp,detalhes,obs,status)
  values (p_loja,codigo(),s.ids,s.nomes,s.dur,s.preco,dt,make_time(t/60,t%60,0),pf,left(trim(d->>'nome'),80),w,left(coalesce(d->>'detalhes',''),300),left(trim(coalesce(d->>'obs','')),500),
    case when l.confirmacao_auto then 'confirmado' else 'pendente' end) returning * into a;
  return public.lj_acompanhar(p_loja, a.codigo);
end $$;
create function public.lj_pedir(p_loja text, d jsonb) returns jsonb language plpgsql security definer set search_path = lojas, pg_temp as $$
declare l loja; w text; it jsonb; ids int[]; q int; itens jsonb := '[]'; un numeric; sub numeric := 0; comb boolean := false; av record; g record; n int; tp text := d->>'tipo'; ar areas; p pedidos; ab jsonb; nm text; dets jsonb;
begin
  if coalesce(d->>'site','') <> '' then raise exception 'Não foi possível concluir.'; end if;
  select * into l from loja where slug = p_loja and tipo = 'comida'; if not found then raise exception 'Loja não encontrada.'; end if;
  ab := aberto(p_loja); if not (ab->>'aberto')::boolean then raise exception '%', ab->>'texto'; end if;
  if tp is null or tp not in ('entrega','retirada') or (tp = 'entrega' and not l.entrega) or (tp = 'retirada' and not l.retirada) then raise exception 'Escolha entrega ou retirada.'; end if;
  if length(trim(coalesce(d->>'nome',''))) < 2 then raise exception 'Escreva seu nome.'; end if;
  w := whats_ok(d->>'whatsapp');
  if coalesce(d->>'pagamento','') <> all(l.pagamentos) then raise exception 'Escolha a forma de pagamento.'; end if;
  if jsonb_typeof(d->'itens') is distinct from 'array' or jsonb_array_length(d->'itens') = 0 then raise exception 'Coloque pelo menos um item no pedido.'; end if;
  if jsonb_array_length(d->'itens') > 30 then raise exception 'Pedido grande demais para o site. Chame a loja no WhatsApp.'; end if;
  for it in select * from jsonb_array_elements(d->'itens') loop
    q := coalesce((it->>'qtd')::int,1); if q < 1 or q > 50 then raise exception 'Confira a quantidade dos itens.'; end if;
    select array_agg(distinct x::int) into ids from jsonb_array_elements_text(coalesce(it->'op','[]')) x;
    select count(*) into n from opcoes where loja = p_loja and ativo and id = any(ids);
    if ids is null or n <> array_length(ids,1) then raise exception 'Um dos itens acabou de sair do cardápio. Atualize a página e monte de novo.'; end if;
    select o.nome, o.preco into av from opcoes o join grupos gg on gg.id = o.grupo_id where o.id = any(ids) and gg.tipo = 'avulso' limit 1;
    if found then
      if n > 1 then raise exception 'Item inválido.'; end if; nm := av.nome; dets := '[]'; un := av.preco;
    else
      for g in select gr.*, (select count(*) from opcoes o where o.grupo_id = gr.id and o.id = any(ids)) c from grupos gr where gr.loja = p_loja and gr.tipo <> 'avulso' loop
        if g.obrigatorio and g.c = 0 then raise exception 'Falta escolher: %.', lower(g.nome); end if;
        if g.tipo = 'um' and g.c > 1 then raise exception 'Escolha só uma opção em %.', lower(g.nome); end if;
      end loop;
      nm := l.item_nome;
      select jsonb_agg(jsonb_build_object('grupo',x.gn,'nome',x.ns) order by x.ord), sum(x.pr) into dets, un from (
        select gr.nome gn, gr.ordem ord, string_agg(o.nome, ', ' order by o.ordem) ns, sum(coalesce(o.preco,0)) pr from opcoes o join grupos gr on gr.id = o.grupo_id where o.id = any(ids) group by gr.id) x;
      if un = 0 then un := null; end if;
    end if;
    if un is null then comb := true; end if; sub := sub + coalesce(un,0)*q;
    itens := itens || jsonb_build_object('nome',nm,'detalhes',dets,'qtd',q,'unitario',un,'obs',left(coalesce(it->>'obs',''),200));
  end loop;
  if l.mostrar_precos and sub < l.pedido_minimo then raise exception 'O pedido mínimo é R$ %.', replace(to_char(l.pedido_minimo,'FM999990.00'),'.',','); end if;
  if tp = 'entrega' then
    if length(trim(coalesce(d->>'endereco',''))) < 5 then raise exception 'Escreva o endereço da entrega.'; end if;
    select * into ar from areas where loja = p_loja and ativo and id = (d->>'area')::int; if not found then raise exception 'Escolha o bairro da entrega.'; end if;
    if ar.taxa is null then comb := true; end if;
  end if;
  if (select count(*) from pedidos where loja = p_loja and whatsapp = w and status in ('novo','preparo','saiu') and criado_em > now() - interval '12 hours') >= 3 then raise exception 'Você já tem 3 pedidos em andamento. Chame a loja no WhatsApp.'; end if;
  if (select count(*) from pedidos where loja = p_loja and origem = 'site' and not exemplo and criado_em > now() - interval '1 hour') >= 120 then raise exception 'Muitos pedidos agora. Tente de novo em alguns minutos.'; end if;
  update loja set seq = seq + 1 where slug = p_loja returning seq into n;
  insert into pedidos (loja,codigo,numero,tipo,nome,whatsapp,endereco,area,taxa,pagamento,troco,itens,subtotal,total,a_combinar,obs,passos)
  values (p_loja,codigo(),n,tp,left(trim(d->>'nome'),80),w,case when tp='entrega' then left(trim(d->>'endereco'),300) else '' end,ar.nome,ar.taxa,d->>'pagamento',left(coalesce(d->>'troco',''),40),
    itens,sub,sub+coalesce(ar.taxa,0),comb,left(trim(coalesce(d->>'obs','')),500),jsonb_build_object('novo',now())) returning * into p;
  return public.lj_acompanhar(p_loja, p.codigo);
end $$;
create function public.lj_acompanhar(p_loja text, p_codigo text) returns jsonb language plpgsql stable security definer set search_path = lojas, pg_temp as $$
declare a agendamentos; p pedidos; l loja; c text := upper(trim(p_codigo));
begin
  select * into l from loja where slug = p_loja;
  select * into p from pedidos where loja = p_loja and codigo = c;
  if found then return jsonb_build_object('codigo',p.codigo,'numero',p.numero,'tipo',p.tipo,'status',p.status,'itens',case when l.mostrar_precos then p.itens else (select jsonb_agg(x - 'unitario') from jsonb_array_elements(p.itens) x) end,
      'total',case when l.mostrar_precos then p.total end,'taxa',case when l.mostrar_precos then p.taxa end,'a_combinar',p.a_combinar,'pagamento',p.pagamento,'area',p.area,'criado_em',p.criado_em); end if;
  select * into a from agendamentos where loja = p_loja and codigo = c;
  if found then return jsonb_build_object('codigo',a.codigo,'status',a.status,'servicos',a.servicos,'data',a.data,'hora',to_char(a.inicio,'HH24:MI'),'fim',hora(min_de(a.inicio)+a.duracao_min),
      'profissional',(select nome from profissionais where id = a.profissional_id),'detalhes',a.detalhes,'preco',case when l.mostrar_precos then a.preco end,
      'pode_cancelar',a.status in ('pendente','confirmado') and a.data + a.inicio - agora(p_loja) >= make_interval(hours => l.cancelamento_horas)); end if;
  raise exception 'Não encontramos esse código.';
end $$;
create function public.lj_cancelar(p_loja text, p_codigo text) returns jsonb language plpgsql security definer set search_path = lojas, pg_temp as $$
declare j jsonb := public.lj_acompanhar(p_loja, p_codigo); begin
  if j ? 'numero' then
    update pedidos set status = 'cancelado', visto = false, atualizado_em = now(), notas = trim(notas||' [Cancelado pelo cliente no site]'), passos = passos || jsonb_build_object('cancelado',now()) where loja = p_loja and codigo = j->>'codigo' and status = 'novo';
    if not found then raise exception 'O pedido já está em preparo. Para cancelar, chame a loja no WhatsApp.'; end if;
  else
    if not (j->>'pode_cancelar')::boolean then raise exception 'Não dá mais para cancelar pelo site. Chame a loja no WhatsApp.'; end if;
    update agendamentos set status = 'cancelado', visto = false, atualizado_em = now(), notas = trim(notas||' [Cancelado pelo cliente no site]') where loja = p_loja and codigo = j->>'codigo';
  end if;
  return public.lj_acompanhar(p_loja, p_codigo);
end $$;
