const $=id=>document.getElementById(id),put=(id,v)=>$(id).innerHTML=v,buttons=(a,fn,n)=>a.map((v,i)=>`<button class="${i===n?'on':''}" onclick="${fn}(${i})">${v}</button>`).join(''),reveal=(answer,label='Mostrar interpretación')=>'<details><summary>'+label+'</summary><p>'+answer+'</p></details>'
let ac,bus,timers=[],playing=false,book=0,part=0,mode=0
function audio(){if(!ac){ac=new AudioContext();let conv=ac.createConvolver(),ir=ac.createBuffer(2,ac.sampleRate*2.7,ac.sampleRate);for(let j=0;j<2;j++){let v=ir.getChannelData(j);for(let i=0;i<v.length;i++)v[i]=(Math.random()*2-1)*(1-i/v.length)**3}conv.buffer=ir;let wet=ac.createGain();wet.gain.value=.46;conv.connect(wet).connect(ac.destination);bus=ac.createGain();bus.connect(conv);bus.connect(ac.destination)}ac.resume()}
function tone(n,d=1.1,t=0,v=.075,bell=false){audio();let now=ac.currentTime+t;[1,2,bell?2.76:3,4].forEach((a,i)=>{let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=440*2**((n-69)/12)*a;g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(v/[1,3,6,9][i],now+(bell?.01:.12));g.gain.exponentialRampToValueAtTime(.0001,now+d);o.connect(g).connect(bus);o.start(now);o.stop(now+d+.1)})}
function stop(){timers.forEach(clearTimeout);timers=[];playing=false;if(bus){bus.disconnect();bus=null;ac.close();ac=null}musicLight.intensity=48}
function closeBox(){stop();$('console').hidden=true}
function panel(s){$('console').hidden=false;put('console','<button class="close" aria-label="Cerrar" onclick="closeBox()">×</button>'+s)}
function enter(i=0){$('legend').className='';document.body.className='';$('church').className='on';$('lab').className='';for(let id of ['hero','shade','credit'])$(id).hidden=true;$('bar').hidden=false;closeBox();travel(i);put('views',buttons(['Nave','Altar','Tribuna'],'enter',i));if(i===0)panel('<small>Visita libre</small><h3>Desde la nave</h3><p>Arrastra para mirar. Avanza y retrocede con las flechas o usa WASD. Pulsa en Tribuna para acercarte al órgano.</p><button onclick="closeBox()">Explorar</button>')}

function night(i){travel([0,1,2][i]);let n=[['El último oficio','Enfermo, maese Pérez pide tocar una vez más. Muere durante la misa.','¿Qué transforma su oficio en vocación?','Su insistencia en volver al instrumento pese a la enfermedad convierte la ejecución en una entrega vital.'],['El rival','Un músico rival ocupa el puesto. La interpretación maravilla incluso a quienes lo rechazaban.','¿Basta con ver al músico para saber quién toca?','El contraste entre la fama del sustituto y lo que se oye separa por primera vez la presencia física de la autoría.'],['El banco vacío','La hija se aparta del teclado. Los fieles miran hacia la tribuna y la música continúa.','¿Qué ven los fieles y qué deducen?','La multitud ve un asiento vacío y oye el órgano. Reconocer al padre como intérprete exige dar un paso del indicio a la interpretación.']][i];panel('<small>Nochebuena '+['I','II','III'][i]+'</small><h3>'+n[0]+'</h3><p>'+n[1]+'</p><p>'+n[2]+'</p>'+reveal(n[3])+'<div class="row">'+buttons(['I','II','III'],'night',i)+'</div>')}
const poem=`Cuando en la noche te envuelven
las alas de tul del sueño,
y tus tendidas pestañas
semejan arcos de ébano,
por escuchar los latidos
de tu corazón inquieto
y reclinar tu dormida
cabeza sobre mi pecho,
diera, alma mía,
cuanto poseo:
¡la luz, el aire
y el pensamiento!
Cuando se clavan tus ojos
en un invisible objeto,
y tus labios ilumina
de una sonrisa el reflejo,
por leer sobre tu frente
el callado pensamiento
que pasa como la nube
del mar sobre el ancho espejo,
diera, alma mía,
cuanto deseo:
¡la fama, el oro,
la gloria, el genio!
Cuando enmudece tu lengua,
y se apresura tu aliento,
y tus mejillas se encienden,
y entornas tus ojos negros,
por ver entre sus pestañas
brillar con húmedo fuego
la ardiente chispa que brota
del volcán de los deseos,
diera, alma mía,
por cuanto espero,
¡la fe, el espíritu,
la tierra, el cielo!`.split('\n')
const metric=['Cuan · do_en · la · no · che · te_en · vuel · ven','las · a · las · de · tul · del · sue · ño','y · tus · ten · di · das · pes · ta · ñas','se · me · jan · ar · cos · de · é · ba · no','por · es · cu · char · los · la · ti · dos','de · tu · co · ra · zón · in · quie · to','y · re · cli · nar · tu · dor · mi · da','ca · be · za · so · bre · mi · pe · cho','die · ra_al · ma · mí · a','cuan · to · po · se · o','la · luz · el · ai · re','y_el · pen · sa · mien · to']
const steps=['Lectura','Localización','Tema','Estructura','Lenguaje','Conclusión']
const guide=[
[['¿Qué llega a hacer el yo y qué se limita a desear?','Subraya los infinitivos y busca su verbo principal. La acción queda en suspenso hasta «diera». La escena formula una oferta imaginada.'],['¿Quién habla y en qué tradición se sitúa?','Poema lírico de Gustavo Adolfo Bécquer, publicado en el Almanaque de El Museo Universal para 1868. La intimidad de la apelación y la canción de aparente sencillez se apoyan en una construcción rigurosa. Conviene distinguir la voz del poema de la biografía del autor.'],['¿Basta con decir «el amor»?','El yo ofrece renunciar a cuanto tiene, ambiciona y espera por acceder a la intimidad de la amada. La hipérbole mide el deseo de quien habla. La mujer nunca confirma su lectura.'],['¿Qué se repite y qué avanza?','Cada serie de doce versos encadena una circunstancia temporal (1–4), una aspiración introducida por «por» (5–8) y la oferta (9–12). Escuchar, leer y ver conducen del latido al pensamiento y al deseo. La simetría permite medir la escalada.'],['¿Por qué el verbo principal llega tan tarde?','La subordinación demora la oferta ocho versos. El acortamiento métrico acelera la enumeración final. El apóstrofe «alma mía» recupera en cada cierre la intimidad del diálogo, aunque el tú permanezca en silencio. Pulsa cualquier verso para ampliar el análisis.'],['¿La repetición acerca al yo a la mujer?','La forma vuelve tres veces al mismo punto. La oferta crece, pero la respuesta nunca llega. Esa tensión permite leer el poema como una dramatización del límite del conocimiento amoroso.']],
[['¿Cómo se representa algo que no podemos oír en la página?','Separa las palabras que nombran sonidos de las que describen movimiento, luz o materia. En la pantalla se distinguen citas breves y paráfrasis.'],['¿Quién cuenta la historia?','En esta leyenda sevillana, un narrador introduce el relato que le transmitió una mujer en Santa Inés. El habla vecinal y la descripción elevada del oficio producen registros distintos. El pasaje pertenece al apartado II, en la primera Nochebuena.'],['¿Qué relación establece el texto entre música y culto?','La ejecución del artista se presenta como un diálogo entre la tierra y el cielo. La percepción colectiva de lo sagrado prepara la posibilidad de que la música sobreviva al ejecutante.'],['¿Cómo se organiza el pasaje dentro de la leyenda?','La pieza crece, alcanza una plenitud coral y se concentra en una nota. En el conjunto, las tres misas repiten una situación con distinta relación entre intérprete y sonido. El relato enmarcado añade la distancia temporal de quien recoge la tradición.'],['¿Cuándo deja de describirse un sonido físico?','Primero una comparación permite imaginar una voz ascendente. Después el narrador identifica la respuesta con los ángeles. El cambio de modalidad convierte una semejanza en afirmación y prepara el prodigio final. Pulsa cada movimiento para ver sus recursos.'],['¿Por qué importa que el banco quede vacío?','El primer concierto ha enseñado al lector a aceptar que el sonido pueda proceder de otro plano. El desenlace convierte esa figuración en un problema de autoría perceptible para toda la congregación.']]]
const closeRead=[
['El sueño adquiere alas de tela. Una experiencia intangible envuelve físicamente al tú.','El arco de ébano transforma la pestaña en un objeto negro y curvo. El símil fija la mirada en lo exterior.','Escuchar exige proximidad. El latido es un signo corporal que admite más de una interpretación.','El corte tras «dormida» separa adjetivo y sustantivo. El verso siguiente completa el gesto de acogida.','«Diera» equivale aquí a «daría». La oferta queda en el plano hipotético.','Luz, aire y pensamiento reúnen las condiciones de la vida física y mental.'],
['Los ojos se fijan en algo que el yo no puede ver. La perspectiva del observador tiene un límite.','El hipérbaton retrasa el sujeto, «el reflejo». El efecto luminoso precede a su causa.','La frente se convierte en una página. El pensamiento calla y el yo aspira a leerlo.','En el símil, el pensamiento cruza la frente como la nube cruza el reflejo del mar. La imagen sugiere fugacidad.','La variación de «poseo» a «deseo» introduce bienes todavía ausentes.','La enumeración coloca el genio junto al éxito social y material. ¿Qué significa que un poeta renuncie al genio?'],
['El silencio de la lengua contrasta con la aceleración del aliento. El cuerpo sigue comunicando.','La reiteración de la conjunción acumula indicios. ¿Prueban lo que el hablante cree ver?','«Húmedo fuego» aproxima cualidades en tensión. El brillo ocular se interpreta como ardor.','Chispa y volcán enlazan una manifestación diminuta y una fuerza interior inmensa.','La variante «por cuanto espero» rompe la estricta identidad de los cierres. Conviene cotejar la edición utilizada.','Tierra y cielo abarcan dos órdenes de existencia. El final lleva la renuncia hasta la totalidad.']]
let drafts=['','']
function home(){closeBox();document.body.className='';for(let id of ['hero','shade','credit'])$(id).hidden=false;$('bar').hidden=true;$('legend').className=$('lab').className='';$('church').className='on';travel(0)}
function study(b=0){silence();$('notebook').hidden=!!b;drafts[book]=$('draft').value;$('draft').value=drafts[b];closeBox();document.body.className=b?'paper legend':'paper';$('legend').className=b?'on':'';$('lab').className=b?'':'on';$('church').className='';$('poemSource').hidden=!!b;$('legendSource').hidden=!b;book=b;part=mode=0;render();scrollTo(0,0)}
function change(i){stop();part=i;render()}
function tool(i){stop();mode=i;render()}
function render(){
$('excerpt').classList.toggle('subtle',!showMarks);
$('notes').scrollTop=0;
if(book===1)return legendPage()
put('meta','Gustavo Adolfo Bécquer · Poesía')
put('title','Rima XXV')
put('tools',book===2?'':buttons(['Comentario','Métrica','Experimento','Reto'],'tool',mode)+(mode===0?markControl():''))
put('parts',buttons(['I · Sueño','II · Pensamiento','III · Deseo','Texto íntegro'],'change',part))
let p=part===3&&!book?0:part
put('excerpt',poem.map((s,i)=>part===3||Math.floor(i/12)===p?`<span tabindex="0" onkeydown="if(event.target===this&&event.key==='Enter')line(${i})" onclick="line(${i})"><sup>${i+1}</sup>${i%12>=8?'　':''}${mode===0?annotate(s,i+1):s}</span>${mode===1?'　<small>'+(i%12<8?'8':'5')+'</small>':''}\n${i%12===11?'\n':''}`:'').join(''))
let content='<div id="zoom" aria-live="polite"></div>'
if(mode===0)content+='<small>Comentario · Lázaro Carreter</small>'+guide[book].map(([q,a],i)=>reveal('<b>'+q+'</b></p><p>'+a,(i+1)+' · '+steps[i])).join('')
if(mode===1)content+='<h3>Del octosílabo al pentasílabo</h3><p>Ocho versos largos y cuatro breves por serie. La asonancia é–o en los pares atraviesa el cambio de metro. En «ébano», esdrújula, la vocal postónica interna no cuenta para la asonancia.</p><p>El v. 4 admite <b>de / é</b> en hiato para conservar ocho sílabas tras el ajuste esdrújulo. Con sinalefa resulta heptasílabo. Compara ambas lecturas.</p>'+reveal(metric.map((s,i)=>(i+1)+'　'+s).join('<br>'),'Escansión de la primera serie')+'<button onclick="pulse()">▶ Pulsos de 8 y 5</button><p id="count"></p>'
if(mode===2){let [a,b,c]=[['Diera, alma mía','Doy, alma mía','El presente convierte la disposición hipotética en una entrega que el hablante afirma realizar.'],['y tus labios ilumina / de una sonrisa el reflejo','El reflejo de una sonrisa ilumina tus labios.','Al anticipar el sujeto desaparece la espera que conducía desde los labios hasta la causa del brillo.'],['poseo → deseo → espero','espero → deseo → poseo','El orden inverso vuelve a la esfera inmediata y pierde la expansión final hacia tierra y cielo.']][p]
content+='<small>Reescritura experimental</small><h3 id="variant">'+a+'</h3><button id="swap">Cambiar versión</button><p>¿Qué efecto se pierde o se gana con esta modificación?</p>'+reveal(c);setTimeout(()=>{if($('swap'))$('swap').onclick=()=>$('variant').textContent=$('variant').textContent===a?b:a},0)}
if(mode===3){let [q,...opts]=[['¿Qué expresa «diera»?','Una oferta hipotética','Una acción pasada segura','Una orden'],['¿Cuál es el sujeto de «ilumina»?','El reflejo','Los labios','La frente'],['¿Qué relación guardan chispa y volcán?','Signo mínimo y fuerza inmensa','Dos objetos literales','Una comparación temporal']][p]
let correct=opts[0];opts.push(...opts.splice(0,(p+1)%3));content+='<h3>'+q+'</h3>'+opts.map(o=>'<p><button onclick="answer('+(o===correct)+')">'+o+'</button></p>').join('')+'<div id="feedback"></div>'}
put('notes',content);if(mode===0)put('zoom',hintText())}
function answer(ok){put('feedback',ok?'Correcto. '+(closeRead[part%3][[4,1,3][part%3]])+'<p><button onclick="change((part+1)%(book?6:3))">Siguiente reto →</button></p>':'Revisa el pasaje y prueba otra vez.')}
function line(i){clearMarks();$('notes').scrollTop=0;if(mode!==0)tool(0);put('zoom','<small>Versos '+(i-i%2+1)+'–'+(i-i%2+2)+'</small><p>'+closeRead[Math.floor(i/12)][Math.floor(i%12/2)]+'</p>');document.querySelectorAll('article > span').forEach(e=>e.classList.toggle('focus',Math.floor((Number(e.firstChild.textContent)-1)/2)===Math.floor(i/2)));if(innerWidth<=850)$('zoom').scrollIntoView()}
function pulse(){stop();audio();for(let i=0;i<13;i++)timers.push(setTimeout(()=>{tone(i===0||i===8?76:69,.23);put('count',i<8?(i+1)+' / 8':(i-7)+' / 5')},i*385))}
function save(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('draft').value],{type:'text/plain'}));a.download=book?'Notas-Maese-Perez.txt':'Notas-Rima-XXV.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}

const passage=["Pasó el introito, y el evangelio, y el ofertorio, y llegó el instante solemne en que el sacerdote, después de haberla consagrado, toma con la extremidad de sus dedos la sagrada forma y comienza a elevarla.", "Una nube de incienso que se desenvolvía en ondas azuladas llenó el ámbito de la iglesia. Las campanillas repicaron con un sonido vibrante y maese Pérez puso sus crispadas manos sobre las teclas del órgano.", "Las cien voces de sus tubos de metal resonaron en un acorde majestuoso y prolongado, que se perdió poco a poco, como si una ráfaga de aire hubiese arrebatado sus últimos ecos.", "A este primer acorde, que parecía una voz que se elevaba desde la tierra al cielo, respondió otro lejano y suave, que fue creciendo, creciendo, hasta convertirse en un torrente de atronadora armonía. Era la voz de los ángeles que, atravesando los espacios, llegaba al mundo.", "Después comenzaron a oírse como unos himnos distantes que entonaban las jerarquías de serafines. Mil himnos a la vez, que al confundirse formaban uno solo que, no obstante, sólo era el acompañamiento de una extraña melodía, que parecía flotar sobre aquel océano de acordes misteriosos, como un jirón de niebla sobre las olas del mar.", "Luego fueron perdiéndose unos cantos; después, otros. La combinación se simplificaba. Ya no eran más que dos voces, cuyos ecos se confundían entre sí; luego quedó una aislada, sosteniendo una nota brillante como un hilo de luz. El sacerdote inclinó la frente, y por encima de su cabeza cana, y como a través de una gasa azul que fingía el humo del incienso, apareció la hostia a los ojos de los fieles. En aquel instante, la nota que maese Pérez sostenía trinando se abrió, se abrió, y una explosión de armonía gigante estremeció la iglesia, en cuyos ángulos zumbaba el aire comprimido y cuyos vidrios de colores se estremecían en sus angostos ajimeces.", "De cada una de las notas que formaban aquel magnífico acorde se desarrolló un tema, y unos cerca, otros lejos, éstos brillantes, aquéllos sordos, diríase que las aguas y los pájaros, las brisas y las frondas, los hombres y los ángeles, la tierra y los cielos, cantaban, cada cual en su idioma, un himno al nacimiento del Salvador.", "La multitud escuchaba atónita y suspendida. En todos los ojos había una lágrima; en todos los espíritus, un profundo recogimiento.", "El sacerdote que oficiaba sentía temblar sus manos, porque aquel que levantaba en ellas, aquel a quien saludaban hombres y arcángeles, era su Dios, era su Dios, y le parecía haber visto abrirse los cielos y transfigurarse la hostia.", "El órgano proseguía sonando; pero sus voces se apagaban gradualmente, como una voz que se pierde de eco en eco y se aleja y se debilita al alejarse, cuando sonó un grito en la tribuna, un grito desgarrador, agudo, un grito de mujer.", "El órgano exhaló un sonido discorde y extraño, semejante a un sollozo, y quedó mudo.", "La multitud se agolpó a la escalera de la tribuna, hacia la que, arrancados de su éxtasis religioso, volvieron la mirada con ansiedad todos los fieles.", "—¿Qué ha sucedido? ¿Qué pasa? —se decían unos a otros, y nadie sabía responder, y todos se empeñaban en adivinarlo, y crecía la confusión, y el alboroto comenzaba a subir de punto, amenazando turbar el orden y el recogimiento propios de la iglesia.", "—¿Qué ha sido eso? —preguntaron las damas al asistente que, precedido de los ministriles, fue uno de los primeros a subir a la tribuna y que, pálido y con muestras de profundo pesar, se dirigía al puesto en donde le esperaba el arzobispo, ansioso, como todos, por saber la causa de aquel desorden.", "—¿Qué hay?", "—Que maese Pérez acaba de morir.", "En efecto, cuando los primeros fieles, después de atropellarse por la escalera, llegaron a la tribuna, vieron al pobre organista caído de boca sobre las teclas de su viejo instrumento, que aún vibraba sordamente, mientras su hija, arrodillada a sus pies, le llamaba en vano entre suspiros y sollozos."]
function musicState(on){
 $('music').textContent='♫ Música · '+(on?'ON':'OFF')
 $('music').setAttribute('aria-pressed',String(on))
}
function silence(){$('bg').pause();musicState(false)}
async function toggleMusic(){
 const bg=$('bg')
 if(!bg.paused){silence();return}
 bg.volume=.68
 try{await bg.play();musicState(!bg.paused)}catch(e){if(e.name!=='AbortError')$('music').textContent='♫ Reintentar música'}
}
const analysisText=[
['Lectura y comprensión','El fragmento comienza con la elevación de la hostia durante la misa del Gallo en Santa Inés. La música de maese Pérez absorbe la atención de los fieles hasta que un grito procedente de la tribuna interrumpe el recogimiento. Quienes suben encuentran al organista muerto sobre las teclas y a su hija arrodillada a sus pies.',
'El vocabulario litúrgico permite situar la acción. El «introito» es el canto de entrada y el «ofertorio» corresponde a la presentación de las ofrendas. La «sagrada forma» es la hostia consagrada. La disposición del templo también importa. El altar concentra las miradas mientras el músico toca en la tribuna, fuera del campo visual de buena parte de la congregación. Esta distancia explica que los fieles oigan las consecuencias de la muerte antes de descubrir qué ha sucedido.'],
['Localización','El texto pertenece al final del apartado II de <i>Maese Pérez el organista</i>, leyenda sevillana de Gustavo Adolfo Bécquer. En la España de la segunda mitad del siglo XIX, Bécquer reelabora la tradición romántica de la leyenda en prosa. La precisión de los lugares, las costumbres y las voces populares contribuye a hacer verosímil un relato en el que acabará por irrumpir lo sobrenatural.',
'En el marco inicial, un narrador en primera persona afirma haber oído la historia de labios de una demandadera del convento. Le sorprende que un órgano de sonido tan pobre haya merecido semejante fama. La mujer le explica que el instrumento antiguo desapareció hace años. El lector conoce así desde el comienzo la estrecha vinculación que la tradición establece entre el músico y un órgano concreto.',
'El pasaje corresponde a la primera de las tres Nochebuenas de la historia. Maese Pérez, ciego y gravemente enfermo, ha insistido en acudir a Santa Inés. En las dos celebraciones posteriores ocuparán su puesto el organista rival y la hija del protagonista. La primera interpretación proporcionará a los oyentes el modelo que les permitirá reconocer después la música del difunto.'],
['Tema','La muerte del artista en la culminación de su entrega a la música sacra y el tránsito del éxtasis colectivo al dolor íntimo de la hija.',
'La elección del punto de vista resulta decisiva para el tratamiento del tema. El lector participa primero de la impresión que la obra produce en sus oyentes. Solo al final descubre el coste físico de la ejecución y contempla al hombre que la ha hecho posible.'],
['Estructura','La acción sigue un orden cronológico. Dentro de esa continuidad se distinguen cuatro movimientos, delimitados por cambios en el sonido y en la atención de los asistentes.',
'<b>Primer movimiento (§§ 1–2).</b> La enumeración inicial resume varias partes de la misa y se detiene en la elevación. Al gesto del sacerdote que alza la hostia corresponde el de maese Pérez al posar las manos sobre el teclado. El adjetivo «crispadas» introduce el primer indicio de sufrimiento.',
'<b>Segundo movimiento (§§ 3–9).</b> Al acorde inicial responde otro que aumenta de intensidad. Los cantos se superponen y se reducen progresivamente hasta quedar una sola nota. En el momento en que aparece la hostia, esa nota vuelve a desplegarse en una multitud de temas. La descripción culmina en las reacciones de los fieles y del sacerdote.',
'<b>Tercer movimiento (§§ 10–11).</b> El grito de una mujer interrumpe la lenta extinción de la música. Una última disonancia precede al silencio. Estos dos párrafos enlazan la experiencia religiosa con la tragedia que acaba de suceder en la tribuna.',
'<b>Cuarto movimiento (§§ 12–17).</b> La multitud se vuelve hacia el lugar del que procede el grito. Las preguntas retrasan la noticia de la muerte. A la respuesta escueta del §16 sigue una escena de gran precisión visual que reúne al padre, al instrumento y a la hija.'],
['Análisis de la forma a partir del tema',
'<h4>5.1. Narrador y perspectiva</h4>El episodio está contado en tercera persona. La voz narrativa recoge la reacción de la multitud y accede incluso a la experiencia interior del sacerdote, a quien «le parecía haber visto abrirse los cielos» (§9). Ese conocimiento contrasta con la reserva que mantiene acerca de lo que sucede en la tribuna. El lector comparte durante unos instantes la incertidumbre de los fieles. La muerte queda fuera del relato directo y se reconstruye a partir de sus efectos.',
'<h4>5.2. Tiempo narrativo y aspecto verbal</h4>En el primer párrafo, los pretéritos «pasó» y «llegó» condensan buena parte de la ceremonia. Los presentes «toma» y «comienza» acercan después el gesto de la elevación. Bécquer dedica varios párrafos al breve intervalo en que el sacerdote levanta la hostia. La dilatación del tiempo narrativo reproduce la atención absorta de los oyentes.',
'En el §10, las formas durativas «proseguía sonando» y «se apagaban» crean una continuidad que el pretérito «sonó» corta bruscamente. El verbo que introduce el grito pertenece al mismo campo léxico que la música. Su aspecto puntual marca, sin embargo, el instante en que cambia el sentido de cuanto se oye.',
'<h4>5.3. Ritmo y sintaxis de la prosa</h4>La reduplicación «creciendo, creciendo» (§4) prolonga la percepción del aumento de intensidad. Más adelante, «se abrió, se abrió» (§6) insiste en el instante en que la nota aislada se expande. En el §7, las parejas «las aguas y los pájaros», «las brisas y las frondas», «los hombres y los ángeles» ensanchan el ámbito del canto hasta incluir «la tierra y los cielos». El paralelismo da unidad rítmica a esa diversidad.',
'El polisíndeton cambia de función a lo largo del pasaje. Al comienzo, la conjunción «y» enlaza las fases ordenadas del rito. En el §13 encadena la ignorancia de unos, las conjeturas de otros y el crecimiento del tumulto. La misma construcción sirve para expresar el orden de la ceremonia y su disolución.',
'<h4>5.4. Imágenes sensoriales y representación de la música</h4>El «torrente» (§4) hace perceptible la fuerza del acorde. La metáfora del «océano» y la comparación con el «jirón de niebla» (§5) permiten distinguir simultáneamente el fondo armónico y la melodía que flota sobre él. La imagen espacial da al lector una forma de percibir dos planos sonoros a la vez.',
'El proceso inverso conduce a la «nota brillante como un hilo de luz» (§6). La comparación de carácter sinestésico traduce la delgadez de la nota en una línea visible. La imagen orienta además la mirada hacia la hostia, que aparece inmediatamente después entre el humo del incienso. Sonido y visión coinciden en el momento culminante del rito.',
'<h4>5.5. La expresión de lo sobrenatural</h4>El primer acorde «parecía» una voz que ascendía. Al describir la respuesta, el narrador afirma que «Era la voz de los ángeles» (§4). El paso de la semejanza a la identificación da a la música un origen celestial. Las formas «diríase» (§7) y «le parecía» (§9) vuelven a introducir cierta distancia entre lo ocurrido y la percepción de quienes lo viven. En esta primera misa, el intérprete sigue siendo visible. El lenguaje prepara la aceptación del prodigio que tendrá lugar más adelante.',
'<h4>5.6. Personificación y desenlace</h4>En el §10, la repetición de «un grito» precisa gradualmente la información. Primero se indica su procedencia, después su cualidad acústica y por último que pertenece a una mujer. La identidad de la hija se reserva para el párrafo final.',
'El órgano «exhaló» un sonido semejante a un sollozo y «quedó mudo» (§11). La personificación atribuye al instrumento la respiración y el dolor de un ser humano. El símil adquiere pleno sentido al reaparecer los «sollozos» en la escena de la hija (§17). El paso del discurso directo de las preguntas a la concisión de «Que maese Pérez acaba de morir» interrumpe de golpe el tumulto verbal.'],
['Conclusión','Bécquer hace que el lector descubra la muerte del organista en el mismo orden en que la perciben los fieles. Primero se oye una ruptura en la armonía, después se busca su causa y solo al final se ve el cuerpo. Esa disposición convierte la descripción musical en el principal procedimiento narrativo del pasaje.',
'La última frase prolonga el relato más allá de la noticia de la muerte. El instrumento «aún» vibra mientras la hija llama «en vano» a su padre. En la oposición entre la persistencia física del sonido y la imposibilidad de obtener una respuesta humana se anuncia el motivo que desarrollarán las siguientes Nochebuenas, la supervivencia de la música después de la muerte del artista.']]
const definitions={
'Anáfora':'Repetición de una palabra o grupo de palabras al comienzo de unidades sucesivas o equivalentes.',
'Metáfora':'Una realidad se nombra mediante otra con la que se establece una relación de semejanza.',
'Símil':'Comparación explícita de dos realidades mediante un nexo o un verbo de semejanza.',
'Paralelismo':'Repetición de una misma construcción sintáctica con variaciones en sus términos.',
'Encabalgamiento':'La pausa final de un verso separa palabras estrechamente unidas por la sintaxis.',
'Apóstrofe':'El hablante se dirige directamente a un interlocutor mediante una invocación.',
'Hipérbole':'Exageración deliberada de una cantidad, una cualidad o una acción.',
'Gradación':'Ordenación de una serie de elementos según una progresión de intensidad o alcance.',
'Hipérbaton':'Alteración del orden sintáctico habitual de las palabras.',
'Polisíndeton':'Reiteración expresiva de conjunciones allí donde podrían omitirse.',
'Asíndeton':'Supresión de nexos en una serie cuyos miembros aparecen yuxtapuestos.',
'Oxímoron':'Unión de términos de significado aparentemente incompatible en una misma expresión.',
'Antítesis':'Contraposición de ideas o términos de significado opuesto.',
'Personificación':'Atribución de acciones o cualidades humanas a seres inanimados o abstractos.',
'Reduplicación':'Repetición inmediata de una misma palabra o secuencia para intensificarla.',
'Sinestesia':'Asociación de impresiones que pertenecen a sentidos distintos.',
'Elipsis':'Omisión de un elemento que se recupera por el contexto.',
'Enumeración':'Sucesión de elementos que desglosan o amplían una idea.',
'Metonimia':'Designación de una realidad por otra estrechamente relacionada con ella.',
'Correlación':'Correspondencia ordenada entre elementos de varias series.',
'Merismo':'Expresión de una totalidad mediante la mención de sus extremos o de partes complementarias.'}
const figures=[[
[[1,13,25],'Cuando','Anáfora','Los tres comienzos devuelven al lector al instante en que el yo observa a la amada. Cambian los signos que interpreta, pero la frase vuelve a dejar en suspenso lo que estaría dispuesto a dar.'],
[2,'las alas de tul del sueño','Metáfora','El sueño adquiere alas de una tela ligera. La imagen hace visible la delicadeza con que el sueño envuelve a la mujer y sugiere un velo que impide conocer su intimidad.'],
[4,'semejan arcos de ébano','Símil','El verbo «semejan» vincula las pestañas del verso anterior con la curvatura del arco y la negrura del ébano. El yo puede describir con precisión el contorno de los ojos cerrados, pero ignora qué sueña la mujer.'],
[5,'por escuchar','Paralelismo','«Por escuchar», «por leer» (v. 17) y «por ver» (v. 29) ocupan el mismo lugar en cada serie. El oído busca un latido, la lectura un pensamiento y la mirada una señal de deseo.'],
[7,'dormida','Encabalgamiento','«Dormida / cabeza» separa el adjetivo del sustantivo. El final del verso retiene la imagen del sueño y el siguiente completa el gesto de apoyo sobre el pecho.'],
[[9,21,33],'diera','Anáfora','En cada serie, el verbo principal se hace esperar ocho versos. Su regreso al inicio del primer pentasílabo señala el paso de la contemplación a la oferta hipotética.'],
[[9,21,33],'alma mía','Apóstrofe','El vocativo interrumpe la oferta con una llamada afectiva. El yo trata a la mujer como interlocutora íntima, aunque el poema nunca le concede una respuesta.'],
[10,'cuanto poseo','Gradación','La serie «poseo / deseo / espero» amplía el sacrificio desde los bienes presentes hasta las aspiraciones y la esperanza de trascendencia. La primera oferta fija la medida que las otras superan.'],
[11,'la luz, el aire','Enumeración','La serie se completa con «el pensamiento» en el verso siguiente. El yo entrega primero aquello que le permite ver y respirar y después la facultad misma de pensar.'],
[13,'se clavan tus ojos','Metáfora','La mirada adquiere la fuerza material de un objeto que se fija en otro. La intensidad de la atención contrasta con lo «invisible» de su destino para el observador.'],
[15,'y tus labios ilumina','Hipérbaton','El orden más habitual sería «el reflejo de una sonrisa ilumina tus labios». Al anteponer los labios y demorar el sujeto hasta el verso siguiente, el lector percibe el efecto antes de conocer su causa.'],
[16,'de una sonrisa el reflejo','Hipérbaton','El complemento «de una sonrisa» precede a «el reflejo». El sustantivo que identifica el indicio luminoso cierra el verso y sostiene la asonancia en é–o.'],
[17,'por leer sobre tu frente','Metáfora','La frente se convierte en una página y el pensamiento en una escritura. La imagen da forma al deseo imposible de conocer con certeza lo que otra persona calla.'],
[19,'como la nube','Símil','El pensamiento pasa por la frente como una nube por el espejo del mar. La imagen subraya la fugacidad del signo que el hablante quisiera descifrar.'],
[20,'del mar sobre el ancho espejo','Metáfora','La superficie marina es un espejo capaz de devolver una imagen pasajera. El yo busca en la frente un reflejo semejante de la vida interior. El orden invertido demora la aparición de «espejo».'],
[22,'cuanto deseo','Gradación','«Deseo» sustituye a «poseo» sin romper el molde métrico. Ahora el yo promete renunciar incluso a los bienes que ambiciona y todavía no posee.'],
[23,'la fama, el oro','Asíndeton','La serie continúa en el verso siguiente con «la gloria, el genio». La ausencia de conjunción final comprime cuatro aspiraciones en dos versos breves y precipita la oferta.'],
[24,'la gloria, el genio','Paralelismo','La misma secuencia de artículos y sustantivos del verso anterior empareja el éxito público con la facultad creadora. La renuncia alcanza al propio talento del poeta.'],
[25,'enmudece tu lengua','Metonimia','El órgano del habla representa la facultad de hablar. Al cesar la palabra, el observador intenta interpretar el aliento, el rubor y la mirada.'],
[[26,27,28],'y ','Polisíndeton','La conjunción abre tres versos sucesivos. Cada «y» añade un indicio corporal y prolonga la expectación antes de que el yo atribuya esos signos al deseo. También hay anáfora.'],
[27,'tus mejillas se encienden','Metáfora','El rubor aparece como una combustión. Esta primera señal visible prepara el fuego, la chispa y el volcán de los versos siguientes.'],
[29,'por ver','Paralelismo','El tercer infinitivo recupera la posición de «escuchar» y «leer». La visión busca confirmar una emoción íntima a partir de un brillo exterior.'],
[30,'húmedo fuego','Oxímoron','La humedad del ojo y el ardor atribuido al deseo se condensan en una imagen contradictoria. La expresión permite pasar de una observación física a la interpretación apasionada del yo.'],
[31,'la ardiente chispa','Metáfora','Un destello ocular se convierte en una chispa. Su pequeñez permite imaginar, por contraste, la fuerza inmensa que el hablante supone oculta bajo ese signo.'],
[32,'volcán de los deseos','Metáfora','El deseo adquiere la presión y el calor de un volcán. La distancia entre la chispa visible y el volcán imaginado revela cuánto añade la imaginación del hablante a lo que ve.'],
[34,'por cuanto espero','Gradación','El cierre cambia «poseo» y «deseo» por «espero». La oferta se extiende al futuro y al horizonte espiritual. Esta edición introduce además la preposición «por».'],
[35,'la fe, el espíritu','Hipérbole','El alcance de la oferta se vuelve extremo. Para descubrir una señal del deseo ajeno, el hablante se declara dispuesto a sacrificar incluso las bases de su propia vida espiritual.'],
[36,'la tierra, el cielo','Merismo','Los dos polos abarcan lo terrenal y lo trascendente. La última pareja convierte la oferta en una renuncia total y lleva la hipérbole amorosa a su culminación.']
],[
[1,'y el evangelio, y el ofertorio, y llegó','Polisíndeton','La reiteración ordena las etapas del rito y conduce a la elevación. En el §13, la misma conjunción encadena reacciones desordenadas. La forma se mantiene mientras cambia el estado de la congregación.'],
[3,'Las cien voces','Personificación','Los tubos adquieren voces y el instrumento se presenta como un coro. El paso de esa pluralidad inicial al órgano que queda «mudo» anticipa la muerte del músico.'],
[3,'como si una ráfaga de aire hubiese arrebatado sus últimos ecos','Símil','La pérdida gradual de intensidad se convierte en una acción que el lector puede imaginar. El aire parece llevarse físicamente los restos del acorde.'],
[4,'respondió otro','Personificación','El segundo acorde responde como un interlocutor. La sucesión musical se transforma en un diálogo entre la tierra y el cielo.'],
[4,'creciendo, creciendo','Reduplicación','Al repetir el gerundio, la prosa alarga la duración del ascenso. El lector tarda en llegar al torrente final y experimenta en el ritmo de la frase el aumento de intensidad.'],
[4,'torrente de atronadora armonía','Metáfora','El caudal y el empuje del agua dan cuerpo al volumen sonoro. El acorde que empezó lejano y suave adquiere una fuerza capaz de ocupar el templo.'],
[5,'Mil himnos a la vez','Hipérbole','La cifra expresa la imposibilidad de contar las voces. Que esa multiplicidad pueda fundirse en un solo himno acentúa la impresión de una música sobrehumana.'],
[5,'océano de acordes misteriosos','Metáfora','El acompañamiento se convierte en una extensión profunda sobre la que destaca otra melodía. La imagen permite distinguir planos musicales simultáneos.'],
[5,'como un jirón de niebla sobre las olas del mar','Símil','La niebla ligera parece flotar sobre las olas. Así se hace visible la independencia de la melodía respecto de la masa sonora que la sostiene.'],
[6,'después, otros','Elipsis','Se sobreentiende «fueron perdiéndose» y se recupera «cantos». Al desaparecer palabras de la segunda cláusula, también se abrevia la frase que cuenta la desaparición de las voces.'],
[6,'dos voces','Gradación','Los mil himnos del §5 se reducen a dos voces y finalmente a una. La gradación descendente concentra la atención del lector antes de la elevación.'],
[6,'una nota brillante como un hilo de luz','Sinestesia','El oído percibe la nota y la vista aporta el brillo y la finura del hilo. La comparación «como» une ambas sensaciones justo antes de que los fieles vean aparecer la hostia.'],
[6,'se abrió, se abrió','Reduplicación','El verbo se repite en el instante en que la nota aislada vuelve a desplegarse. La segunda aparición dilata el umbral entre la concentración y la explosión sonora.'],
[6,'una explosión de armonía gigante','Metáfora','La armonía adquiere la violencia de un estallido. Los vidrios que se estremecen prolongan esa imagen en una reacción física del edificio.'],
[7,'unos cerca, otros lejos','Antítesis','La oposición espacial permite distinguir temas simultáneos. La pareja «éstos brillantes, aquéllos sordos» añade después una diferencia de timbre.'],
[7,'las aguas y los pájaros, las brisas y las frondas, los hombres y los ángeles, la tierra y los cielos','Enumeración','Las parejas enlazadas por «y» ensanchan la escala del canto hasta incluir el universo. El paralelismo de las parejas integra elementos distintos en un ritmo común.'],
[8,'En todos los ojos había una lágrima; en todos los espíritus, un profundo recogimiento','Paralelismo','La repetición de «en todos los» vincula un signo visible con una emoción interior. En el segundo miembro se omite «había». El narrador atribuye una misma experiencia a toda la congregación.'],
[9,'aquel que levantaba en ellas, aquel a quien saludaban hombres y arcángeles','Anáfora','La insistencia en «aquel» demora la identificación con Dios. El gesto físico del sacerdote adquiere una dimensión cósmica al incluir el saludo de los arcángeles.'],
[9,'era su Dios, era su Dios','Reduplicación','La reiteración reproduce el asombro íntimo del sacerdote. El centro de la descripción pasa del conjunto de los fieles a una conciencia individual.'],
[10,'un grito en la tribuna, un grito desgarrador, agudo, un grito de mujer','Anáfora','Cada repetición de «un grito» precisa un dato. Se reconoce primero el lugar, después las cualidades del sonido y finalmente una voz femenina. La identidad de la hija aún queda en suspenso.'],
[11,'El órgano exhaló','Personificación','El verbo atribuye respiración al instrumento. Su último sonido parece un último aliento y comunica la muerte sin nombrarla todavía.'],
[11,'semejante a un sollozo','Símil','El acorde disonante se compara con el llanto humano. La comparación anticipa la última palabra del fragmento, «sollozos», referida ya a la hija.'],
[11,'quedó mudo','Personificación','La mudez del órgano responde a las «cien voces» del comienzo. El silencio del instrumento hace perceptible la ausencia del intérprete.'],
[13,'y nadie sabía responder, y todos se empeñaban en adivinarlo, y crecía la confusión','Polisíndeton','El encadenamiento de reacciones sin descanso reproduce el tumulto. Frente al orden ritual del inicio, las mismas conjunciones acumulan ahora incertidumbre.'],
[17,'aún vibraba sordamente','Antítesis','La persistencia del sonido contrasta con la llamada «en vano» de la hija. La oposición se construye entre las dos acciones de la frase final. El instrumento conserva la vibración cuando el padre ya no puede responder.']
]]
let showMarks=true
function markControl(){return '<button id="markControl" onclick="toggleMarks()">'+(showMarks?'Ocultar subrayados':'Mostrar subrayados')+'</button>'}
function toggleMarks(){showMarks=!showMarks;$('excerpt').classList.toggle('subtle',!showMarks);$('markControl').textContent=showMarks?'Ocultar subrayados':'Mostrar subrayados'}
function hintText(){return '<div class="cue"><small>Figuras retóricas</small><p>Pulsa una expresión del texto para ver la figura, su definición y su función en '+(book?'la escena':'el poema')+'.</p></div>'}
function annotate(s,n){
 let hits=[]
 figures[book].forEach(([where,str],id)=>{
 if(![where].flat().includes(n))return
 let at=s.indexOf(str)
 if(at<0)throw Error(str)
 hits.push([at,str.trimEnd().length,id])
 })
 hits.sort((a,b)=>b[0]-a[0])
 // El marcado fluye con el texto. Solo se mantiene indivisible la última palabra con sus signos.
 for(const [at,len,id] of hits){
  const end=at+len
  const signs=s.slice(end).match(/^[.,;:!?…»”’)\]]+/u)?.[0]||''
  const words=s.slice(at,end)
  const label=signs?words.replace(/\S+$/u,last=>'<span class="word-end">'+last+signs+'</span>'):words
  const open='<span class="phrase" data-id="'+id+'" role="button" tabindex="0" aria-pressed="false" onclick="event.stopPropagation();explain('+id+')" onkeydown="if(event.key===&quot;Enter&quot;||event.key===&quot; &quot;){event.preventDefault();this.click()}">'
  s=s.slice(0,at)+open+label+'</span>'+s.slice(end+signs.length)
 }
 return s
}
function clearMarks(){
 document.querySelectorAll('.phrase[aria-pressed=true]').forEach(e=>e.setAttribute('aria-pressed','false'))
 document.querySelectorAll('#excerpt .focus').forEach(e=>e.classList.remove('focus'))
}
function resetZoom(){clearMarks();put('zoom',hintText())}
function explain(id){
 clearMarks()
 let [where,str,fig,effect]=figures[book][id]
 document.querySelectorAll('.phrase[data-id="'+id+'"]').forEach(el=>el.setAttribute('aria-pressed','true'))
 let ref=(book?'Párrafo ':Array.isArray(where)?'Versos ':'Verso ')+[where].flat().join(', ')
 put('zoom','<section class="figureCard"><button class="close" aria-label="Cerrar ficha" onclick="resetZoom()">×</button><small>'+ref+'</small><h3>'+fig+'</h3><blockquote>«'+str.trim()+'»</blockquote><b>Definición</b><p>'+definitions[fig]+'</p><b>Función en '+(book?'el fragmento':'la Rima XXV')+'</b><p>'+effect+'</p></section>')
 $('notes').scrollTop=0
 
}
function fold(head,body){return '<details><summary>'+head+'</summary>'+body+'</details>'}
function commentary(){
 return analysisText.map(([title,...pars],i)=>{
 let body='',head='',chunk=''
 for(let para of pars){
 let m=para.match(/^<h4>(.*?)<\/h4>(.*)$/)
 if(m){if(head)body+=fold(head,chunk);head=m[1];chunk='<p>'+m[2]+'</p>'}
 else if(head)chunk+='<p>'+para+'</p>'
 else body+='<p>'+para+'</p>'
 }
 if(head)body+=fold(head,chunk)
 return fold((i+1)+'. '+title,body)
 }).join('')
}
function legendPage(){
 put('meta','Gustavo Adolfo Bécquer · Leyenda sevillana · Apartado II')
 put('title','Maese Pérez el organista')
 put('tools',markControl()+'<button onclick="printMode(false)">Imprimir fragmento</button><button onclick="printMode(true)">Imprimir comentario</button>')
 put('parts','')
 put('excerpt',passage.map((p,i)=>'<p><sup>'+(i+1)+'</sup>'+annotate(p,i+1)+'</p>').join(''))
 put('notes','<div id="zoom" aria-live="polite">'+hintText()+'</div><small>Comentario de texto</small>'+commentary())
}
function printMode(comment){
 let output=document.createElement('section')
 output.id='printed'
 output.innerHTML='<h2>Maese Pérez el organista</h2><p>Gustavo Adolfo Bécquer · Apartado II</p>'+(comment?analysisText.map(([t,...ps],i)=>'<h3>'+(i+1)+'. '+t+'</h3>'+ps.map(p=>p.startsWith('<h4>')?p.replace('</h4>','</h4><p>')+'</p>':'<p>'+p+'</p>').join('')).join(''):passage.map((p,i)=>'<p><sup>'+(i+1)+'</sup>'+p+'</p>').join(''))
 document.body.append(output);window.print();output.remove()
}
