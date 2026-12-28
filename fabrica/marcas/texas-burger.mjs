// Protagonista: o ferro de marcar. Desce, pressiona o pão e deixa a estrela; o hambúrguer cede com o peso.
export default {
 slug:'texas-burger',nome:'Texas Burger',curto:'Texas Burger',menu:'Monte o seu',cor:'#f47a1f',corT:'#2b1006',
 fontes:'family=Rye&family=Barlow:wght@500;600;700;800',
 zap:'5568992047332',tel:'(68) 99204-7332',nota:'5,0',end:['Rua Fátima Maia, 320','Jardim de Alah','Rio Branco, AC'],
 frase:'Hambúrguer no Jardim de Alah, do ponto que você pedir.',cta:'Montar meu burger',linhas:['TEXAS'],
 h2:'Qual é o seu ponto?',p:'Escolha o ponto, o tamanho e o que acompanha. O pedido chega escrito no WhatsApp da loja.',
 grupos:[{id:'ponto',titulo:'Ponto da carne',ini:1,op:['Mal passada','Ao ponto','Bem passada']},{id:'tam',titulo:'Quantas carnes',op:['Uma','Duas','Três']},{id:'extra',titulo:'Acompanha',varios:1,ja:[0],op:['Batata','Anéis de cebola','Molho barbecue','Refrigerante']},{id:'como',titulo:'Como você quer receber',op:['Entrega','Retirar na loja']}],
 recH:'Seu pedido',envia:'Enviar pelo WhatsApp',abre:'Olá! Quero fazer um pedido:',
 exemplo:'Opções de exemplo. O cardápio, os combos e os preços do Texas entram no lugar.',
 passosH:'Da chapa até você',passos:[['Escolha o ponto','O desenho mostra a carne como você pediu.'],['Mande no WhatsApp','O pedido já sai completo, sem digitar.'],['Combine a entrega','Endereço e pagamento ficam na conversa.']],
 falta:['fotos dos seus lanches','cardápio com preços','horários e taxa de entrega'],
 arte:'<div class="tabua"><svg class="tx" id="t2" viewBox="0 0 440 420" role="img" aria-label="Ilustração do hambúrguer no ponto escolhido"></svg></div>',
 palco:({h1,frase,acoes,nota})=>`<div class="w cena">${h1}<div class="meio" aria-hidden="true"><svg class="tx" id="t1" viewBox="0 0 440 420"></svg><svg class="ferro" viewBox="0 0 120 560"><rect x="53" y="0" width="14" height="478" fill="#2b1006"/><rect x="44" y="0" width="32" height="150" rx="14" fill="#7b3a16"/><path d="M60 470v26" stroke="#2b1006" stroke-width="26"/><path d="M8 496h104l-8 26H16z" fill="#2b1006"/><path class="quente" d="M16 522h88l-3 11H19z" fill="#ffe08a"/></svg><i class="fu a"></i><i class="fu b"></i><i class="fu c"></i></div><div class="tx1">${frase}${acoes}</div>${nota}</div>`,
 css:`:root{--fundo:#fff;--tinta:#2b1006;--titulo:Rye,serif;--texto:Barlow,sans-serif;--peso:400;--aperto:-.01em;--bt:#2b1006;--bt-t:#fff;--palco:#f47a1f;--topo:#f47a1f;--fita:#2b1006;--sel:#2b1006;--sel-t:#fff;--op:#ffe6d2;--raio:8px;--rec:#0f6e73;--rec-t:#fff;--passos:#0f6e73;--passos-t:#fff;--linha:#f9a15c;--fim:#2b1006;--foco:#2b1006}
body{font-weight:500;font-size:18px}.rec,.passos{--foco:#fff}.rec .bt{--bt:#fff;--bt-t:#0a4f53}
.cena{position:relative;height:clamp(560px,calc(100svh - 106px),820px);display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;padding-bottom:44px}
.palco h1{position:absolute;z-index:-1;left:0;top:0;color:#fff}
.meio{position:absolute;left:50%;bottom:22px;width:min(40vw,60vh,500px);translate:-50% 0}
.tx{display:block;width:100%;overflow:visible}#t1{animation:cede .5s ease-out .98s both;transform-origin:50% 100%}@keyframes cede{0%{transform:none}35%{transform:scale(1.03,.9)}100%{transform:none}}
.ferro{position:absolute;left:50%;bottom:calc(100% * .86);width:27%;translate:-50% 0;overflow:visible;animation:marca 1.75s both}
@keyframes marca{0%{transform:translateY(-130%);animation-timing-function:cubic-bezier(.6,0,.9,.6)}56%{transform:translateY(4%)}72%{transform:translateY(4%);animation-timing-function:cubic-bezier(.6,.02,.9,.5)}100%{transform:translateY(-210%)}}.ferro{transform:translateY(-210%)}
#t1 .est{animation:queima .3s 1s both}@keyframes queima{from{opacity:0}}
.fu{position:absolute;bottom:86%;left:50%;width:70px;height:70px;margin-left:-35px;border-radius:50%;background:#fff;opacity:0;animation:fumo 1.5s ease-out 1.05s both}.fu.a{--x:-70px}.fu.b{--x:10px;animation-delay:1.15s}.fu.c{--x:80px;animation-delay:1.25s}
@keyframes fumo{0%{opacity:.85;scale:.3}100%{opacity:0;scale:2;translate:var(--x) -190px}}
.frase{max-width:17ch;font-weight:700}.tx1 .acoes{flex-direction:column;align-items:flex-start}.nota{grid-column:3;justify-self:end;text-align:right;max-width:15ch;font-weight:700}
.tabua{background:#f47a1f;border-radius:18px;padding:40px 14% 34px}#t2{height:min(54vh,440px)}
@media(max-width:860px){.cena{height:auto;min-height:calc(100svh - 96px);grid-template-columns:1fr;align-content:end;padding-bottom:26px}.palco h1{top:6px}.meio{position:relative;left:auto;bottom:auto;translate:none;width:min(82vw,42vh);margin:32vw auto 24px}.tx1,.nota{grid-column:1}.nota{justify-self:start;text-align:left;max-width:none}.frase{max-width:none;font-size:20px}.tx1 .acoes{flex-direction:row}.acoes .bt.leve{display:none}#t2{height:300px}}`,
 js:`const PT={'Mal passada':['#6b2f1c','#e2566a'],'Ao ponto':['#6b2f1c','#c9695a'],'Bem passada':['#4e2213','#7d4028']};
function tx(el,o){const n={Uma:1,Duas:2,'Três':3}[o.tam[0]],[f,d]=PT[o.ponto[0]],x=o.extra||[];let y=404,s='';
 s+='<ellipse cx="220" cy="408" rx="214" ry="14" fill="#00000026"/><path d="M34 '+(y-46)+'h372v18q0 28-32 28H66q-32 0-32-28z" fill="#c9762c"/><path d="M34 '+(y-46)+'h372v9H34z" fill="#ffd9a0"/>';y-=46;
 s+='<path d="M18 '+(y-13)+'q26-14 52 0t52 0 52 0 52 0 52 0 52 0 52 0 36 0q14 12-10 18H30q-24-4-12-18z" fill="#7cb83a"/>';y-=14;
 for(let i=0;i<n;i++){s+='<rect x="18" y="'+(y-50)+'" width="404" height="50" rx="19" fill="'+f+'"/><rect x="34" y="'+(y-37)+'" width="372" height="25" rx="12" fill="'+d+'"/><path d="M60 '+(y-25)+'h60M160 '+(y-30)+'h40M250 '+(y-22)+'h70M350 '+(y-28)+'h30" stroke="#00000022" stroke-width="5" stroke-linecap="round"/>';y-=50;s+='<path d="M12 '+(y-9)+'h416l-40 14-50 2-34 30-36-30H150l-22 20-24-20-56-2z" fill="#ffc53a"/>';y-=9}
 if(x.includes('Molho barbecue'))s+='<path d="M40 '+(y-9)+'h360q12 10-2 16l-16 1v18q0 12-12 12t-12-12v-16H180v26q0 12-12 12t-12-12v-26H52q-22-8-12-19z" fill="#7a1512"/>';y-=9;
 s+='<path d="M24 '+(y+3)+'C24 '+(y-74)+' 110 '+(y-112)+' 220 '+(y-112)+'S416 '+(y-74)+' 416 '+(y+3)+'z" fill="#d98a3a"/><path d="M58 '+(y-34)+'q26-46 86-60" stroke="#f3b871" stroke-width="12" stroke-linecap="round" fill="none"/>';
 let p='';for(let i=0;i<10;i++){const a=-1.5708+i*.62832,r=i%2?15:36;p+=(i?'L':'M')+(220+r*Math.cos(a)*1.15).toFixed(1)+' '+(y-64+r*Math.sin(a)).toFixed(1)}
 s+='<g class="est"><ellipse cx="220" cy="'+(y-63)+'" rx="56" ry="43" fill="none" stroke="#5a270d" stroke-width="7"/><path d="'+p+'z" fill="#5a270d"/></g>';el.innerHTML=s}
tx($('#t1'),{tam:['Duas'],ponto:['Ao ponto']});addEventListener('escolha',e=>tx($('#t2'),e.detail));`};
