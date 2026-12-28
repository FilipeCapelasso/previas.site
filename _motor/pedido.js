/* pedido.js: transforma as escolhas em uma mensagem de WhatsApp.
<form data-pedido data-zap="55689..." data-abre="Olá! Quero..."> <fieldset data-nome="Carne"> <input type=radio|checkbox name value> </fieldset> <div data-dias></div> </form>
Links com [data-envia] recebem a mensagem; textos com [data-frase] recebem o resumo. O formulário dispara "pedido" com {valores}. */
(()=>{const f=document.querySelector('[data-pedido]');if(!f)return;
f.querySelectorAll('[data-dias]').forEach(d=>{const S=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],h=new Date();let t='';for(let i=1;i<=7;i++){const x=new Date(h.getFullYear(),h.getMonth(),h.getDate()+i),v=S[x.getDay()]+', '+String(x.getDate()).padStart(2,'0')+'/'+String(x.getMonth()+1).padStart(2,'0');t+=`<label class="op"><input type="radio" name="${d.dataset.dias}" value="${v}"><span><b>${S[x.getDay()].slice(0,3)}</b><i>${x.getDate()}</i></span></label>`}d.innerHTML=t});
const le=()=>{const v={};f.querySelectorAll('fieldset[data-nome]').forEach(s=>{const c=[...s.querySelectorAll('input:checked')],m=c.map(i=>i.value);v[s.dataset.id]={nome:s.dataset.nome,itens:m,nomes:c.map(i=>i.dataset.nome||i.value)}});return v};
const muda=e=>{const v=le(),L=Object.values(v).filter(x=>x.itens.length),t='(Teste pela prévia do site)\n'+f.dataset.abre+'\n'+L.map(x=>`• ${x.nome.replace(/\?$/,'')}: ${x.nomes.join(', ')}`).join('\n');
 document.querySelectorAll('[data-envia]').forEach(a=>a.href='https://wa.me/'+f.dataset.zap+'?text='+encodeURIComponent(t));
 const r=L.map(x=>x.nomes.join(', ')).join(', ');document.querySelectorAll('[data-frase]').forEach(p=>p.textContent=r||p.dataset.frase);
 f.dispatchEvent(new CustomEvent('pedido',{detail:{valores:v,mudou:e&&e.target.closest('fieldset')?.dataset.id,alvo:e&&e.target}}))};
f.addEventListener('change',muda);f.addEventListener('submit',e=>e.preventDefault());window.pedidoAgora=()=>muda();muda();requestAnimationFrame(()=>muda())})();
