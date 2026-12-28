// Protagonista: a barba. Cresce fio a fio na frente do nome; o estilo escolhido muda o corte.
export default {
 slug:'barbados-barbearia',nome:'Barbados Barbearia',curto:'Barbados',menu:'Agendar',cor:'#0a6a68',
 fontes:'family=Bagel+Fat+One&family=Barlow+Semi+Condensed:wght@500;600;700',
 zap:'5568992521141',tel:'(68) 99252-1141',nota:'4,9',end:['Rua Santa Inês, 461','Aviário','Rio Branco, AC'],
 frase:'Barba e cabelo no Aviário, com hora marcada.',cta:'Escolher meu estilo',linhas:['BARBADOS'],
 h2:'Qual barba é a sua?',p:'Teste o estilo no desenho, escolha o serviço e peça o horário.',
 grupos:[{id:'est',titulo:'Estilo da barba',op:['Cheia','Curta','Cavanhaque','Bigode','Sem barba']},{id:'serv',titulo:'Serviço',varios:1,ja:[0],op:['Barba','Corte','Sobrancelha','Hidratação']},{id:'dia',titulo:'Dia',dias:1,fecha:'0'},{id:'per',titulo:'Período',op:['Manhã','Tarde','Noite']}],
 recH:'Seu horário',envia:'Pedir horário no WhatsApp',abre:'Olá! Quero marcar um horário:',
 exemplo:'Serviços e períodos de exemplo. A lista, os preços e a agenda da Barbados entram no lugar.',
 passosH:'Da tela para a cadeira',passos:[['Teste o estilo','O cliente chega sabendo o que quer.'],['Peça o horário','Serviço, dia e período vão na mesma mensagem.'],['Apareça','A barbearia confirma a hora no WhatsApp.']],
 falta:['fotos dos cortes e do espaço','serviços, preços e barbeiros','horários de atendimento'],
 arte:'<div class="esp"><canvas class="ros" id="r2" role="img" aria-label="Ilustração de um rosto com o estilo de barba escolhido"></canvas></div>',
 palco:({h1,frase,acoes,nota})=>`<div class="w cena">${h1}<canvas class="ros" id="r1" aria-hidden="true"></canvas><div class="es1">${frase}${acoes}</div>${nota}</div>`,
 css:`:root{--fundo:#fff;--tinta:#062f2e;--titulo:"Bagel Fat One",sans-serif;--texto:"Barlow Semi Condensed",sans-serif;--peso:400;--aperto:-.01em;--bt:#ffd9c7;--bt-t:#062f2e;--palco:#0a6a68;--palco-t:#fff;--topo:#0a6a68;--topo-t:#fff;--fita:#062f2e;--sel:#0a6a68;--sel-t:#fff;--op:#dff0ee;--raio:99px;--rec:#ffd9c7;--passos:#d9551f;--passos-t:#fff;--linha:#ffd9c7;--fim:#062f2e;--foco:#0a6a68}
body{font-size:18.5px;font-weight:500}.palco,.passos,.fim{--foco:#fff}.passos{--passos:#b8430f}.rec{border-radius:26px}.rec .bt,.onde .bt{--bt:#0a6a68;--bt-t:#fff}
.cena{position:relative;height:clamp(580px,calc(100svh - 106px),840px);display:grid;grid-template-columns:1fr 1fr;align-items:end;padding-bottom:44px}
.palco h1{position:absolute;left:0;top:8px;z-index:-1;color:#ffd9c7}
#r1{position:absolute;left:50%;bottom:0;translate:-50% 0;height:77%;aspect-ratio:1/1.12;z-index:-1}
.es1{max-width:300px}.nota{justify-self:end;font-weight:700;max-width:14ch;text-align:right}.es1 .acoes{flex-direction:column;align-items:flex-start}
.esp{background:#0a6a68;border-radius:28px;overflow:clip;padding-top:26px}#r2{display:block;height:min(62vh,540px);aspect-ratio:1/1.12;margin:auto;max-width:100%}
@media(max-width:860px){.cena{height:auto;min-height:calc(100svh - 96px);grid-template-columns:minmax(0,1fr);align-content:end;padding-bottom:24px}#r1{position:relative;left:auto;translate:none;height:auto;width:min(94%,50vh);margin:14vw auto 0}.es1{max-width:none;background:#0a6a68;padding-top:14px}.es1 .acoes{flex-direction:row;margin-top:14px}.frase{font-size:20px}.nota{justify-self:start;max-width:none;text-align:left}.acoes .bt.leve{display:none}#r2{height:370px}}`,
 js:`function rosto(cv,ini){const c=cv.getContext('2d');let k,fi=[],est=ini,t0=0,de={},raf;const r=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(17);
 /* cada fio tem raiz no rosto e comprimento por estilo */
 for(let i=0;i<2100;i++){const a=r()*Math.PI,q=.6+.4*Math.sqrt(r()),x=250+Math.cos(a)*142*q,y=300+Math.sin(a)*138*q;const boca=Math.hypot((x-250)/62,(y-332)/24)<1;if(boca||y<304+Math.abs(x-250)*-.02)continue;const cx=Math.abs(x-250);
  fi.push({x,y,d:(x-250)/142,w:1.6+r()*2.6,c:r(),v:r(),L:{Cheia:54+92*(1-cx/170)+r()*32,Curta:13+r()*6,Cavanhaque:cx<56&&y>344?42+r()*26:0,Bigode:0,'Sem barba':0}})}
 for(let i=0;i<420;i++){const s=i%2?1:-1,u=r(),x=250+s*(6+u*60),y=300+u*13-r()*13;fi.push({x,y,b:s,d:s*(1+u),w:2+r()*2.4,c:r(),v:r(),L:{Cheia:30+r()*14,Curta:12+r()*5,Cavanhaque:24+r()*9,Bigode:40+r()*20,'Sem barba':0}})}
 fi.sort((a,b)=>(a.b?1:0)-(b.b?1:0)||a.y-b.y);const el=(x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
 function des(t){const p=Math.min(1,(t-t0)/1200);c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,500,560);
  c.fillStyle='#062f2e';c.beginPath();c.moveTo(20,560);c.quadraticCurveTo(50,462,180,452);c.lineTo(320,452);c.quadraticCurveTo(450,462,480,560);c.fill();c.fillStyle='#c77d55';c.fillRect(182,390,136,84);c.beginPath();c.ellipse(250,472,68,28,0,0,7);c.fill();
  el(98,262,24,40,'#d98e63');el(402,262,24,40,'#d98e63');c.fillStyle='#eba47a';c.beginPath();c.moveTo(100,190);c.bezierCurveTo(100,60,400,60,400,190);c.bezierCurveTo(404,330,370,442,250,446);c.bezierCurveTo(130,442,96,330,100,190);c.fill();
  c.fillStyle='#8a3410';c.beginPath();c.moveTo(92,232);c.bezierCurveTo(70,90,150,30,262,34);c.bezierCurveTo(380,28,430,110,408,232);c.bezierCurveTo(396,206,392,176,372,160);c.bezierCurveTo(300,176,200,160,150,128);c.bezierCurveTo(128,160,108,190,92,232);c.fill();c.strokeStyle='#b5521f';c.lineWidth=7;c.lineCap='round';for(let i=0;i<5;i++){c.beginPath();c.moveTo(166+i*42,60+Math.abs(i-2)*7);c.quadraticCurveTo(210+i*40,84,232+i*34,132);c.stroke()}
  c.lineWidth=17;c.strokeStyle='#8a3410';c.beginPath();c.moveTo(150,212);c.quadraticCurveTo(180,194,214,210);c.moveTo(286,210);c.quadraticCurveTo(320,194,350,212);c.stroke();
  el(184,240,11,12,'#1c1210');el(316,240,11,12,'#1c1210');el(188,236,3.5,3.5,'#fff');el(320,236,3.5,3.5,'#fff');c.strokeStyle='#c77d55';c.lineWidth=11;c.beginPath();c.moveTo(252,236);c.quadraticCurveTo(286,288,240,284);c.stroke();
  c.fillStyle='#7a2416';c.beginPath();c.moveTo(212,328);c.quadraticCurveTo(250,340,288,328);c.quadraticCurveTo(250,364,212,328);c.fill();
  for(const f of fi){const e=Math.max(0,Math.min(1,(p*1.45-f.v*.45))),z=1-Math.pow(1-e,3),a=de[est===undefined?'':'x']||0,l=(f.a||0)+(f.L[est]-(f.a||0))*z;f.n=l;if(l<1)continue;c.strokeStyle=f.c>.72?'#d9701f':f.c>.34?'#a84a16':'#74290c';c.lineWidth=f.w;c.beginPath();c.moveTo(f.x,f.y);if(f.b)c.quadraticCurveTo(f.x+f.b*l*.55,f.y+l*.42,f.x+f.b*l*.9,f.y+l*.2+6);else c.quadraticCurveTo(f.x+f.d*l*.34,f.y+l*.5,f.x+f.d*l*.1,f.y+l);c.stroke()}
  if(p<1&&!calmo)raf=requestAnimationFrame(des)}
 const tam=()=>{const d=Math.min(devicePixelRatio||1,2);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;k=cv.width/500};tam();addEventListener('resize',()=>{tam();cancelAnimationFrame(raf);des(t0+5000)});
 const vai=(e,at=0)=>{for(const f of fi)f.a=f.n||0;est=e;t0=performance.now()+at;cancelAnimationFrame(raf);calmo?des(t0+5000):raf=requestAnimationFrame(des)};vai(ini,250);return vai}
rosto($('#r1'),'Cheia');const rt=rosto($('#r2'),'Cheia');let ue='Cheia';addEventListener('escolha',e=>{const v=e.detail.est[0];if(v!==ue)rt(v);ue=v});`};
