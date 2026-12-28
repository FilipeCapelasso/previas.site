// Protagonista: a girafa na régua de crescimento. O pescoço cresce ao abrir e conforme a faixa de idade escolhida.
export default {
 slug:'dra-nadia-beatriz',nome:'Dra. Nádia Beatriz',curto:'Dra. Nádia Beatriz',menu:'Agendar',cor:'#ffc933',corT:'#1c2b66',
 fontes:'family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800',
 zap:'5568992063811',tel:'(68) 99206-3811',end:['Rua Fátima Maia, 280','Galeria Center Ville, Espaço Office','Jardim de Alah, Rio Branco, AC'],
 frase:'Pediatra em Rio Branco. Marque a consulta do seu filho pelo WhatsApp.',cta:'Marcar consulta',linhas:['Dra. Nádia','Beatriz'],larg:.62,
 h2:'Quem vem à consulta?',p:'Escolha a faixa de idade e o melhor momento. O consultório confirma a data com você.',
 grupos:[{id:'idade',titulo:'Faixa de idade',op:['Recém-nascido','Até 2 anos','3 a 6 anos','7 a 12 anos']},{id:'tipo',titulo:'Consulta',op:['Primeira consulta','Retorno','Acompanhamento']},{id:'dia',titulo:'Melhor dia',dias:1,fecha:'0,6'},{id:'per',titulo:'Período',op:['Manhã','Tarde']}],
 recH:'Seu pedido de consulta',envia:'Pedir no WhatsApp',abre:'Olá! Quero marcar uma consulta pediátrica:',
 exemplo:'Opções de exemplo. Este pedido não serve para emergências. Não envie dados de saúde por aqui.',
 passosH:'Um caminho simples para a família',passos:[['Peça o horário','Idade, dia e período, sem precisar ligar.'],['Aguarde a confirmação','O consultório responde no WhatsApp.'],['Venha à consulta','Traga a caderneta da criança e as suas dúvidas.']],
 falta:['foto da doutora e do consultório','CRM e RQE para exibir no site','horários, valores e convênios'],
 arte:'<div class="quarto"><svg class="gi" id="g2" viewBox="0 0 420 640" role="img" aria-label="Ilustração de uma girafa em uma régua de crescimento"></svg></div>',
 palco:({h1,frase,acoes})=>`<div class="w cena">${h1}<svg class="gi" id="g1" viewBox="0 0 420 640" aria-hidden="true"></svg><div class="pe">${frase}${acoes}</div></div><div class="chao" aria-hidden="true"></div>`,
 css:`:root{--fundo:#fff;--tinta:#1c2b66;--titulo:Fredoka,sans-serif;--texto:Nunito,sans-serif;--peso:700;--aperto:-.03em;--bt:#1c2b66;--bt-t:#fff;--palco:#a9dcff;--topo:#a9dcff;--fita:#1c2b66;--sel:#1c2b66;--sel-t:#fff;--op:#e6f4ff;--raio:22px;--rec:#ffc933;--passos:#ffc933;--linha:#ee5d50;--fim:#1c2b66;--foco:#1c2b66}
.cena{position:relative;min-height:clamp(580px,calc(100svh - 106px),820px);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(20px,5vh,54px) 0 60px}
.palco h1{color:#1c2b66;line-height:.84}.pe{position:relative;max-width:440px}
.gi{display:block;overflow:visible}#g1{position:absolute;right:0;bottom:26px;height:calc(100% - 44px);max-width:50%}
.chao{position:absolute;z-index:-1;left:0;right:0;bottom:0;height:96px;background:#3cae74}
.palco .cena .pe{color:#1c2b66;background:#fff;border-radius:26px;padding:24px}
.quarto{background:#a9dcff;border-radius:28px;padding:26px 0 0;border-bottom:34px solid #3cae74;overflow:clip}#g2{height:min(66vh,560px);margin:0 auto -4px}
.gi .pes,.gi .cab{transition:transform 1s cubic-bezier(.3,1.35,.5,1),height 1s}
.gi .rab{animation:rabo 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:100% 0}@keyframes rabo{50%{transform:rotate(14deg)}}
@media(max-width:860px){.cena{min-height:calc(100svh - 96px);padding:16px 0 22px}#g1{right:-6px;bottom:210px;height:calc(100% - 215px - 42vw);max-width:80%}.pe{padding:18px!important}.frase{font-size:19px}.acoes .bt.leve{display:none}.chao{height:240px}#g2{height:360px}}`,
 js:`function gi(el){let r='<g><rect x="336" y="0" width="60" height="640" rx="12" fill="#ffc933"/>';for(let i=0;i<=15;i++){const y=600-i*39,g=i%5===0;r+='<path d="M336 '+y+'h'+(g?34:19)+'" stroke="#1c2b66" stroke-width="'+(g?6:4)+'"/>'}r+='</g>';
 const m='#c9722b',a='#ffb84a',man=(x,y,q,w)=>'<path d="M'+(x-q)+' '+(y-q*.3)+'q'+q*.5+'-'+q+' '+q*1.3+'-'+q*.6+'t'+q*.5+' '+q*1.2+'-'+q*1.1+' '+q*.5+'-'+q*.7+'-'+q*1.1+'z" fill="'+m+'"/>';
 el.innerHTML=r+'<g><path class="rab" d="M66 446q-38 24-30 82" stroke="'+a+'" stroke-width="11" fill="none" stroke-linecap="round"/><g fill="#eea23a"><rect x="98" y="500" width="27" height="138" rx="12"/><rect x="204" y="500" width="27" height="138" rx="12"/></g>'
 +'<g class="pes"><path class="pesc" d="" fill="'+a+'"/><g class="manp"></g></g><rect x="56" y="420" width="206" height="124" rx="58" fill="'+a+'"/><g fill="'+a+'"><rect x="72" y="500" width="30" height="138" rx="13"/><rect x="224" y="500" width="30" height="138" rx="13"/></g><g fill="#7a3f17"><rect x="72" y="616" width="30" height="24" rx="8"/><rect x="224" y="616" width="30" height="24" rx="8"/><rect x="98" y="620" width="27" height="20" rx="8"/><rect x="204" y="620" width="27" height="20" rx="8"/></g>'
 +man(104,464,20)+man(152,498,23)+man(196,456,19)+man(98,516,15)
 +'<g class="cab"><path d="M214-54v-34M242-54v-34" stroke="'+a+'" stroke-width="9"/><circle cx="214" cy="-92" r="10" fill="'+m+'"/><circle cx="242" cy="-92" r="10" fill="'+m+'"/><path d="M200-36q-34-20-46 2 18 24 48 16z" fill="'+a+'"/><rect x="194" y="-62" width="78" height="84" rx="34" fill="'+a+'"/><rect x="232" y="-28" width="84" height="50" rx="25" fill="#ffd89a"/><circle cx="246" cy="-32" r="7.5" fill="#1c2b66"/><circle cx="249" cy="-35" r="2.5" fill="#fff"/><circle cx="300" cy="-10" r="3.6" fill="#7a3f17"/><path d="M262 6q18 13 36 2" stroke="#7a3f17" stroke-width="4.5" fill="none" stroke-linecap="round"/></g></g>';
 let at=430,raf;const desenha=y=>{$('.cab',el).style.transform='translateY('+y+'px)';$('.pesc',el).setAttribute('d','M194 '+(y-6)+'L186 480H260L246 '+(y-6)+'z');let s='';for(let q=y+42,i=0;q<424;q+=44,i++)s+=man(i%2?232:210,q,13);$('.manp',el).innerHTML=s};
 $('.cab',el).style.transition='none';return(alt,ms=1100)=>{cancelAnimationFrame(raf);const de=at,t0=performance.now();if(calmo||!ms){at=alt;desenha(alt);return}(function f(t){const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);at=de+(alt-de)*e;desenha(at);if(k<1)raf=requestAnimationFrame(f)})(t0)}}
const c1=gi($('#g1')),c2=gi($('#g2'));c1(400,0);setTimeout(()=>c1(112,1300),350);c2(380,0);const ALT={'Recém-nascido':380,'Até 2 anos':300,'3 a 6 anos':210,'7 a 12 anos':118};addEventListener('escolha',e=>c2(ALT[e.detail.idade[0]]));`};
