(()=>{
/* Día a día: 20 listas, 10 temporizadores, 10 calculadoras */
`maleta luggage Maleta de viaje|Ropa|Cepillo de dientes|Cargador|Identificación
playa beach_access Lista para la playa|Bloqueador|Toalla|Agua|Gorra
campamento camping Lista de campamento|Casa de campaña|Lámpara|Cobija|Botiquín
escuela backpack Mochila escolar|Cuadernos|Estuche|Agua|Tarea
oficina business_center Antes de ir al trabajo|Llaves|Gafete|Comida|Cargador
limpieza cleaning_services Limpieza semanal|Barrer|Trapear|Baño|Cambiar sábanas
limpieza-diaria mop Limpieza de 10 minutos|Tender cama|Lavar trastes|Sacar basura
despensa grocery Despensa básica|Arroz|Frijol|Aceite|Sal
fiesta celebration Organizar fiesta|Invitaciones|Comida|Bebidas|Música
posada park Organizar posada|Piñata|Ponche|Velas|Aguinaldos
mudanza local_shipping Mudanza|Cajas|Etiquetas|Avisar servicios|Revisar cajones
emergencia medical_services Mochila de emergencia|Agua|Linterna|Radio|Copias de documentos
auto directions_car Revisión del auto|Llantas|Aceite|Luces|Documentos
mascota pets Cuidado de mascota|Comida|Agua limpia|Paseo|Vacunas al día
plantas potted_plant Cuidado de plantas|Regar|Revisar hojas|Dar luz
manana wb_twilight Rutina de mañana|Agua|Estirar|Desayunar
noche nightlight Rutina de noche|Alistar ropa|Apagar pantallas|Lavar dientes
compras-navidad redeem Regalos navideños|Familia|Amistades|Intercambio
peliculas movie Películas por ver|Agrega la primera
libros menu_book Libros por leer|Agrega el primero`
.split('\n').forEach(l=>{const[h,...ex]=l.split('|'),[id,i,...n]=h.split(' ');list('lista-'+id,i,n.join(' '),'Marca lo que ya está.',ex)});
`dientes dentistry Lavado de dientes|2
manos soap Lavado de manos|0.34
te emoji_food_beverage Reposo del té|3,5,7
pasta dinner_dining Cocer pasta|8,10,12
plancha fitness_center Plancha de ejercicio|0.5,1,2
meditacion self_improvement Meditación|3,5,10,20
ojos visibility Descanso de la vista|20,0.34
lectura auto_stories Sesión de lectura|10,20,30
ordenar timer_10 Reto de ordenar|10,15
horno oven Horno|15,25,35,45`
.split('\n').forEach(l=>{const[h,p]=l.split('|'),[id,i,...n]=h.split(' ');timer('tiempo-'+id,i,n.join(' '),false,p.split(',').map(Number))});
D_('agua-diaria','water_full','Meta de agua','Orientativa para adultos sanos.',[N('p','Peso (kg)',65)],v=>{pos(v.p);return `Alrededor de ${fmt(v.p*.033,1)} L al día.\nTu médico puede indicar otra cantidad.`});
D_('pasta-porcion','dinner_dining','Pasta por persona','Cantidad en seco.',[N('p','Personas',4)],v=>{pos(v.p);return `${fmt(v.p*90)} g de pasta`});
D_('bebidas','local_bar','Bebidas para fiesta','Sin contar hielo.',[N('p','Personas',20),N('h','Horas',4)],v=>{pos(v.p,v.h);return `${fmt(v.p*(.5+v.h*.25),1)} L de bebida\n${Math.ceil(v.p*(1+v.h))} vasos`});
D_('hielo','ac_unit','Hielo para reunión','Estimado.',[N('p','Personas',20)],v=>{pos(v.p);return `${Math.ceil(v.p*.5)} kg de hielo`});
D_('tiempo-descarga','download','Tiempo de descarga','Según tu internet.',[N('t','Tamaño (GB)',4),N('v','Velocidad (Mbps)',50)],v=>{pos(v.t,v.v);const s=Math.round(v.t*8000/v.v);return `${s/3600|0} h ${(s%3600)/60|0} min ${s%60} s`});
D_('pasos','footprint','Pasos a kilómetros','Aproximado.',[N('p','Pasos',8000),N('z','Zancada (cm)',70)],v=>`${fmt(v.p*v.z/100000,2)} km`);
D_('ritmo','directions_run','Ritmo al correr','Minutos por kilómetro.',[N('d','Distancia (km)',5),N('t','Tiempo (min)',32)],v=>{pos(v.d,v.t);const s=Math.round(v.t*60/v.d);return `${s/60|0}:${String(s%60).padStart(2,'0')} min por km\n${fmt(v.d/v.t*60,1)} km/h`});
D_('maceta','potted_plant','Tierra para maceta','Maceta cilíndrica.',[N('d','Diámetro (cm)',30),N('h','Alto (cm)',25)],v=>{pos(v.d,v.h);return `${fmt(Math.PI*(v.d/2)**2*v.h/1000,1)} L de tierra`});
D_('cortinas','curtains','Tela para cortinas','Con vuelo.',[N('a','Ancho de ventana (m)',2),N('h','Alto (m)',2.2),N('f','Vuelo (veces)',2)],v=>{pos(v.a,v.h,v.f);return `Ancho de tela: ${fmt(v.a*v.f)} m\nAlto: ${fmt(v.h+.2)} m con dobladillos`});
D_('tapiz','wallpaper','Rollos de tapiz','Con margen de 10 %.',[N('a','Ancho total de muros (m)',8),N('h','Alto (m)',2.4),N('r','m² por rollo',5)],v=>{pos(v.a,v.h,v.r);return `${Math.ceil(v.a*v.h*1.1/v.r)} rollos`});
/* Dinero: 25 */
const M=x=>'$'+fmt(x),Q=(id,i,n,d,f,fn)=>P(id,i,n,d,f,fn);
Q('aumento','trending_up','Aumento de sueldo','Nuevo sueldo.',[N('s','Sueldo ($)',12000),N('p','Aumento (%)',6)],v=>`Nuevo: ${M(v.s*(1+v.p/100))}\nDiferencia: ${M(v.s*v.p/100)}`);
Q('inflacion','price_change','Efecto de la inflación','Poder de compra estimado.',[N('m','Monto ($)',1000),N('i','Inflación anual (%)',4),N('a','Años',5)],v=>{const f=(1+v.i/100)**v.a;return `Costará ${M(v.m*f)}\nTus ${M(v.m)} equivaldrán a ${M(v.m/f)}`});
Q('margen','storefront','Margen de ganancia','Para vender.',[N('c','Costo ($)',60),N('p','Precio de venta ($)',100)],v=>{pos(v.c,v.p);return `Ganancia ${M(v.p-v.c)}\nMargen ${fmt((v.p-v.c)/v.p*100,1)} %\nSobre costo ${fmt((v.p-v.c)/v.c*100,1)} %`});
Q('precio-venta','sell','Poner precio de venta','Según margen deseado.',[N('c','Costo ($)',60),N('m','Margen (%)',40)],v=>{if(v.m>=100)throw new Error('El margen debe ser menor a 100.');return `Vende en ${M(v.c/(1-v.m/100))}`});
Q('equilibrio','balance','Punto de equilibrio','Cuántas piezas vender.',[N('f','Gastos fijos ($)',3000),N('p','Precio ($)',50),N('c','Costo por pieza ($)',20)],v=>{if(v.p<=v.c)throw new Error('El precio debe superar al costo.');return `${Math.ceil(v.f/(v.p-v.c))} piezas`});
Q('comision','handshake','Comisión de venta','Cuánto ganas.',[N('v','Ventas ($)',20000),N('p','Comisión (%)',5)],v=>M(v.v*v.p/100));
Q('antes-descuento','history','Precio original','Antes del descuento.',[N('p','Precio pagado ($)',700),N('d','Descuento (%)',30)],v=>{if(v.d>=100)throw new Error('Debe ser menor a 100.');return M(v.p/(1-v.d/100))});
Q('tres-por-dos','filter_3','Promoción 3×2','Precio real por pieza.',[N('p','Precio por pieza ($)',30),N('n','Piezas',7)],v=>{const n=v.n|0;return `Pagas ${M((n-Math.floor(n/3))*v.p)}\nAhorras ${M(Math.floor(n/3)*v.p)}`});
Q('segundo-mitad','looks_two','Segunda pieza a mitad','Cuánto pagas.',[N('p','Precio ($)',100),N('n','Piezas',4)],v=>{const n=v.n|0;return M(n*v.p-Math.floor(n/2)*v.p/2)});
Q('suscripciones','subscriptions','Total de suscripciones','Precios separados por comas.',[Tx('l','Pagos mensuales','199, 129, 99')],v=>{const a=v.l.split(/[,\s]+/).filter(Boolean).map(Number);if(a.some(isNaN))throw new Error('Solo números.');const t=a.reduce((x,y)=>x+y,0);return `Al mes ${M(t)}\nAl año ${M(t*12)}`});
Q('alcanza-dinero','account_balance_wallet','¿Para cuántos días alcanza?','Administra tu saldo.',[N('s','Saldo ($)',1500),N('d','Días que faltan',10)],v=>{pos(v.d);return `Puedes gastar ${M(v.s/v.d)} por día`});
Q('fondo-emergencia','health_and_safety','Fondo de emergencia','Meta orientativa.',[N('g','Gasto mensual ($)',8000),N('m','Meses a cubrir',3)],v=>`Meta: ${M(v.g*v.m)}`);
Q('tiempo-meta','flag','¿Cuándo junto la meta?','A tu ritmo de ahorro.',[N('m','Meta ($)',10000),N('a','Ahorro mensual ($)',800)],v=>{pos(v.a);return `${Math.ceil(v.m/v.a)} meses`});
Q('duplicar','looks_one','Regla del 72','Años para duplicar, aproximado.',[N('t','Rendimiento anual (%)',8)],v=>{pos(v.t);return `${fmt(72/v.t,1)} años`});
Q('propina-rapida','table_restaurant','Tabla de propinas','10, 15 y 20 %.',[N('c','Cuenta ($)',450)],v=>[10,15,20].map(p=>`${p} %: ${M(v.c*p/100)} · total ${M(v.c*(1+p/100))}`).join('\n'));
Q('costo-porcion','pie_chart','Costo por porción','Para cocinar o vender.',[N('c','Costo de la receta ($)',240),N('p','Porciones',12)],v=>{pos(v.p);return M(v.c/v.p)});
Q('costo-km','commute','Costo por kilómetro','Solo combustible.',[N('p','Precio por litro ($)',24),N('r','km por litro',14)],v=>{pos(v.r);return `${M(v.p/v.r)} por km`});
Q('auto-vs-transporte','directions_bus','Auto o transporte','Comparación mensual.',[N('g','Gasto diario en auto ($)',120),N('t','Gasto diario en transporte ($)',34),N('d','Días al mes',22)],v=>`Auto ${M(v.g*v.d)}\nTransporte ${M(v.t*v.d)}\nDiferencia ${M(Math.abs(v.g-v.t)*v.d)}`);
Q('contado-plazos','credit_score','Contado o plazos','Cuánto pagas de más.',[N('c','Precio de contado ($)',5000),N('a','Abono ($)',520),N('n','Número de abonos',12)],v=>`Total a plazos ${M(v.a*v.n)}\nDiferencia ${M(v.a*v.n-v.c)}`);
Q('cafe-diario','coffee','Costo del café diario','En un año.',[N('p','Precio ($)',55),N('d','Días por semana',5)],v=>`Mes ${M(v.p*v.d*52/12)}\nAño ${M(v.p*v.d*52)}`);
Q('cooperacion','diversity_3','Cooperación para regalo','Cuánto toca.',[N('t','Regalo ($)',900),N('p','Personas',7)],v=>{pos(v.p);return `${M(Math.ceil(v.t/v.p))} cada quien`});
Q('tanda','currency_exchange','Calculadora de tanda','Cuánto recibe cada turno.',[N('p','Participantes',10),N('a','Aportación ($)',500)],v=>`Cada turno recibe ${M(v.p*v.a)}\nDuración: ${v.p} periodos`);
Q('horas-extra','more_time','Pago de horas a tarifa mayor','Tú eliges el multiplicador.',[N('s','Pago por hora ($)',60),N('h','Horas extra',6),N('m','Multiplicador',2)],v=>M(v.s*v.h*v.m));
Q('freelance','laptop_mac','Cotizar un trabajo','Horas, gastos y colchón.',[N('h','Horas',20),N('t','Tarifa ($)',200),N('g','Gastos ($)',300),N('c','Colchón (%)',15)],v=>`Cotiza ${M((v.h*v.t+v.g)*(1+v.c/100))}`);
Q('cambio-divisa','paid','Cambio de divisa','Escribe el tipo de cambio de hoy.',[N('m','Cantidad',100),N('t','Tipo de cambio',18)],v=>`${fmt(v.m)} × ${fmt(v.t,4)} = ${fmt(v.m*v.t)}`);
/* Conversores: 14 de unidades y 16 de texto */
conv('fuerza','fitness_center','Fuerza',{N:1,kN:1000,kgf:9.80665,lbf:4.448222});
conv('torque','build','Torque',{'N·m':1,'lb·ft':1.355818,'kgf·m':9.80665});
conv('potencia','electric_bolt','Potencia',{W:1,kW:1000,hp:745.69987,CV:735.49875});
conv('frecuencia','graphic_eq','Frecuencia',{Hz:1,kHz:1000,MHz:1e6,GHz:1e9});
conv('angulo','rotate_right','Ángulos',{grado:1,radián:57.29578,gradián:.9,vuelta:360});
conv('nanometros','biotech','Longitudes pequeñas',{mm:1,'µm':.001,nm:1e-6,cm:10});
conv('astronomia','public','Distancias astronómicas',{km:1,UA:149597870.7,'año luz':9.4607e12});
conv('masa-fina','scale','Masas pequeñas',{g:1,mg:.001,'µg':1e-6,quilate:.2});
conv('flujo','water','Flujo de agua',{'L/min':1,'L/s':60,'m³/h':16.6666667,'gal/min':3.785412});
conv('consumo','local_gas_station','Rendimiento de auto',{'km/L':1,'mpg (EE. UU.)':.4251437});
conv('cantidad','egg_alt','Docenas y gruesas',{pieza:1,docena:12,gruesa:144,millar:1000});
conv('papel','description','Hojas y resmas',{hoja:1,resma:500,'caja de 10 resmas':5000});
conv('bits','memory','Bits y bytes',{byte:8,bit:1,kilobit:1000,megabit:1e6});
conv('tipografia','format_size','Medidas tipográficas',{pt:1,pica:12,pulgada:72,cm:28.3464567});
const X=(id,i,n,d,ex,fn)=>calc('conv',id,i,n,d,[A('x','Texto',ex)],v=>fn(v.x)||'Escribe algo.');
const ls=s=>s.split('\n').map(x=>x.trim()).filter(Boolean),ws=s=>s.trim().split(/\s+/).filter(Boolean);
X('ordenar-lineas','sort_by_alpha','Ordenar líneas','Alfabéticamente.','pera\nmango\nazul',s=>ls(s).sort((a,b)=>a.localeCompare(b,'es')).join('\n'));
X('sin-repetidos','filter_alt','Quitar líneas repetidas','Deja una de cada una.','a\nb\na',s=>[...new Set(ls(s))].join('\n'));
X('numerar','format_list_numbered','Numerar líneas','Agrega números.','uno\ndos\ntres',s=>ls(s).map((x,i)=>`${i+1}. ${x}`).join('\n'));
X('invertir-lineas','swap_vert','Invertir el orden','De abajo hacia arriba.','primero\nsegundo',s=>ls(s).reverse().join('\n'));
X('revolver-lineas','shuffle','Revolver líneas','Orden al azar.','a\nb\nc\nd',s=>shuffle(ls(s)).join('\n'));
X('espacios','space_bar','Limpiar espacios','Quita espacios de más.','hola    a   todos',s=>ls(s).map(x=>x.replace(/\s+/g,' ')).join('\n'));
X('sin-acentos','abc','Quitar acentos','Para nombres de archivo.','canción rápida',s=>s.normalize('NFD').replace(/[\u0300\u0301\u0308]/g,'').normalize('NFC'));
X('tipo-titulo','title','Formato de título','Mayúscula en cada palabra.','mi gran día en la playa',s=>s.toLowerCase().replace(/(^|\s)(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()));
X('enlace-amable','link','Texto para enlace','Sin espacios ni acentos.','Mi Receta Favorita de Ponche',s=>plain(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
X('hashtags','tag','Crear etiquetas','Para publicaciones.','viaje playa atardecer',s=>ws(s).map(w=>'#'+w.replace(/[^\p{L}\p{N}]/gu,'')).join(' '));
X('iniciales','badge','Iniciales','De un nombre.','María José Pérez',s=>ws(s).map(w=>w[0].toUpperCase()+'.').join(' '));
X('vocales','record_voice_over','Contar vocales','Cuántas hay de cada una.','murciélago',s=>[...'aeiou'].map(v=>`${v}: ${plain(s).split(v).length-1}`).join('\n'));
X('frecuencia-palabras','leaderboard','Palabras más usadas','Las diez primeras.','el sol y el mar y la arena',s=>{const m={};ws(s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,'')).forEach(w=>m[w]=(m[w]||0)+1);return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([w,n])=>`${w}: ${n}`).join('\n')});
X('alternado','text_increase','Texto AlTeRnAdO','Para bromas.','claro que sí',s=>[...s].map((c,i)=>i%2?c.toLowerCase():c.toUpperCase()).join(''));
X('clave-cesar','lock','Clave César','Recorre tres letras.','nos vemos a las ocho',s=>s.replace(/[a-z]/gi,c=>{const b=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-b+3)%26+b)}));
X('base64','code','Codificar en Base64','Texto a Base64.','Tsuki',s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))));

const E=(id,i,n,d,f,fn)=>calc('escuela',id,i,n,d,f,fn),R=x=>fmt(x,4);
E('promedio-ponderado','functions','Promedio ponderado','Calificación y peso en %.',[Tx('l','Pares calificación:peso','9:30, 8:30, 10:40')],v=>{const a=v.l.split(',').map(x=>x.trim().split(':').map(Number));if(a.some(p=>p.length!==2||p.some(isNaN)))throw new Error('Formato: 9:30, 8:70');const w=a.reduce((s,p)=>s+p[1],0);if(!w)throw new Error('Los pesos suman cero.');return `Promedio ${R(a.reduce((s,p)=>s+p[0]*p[1],0)/w)}`});
E('circulo','circle','Círculo','Área y perímetro.',[N('r','Radio',5)],v=>{pos(v.r);return `Área ${R(Math.PI*v.r**2)}\nPerímetro ${R(2*Math.PI*v.r)}`});
E('rectangulo','rectangle','Rectángulo','Área, perímetro y diagonal.',[N('a','Base',6),N('b','Altura',4)],v=>{pos(v.a,v.b);return `Área ${R(v.a*v.b)}\nPerímetro ${R(2*(v.a+v.b))}\nDiagonal ${R(Math.hypot(v.a,v.b))}`});
E('triangulo','change_history','Triángulo','Área.',[N('b','Base',8),N('h','Altura',5)],v=>{pos(v.b,v.h);return `Área ${R(v.b*v.h/2)}`});
E('trapecio','pentagon','Trapecio','Área.',[N('a','Base mayor',10),N('b','Base menor',6),N('h','Altura',4)],v=>{pos(v.a,v.b,v.h);return `Área ${R((v.a+v.b)*v.h/2)}`});
E('caja','deployed_code','Prisma rectangular','Volumen y superficie.',[N('a','Largo',5),N('b','Ancho',3),N('c','Alto',2)],v=>{pos(v.a,v.b,v.c);return `Volumen ${R(v.a*v.b*v.c)}\nSuperficie ${R(2*(v.a*v.b+v.a*v.c+v.b*v.c))}`});
E('cilindro','database','Cilindro','Volumen y área.',[N('r','Radio',3),N('h','Altura',10)],v=>{pos(v.r,v.h);return `Volumen ${R(Math.PI*v.r**2*v.h)}\nÁrea total ${R(2*Math.PI*v.r*(v.r+v.h))}`});
E('esfera','sports_basketball','Esfera','Volumen y área.',[N('r','Radio',5)],v=>{pos(v.r);return `Volumen ${R(4/3*Math.PI*v.r**3)}\nÁrea ${R(4*Math.PI*v.r**2)}`});
E('cono','filter_list','Cono','Volumen.',[N('r','Radio',3),N('h','Altura',7)],v=>{pos(v.r,v.h);return `Volumen ${R(Math.PI*v.r**2*v.h/3)}`});
E('pitagoras','square_foot','Teorema de Pitágoras','Hipotenusa.',[N('a','Cateto a',3),N('b','Cateto b',4)],v=>{pos(v.a,v.b);return `c = ${R(Math.hypot(v.a,v.b))}`});
E('regla-tres','rule','Regla de tres','Directa e inversa.',[N('a','Si A',3),N('b','es a B',45),N('c','entonces C',7)],v=>{pos(v.a,v.c);return `Directa: ${R(v.b*v.c/v.a)}\nInversa: ${R(v.a*v.b/v.c)}`});
E('lineal','show_chart','Ecuación de primer grado','ax + b = c',[N('a','a',2),N('b','b',3),N('c','c',11)],v=>v.a?`x = ${R((v.c-v.b)/v.a)}`:'a no puede ser cero');
E('cuadratica','ssid_chart','Ecuación cuadrática','ax² + bx + c = 0',[N('a','a',1),N('b','b',-3),N('c','c',2)],v=>{if(!v.a)return 'a no puede ser cero';const d=v.b**2-4*v.a*v.c,p=-v.b/(2*v.a),q=Math.sqrt(Math.abs(d))/(2*Math.abs(v.a));return d<0?`x = ${R(p)} ± ${R(q)} i`:`x₁ = ${R(p+q)}\nx₂ = ${R(p-q)}`});
const int=(...a)=>{if(a.some(x=>!Number.isInteger(x)||x<1||x>1e9))throw new Error('Usa enteros entre 1 y 1,000,000,000.')},gcd=(a,b)=>b?gcd(b,a%b):a,fac=n=>{const r=[];for(let d=2;d*d<=n;d++)while(!(n%d)){r.push(d);n/=d}if(n>1)r.push(n);return r};
E('mcd-mcm','join_inner','MCD y MCM','De dos números.',[N('a','Número 1',24),N('b','Número 2',36)],v=>{int(v.a,v.b);const g=gcd(v.a,v.b);return `MCD ${g}\nMCM ${fmt(v.a/g*v.b,0)}`});
E('primo','looks_one','¿Es primo?','Comprueba un número.',[N('n','Número',97)],v=>{int(v.n);return v.n>1&&fac(v.n).length===1?'Sí es primo':'No es primo'});
E('factores','account_tree','Factores primos','Descomposición.',[N('n','Número',360)],v=>{int(v.n);return v.n<2?'No tiene factores primos':fac(v.n).join(' × ')});
E('factorial','priority_high','Factorial','De 0 a 170.',[N('n','n',10)],v=>{if(!Number.isInteger(v.n)||v.n<0||v.n>170)throw new Error('Entero de 0 a 170.');let r=1;for(let i=2;i<=v.n;i++)r*=i;return r>1e15?r.toExponential(6):fmt(r,0)});
E('simplificar','compress','Simplificar fracción','A su mínima expresión.',[N('a','Numerador',42),N('b','Denominador',56)],v=>{int(v.a,v.b);const g=gcd(v.a,v.b);return `${v.a/g}/${v.b/g} = ${R(v.a/v.b)}`});
E('fracciones','calculate','Operar fracciones','Suma, resta, producto y cociente.',[N('a','Numerador 1',1),N('b','Denominador 1',2),N('c','Numerador 2',1),N('d','Denominador 2',3)],v=>{int(v.a,v.b,v.c,v.d);const s=(n,d)=>{const g=gcd(Math.abs(n),d)||1;return `${n/g}/${d/g}`};return `Suma ${s(v.a*v.d+v.c*v.b,v.b*v.d)}\nResta ${s(v.a*v.d-v.c*v.b,v.b*v.d)}\nProducto ${s(v.a*v.c,v.b*v.d)}\nCociente ${s(v.a*v.d,v.b*v.c)}`});
E('estadistica','bar_chart','Media, mediana y moda','Separa con comas.',[Tx('l','Datos','4, 8, 6, 8, 10')],v=>{const a=v.l.split(/[,\s]+/).filter(Boolean).map(Number).sort((x,y)=>x-y);if(!a.length||a.some(isNaN))throw new Error('Solo números.');const m={};a.forEach(x=>m[x]=(m[x]||0)+1);const top=Math.max(...Object.values(m)),h=a.length/2;return `Media ${R(a.reduce((x,y)=>x+y)/a.length)}\nMediana ${R(a.length%2?a[h|0]:(a[h-1]+a[h])/2)}\nModa ${top>1?Object.keys(m).filter(k=>m[k]===top).join(', '):'no hay'}\nRango ${R(a.at(-1)-a[0])}`});
const PT=[N('a','x₁',1),N('b','y₁',2),N('c','x₂',4),N('d','y₂',6)];
E('distancia','straighten','Distancia entre puntos','Plano cartesiano.',PT,v=>`d = ${R(Math.hypot(v.c-v.a,v.d-v.b))}\nPunto medio (${R((v.a+v.c)/2)}, ${R((v.b+v.d)/2)})`);
E('pendiente','trending_up','Pendiente de una recta','Entre dos puntos.',PT,v=>v.c===v.a?'Recta vertical: sin pendiente':`m = ${R((v.d-v.b)/(v.c-v.a))}`);
E('mru','speed','Movimiento uniforme','Velocidad.',[N('d','Distancia (m)',100),N('t','Tiempo (s)',12)],v=>{pos(v.t);return `v = ${R(v.d/v.t)} m/s\n${R(v.d/v.t*3.6)} km/h`});
E('densidad','science','Densidad','Masa entre volumen.',[N('m','Masa (g)',270),N('v','Volumen (cm³)',100)],v=>{pos(v.v);return `${R(v.m/v.v)} g/cm³`});
E('ohm','electrical_services','Ley de Ohm','Corriente y potencia.',[N('v','Voltaje (V)',12),N('r','Resistencia (Ω)',60)],v=>{pos(v.r);return `I = ${R(v.v/v.r)} A\nP = ${R(v.v**2/v.r)} W`});
})();
