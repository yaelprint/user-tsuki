(()=>{
let timers=[],ac=null;
const ctx={every:(ms,f)=>timers.push(setInterval(f,ms)),after:(ms,f)=>timers.push(setTimeout(f,ms)),clear(){timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]},key(f){document.addEventListener('keydown',f,{signal:ac.signal})},get signal(){return ac.signal}};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let favs=store.get('favs',[]);
const find=id=>T.find(t=>t.id===id);
const toolCard=t=>`<a class="tool-card" href="#${t.id}"><span class="material-symbols-outlined c-${t.c}" aria-hidden="true">${t.i}</span><strong>${t.n}</strong></a>`;
let opened=store.get('open',[]);
const section=(k,i,title,l)=>`<details class="cat" data-k="${k}" ${opened.includes(k)?'open':''}><summary>${ic(i)}<span>${title}</span><small>${l.length}</small>${ic('expand_more')}</summary><div class="tools-grid">${l.map(toolCard).join('')}</div></details>`;
document.addEventListener('toggle',e=>{const k=e.target.dataset?.k;if(!k)return;opened=opened.filter(x=>x!==k);if(e.target.open)opened.push(k);store.set('open',opened)},true);
const head=(i,c,n,d)=>`<div class="page-head"><span class="material-symbols-outlined page-icon ${c}" aria-hidden="true">${i}</span><div><h1>${n}</h1><p class="page-desc">${d}</p></div></div>`;
const streak=(()=>{const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),s=store.get('streak',{d:0,n:0});if(s.d!==day){s.n=s.d===day-1?s.n+1:1;s.d=day;store.set('streak',s)}return{n:s.n,day}})();
let navOpen=new Set();
function nav(active,cat){if(cat)navOpen.add(cat);$('#nav').innerHTML=`<a href="#inicio" class="${active==='inicio'?'on':''}">${ic('home')}Inicio</a>`+Object.entries(CATS).map(([k,[i,n]])=>`<details data-n="${k}" ${navOpen.has(k)?'open':''}><summary class="${cat===k?'on':''}">${ic(i)}<span>${n}</span>${ic('expand_more')}</summary><a class="sub${cat===k&&!find(active)?' on':''}" href="#cat-${k}">Ver todo</a>${T.filter(t=>t.c===k).map(t=>`<a class="sub${t.id===active?' on':''}" href="#${t.id}">${t.n}</a>`).join('')}</details>`).join('')}
document.addEventListener('toggle',e=>{const k=e.target.dataset?.n;if(k)e.target.open?navOpen.add(k):navOpen.delete(k)},true);
function home(main){
 const frase=['Hoy es buen día para intentarlo otra vez.','Lo pequeño de hoy suma mucho mañana.','Respira: vas mejor de lo que crees.','Haz espacio para algo que te guste.','Una cosa a la vez también es avanzar.','La luna siempre vuelve a salir.','Sé tan amable contigo como con tus amigos.'][streak.day%7];
 const fv=favs.map(find).filter(Boolean),stat=(i,c,l,v)=>`<div class="stat-card"><span class="material-symbols-outlined ${c}">${i}</span><div><small>${l}</small><div class="stat-value">${v}</div></div></div>`;
 main.innerHTML=head('nightlight','c-frases','Tu día con Tsuki',frase)+`<div class="stats-grid">${stat('apps','c-frases','Funciones',T.length)}${stat('star','c-azar','Favoritos',fv.length)}${stat('local_fire_department','c-memes','Racha',streak.n+(streak.n===1?' día':' días'))}</div>${fv.length?section('favoritos','star','Tus favoritos',fv):''}`+Object.entries(CATS).map(([k,[i,n]])=>section(k,i,n,T.filter(t=>t.c===k))).join('')}
const closeDrawer=()=>{$('#sb').classList.remove('open');$('#scrim').classList.remove('show');$('#scrim').hidden=true};
function route(){
 ctx.clear();ac?.abort();ac=new AbortController();closeDrawer();$('#search-results').hidden=true;
 const h=location.hash.slice(1),main=$('#main'),t=find(h),k=h.startsWith('cat-')&&CATS[h.slice(4)]?h.slice(4):null;
 const top=$('#sb').scrollTop;nav(t?t.id:k?'':'inicio',t?t.c:k);$('#sb').scrollTop=top;
 if(k){const l=T.filter(x=>x.c===k);main.innerHTML=head(CATS[k][0],'c-'+k,CATS[k][1],l.length+' funciones')+`<div class="tools-grid">${l.map(toolCard).join('')}</div>`}
 else if(!t)home(main);
 else{main.innerHTML=head(t.i,'c-'+t.c,t.n,t.d)+'<div class="card" id="tool"></div><div class="btns" style="justify-content:flex-start"><button class="btn tonal" id="fav"></button></div>';
  const fb=$('#fav'),paint=()=>{const on=favs.includes(t.id);fb.innerHTML=ic('star')+(on?'En favoritos':'Favorito');fb.setAttribute('aria-pressed',on);fb.className='btn '+(on?'filled':'tonal')};
  fb.onclick=()=>{favs=favs.includes(t.id)?favs.filter(x=>x!==t.id):[...favs,t.id];store.set('favs',favs);paint()};paint();t.r($('#tool'),ctx)}
 scrollTo(0,0)}
const box=$('#search-results'),q=$('#search');
function search(){const s=norm(q.value.trim());if(!s){box.hidden=true;return}const l=T.filter(t=>norm(t.n+' '+t.d+' '+CATS[t.c][1]).includes(s)).slice(0,30);
 box.innerHTML=l.length?l.map(t=>`<a class="search-item" href="#${t.id}">${ic(t.i)}<span><strong>${t.n}</strong><small>${CATS[t.c][1]}</small></span></a>`).join(''):'<div class="search-empty">Sin resultados</div>';box.hidden=false}
q.addEventListener('input',search);q.addEventListener('focus',search);
q.addEventListener('keydown',e=>{if(e.key==='Enter'){const a=$('a',box);if(a){location.hash=a.hash;q.value='';q.blur();box.hidden=true}}});
box.addEventListener('click',e=>{if(e.target.closest('a')){q.value='';box.hidden=true}});
document.addEventListener('click',e=>{if(!e.target.closest('.search'))box.hidden=true});
$('#mb').onclick=()=>{const open=!$('#sb').classList.contains('open');if(!open)return closeDrawer();$('#sb').classList.add('open');$('#scrim').hidden=false;$('#scrim').classList.add('show')};
$('#scrim').onclick=closeDrawer;
$('#fab').onclick=()=>location.hash=pick(T).id;
const root=document.documentElement,icon=()=>$('#th-icon').textContent=root.dataset.theme==='dark'?'light_mode':'dark_mode';
root.dataset.theme=store.get('theme',null)||root.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');icon();
$('#th').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';store.set('theme',root.dataset.theme);icon()};
new MutationObserver(icon).observe(root,{attributeFilter:['data-theme']});
addEventListener('hashchange',route);
route();
})();
