-- Lojas iniciais. Itens, horários, durações e valores são DE EXEMPLO: a loja troca pelo painel.
-- Os valores ficam só no painel; o site só mostra preço quando a gerência liga "Mostrar preços no site".
insert into lojas.loja (slug,tipo,nome,item_nome,whatsapp,endereco) values
 ('pizzaria-area-59','comida','Pizzaria Area 59','Pizza','5568984030397','Rua Rádio Farol, 59, Aeroporto Velho'),
 ('osaka-hamburgueria','comida','Osaka Hamburgueria','Hambúrguer','5568999693304','Rua Isaura Parente, 1744'),
 ('salao-mary-fashion','agenda','Salão Mary Fashion',null,'5568999644698','Rua São Raimundo (Rua Águia), 65'),
 ('kairos-salao','agenda','Kairós Salão',null,'5568999407827','Av. Sete de Setembro, 420, Nova Esperança');
-- comida: aberto o dia todo, para a prévia poder ser testada a qualquer hora
insert into lojas.semana (loja,dia,inicio,fim) select s, d, '00:00', '00:00' from unnest(array['pizzaria-area-59','osaka-hamburgueria']) s, generate_series(0,6) d;
insert into lojas.semana (loja,dia,inicio,fim) select s, d, i, f from unnest(array['salao-mary-fashion','kairos-salao']) s, generate_series(1,6) d, (values (time '08:00', time '12:00'),(time '14:00', time '19:00')) h(i,f);
insert into lojas.grupos (loja,chave,nome,tipo,obrigatorio,ordem) values
 ('pizzaria-area-59','sabor','Sabor','um',true,1),('pizzaria-area-59','borda','Borda','um',true,2),('pizzaria-area-59','tam','Tamanho','um',true,3),('pizzaria-area-59','bebida','Para acompanhar','avulso',false,4),
 ('osaka-hamburgueria','carne','Carne','um',true,1),('osaka-hamburgueria','dentro','Vai dentro','varios',false,2),('osaka-hamburgueria','bebida','Para acompanhar','avulso',false,3);
insert into lojas.opcoes (loja,grupo_id,ref,nome,preco,ordem)
select g.loja, g.id, v.n, v.n, v.p, v.o from (values
 ('pizzaria-area-59','sabor','Calabresa',0,1),('pizzaria-area-59','sabor','Marguerita',0,2),('pizzaria-area-59','sabor','Portuguesa',0,3),('pizzaria-area-59','sabor','Rúcula',4,4),('pizzaria-area-59','sabor','Especial',8,5),
 ('pizzaria-area-59','borda','Tradicional',0,1),('pizzaria-area-59','borda','Catupiry',8,2),('pizzaria-area-59','borda','Cheddar',8,3),
 ('pizzaria-area-59','tam','Broto',30,1),('pizzaria-area-59','tam','Média',42,2),('pizzaria-area-59','tam','Grande',55,3),
 ('pizzaria-area-59','bebida','Refrigerante lata',6,1),('pizzaria-area-59','bebida','Refrigerante 2 litros',14,2),('pizzaria-area-59','bebida','Água',4,3),
 ('osaka-hamburgueria','carne','Simples',18,1),('osaka-hamburgueria','carne','Dupla',26,2),
 ('osaka-hamburgueria','dentro','Queijo',3,1),('osaka-hamburgueria','dentro','Alface',0,2),('osaka-hamburgueria','dentro','Tomate',0,3),('osaka-hamburgueria','dentro','Bacon',5,4),('osaka-hamburgueria','dentro','Cebola roxa',0,5),('osaka-hamburgueria','dentro','Ovo',3,6),
 ('osaka-hamburgueria','bebida','Batata frita',12,1),('osaka-hamburgueria','bebida','Refrigerante lata',6,2),('osaka-hamburgueria','bebida','Água',4,3)) v(l,c,n,p,o) join lojas.grupos g on g.loja = v.l and g.chave = v.c;
insert into lojas.areas (loja,nome,taxa,ordem) values ('pizzaria-area-59','Aeroporto Velho',5,1),('pizzaria-area-59','Outro bairro',null,2),('osaka-hamburgueria','Isaura Parente',5,1),('osaka-hamburgueria','Outro bairro',null,2);
insert into lojas.servicos (loja,ref,nome,duracao_min,preco,ordem) values
 ('salao-mary-fashion','Manicure','Manicure',60,35,1),('salao-mary-fashion','Pedicure','Pedicure',60,40,2),('salao-mary-fashion','Cabelo','Cabelo',90,80,3),('salao-mary-fashion','Sobrancelha','Sobrancelha',30,25,4),
 ('kairos-salao','Corte','Corte',60,60,1),('kairos-salao','Coloração','Coloração',120,150,2),('kairos-salao','Hidratação','Hidratação',60,70,3),('kairos-salao','Penteado','Penteado',60,90,4),('kairos-salao','Unhas','Unhas',60,40,5);
insert into lojas.profissionais (loja,nome,ordem) select s, 'Profissional '||n, n from unnest(array['salao-mary-fashion','kairos-salao']) s, generate_series(1,2) n;
select lojas.exemplos(slug) from lojas.loja;
