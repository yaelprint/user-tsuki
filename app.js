'use strict';
const T=[],CATS={frases:['format_quote','Frases'],memes:['mood','Memes'],juegos:['sports_esports','Juegos'],azar:['casino','Azar y grupo'],dia:['home','Día a día'],plata:['payments','Dinero y tiempo'],conv:['swap_horiz','Conversores'],escuela:['school','Escuela']};
const ic=n=>`<span class="material-symbols-outlined" aria-hidden="true">${n}</span>`;
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const rnd=n=>Math.random()*n|0,pick=a=>a[rnd(a.length)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(x,d=2)=>Number.isFinite(x)?x.toLocaleString('es-MX',{maximumFractionDigits:d}):'—';
const store={get(k,d){try{const v=localStorage.getItem('tsd.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('tsd.'+k,JSON.stringify(v))}catch(e){}}};
const add=(c,id,i,n,d,r)=>T.push({c,id,i,n,d,r});
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)}
function copy(t){const no=()=>toast('No se pudo copiar, selecciona el texto');try{navigator.clipboard.writeText(t).then(()=>toast('Copiado'),no)}catch(e){no()}}
function shareRow(el,get){const d=document.createElement('div');d.className='btns';d.innerHTML=`<button class="btn tonal">${ic('content_copy')}Copiar</button><a class="btn text" target="_blank" rel="noopener">${ic('share')}WhatsApp</a>`;
 d.firstChild.onclick=()=>copy(get());d.lastChild.onclick=function(){this.href='https://wa.me/?text='+encodeURIComponent(get())};d.lastChild.href='https://wa.me/';el.append(d)}
/* Formulario: campos [clave, etiqueta, tipo|opciones, valor] */
function form(el,fields,fn,o={}){
 el.innerHTML='<div class="row">'+fields.map(([k,l,t='number',v=''])=>`<label>${l}${Array.isArray(t)?`<select name="${k}">${t.map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('')}</select>`:t==='area'?`<textarea name="${k}">${esc(v)}</textarea>`:`<input name="${k}" type="${t}" value="${esc(v)}" ${t==='number'?'step="any" inputmode="decimal"':''}>`}</label>`).join('')+'</div><div class="out" aria-live="polite"></div>';
 const out=$('.out',el);
 const run=()=>{const v={};fields.forEach(([k,,t='number'])=>{const x=$(`[name="${k}"]`,el).value;v[k]=t==='number'?(x===''?NaN:+x):x});
  let r;try{if(Object.values(v).some(x=>Number.isNaN(x)))throw new Error('Completa todos los números.');r=fn(v)}catch(e){r=e.message}out.textContent=r};
 if(o.btn){const b=document.createElement('div');b.className='btns';b.innerHTML=`<button class="btn filled">${ic('casino')}${o.btn}</button>`;b.firstChild.onclick=run;el.append(b)}
 else el.addEventListener('input',run,{signal:o.signal});
 shareRow(el,()=>out.textContent);run();
}
const calc=(c,id,i,n,d,fields,fn,btn)=>add(c,id,i,n,d,(el,x)=>form(el,fields,fn,{btn,signal:x.signal}));
