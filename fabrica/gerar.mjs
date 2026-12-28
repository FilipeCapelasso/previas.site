// node fabrica/gerar.mjs [slug]  -> cria /<slug>/index.html de cada marca em fabrica/marcas
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const D=path.dirname(fileURLToPath(import.meta.url)),R=path.dirname(D),so=process.argv[2];
const css=fs.readFileSync(D+'/base.css','utf8'),js=fs.readFileSync(D+'/base.js','utf8');
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
let k=0;const letras=t=>`<span aria-hidden="true">${[...t].map(c=>c===' '?'&nbsp;':`<i style="--n:${k++}">${e(c)}</i>`).join('')}</span>`;
const grupo=g=>`<fieldset class="gp" data-id="${g.id}" data-rot="${e(g.rot||g.titulo)}"><legend>${e(g.titulo)}</legend><div class="ops"${g.dias?` data-dias="${g.fecha||''}"`:''}>${(g.op||[]).map((o,i)=>`<label><input type="${g.varios?'checkbox':'radio'}" name="${g.id}" value="${e(o)}"${(g.varios?(g.ja||[]).includes(i):i===(g.ini||0))?' checked':''}><span>${e(o)}</span></label>`).join('')}</div></fieldset>`;
for(const f of fs.readdirSync(D+'/marcas').filter(f=>f.endsWith('.mjs'))){
 const m=(await import('./marcas/'+f)).default;if(so&&m.slug!==so)continue;k=0;
 const h1=`<h1 aria-label="${e(m.nome)}"${m.larg?` data-larg="${m.larg}"`:''}${m.cel?` data-cel="${m.cel}"`:''}${m.max?` data-max="${m.max}"`:''}>${m.linhas.map(letras).join('')}</h1>`;
 const mapa='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(m.nome+', '+m.end.join(', '));
 const html=`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(m.nome)} (prévia de site)</title><meta name="description" content="Prévia de site criada para ${e(m.nome)}, em Rio Branco, AC. Ainda não é o site oficial.">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="${m.cor}">
<meta property="og:title" content="${e(m.nome)}: prévia do site"><meta property="og:description" content="${e(m.frase)}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:url" content="https://previassite.vercel.app/${m.slug}"><meta property="og:image" content="https://previassite.vercel.app/${m.slug}/capa.jpg">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${m.cor}"/><text x="32" y="46" font-size="40" font-weight="800" font-family="sans-serif" text-anchor="middle" fill="${m.corT||'#fff'}">${m.nome[0]}</text></svg>`)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?${m.fontes}&display=swap">
<style>${css}${m.css}</style></head><body>
<a class="pula" href="#monta">Ir para o conteúdo</a>
<div class="fita">Prévia criada para apresentação. Ainda não é o site oficial de ${e(m.nome)}.</div>
<header class="topo"><div class="w"><strong>${e(m.curto)}</strong><nav aria-label="Seções"><a href="#monta">${e(m.menu)}</a><a href="#passos">Como funciona</a><a href="#onde">Onde fica</a></nav><a class="bt" href="#monta">${e(m.cta)}</a></div></header>
<main>
<section class="palco">${m.palco({h1,frase:`<p class="frase">${e(m.frase)}</p>`,acoes:`<div class="acoes"><a class="bt" href="#monta">${e(m.cta)}</a><a class="bt leve" href="${mapa}" target="_blank" rel="noopener">Ver no mapa</a></div>`,nota:m.nota?`<p class="nota">Nota ${m.nota} no Google em dezembro de 2026</p>`:''})}</section>
<section class="monta${m.arte?'':' so'}" id="monta"><div class="w"><h2>${e(m.h2)}</h2><p>${e(m.p)}</p>
<form class="gr" id="monta-form">${m.arte?`<div class="arte">${m.arte}</div>`:''}<div>${m.grupos.map(grupo).join('')}${m.arte?rec(m):''}</div>${m.arte?'':`<div class="arte">${rec(m)}</div>`}</form></div></section>
<section class="passos" id="passos"><div class="w"><h2>${e(m.passosH)}</h2><ol>${m.passos.map(([a,b])=>`<li><h3>${e(a)}</h3><p>${e(b)}</p></li>`).join('')}</ol></div></section>
<section class="onde" id="onde"><div class="w"><div><h2>${e(m.ondeH||'Onde fica')}</h2><address>${m.end.map(e).join('<br>')}</address><div class="acoes" data-x><a class="bt" href="${mapa}" target="_blank" rel="noopener">Abrir rota</a></div></div>
<dl><div><dt>WhatsApp</dt><dd>${e(m.tel)}</dd></div>${m.extra?`<div><dt>${e(m.extra[0])}</dt><dd>${e(m.extra[1])}</dd></div>`:''}<div><dt>Horários</dt><dd>Os horários confirmados pela empresa entram aqui.</dd></div></dl></div></section>
</main>
<footer class="fim"><div class="w"><div><strong>${e(m.nome)}</strong><p>Rio Branco, Acre</p></div><div><p><b>Para este site ficar pronto, faltam os seus materiais:</b></p><ul>${m.falta.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div></div></footer>
<div class="barra"><a class="bt" href="#monta">${e(m.cta)}</a></div>
<script>const LOJA=${JSON.stringify({zap:m.zap,abre:m.abre})};
${js}
${m.js}
monta();</script></body></html>`;
 fs.mkdirSync(R+'/'+m.slug,{recursive:true});fs.writeFileSync(R+'/'+m.slug+'/index.html',html);console.log('/'+m.slug,(html.length/1024|0)+' KB')}
function rec(m){return `<div class="rec" aria-live="polite"><b>${e(m.recH)}</b><p id="rec-t"></p><a class="bt" id="rec-b" href="#" target="_blank" rel="noopener">${e(m.envia)}</a></div><p class="ex">${e(m.exemplo)}</p>`}
