// Protagonista: a navalha. O nome começa coberto de espuma e três passadas o revelam; depois o visitante pode raspar o resto.
export default {
 slug:'barao-barbearia',nome:'Barão Barbearia',curto:'Barão Barbearia',menu:'Agendar',cor:'#5a0f1e',
 fontes:'family=Ultra&family=Sofia+Sans+Semi+Condensed:wght@400;600;700;800',
 zap:'5568992341082',tel:'(68) 99234-1082',nota:'4,9',end:['Av. Nações Unidas, 3119','Estação Experimental','Rio Branco, AC'],
 frase:'Corte e barba com hora marcada, na Avenida Nações Unidas.',cta:'Escolher horário',linhas:['BARÃO'],
 h2:'Marque a sua cadeira',p:'Escolha o serviço, o dia e o período. A barbearia confirma o horário exato na conversa.',
 grupos:[{id:'serv',titulo:'Serviço',varios:1,ja:[0],op:['Corte','Barba','Sobrancelha','Acabamento']},{id:'dia',titulo:'Dia',dias:1,fecha:'0'},{id:'per',titulo:'Período',op:['Tarde','Noite']}],
 recH:'Seu horário',envia:'Pedir horário no WhatsApp',abre:'Olá! Quero marcar um horário:',
 exemplo:'Serviços e períodos de exemplo. A lista, os preços e a agenda da Barão entram no lugar.',
 passosH:'Sem fila, sem ligação',passos:[['Escolha','Serviço, dia e período em três toques.'],['Confirme','O pedido chega escrito no WhatsApp da barbearia.'],['Sente na cadeira','Na hora combinada, é só chegar.']],
 falta:['fotos dos cortes e do espaço','serviços, preços e barbeiros','horários de atendimento'],
 palco:({h1,frase,acoes,nota})=>`<div class="poste" aria-hidden="true"><b></b></div><div class="w cena"><div class="rosto">${h1}<canvas id="espuma" aria-hidden="true"></canvas><svg id="nav" viewBox="0 0 420 260" aria-hidden="true"><path d="M270 208Q352 132 338 34 336 8 314 10 294 14 300 40 308 122 262 184z" fill="#2a0810"/><path d="M318 26q10 96-38 168" stroke="#7a1a2c" stroke-width="7" fill="none"/><path d="M258 184h34q18 6 12 26h-46z" fill="#9fb1c1"/><path d="M14 172H262v54H34q-20 0-20-22z" fill="#f4f8fb"/><path d="M14 172H262v15H14z" fill="#8fa3b5"/><path d="M22 214H258" stroke="#c7d4de" stroke-width="4"/><circle cx="288" cy="197" r="8" fill="#c9a24b"/><circle cx="316" cy="32" r="6" fill="#c9a24b"/></svg></div><div class="pe">${frase}${acoes}${nota}</div></div>`,
 css:`:root{--fundo:#fff;--tinta:#3b0a14;--titulo:Ultra,serif;--texto:"Sofia Sans Semi Condensed",sans-serif;--peso:400;--aperto:-.015em;--bt:#5a0f1e;--bt-t:#fff;--palco:#b7d3e8;--topo:#b7d3e8;--fita:#3b0a14;--sel:#5a0f1e;--sel-t:#fff;--op:#e4eef6;--raio:4px;--rec:#b7d3e8;--passos:#5a0f1e;--passos-t:#fff;--linha:#b7d3e8;--onde:#fff;--fim:#3b0a14;--foco:#5a0f1e}
body{font-size:19px}.passos{--foco:#fff}
.cena{position:relative;min-height:clamp(520px,calc(100svh - 106px),700px);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(30px,6vh,70px) 0 44px}
.palco h1{color:#5a0f1e}.rosto{position:relative;margin-right:clamp(70px,9vw,130px)}
#espuma{position:absolute;inset:-9% -4%;width:108%;height:118%;touch-action:pan-y;cursor:grab}
#nav{position:absolute;left:0;top:0;width:clamp(110px,17vw,250px);filter:drop-shadow(0 12px 10px #3b0a1440);will-change:transform;pointer-events:none}
.pe{display:grid;grid-template-columns:auto 1fr auto;gap:22px 48px;align-items:end}.pe .acoes{margin:0}.pe .nota{margin:0;text-align:right;font-weight:700}@media(min-width:861px){.pe{margin-right:clamp(80px,10vw,150px)}}
.poste{position:absolute;right:max(20px,calc(50vw - 620px));top:34px;bottom:44px;width:clamp(44px,5vw,70px);border-radius:40px;overflow:hidden;background:#fff;box-shadow:0 0 0 7px #5a0f1e}
.poste b{position:absolute;inset:-160px 0;background:repeating-linear-gradient(-35deg,#c21f30 0 26px,#fff 26px 52px,#1f4f9a 52px 78px,#fff 78px 104px);animation:gira 7s linear infinite}
@keyframes gira{to{transform:translateY(126.96px)}}
@media(min-width:861px){.pe .acoes{flex-wrap:nowrap}.pe .nota{justify-self:end;text-align:right;max-width:15ch}}
@media(max-width:860px){.cena{min-height:calc(100svh - 96px);padding:34px 0 26px}.rosto{margin-right:0}.poste{top:auto;left:20px;right:20px;bottom:auto;top:calc(50% + 20px);width:auto;height:54px}.poste b{inset:0 -160px;background:repeating-linear-gradient(55deg,#c21f30 0 22px,#fff 22px 44px,#1f4f9a 44px 66px,#fff 66px 88px);animation-name:girah}@keyframes girah{to{transform:translateX(107.43px)}}.pe{grid-template-columns:1fr;gap:14px}.pe .nota{text-align:left}.acoes .bt.leve{display:none}.frase{font-size:22px}}`,
 js:`const ca=$('#espuma'),cx=ca.getContext('2d'),nv=$('#nav');let W,H,dp,feito=calmo;
function espuma(){dp=Math.min(devicePixelRatio||1,2);W=ca.clientWidth;H=ca.clientHeight;ca.width=W*dp;ca.height=H*dp;cx.setTransform(dp,0,0,dp,0,0);cx.clearRect(0,0,W,H);if(feito)return;let s=3;const r=()=>(s=(s*16807)%2147483647)/2147483647,n=Math.min(520,W*H/420);
 for(let i=0;i<n;i++){const x=W*.02+r()*W*.96,y=H*.1+r()*H*.8,q=H*(.05+r()*.09),g=cx.createRadialGradient(x-q*.3,y-q*.4,q*.1,x,y,q);g.addColorStop(0,'#fff');g.addColorStop(.75,'#fbfdff');g.addColorStop(1,'#dbe7f0');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,q,0,7);cx.fill()}}
function raspa(x,y,l){cx.globalCompositeOperation='destination-out';cx.fillRect(x-l/2,y-H*.03,l,H*.06);cx.globalCompositeOperation='source-over'}
function lamina(x,y,a){const o=ca.offsetLeft,p=ca.offsetTop,w=nv.clientWidth;nv.style.transformOrigin='33% 87%';nv.style.transform='translate('+(x+o-w*.33)+'px,'+(y+p-w*.538)+'px) rotate('+a+'deg)'}
const fim=()=>lamina(W*(W<600?.6:.74),H*(W<600?1.32:1.24),-9);
/* passadas verticais, uma ao lado da outra, de cima para baixo */
function barbeia(){espuma();if(calmo){fim();return}const N=W<600?5:7,l=W/N+3,T=330,t0=performance.now()+450;let ult=-1;(function q(t){const e=Math.max(0,t-t0),i=Math.min(N-1,Math.floor(e/T)),k=Math.min(1,(e-i*T)/(T*.74)),z=k*k*(3-2*k),x=(i+.5)*W/N;
 if(ult!==i){for(let j=ult<0?0:ult;j<i;j++){cx.globalCompositeOperation='destination-out';cx.fillRect((j+.5)*W/N-l/2,0,l,H);cx.globalCompositeOperation='source-over'}ult=i}
 for(let y=0;y<=z*H;y+=H*.04)raspa(x,y,l);lamina(x,z*H,0);if(e<N*T)requestAnimationFrame(q);else{feito=true;cx.clearRect(0,0,W,H);nv.style.transition='transform .6s cubic-bezier(.16,.9,.22,1)';fim()}})(performance.now())}
let ini=0;addEventListener('fontes',()=>{if(!ini++)requestAnimationFrame(barbeia)});addEventListener('resize',()=>{if(feito){espuma();fim()}});`};
