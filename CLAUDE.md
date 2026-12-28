# previas.site

Prévias de sites para empresas locais. Cada empresa tem a sua página em `https://previassite.vercel.app/<slug>`; uma não cita a outra.

- Padrão atual: cada loja tem `<slug>/index.html` **escrito à mão**, com imagem realista e rolagem que conta uma cena. Vale a skill `site-cinema` do kit da agência; o resumo está em `.claude/skills/nova-previa`.
- `_motor/`: bibliotecas e motor de movimento comuns (`gsap`, `ScrollTrigger`, `lenis`, `cinema.js`, `relevo.js` foto com profundidade, `tinta.js` troca de cor na foto, `giro.js` objeto que gira, `pedido.js` escolhas e WhatsApp, `base.css`). Mudança aqui afeta todas as páginas novas: confira todas.
- `fabrica/`: **aposentada**. Gerou páginas iguais. Não use para loja nova nem para refazer. Os arquivos em `fabrica/marcas/` só existem para as lojas que ainda não foram refeitas; ao refazer uma, apague a marca dela.
- Publicação: a Vercel publica a `main` (projeto `previas.site`). Sem etapa de build.
- Repositório público: nunca coloque lista de contatos, valores negociados, senhas ou chaves.
- `admin/`: painel com login. A lista de links fica cifrada dentro da página (PBKDF2 + AES-GCM); e-mail e senha não ficam no repositório. O login protege a lista, não as prévias: quem tem o link abre.
- `LICENCAS.md`: origem de cada foto, letra e modelo 3D. Foto nova entra aqui no mesmo commit.
- Gestão: `pizzaria-area-59`, `osaka-hamburgueria`, `salao-mary-fashion` e `kairos-salao` têm pedidos ou agenda de verdade e painel em `/<slug>/gestao`. Leia `_banco/README.md` antes de mexer nessas páginas, em `_motor/loja.*` ou em `_motor/gestao.*`.
