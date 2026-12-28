/* loja.js: liga a página da loja ao banco (tabelas e funções em _banco/).
<script src="/_motor/loja.js" data-loja="slug" defer> depois de pedido.js, e /_motor/loja.css no topo.
Comida: fieldset[data-id] recebe as opções do grupo de mesma chave; o carrinho e o acompanhamento entram numa seção depois do formulário.
Agenda: fieldset "serv" recebe os serviços, "dia" os dias livres; horário, profissional e dados entram em seguida.
Se o banco não responder, nada muda: a página continua mandando o pedido só pelo WhatsApp. */
(()=>{const S=document.currentScript.dataset.loja,U='https://iyxckcgegxrklvcijlto.supabase.co/rest/v1/rpc/',K='sb_publishable_BQGdk-LTS3NsBriqSELcYQ_HVKWMdsh';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const brl=v=>'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const rpc=async(f,a={})=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);let r;try{r=await fetch(U+f,{method:'POST',signal:c.signal,headers:{apikey:K,'content-type':'application/json'},body:JSON.stringify({p_loja:S,...a})})}catch{throw Error('Sem conexão com a loja. Confira a internet e tente de novo.')}finally{clearTimeout(t)}
 const j=await r.json().catch(()=>null);if(!r.ok)throw Error(j&&j.code==='P0001'?j.message:'Algo deu errado. Tente de novo.');return j};
const guarda={ler(){try{return JSON.parse(localStorage['lj:'+S]||'null')||{}}catch{return{}}},por(v){try{localStorage['lj:'+S]=JSON.stringify({...this.ler(),...v})}catch{}}};
const D3=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],DL=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],dt=s=>new Date(s+'T12:00'),dia=s=>DL[dt(s).getDay()]+', '+s.slice(8)+'/'+s.slice(5,7);
const mascara=i=>i.addEventListener('input',()=>{let d=i.value.replace(/\D/g,'');if(d.length>11&&d.startsWith('55'))d=d.slice(2);d=d.slice(0,11);i.value=d.length>6?`(${d.slice(0,2)}) ${d.slice(2,d.length-4)}-${d.slice(-4)}`:d.length>2?`(${d.slice(0,2)}) ${d.slice(2)}`:d});
const refaz=()=>{window.pedidoAgora&&pedidoAgora();window.ScrollTrigger&&ScrollTrigger.refresh()};
const vai=e=>requestAnimationFrame(()=>e.scrollIntoView({block:'start'}));
let V,fm,sec,timer;

/* Deixa as opções da página iguais às do painel, sem mexer no desenho de cada loja. */
function sincroniza(fs,lista,idGrupo){const cx=$('.ops',fs),velhos=$$('.op',cx),mapa=new Map(velhos.map(l=>[$('input',l).value,l])),molde=velhos[velhos.length-1];if(!molde)return;
 const marcados=new Set($$('input:checked',cx).map(i=>i.value));const usados=new Set;
 lista.forEach(o=>{let l=o.ref&&mapa.get(o.ref);if(!l){l=molde.cloneNode(true);const i=$('input',l);i.value=o.ref||o.nome;i.checked=false;$$('span i',l).forEach(x=>x.removeAttribute('style'))}
  usados.add(l);const i=$('input',l),s=$('span',l);i.dataset.id=o.id;i.dataset.nome=o.nome;i.disabled=o.ativo===false;l.classList.toggle('fora',i.disabled);i.checked=marcados.has(i.value)&&!i.disabled;
  $$('.lj-p',s).forEach(x=>x.remove());[...s.childNodes].filter(n=>n.nodeType===3).forEach(n=>n.remove());s.append(o.nome);
  const ex=i.disabled?'Esgotado':o.preco>0?brl(o.preco):'';if(ex){const e=document.createElement('em');e.className='lj-p';e.textContent=ex;s.append(e)}
  cx.append(l)});
 velhos.forEach(l=>usados.has(l)||l.remove());
 if(molde.isConnected&&$('input',cx)?.type==='radio'&&!$('input:checked',cx)){const p=$('input:not(:disabled)',cx);if(p)p.checked=true}}
const cria=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const campos=(g,extra='')=>`<div class="lj-campos"><label>Seu nome<input name="lj-nome" autocomplete="name" maxlength="80" value="${esc(g.nome||'')}"></label><label>Seu WhatsApp<input name="lj-whats" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(68) 99999-9999" value="${esc(g.whats||'')}"></label>${extra}</div><input class="so-leitor" name="lj-site" tabindex="-1" autocomplete="off" aria-hidden="true">`;
const lembrete=()=>V.teste?`<p class="lj-nota">Esta é uma prévia: use dados de teste. ${V.tipo==='comida'?'O pedido aparece no painel da loja, mas não é preparado.':'O horário aparece no painel do salão, mas não é um agendamento de verdade.'}</p>`:'';
const erro=(cx,m)=>{const e=$('.lj-erro',cx);e.textContent=m||'';e.hidden=!m;if(m)e.scrollIntoView({block:'nearest'})};
const ocupa=async(b,f,cx)=>{if(b.disabled)return;const t=b.textContent;b.disabled=true;b.textContent='Enviando...';erro(cx,'');try{await f()}catch(e){erro(cx,e.message)}finally{b.disabled=false;b.textContent=t}};
const zap=t=>'https://wa.me/'+V.whatsapp+'?text='+encodeURIComponent((V.teste?'(Teste pela prévia do site)\n':'')+t);

/* No celular a foto fica presa no topo enquanto a escolha muda a imagem; depois disso ela sai para o formulário caber. */
function solta(){const cx=$('[data-lj-foto]'),al=cx&&$(`fieldset[data-id="${cx.dataset.ljFoto}"]`,fm);if(!al)return;const f=()=>cx.classList.toggle('lj-saiu',innerWidth<=760&&al.getBoundingClientRect().top<innerHeight*.72);addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}

/* ---------- comida ---------- */
let cart=[];
const grupo=c=>V.grupos.find(g=>g.chave===c),opc=id=>{for(const g of V.grupos){const o=g.opcoes.find(o=>o.id===id);if(o)return{...o,g}}};
const valor=l=>{const o=l.op.map(opc);if(o.some(x=>!x))return null;const s=o.reduce((a,x)=>a+Number(x.preco||0),0);return V.precos&&s>0?s*l.qtd:null};
const titulo=l=>{const a=opc(l.op[0]);return a&&a.g.tipo==='avulso'?a.nome:V.item_nome};
const detalhe=l=>{const o=l.op.map(opc).filter(Boolean);return o[0]&&o[0].g.tipo==='avulso'?'':V.grupos.filter(g=>g.tipo!=='avulso').map(g=>o.filter(x=>x.g.id===g.id).map(x=>x.nome).join(', ')).filter(Boolean).join(', ')};
function comida(){
 V.grupos.filter(g=>g.tipo!=='avulso').forEach(g=>{const fs=$(`fieldset[data-id="${g.chave}"]`,fm);if(fs)sincroniza(fs,g.opcoes)});
 const como=$('fieldset[data-id=como]',fm);$$('input',como).forEach(i=>{const e=i.value==='Entrega';i.dataset.tipo=e?'entrega':'retirada';if(!(e?V.entrega:V.retirada)){i.closest('.op').remove()}});if(!$('input:checked',como))$('input',como).checked=true;
 const velho=$('.env [data-envia]',fm);velho.hidden=true;const mais=cria('<button type="button" class="bt lj-mais">Colocar no pedido</button>');velho.after(mais);
 const p=$('.env [data-frase]',fm);p.insertAdjacentHTML('beforebegin','<p class="lj-valor" hidden></p>');
 sec=cria('<section class="lj" id="fechar" aria-label="Seu pedido"></section>');(fm.parentElement.closest('section')||fm).after(sec);
 const barra=cria('<a class="lj-barra" href="#fechar" hidden></a>');document.body.append(barra);
 const g=guarda.ler();cart=(g.cart||[]).filter(l=>l.op.every(id=>{const o=opc(id);return o&&o.ativo}));
 const escolhas=()=>$$('fieldset[data-id]',fm).filter(f=>f.dataset.id!=='como').flatMap(f=>$$('input:checked',f)).map(i=>+i.dataset.id).filter(Boolean);
 const tipo=()=>$('input:checked',como)?.dataset.tipo||'retirada';
 const preco=()=>{const v=valor({op:escolhas(),qtd:1}),e=$('.lj-valor',fm);e.hidden=v==null;if(v!=null)e.textContent=brl(v)};
 fm.addEventListener('change',()=>{mais.textContent='Colocar no pedido';preco();if(!sec.dataset.acompanha)resumo()});
 const poe=op=>{const k=[...op].sort().join(),l=cart.find(x=>[...x.op].sort().join()===k&&!x.obs);l?l.qtd++:cart.push({op,qtd:1});guarda.por({cart});};
 mais.onclick=()=>{const falta=V.grupos.find(x=>x.obrigatorio&&!escolhas().some(id=>opc(id).g.id===x.id));if(falta){$(`fieldset[data-id="${falta.chave}"]`,fm)?.scrollIntoView({block:'center'});return}
  poe(escolhas());if(sec.dataset.acompanha){delete sec.dataset.acompanha;clearInterval(timer)}monta();mais.textContent='Está no pedido';mais.classList.add('foi');setTimeout(()=>{mais.textContent='Colocar mais um';mais.classList.remove('foi')},1300);barrinha()};
 const barrinha=()=>{const n=cart.reduce((a,l)=>a+l.qtd,0);barra.hidden=!n||!!sec.dataset.acompanha||barra.dataset.perto==='1';barra.innerHTML=`<span>${n} ${n===1?'item':'itens'} no pedido</span><b>Fechar pedido</b>`};
 new IntersectionObserver(e=>{barra.dataset.perto=e[0].isIntersecting?'1':'0';barrinha()}).observe(sec);
 function resumo(){const l=$('.lj-lista',sec);if(!l)return;const t=tipo(),ar=V.areas.find(a=>a.id===+($('[name=lj-area]',sec)?.value||0));
  l.innerHTML=cart.length?cart.map((x,i)=>`<li><div><b>${esc(titulo(x))}</b>${detalhe(x)?`<span>${esc(detalhe(x))}</span>`:''}${valor(x)!=null?`<span>${brl(valor(x))}</span>`:''}</div><div class="lj-qtd"><button type="button" data-i="${i}" data-q="-1" aria-label="Tirar um">−</button><output>${x.qtd}</output><button type="button" data-i="${i}" data-q="1" aria-label="Colocar mais um">+</button></div></li>`).join(''):`<li class="lj-vazio">Nada aqui ainda. Monte ${V.item_nome==='Pizza'?'a sua pizza':'o seu lanche'} e toque em "Colocar no pedido".</li>`;
  $$('[data-q]',l).forEach(b=>b.onclick=()=>{const x=cart[b.dataset.i];x.qtd=Math.min(50,x.qtd+ +b.dataset.q);if(x.qtd<1)cart.splice(b.dataset.i,1);guarda.por({cart});resumo();barrinha()});
  $$('.lj-so-entrega',sec).forEach(e=>e.hidden=t!=='entrega');$('.lj-tipo',sec).textContent=(t==='entrega'?'Entrega no seu endereço':'Você retira na loja')+((t==='entrega'?V.min_entrega:V.min_retirada)?', em cerca de '+(t==='entrega'?V.min_entrega:V.min_retirada)+' minutos':'');
  const vs=cart.map(valor),tem=V.precos&&vs.some(v=>v!=null),sub=vs.reduce((a,v)=>a+(v||0),0),tx=t==='entrega'&&ar?ar.taxa:0;
  $('.lj-total',sec).innerHTML=!cart.length?'':tem?`${t==='entrega'&&ar?`<span>Entrega: ${tx==null?'a combinar':brl(tx)}</span>`:''}<b>Total ${brl(sub+Number(tx||0))}${tx==null||vs.some(v=>v==null)?' + a combinar':''}</b>`:'<span>A loja confirma o valor com você.</span>';
  $('.lj-envia',sec).disabled=!cart.length||!V.aberto.aberto;window.ScrollTrigger&&ScrollTrigger.refresh()}
 function monta(){const g=guarda.ler(),av=V.grupos.filter(x=>x.tipo==='avulso').flatMap(x=>x.opcoes.filter(o=>o.ativo)),d=n=>$(`[name=${n}]`,sec)?.value;const antes={end:d('lj-end'),area:d('lj-area'),obs:d('lj-obs'),nome:d('lj-nome'),whats:d('lj-whats')};
  sec.innerHTML=`<div class="lj-col"><h2>Seu pedido</h2><p class="lj-aberto${V.aberto.aberto?'':' nao'}">${esc(V.aberto.texto)}</p>${V.aviso?`<p class="lj-aviso">${esc(V.aviso)}</p>`:''}<ul class="lj-lista"></ul>
  ${av.length?`<h3>Para acompanhar</h3><div class="lj-av">${av.map(o=>`<button type="button" data-av="${o.id}">${esc(o.nome)}${V.precos&&o.preco?` <i>${brl(o.preco)}</i>`:''}<b aria-hidden="true">+</b></button>`).join('')}</div>`:''}</div>
  <form class="lj-col lj-form" novalidate><h3>Para quem é?</h3>${campos({nome:antes.nome||g.nome,whats:antes.whats||g.whats},`<label class="lj-so-entrega">Bairro<select name="lj-area" ><option value="">Escolha</option>${V.areas.map(a=>`<option value="${a.id}"${+(antes.area||g.area)===a.id?' selected':''}>${esc(a.nome)}${V.precos?a.taxa==null?' (taxa a combinar)':' ('+brl(a.taxa)+')':''}</option>`).join('')}</select></label><label class="lj-so-entrega">Endereço e ponto de referência<input name="lj-end" autocomplete="street-address" maxlength="300" value="${esc(antes.end||g.end||'')}"></label><label>Pagamento<select name="lj-pag">${V.pagamentos.map(p=>`<option>${esc(p)}</option>`).join('')}</select></label><label class="lj-troco" hidden>Troco para quanto?<input name="lj-troco" inputmode="decimal" maxlength="20" placeholder="Deixe vazio se não precisa"></label><label class="lj-largo">Alguma observação?<input name="lj-obs" maxlength="300" placeholder="Exemplo: tirar a cebola" value="${esc(antes.obs||'')}"></label>`)}
  <p class="lj-tipo"></p><p class="lj-total"></p>${lembrete()}<p class="lj-erro" role="alert" hidden></p><button class="bt lj-envia">Enviar pedido</button></form>`;
  mascara($('[name=lj-whats]',sec));const pg=$('[name=lj-pag]',sec),tr=()=>$('.lj-troco',sec).hidden=pg.value!=='Dinheiro';pg.onchange=tr;tr();$('[name=lj-area]',sec).onchange=resumo;
  $$('[data-av]',sec).forEach(b=>b.onclick=()=>{poe([+b.dataset.av]);resumo();barrinha()});
  const f=$('.lj-form',sec);f.onsubmit=e=>{e.preventDefault();const n=k=>$(`[name=${k}]`,f).value.trim();ocupa($('.lj-envia',f),async()=>{
   const r=await rpc('lj_pedir',{d:{tipo:tipo(),nome:n('lj-nome'),whatsapp:n('lj-whats'),area:+n('lj-area')||null,endereco:n('lj-end'),pagamento:n('lj-pag'),troco:n('lj-pag')==='Dinheiro'?n('lj-troco'):'',obs:n('lj-obs'),site:n('lj-site'),itens:cart.map(l=>({op:l.op,qtd:l.qtd}))}});
   cart=[];guarda.por({cart,cod:r.codigo,nome:n('lj-nome'),whats:n('lj-whats'),area:n('lj-area'),end:n('lj-end')});acompanha(r);barrinha();vai(sec)},f)};resumo()}
 const texto=r=>`Olá! Fiz o pedido nº ${r.numero} pelo site:\n${r.itens.map(i=>`• ${i.qtd}x ${i.nome}${i.detalhes.length?' ('+i.detalhes.map(d=>d.nome).join(', ')+')':''}`).join('\n')}\n${r.tipo==='entrega'?'Entrega: '+(r.area||''):'Vou retirar na loja'}\nPagamento: ${r.pagamento}${r.total!=null?'\nTotal: '+brl(r.total)+(r.a_combinar?' + a combinar':''):''}`;
 function acompanha(r){sec.dataset.acompanha='1';const P=[['novo','Recebido'],['preparo','Em preparo'],['saiu',r.tipo==='entrega'?'Saiu para entrega':'Pronto para retirar'],['entregue',r.tipo==='entrega'?'Entregue':'Retirado']],n=P.findIndex(x=>x[0]===r.status),c=r.status==='cancelado';
  sec.innerHTML=`<div class="lj-col"><h2>Pedido ${r.numero}</h2><p class="lj-aberto${c?' nao':''}" role="status">${c?'Pedido cancelado':r.status==='novo'?'A loja recebeu e vai confirmar.':P[n][1]}</p>${c?'':`<ol class="lj-passos">${P.map((x,i)=>`<li class="${i<n?'foi':i===n?'agora':''}">${x[1]}</li>`).join('')}</ol>`}</div>
  <div class="lj-col lj-form"><ul class="lj-lista">${r.itens.map(i=>`<li><div><b>${i.qtd}x ${esc(i.nome)}</b><span>${esc(i.detalhes.map(d=>d.nome).join(', '))}</span></div></li>`).join('')}</ul><p>${r.tipo==='entrega'?'Entrega: '+esc(r.area):'Retirada na loja'}, pagamento em ${esc(r.pagamento)}.</p>${r.total!=null?`<p class="lj-total"><b>Total ${brl(r.total)}${r.a_combinar?' + a combinar':''}</b></p>`:''}${lembrete()}<p class="lj-erro" role="alert" hidden></p>
  ${c?'':`<a class="bt" target="_blank" rel="noopener" href="${esc(zap(texto(r)))}">Avisar no WhatsApp</a>`}<div class="lj-links">${r.status==='novo'?'<button type="button" data-canc>Cancelar pedido</button>':''}<button type="button" data-novo>Fazer outro pedido</button></div></div>`;
  $('[data-novo]',sec).onclick=()=>{clearInterval(timer);delete sec.dataset.acompanha;guarda.por({cod:null});monta();vai(fm)};
  const cb=$('[data-canc]',sec);if(cb)cb.onclick=()=>{if(cb.dataset.certeza)ocupa(cb,async()=>acompanha(await rpc('lj_cancelar',{p_codigo:r.codigo})),sec);else{cb.dataset.certeza=1;cb.textContent='Toque de novo para cancelar'}};
  clearInterval(timer);if(!c&&r.status!=='entregue')timer=setInterval(async()=>{if(document.hidden)return;try{const x=await rpc('lj_acompanhar',{p_codigo:r.codigo});if(x.status!==r.status)acompanha(x)}catch{}},12000);refaz()}
 monta();preco();barrinha();if(g.cod)rpc('lj_acompanhar',{p_codigo:g.cod}).then(r=>{if(['entregue','cancelado'].includes(r.status)&&Date.now()-new Date(r.criado_em)>864e5)return guarda.por({cod:null});acompanha(r);barrinha()}).catch(()=>guarda.por({cod:null}))}

/* ---------- agenda ---------- */
function agenda(){
 const fs=$('fieldset[data-id=serv]',fm),fd=$('fieldset[data-id=dia]',fm),cd=$('[data-dias]',fd);sincroniza(fs,V.servicos.map(s=>({...s,ativo:true})));
 const novo=(id,nome)=>{const f=cria(`<fieldset data-id="${id}" data-nome="${nome}" class="g-${id} lj-fs"><legend>${nome}</legend><div class="ops"></div></fieldset>`);return f};
 const fp=novo('prof','Com quem'),fh=novo('hora','Horário');fd.before(fp);fd.after(fh);fp.hidden=V.equipe.length<2;
 const velho=$('.env [data-envia]',fm),env=$('.env',fm);velho.hidden=true;
 const g=guarda.ler();const dados=cria(`<div class="lj-dados">${campos(g,'<label class="lj-largo">Quer contar mais alguma coisa?<input name="lj-obs" maxlength="300"></label>')}</div>`);env.before(dados);mascara($('[name=lj-whats]',dados));
 env.insertAdjacentHTML('beforeend','<p class="lj-erro" role="alert" hidden></p>');const bt=cria('<button type="submit" class="bt lj-envia">Marcar horário</button>');velho.after(bt);env.insertAdjacentHTML('afterend',lembrete());if(V.aviso)fm.insertAdjacentHTML('afterbegin',`<p class="lj-aviso">${esc(V.aviso)}</p>`);
 $('.env [data-frase]',fm).insertAdjacentHTML('beforebegin','<p class="lj-valor" hidden></p>');
 sec=cria('<section class="lj" id="fechar" aria-label="Seu horário" hidden></section>');fm.closest('section').after(sec);
 const servs=()=>$$('input:checked',fs).map(i=>+i.dataset.id),prof=()=>+($('input:checked',fp)?.dataset.id||0)||null,diaSel=()=>$('input:checked',cd)?.dataset.data;let vez=0,todos=false,dias={};
 const equipe=()=>{const s=servs(),a=prof(),l=V.equipe.filter(p=>!p.servicos.length||s.every(x=>p.servicos.includes(x)));fp.hidden=V.equipe.length<2||!l.length;
  $('.ops',fp).innerHTML=[{id:0,nome:'Quem estiver livre'},...l].map(p=>`<label class="op"><input type="radio" name="prof" value="${esc(p.nome)}" data-id="${p.id}"${(a||0)===p.id?' checked':''}><span>${esc(p.nome)}</span></label>`).join('');if(!$('input:checked',fp))$('input',fp).checked=true};
 const aviso=(cx,t)=>{cx.innerHTML=`<p class="lj-vazio">${t}</p>`};
 function pintaDias(){const q=diaSel(),k=Object.keys(dias).sort(),com=k.filter(d=>dias[d]>0);if(!com.length)return aviso(cd,V.pausado?'A agenda online está pausada. Chame no WhatsApp.':'Nenhum dia livre para essa escolha. Tente outro serviço ou outra pessoa.');
  const l=todos?k:k.slice(0,12);cd.innerHTML=l.map(d=>`<label class="op${dias[d]?'':' fora'}"><input type="radio" name="dia" value="${dia(d)}" data-data="${d}"${dias[d]?'':' disabled'}${d===q&&dias[d]?' checked':''}><span><b>${D3[dt(d).getDay()]}</b><i>${+d.slice(8)}</i></span></label>`).join('')+(todos||k.length<=12?'':'<button type="button" class="lj-maisdias">Ver mais dias</button>');
  const m=$('.lj-maisdias',cd);if(m)m.onclick=()=>{todos=true;pintaDias();refaz()}}
 async function carrega(){const s=servs(),n=++vez;const seg=s.map(id=>V.servicos.find(x=>x.id===id)).filter(Boolean),dur=seg.reduce((a,x)=>a+x.duracao,0),e=$('.lj-valor',fm);e.hidden=!s.length;
  if(s.length){const v=V.precos&&seg.every(x=>x.preco!=null)?brl(seg.reduce((a,x)=>a+Number(x.preco),0))+', ':'';e.textContent=v+(dur>=60?Math.floor(dur/60)+'h'+(dur%60?String(dur%60).padStart(2,'0'):''):dur+' min')+' de atendimento'}
  if(!s.length){dias={};aviso(cd,'Escolha o serviço para ver os dias livres.');aviso($('.ops',fh),'Os horários aparecem depois do dia.');return refaz()}
  cd.classList.add('lj-espera');try{const r=await rpc('lj_dias',{p_servicos:s,p_prof:prof()});if(n!==vez)return;dias=r;pintaDias();await horas()}catch(x){if(n===vez)aviso(cd,esc(x.message))}finally{if(n===vez){cd.classList.remove('lj-espera');refaz()}}}
 async function horas(){const cx=$('.ops',fh),d=diaSel(),n=vez;if(!d)return aviso(cx,'Os horários aparecem depois do dia.');const a=$('input:checked',cx)?.value;cx.classList.add('lj-espera');
  try{const h=await rpc('lj_horarios',{p_servicos:servs(),p_data:d,p_prof:prof()});if(d!==diaSel()||n!==vez)return;h.length?cx.innerHTML=h.map(x=>`<label class="op"><input type="radio" name="hora" value="${x.hora}"${x.hora===a?' checked':''}><span>${x.hora}</span></label>`).join(''):aviso(cx,'Esse dia acabou de lotar. Escolha outro.')}catch(x){aviso(cx,esc(x.message))}finally{cx.classList.remove('lj-espera');refaz()}}
 fm.addEventListener('change',e=>{const id=e.target.closest('fieldset')?.dataset.id;if(id==='serv'){equipe();carrega()}else if(id==='prof')carrega();else if(id==='dia'){vez++;horas()}});
 fm.addEventListener('submit',()=>ocupa(bt,async()=>{const n=k=>$(`[name=${k}]`,fm).value.trim(),h=$('input:checked',fh);if(!servs().length)throw Error('Escolha pelo menos um serviço.');if(!diaSel())throw Error('Escolha o dia.');if(!h)throw Error('Escolha o horário.');
  const det=$$('fieldset[data-id]',fm).filter(f=>!['serv','dia','hora','prof'].includes(f.dataset.id)).map(f=>[f.dataset.nome,$$('input:checked',f).map(i=>i.value).join(', ')]).filter(x=>x[1]).map(x=>x.join(': ')).join(', ');
  try{const r=await rpc('lj_agendar',{d:{servicos:servs(),prof:prof(),data:diaSel(),hora:h.value,nome:n('lj-nome'),whatsapp:n('lj-whats'),obs:n('lj-obs'),detalhes:det,site:n('lj-site')}});guarda.por({cod:r.codigo,nome:n('lj-nome'),whats:n('lj-whats')});acompanha(r);await carrega();vai(sec)}catch(e){if(/ocupado/.test(e.message)){vez++;horas()}throw e}},env));
 function acompanha(r){sec.hidden=false;const c=r.status==='cancelado',T={pendente:'Pedido recebido. O salão vai confirmar.',confirmado:'Horário confirmado.',concluido:'Atendimento concluído.',faltou:'Horário encerrado.',cancelado:'Horário cancelado.'};
  sec.innerHTML=`<div class="lj-col"><h2>${c?'Horário cancelado':'Seu horário'}</h2><p class="lj-quando">${dia(r.data)}<br>${r.hora} às ${r.fim}</p><p class="lj-aberto${c?' nao':''}" role="status">${T[r.status]}</p></div><div class="lj-col lj-form"><p><b>${esc(r.servicos)}</b><br>${r.profissional?'Com '+esc(r.profissional)+'<br>':''}${esc(r.detalhes)}</p>${r.preco!=null?`<p class="lj-total"><b>${brl(r.preco)}</b></p>`:''}<p>Código ${r.codigo}</p>${lembrete()}<p class="lj-erro" role="alert" hidden></p>${c?'':`<a class="bt" target="_blank" rel="noopener" href="${esc(zap(`Olá! Marquei um horário pelo site:\n${r.servicos}\n${dia(r.data)}, às ${r.hora}${r.profissional?'\nCom '+r.profissional:''}${r.detalhes?'\n'+r.detalhes:''}\nCódigo ${r.codigo}`))}">Avisar no WhatsApp</a>`}<div class="lj-links">${r.pode_cancelar?'<button type="button" data-canc>Cancelar horário</button>':''}<button type="button" data-novo>Marcar outro</button></div></div>`;
  $('[data-novo]',sec).onclick=()=>{clearInterval(timer);guarda.por({cod:null});sec.hidden=true;refaz();vai(fm)};
  const cb=$('[data-canc]',sec);if(cb)cb.onclick=()=>{if(cb.dataset.certeza)ocupa(cb,async()=>{acompanha(await rpc('lj_cancelar',{p_codigo:r.codigo}));carrega()},sec);else{cb.dataset.certeza=1;cb.textContent='Toque de novo para cancelar'}};
  clearInterval(timer);if(['pendente','confirmado'].includes(r.status))timer=setInterval(async()=>{if(document.hidden)return;try{const x=await rpc('lj_acompanhar',{p_codigo:r.codigo});if(x.status!==r.status||x.hora!==r.hora||x.data!==r.data)acompanha(x)}catch{}},20000);refaz()}
 equipe();carrega();if(g.cod)rpc('lj_acompanhar',{p_codigo:g.cod}).then(r=>r.data<V.hoje?guarda.por({cod:null}):acompanha(r)).catch(()=>guarda.por({cod:null}))}

addEventListener('DOMContentLoaded',async()=>{fm=$('[data-pedido]');if(!fm)return;try{V=await rpc('lj_vitrine')}catch{return}document.documentElement.classList.add('com-loja');V.tipo==='comida'?comida():agenda();solta();refaz()});
})();
