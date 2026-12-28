-- Funções da gerência. A primeira linha de cada uma confere o token e descobre de qual loja ele é.
create function public.lj_entrar(p_loja text, p_senha text) returns jsonb language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare h text; tk text; l loja;
begin
  delete from login_falhas where em < now() - interval '1 day'; delete from sessoes where expira_em < now();
  if (select count(*) from login_falhas where loja = p_loja and em > now() - interval '15 minutes') >= 10 then return jsonb_build_object('erro','Muitas tentativas. Aguarde 15 minutos.'); end if;
  select * into l from loja where slug = p_loja; h := l.senha_hash;
  -- Devolve o erro em vez de lançar: lançar desfaria o registro da tentativa e o bloqueio nunca valeria.
  if h is null or crypt(left(coalesce(p_senha,''),72), h) <> h then insert into login_falhas (loja) values (left(p_loja,60)); return jsonb_build_object('erro','Senha incorreta.'); end if;
  tk := encode(gen_random_bytes(32),'hex');
  insert into sessoes values (encode(digest(tk,'sha256'),'hex'), p_loja, now() + interval '30 days');
  if l.teste then
    if exists (select 1 from pedidos where loja = p_loja and exemplo) and not exists (select 1 from pedidos where loja = p_loja and exemplo and (criado_em at time zone l.fuso)::date = agora(p_loja)::date)
      or exists (select 1 from agendamentos where loja = p_loja and exemplo) and not exists (select 1 from agendamentos where loja = p_loja and exemplo and data > agora(p_loja)::date + 1) then perform exemplos(p_loja); end if;
  end if;
  return jsonb_build_object('token',tk);
end $$;
create function public.lj_sair(p_token text) returns void language sql security definer set search_path = lojas, extensions, pg_temp as $$ delete from sessoes where token_hash = encode(digest(p_token,'sha256'),'hex') $$;
create function public.lj_senha(p_token text, p_atual text, p_nova text) returns jsonb language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); h text;
begin
  if (select count(*) from login_falhas where loja = lj and em > now() - interval '15 minutes') >= 10 then return jsonb_build_object('erro','Muitas tentativas. Aguarde 15 minutos.'); end if;
  select senha_hash into h from loja where slug = lj;
  if crypt(left(coalesce(p_atual,''),72), h) <> h then insert into login_falhas (loja) values (lj); return jsonb_build_object('erro','A senha atual não confere.'); end if;
  if length(coalesce(p_nova,'')) < 8 then return jsonb_build_object('erro','A nova senha precisa ter pelo menos 8 caracteres.'); end if;
  update loja set senha_hash = crypt(left(p_nova,72), gen_salt('bf',10)) where slug = lj;
  delete from sessoes where loja = lj and token_hash <> encode(digest(p_token,'sha256'),'hex');
  return jsonb_build_object('ok',true);
end $$;

create function public.lj_painel(p_token text) returns jsonb language plpgsql stable security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); l loja; h date := agora(lj)::date;
begin
  select * into l from loja where slug = lj;
  return jsonb_build_object('loja', to_jsonb(l) - 'senha_hash' - 'seq', 'hoje', h, 'agora', to_char(agora(lj),'HH24:MI'), 'aberto', aberto(lj),
    'semana', coalesce((select jsonb_agg(jsonb_build_object('dia',dia,'inicio',to_char(inicio,'HH24:MI'),'fim',to_char(fim,'HH24:MI')) order by dia, inicio) from semana where loja = lj),'[]'),
    'excecoes', coalesce((select jsonb_agg(jsonb_build_object('id',e.id,'data',e.data,'tipo',e.tipo,'inicio',to_char(e.inicio,'HH24:MI'),'fim',to_char(e.fim,'HH24:MI'),'profissional_id',e.profissional_id,'motivo',e.motivo) order by e.data, e.inicio) from excecoes e where e.loja = lj and e.data >= h - 1),'[]'),
    'grupos', coalesce((select jsonb_agg(to_jsonb(g) - 'loja' || jsonb_build_object('opcoes',coalesce((select jsonb_agg(to_jsonb(o) - 'loja' order by o.ordem,o.id) from opcoes o where o.grupo_id = g.id),'[]')) order by g.ordem) from grupos g where g.loja = lj),'[]'),
    'areas', coalesce((select jsonb_agg(to_jsonb(a) - 'loja' order by a.ordem,a.id) from areas a where a.loja = lj),'[]'),
    'servicos', coalesce((select jsonb_agg(to_jsonb(s) - 'loja' order by s.ordem,s.id) from servicos s where s.loja = lj),'[]'),
    'equipe', coalesce((select jsonb_agg(to_jsonb(p) - 'loja' order by p.ordem,p.id) from profissionais p where p.loja = lj),'[]'),
    'tem_exemplos', exists (select 1 from pedidos where loja = lj and exemplo) or exists (select 1 from agendamentos where loja = lj and exemplo),
    'novos', (select count(*) from pedidos where loja = lj and not visto) + (select count(*) from agendamentos where loja = lj and not visto));
end $$;
create function public.lj_lista(p_token text, p_de date, p_ate date) returns jsonb language plpgsql stable security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); fz text;
begin
  if p_ate - p_de > 400 then raise exception 'Escolha um período menor.'; end if;
  select fuso into fz from loja where slug = lj;
  if (select tipo from loja where slug = lj) = 'comida' then
    return coalesce((select jsonb_agg(j_ped(p) order by p.criado_em desc) from pedidos p where p.loja = lj and p.criado_em >= (p_de::timestamp at time zone fz) and p.criado_em < ((p_ate+1)::timestamp at time zone fz)),'[]'); end if;
  return coalesce((select jsonb_agg(j_ag(a) order by a.data, a.inicio) from agendamentos a where a.loja = lj and a.data between p_de and p_ate),'[]');
end $$;
-- Consulta leve, repetida pela tela: devolve só o que ainda não foi visto.
create function public.lj_novos(p_token text) returns jsonb language plpgsql stable security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); begin
  return jsonb_build_object('marca', (select coalesce(max(m)::text,'') from (select max(atualizado_em) m from pedidos where loja = lj union all select max(atualizado_em) from agendamentos where loja = lj) x),
    'lista', coalesce((select jsonb_agg(x) from (select j_ped(p) x from pedidos p where p.loja = lj and not p.visto union all select j_ag(a) from agendamentos a where a.loja = lj and not a.visto) q),'[]'));
end $$;
create function public.lj_visto(p_token text) returns void language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); begin update pedidos set visto = true where loja = lj and not visto; update agendamentos set visto = true where loja = lj and not visto; end $$;

create function public.lj_situacao(p_token text, p_id uuid, p_status text) returns jsonb language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); a agendamentos; p pedidos;
begin
  update pedidos set status = p_status, visto = true, atualizado_em = now(), passos = passos || jsonb_build_object(p_status, now()) where loja = lj and id = p_id returning * into p;
  if found then return j_ped(p); end if;
  select * into a from agendamentos where loja = lj and id = p_id; if not found then raise exception 'Registro não encontrado.'; end if;
  perform pg_advisory_xact_lock(hashtext('lojas:'||lj), a.data - date '2000-01-01');
  if p_status in ('pendente','confirmado') and a.status not in ('pendente','confirmado') and ocupado(lj, a.profissional_id, a.data, min_de(a.inicio), a.duracao_min, a.id) then raise exception 'Esse horário já foi ocupado. Remarque antes de reativar.'; end if;
  update agendamentos set status = p_status, visto = true, atualizado_em = now() where id = p_id returning * into a;
  return j_ag(a);
end $$;
create function public.lj_nota(p_token text, p_id uuid, p_notas text) returns void language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); begin update pedidos set notas = left(p_notas,1000) where loja = lj and id = p_id; update agendamentos set notas = left(p_notas,1000) where loja = lj and id = p_id; end $$;
create function public.lj_livres(p_token text, p_servicos int[], p_data date, p_prof int default null, p_ignorar uuid default null) returns jsonb language plpgsql stable security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); s record; begin
  select * into s from soma(lj, p_servicos, true); if s.dur is null then return '[]'; end if;
  return coalesce((select jsonb_agg(hora(m) order by m) from unnest(livres(lj, s.ids, p_prof, p_data, s.dur, true, p_ignorar)) m),'[]'); end $$;
-- Marcação e remarcação feitas pela gerência. "encaixe" libera horário fora do turno, mas nunca por cima de outro atendimento.
create function public.lj_marcar(p_token text, d jsonb) returns jsonb language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); s record; a agendamentos; ids int[]; t int; dt date; pf int; ig uuid := nullif(d->>'id','')::uuid; w text;
begin
  select array_agg(distinct x::int) into ids from jsonb_array_elements_text(coalesce(d->'servicos','[]')) x;
  select * into s from soma(lj, ids, true); if s.dur is null then raise exception 'Escolha pelo menos um serviço.'; end if;
  if length(trim(coalesce(d->>'nome',''))) < 2 then raise exception 'Escreva o nome do cliente.'; end if;
  w := case when digitos(d->>'whatsapp') = '' then '' else whats_ok(d->>'whatsapp') end;
  if coalesce(d->>'hora','') !~ '^\d{2}:\d{2}$' or coalesce(d->>'data','') = '' then raise exception 'Escolha o dia e o horário.'; end if;
  dt := (d->>'data')::date; t := split_part(d->>'hora',':',1)::int*60 + split_part(d->>'hora',':',2)::int;
  if t + s.dur > 1440 then raise exception 'O atendimento passaria da meia-noite.'; end if;
  perform pg_advisory_xact_lock(hashtext('lojas:'||lj), dt - date '2000-01-01');
  pf := quem(lj, s.ids, nullif(d->>'prof','')::int, dt, t, s.dur, ig);
  if pf is null then raise exception 'Ninguém da equipe está livre nesse horário.'; end if;
  if not coalesce((d->>'encaixe')::boolean,false) and not (t = any(livres(lj, s.ids, pf, dt, s.dur, true, ig))) then raise exception 'Fora do horário de atendimento. Marque "encaixe" se quiser mesmo assim.'; end if;
  if ig is null then
    insert into agendamentos (loja,codigo,servico_ids,servicos,duracao_min,preco,data,inicio,profissional_id,nome,whatsapp,obs,status,origem,visto)
    values (lj,codigo(),s.ids,s.nomes,s.dur,s.preco,dt,make_time(t/60,t%60,0),pf,left(trim(d->>'nome'),80),w,left(coalesce(d->>'obs',''),500),'confirmado','gestao',true) returning * into a;
  else
    update agendamentos set servico_ids=s.ids, servicos=s.nomes, duracao_min=s.dur, preco=s.preco, data=dt, inicio=make_time(t/60,t%60,0), profissional_id=pf, nome=left(trim(d->>'nome'),80), whatsapp=w,
      obs=left(coalesce(d->>'obs',''),500), visto=true, atualizado_em=now() where loja = lj and id = ig returning * into a;
    if not found then raise exception 'Registro não encontrado.'; end if;
  end if;
  return j_ag(a);
end $$;

create function public.lj_salvar(p_token text, p_tipo text, d jsonb) returns jsonb language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); i int := nullif(d->>'id','')::int; r loja; x jsonb; o opcoes; s servicos; a areas; p profissionais;
begin
  if p_tipo <> 'loja' and p_tipo <> 'semana' and p_tipo <> 'excecao' and p_tipo <> 'ordem' and (d ? 'nome' or i is null) and length(trim(coalesce(d->>'nome',''))) < 1 then raise exception 'Escreva um nome.'; end if;
  case p_tipo
  when 'loja' then
    select * into r from loja where slug = lj;
    r := jsonb_populate_record(r, d - 'slug' - 'tipo' - 'senha_hash' - 'seq' - 'teste' - 'nome' - 'item_nome' - 'fuso' - 'atualizado_em');
    if r.whatsapp is distinct from (select whatsapp from loja where slug = lj) then r.whatsapp := '55'||whats_ok(r.whatsapp); end if;
    if not r.entrega and not r.retirada then raise exception 'Deixe entrega ou retirada ligada.'; end if;
    if coalesce(array_length(r.pagamentos,1),0) = 0 then raise exception 'Deixe pelo menos uma forma de pagamento.'; end if;
    update loja set whatsapp=r.whatsapp, endereco=r.endereco, aviso=left(r.aviso,200), pausado=r.pausado, mostrar_precos=r.mostrar_precos, entrega=r.entrega, retirada=r.retirada, pedido_minimo=coalesce(r.pedido_minimo,0),
      min_entrega=r.min_entrega, min_retirada=r.min_retirada, pagamentos=r.pagamentos, passo_min=r.passo_min, intervalo_min=r.intervalo_min, antecedencia_horas=r.antecedencia_horas, dias_max=r.dias_max,
      cancelamento_horas=r.cancelamento_horas, confirmacao_auto=r.confirmacao_auto, atualizado_em=now() where slug = lj;
  when 'semana' then
    delete from semana where loja = lj;
    for x in select * from jsonb_array_elements(d->'turnos') loop
      if (select tipo from loja where slug = lj) = 'agenda' and (x->>'fim')::time <= (x->>'inicio')::time then raise exception 'Em um dos dias o fim está antes do início.'; end if;
      insert into semana (loja,dia,inicio,fim) values (lj,(x->>'dia')::int,(x->>'inicio')::time,(x->>'fim')::time);
    end loop;
  when 'excecao' then
    if nullif(d->>'data','') is null then raise exception 'Escolha o dia.'; end if;
    if d->>'tipo' <> 'fechado' and (nullif(d->>'inicio','') is null or nullif(d->>'fim','') is null) then raise exception 'Preencha o início e o fim.'; end if;
    if d->>'tipo' = 'bloqueio' and (d->>'fim')::time <= (d->>'inicio')::time then raise exception 'O fim está antes do início.'; end if;
    if nullif(d->>'prof','') is not null and not exists (select 1 from profissionais where loja = lj and id = (d->>'prof')::int) then raise exception 'Profissional não encontrado.'; end if;
    insert into excecoes (loja,data,tipo,inicio,fim,profissional_id,motivo) values (lj,(d->>'data')::date,d->>'tipo',case when d->>'tipo'<>'fechado' then (d->>'inicio')::time end,case when d->>'tipo'<>'fechado' then (d->>'fim')::time end,nullif(d->>'prof','')::int,left(d->>'motivo',120));
  when 'opcao' then
    if i is null then
      if not exists (select 1 from grupos where loja = lj and id = (d->>'grupo_id')::int) then raise exception 'Grupo não encontrado.'; end if;
      insert into opcoes (loja,grupo_id,nome,descricao,preco,ordem) values (lj,(d->>'grupo_id')::int,trim(d->>'nome'),coalesce(d->>'descricao',''),(d->>'preco')::numeric,(select coalesce(max(ordem),0)+1 from opcoes where grupo_id = (d->>'grupo_id')::int)) returning id into i;
    else select * into o from opcoes where loja = lj and id = i; if not found then raise exception 'Item não encontrado.'; end if; o := jsonb_populate_record(o, d - 'loja' - 'id' - 'grupo_id' - 'ref');
      update opcoes set nome=trim(o.nome), descricao=o.descricao, preco=o.preco, ativo=o.ativo where loja = lj and id = i; end if;
  when 'servico' then
    if i is null then insert into servicos (loja,nome,descricao,duracao_min,preco,ordem) values (lj,trim(d->>'nome'),coalesce(d->>'descricao',''),coalesce((d->>'duracao_min')::int,60),(d->>'preco')::numeric,(select coalesce(max(ordem),0)+1 from servicos where loja = lj)) returning id into i;
    else select * into s from servicos where loja = lj and id = i; if not found then raise exception 'Serviço não encontrado.'; end if; s := jsonb_populate_record(s, d - 'loja' - 'id' - 'ref');
      update servicos set nome=trim(s.nome), descricao=s.descricao, duracao_min=s.duracao_min, preco=s.preco, ativo=s.ativo where loja = lj and id = i; end if;
  when 'area' then
    if i is null then insert into areas (loja,nome,taxa,ordem) values (lj,trim(d->>'nome'),(d->>'taxa')::numeric,(select coalesce(max(ordem),0)+1 from areas where loja = lj)) returning id into i;
    else select * into a from areas where loja = lj and id = i; if not found then raise exception 'Bairro não encontrado.'; end if; a := jsonb_populate_record(a, d - 'loja' - 'id');
      update areas set nome=trim(a.nome), taxa=a.taxa, ativo=a.ativo where loja = lj and id = i; end if;
  when 'profissional' then
    if i is null then insert into profissionais (loja,nome,servicos,ordem) values (lj,trim(d->>'nome'),coalesce((select array_agg(v::int) from jsonb_array_elements_text(d->'servicos') v),'{}'),(select coalesce(max(ordem),0)+1 from profissionais where loja = lj)) returning id into i;
    else select * into p from profissionais where loja = lj and id = i; if not found then raise exception 'Profissional não encontrado.'; end if; p := jsonb_populate_record(p, d - 'loja' - 'id');
      update profissionais set nome=trim(p.nome), servicos=p.servicos, ativo=p.ativo where loja = lj and id = i; end if;
  when 'ordem' then
    update opcoes set ordem = z.n from (select v::int id, n from jsonb_array_elements_text(d->'ids') with ordinality t(v,n)) z where d->>'de' = 'opcao' and loja = lj and opcoes.id = z.id;
    update servicos set ordem = z.n from (select v::int id, n from jsonb_array_elements_text(d->'ids') with ordinality t(v,n)) z where d->>'de' = 'servico' and loja = lj and servicos.id = z.id;
  else raise exception 'Tipo desconhecido.'; end case;
  return jsonb_build_object('ok',true,'id',i);
end $$;
create function public.lj_apagar(p_token text, p_tipo text, p_id text) returns void language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); begin
  case p_tipo
  when 'opcao' then delete from opcoes where loja = lj and id = p_id::int;
  when 'servico' then delete from servicos where loja = lj and id = p_id::int;
  when 'area' then delete from areas where loja = lj and id = p_id::int;
  when 'excecao' then delete from excecoes where loja = lj and id = p_id::int;
  when 'profissional' then
    if exists (select 1 from agendamentos where loja = lj and profissional_id = p_id::int and status in ('pendente','confirmado') and data >= agora(lj)::date) then raise exception 'Essa pessoa ainda tem horários marcados. Remarque ou cancele antes.'; end if;
    delete from profissionais where loja = lj and id = p_id::int;
  when 'registro' then delete from pedidos where loja = lj and id = p_id::uuid; delete from agendamentos where loja = lj and id = p_id::uuid;
  else raise exception 'Tipo desconhecido.'; end case; end $$;
create function public.lj_clientes(p_token text) returns jsonb language plpgsql stable security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); fz text; begin
  select fuso into fz from loja where slug = lj;
  return coalesce((select jsonb_agg(x order by x->>'ultimo' desc) from (
    select jsonb_build_object('whatsapp',whatsapp,'nome',(array_agg(nome order by quando desc))[1],'total',count(*) filter (where ok),'cancelados',count(*) filter (where status = 'cancelado'),'faltas',count(*) filter (where status = 'faltou'),
      'gasto',coalesce(sum(valor) filter (where feito),0),'ultimo',max(quando),'exemplo',bool_and(exemplo)) x
    from (select whatsapp,nome,status,total valor,status='entregue' feito,status<>'cancelado' ok,criado_em at time zone fz quando,exemplo from pedidos where loja = lj
      union all select whatsapp,nome,status,preco,status='concluido',status not in ('cancelado','faltou'),data+inicio,exemplo from agendamentos where loja = lj) u where whatsapp <> '' group by whatsapp) q),'[]');
end $$;

-- ---------- dados de exemplo, para apresentar o painel cheio ----------
create function lojas.exemplos(p_loja text) returns void language plpgsql volatile set search_path = lojas, extensions, pg_temp as $$
declare l loja; h date := agora(p_loja)::date; m int := min_de(agora(p_loja)::time); k int; n int; quando timestamp; st text; its jsonb; un numeric; av record; ar record; tp text; s record; ls int[]; t int; pf int; sv int[];
begin
  select * into l from loja where slug = p_loja;
  delete from pedidos where loja = p_loja and exemplo; delete from agendamentos where loja = p_loja and exemplo;
  if l.tipo = 'comida' then
    for k in 0..25 loop
      if k < 6 then quando := agora(p_loja) - make_interval(mins => least(4 + k*11, greatest(m,1)) ); st := (array['novo','novo','preparo','preparo','saiu','entregue'])[k+1];
      else quando := (h - (1 + (k-6) % 7)) + time '18:30' + make_interval(mins => (k*37) % 210); st := case when k % 9 = 0 then 'cancelado' else 'entregue' end; end if;
      select jsonb_agg(jsonb_build_object('grupo',gn,'nome',ns) order by ord), coalesce(sum(pr),0) into its, un from (
        select g.nome gn, g.ordem ord, string_agg(o.nome, ', ' order by o.ordem) ns, sum(coalesce(o.preco,0)) pr from grupos g join lateral
          (select * from opcoes oo where oo.grupo_id = g.id order by md5(oo.id::text||k) limit case when g.tipo = 'varios' then 1 + k % 3 else 1 end) o on true where g.loja = p_loja and g.tipo <> 'avulso' group by g.id) z;
      its := jsonb_build_array(jsonb_build_object('nome',l.item_nome,'detalhes',its,'qtd',1 + (k % 5 = 0)::int,'unitario',un,'obs',case when k = 2 then 'Sem cebola' else '' end)); un := un * (1 + (k % 5 = 0)::int);
      if k % 2 = 0 then select o.nome, coalesce(o.preco,0) preco into av from opcoes o join grupos g on g.id = o.grupo_id where g.loja = p_loja and g.tipo = 'avulso' order by md5(o.id::text||k) limit 1;
        if found then its := its || jsonb_build_object('nome',av.nome,'detalhes','[]'::jsonb,'qtd',1,'unitario',av.preco,'obs',''); un := un + av.preco; end if; end if;
      tp := case when k % 3 = 0 then 'retirada' else 'entrega' end;
      select nome, taxa into ar from areas where loja = p_loja order by ordem limit 1;
      update loja set seq = seq + 1 where slug = p_loja returning seq into n;
      insert into pedidos (loja,codigo,numero,tipo,nome,whatsapp,endereco,area,taxa,pagamento,itens,subtotal,total,status,passos,visto,exemplo,criado_em,atualizado_em)
      values (p_loja,codigo(),n,tp,'Cliente exemplo '||(1 + k % 9),'6800000000'||(1 + k % 9),case when tp='entrega' then 'Rua de exemplo, '||(10+k) else '' end,case when tp='entrega' then ar.nome end,case when tp='entrega' then ar.taxa end,
        l.pagamentos[1 + k % array_length(l.pagamentos,1)],its,un,un + case when tp='entrega' then coalesce(ar.taxa,0) else 0 end,st,jsonb_build_object('novo',quando at time zone l.fuso),true,true,quando at time zone l.fuso,quando at time zone l.fuso);
    end loop;
  else
    n := 0;
    for k in -10..8 loop for j in 1..4 loop
      n := n + 1; select array[id] into sv from servicos where loja = p_loja and ativo order by md5(id::text||n) limit 1;
      select * into s from soma(p_loja, sv, false); continue when s.dur is null;
      ls := livres(p_loja, s.ids, null, h+k, s.dur, true, null); continue when coalesce(array_length(ls,1),0) = 0;
      t := ls[1 + (n*7) % array_length(ls,1)]; pf := quem(p_loja, s.ids, null, h+k, t, s.dur, null); continue when pf is null;
      insert into agendamentos (loja,codigo,servico_ids,servicos,duracao_min,preco,data,inicio,profissional_id,nome,whatsapp,status,visto,exemplo)
      values (p_loja,codigo(),s.ids,s.nomes,s.dur,s.preco,h+k,make_time(t/60,t%60,0),pf,'Cliente exemplo '||(1 + n % 9),'6800000000'||(1 + n % 9),
        case when k < 0 or (k = 0 and t + s.dur < m) then (case when n % 11 = 0 then 'faltou' when n % 13 = 0 then 'cancelado' else 'concluido' end) when n % 3 = 0 then 'pendente' else 'confirmado' end,true,true);
    end loop; end loop;
  end if;
end $$;
create function public.lj_exemplos(p_token text, p_acao text) returns void language plpgsql security definer set search_path = lojas, extensions, pg_temp as $$
declare lj text := checar(p_token); begin
  if p_acao = 'criar' then perform exemplos(lj);
  elsif p_acao = 'apagar' then delete from pedidos where loja = lj and exemplo; delete from agendamentos where loja = lj and exemplo;
  elsif p_acao = 'zerar' then delete from pedidos where loja = lj; delete from agendamentos where loja = lj; update loja set seq = 0 where slug = lj;
  else raise exception 'Ação desconhecida.'; end if; end $$;

-- ---------- permissões: a chave pública só executa as funções lj_* ----------
revoke all on all tables in schema lojas from public, anon, authenticated;
revoke all on all functions in schema lojas from public, anon, authenticated;
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like 'lj\_%' loop
    execute format('revoke all on function %s from public, authenticated', f); execute format('grant execute on function %s to anon', f); end loop;
end $$;
