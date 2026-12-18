const G=(id,i,n,d,r)=>add('juegos',id,i,n,d,r);
const best=(k,v,low)=>{const b=store.get('best.'+k,null);if(v!=null&&(b==null||(low?v<b:v>b))){store.set('best.'+k,v);return v}return b};
function shell(el,extra=''){el.innerHTML=`<p class="center" role="status"></p>${extra}<div class="board"></div><div class="btns"><button class="btn filled">${ic('refresh')}Nuevo juego</button></div>`;return {msg:t=>$('p',el).textContent=t,b:$('.board',el),again:$('.btns .btn',el)}}
function grid(b,cols,n,click){b.style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;b.innerHTML='';return Array.from({length:n},(_,i)=>{const c=document.createElement('button');c.className='cell';c.setAttribute('aria-label','Casilla '+(i+1));c.onclick=()=>click(i);b.append(c);return c})}
const btns=(host,list,fn)=>{const d=document.createElement('div');d.className='btns';list.forEach(t=>{const b=document.createElement('button');b.className='btn tonal';b.textContent=t;b.onclick=()=>fn(t);d.append(b)});host.append(d);return d};
/* Gato y Conecta 4 */
function lineGame(W_,H,need,drop,cpu){return el=>{const u=shell(el);const start=()=>{const s=Array(W_*H).fill(''),me=['✕','◯'];let t=0,end=false;
 const wins=(p,i)=>{const x=i%W_,y=i/W_|0;return [[1,0],[0,1],[1,1],[1,-1]].some(([dx,dy])=>{let n=1;for(const d of[1,-1])for(let k=1;;k++){const a=x+dx*k*d,b=y+dy*k*d;if(a<0||b<0||a>=W_||b>=H||s[b*W_+a]!==p)break;n++}return n>=need})};
 const free=i=>{if(!drop)return s[i]?-1:i;for(let y=H-1;y>=0;y--){const j=y*W_+i%W_;if(!s[j])return j}return -1};
 const put=i=>{const j=free(i);if(j<0||end)return;const p=me[t];s[j]=p;cells[j].innerHTML=ic(t?'radio_button_unchecked':'close');cells[j].classList.toggle('on',t===1);
  if(wins(p,j)){end=true;u.msg(cpu&&t?'Ganó la máquina':'¡Ganó '+p+'!')}else if(s.every(Boolean)){end=true;u.msg('Empate')}else{t=1-t;u.msg('Turno de '+me[t]);if(cpu&&t)ai()}};
 const ai=()=>{const moves=[...new Set(s.map((_,i)=>free(i)).filter(i=>i>=0))];const tryP=p=>moves.find(j=>{s[j]=p;const w=wins(p,j);s[j]='';return w});
  let m=tryP('◯');if(m===undefined)m=tryP('✕');if(m===undefined){const c=moves.sort((a,b)=>Math.abs(a%W_-(W_-1)/2)-Math.abs(b%W_-(W_-1)/2));m=Math.random()<.6?c[0]:pick(c)}put(m)};
 const cells=grid(u.b,W_,W_*H,i=>{if(!(cpu&&t))put(i)});u.msg('Turno de ✕')};u.again.onclick=start;start()}}
G('gato','grid_3x3','Gato contra la máquina','Tres en línea.',lineGame(3,3,3,false,true));
G('gato-2','close','Gato para dos','Por turnos en el mismo celular.',lineGame(3,3,3,false,false));
G('cuatro','apps','Conecta 4 contra la máquina','Alinea cuatro fichas.',lineGame(7,6,4,true,true));
G('cuatro-2','blur_on','Conecta 4 para dos','Alinea cuatro fichas.',lineGame(7,6,4,true,false));
G('gomoku','grid_on','Cinco en línea','Tablero de 9×9, para dos.',lineGame(9,9,5,false,false));
/* Memorama */
function memo(cols,pairs,set){return (el,ctx)=>{const u=shell(el);const start=()=>{ctx.clear();const d=shuffle([...set].slice(0,pairs).flatMap(x=>[x,x]));let open=[],found=0,tries=0;
 const cells=grid(u.b,cols,pairs*2,i=>{if(open.length>1||open.includes(i)||cells[i].classList.contains('ok'))return;cells[i].innerHTML=ic(d[i]);open.push(i);if(open.length<2)return;tries++;const[a,b]=open;
  if(d[a]===d[b]){cells[a].classList.add('ok');cells[b].classList.add('ok');open=[];if(++found===pairs)u.msg(`¡Completo en ${tries} intentos! Récord: ${best('memo'+pairs+[...set][0],tries,true)}`);else u.msg('Intentos: '+tries)}
  else ctx.after(700,()=>{cells[a].textContent=cells[b].textContent='';open=[];u.msg('Intentos: '+tries)})});u.msg('Encuentra las parejas')};u.again.onclick=start;start()}}
const EM=['pets','cruelty_free','raven','flutter_dash','bug_report','phishing','emoji_nature','forest','star','favorite','bolt','anchor','rocket_launch','music_note','sunny','dark_mode','eco','diamond'];
G('memorama','extension','Memorama de animales','8 parejas.',memo(4,8,EM));
G('memorama-xl','dashboard','Memorama grande','18 parejas.',memo(6,18,EM));
G('memorama-comida','fastfood','Memorama de comida','8 parejas.',memo(4,8,['local_pizza','icecream','cake','coffee','egg','set_meal','ramen_dining','cookie']));
/* Culebrita */
function snake(wrap,speed){return (el,ctx)=>{el.innerHTML='<p class="center" role="status"></p><canvas width="360" height="360" aria-label="Tablero"></canvas><div class="btns"><button class="btn tonal" data-d="0,-1" aria-label="Arriba">'+ic('keyboard_arrow_up')+'</button></div><div class="btns"><button class="btn tonal" data-d="-1,0" aria-label="Izquierda">'+ic('keyboard_arrow_left')+'</button><button class="btn tonal" data-d="0,1" aria-label="Abajo">'+ic('keyboard_arrow_down')+'</button><button class="btn tonal" data-d="1,0" aria-label="Derecha">'+ic('keyboard_arrow_right')+'</button></div><div class="btns"><button class="btn filled">'+ic('play_arrow')+'Empezar</button></div>';
 const x=$('canvas',el).getContext('2d');let s,d,nd,f,run=false,score=0;
 const food=()=>{do f=[rnd(18),rnd(18)];while(s.some(p=>p[0]===f[0]&&p[1]===f[1]))};
 const draw=()=>{x.fillStyle='#1d1b20';x.fillRect(0,0,360,360);x.fillStyle='#ff5c93';x.fillRect(f[0]*20+3,f[1]*20+3,14,14);x.fillStyle='#d0bcff';s.forEach(p=>x.fillRect(p[0]*20+1,p[1]*20+1,18,18));$('p',el).textContent=`Puntos: ${score} · Récord: ${best('snake'+wrap+speed,null)??0}`};
 const reset=()=>{s=[[5,9],[4,9],[3,9]];d=nd=[1,0];score=0;food();draw()};
 const turn=(a,b)=>{if(a!==-d[0]||b!==-d[1])nd=[a,b]};
 $$('[data-d]',el).forEach(b=>b.onclick=()=>turn(...b.dataset.d.split(',').map(Number)));
 ctx.key(e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();turn(...m)}});
 $('.btns:last-child button',el).onclick=()=>{reset();run=true};
 ctx.every(speed,()=>{if(!run)return;d=nd;let h=[s[0][0]+d[0],s[0][1]+d[1]];if(wrap)h=h.map(v=>(v+18)%18);const eat=h[0]===f[0]&&h[1]===f[1];
  if(h.some(v=>v<0||v>17)||(eat?s:s.slice(0,-1)).some(p=>p[0]===h[0]&&p[1]===h[1])){run=false;toast('Fin del juego: '+score);return}
  s.unshift(h);if(eat){score++;best('snake'+wrap+speed,score);food()}else s.pop();draw()});reset()}}
G('culebrita','gesture','Culebrita','Choca con las paredes.',snake(false,140));
G('culebrita-libre','all_inclusive','Culebrita sin paredes','Cruza de lado a lado.',snake(true,140));
G('culebrita-turbo','bolt','Culebrita turbo','Muy rápida.',snake(false,80));
/* 2048 */
function g2048(N){return (el,ctx)=>{const u=shell(el);let s,score,over;
 const spawn=()=>{const e=s.flatMap((v,i)=>v?[]:[i]);if(e.length)s[pick(e)]=Math.random()<.9?2:4};
 const draw=()=>{cells.forEach((c,i)=>{c.textContent=s[i]||'';c.classList.toggle('on',s[i]>=16)});u.msg(over?'Sin movimientos. Puntos: '+score:`Puntos: ${score} · Récord: ${best('2048-'+N,score)??0}`)};
 const slide=(st,dir)=>{let gain=0;const out=[...st];for(let a=0;a<N;a++){const idx=Array.from({length:N},(_,b)=>{const k=dir%2?N-1-b:b;return dir<2?a*N+k:k*N+a});const v=idx.map(i=>st[i]).filter(Boolean),r=[];for(let i=0;i<v.length;i++){if(v[i]===v[i+1]){r.push(v[i]*2);gain+=v[i]*2;i++}else r.push(v[i])}idx.forEach((i,k)=>out[i]=r[k]||0)}return{out,gain,moved:out.some((v,i)=>v!==st[i])}};
 const move=dir=>{if(over)return;const m=slide(s,dir);if(!m.moved)return;s=m.out;score+=m.gain;spawn();over=[0,1,2,3].every(d=>!slide(s,d).moved);draw()};
 const cells=grid(u.b,N,N*N,()=>{});
 const pad=btns(el,['Izquierda','Arriba','Abajo','Derecha'],t=>move({Izquierda:0,Derecha:1,Arriba:2,Abajo:3}[t]));$$('button',pad).forEach((b,k)=>{b.setAttribute('aria-label',b.textContent);b.innerHTML=ic(['arrow_back','arrow_upward','arrow_downward','arrow_forward'][k])});u.b.after(pad);
 ctx.key(e=>{const m={ArrowLeft:0,ArrowRight:1,ArrowUp:2,ArrowDown:3}[e.key];if(m!==undefined){e.preventDefault();move(m)}});
 const start=()=>{s=Array(N*N).fill(0);score=0;over=false;spawn();spawn();draw()};u.again.onclick=start;start()}}
G('2048','calculate','2048','Junta números iguales.',g2048(4));
G('2048-grande','view_module','2048 grande','Tablero de 5×5.',g2048(5));
/* Buscaminas */
function mines(W_,H,M){return el=>{const u=shell(el);let flag=false;const t=btns(el,['Poner banderas: no'],()=>{flag=!flag;$('button',t).innerHTML=ic('flag')+'Poner banderas: '+(flag?'sí':'no')});$('button',t).innerHTML=ic('flag')+'Poner banderas: no';u.b.before(t);
 const start=()=>{let bombs=null,end=false,left=W_*H-M;const open=new Set();
 const near=i=>{const r=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const x=i%W_+a,y=(i/W_|0)+b;if((a||b)&&x>=0&&y>=0&&x<W_&&y<H)r.push(y*W_+x)}return r};
 const reveal=i=>{if(open.has(i)||cells[i].dataset.f)return;open.add(i);const n=near(i).filter(j=>bombs.has(j)).length;cells[i].textContent=n||'';cells[i].classList.add('off');left--;if(!n)near(i).forEach(reveal)};
 const cells=grid(u.b,W_,W_*H,i=>{if(end||open.has(i))return;const c=cells[i];if(flag){c.dataset.f=c.dataset.f?'':'1';c.innerHTML=c.dataset.f?ic('flag'):'';return}if(c.dataset.f)return;
  if(!bombs){const safe=[i,...near(i)];bombs=new Set(shuffle([...Array(W_*H).keys()].filter(j=>!safe.includes(j))).slice(0,M))}
  if(bombs.has(i)){end=true;bombs.forEach(j=>cells[j].innerHTML=ic('bomb'));u.msg('¡Boom! Pisaste una mina');return}reveal(i);if(!left){end=true;u.msg('¡Campo despejado!')}});u.msg(M+' minas escondidas')};u.again.onclick=start;start()}}
G('buscaminas','flag','Buscaminas fácil','8×8 con 10 minas.',mines(8,8,10));
G('buscaminas-dificil','dangerous','Buscaminas difícil','10×12 con 25 minas.',mines(10,12,25));
/* Palabras */
const WORDS='abeja amigo arbol avion barco bosque brazo bruja cabra campo carta cielo cinta clavo cobre coche conejo dardo dulce fresa fuego ganso gatos globo golpe hielo hoja huevo jugar lago lapiz leche libro limon llave lluvia mango mapa metro monte mosca museo nieve noche nube pacto padre papel parque perro piano piedra plata playa pluma plaza puente queso radio reloj rueda salsa silla sopa suelo tigre torre trigo verde viaje vidrio'.split(' ');
function hangman(list,hint){return (el,ctx)=>{const u=shell(el,'<div class="big"></div>');let w,used,fails;
 const paint=()=>{const shown=[...w].map(c=>used.has(c)?c:'_').join(' ');$('.big',el).textContent=shown.toUpperCase();const win=!shown.includes('_');u.msg(win?'¡Ganaste!':fails>=6?'Era: '+w.toUpperCase():`${hint} · Vidas: ${6-fails}`)};
 const press=c=>{if(fails>=6||used.has(c)||[...w].every(x=>used.has(x)))return;used.add(c);const b=cells['abcdefghijklmnñopqrstuvwxyz'.indexOf(c)];b.classList.add(w.includes(c)?'ok':'off');if(!w.includes(c))fails++;paint()};
 let cells;const start=()=>{w=pick(list);used=new Set();fails=0;cells=grid(u.b,7,27,i=>press('abcdefghijklmnñopqrstuvwxyz'[i]));cells.forEach((c,i)=>{c.textContent='abcdefghijklmnñopqrstuvwxyz'[i];c.setAttribute('aria-label',c.textContent)});paint()};u.again.onclick=start;start()}}
G('ahorcado','abc','Ahorcado','Adivina la palabra (sin acentos).',hangman(WORDS,'Palabra'));
G('ahorcado-animales','pets','Ahorcado de animales','Solo animales.',hangman('jirafa elefante tortuga pinguino ardilla ballena mariposa cocodrilo murcielago flamenco ajolote armadillo delfin canguro'.split(' '),'Animal'));
G('wordle','spellcheck','Palabra secreta','Cinco letras, seis intentos.',el=>{const u=shell(el,'<label>Tu intento<input maxlength="5" autocomplete="off"></label><div class="btns"><button class="btn tonal">Probar</button></div>');const five=WORDS.filter(w=>w.length===5),inp=$('input',el);let w,n,cells;
 const start=()=>{w=pick(five);n=0;cells=grid(u.b,5,30,()=>{});inp.value='';u.msg('Verde: en su lugar. Amarillo: está en otro.')};
 const go=()=>{const g=inp.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300\u0301]/g,'').normalize('NFC');if(n>5)return;if(!/^[a-zñ]{5}$/.test(g))return u.msg('Escribe 5 letras.');const rest=[...w].filter((c,i)=>g[i]!==c);
  [...g].forEach((c,i)=>{const cell=cells[n*5+i];cell.textContent=c.toUpperCase();if(w[i]===c)cell.classList.add('ok');else if(rest.includes(c)){cell.classList.add('mid');rest.splice(rest.indexOf(c),1)}else cell.classList.add('off')});
  n++;inp.value='';if(g===w){u.msg(`¡Lo lograste en ${n}!`);n=9}else if(n===6){u.msg('Era: '+w.toUpperCase());n=9}else u.msg('Te quedan '+(6-n))};
 $('label+.btns button',el).onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};u.again.onclick=start;start()});
/* Preguntas con respuesta escrita u opciones */
function quiz(gen,total=10){return el=>{const u=shell(el,'<div class="out"></div><div class="opts"></div>');u.b.remove();let i,ok,qs;
 const next=()=>{if(i>=qs.length){$('.out',el).textContent=`Resultado: ${ok} de ${qs.length}`;$('.opts',el).innerHTML='';return}const[q,ans,...wrong]=qs[i];$('.out',el).textContent=q;u.msg(`Pregunta ${i+1} de ${qs.length} · Aciertos ${ok}`);$('.opts',el).innerHTML='';
  btns($('.opts',el),shuffle([ans,...wrong]),t=>{if(t===ans){ok++;toast('Correcto')}else toast('Era: '+ans);i++;next()})};
 const start=()=>{qs=gen(total);i=ok=0;next()};u.again.onclick=start;start()}}
const bank=s=>n=>shuffle(s.split(';').map(q=>q.split('|'))).slice(0,n);
const math=(op)=>n=>Array.from({length:n},()=>{const o=op||pick(['+','−','×']);let a=2+rnd(o==='×'||o==='÷'?11:80),b=2+rnd(o==='×'||o==='÷'?11:80),r;if(o==='+')r=a+b;else if(o==='−'){if(b>a)[a,b]=[b,a];r=a-b}else if(o==='×')r=a*b;else{r=a;a=a*b}const w=new Set();while(w.size<3){const x=r+pick([-10,-3,-2,-1,1,2,3,10]);if(x>=0&&x!==r)w.add(x)}return[`${a} ${o} ${b} = ?`,String(r),...[...w].map(String)]});
G('trivia','quiz','Trivia general','Diez preguntas.',quiz(bank('¿Cuántos días tiene un año bisiesto?|366|365|364;¿Cuál es el océano más grande?|Pacífico|Atlántico|Índico;¿Cuántos lados tiene un hexágono?|6|5|8;¿Qué gas respiramos para vivir?|Oxígeno|Helio|Metano;¿Quién escribió Don Quijote?|Cervantes|Lope de Vega|Quevedo;¿Cuántos jugadores de un equipo de fútbol hay en cancha?|11|9|12;¿De qué color resulta mezclar azul y amarillo?|Verde|Naranja|Morado;¿Cuál es la moneda de Japón?|Yen|Won|Yuan;¿Cuántos minutos tiene un día?|1440|1240|2400;¿Qué instrumento tiene 88 teclas?|Piano|Acordeón|Órgano de boca;¿En qué año llegó Colón a América?|1492|1521|1810')));
G('trivia-ciencia','science','Trivia de ciencia','Naturaleza y espacio.',quiz(bank('¿Planeta más cercano al Sol?|Mercurio|Venus|Marte;¿Fórmula del agua?|H₂O|CO₂|O₂;¿Órgano que bombea sangre?|Corazón|Hígado|Riñón;¿Planeta más grande?|Júpiter|Saturno|Neptuno;¿Cuántos huesos tiene un adulto, aproximadamente?|206|106|306;¿Qué absorben las plantas en la fotosíntesis?|Dióxido de carbono|Nitrógeno puro|Helio;¿Símbolo del oro?|Au|Ag|Or;¿A cuántos grados hierve el agua al nivel del mar?|100|90|120;¿Animal más grande conocido?|Ballena azul|Elefante|Tiburón ballena;¿Qué fuerza nos mantiene en el suelo?|Gravedad|Magnetismo|Fricción;¿Cuántas patas tiene una araña?|8|6|10')));
G('trivia-geo','public','Trivia de geografía','Capitales y más.',quiz(bank('Capital de Canadá|Ottawa|Toronto|Vancouver;Capital de Australia|Canberra|Sídney|Melbourne;Capital de Perú|Lima|Cusco|Quito;Capital de Colombia|Bogotá|Medellín|Caracas;Capital de Japón|Tokio|Kioto|Osaka;Capital de Egipto|El Cairo|Alejandría|Luxor;Capital de Brasil|Brasilia|Río de Janeiro|São Paulo;Capital de Italia|Roma|Milán|Venecia;Capital de Jalisco|Guadalajara|Morelia|Colima;Capital de Yucatán|Mérida|Cancún|Campeche;Capital de Turquía|Ankara|Estambul|Izmir')));
G('trivia-mexico','flag_circle','Trivia de México','¿Cuánto sabes?',quiz(bank('¿Cuántas entidades federativas tiene México?|32|30|34;¿Año en que inició la Independencia?|1810|1821|1910;¿Año en que inició la Revolución?|1910|1810|1917;¿Qué ave aparece en el escudo?|Águila|Quetzal|Cóndor;¿Montaña más alta de México?|Pico de Orizaba|Popocatépetl|Nevado de Toluca;¿Qué animal es el ajolote?|Anfibio|Pez|Reptil;¿Ingrediente principal del guacamole?|Aguacate|Calabaza|Chícharo;¿Dónde está Chichén Itzá?|Yucatán|Oaxaca|Chiapas;¿Planta del tequila?|Agave azul|Nopal|Caña;¿Qué se celebra el 16 de septiembre?|Independencia|Revolución|Constitución')));
const iconQuiz=el=>{quiz(n=>shuffle([['water_drop pets','Llover a cántaros','Arca de Noé','Veterinaria'],['schedule payments','El tiempo es oro','Banco cerrado','Reloj caro'],['phishing water bedtime','Camarón que se duerme','Pesca nocturna','Día de playa'],['redeem dentistry','A caballo regalado','Dentista rural','Feria'],['lock bug_report','En boca cerrada no entran moscas','Secreto','Picnic'],['flutter_dash front_hand','Más vale pájaro en mano','Aviario','Cazador'],['mode_heat local_fire_department','Donde hay humo hay fuego','Carne asada','Bomberos'],['park redo','Árbol que nace torcido','Carpintería','Bosque']]).slice(0,n),8)(el);
 const o=$('.out',el),paint=()=>{if(/^[a-z_ ]+$/.test(o.textContent)&&!o.firstElementChild)o.innerHTML=o.textContent.split(' ').map(ic).join(' ')};const mo=new MutationObserver(paint);mo.observe(o,{childList:true});paint()};
G('emojis','category','Adivina con iconos','¿Qué expresión es?',iconQuiz);
G('mate','add_circle','Cálculo mental','Sumas, restas y multiplicaciones.',quiz(math()));
G('sumas','add','Sumas','Para practicar.',quiz(math('+')));
G('restas','remove','Restas','Para practicar.',quiz(math('−')));
G('tablas','close','Tablas de multiplicar','Para practicar.',quiz(math('×')));
G('divisiones','percent','Divisiones','Exactas.',quiz(math('÷')));
/* Habilidad */
G('adivina','target','Adivina el número','Del 1 al 100.',el=>{const u=shell(el,'<label>Tu número<input type="number" inputmode="numeric"></label><div class="btns"><button class="btn tonal">Probar</button></div>');u.b.remove();let s,n;const inp=$('input',el);const start=()=>{s=1+rnd(100);n=0;inp.value='';u.msg('Pensé un número del 1 al 100')};
 $('label+.btns button',el).onclick=()=>{const g=+inp.value;if(!inp.value)return;n++;u.msg(g===s?`¡Sí! En ${n} intentos`:g<s?'Más alto':'Más bajo');inp.value=''};inp.onkeydown=e=>{if(e.key==='Enter')$('label+.btns button',el).click()};u.again.onclick=start;start()});
function rps(opts,beats){const I={Piedra:'landslide',Papel:'description',Tijera:'content_cut',Lagarto:'pets',Spock:'front_hand'};return el=>{const u=shell(el,'<div class="big"></div><div class="opts"></div>');u.b.remove();let a,b;const big=$('.big',el);const start=()=>{a=b=0;big.innerHTML=ic('help');u.msg('Elige')};
 const d=btns($('.opts',el),opts,me=>{const it=pick(opts);let r='Empate';if(me!==it){if(beats[me].includes(it)){a++;r='Ganaste'}else{b++;r='Perdiste'}}big.innerHTML=ic(I[me])+' vs '+ic(I[it]);u.msg(`${r}: ${me} contra ${it} · Tú ${a}, máquina ${b}`)});$$('button',d).forEach(x=>x.innerHTML=ic(I[x.textContent])+x.textContent);u.again.onclick=start;start()}}
G('piedra','front_hand','Piedra, papel o tijera','Contra la máquina.',rps(['Piedra','Papel','Tijera'],{Piedra:['Tijera'],Papel:['Piedra'],Tijera:['Papel']}));
G('lagarto','raven','Lagarto Spock','La versión extendida.',rps(['Piedra','Papel','Tijera','Lagarto','Spock'],{Piedra:['Tijera','Lagarto'],Papel:['Piedra','Spock'],Tijera:['Papel','Lagarto'],Lagarto:['Papel','Spock'],Spock:['Tijera','Piedra']}));
G('reflejos','traffic','Prueba de reflejos','Toca cuando se ponga verde.',(el,ctx)=>{const u=shell(el);let st=0,t0;const c=grid(u.b,1,1,()=>{if(st===1){ctx.clear();st=0;c.textContent='Muy pronto. Toca para repetir';c.className='cell'}else if(st===2){const ms=Math.round(performance.now()-t0);st=0;c.className='cell';c.textContent=ms+' ms';u.msg('Mejor: '+best('reflex',ms,true)+' ms')}else go()})[0];
 const go=()=>{ctx.clear();st=1;c.className='cell';c.textContent='Espera…';ctx.after(1200+rnd(2500),()=>{st=2;t0=performance.now();c.className='cell ok';c.textContent='¡YA!'})};const start=()=>{ctx.clear();st=0;c.className='cell';c.textContent='Toca para empezar';u.msg('')};u.again.onclick=start;start()});
function timed(secs,build){return (el,ctx)=>{const u=shell(el);const start=()=>{ctx.clear();let score=0,left=secs,live=true;const hit=()=>{if(live)u.msg(`Tiempo ${left}s · Puntos ${++score}`)};const tick=build(u.b,hit,()=>live,ctx);u.msg(`Tiempo ${left}s · Puntos 0`);
 ctx.every(1000,()=>{if(!live)return;left--;if(left<=0){live=false;u.msg(`¡Tiempo! Puntos: ${score}`)}else u.msg(`Tiempo ${left}s · Puntos ${score}`)});if(tick)ctx.every(750,()=>live&&tick())};u.again.onclick=start;start()}}
const clicker=secs=>timed(secs,(b,hit)=>{const c=grid(b,1,1,hit)[0];c.innerHTML=ic('touch_app')});
G('clics','ads_click','Clics en 10 segundos','¿Qué tan rápido tocas?',clicker(10));
G('luna','dark_mode','Atrapa la luna','Toca donde aparezca.',timed(30,(b,hit)=>{let at=-1;const c=grid(b,3,9,i=>{if(i===at){hit();at=-1;c[i].innerHTML=''}});return()=>{c.forEach(x=>x.innerHTML='');at=rnd(9);c[at].innerHTML=ic('dark_mode')}}));
G('diferente','visibility','Encuentra el diferente','Contra reloj.',timed(30,(b,hit,live)=>{const next=()=>{const[a,z]=pick([['sentiment_satisfied','sentiment_very_satisfied'],['dark_mode','bedtime'],['lock','lock_open'],['star','grade'],['person','group'],['arrow_upward','arrow_downward']]);const at=rnd(25);const c=grid(b,5,25,i=>{if(live()&&i===at){hit();next()}});c.forEach((x,i)=>x.innerHTML=ic(i===at?z:a))};next()}));
G('stroop','palette','Colores traicioneros','Toca el color de la letra, no la palabra.',timed(30,(b,hit,live)=>{b.style.gridTemplateColumns='1fr';const C=[['ROJO','#e53935'],['AZUL','#1e88e5'],['VERDE','#43a047'],['MORADO','#8e24aa']];const next=()=>{b.innerHTML='';const word=pick(C),ink=pick(C);const d=document.createElement('div');d.className='big';d.textContent=word[0];d.style.color=ink[1];b.append(d);btns(b,C.map(c=>c[0]),t=>{if(!live())return;if(t===ink[0])hit();else toast('No era');next()})};next()}));
G('simon','music_note','Simón dice','Repite la secuencia.',(el,ctx)=>{const u=shell(el);const em=['#d93025','#1a73e8','#188038','#f9ab00'];let seq,pos,busy;
 const c=grid(u.b,2,4,i=>{if(busy||!seq)return;flash(i);if(i!==seq[pos]){u.msg(`Fallaste. Ronda ${seq.length}`);seq=null;return}if(++pos===seq.length){busy=true;ctx.after(700,round)}});c.forEach((x,i)=>x.style.cssText=`background:${em[i]};opacity:.55`);
 const flash=i=>{c[i].style.opacity=1;ctx.after(300,()=>c[i].style.opacity=.55)};
 const round=()=>{seq.push(rnd(4));pos=0;busy=true;u.msg('Ronda '+seq.length);seq.forEach((v,k)=>ctx.after(600*k+400,()=>flash(v)));ctx.after(600*seq.length+400,()=>busy=false)};
 u.again.textContent='Empezar';u.again.onclick=()=>{ctx.clear();c.forEach(x=>x.style.opacity=.55);seq=[];round()};u.msg('Pulsa Empezar')});
G('numeros','pin','Memoria de números','Recuerda la cifra.',(el,ctx)=>{const u=shell(el,'<div class="big"></div><label>Escribe lo que viste<input inputmode="numeric" autocomplete="off"></label><div class="btns"><button class="btn tonal">Comprobar</button></div>');u.b.remove();const inp=$('input',el),big=$('.big',el);let n,s,ready;
 const round=()=>{ctx.clear();ready=false;s=Array.from({length:n},()=>rnd(10)).join('');big.textContent=s;inp.value='';u.msg('Nivel '+(n-2));ctx.after(800+n*450,()=>{big.textContent='?';ready=true})};
 $('label+.btns button',el).onclick=()=>{if(!ready)return;if(inp.value===s){n++;toast('Bien');round()}else{ready=false;big.textContent=s;u.msg(`Fallaste en el nivel ${n-2}`)}};inp.onkeydown=e=>{if(e.key==='Enter')$('label+.btns button',el).click()};u.again.onclick=()=>{n=3;round()};n=3;round()});
function typing(list){return el=>{const u=shell(el,'<div class="out"></div><label>Escribe la frase<textarea autocomplete="off"></textarea></label>');u.b.remove();const ta=$('textarea',el);let s,t0;
 const start=()=>{s=pick(list);t0=0;ta.value='';$('.out',el).textContent=s;u.msg('El reloj empieza al escribir')};
 ta.oninput=()=>{if(!s)return;t0=t0||performance.now();if(ta.value===s){const m=(performance.now()-t0)/60000;u.msg(`¡Listo! ${Math.round(s.length/5/Math.max(m,.005))} palabras por minuto`);s=null}else u.msg(s.startsWith(ta.value)?'Vas bien':'Hay un error')};u.again.onclick=start;start()}}
G('mecanografia','keyboard','Velocidad de escritura','Mide tus palabras por minuto.',typing(['La luna brilla sobre la ciudad dormida.','Un buen café arregla casi cualquier mañana.','El gato observa la lluvia desde la ventana.','Hoy es un gran día para aprender algo nuevo.']));
G('trabalenguas','record_voice_over','Trabalenguas escrito','Escríbelo sin errores.',typing(['Tres tristes tigres tragan trigo en un trigal.','Pablito clavó un clavito en la calva de un calvito.','El perro de San Roque no tiene rabo.','Como poco coco como, poco coco compro.']));
/* Lógica */
function puzzle(N){return el=>{const u=shell(el);const start=()=>{const s=[...Array(N*N).keys()].map(i=>(i+1)%(N*N));let z=N*N-1,m=0;
 const adj=i=>[i-N,i+N,i%N?i-1:-1,i%N<N-1?i+1:-1].filter(j=>j>=0&&j<N*N);const swap=i=>{s[z]=s[i];s[i]=0;z=i};
 let prev=-1;for(let k=0;k<N*N*40;k++){const o=z,j=pick(adj(z).filter(x=>x!==prev));swap(j);prev=o}
 const done=()=>s.every((v,i)=>v===(i+1)%(N*N));const draw=()=>c.forEach((x,i)=>{x.textContent=s[i]||'';x.style.visibility=s[i]?'':'hidden'});
 const c=grid(u.b,N,N*N,i=>{if(done()||!adj(z).includes(i))return;swap(i);m++;draw();u.msg(done()?`¡Resuelto en ${m} movimientos!`:'Movimientos: '+m)});draw();u.msg('Ordena los números')};u.again.onclick=start;start()}}
G('puzzle-8','window','Rompecabezas de 8','Ordena las fichas.',puzzle(3));
G('puzzle-15','grid_view','Rompecabezas de 15','El clásico.',puzzle(4));
function lights(N){return el=>{const u=shell(el);const start=()=>{const s=Array(N*N).fill(false);let m=0;const flip=i=>[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const x=i%N+a,y=(i/N|0)+b;if(x>=0&&y>=0&&x<N&&y<N)s[y*N+x]=!s[y*N+x]});
 do for(let k=0;k<N*3;k++)flip(rnd(N*N));while(!s.some(Boolean));const draw=()=>c.forEach((x,i)=>x.classList.toggle('on',s[i]));
 const c=grid(u.b,N,N*N,i=>{if(!s.some(Boolean))return;flip(i);m++;draw();u.msg(s.some(Boolean)?'Movimientos: '+m:`¡Todo apagado en ${m}!`)});draw();u.msg('Apaga todas las luces')};u.again.onclick=start;start()}}
G('luces','lightbulb','Apaga las luces','Cada toque cambia a las vecinas.',lights(5));
G('hanoi','stacks','Torres de Hanói','Lleva todo a la tercera torre.',el=>{const u=shell(el);const start=()=>{const p=[[4,3,2,1],[],[]];let sel=null,m=0;const draw=()=>c.forEach((x,i)=>{x.style.whiteSpace='pre';x.style.fontSize='14px';x.textContent=[...p[i]].reverse().map(n=>'▇'.repeat(n*2)).join('\n')||'—';x.classList.toggle('on',sel===i)});
 const c=grid(u.b,3,3,i=>{if(p[2].length===4)return;if(sel===null){if(p[i].length)sel=i}else{const d=p[sel].at(-1);if(sel!==i&&(!p[i].length||p[i].at(-1)>d)){p[i].push(p[sel].pop());m++}sel=null}draw();u.msg(p[2].length===4?`¡Lo lograste en ${m}!`:'Movimientos: '+m)});draw();u.msg('Toca una torre y luego el destino')};u.again.onclick=start;start()});
function sudoku(N,bw,bh,holes){return el=>{const u=shell(el);const start=()=>{const perm=(size,groups)=>shuffle([...Array(groups).keys()]).flatMap(g=>shuffle([...Array(size).keys()]).map(i=>g*size+i));const rs=perm(bh,N/bh),cs=perm(bw,N/bw),nums=shuffle([...Array(N).keys()].map(i=>i+1));
 const sol=rs.flatMap(r=>cs.map(c=>nums[(bw*(r%bh)+(r/bh|0)+c)%N])),s=[...sol],hole=new Set(shuffle([...Array(N*N).keys()]).slice(0,holes));hole.forEach(i=>s[i]=0);
 const valid=()=>s.every((v,i)=>v&&s.every((w,j)=>i===j||v!==w||!(i/N>>0===j/N>>0||i%N===j%N||((i/N/bh|0)===(j/N/bh|0)&&(i%N/bw|0)===(j%N/bw|0)))));
 const c=grid(u.b,N,N*N,i=>{if(!hole.has(i))return;s[i]=(s[i]+1)%(N+1);c[i].textContent=s[i]||'';u.msg(valid()?'¡Sudoku resuelto!':'Toca para cambiar el número')});
 c.forEach((x,i)=>{x.textContent=s[i]||'';if(!hole.has(i))x.classList.add('off');else x.style.background='var(--cont)';if((i%N)%bw===0&&i%N)x.style.borderLeft='3px solid var(--fg)';if((i/N|0)%bh===0&&i>=N)x.style.borderTop='3px solid var(--fg)'});u.msg('Toca una casilla morada para cambiarla')};u.again.onclick=start;start()}}
G('sudoku-mini','looks_4','Sudoku mini','4×4, ideal para empezar.',sudoku(4,2,2,8));
G('sudoku-6','looks_6','Sudoku 6×6','Intermedio.',sudoku(6,3,2,18));
G('sudoku','grid_4x4','Sudoku clásico','9×9.',sudoku(9,3,3,42));
G('nim','view_week','Nim: no tomes el último','Quita de 1 a 3 palitos.',el=>{const u=shell(el,'<div class="big"></div><div class="opts"></div>');u.b.remove();let n;const paint=()=>$('.big',el).textContent=n+(n===1?' palito':' palitos');
 btns($('.opts',el),['1','2','3'],t=>{if(!n||+t>n)return;n-=+t;if(!n){paint();return u.msg('Tomaste el último: perdiste')}let k=(n-1)%4||1+rnd(Math.min(3,n));k=Math.min(k,n);n-=k;paint();u.msg(n?`La máquina quitó ${k}`:'La máquina tomó el último: ¡ganaste!')});const start=()=>{n=21;paint();u.msg('Quien tome el último palito pierde')};u.again.onclick=start;start()});
const card=()=>{const v=1+rnd(13);return{v,s:(['A','2','3','4','5','6','7','8','9','10','J','Q','K'][v-1])+pick(['♠','♥','♦','♣'])}};
G('blackjack','playing_cards','Veintiuno','Acércate a 21 sin pasarte.',el=>{const u=shell(el,'<div class="out"></div><div class="opts"></div>');u.b.remove();let me,d,end;
 const val=h=>{let t=h.reduce((a,c)=>a+Math.min(10,c.v),0);return h.some(c=>c.v===1)&&t+10<=21?t+10:t};
 const paint=()=>$('.out',el).textContent=`Máquina: ${end?d.map(c=>c.s).join(' ')+' = '+val(d):d[0].s+' ?'}\n\nTú: ${me.map(c=>c.s).join(' ')} = ${val(me)}`;
 const stand=()=>{end=true;while(val(d)<17)d.push(card());const a=val(me),b=val(d);u.msg(a>21?'Te pasaste':b>21||a>b?'¡Ganaste!':a===b?'Empate':'Gana la máquina');paint()};
 btns($('.opts',el),['Pedir','Plantarse'],t=>{if(end)return;if(t==='Pedir'){me.push(card());paint();if(val(me)>=21)stand()}else stand()});const start=()=>{me=[card(),card()];d=[card(),card()];end=false;u.msg('Tu turno');paint()};u.again.onclick=start;start()});
G('mayor-menor','swap_vert','Mayor o menor','Adivina la siguiente carta.',el=>{const u=shell(el,'<div class="big"></div><div class="opts"></div>');u.b.remove();let c,r;const paint=()=>$('.big',el).textContent=c.s;
 btns($('.opts',el),['Mayor','Menor'],t=>{const n=card(),same=n.v===c.v,ok=t==='Mayor'?n.v>c.v:n.v<c.v;c=n;paint();if(same)u.msg('Igual, sigue · Racha '+r);else if(ok)u.msg('Bien · Racha '+(++r));else{u.msg(`Fallaste. Racha final: ${r}`);r=0}});const start=()=>{c=card();r=0;paint();u.msg('A es 1, K es 13')};u.again.onclick=start;start()});
G('cerdo','casino','Dado del cerdo','Llega a 50 antes que la máquina.',el=>{const u=shell(el,'<div class="out"></div><div class="opts"></div>');u.b.remove();let a,b,t,end;const paint=x=>$('.out',el).textContent=`Tú: ${a}   Máquina: ${b}\nTurno acumulado: ${t}\n${x||''}`;
 const cpu=()=>{let s=0,d;do{d=1+rnd(6);s=d===1?0:s+d}while(d!==1&&s<15&&b+s<50);b+=s;if(b>=50){end=true;u.msg('Gana la máquina')}return`La máquina sumó ${s}`};
 btns($('.opts',el),['Tirar','Guardar'],x=>{if(end)return;if(x==='Tirar'){const d=1+rnd(6);if(d===1){t=0;paint('Salió 1. '+cpu())}else{t+=d;paint('Salió '+d)}}else{a+=t;t=0;if(a>=50){end=true;u.msg('¡Ganaste!');paint()}else paint(cpu())}});
 const start=()=>{a=b=t=0;end=false;u.msg('Si sale 1 pierdes lo acumulado');paint()};u.again.onclick=start;start()});
