# Gestão das lojas

Quatro prévias têm sistema: `pizzaria-area-59`, `osaka-hamburgueria` (pedidos), `salao-mary-fashion`, `kairos-salao` (agenda).

- Site: `/<slug>`. Gerência: `/<slug>/gestao`, com senha própria de cada loja.
- Banco: Supabase "projeto gerais vendas", esquema `lojas`, fora da API, com RLS ligado e sem políticas. O site só usa as funções `public.lj_*`. Cada função da gerência descobre a loja pelo token: uma loja nunca lê nem muda a outra.
- `01_lojas.sql` tabelas e funções do site, `02_gestao.sql` funções da gerência e permissões, `03_lojas_iniciais.sql` cadastro inicial de exemplo. Aplicar nesta ordem. Mudança nova entra em outro arquivo numerado.
- Telas: `_motor/loja.js` e `loja.css` (site), `_motor/gestao.js` e `gestao.css` (gerência). Valem para todas as lojas com sistema.
- Senhas nunca entram aqui: no banco fica só o hash.

## Colocar o sistema em outra loja
1. Inserir em `lojas.loja` e nas tabelas de cadastro, como em `03_lojas_iniciais.sql`, e gravar o hash da senha.
2. Na página: `loja.css`, as variáveis `--lj-*` e `<script src="/_motor/loja.js" data-loja="slug" defer>` depois de `pedido.js`. As chaves dos grupos são os `data-id` dos `fieldset`; na agenda, `serv` e `dia`.
3. Copiar um `gestao.html` e trocar loja, nome, cores e letras.

## Entregar para a loja que comprou
1. Na gestão: trocar itens, valores, horários e equipe; em Ajustes, "Apagar tudo e começar do zero" e trocar a senha.
2. Ligar "Mostrar preços no site" só depois de conferir os valores. Os iniciais são de exemplo.
3. No banco, `update lojas.loja set teste = false where slug = '...'`: tira o aviso de prévia do formulário e o "(Teste pela prévia do site)" da mensagem.
4. Na página: tirar a faixa de prévia, os textos "de exemplo" e o `noindex` (também em `vercel.json`).
