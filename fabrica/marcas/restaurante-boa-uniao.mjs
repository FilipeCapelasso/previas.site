// Protagonista: o espeto. Entra pela esquerda, encaixa sobre a brasa e gira; cada escolha entra no espeto.
export default {
 slug:'restaurante-boa-uniao',nome:'Restaurante Boa União',curto:'Boa União',menu:'Monte o espeto',cor:'#a3132b',
 fontes:'family=Alfa+Slab+One&family=Asap:wght@400;600;700',
 zap:'5568992088087',tel:'(68) 99208-8087',nota:'4,6',end:['Rua 26 de Junho, 232','Sobral','Rio Branco, AC'],
 frase:'Churrasco no Sobral. Escolha o que vai para a brasa.',cta:'Montar meu pedido',linhas:['BOA','UNIÃO'],larg:.66,
 h2:'O que vai no espeto?',p:'Toque nas carnes e veja o espeto encher. Depois é só mandar no WhatsApp.',
 grupos:[{id:'carnes',titulo:'Na brasa',varios:1,ja:[0,1,3],op:['Picanha','Linguiça','Frango','Queijo coalho','Costela']},{id:'lados',titulo:'Acompanhamentos',varios:1,ja:[0,1],op:['Arroz','Vinagrete','Farofa','Mandioca']},{id:'pes',titulo:'Para quantas pessoas',op:['1','2','3 a 4','5 ou mais']},{id:'como',titulo:'Como vai ser',op:['Comer no restaurante','Retirar','Entrega']}],
 recH:'Seu pedido',envia:'Enviar pelo WhatsApp',abre:'Olá! Quero fazer um pedido:',
 exemplo:'Itens de exemplo. O cardápio e os preços do Boa União entram no lugar.',
 passosH:'Do fogo para a mesa',passos:[['Escolha as carnes','O espeto na tela mostra o que você pediu.'],['Diga para quantos','O restaurante já sabe quanto preparar.'],['Venha ou receba','A forma de receber vai junto na mensagem.']],
 falta:['fotos dos pratos e do salão','cardápio com preços','horários e entrega'],
 arte:'<div class="gre"><svg class="es" id="e2" viewBox="0 0 900 420" role="img" aria-label="Ilustração do espeto com as carnes escolhidas"></svg></div>',
 palco:({h1,frase,acoes,nota})=>`<div class="w cena">${h1}<div class="pe">${frase}${acoes}${nota}</div></div><div class="brasa" aria-hidden="true"><svg class="es" id="e1" viewBox="0 0 1500 300"></svg><canvas id="fg"></canvas></div>`,
 css:`:root{--fundo:#fff;--tinta:#3a0a12;--titulo:"Alfa Slab One",serif;--texto:Asap,sans-serif;--peso:400;--aperto:-.02em;--bt:#ffb52e;--bt-t:#3a0a12;--palco:#a3132b;--palco-t:#fff;--topo:#a3132b;--topo-t:#fff;--fita:#3a0a12;--sel:#a3132b;--sel-t:#fff;--op:#fbe6e4;--raio:10px;--rec:#ffe2ad;--rec-t:#3a0a12;--passos:#ffb52e;--passos-t:#3a0a12;--linha:#a3132b;--fim:#3a0a12;--foco:#a3132b}
.palco,.fim{--foco:#fff}.rec .bt,.onde .bt{--bt:#a3132b;--bt-t:#fff}
.palco{min-height:clamp(580px,calc(100svh - 106px),820px);display:flex}
.cena{position:relative;display:grid;grid-template-columns:1fr auto;align-items:start;padding:26px 0 330px;gap:30px}
.palco h1{line-height:.8;grid-area:1/1}.palco h1 span{padding-top:.34em;margin-top:-.2em}.pe{grid-area:1/1;justify-self:end;max-width:300px;padding-top:26px}.pe .acoes{flex-direction:column;align-items:flex-start}
.brasa{position:absolute;left:0;right:0;bottom:0;height:300px;z-index:-1}
#fg{position:absolute;left:0;right:0;bottom:0;width:100%;height:300px;z-index:-1}
.es{display:block;overflow:visible}#e1{position:absolute;left:50%;translate:-50% 0;bottom:64px;width:max(100%,1200px);animation:entra 1.2s var(--chega) .15s both}
@keyframes entra{0%{transform:translateX(-110vw)}74%{transform:translateX(1.3%)}100%{transform:none}}
.es .pc{transform-box:fill-box;transform-origin:center;animation:vira 5.5s ease-in-out 1.6s infinite}@keyframes vira{0%,38%,100%{transform:scaleY(1)}44%{transform:scaleY(.82)}50%,88%{transform:scaleY(1)}94%{transform:scaleY(.82)}}
#e2 .no{animation:espeta .5s var(--chega) both}@keyframes espeta{from{transform:translateX(420px);opacity:0}}
.gre{background:#3a0a12;border-radius:20px;padding:9% 0 0;overflow:clip}.gre:after{content:"";display:block;height:92px;margin-top:-10px;background:radial-gradient(60px 46px at 12% 100%,#ffb52e,#e8431b 60%,#0000 62%),radial-gradient(80px 56px at 31% 104%,#ff8a1f,#c42a14 60%,#0000 62%),radial-gradient(70px 50px at 50% 100%,#ffb52e,#e8431b 60%,#0000 62%),radial-gradient(86px 58px at 70% 104%,#ff8a1f,#c42a14 60%,#0000 62%),radial-gradient(64px 48px at 89% 100%,#ffb52e,#e8431b 60%,#0000 62%)}
@media(max-width:860px){.palco{min-height:calc(100svh - 96px)}.cena{grid-template-columns:minmax(0,1fr);padding:18px 0 24px;align-content:start;gap:0}.pe{grid-area:2/1;justify-self:start;max-width:none;padding-top:14px}.frase{font-size:20px}.pe .acoes{flex-direction:row;margin-top:14px}.acoes .bt.leve{display:none}.brasa,#fg{height:250px}.palco{padding-bottom:250px}#e1{width:900px;bottom:70px}}`,
 js:`const CR={Picanha:(x,y)=>'<path d="M'+x+' '+(y+58)+'q-8-116 74-122 84 2 82 118 -40 26-80 24-50 0-76-20z" fill="#7a3018"/><path d="M'+(x+4)+' '+(y+16)+'q6-76 70-80 74 2 80 74-20-46-78-48-56 2-72 54z" fill="#f6dba6"/><path d="M'+(x+30)+' '+(y+22)+'l84-14M'+(x+26)+' '+(y+50)+'l98-14" stroke="#4d1a0c" stroke-width="8" stroke-linecap="round"/>',
 'Linguiça':(x,y)=>'<rect x="'+x+'" y="'+(y-34)+'" width="156" height="68" rx="34" fill="#b8402a"/><path d="M'+(x+26)+' '+(y-16)+'h70" stroke="#e58a6b" stroke-width="9" stroke-linecap="round"/><path d="M'+(x+46)+' '+(y+20)+'l16-34M'+(x+82)+' '+(y+22)+'l16-34M'+(x+116)+' '+(y+20)+'l14-30" stroke="#7a2113" stroke-width="7" stroke-linecap="round"/>',
 Frango:(x,y)=>[0,74].map(d=>'<rect x="'+(x+d)+'" y="'+(y-46)+'" width="70" height="92" rx="24" fill="#e2a04a"/><path d="M'+(x+d+16)+' '+(y-20)+'l38-10M'+(x+d+14)+' '+(y+8)+'l42-11" stroke="#9a5a1a" stroke-width="7" stroke-linecap="round"/>').join(''),
 'Queijo coalho':(x,y)=>[0,54,108].map(d=>'<rect x="'+(x+d)+'" y="'+(y-40)+'" width="48" height="80" rx="9" fill="#ffe9b0"/><path d="M'+(x+d+8)+' '+(y-16)+'h32M'+(x+d+8)+' '+(y+12)+'h32" stroke="#c98a35" stroke-width="7" stroke-linecap="round"/>').join(''),
 Costela:(x,y)=>'<rect x="'+x+'" y="'+(y-64)+'" width="158" height="124" rx="22" fill="#6b2614"/>'+[20,62,104].map(d=>'<rect x="'+(x+d)+'" y="'+(y-82)+'" width="22" height="160" rx="11" fill="#f3e3cc"/><rect x="'+(x+d-6)+'" y="'+(y-52)+'" width="34" height="100" rx="14" fill="#8a3a1f"/>').join('')};
const barra=(L,y)=>'<rect x="0" y="'+(y-6)+'" width="'+(L-40)+'" height="12" fill="#c9ced6"/><path d="M'+(L-42)+' '+(y-6)+'l42 6-42 6z" fill="#c9ced6"/><rect x="-60" y="'+(y-17)+'" width="150" height="34" rx="14" fill="#c98a45"/>';
$('#e1').innerHTML=barra(1470,150)+['Linguiça','Picanha','Queijo coalho','Costela','Frango','Picanha','Linguiça'].map((c,i)=>'<g class="pc" style="animation-delay:'+(1.6+i*.06)+'s">'+CR[c](150+i*176,150)+'</g>').join('');
let an=[];addEventListener('escolha',e=>{const v=e.detail.carnes;$('#e2').innerHTML=barra(880,190)+v.map((c,i)=>'<g'+(an.includes(c)?'':' class="no"')+'>'+CR[c](104+i*154*(v.length>4?.96:1),190)+'</g>').join('');an=v});
{const c=$('#fg'),x=c.getContext('2d');let W,H,f=[],vis=true;const tam=()=>{W=c.width=c.clientWidth;H=c.height=c.clientHeight;f=Array.from({length:Math.min(60,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,v:.5+Math.random()*1.3,r:1+Math.random()*2.6}))};
 const q=t=>{x.clearRect(0,0,W,H);for(let i=0,n=Math.ceil(W/74)+1;i<n;i++){const px=i*74,k=.75+.25*Math.sin(t*.002+i*2.1),r=54+(i*37%23),g=x.createRadialGradient(px,H+6,6,px,H+6,r);g.addColorStop(0,'rgba(255,208,90,'+k+')');g.addColorStop(.5,'rgba(240,92,28,'+k+')');g.addColorStop(.86,'#5a1012');g.addColorStop(1,'#3a0a12');x.fillStyle=g;x.beginPath();x.arc(px,H+6,r,0,7);x.fill()}
  x.fillStyle='#ffd27a';for(const p of f){p.y-=p.v;p.x+=Math.sin(t*.002+p.r*9)*.5;if(p.y<0){p.y=H-30;p.x=Math.random()*W}x.globalAlpha=Math.max(0,p.y/H);x.fillRect(p.x,p.y,p.r,p.r)}x.globalAlpha=1;if(vis&&!calmo)requestAnimationFrame(q)};
 tam();addEventListener('resize',()=>{tam();calmo&&q(0)});new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(q)}vis=v}).observe(c);requestAnimationFrame(q)}`};
