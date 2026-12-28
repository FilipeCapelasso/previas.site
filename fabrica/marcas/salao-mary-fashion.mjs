// Protagonista: o esmalte. O pincel passa e pinta uma unha por vez; cor e formato mudam com a escolha.
export default {
 slug:'salao-mary-fashion',nome:'Salão Mary Fashion',curto:'Mary Fashion',menu:'Agendar',cor:'#c5b2ff',corT:'#2a1259',
 fontes:'family=Abril+Fatface&family=Outfit:wght@400;500;600;700',
 zap:'5568999644698',tel:'(68) 99964-4698',nota:'4,9',end:['Rua São Raimundo (Rua Águia), 65','1ª rua à direita após o residencial Villa Bella','Rio Branco, AC'],
 frase:'Escolha a cor, marque o dia e venha se cuidar.',cta:'Escolher minha cor',linhas:['Mary','Fashion'],larg:.52,
 h2:'Que cor combina com você hoje?',p:'Veja a cor e o formato antes de vir. O pedido já chega com tudo anotado.',
 grupos:[{id:'cor',titulo:'Cor',op:['Vermelho','Rosa','Vinho','Nude','Azul']},{id:'for',titulo:'Formato',op:['Redonda','Quadrada','Amendoada']},{id:'serv',titulo:'Serviço',varios:1,ja:[0],op:['Manicure','Pedicure','Cabelo','Sobrancelha']},{id:'dia',titulo:'Dia',dias:1,fecha:'0,1'}],
 recH:'Seu horário',envia:'Marcar pelo WhatsApp',abre:'Olá! Quero marcar um horário:',
 exemplo:'Serviços e cores de exemplo. A lista e os preços do salão entram no lugar.',
 passosH:'Chegue com tudo escolhido',passos:[['Escolha a cor','Veja nas unhas da tela antes de decidir.'],['Marque o dia','O salão confirma a hora no WhatsApp.'],['Relaxe','Quando você chegar, a equipe já sabe o que fazer.']],
 falta:['fotos dos trabalhos do salão','serviços e preços','equipe e horários'],
 arte:'<div class="mesa"><svg class="un" id="u2" viewBox="0 0 700 470" role="img" aria-label="Ilustração das unhas na cor e formato escolhidos"></svg></div>',
 palco:({h1,frase,acoes,nota})=>`<div class="w cena">${h1}<svg class="un" id="u1" viewBox="0 0 700 470" preserveAspectRatio="xMidYMin slice" aria-hidden="true"></svg><div class="pe">${frase}${acoes}${nota}</div></div>`,
 css:`:root{--fundo:#fff;--tinta:#2a1259;--titulo:"Abril Fatface",serif;--texto:Outfit,sans-serif;--peso:400;--aperto:-.025em;--bt:#2a1259;--bt-t:#fff;--palco:#c5b2ff;--topo:#c5b2ff;--fita:#2a1259;--sel:#2a1259;--sel-t:#fff;--op:#f0ebff;--raio:16px;--rec:#ffe9a8;--passos:#d3122f;--passos-t:#fff;--linha:#ffd3dc;--fim:#2a1259;--foco:#2a1259}
.passos,.fim{--foco:#fff}
.cena{position:relative;height:clamp(580px,calc(100svh - 106px),800px);display:flex;flex-direction:column;justify-content:space-between;padding:14px 0 44px}
.palco h1{line-height:.8}.palco h1 span{overflow:visible}.palco h1 span:last-child{margin-top:-.14em}.un{display:block;overflow:visible}#u1{position:absolute;right:-5%;bottom:0;width:min(52%,88vh);z-index:-1}
.un .ti{clip-path:inset(0 0 0 0);animation:pinta .3s cubic-bezier(.4,0,.3,1) calc(var(--k)*.24s + .5s) both}#u2 .ti{animation-delay:calc(var(--k)*.16s)}@keyframes pinta{from{clip-path:inset(0 0 100% 0)}}
#u1 .pin{animation:pincel 1.35s linear .48s both}@keyframes pincel{0%{transform:translate(82px,40px)}8.8%{transform:translate(82px,262px)}17.6%{transform:translate(216px,-6px)}26%{transform:translate(216px,216px)}35%{transform:translate(350px,-28px)}44%{transform:translate(350px,194px)}53%{transform:translate(484px,-6px)}62%{transform:translate(484px,216px)}71%{transform:translate(618px,40px)}80%{transform:translate(618px,262px)}100%{transform:translate(690px,-120px) rotate(24deg)}}
.pin{transform:translate(690px,-120px) rotate(24deg)}#u2 .pin{display:none}
.pe{max-width:360px}.nota{font-weight:500}
.mesa{background:#c5b2ff;border-radius:26px;padding:12% 7% 0;overflow:clip}
@media(max-width:860px){.cena{height:auto;min-height:calc(100svh - 96px);padding:10px 0 24px;justify-content:flex-start}.palco h1{line-height:.84}#u1{position:relative;right:auto;width:108%;margin:auto -4% 0;overflow:hidden;aspect-ratio:700/440;height:auto}.pe{max-width:none;background:#c5b2ff;padding-top:16px;margin-top:0;position:relative;z-index:1}.frase{font-size:20px}.acoes{margin-top:14px}.acoes .bt.leve{display:none}}`,
 js:`const CO={Vermelho:['#d3122f','#ff6d7f'],Rosa:['#f2559b','#ffb0d3'],Vinho:['#6d0f2d','#b2476a'],Nude:['#d9a08a','#f5cfc0'],Azul:['#1b4fc4','#7ea4ff']},SH={Redonda:'M4 190V72Q4 0 52 0t48 72v118Q52 208 4 190z',Quadrada:'M4 190V20Q4 2 22 2h60q18 0 18 18v170Q52 208 4 190z',Amendoada:'M4 190V96Q14 8 52-28 90 8 100 96v94Q52 208 4 190z'};
function un(el,co,fo){const [a,b]=CO[co],X=[30,164,298,432,566],Y=[92,46,24,46,92];el.innerHTML=X.map((x,i)=>'<g transform="translate('+x+' '+Y[i]+')"><path d="M-8 480V150Q-8 74 52 74t60 76v330z" fill="'+['#8d5438','#8d5438','#8d5438','#8d5438','#8d5438'][i]+'"/><path d="M8 236q44 18 88 0M14 340q38 14 76 0M16 356q36 12 72 0" stroke="#6d3c26" stroke-width="5" fill="none" stroke-linecap="round"/><path d="'+SH[fo]+'" fill="#f3d3c4"/><g class="ti" style="--k:'+i+'"><path d="'+SH[fo]+'" fill="'+a+'"/><path d="M26 164V'+(fo==='Amendoada'?92:70)+'q2-30 16-44" stroke="'+b+'" stroke-width="13" stroke-linecap="round" fill="none"/></g></g>').join('')+'<g class="pin"><path d="M-13-8h26l5 40q-18 18-36 0z" fill="'+a+'"/><path d="M-11-34h22v28h-22z" fill="#e9e9f2"/><path d="M-19-236q19-14 38 0l-5 204h-28z" fill="#2a1259"/><path d="M-9-214v160" stroke="#6a4bb0" stroke-width="6" stroke-linecap="round"/></g>'}
un($('#u1'),'Vermelho','Redonda');let uu='';addEventListener('escolha',e=>{const k=e.detail.cor[0]+e.detail.for[0];if(k!==uu)un($('#u2'),e.detail.cor[0],e.detail.for[0]);uu=k});`};
