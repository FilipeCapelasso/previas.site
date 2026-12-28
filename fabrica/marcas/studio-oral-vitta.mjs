// Protagonista: a escova. Entra pela direita, para, e o tubo deita a pasta listrada sobre as cerdas.
export default {
 slug:'studio-oral-vitta',nome:'Studio Oral Vitta',curto:'Oral Vitta',menu:'Agendar',cor:'#ff6a5c',corT:'#2a0f3d',
 fontes:'family=Baloo+2:wght@700;800&family=Karla:wght@400;500;600;700',
 zap:'5568981081266',tel:'(68) 98108-1266',end:['Rua Primeiro de Maio, 7','Conjunto Boa Vista, Floresta','Rio Branco, AC'],
 frase:'Odontologia na Floresta, com horário marcado pelo WhatsApp.',cta:'Marcar minha consulta',linhas:['Oral Vitta'],
 h2:'Para quem é a consulta?',p:'Escolha a pessoa, o motivo e o melhor dia. O consultório confirma o horário na conversa.',
 grupos:[{id:'quem',titulo:'Quem vem',op:['Adulto','Criança','Pessoa idosa']},{id:'mot',titulo:'Motivo',op:['Avaliação','Limpeza','Retorno','Outro assunto']},{id:'dia',titulo:'Melhor dia',dias:1,fecha:'0,6'},{id:'per',titulo:'Período',op:['Manhã','Tarde']}],
 recH:'Seu pedido de consulta',envia:'Marcar pelo WhatsApp',abre:'Olá! Quero marcar uma consulta:',
 exemplo:'Motivos de exemplo. Os atendimentos do consultório entram no lugar. Não envie dados de saúde por aqui.',
 passosH:'Simples como escovar os dentes',passos:[['Diga quem vem','A recepção já prepara o atendimento certo.'],['Escolha o dia','A confirmação chega no WhatsApp.'],['Venha à consulta','A rota até o consultório fica a um toque.']],
 falta:['fotos do consultório e da equipe','nome do responsável técnico e CRO','atendimentos e convênios'],
 arte:'<div class="pia"><svg class="ec" id="c2" viewBox="0 0 900 460" role="img" aria-label="Ilustração de uma escova de dentes na cor da pessoa escolhida"></svg></div>',
 palco:({h1,frase,acoes})=>`<div class="w cena">${h1}<svg class="ec" id="c1" viewBox="0 0 1300 460" aria-hidden="true"></svg><div class="pe">${frase}${acoes}</div></div>`,
 css:`:root{--fundo:#fff;--tinta:#2a0f3d;--titulo:"Baloo 2",sans-serif;--texto:Karla,sans-serif;--peso:800;--aperto:-.045em;--bt:#2a0f3d;--bt-t:#fff;--palco:#ff7a6b;--topo:#ff7a6b;--fita:#2a0f3d;--sel:#2a0f3d;--sel-t:#fff;--op:#ffe9e5;--raio:20px;--rec:#bff0e6;--passos:#bff0e6;--linha:#2a0f3d;--fim:#2a0f3d;--foco:#2a0f3d}
body{font-size:17.5px}.fim{--foco:#fff}h2{line-height:.98}
.cena{position:relative;height:clamp(570px,calc(100svh - 106px),800px);display:flex;flex-direction:column;justify-content:space-between;padding:0 0 40px}
.palco h1{color:#fff;line-height:.86;position:relative;z-index:-2}.palco h1 span{padding-top:.02em}
.ec{display:block;overflow:visible}#c1{position:absolute;left:3%;bottom:118px;width:min(108%,128vh);z-index:-1}
#c1 .esc{animation:vem 1.05s var(--chega) .1s both}@keyframes vem{0%{transform:translateX(110vw)}74%{transform:translateX(-14px)}100%{transform:none}}
#c1 .pas{clip-path:inset(-60px 0 -20px 0);animation:deita .85s cubic-bezier(.5,.1,.4,1) 1.15s both}@keyframes deita{from{clip-path:inset(-60px 100% -20px 0)}}
#c1 .tub{animation:tubo 1.35s 1s both}@keyframes tubo{0%{transform:translate(-20px,-420px)}14%{transform:translate(0,0);animation-timing-function:cubic-bezier(.5,.1,.4,1)}76%{transform:translate(370px,0);animation-timing-function:cubic-bezier(.6,.02,.9,.5)}100%{transform:translate(520px,-620px)}}#c1 .tub{transform:translate(520px,-620px)}
.pe{display:flex;justify-content:space-between;align-items:center;gap:28px}.pe .acoes{margin:0;flex-wrap:nowrap}.frase{max-width:32ch;font-weight:700}
.pia{background:#ff7a6b;border-radius:28px;padding:16% 0 12%;overflow:clip}#c2{width:112%;margin-left:7%}#c2 .esc{transition:transform .5s var(--chega)}#c2 .pas{animation:deita .7s cubic-bezier(.5,.1,.4,1) both}
@media(max-width:860px){.cena{height:auto;min-height:calc(100svh - 96px);padding:10px 0 24px;justify-content:flex-start}.palco h1{line-height:1}#c1{position:relative;left:auto;bottom:auto;width:760px;margin:auto 0}.pe{flex-direction:column;align-items:stretch;gap:16px}.frase{font-size:20px}.acoes .bt.leve{display:none}}`,
 js:`const EC={Adulto:['#2a63e8','#7fa4ff',1],'Criança':['#ffc52e','#fff0b3',.78],'Pessoa idosa':['#1f9e86','#93e0d0',1]};
function ec(el,q,L){const [a,b,k]=EC[q];let ce='';for(let i=0;i<17;i++)ce+='<path d="M'+(62+i*24)+' 262V'+(172-(i%2)*7)+'q0-9 9-9t9 9v'+(90+(i%2)*7)+'z" fill="'+(i>4&&i<12?b:'#fff')+'"/>';
 const on=(y,w,c)=>'<path d="M50 '+y+'q34-58 74-14t74-6 74 4 74-8 74 6q28 20 14 40" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 el.innerHTML='<g class="esc" style="transform-origin:0 300px"><g transform="translate(0 '+300*(1-k)+') scale('+k+')">'+ce+'<path d="M52 256h420q40 0 86 20t100 20h'+(L-770)+'q62 0 62 32t-62 32H650q-60 0-110-20t-80-20H70q-36 0-36-32 0-28 18-32z" fill="'+a+'"/><path d="M700 314h'+(L-880)+'" stroke="'+b+'" stroke-width="13" stroke-linecap="round"/><g class="pas">'+on(140,62,'#fff')+on(128,17,'#25c3a5')+on(150,15,'#2a63e8')+'</g></g></g>'+(L>1000?'<g class="tub"><path d="M22 96h40l8-34H14z" fill="#2a0f3d"/><path d="M10 62h64l34-250q2-14-14-14H-10q-16 0-14 14z" fill="#fff"/><path d="M-12-100H96l-12 86H0z" fill="#25c3a5"/><rect x="-32" y="-224" width="148" height="26" rx="8" fill="#e5dcee"/></g>':'')}
ec($('#c1'),'Adulto',3000);let uq='';addEventListener('escolha',e=>{const q=e.detail.quem[0];if(q!==uq)ec($('#c2'),q,960);uq=q});`};
