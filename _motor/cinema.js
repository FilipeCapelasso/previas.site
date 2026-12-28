/* cinema.js: movimento por atributo. Precisa de gsap, ScrollTrigger e (opcional) Lenis carregados antes.
   data-cine="letras"   título sobe letra a letra
   data-cine="palavras" texto acende palavra a palavra com a rolagem
   data-cine="cortina"  foto/vídeo abre como cortina e assenta
   data-cine="fundo"    profundidade; data-forca="12" (em %)
   data-cine="chega"    entra com peso e freia; data-de="esquerda|direita|cima"
   data-cine="trilho"   galeria presa que anda de lado (filho .fila)
   data-cine="quadros"  vídeo controlado pela rolagem; data-src="q/###.webp" data-total="90" data-tela="3"
                        em pé, para celular: data-src-cel="qc/###.webp" data-total-cel="48"; data-quieto="1" escolhe o quadro parado
   data-cine="ima"      botão que puxa o cursor
   data-cor="#hex" data-tinta="#hex"  a página muda de cor ao entrar nesta seção */
(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const eco=navigator.connection&&navigator.connection.saveData,cel=innerWidth<=860;
function pinta(c,img){if(!img||!img.naturalWidth)return;const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth*d|0,h=c.clientHeight*d|0;if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 const k=Math.max(w/img.naturalWidth,h/img.naturalHeight),a=img.naturalWidth*k,b=img.naturalHeight*k;c.getContext('2d').drawImage(img,(w-a)/2,(h-b)/2,a,b)}
function tela(el){let c=el.querySelector(':scope>canvas:not([class]),:scope>canvas.cine-q');if(!c){c=document.createElement('canvas');c.className='cine-q';c.setAttribute('aria-hidden','true');el.prepend(c)}return c}
/* sem movimento, economia de dados ou biblioteca ausente: tudo parado e legível */
if(calmo||!window.gsap||!window.ScrollTrigger){document.documentElement.classList.add('calmo');
 $$('[data-cine=quadros]').forEach(el=>{const c=tela(el),i=new Image();i.onload=()=>pinta(c,i);const pe=el.dataset.srcCel&&innerWidth/innerHeight<.8,n=el.dataset.quieto||(pe?el.dataset.totalCel:el.dataset.total);i.src=(pe?el.dataset.srcCel:el.dataset.src).replace(/#+/,m=>String(n).padStart(m.length,'0'));addEventListener('resize',()=>pinta(c,i))});return}
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
if(window.Lenis&&matchMedia('(pointer:fine)').matches){const l=new Lenis({lerp:.11,anchors:true});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);window.lenis=l}
const CHEGA='expo.out',ver=(el,s='top 82%')=>({trigger:el,start:s,once:true});
function letras(el){const t=el.textContent.trim();el.setAttribute('aria-label',t);if(!/^H[1-6]$/.test(el.tagName))el.setAttribute('role','text');
 el.innerHTML=t.split(/\s+/).map(p=>`<span aria-hidden="true" style="white-space:nowrap">${[...p].map(c=>`<span class="cine-l"><i>${c.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</i></span>`).join('')}</span>`).join(' ');
 gsap.from($$('i',el),{yPercent:118,duration:.8,ease:CHEGA,stagger:.028,scrollTrigger:ver(el,'top 92%')})}
function palavras(el){const t=el.textContent.trim();el.innerHTML=t.split(/\s+/).map(p=>`<span>${p.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`).join(' ');
 gsap.fromTo($$('span',el),{'--o':.22},{'--o':1,stagger:.1,ease:'none',scrollTrigger:{trigger:el,start:'top 78%',end:'bottom 48%',scrub:true}})}
function cortina(el){const m=el.querySelector('img,video');gsap.timeline({scrollTrigger:ver(el)}).fromTo(el,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.15,ease:'expo.inOut'}).from(m,{scale:1.28,duration:1.5,ease:CHEGA},.25)}
function fundo(el){const f=+el.dataset.forca||12;gsap.fromTo(el,{yPercent:-f},{yPercent:f,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}})}
function chega(el){const de=el.dataset.de||'direita',v=de==='cima'?{y:-innerHeight}:{x:(de==='esquerda'?-1:1)*innerWidth};
 gsap.timeline({scrollTrigger:ver(el,'top 95%')}).from(el,{...v,duration:1.15,ease:'power4.out'}).to(el,{...(de==='cima'?{scaleY:.94,scaleX:1.04}:{rotation:de==='esquerda'?2.4:-2.4}),transformOrigin:'50% 100%',duration:.16,ease:'power2.out'},'-=.42').to(el,{rotation:0,scaleX:1,scaleY:1,duration:.7,ease:'elastic.out(1,.55)'})}
function trilho(el){const f=el.querySelector('.fila');gsap.matchMedia().add('(min-width:861px) and (pointer:fine)',()=>{const d=()=>Math.max(0,f.scrollWidth-el.clientWidth);el.classList.add('preso');
 const t=gsap.to(f,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:el,start:'center center',end:()=>'+='+d(),pin:true,scrub:.6,invalidateOnRefresh:true}});
 const foco=e=>{const r=e.target.getBoundingClientRect();if(r.left<0||r.right>innerWidth){const s=t.scrollTrigger,p=Math.min(1,Math.max(0,(r.left-f.getBoundingClientRect().left)/(d()||1)));el.scrollLeft=0;scrollTo(0,s.start+(s.end-s.start)*p)}};
 el.addEventListener('focusin',foco);return()=>{el.classList.remove('preso');el.removeEventListener('focusin',foco)}})}
/* vídeo na rolagem. Extras: data-src-cel/data-total-cel (versão em pé), data-foco/data-foco-fim (0 a 1: o que manter à vista no corte lateral).
   A página pode ouvir el.addEventListener('quadro',e=>e.detail) => {p, f, em, x, y, w, h} (posição da imagem na tela)
   e definir el.ajuste=(f,i,N)=>desvio vertical (fração da altura da imagem) para o movimento ficar contínuo entre dois quadros; el.zoom=p=>1.1 dá folga para a borda não aparecer. */
function quadros(el){const c=tela(el),cx=c.getContext('2d'),st={p:0};let em,N,url,lista,q,geracao=0,perto=false;
 const escolhe=()=>{const pe=!!el.dataset.srcCel&&innerWidth/innerHeight<.8;if(pe===em)return false;em=pe;geracao++;N=+(pe?el.dataset.totalCel:el.dataset.total);url=pe?el.dataset.srcCel:el.dataset.src;q=[];
  const passo=eco?N-1:cel&&!el.dataset.srcCel?2:1;lista=[];for(let n=1;n<=N;n+=passo)lista.push(n);if(lista.at(-1)!==N)lista.push(N);return true};
 const mais=i=>{for(let k=0;k<lista.length;k++){if(q[i-k])return[q[i-k],i-k];if(q[i+k])return[q[i+k],i+k]}return[]};
 const mostra=()=>{const f=st.p*(lista.length-1),[im,i]=mais(Math.round(f));if(!im)return;const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth*d|0,h=c.clientHeight*d|0;if(!w||!h)return;if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  const iw=im.naturalWidth,ih=im.naturalHeight,k=Math.max(w/iw,h/ih)*(el.zoom?el.zoom(st.p):1),a=iw*k,b=ih*k,f0=+(el.dataset.foco||.5),f1=+(el.dataset.focoFim||el.dataset.foco||.5),fx=em?.5:f0+(f1-f0)*Math.min(1,st.p*8),x=Math.min(0,Math.max(w-a,w/2-a*fx)),y=(h-b)/2;
  cx.clearRect(0,0,w,h);cx.drawImage(im,x,y+(el.ajuste?el.ajuste(f,i,N)*b:0),a,b);el.classList.add('rodando');el.dispatchEvent(new CustomEvent('quadro',{detail:{p:st.p,f,em,x:x/d,y:y/d,w:a/d,h:b/d}}))};
 let pedido=0;const pede=()=>{if(!pedido)pedido=requestAnimationFrame(()=>{pedido=0;mostra()})};
 const carrega=i=>new Promise(ok=>{if(q[i])return ok();const g=geracao,im=new Image();im.onload=()=>{if(g===geracao){q[i]=im;if(Math.abs(i-st.p*(lista.length-1))<9)pede()}ok()};im.onerror=ok;im.src=url.replace(/#+/,m=>String(lista[i]).padStart(m.length,'0'))});
 /* o 1º quadro entra já; o resto só quando a seção estiver perto: primeiro um a cada 8, depois os do meio */
 const tudo=()=>{const g=geracao,o=[];for(const s of[8,4,2,1])for(let i=0;i<lista.length;i+=s)if(!o.includes(i))o.push(i);let k=0;const fila=async()=>{while(k<o.length&&g===geracao)await carrega(o[k++])};for(let n=0;n<6;n++)fila()};
 escolhe();carrega(0).then(mostra);
 const inicia=()=>new IntersectionObserver((e,o)=>{if(!e.some(x=>x.isIntersecting))return;o.disconnect();perto=true;tudo()},{rootMargin:'150% 0px'}).observe(el);document.readyState==='complete'?inicia():addEventListener('load',inicia,{once:true});
 gsap.to(st,{p:1,ease:'none',onUpdate:mostra,scrollTrigger:{trigger:el,start:'top top',end:()=>'+='+innerHeight*(+el.dataset.tela||3),pin:true,scrub:.35,invalidateOnRefresh:true}});
 addEventListener('resize',()=>{if(escolhe()){carrega(0).then(mostra);if(perto)tudo()}mostra()})}
function ima(el){if(!matchMedia('(pointer:fine)').matches)return;const x=gsap.quickTo(el,'x',{duration:.5,ease:'power3'}),y=gsap.quickTo(el,'y',{duration:.5,ease:'power3'});
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.22);y((e.clientY-r.top-r.height/2)*.3)});el.addEventListener('pointerleave',()=>{x(0);y(0)})}
const F={letras,palavras,cortina,fundo,chega,trilho,quadros,ima};
const liga=()=>{$$('[data-cine]').forEach(el=>F[el.dataset.cine]&&F[el.dataset.cine](el));
 $$('[data-cor]').forEach(s=>{const vai=()=>gsap.to(document.body,{backgroundColor:s.dataset.cor,...(s.dataset.tinta?{color:s.dataset.tinta}:{}),duration:.55,overwrite:'auto'});ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onEnter:vai,onEnterBack:vai})});ScrollTrigger.refresh()};
(document.fonts?document.fonts.ready:Promise.resolve()).then(liga);addEventListener('load',()=>ScrollTrigger.refresh());
/* troca de escolha com transição: cinemaTroca(()=>{ ...muda o DOM... }) */
window.cinemaTroca=f=>document.startViewTransition?document.startViewTransition(f):f();
})();
