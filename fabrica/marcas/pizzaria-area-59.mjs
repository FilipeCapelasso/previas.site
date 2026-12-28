// Protagonista: o disco. Chega, freia no ar, acende o feixe e levanta a pizza.
export default {
 slug:'pizzaria-area-59',nome:'Pizzaria Area 59',curto:'Area 59',menu:'Monte a pizza',cor:'#4a21c4',
 fontes:'family=Bungee&family=Rubik:wght@400;500;700',
 zap:'5568984030397',tel:'(68) 98403-0397',nota:'4,9',end:['Rua Rádio Farol, 59','Aeroporto Velho','Rio Branco, AC'],
 frase:'Pizza de outro mundo, no Aeroporto Velho.',cta:'Montar minha pizza',linhas:['AREA 59'],
 h2:'Chame a sua pizza',p:'Escolha o sabor e a borda. O feixe traz a pizza e o pedido vai pronto para o WhatsApp.',
 grupos:[{id:'sabor',titulo:'Sabor',op:['Calabresa','Marguerita','Frango','Quatro queijos','Chocolate']},{id:'borda',titulo:'Borda',op:['Tradicional','Catupiry','Cheddar']},{id:'tam',titulo:'Tamanho',ini:1,op:['Broto','Média','Grande']},{id:'como',titulo:'Como você quer receber',op:['Entrega','Retirar na loja']}],
 recH:'Seu pedido',envia:'Pedir pelo WhatsApp',abre:'Olá! Quero pedir uma pizza:',
 exemplo:'Sabores, bordas e tamanhos de exemplo. O cardápio e os preços da casa entram no lugar.',
 passosH:'Contato em três etapas',passos:[['Escolha','Sabor, borda e tamanho mudam na tela.'],['Transmita','O pedido sai escrito no WhatsApp.'],['Receba','A pizzaria combina entrega e pagamento com você.']],
 falta:['fotos das suas pizzas','sabores, tamanhos e preços','horários e bairros de entrega'],
 arte:'<div class="ceu"><svg class="nv" id="n2" viewBox="0 0 600 620" role="img" aria-label="Ilustração do disco voador levantando a pizza escolhida"></svg></div>',
 palco:({h1,frase,acoes,nota})=>`<svg class="estr" aria-hidden="true"></svg><div class="w cena">${h1}<svg class="nv" id="n1" viewBox="0 0 600 620" aria-hidden="true"></svg><div class="pe">${frase}${acoes}${nota}</div></div>`,
 css:`:root{--fundo:#fff;--tinta:#22104f;--titulo:Bungee,sans-serif;--texto:Rubik,sans-serif;--peso:400;--aperto:-.02em;--bt:#ff5da2;--bt-t:#22104f;--palco:#4a21c4;--palco-t:#fff;--topo:#4a21c4;--topo-t:#fff;--fita:#22104f;--sel:#4a21c4;--sel-t:#fff;--op:#ece6ff;--raio:14px;--rec:#ffd0e3;--passos:#ff5da2;--passos-t:#22104f;--linha:#22104f;--fim:#22104f;--foco:#4a21c4}
.palco,.fim{--foco:#fff}h2{font-size:clamp(28px,4vw,54px)}.rec .bt{--bt:#22104f;--bt-t:#fff}
.estr{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
.cena{position:relative;height:clamp(580px,calc(100svh - 106px),820px);display:flex;align-items:flex-end;padding-bottom:44px}
.palco h1{position:absolute;left:0;top:12px;z-index:-1;color:#d6ff57}
#n1{position:absolute;right:2%;bottom:-6px;height:min(77%,640px);animation:pousa 1.25s cubic-bezier(.16,.9,.22,1) .1s both}
@keyframes pousa{0%{transform:translate(70vw,-46vh) rotate(16deg)}72%{transform:translate(-2.4%,1.5%) rotate(-5deg)}100%{transform:none}}
.nv{display:block;overflow:visible}.nv .feixe{animation:acende .32s 1.25s both;transform-origin:300px 190px}@keyframes acende{from{opacity:0;transform:scaleX(.1)}}#n2 .feixe{animation-delay:0s}
.nv .pizza{animation:sobe2 1.1s cubic-bezier(.16,.9,.22,1) 1.4s both}#n2 .pizza{animation-delay:.05s}@keyframes sobe2{from{transform:translateY(210px)}}
.nv .flut{animation:flut 4.5s ease-in-out 2.6s infinite}@keyframes flut{50%{transform:translateY(-14px)}}
.nv .lz{animation:pisca 1.4s steps(1) infinite}.nv .lz:nth-child(even){animation-delay:-.7s}@keyframes pisca{50%{fill:#ff5da2}}
.pe{max-width:400px}.frase{font-weight:700}
.ceu{background:#4a21c4;border-radius:24px;padding:34px 6% 0;overflow:clip}#n2{width:100%;max-height:min(66vh,600px)}
@media(max-width:860px){.cena{height:auto;min-height:calc(100svh - 96px);flex-direction:column;align-items:stretch;justify-content:flex-end;padding-bottom:24px}#n1{position:relative;right:auto;bottom:auto;height:auto;width:min(100%,52vh);margin:22vw auto 0}.pe{max-width:none}.frase{font-size:20px}.acoes{margin-top:14px}.acoes .bt.leve{display:none}#n2{max-height:350px}}`,
 js:`{let s='',q=5;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<70;i++)s+='<circle cx="'+(r()*100).toFixed(1)+'%" cy="'+(r()*68).toFixed(1)+'%" r="'+(1+r()*2.4).toFixed(1)+'" fill="#fff" opacity="'+(.35+r()*.6).toFixed(2)+'"/>';$('.estr').innerHTML=s}
const SB={Calabresa:['#ffc94f','#c93a2a',21],Marguerita:['#ffd76a','#2f9a4a',17],Frango:['#ffd98a','#fff1cf',20],'Quatro queijos':['#ffd75e','#fff6d8',26],Chocolate:['#5c2c17','#ff5da2',12]},BD={Tradicional:'#cf8a3a',Catupiry:'#fff0cc',Cheddar:'#ff9a1f'};
function nave(el,sab,bor,tam){const [b,c,rr]=SB[sab],k={Broto:.72,'Média':.87,Grande:1}[tam];let t='';[[0,0],[-78,-8],[82,6],[-34,24],[40,-24],[-118,14],[122,-14],[6,40],[-58,-32],[88,34],[-96,36]].forEach(([x,y],i)=>t+='<ellipse cx="'+(300+x)+'" cy="'+(440+y*1.15)+'" rx="'+rr+'" ry="'+rr*.42+'" fill="'+c+'"'+(sab==='Marguerita'&&i%2?' style="fill:#e2482f"':'')+'/>');
 el.innerHTML='<g class="feixe"><path d="M196 188h208l130 432H66z" fill="#d6ff57" opacity=".42"/><path d="M238 188h124l66 432H172z" fill="#f1ffc0" opacity=".5"/></g><g class="pizza"><g class="flut"><g transform="translate('+300*(1-k)+' '+440*(1-k)+') scale('+k+')"><ellipse cx="300" cy="462" rx="186" ry="76" fill="#9a5c20"/><ellipse cx="300" cy="446" rx="186" ry="76" fill="'+BD[bor]+'"/><ellipse cx="300" cy="441" rx="158" ry="61" fill="#c23c26"/><ellipse cx="300" cy="440" rx="152" ry="57" fill="'+b+'"/>'+t+'<path d="M148 440h304M300 383v114M193 400l214 80M407 400l-214 80" stroke="#00000030" stroke-width="3"/></g></g></g>'
 +'<g><path d="M204 118q0-92 96-92t96 92z" fill="#bfeeff"/><path d="M226 104q4-52 52-60" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/><g><ellipse cx="300" cy="88" rx="33" ry="38" fill="#7ed957"/><ellipse cx="287" cy="84" rx="9" ry="13" fill="#22104f" transform="rotate(18 287 84)"/><ellipse cx="313" cy="84" rx="9" ry="13" fill="#22104f" transform="rotate(-18 313 84)"/><path d="M290 108q10 7 20 0" stroke="#22104f" stroke-width="4" fill="none" stroke-linecap="round"/></g><ellipse cx="300" cy="150" rx="258" ry="52" fill="#8f97b8"/><ellipse cx="300" cy="140" rx="258" ry="48" fill="#dfe4f5"/><ellipse cx="300" cy="122" rx="120" ry="22" fill="#b4bcd9"/><ellipse cx="300" cy="184" rx="104" ry="18" fill="#6c7397"/><g>'+[-200,-132,-46,46,132,200].map(x=>'<circle class="lz" cx="'+(300+x)+'" cy="'+(166-Math.abs(x)*.09)+'" r="11" fill="#ffe14a"/>').join('')+'</g></g>'}
nave($('#n1'),'Calabresa','Tradicional','Grande');let ul='';addEventListener('escolha',e=>{const d=e.detail,k=d.sabor[0]+d.borda[0]+d.tam[0];if(k!==ul)nave($('#n2'),d.sabor[0],d.borda[0],d.tam[0]);ul=k});`};
