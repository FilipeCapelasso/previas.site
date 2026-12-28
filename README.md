# previas.site

Prévias de sites para empresas locais. Cada empresa tem a sua página em `https://previassite.vercel.app/<slug>`; uma não cita a outra.

- `fabrica/base.css`, `base.js`, `gerar.mjs`: núcleo comum. Mudança aqui afeta todas: gere tudo e confira todas.
- `fabrica/marcas/<slug>.mjs`: identidade, textos e protagonista de uma empresa.
- `<slug>/index.html`: **gerado**. Não edite à mão; mude a marca e rode `node fabrica/gerar.mjs <slug>`.
- Publicação: a Vercel publica a `main` (projeto `previas.site`). Sem etapa de build.
- Para criar, mudar ou retirar uma prévia, siga a skill `nova-previa`.
- Repositório público: nunca coloque lista de contatos, valores negociados, senhas ou chaves.
