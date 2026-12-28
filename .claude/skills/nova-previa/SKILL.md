---
name: nova-previa
description: Cria, refaz, publica ou retira a prévia de site de uma empresa local em previassite.vercel.app/<nome-da-loja>. Use quando o pedido for criar, mudar ou retirar uma prévia, ou pesquisar uma empresa e montar o site dela.
---

# Nova prévia

Entrada: nome da empresa, segmento, endereço, WhatsApp comercial público. Saída: `/<slug>` no ar.

A skill `site-cinema`, do kit da agência, manda no visual, no movimento e na nota. **Não use `fabrica/gerar.mjs`.**

## 1. Conferir a empresa
- Abra a ficha pública no Google Maps. Confirme que está ativa e que **não tem site**. Rede social, aplicativo de pedidos ou agregador de links não conta como site próprio, mas anote.
- Só use o que a ficha mostra: nome, endereço, telefone comercial, nota. Não copie fotos nem avaliações.
- Fora: franquias, empresa fechada, quem já pediu para não receber contato.

## 2. Decidir a cena
Um objeto do ofício, com peso e motivo físico. Abra as páginas prontas antes e escolha outra cena, outra paleta, outra letra e outra ordem de seções. Escreva a direção em até 15 linhas antes de programar.

## 3. Fazer
- `<slug>/index.html` à mão, usando `/_motor/`. Imagens em `<slug>/`.
- Imagem realista: foto autorizada, imagem gerada ou 3D de estúdio. Desenho chapado não entra.
- A rolagem controla a cena; a escolha do cliente muda a imagem; o pedido sai escrito no WhatsApp.
- Ao refazer loja antiga, apague `fabrica/marcas/<slug>.mjs`.

## 4. Verdade e cuidado
- Faixa "Ainda não é o site oficial", `noindex`, "(Teste pela prévia do site)" na mensagem e "Imagem ilustrativa" são obrigatórios.
- Informação não confirmada não aparece. Itens de exemplo são identificados. Nunca invente preço, prêmio, depoimento, anos de mercado ou resultado.
- Saúde e estética: sem promessa de resultado, sem antes e depois, sem pedir sintomas.
- Repositório público: nada de lista de contatos, negociação, senha ou chave.

## 5. Conferir e publicar
1. Abrir em 1440×900, 390×844 e 360×740, no topo, no meio e no fim. Rolar devagar, rápido e para trás.
2. Clicar em todas as opções e ler a mensagem do WhatsApp. Sem erro no console, legível com "reduzir movimento".
3. `/<slug>/capa.jpg` em 1200×630.
4. Nota da `site-cinema`: a menor das seis precisa ser 9 ou mais.
5. Enviar para a `main` e abrir o link no ar antes de avisar que está pronto.

## 6. Retirar
Se a empresa pedir, apague `/<slug>` (e `fabrica/marcas/<slug>.mjs`, se existir) no mesmo dia e publique.
