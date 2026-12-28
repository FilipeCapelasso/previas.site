---
name: nova-previa
description: Cria e publica a prévia de site de uma empresa local em previassite.vercel.app/<nome-da-loja>. Use quando o pedido for criar, mudar ou retirar uma prévia, ou pesquisar uma empresa e montar o site dela.
---

# Nova prévia

Entrada: nome da empresa, segmento, endereço, WhatsApp comercial público. Saída: `/<slug>` no ar.

## 1. Conferir a empresa
- Abra a ficha pública no Google Maps. Confirme que está ativa e que **não tem site**. Rede social, link de aplicativo de pedidos ou agregador de links não conta como site próprio, mas anote.
- Só use o que a ficha mostra: nome, endereço, telefone comercial, nota. Não copie fotos nem avaliações.
- Fora: franquias, empresa fechada, quem já pediu para não receber contato.

## 2. Escolher o protagonista
Uma ideia só, com motivo físico, tirada do ofício da empresa. Lição do projeto Honda: a moto **chega, freia e estaciona**; ela não aparece com um efeito.
- Pergunte: qual objeto desse negócio tem peso, som ou gesto próprio? O que ele faz ao entrar em cena?
- O nome gigante sobe letra por letra atrás ou junto do protagonista.
- A escolha do cliente deve mudar o protagonista sempre que fizer sentido (camadas, sabores, cor do cabelo).
- Não repita protagonista, paleta ou letra de uma marca que já existe em `fabrica/marcas`.

## 3. Escrever `fabrica/marcas/<slug>.mjs`
Copie a estrutura da marca mais próxima. Campos: textos, `grupos` (escolhas), `palco`, `arte`, `css`, `js`, `falta`.
- Curvas: `--chega` para entrar, `--parte` para sair, `--mola` para detalhe pequeno. Entrada principal de 0,9 a 1,3 s; letras com 28 ms de intervalo.
- Uma sequência forte na abertura. O resto fica quieto e responde ao toque.
- Cor sólida e com personalidade. Texto com contraste mínimo de 4,5:1.
- Frases curtas, de quem atende no balcão. Nada de slogan genérico.

## 4. Verdade e cuidado
- Faixa "Ainda não é o site oficial", `noindex` e "(Teste pela prévia do site)" na mensagem são obrigatórios.
- Itens que a ficha não confirma são "de exemplo". Nunca invente preço, prêmio, depoimento, anos de mercado ou resultado.
- Saúde e estética: sem promessa de resultado, sem antes e depois, sem pedir sintomas. CRM, CRO ou registro aparecem em `falta`.
- Este repositório é público: nada de lista de contatos, negociação, senha ou chave.

## 5. Gerar, conferir, publicar
1. `node fabrica/gerar.mjs <slug>`
2. Abrir em 1440×900 e 390×844: nada cortado, nada transbordando, sem erro no console, com "reduzir movimento" legível.
3. Clicar em todas as opções e ler a mensagem do WhatsApp.
4. Salvar `/<slug>/capa.jpg` em 1200×630 (imagem do link no WhatsApp).
5. Enviar para a `main`. A Vercel publica sozinha. Abrir o link no ar antes de avisar que está pronto.

## 6. Retirar
Se a empresa pedir, apague `/<slug>` e `fabrica/marcas/<slug>.mjs` no mesmo dia e publique.
