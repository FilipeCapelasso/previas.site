// Protagonista: a pizza. Chega rolando, deita e gira devagar com a rolagem; meio a meio desenhado na hora.
export default {
 slug:'pizza-do-asaff',nome:'Pizza do Asaff',curto:'Pizza do Asaff',menu:'Meio a meio',cor:'#0e5a35',
 fontes:'family=Bowlby+One&family=Figtree:wght@400;600;700;800',
 zap:'5568999185807',tel:'(68) 99918-5807',nota:'4,9',end:['Rua 12 de Julho, 01','Doca Furtado','Rio Branco, AC'],
 frase:'Escolha os dois lados e peça direto com quem faz.',cta:'Montar minha pizza',linhas:['PIZZA DO','ASAFF'],larg:.52,cel:.94,
 h2:'Meio a meio, do jeito que a mesa quer',p:'Escolha um sabor para cada lado. A pizza muda na tela e o pedido sai pronto no WhatsApp.',
 grupos:[{id:'a',titulo:'Lado esquerdo',op:['Calabresa','Marguerita','Portuguesa','Frango','Queijos']},{id:'b',titulo:'Lado direito',ini:1,op:['Calabresa','Marguerita','Portuguesa','Frango','Queijos']},{id:'t',titulo:'Tamanho',ini:1,op:['Média','Grande','Família']},{id:'como',titulo:'Como você quer receber',op:['Entrega','Retirar no balcão']}],
 recH:'Sua pizza',envia:'Pedir pelo WhatsApp',abre:'Olá! Quero pedir uma pizza:',
 exemplo:'Sabores e tamanhos de exemplo. O cardápio e os preços da casa entram no lugar.',
 passosH:'Pedir leva um minuto',passos:[['Escolha os lados','Dois sabores na mesma pizza, com o desenho na tela.'],['Mande no WhatsApp','A mensagem já sai com sabor, tamanho e entrega.'],['Combine o resto','Endereço e pagamento ficam entre você e a pizzaria.']],
 falta:['fotos das suas pizzas','sabores, tamanhos e preços','horários e bairros de entrega'],
 arte:'<div class="mesa"><svg class="pz" id="z2" viewBox="-260 -260 520 520" role="img" aria-label="Ilustração da pizza meio a meio"></svg></div>',
 palco:({h1,frase,acoes,nota})=>`<div class="rola" aria-hidden="true"><svg class="pz" id="z1" viewBox="-260 -260 520 520"></svg></div><div class="w cena">${h1}${frase}${acoes}${nota}</div>`,
 css:`:root{--fundo:#fff;--tinta:#1d2a22;--titulo:"Bowlby One",sans-serif;--texto:Figtree,sans-serif;--peso:400;--aperto:-.025em;--bt:#ffcb3d;--bt-t:#1d2a22;--palco:#0e5a35;--palco-t:#fff;--topo:#0e5a35;--topo-t:#fff;--fita:#0a4327;--sel:#d5301f;--sel-t:#fff;--op:#f0f3ef;--raio:99px;--rec:#0e5a35;--rec-t:#fff;--passos:#d5301f;--passos-t:#fff;--linha:#ffcb3d;--fim:#0a4327;--foco:#d5301f}
.palco,.rec,.passos{--foco:#ffcb3d}.rec{border-radius:26px}
.cena{position:relative;min-height:clamp(560px,calc(100svh - 106px),800px);display:flex;flex-direction:column;justify-content:center;padding-block:36px}
.frase{margin-top:26px}
.rola{position:absolute;z-index:-1;right:-15vw;top:50%;width:min(60vw,116vh);translate:0 -50%;animation:rola 1.25s var(--chega) .1s both}
@keyframes rola{0%{transform:translateX(-130vw) rotate(-540deg)}78%{transform:translateX(1.4%) rotate(5deg)}100%{transform:none}}
.pz{display:block;width:100%;overflow:visible}#z1{rotate:var(--g,0deg)}
.pz .tp{animation:poe .4s var(--mola) calc(var(--i)*14ms) both;transform-box:fill-box;transform-origin:center}@keyframes poe{from{scale:0}}
.mesa{background:repeating-conic-gradient(#fff 0 25%,#d5301f 0 50%) 0 0/72px 72px;border-radius:28px;padding:9%;overflow:clip}
@media(max-width:860px){.cena{min-height:calc(100svh - 96px);justify-content:flex-start;padding:22px 0 30px}.rola{right:-26vw;top:auto;bottom:148px;width:min(104vw,45vh);translate:none}.frase{margin-top:16px;font-size:20px;max-width:22ch}.palco .acoes{margin-top:auto;padding-top:44vh}.palco .nota{margin-top:12px}.acoes .bt.leve{display:none}}`,
 js:`let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
const T={Calabresa:(x,y,r)=>'<g transform="translate('+x+' '+y+')"><circle r="21" fill="#a8261b"/><circle r="16" fill="#cf4530"/><circle cx="-5" cy="-4" r="3" fill="#f0a08a"/><circle cx="6" cy="5" r="2.4" fill="#f0a08a"/></g>',
 Marguerita:(x,y,r)=>r>.5?'<g transform="translate('+x+' '+y+') rotate('+r*360+')"><path d="M-24 0Q0-20 24 0 0 20-24 0z" fill="#2c8a45"/><path d="M-20 0h38" stroke="#8fd08f" stroke-width="2.5"/></g>':'<g transform="translate('+x+' '+y+')"><circle r="18" fill="#e84a35"/><circle r="12" fill="#f47d5e"/></g>',
 Portuguesa:(x,y,r)=>r>.66?'<g transform="translate('+x+' '+y+')"><ellipse rx="21" ry="17" fill="#fff"/><circle r="9" fill="#ffb21c"/></g>':r>.33?'<circle cx="'+x+'" cy="'+y+'" r="9" fill="none" stroke="#2a2430" stroke-width="7"/>':'<g transform="translate('+x+' '+y+') rotate('+r*900+')"><rect x="-17" y="-12" width="34" height="24" rx="4" fill="#f08f8d"/></g>',
 Frango:(x,y,r)=>'<g transform="translate('+x+' '+y+') rotate('+r*360+')"><path d="M-19-5Q-4-15 17-7q8 9-3 14-20 7-31 1-6-7-2-13z" fill="#f3dfb4"/><path d="M-11 0q12-6 22-1" stroke="#d6b678" stroke-width="3" fill="none"/></g>',
 Queijos:(x,y,r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+(18+r*14)+'" ry="'+(14+r*9)+'" fill="'+(r>.5?'#fff3cf':'#ffe08a')+'" opacity=".95"/>'};
function pizza(el,a,b){sem=11;let h='<path d="',N=72;for(let i=0;i<N;i++){const t=i/N*6.2832,r=246+7*Math.sin(i*1.7)+4*Math.sin(i*.6);h+=(i?'L':'M')+(r*Math.cos(t)).toFixed(1)+' '+(r*Math.sin(t)).toFixed(1)}
 h+='z" fill="#d9943f" stroke="#c27c2b" stroke-width="5" stroke-linejoin="round"/>';for(let i=0;i<20;i++){const t=rnd()*6.28;h+='<ellipse cx="'+236*Math.cos(t)+'" cy="'+236*Math.sin(t)+'" rx="10" ry="5" transform="rotate('+(t*57.3+90)+' '+236*Math.cos(t)+' '+236*Math.sin(t)+')" fill="#a9661f" opacity=".55"/>'}
 h+='<circle r="217" fill="#d5402a"/><circle r="208" fill="#ffc94f"/>';for(let i=0;i<26;i++){const t=rnd()*6.28,r=195*Math.sqrt(rnd());h+='<circle cx="'+r*Math.cos(t)+'" cy="'+r*Math.sin(t)+'" r="'+(8+rnd()*18)+'" fill="'+(i%3?'#ffdc85':'#f2a93c')+'" opacity=".6"/>'}
 let i=0;for(const [R,n] of [[172,18],[118,12],[62,6]])for(let k=0;k<n;k++){const t=(k+.5)/n*6.2832+R,x=(R*Math.cos(t)).toFixed(1),y=(R*Math.sin(t)).toFixed(1);if(Math.abs(x)<20)continue;h+='<g class="tp" style="--i:'+(i++)+'">'+T[x<0?a:b](x,y,rnd())+'</g>'}
 h+='<g stroke="#b97322" stroke-width="3.5" opacity=".75">'+[0,45,90,135].map(d=>'<path d="M0-240V240" transform="rotate('+d+')"/>').join('')+'</g>';el.innerHTML=h}
pizza($('#z1'),'Calabresa','Marguerita');addEventListener('escolha',e=>pizza($('#z2'),e.detail.a[0],e.detail.b[0]));
if(!calmo)addEventListener('scroll',()=>$('#z1').style.setProperty('--g',scrollY*.12+'deg'),{passive:true});`};
