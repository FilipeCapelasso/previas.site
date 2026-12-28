// Protagonista: a gota de sérum. Cai, toca a superfície e a luz se abre a partir dela.
export default {
 slug:'clinica-isabela-ribeiro',nome:'Clínica Isabela Ribeiro',curto:'Isabela Ribeiro',menu:'Agendar',cor:'#0f4a4f',
 fontes:'family=Afacad:wght@400;500;600;700',
 zap:'5568992812035',tel:'(68) 99281-2035',nota:'5,0',end:['Rua Formosa, 911','Nova Estação','Rio Branco, AC'],
 frase:'Estética com avaliação individual, na Nova Estação.',cta:'Agendar avaliação',linhas:['Isabela','Ribeiro'],larg:.62,max:250,cel:.8,
 h2:'Comece por uma avaliação',p:'Diga o que você procura e quando pode vir. A clínica responde com os horários livres.',
 grupos:[{id:'quer',titulo:'O que você procura',op:['Limpeza de pele','Cuidados faciais','Cuidados corporais','Ainda não sei']},{id:'vez',titulo:'É a sua primeira vez?',rot:'Primeira vez',op:['Sim','Já sou cliente']},{id:'dia',titulo:'Melhor dia',dias:1,fecha:'0,6'},{id:'per',titulo:'Período',op:['Manhã','Tarde']}],
 recH:'Seu pedido de avaliação',envia:'Enviar pelo WhatsApp',abre:'Olá! Quero agendar uma avaliação:',
 exemplo:'Procedimentos de exemplo. A lista oficial da clínica entra no lugar. Não envie dados de saúde por aqui.',
 passosH:'Seu primeiro atendimento',passos:[['Você pede o horário','Em quatro toques, sem precisar ligar.'],['A clínica confirma','A resposta chega no WhatsApp com data e hora.'],['Avaliação','A profissional entende o seu caso antes de indicar qualquer cuidado.']],
 falta:['fotos do espaço e da profissional','procedimentos oferecidos','registro profissional e horários'],
 palco:({h1,frase,acoes,nota})=>`<div class="luz" aria-hidden="true"></div><div class="onda" aria-hidden="true"><i></i><i></i><i></i></div><div class="gota" aria-hidden="true"></div><div class="gel" aria-hidden="true"><b></b></div><div class="w cena">${h1}<div>${frase}${acoes}${nota}</div></div>`,
 css:`:root{--fundo:#fff;--tinta:#0f3f45;--titulo:Afacad,sans-serif;--texto:Afacad,sans-serif;--peso:500;--aperto:-.045em;--bt:#0f4a4f;--bt-t:#fff;--palco:#0f4a4f;--palco-t:#0f3f45;--topo:#fff;--fita:#0f4a4f;--sel:#0f4a4f;--sel-t:#fff;--op:#e4eff0;--raio:20px;--rec:#ffd3bf;--passos:#dcebec;--linha:#f08a62;--fim:#0f4a4f;--foco:#0f4a4f}
body{font-size:19.5px}.bt{font-weight:600;font-size:19px}
.cena{position:relative;min-height:clamp(560px,calc(100svh - 106px),800px);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(24px,5vh,56px) 0 48px}
.palco h1{line-height:.78}.palco h1 i{animation-delay:calc(var(--n)*28ms + .95s)}.cena>div{animation:surge .5s 1.1s both}@keyframes surge{from{opacity:0}}
.luz{position:absolute;z-index:-2;inset:0;background:linear-gradient(115deg,#fff 12%,#ffe3d6 52%,#ffbf9f 100%);animation:abre 1.15s cubic-bezier(.3,.1,.2,1) .72s both}
@keyframes abre{from{clip-path:circle(0 at var(--px) var(--py))}to{clip-path:circle(150vmax at var(--px) var(--py))}}
.palco{--px:72%;--py:56%;--t:min(44vw,66vh,560px)}
.gota{position:absolute;z-index:-1;left:var(--px);top:var(--py);width:34px;height:34px;margin:-17px;border-radius:0 50% 50% 50%;rotate:45deg;background:linear-gradient(135deg,#fff,#ffc7ab);opacity:0;animation:pinga .74s cubic-bezier(.55,0,.9,.5) both}
@keyframes pinga{from{translate:0 -70vh;opacity:1}98%{opacity:1}to{translate:0 0;opacity:0}}
.onda i{position:absolute;z-index:-1;left:var(--px);top:var(--py);width:var(--t);aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:2px solid #f08a62;opacity:0;animation:onda 1.7s ease-out calc(.72s + var(--k)*.17s) both}.onda i:nth-child(1){--k:0}.onda i:nth-child(2){--k:1}.onda i:nth-child(3){--k:2}
@keyframes onda{0%{scale:0;opacity:.9}100%{scale:1.65;opacity:0}}
.gel{position:absolute;z-index:-1;left:var(--px);top:var(--py);width:var(--t);aspect-ratio:1;translate:calc(-50% + var(--mx,0px)) calc(-50% + var(--my,0px));animation:forma 1.2s var(--mola) .8s both;transition:translate .9s var(--chega)}
@keyframes forma{from{scale:0}}
.gel b{position:absolute;inset:0;border-radius:52% 48% 46% 54%/50% 54% 46% 50%;background:radial-gradient(28% 18% at 32% 24%,#fff 0 40%,#fff0),radial-gradient(12% 7% at 66% 82%,#ffffffd9,#fff0),radial-gradient(60% 60% at 62% 72%,#ffe9dd,#ffb493 58%,#f0946c 100%);box-shadow:inset -22px -30px 70px #d9683f70,inset 18px 22px 50px #ffffffb0,0 60px 70px -34px #c4572e66;animation:pulsa 11s ease-in-out infinite}
@keyframes pulsa{0%,100%{border-radius:52% 48% 46% 54%/50% 54% 46% 50%}33%{border-radius:46% 54% 53% 47%/55% 47% 53% 45%}66%{border-radius:55% 45% 48% 52%/46% 52% 48% 54%}}
@media(max-width:860px){.palco{--px:64%;--py:50%;--t:min(84vw,44vh)}.cena{min-height:calc(100svh - 96px);padding:16px 0 24px}.frase{font-size:22px}.acoes .bt.leve{display:none}}`,
 js:`if(!calmo&&matchMedia('(hover:hover)').matches){const g=$('.gel'),p=$('.palco');p.addEventListener('pointermove',e=>{g.style.setProperty('--mx',(e.clientX/innerWidth-.6)*46+'px');g.style.setProperty('--my',(e.clientY/innerHeight-.5)*38+'px')})}`};
