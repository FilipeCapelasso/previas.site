const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* nome gigante: cada linha ocupa a largura disponível */
const h1=$('.palco h1');
function mede(){if(!h1||h1.dataset.livre)return;const cel=innerWidth<=860,L=h1.parentElement.clientWidth*(cel?+h1.dataset.cel||1:+h1.dataset.larg||1);h1.style.fontSize='100px';const m=Math.max(...$$('span',h1).map(s=>s.offsetWidth));h1.style.fontSize=Math.min(cel?999:+h1.dataset.max||400,100*L/m)+'px'}
mede();addEventListener('resize',mede);document.fonts&&document.fonts.ready.then(()=>{mede();dispatchEvent(new Event('fontes'))});
/* escolhas -> mensagem */
const F=$('#monta-form');
const escolhas=()=>{const o={};$$('fieldset',F).forEach(f=>o[f.dataset.id]=$$('input:checked',f).map(i=>i.value));return o};
function dias(){$$('[data-dias]',F).forEach(b=>{const fecha=(b.dataset.dias||'').split(',').filter(Boolean).map(Number);let d=new Date(),h='';for(let n=0;n<5;){d.setDate(d.getDate()+1);if(fecha.includes(d.getDay())||['25/12','01/01'].includes(d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})))continue;const t=d.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'}).replace('-feira','');h+=`<label><input type="radio" name="dia" value="${t}" ${n?'':'checked'}><span>${t[0].toUpperCase()+t.slice(1)}</span></label>`;n++}b.innerHTML=h})}
function monta(){const o=escolhas();const linhas=$$('fieldset',F).filter(f=>o[f.dataset.id].length).map(f=>f.dataset.rot+': '+o[f.dataset.id].join(', '));
 $('#rec-t').textContent=linhas.join('\n');
 $('#rec-b').href='https://wa.me/'+LOJA.zap+'?text='+encodeURIComponent('(Teste pela prévia do site)\n'+LOJA.abre+'\n'+linhas.join('\n'));
 dispatchEvent(new CustomEvent('escolha',{detail:o}))}
dias();F.addEventListener('change',monta);F.addEventListener('submit',e=>e.preventDefault());
/* barra do celular some no topo e enquanto a pessoa está escolhendo */
const ba=$('.barra'),ve={};for(const s of ['.palco','#monta-form'])new IntersectionObserver(e=>{ve[s]=e[e.length-1].isIntersecting;ba.classList.toggle('on',!ve['.palco']&&!ve['#monta-form'])}).observe($(s));
