// Protagonista: o hambúrguer. As camadas caem e assentam; o cliente muda as camadas e a pilha responde.
export default {
 slug:'osaka-hamburgueria',nome:'Osaka Hamburgueria',curto:'Osaka',menu:'Monte o seu',cor:'#20246b',corT:'#ffbf2b',
 fontes:'family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@500;700;900',
 zap:'5568999693304',tel:'(68) 99969-3304',nota:'4,9',end:['Rua Isaura Parente, 1744','Isaura Parente','Rio Branco, AC'],
 frase:'Hambúrguer montado do seu jeito, com entrega em Rio Branco.',cta:'Montar meu pedido',linhas:['OSAKA'],
 h2:'Escolha as camadas',p:'Toque no que vai dentro e veja o lanche se montar. No fim, o pedido chega escrito no WhatsApp da loja.',
 grupos:[{id:'carne',titulo:'Carne',op:['Simples','Dupla']},{id:'dentro',titulo:'Vai dentro',varios:1,ja:[0,1,2],op:['Queijo','Alface','Tomate','Bacon','Cebola roxa','Ovo']},{id:'como',titulo:'Como você quer receber',op:['Entrega','Retirar na loja']}],
 recH:'Seu pedido',envia:'Enviar pelo WhatsApp',abre:'Olá! Quero fazer um pedido:',
 exemplo:'Ingredientes de exemplo. O cardápio, os combos e os preços da Osaka entram no lugar.',
 passosH:'Do toque à entrega',passos:[['Monte','O cliente escolhe as camadas e vê o resultado na hora.'],['Envie','O pedido abre pronto no WhatsApp, sem digitar nada.'],['Receba','Vocês combinam entrega e pagamento direto na conversa.']],
 falta:['fotos dos seus lanches','cardápio com preços','horários e taxa de entrega'],
 arte:'<div class="pilha" id="p2" role="img" aria-label="Ilustração do hambúrguer montado"></div>',
 palco:({h1,frase,acoes,nota})=>`<div class="w cena">${h1}<div class="pilha" id="p1" aria-hidden="true"></div><div class="tx">${frase}${acoes}</div>${nota}</div>`,
 css:`:root{--fundo:#fff;--tinta:#191c52;--titulo:"Dela Gothic One",sans-serif;--texto:"Zen Kaku Gothic New",sans-serif;--peso:400;--aperto:-.03em;--bt:#d6321c;--bt-t:#fff;--palco:#20246b;--palco-t:#fff;--topo:#20246b;--topo-t:#fff;--fita:#14174a;--sel:#d6321c;--sel-t:#fff;--op:#eceefb;--raio:10px;--rec:#ffbf2b;--rec-t:#191c52;--passos:#ffbf2b;--passos-t:#191c52;--linha:#d6321c;--fim:#20246b;--foco:#d6321c}
body{font-weight:500}.bt{font-weight:900}.palco{--foco:#ffbf2b}
.cena{position:relative;height:clamp(560px,calc(100svh - 106px),820px);display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;padding-bottom:44px}
.cena:before{content:"";position:absolute;z-index:-2;left:50%;bottom:-16%;width:min(66vh,620px);aspect-ratio:1;border-radius:50%;background:#d6321c;translate:-50% 0}
.palco h1{position:absolute;z-index:-1;left:0;top:1.5%;color:#ffbf2b}
.cena .pilha{position:absolute;left:50%;bottom:34px;width:clamp(300px,37vw,480px);translate:-50% 0}
.tx{grid-column:1}.nota{grid-column:3;justify-self:end;text-align:right;max-width:14ch;font-weight:700;font-size:17px;line-height:1.3}
.frase{max-width:18ch;font-weight:700}.tx .acoes{flex-direction:column;align-items:flex-start}
.pilha svg{display:block;width:100%;overflow:visible}.pilha g{transition:transform .45s cubic-bezier(.3,1.3,.5,1)}
.pilha g>g{animation:cai .5s cubic-bezier(.5,0,.8,.6) calc(var(--i)*95ms + .35s) both}.pilha.ok g>g{animation-delay:0s}
.pilha g>g>g{transform-origin:200px 100%;transform-box:view-box;animation:assenta .34s ease-out calc(var(--i)*95ms + .85s) both}.pilha.ok g>g>g{animation-delay:.5s}
@keyframes cai{from{transform:translateY(-900px)}}@keyframes assenta{0%{transform:none}35%{transform:scaleY(.8) translateY(6px)}100%{transform:none}}
#p2{background:#20246b;border-radius:22px;padding:60px 13% 46px;overflow:clip}#p2 svg{height:min(52vh,430px)}
.monta .ops span{background:var(--op)}
@media(max-width:860px){.cena{height:auto;min-height:calc(100svh - 96px);grid-template-columns:1fr;padding:0 0 26px;align-content:end}.palco h1{top:14px}
.cena .pilha{position:relative;left:auto;bottom:auto;translate:none;margin:calc(20vw + 58px) auto 44px;width:min(70vw,320px)}.cena .pilha svg{height:auto}.cena:before{display:none}.cena .pilha:before{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:118%;aspect-ratio:1;border-radius:50%;background:#d6321c;translate:-50% -50%}
.tx,.nota{grid-column:1}.frase{max-width:none;font-size:20px}.nota{justify-self:start;text-align:left;max-width:none;font-size:15px}.tx .acoes{flex-direction:row}.acoes .bt.leve{display:none}#p2{padding:40px 15% 30px}#p2 svg{height:300px}}`,
 js:`const C={
 base:[44,'<path d="M22 0h356v12q0 32-42 32H64Q22 44 22 12z" fill="#d88a37"/><path d="M22 0h356v8H22z" fill="#f4c98a"/>'],
 carne:[42,'<rect x="10" width="380" height="42" rx="20" fill="#5b2a1a"/><path d="M30 13h40M96 26h52M176 12h36M236 28h60M318 14h42" stroke="#7d4229" stroke-width="6" stroke-linecap="round"/>'],
 queijo:[13,'<path d="M4 0h392l-36 12-46 1-38 34-38-34H134l-26 24-26-24-46-1z" fill="#ffbf2b"/>'],
 alface:[20,'<path d="M2 6Q14-6 34 3t44-1 46 1 46-1 48 1 46-1 46 1 44-1 40 3-8 16-32 12-44 2-48 1-46-1-48 1-46-1-44 1T2 6z" fill="#5fb53c"/><path d="M20 9q40 8 90 2t120 3 150-4" stroke="#8fd35f" stroke-width="4" fill="none"/>'],
 tomate:[17,'<rect x="24" width="168" height="17" rx="8" fill="#d6321c"/><rect x="206" width="170" height="17" rx="8" fill="#d6321c"/><path d="M44 8h128M226 8h130" stroke="#ff8a6b" stroke-width="4" stroke-linecap="round"/>'],
 bacon:[15,'<path d="M0 7q25-13 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#b8322a" stroke-width="15" fill="none"/><path d="M0 7q25-13 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#ffc3a8" stroke-width="4" fill="none"/>'],
 cebola:[12,'<path d="M30 6h150M214 6h152" stroke="#8a3a86" stroke-width="12" stroke-linecap="round"/><path d="M34 6h142M218 6h144" stroke="#f1d9f2" stroke-width="5" stroke-linecap="round"/>'],
 ovo:[16,'<path d="M8 10Q30-4 90 3t120-6 110 5 72 8-30 15-90 3-120 2T40 24 8 10z" fill="#fff"/><path d="M160 0q40-26 80 0z" fill="#ff9d1c"/>'],
 topo:[112,'<path d="M18 104C18 34 98 0 200 0s182 34 182 104q0 8-14 8H32q-14 0-14-8z" fill="#e09a45"/><path d="M52 70C70 34 124 16 186 14" stroke="#f3bd72" stroke-width="11" stroke-linecap="round" fill="none"/><g fill="#fff3d3">'+[[110,46],[152,28],[196,40],[240,24],[286,44],[326,68],[250,58],[166,64],[92,78],[306,88]].map(([x,y],i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="5" transform="rotate('+(i*37%60-30)+' '+x+' '+y+')"/>').join('')+'</g>']};
function pilha(el,ks){const H=360,vis=new Set(ks.map((k,i)=>k+ks.slice(0,i).filter(q=>q===k).length));let s=el.firstChild;if(!s){el.innerHTML='<svg viewBox="0 0 400 '+H+'"></svg>';s=el.firstChild;setTimeout(()=>el.classList.add('ok'),2200)}
 [...s.children].forEach(g=>{if(!vis.has(g.dataset.k))g.remove()});let y=H;const cont={};
 ks.forEach((k,i)=>{cont[k]=(cont[k]??-1)+1;const id=k+cont[k];y-=C[k][0];let g=[...s.children].find(g=>g.dataset.k===id);if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.dataset.k=id;g.innerHTML='<g style="--i:'+i+'"><g>'+C[k][1]+'</g></g>'}
  g.style.transform='translateY('+y+'px)';s.append(g)})}
pilha($('#p1'),['base','alface','carne','queijo','tomate','carne','queijo','topo']);
addEventListener('escolha',e=>{const d=e.detail.dentro,t=n=>d.includes(n),k=['base'];if(t('Alface'))k.push('alface');for(let i=0;i<(e.detail.carne[0]==='Dupla'?2:1);i++){k.push('carne');if(t('Queijo'))k.push('queijo')}
 if(t('Bacon'))k.push('bacon');if(t('Ovo'))k.push('ovo');if(t('Tomate'))k.push('tomate');if(t('Cebola roxa'))k.push('cebola');k.push('topo');pilha($('#p2'),k)});`};
