// Protagonista: os fios. Caem do alto da página, o mouse ou o dedo penteia; cor e forma mudam com a escolha.
export default {
 slug:'kairos-salao',nome:'Kairós Salão de Beleza',curto:'Kairós',menu:'Agendar',cor:'#3a1034',
 fontes:'family=Marcellus&family=Mulish:wght@400;600;700;800',
 zap:'5568999407827',tel:'(68) 99940-7827',nota:'5,0',end:['Av. Sete de Setembro, 420','Nova Esperança','Rio Branco, AC'],
 frase:'Em grego, kairós é o momento certo. Reserve o seu.',cta:'Reservar meu momento',linhas:['KAIRÓS'],
 h2:'Como você quer sair daqui?',p:'Mude a cor e a forma dos fios para mostrar a ideia ao salão. Depois escolha o dia.',
 grupos:[{id:'cor',titulo:'Cor',ini:1,op:['Preto','Castanho','Ruivo','Loiro']},{id:'forma',titulo:'Forma',ini:1,op:['Liso','Ondulado','Cacheado']},{id:'serv',titulo:'Serviço',varios:1,ja:[0],op:['Corte','Coloração','Hidratação','Penteado','Unhas']},{id:'dia',titulo:'Dia',dias:1,fecha:'0,1'}],
 recH:'Sua reserva',envia:'Reservar pelo WhatsApp',abre:'Olá! Quero reservar um horário:',
 exemplo:'Serviços de exemplo. A lista e os preços do Kairós entram no lugar.',
 passosH:'Da ideia ao espelho',passos:[['Mostre a ideia','Cor, forma e serviço escolhidos na tela.'],['Combine o horário','O salão responde no WhatsApp com a hora certa.'],['Viva o momento','Chegue, sente e deixe com a equipe.']],
 falta:['fotos dos trabalhos do salão','serviços e preços','equipe e horários'],
 arte:'<canvas class="fios" id="f2" role="img" aria-label="Ilustração dos fios na cor e forma escolhidas"></canvas>',
 palco:({h1,frase,acoes,nota})=>`<canvas class="fios" id="f1" aria-hidden="true"></canvas><div class="w cena">${h1}<div class="pe">${frase}${acoes}${nota}</div></div>`,
 css:`:root{--fundo:#fff;--tinta:#3a1034;--titulo:Marcellus,serif;--texto:Mulish,sans-serif;--peso:400;--aperto:-.015em;--bt:#3a1034;--bt-t:#fff;--palco:#f4bccb;--topo:#f4bccb;--fita:#3a1034;--sel:#3a1034;--sel-t:#fff;--op:#fbe6ec;--raio:99px;--rec:#3a1034;--rec-t:#fff;--passos:#d9653b;--passos-t:#260a22;--linha:#260a22;--fim:#3a1034;--foco:#3a1034}
.rec{border-radius:28px;--foco:#fff}.rec .bt{--bt:#f4bccb;--bt-t:#3a1034}
.cena{position:relative;min-height:clamp(560px,calc(100svh - 106px),800px);display:flex;flex-direction:column;justify-content:flex-end;padding:0 0 44px;pointer-events:none}.cena a{pointer-events:auto}
.palco>.fios{position:absolute;z-index:-1;inset:0;width:100%;height:100%;touch-action:pan-y}
.palco h1{color:#fff;line-height:.9;mix-blend-mode:normal}
.pe{display:grid;grid-template-columns:auto 1fr auto;gap:20px 44px;align-items:center;background:#f4bccb;border-radius:28px;padding:22px 28px;margin-top:10px}.pe .acoes,.pe .nota{margin:0}.frase{max-width:26ch}
#f2{display:block;width:100%;height:min(74vh,620px);border-radius:28px;background:#f4bccb}
@media(min-width:861px){.pe .acoes{flex-wrap:nowrap}.pe .nota{justify-self:end;text-align:right;max-width:15ch}}
@media(max-width:860px){.cena{min-height:calc(100svh - 96px);padding-bottom:22px}.pe{grid-template-columns:1fr;gap:14px;padding:20px}.frase{font-size:20px}.acoes .bt.leve{display:none}#f2{height:300px}}`,
 js:`const COR={Preto:[[20,16,26],[62,52,74]],Castanho:[[62,28,20],[150,84,52]],Ruivo:[[132,34,14],[226,104,44]],Loiro:[[168,112,44],[250,214,138]]},FOR={Liso:[4,.004],Ondulado:[24,.011],Cacheado:[30,.03]};
function fios(cv,o){const c=cv.getContext('2d');let W,H,mx=-999,my=-999,f=[],vis=true,ti=performance.now();const est={a:[...COR[o.cor][0]],b:[...COR[o.cor][1]],amp:FOR[o.forma][0],fr:FOR[o.forma][1]};let alvo=est;
 function tam(){const d=Math.min(devicePixelRatio||1,1.75);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);const N=Math.round(Math.min(420,W*o.larg/2.7));f=Array.from({length:N},(_,i)=>{const u=(i*0.61803)%1;return{u,l:.74+.3*((i*.37)%1),p:i*1.7,t:(i*.753)%1,w:2.2+4.4*((i*.29)%1),d:new Float32Array(26)}}).sort((a,b)=>a.t-b.t)}
 function q(t){const ent=calmo?1:Math.min(1,(t-ti)/1500),e=1-Math.pow(1-ent,3);for(let i=0;i<3;i++){est.a[i]+=(alvo.a[i]-est.a[i])*.09;est.b[i]+=(alvo.b[i]-est.b[i])*.09}est.amp+=(alvo.amp-est.amp)*.07;est.fr+=(alvo.fr-est.fr)*.07;
  c.clearRect(0,0,W,H);c.lineCap='round';const x0=W*o.x,lw=W*o.larg;for(const s of f){const L=H*s.l*o.alt*e,n=25,mech=Math.floor(s.u*9),ph=mech*.8+s.p*.05;c.beginPath();
   for(let j=0;j<=n;j++){const k=j/n,y=-10+L*k,on=est.amp*Math.min(1,k*2.4)*Math.sin(y*est.fr+ph+t*.0006)+7*Math.sin(t*.0009+s.u*5)*k;let x=x0+s.u*lw+(s.u-.5)*o.abre*W*k*k+on;const dx=x+s.d[j]-mx,dy=y-my,r=Math.hypot(dx,dy);if(r<110)s.d[j]+=(dx<0?-1:1)*(110-r)*.075;s.d[j]*=.94;x+=s.d[j];j?c.lineTo(x,y):c.moveTo(x,y)}
   const m=s.t,R=i=>est.a[i]+(est.b[i]-est.a[i])*m|0;c.strokeStyle='rgb('+R(0)+','+R(1)+','+R(2)+')';c.lineWidth=s.w;c.stroke()}
  if(vis&&!calmo)requestAnimationFrame(q)}
 tam();addEventListener('resize',()=>{tam();calmo&&q(0)});cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});cv.parentElement.addEventListener('pointerleave',()=>mx=-999);
 new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(q)}vis=v}).observe(cv);requestAnimationFrame(q);
 return(cor,forma)=>{alvo={a:COR[cor][0],b:COR[cor][1],amp:FOR[forma][0],fr:FOR[forma][1]};if(calmo){Object.assign(est,{a:[...alvo.a],b:[...alvo.b],amp:alvo.amp,fr:alvo.fr});q(0)}}}
const cel=innerWidth<860;fios($('#f1'),{cor:'Castanho',forma:'Ondulado',x:-.03,larg:1.06,alt:cel?.84:.93,abre:.03});const muda=fios($('#f2'),{cor:'Castanho',forma:'Ondulado',x:.14,larg:.72,alt:.92,abre:.12});addEventListener('escolha',e=>muda(e.detail.cor[0],e.detail.forma[0]));`};
