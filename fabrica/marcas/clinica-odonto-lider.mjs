// Protagonista: o sorriso. Os dentes entram do centro para os lados e formam o arco; um brilho passa uma vez.
export default {
 slug:'clinica-odonto-lider',nome:'Clínica Odonto Líder',curto:'Odonto Líder',menu:'Agendar',cor:'#0b3aa8',
 fontes:'family=Unbounded:wght@600;800;900&family=Hanken+Grotesk:wght@400;600;700;800',
 zap:'5568999025544',tel:'(68) 99902-5544',end:['Rua Coronel José Galdino, 440','Bosque','Rio Branco, AC'],
 frase:'Dentista no Bosque, com agendamento direto pelo WhatsApp.',cta:'Agendar consulta',linhas:['LÍDER'],
 h2:'Qual é o motivo da visita?',p:'Escolha o assunto e o melhor horário. A clínica confirma na conversa.',
 grupos:[{id:'mot',titulo:'Motivo',op:['Avaliação','Limpeza','Implante','Lentes em resina','Outro assunto']},{id:'vez',titulo:'Você já é paciente?',rot:'Paciente',op:['Primeira vez','Já sou paciente']},{id:'dia',titulo:'Melhor dia',dias:1,fecha:'0,6'},{id:'per',titulo:'Período',op:['Manhã','Tarde']}],
 recH:'Seu pedido de consulta',envia:'Agendar no WhatsApp',abre:'Olá! Quero agendar uma consulta:',
 exemplo:'Implante e lentes em resina constam na ficha da clínica no Google. Os demais itens são exemplos.',
 passosH:'Do clique à cadeira',passos:[['Escolha o motivo','O site já leva o assunto certo para a recepção.'],['Receba a confirmação','Data e hora combinadas pelo WhatsApp.'],['Venha à consulta','O endereço e a rota ficam a um toque.']],
 falta:['fotos da clínica e da equipe','nome do responsável técnico e CRO','tratamentos e convênios'],
 palco:({h1,frase,acoes})=>`<div class="w cena">${h1}<svg id="riso" viewBox="0 0 1200 470" aria-hidden="true"></svg><div class="pe">${frase}${acoes}</div></div>`,
 css:`:root{--fundo:#fff;--tinta:#0a2359;--titulo:Unbounded,sans-serif;--texto:"Hanken Grotesk",sans-serif;--peso:800;--aperto:-.055em;--bt:#0b3aa8;--bt-t:#fff;--palco:#9fe6e0;--topo:#9fe6e0;--fita:#0a2359;--sel:#0b3aa8;--sel-t:#fff;--op:#e2f6f4;--raio:18px;--rec:#0b3aa8;--rec-t:#fff;--passos:#0b3aa8;--passos-t:#fff;--linha:#9fe6e0;--onde:#9fe6e0;--fim:#0a2359;--foco:#0b3aa8}
h2{font-size:clamp(28px,3.7vw,50px);line-height:1.12}.rec{--foco:#fff}.rec .bt{--bt:#9fe6e0;--bt-t:#0a2359}.passos{--foco:#fff}
.cena{position:relative;min-height:clamp(560px,calc(100svh - 106px),820px);display:flex;flex-direction:column;padding:10px 0 34px}
.palco h1{color:#0b3aa8;text-align:center}.palco h1 span{padding-bottom:.02em}
#riso{position:absolute;left:50%;translate:-50% 0;bottom:104px;width:min(100%,1000px,112vh);overflow:visible}
#riso .d{animation:nasce .5s var(--mola) calc(var(--i)*70ms + .55s) both;transform-box:fill-box;transform-origin:50% 0}@keyframes nasce{from{transform:scaleY(0) translateY(-30px)}}
#riso .boca{animation:boca .6s var(--chega) .2s both;transform-box:fill-box;transform-origin:50% 0}@keyframes boca{from{transform:scale(.4,0)}}
#riso .br{animation:brilho 1.1s cubic-bezier(.5,0,.3,1) 1.5s both}@keyframes brilho{from{transform:translateX(-1300px)}}
.pe{display:flex;justify-content:space-between;align-items:center;gap:30px;margin-top:auto}.pe .acoes{margin:0;flex-wrap:nowrap}.frase{max-width:32ch}
@media(max-width:860px){.cena{min-height:calc(100svh - 96px);padding:22px 0 24px}#riso{position:relative;left:auto;translate:none;bottom:auto;width:112%;margin:auto -6%}.pe{flex-direction:column;align-items:stretch;gap:16px;margin:0}.frase{font-size:20px}.acoes .bt.leve{display:none}h2{font-size:30px}}`,
 js:`/* arco superior: y = curva suave; largura do dente cai do centro para as pontas */
(()=>{const topo=x=>16+118*(1-Math.pow(Math.abs(x-600)/560,2.1)),L=[92,76,82,74,68,58,46],A=[176,158,170,150,132,108,82];let s='<defs><clipPath id="cb"><path d="M34 22Q600 256 1166 22 1120 456 600 462 80 456 34 22z"/></clipPath><linearGradient id="gd" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e9f4fb"/></linearGradient><linearGradient id="gb"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g class="boca"><path d="M34 22Q600 256 1166 22 1120 456 600 462 80 456 34 22z" fill="#0a2359"/><g clip-path="url(#cb)"><ellipse cx="600" cy="486" rx="330" ry="120" fill="#ff7a68"/><path d="M600 372v90" stroke="#e25b4d" stroke-width="7" stroke-linecap="round"/></g></g><g clip-path="url(#cb)">';
 for(const l of [1,-1]){let x=600;L.forEach((w,i)=>{const a=l>0?x:x-w,m=a+w/2,y=topo(m)-34,h=A[i]+34,g=3;s+='<path class="d" style="--i:'+i+'" d="M'+(a+g)+' '+y+'h'+(w-2*g)+'v'+(h-30)+'q0 30-'+((w-2*g)*.34).toFixed(1)+' 30h-'+((w-2*g)*.32).toFixed(1)+'q-'+((w-2*g)*.34).toFixed(1)+' 0-'+((w-2*g)*.34).toFixed(1)+'-30z" fill="url(#gd)"/>';x+=l*w})}
 s+='<g class="br" opacity=".8"><path d="M1230-20h120l-120 500h-120z" fill="url(#gb)"/></g></g><path class="boca" d="M34 22Q600 256 1166 22" fill="none" stroke="#ff7a68" stroke-width="30" stroke-linecap="round"/>';$('#riso').innerHTML=s})();`};
