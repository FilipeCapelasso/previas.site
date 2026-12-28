/* relevo.js: dá profundidade a uma foto real. A câmera anda dentro dela com o dedo, o mouse e a rolagem.
<figure data-relevo data-prof="/loja/foto-p.webp" data-forca="3" data-avanca=".5" data-foco="50 50" data-centro="50 45" data-rola="sai|passa" data-calor="1" data-agua="1"><img src="/loja/foto.webp" alt=""></figure>
Sem WebGL ou com "reduzir movimento", a foto normal fica no lugar. el.relevo.z (0 a 1) aceita comando da página com data-rola="mao". */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const V='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;varying vec2 v;uniform sampler2D i,p;uniform vec2 r,t,foco,ce,off;uniform float z,tp,calor,agua;uniform vec3 g[6];
void main(){float s=max(r.x/t.x,r.y/t.y);vec2 vis=r/(t*s),u=v*vis+(1.-vis)*foco;u=ce+(u-ce)*.94;
 if(calor>0.){float k=calor*(1.-v.y)*.0045;u+=k*vec2(sin(v.y*46.-tp*5.+sin(v.x*17.)*2.),cos(v.x*31.+tp*3.4));}
 float br=0.;if(agua>0.){vec2 q=v*vec2(r.x/r.y,1.);for(int n=0;n<6;n++){float id=tp-g[n].z;if(id>0.&&id<5.){vec2 d=q-g[n].xy*vec2(r.x/r.y,1.);float l=length(d),o=id*.32,e=exp(-pow((l-o)*9.,2.))*exp(-id*.9);float w=sin((l-o)*60.)*e;u+=normalize(d+1e-5)*w*.011*agua;br+=w*.1;}}
  u+=agua*.0012*vec2(sin(v.y*28.+tp*1.3),cos(v.x*24.+tp*1.1));}
 vec2 q=u;for(int n=0;n<5;n++){float d=texture2D(p,q).r;q=ce+(u-ce)/(1.+z*(.12+d*.55))-off*(d-.45);}
 q=clamp(q,vec2(.001),vec2(.999));gl_FragColor=vec4(texture2D(i,q).rgb+br,1.);}`;
const img=u=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=u});
const par=(s,d)=>(s||d).split(' ').map(n=>n/100);
async function liga(el){const f=el.querySelector('img');if(!f)return;try{await f.decode()}catch(e){}
 const d=await img(el.dataset.prof),c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';
 const G=c.getContext('webgl',{antialias:false,powerPreference:'low-power'});if(!G)return;
 const pr=G.createProgram();for(const[t,s]of[[G.VERTEX_SHADER,V],[G.FRAGMENT_SHADER,F]]){const h=G.createShader(t);G.shaderSource(h,s);G.compileShader(h);if(!G.getShaderParameter(h,G.COMPILE_STATUS)){console.warn(G.getShaderInfoLog(h));return}G.attachShader(pr,h)}
 G.linkProgram(pr);G.useProgram(pr);G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW);const a=G.getAttribLocation(pr,'a');G.enableVertexAttribArray(a);G.vertexAttribPointer(a,2,G.FLOAT,false,0,0);
 G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,true);const tex=(n,m)=>{G.activeTexture(G.TEXTURE0+n);G.bindTexture(G.TEXTURE_2D,G.createTexture());G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,m);for(const[k,v]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,k,v)};
 tex(0,f);tex(1,d);const U=n=>G.getUniformLocation(pr,n),L={};for(const n of['i','p','r','t','foco','ce','off','z','tp','calor','agua'])L[n]=U(n);const Lg=[0,1,2,3,4,5].map(n=>U(`g[${n}]`));G.uniform1i(L.i,0);G.uniform1i(L.p,1);G.uniform2f(L.t,f.naturalWidth,f.naturalHeight);
 const D=el.dataset,[fx,fy]=par(innerWidth<=760&&D.focoCel||D.foco,'50 50'),[cx,cy]=par(D.centro,'50 50'),forca=(+D.forca||3)/100,av=+(D.avanca??.4),calor=+D.calor||0,agua=+D.agua||0;
 G.uniform2f(L.foco,fx,1-fy);G.uniform2f(L.ce,cx,1-cy);G.uniform1f(L.calor,calor);G.uniform1f(L.agua,agua);
 const R=el.relevo={z:0,x:0,y:0},go=[...Array(6)].map(()=>[0,0,-99]);let k=0,ax=0,ay=0,az=0,vis=false,raf=0,t0=performance.now();
 if(getComputedStyle(el).position==='static')el.style.position='relative';f.after(c);
 const mede=()=>{const e=Math.min(devicePixelRatio||1,1.6),w=c.clientWidth*e|0,h=c.clientHeight*e|0;if(c.width!==w||c.height!==h){c.width=w;c.height=h;G.viewport(0,0,w,h);G.uniform2f(L.r,w,h)}};
 const fino=matchMedia('(pointer:fine)').matches;if(fino)addEventListener('pointermove',e=>{R.x=e.clientX/innerWidth*2-1;R.y=e.clientY/innerHeight*2-1},{passive:true});
 const pinga=(x,y)=>{go[k=(k+1)%6]=[x,y,(performance.now()-t0)/1000]};R.pinga=pinga;
 if(agua){let u=0;el.addEventListener('pointermove',e=>{const n=performance.now();if(n-u<260)return;u=n;const b=c.getBoundingClientRect();pinga((e.clientX-b.left)/b.width,1-(e.clientY-b.top)/b.height)},{passive:true});el.addEventListener('pointerdown',e=>{const b=c.getBoundingClientRect();pinga((e.clientX-b.left)/b.width,1-(e.clientY-b.top)/b.height)});setInterval(()=>vis&&pinga(.2+Math.random()*.6,.15+Math.random()*.4),2600)}
 const quadro=()=>{raf=0;if(!vis)return;const t=(performance.now()-t0)/1000;mede();ax+=((R.x+(fino?.25:.9)*Math.sin(t*.42))-ax)*.05;ay+=((R.y+(fino?.2:.6)*Math.cos(t*.35))-ay)*.05;az+=(R.z-az)*.14;
  G.uniform2f(L.off,ax*forca,-ay*forca*.6);G.uniform1f(L.z,az*av);G.uniform1f(L.tp,t);if(agua)go.forEach((g,n)=>G.uniform3f(Lg[n],...g));G.drawArrays(G.TRIANGLES,0,3);raf=requestAnimationFrame(quadro)};
 const rola=()=>{const m=D.rola||'sai';if(m==='mao')return;const b=el.getBoundingClientRect();R.z=Math.min(1,Math.max(0,m==='sai'?-b.top/b.height:(innerHeight-b.top)/(innerHeight+b.height)))};
 addEventListener('scroll',rola,{passive:true});rola();az=R.z;c.addEventListener('webglcontextlost',()=>c.remove());
 new IntersectionObserver(e=>{vis=e.at(-1).isIntersecting;if(vis&&!raf)quadro()},{rootMargin:'80px'}).observe(el);el.classList.add('vivo')}
const perto=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){perto.unobserve(x.target);liga(x.target).catch(()=>{})}}),{rootMargin:'70% 0px'});
document.querySelectorAll('[data-relevo]').forEach(e=>perto.observe(e))})();
