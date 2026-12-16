const W=600;
function fit(x,text,cx,cy,w,h,color='#111',max=44){
 let s=max,lines;
 for(;s>11;s-=2){x.font=`700 ${s}px Poppins,system-ui,sans-serif`;lines=[];let cur='';
  for(const word of String(text).split(/\s+/)){const t=cur?cur+' '+word:word;if(x.measureText(t).width>w&&cur){lines.push(cur);cur=word}else cur=t}lines.push(cur);
  if(lines.length*s*1.2<=h&&lines.every(l=>x.measureText(l).width<=w))break}
 x.fillStyle=color;x.textAlign='center';x.textBaseline='middle';lines.forEach((l,i)=>x.fillText(l,cx,cy+(i-(lines.length-1)/2)*s*1.2,w))}
const box=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const emo=(x,e,a,b,s,c='#1f1f1f')=>{x.font=s+'px "Material Symbols Outlined"';x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;x.fillText(e,a,b)};
function rows(x,t,icons,cols){const h=W/t.length;t.forEach((s,i)=>{box(x,cols[i%cols.length],0,i*h,W,h);box(x,'#fff',0,i*h,190,h);emo(x,icons[i],95,i*h+h/2,Math.min(90,h*.6));fit(x,s,395,i*h+h/2,380,h-16,'#111',34);box(x,'#111',0,i*h,W,3)})}
const LAY={
 rows:(x,t,o)=>rows(x,t,o.e,o.col||['#fff4d6','#dff0ff','#ffe3ee','#e4f7e1']),
 cols:(x,t,o)=>{[0,1].forEach(i=>{box(x,i?'#d9f2d9':'#ffd9d9',i*300,0,300,W);fit(x,t[i*2],i*300+150,70,270,110,'#111',34);emo(x,o.e[i],i*300+150,300,150);fit(x,t[i*2+1],i*300+150,500,270,160,'#111',30)});box(x,'#111',298,0,4,W)},
 poster:(x,t,o)=>{box(x,'#0b0b0f',0,0,W,W);box(x,'#fff',48,38,504,394);box(x,o.col,54,44,492,382);emo(x,o.e[0],300,235,220,'#fff');fit(x,t[0].toUpperCase(),300,480,540,60,'#fff',48);fit(x,t[1],300,545,520,80,'#ddd',24)},
 card:(x,t,o)=>{box(x,o.col,0,0,W,W);box(x,'#fff',30,30,540,540);fit(x,t[0],300,95,500,90,'#111',48);emo(x,o.e[0],300,260,170);fit(x,t[1],300,420,490,100,'#222',32);fit(x,t[2],300,515,490,70,'#666',24)},
 status:(x,t,o)=>{box(x,'#07152e',0,0,W,W);x.strokeStyle='#5ad1ff';x.lineWidth=5;x.strokeRect(30,30,540,540);fit(x,o.head,300,90,500,70,'#5ad1ff',38);t.forEach((s,i)=>fit(x,s,300,185+i*100,490,90,'#fff',32));emo(x,o.e[0],300,515,70,'#5ad1ff')},
 big:(x,t,o)=>{box(x,o.col,0,0,W,W);emo(x,o.e[0],300,310,240,'#ffffffd0');x.save();x.shadowColor='#000';x.shadowBlur=8;fit(x,t[0].toUpperCase(),300,85,560,150,'#fff',54);fit(x,t[1].toUpperCase(),300,515,560,150,'#fff',54);x.restore()}
};
function meme(id,i,n,lay,defs,o){add('memes','meme-'+id,i,n,'Edita el texto y guarda tu meme.',(el,ctx)=>{
 let img=null;
 el.innerHTML='<div class="row">'+defs.map((d,k)=>`<label>Texto ${k+1}<input data-k="${k}" value="${esc(d)}"></label>`).join('')+'<label>Tu foto (opcional)<input type="file" accept="image/*"></label></div><canvas width="600" height="600" aria-label="Vista previa del meme"></canvas><div class="btns"><button class="btn filled">'+ic('download')+'Descargar PNG</button></div><p class="mu center">La foto se queda en tu dispositivo.</p>';
 const cv=$('canvas',el),x=cv.getContext('2d');
 const draw=()=>{x.clearRect(0,0,W,W);const t=$$('[data-k]',el).map(a=>a.value);LAY[lay](x,t,o);
  if(img){const s=170,r=Math.max(s/img.width,s/img.height),sw=s/r;x.drawImage(img,(img.width-sw)/2,(img.height-sw)/2,sw,sw,W-s-12,lay==='big'?215:W-s-12,s,s)}};
 el.addEventListener('input',e=>{if(e.target.type!=='file')draw()},{signal:ctx.signal});
 $('[type=file]',el).onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const m=new Image();m.onload=()=>{img=m;draw()};m.onerror=()=>toast('No pude abrir esa imagen');m.src=r.result};r.readAsDataURL(f)};
 $('button',el).onclick=()=>saveCanvas(cv,'meme-'+id+'.png');draw();document.fonts.load('100px "Material Symbols Outlined"').then(()=>el.isConnected&&draw(),()=>{})})}
async function saveCanvas(cv,name){
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
 try{const d=window.claude?.use?await window.claude.use('downloads'):null;
  if(d){await d.save({filename:name,data:blob});return}
  if(window.claude?.use){toast('Aquí no se puede descargar; haz captura de pantalla');return}}catch(e){toast('No se guardó');return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
meme('antes-despues','hourglass_top','Antes y después','rows',['Antes del examen: tranquilo','Después: ¿qué examen era ese?'],{e:['sentiment_very_satisfied','sentiment_stressed']});
meme('expectativa','compare','Expectativa vs. realidad','cols',['Expectativa','Cocino como chef','Realidad','Cereal otra vez'],{e:['skillet','breakfast_dining']});
meme('niveles','psychology','Niveles de genio','rows',['Poner una alarma','Poner cinco alarmas','Poner el celular lejos','No dormir para no despertar'],{e:['alarm','alarm_on','phonelink_ring','nights_stay']});
meme('energia','battery_low','Nivel de batería social','rows',['Llegando a la fiesta','Una hora después','Alguien propone karaoke','Buscando mi suéter'],{e:['battery_full','battery_4_bar','battery_2_bar','battery_alert']});
meme('dos-opciones','alt_route','La gran decisión','cols',['Opción A','Dormir temprano','Opción B','Un capítulo más'],{e:['bedtime','smartphone']});
meme('rechazo-acepto','thumbs_up_down','Esto no, esto sí','rows',['Hacer la tarea con tiempo','Hacerla a las 11:59'],{e:['thumb_down','thumb_up'],col:['#ffd9d9','#d9f2d9']});
meme('semana','calendar_month','Lunes contra viernes','cols',['Lunes','No me hablen','Viernes','¿Quién quiere tacos?'],{e:['sentiment_extremely_dissatisfied','celebration']});
meme('motivacional','image','Póster motivacional','poster',['Constancia','Si no sale, se intenta otra vez después de la siesta.'],{e:['landscape'],col:'#4a78b5'});
meme('desmotivacional','rainy','Póster desmotivacional','poster',['Puntualidad','Llegar temprano solo sirve para esperar más.'],{e:['hourglass_bottom'],col:'#6b6b78'});
meme('se-busca','person_search','Se busca','card',['SE BUSCA','Por comerse la última rebanada','Recompensa: un abrazo'],{e:['person_search'],col:'#a9793f'});
meme('diploma','school','Diploma absurdo','card',['DIPLOMA','Experto en decir “ya voy”','Otorgado por el grupo'],{e:['workspace_premium'],col:'#c9a227'});
meme('diagnostico','stethoscope','Diagnóstico de broma','card',['DIAGNÓSTICO','Falta aguda de tacos','Receta de broma: tres al pastor'],{e:['restaurant'],col:'#3aa6a0'});
meme('carta','playing_cards','Carta de personaje','card',['EL DESVELADO','Ataque: responder a las 3 a. m.','Defensa: 2 de 100'],{e:['dark_mode'],col:'#6750a4'});
meme('sistema','terminal','Ventana del sistema','status',['Has subido de nivel','Habilidad: Siesta instantánea','Penalización: despertar confundido'],{head:'[ SISTEMA ]',e:['swords']});
meme('mision','assignment','Misión diaria','status',['Beber agua: 0/8','Hacer la cama: 0/1','Recompensa: paz mental'],{head:'MISIÓN DIARIA',e:['redeem']});
meme('nadie','voice_over_off','Nadie: / Yo:','big',['Nadie:','Yo a las 3 a. m. reorganizando mi vida'],{e:['cleaning_services'],col:'#27506b'});
meme('cuando','schedule','Cuando…','big',['Cuando dices “salgo en 5”','y apenas te vas a bañar'],{e:['shower'],col:'#8a3b5c'});
meme('gato','pets','Gato juzgón','big',['¿Otra vez pidiendo comida?','Yo aprendí de ti'],{e:['pets'],col:'#7a5a36'});
meme('celebracion','celebration','Victoria pequeña','big',['Encontré el control','a la primera'],{e:['celebration'],col:'#2f7d4f'});
meme('starter','backpack','Kit de inicio','rows',['Kit del desvelado: café','Ojeras premium','“Ahorita me duermo”'],{e:['coffee','visibility','hotel']});

/* ===== Azar y grupo ===== */
function spin(id,i,n,d,fields,fn,btn='Sortear'){calc('azar',id,i,n,d,fields,fn,btn)}
const lines=s=>{const a=String(s).split(/[\n,]+/).map(x=>x.trim()).filter(Boolean);if(a.length<2)throw new Error('Escribe al menos dos, separados por comas.');return a};
const GRUPO=['group','Participantes (separados por comas)','area','Ana, Luis, Sofi, Beto, Dani, Memo'];
spin('dado','casino','Dados','Lanza varios dados.',[['n','Cuántos','number',2],['c','Caras',['4','6','8','10','12','20','100'],'6']],v=>{const r=Array.from({length:Math.min(50,Math.max(1,v.n|0))},()=>1+rnd(+v.c));return r.join(' + ')+' = '+r.reduce((a,b)=>a+b)},'Lanzar');
spin('moneda','toll','Volado','Águila o sol.',[],()=>pick(['Águila','Sol']),'Lanzar');
spin('si-no','help','Bola de respuestas','Pregunta algo de sí o no.',[['q','Tu pregunta','text','¿Pido pizza?']],()=>pick(['Sí, claro','No','Tal vez','Pregunta mañana','Todo apunta a que sí','Mejor no','Sin duda','Lo veo difícil']),'Preguntar');
spin('numero','tag','Número al azar','Entre los límites que elijas.',[['a','Desde','number',1],['b','Hasta','number',100]],v=>{const a=Math.ceil(Math.min(v.a,v.b)),b=Math.floor(Math.max(v.a,v.b));if(b<a)throw new Error('No hay enteros en ese rango.');return String(a+rnd(b-a+1))});
spin('elegir','touch_app','Elige por mí','Escoge una opción de tu lista.',[['l','Opciones','area','Tacos, Pizza, Sushi']],v=>pick(lines(v.l)),'Elegir');
spin('equipos','groups','Armar equipos','Reparte al azar.',[GRUPO,['n','Equipos','number',2]],v=>{const a=shuffle(lines(v.group)),n=Math.max(2,Math.min(a.length,v.n|0));return Array.from({length:n},(_,i)=>`Equipo ${i+1}: ${a.filter((_,j)=>j%n===i).join(', ')}`).join('\n')});
spin('turnos','swap_vert','Orden de turnos','Quién va primero.',[GRUPO],v=>shuffle(lines(v.group)).map((x,i)=>`${i+1}. ${x}`).join('\n'));
spin('intercambio','redeem','Intercambio navideño','Nadie se regala a sí mismo.',[GRUPO],v=>{const a=shuffle(lines(v.group));return a.map((x,i)=>`${x} → ${a[(i+1)%a.length]}`).join('\n')});
spin('quien-paga','payments','¿Quién paga?','El azar decide la cuenta.',[GRUPO],v=>'Hoy paga '+pick(lines(v.group)));
spin('parejas','group','Parejas al azar','Para dinámicas y tareas.',[GRUPO],v=>{const a=shuffle(lines(v.group)),r=[];while(a.length)r.push(a.splice(0,a.length===3?3:2).join(' + '));return r.join('\n')});
spin('compatibilidad','favorite','Medidor de compatibilidad','Solo por diversión.',[['a','Nombre 1','text','Luna'],['b','Nombre 2','text','Sol']],v=>{let h=7;for(const c of [v.a,v.b].map(s=>s.trim().toLowerCase()).sort().join('+'))h=(h*31+c.charCodeAt(0))%101;return `${v.a} + ${v.b}\nCompatibilidad: ${h}%`},'Medir');
spin('loteria','confirmation_number','Números para rifa','Sin repetir.',[['n','Cuántos','number',6],['m','Máximo','number',56]],v=>{const n=v.n|0,m=Math.min(10000,v.m|0);if(n<1||n>m)throw new Error('Revisa las cantidades.');return shuffle(Array.from({length:m},(_,i)=>i+1)).slice(0,n).sort((a,b)=>a-b).join(' · ')});
spin('baraja','playing_cards','Sacar cartas','De una baraja de 52.',[['n','Cuántas','number',5]],v=>shuffle(['♠','♥','♦','♣'].flatMap(p=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'].map(c=>c+p))).slice(0,Math.min(52,Math.max(1,v.n|0))).join('  '),'Repartir');
function mazo(id,i,n,list){const L=list.split('|');spin(id,i,n,'Juego de grupo.',[],()=>pick(L),'Siguiente')}
mazo('verdad','record_voice_over','Verdad','¿Cuál es tu placer culposo?|¿Qué fue lo último que buscaste en internet?|¿Qué apodo te daban de chico?|¿A quién del grupo le pedirías consejo?|¿Cuál ha sido tu peor corte de cabello?|¿Qué finges que te gusta?|¿Qué canción te sabes completa y te da pena?|¿Cuál fue tu último oso?');
mazo('reto','fitness_center','Reto','Habla como locutor un minuto.|Imita a alguien del grupo con cariño.|Haz diez sentadillas.|Di un trabalenguas rápido.|Enseña la última foto de comida que tengas.|Dibuja un gato sin ver.|Cuenta un chiste; si nadie ríe, otro.|Haz tu mejor pose de héroe.');
mazo('yo-nunca','front_hand','Yo nunca, nunca','…me he quedado dormido en clase o junta.|…he mandado un mensaje al chat equivocado.|…he fingido entender un chiste.|…he llorado con una serie.|…he olvidado un cumpleaños.|…he comido algo que se cayó.|…he saludado a quien no me saludaba.|…he dicho “ya voy” desde la cama.');
mazo('prefieres','balance','¿Qué prefieres?','¿Volar o ser invisible?|¿Solo dulce o solo salado?|¿Sin música o sin series un año?|¿Viajar al pasado o al futuro?|¿Siempre calor o siempre frío?|¿Hablar con animales o todos los idiomas?|¿Playa o bosque?|¿Cocinar o lavar trastes siempre?');
mazo('charla','forum','Preguntas para platicar','¿Qué querías ser de chico?|¿Qué comida te recuerda a tu casa?|¿Cuál es el mejor consejo que has recibido?|¿Qué harías con un día libre extra?|¿Qué lugar quieres conocer?|¿Qué habilidad te gustaría aprender ya?|¿Qué serie recomendarías sin dudar?|¿Qué te hace perder la noción del tiempo?');
mazo('mimica','theater_comedy','Charadas','Un pingüino|Cambiar un foco|Manejar en tráfico|Un astronauta|Preparar tortillas|Un director de orquesta|Pasear tres perros|Ver una película de miedo|Un robot sin pila|Pescar');
mazo('que-comer','restaurant','¿Qué comemos?','Chilaquiles verdes|Tacos al pastor|Sopa de fideo|Enchiladas|Ensalada con pollo|Quesadillas|Arroz con huevo|Pozole|Pasta con jitomate|Tortas|Sushi|Caldo de verduras');
mazo('que-hacer','weekend','¿Qué hago hoy?','Sal a caminar sin rumbo.|Ordena tus fotos.|Cocina algo nuevo.|Llama a un familiar.|Dibuja lo que veas.|Arma una lista de canciones.|Visita una biblioteca.|Haz maratón de una película que ya amas.');
