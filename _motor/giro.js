/* giro.js: objeto que gira 360 graus com a rolagem e também com o dedo.
<canvas data-giro data-src="/loja/c/###.webp" data-total="40" width="900" height="1125"></canvas>   el.giro.vai(0..1) define o giro pela rolagem. */
(()=>{document.querySelectorAll('[data-giro]').forEach(c=>{const D=c.dataset,N=+D.total,x=c.getContext('2d'),q=[],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;let base=0,solto=0,atual=0,ult=-1,raf=0,pega=null,v=0;
const url=i=>D.src.replace('###',String(i+1).padStart(3,'0'));
const perto=i=>{for(let k=0;k<=N/2;k++){const a=(i+k)%N,b=(i-k+N)%N;if(q[a])return a;if(q[b])return b}return -1};
const des=()=>{let i=((Math.round(atual*N)%N)+N)%N;i=perto(i);if(i<0||i===ult)return;ult=i;const m=q[i];if(c.width!==m.naturalWidth){c.width=m.naturalWidth;c.height=m.naturalHeight}x.clearRect(0,0,c.width,c.height);x.drawImage(m,0,0)};
const anda=()=>{raf=0;const alvo=base+solto;atual+=(alvo-atual)*.16;if(!pega&&Math.abs(v)>.0002){solto+=v;v*=.94}des();if(Math.abs(alvo-atual)>.0004||Math.abs(v)>.0002)raf=requestAnimationFrame(anda)};
const acorda=()=>{if(!raf)raf=requestAnimationFrame(anda)};
c.giro={vai(p){base=p;if(calmo)atual=p;acorda()}};
const carrega=i=>new Promise(ok=>{const m=new Image();m.onload=()=>{q[i]=m;ult=-1;des();ok()};m.onerror=ok;m.src=url(i)});
new IntersectionObserver((e,o)=>{if(!e.some(z=>z.isIntersecting))return;o.disconnect();carrega(0).then(async()=>{if(calmo)return;const f=[];for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)if(i&&!f.includes(i))f.push(i);let k=0;await Promise.all([1,2,3,4].map(async()=>{while(k<f.length)await carrega(f[k++])}))})},{rootMargin:'60%'}).observe(c);
c.style.touchAction='pan-y';c.addEventListener('pointerdown',e=>{pega=e.clientX;v=0;c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(pega===null)return;const d=(e.clientX-pega)/(c.clientWidth*1.6);pega=e.clientX;solto+=d;v=d*.6;acorda()});for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>{pega=null;acorda()})})})();
