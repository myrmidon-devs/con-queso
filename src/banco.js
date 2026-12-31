import './preguntas-f.js';
import './preguntas-g.js';
import './preguntas-p.js';
import './preguntas-guinos.js';
import './questions-f.js';
import './questions-g.js';
import './questions-p.js';

// Cada pregunta: [ambiente f/g/p, categoría, pregunta, verdad, nota, [mentira, mentira]]
export const Q=[
['f','Famosos','¿Qué manualidad hacía Taylor Swift en Navidad con sus amigas?','Bolas de nieve caseras','Con tarros de cristal, purpurina y adornos antiguos. Lo contó en 2011.',['Jerséis para sus gatos','Velas con olor a guitarra']],
['f','Famosos','¿En qué tipo de granja pasó su infancia Taylor Swift?','En una de árboles de Navidad','Estaba en Pensilvania, y le dedicó una canción.',['En una de avestruces','En una de calabazas gigantes']],
['f','Famosos','¿Qué cargo le ofrecieron a Einstein en 1952 y rechazó?','Presidente de Israel','Dijo que no tenía experiencia en tratar con la gente.',['Alcalde de Nueva York','Director de un circo']],
['f','Famosos','¿De qué trabajaba Harrison Ford antes de triunfar en el cine?','De carpintero','Hacía muebles y reformas en Los Ángeles.',['De peluquero canino','De vendedor de colchones']],
['f','Famosos','¿Qué trabajo de verano tuvo Christopher Walken a los 16 años?','Aprendiz de domador de leones','Trabajaba con una leona llamada Sheba.',['Doble de manos en anuncios','Repartidor de hielo en patines']],
['f','Famosos','¿Qué compró Nicolas Cage y tuvo que devolver a Mongolia?','Un cráneo de dinosaurio','Era de un tarbosaurio robado. Él no lo sabía.',['La silla de Gengis Kan','Un camello disecado']],
['f','Famosos','¿En qué se doctoró Brian May, guitarrista de Queen?','En astrofísica','Su tesis trata sobre el polvo del sistema solar.',['En historia del queso','En odontología']],
['f','Famosos','¿Qué concurso cuenta Dolly Parton que perdió?','Uno de imitadores de Dolly Parton','Se presentó de incógnito y casi nadie la aplaudió.',['Uno de comer sandías','Uno de cantar a la tirolesa']],
['f','Famosos','¿Qué logotipo de golosina diseñó Salvador Dalí?','El de Chupa Chups','La margarita es suya, de 1969.',['El de los Sugus','El de Conguitos']],
['f','Famosos','¿Qué estudió Rowan Atkinson, el actor de Mr. Bean?','Ingeniería eléctrica','Tiene un máster por Oxford.',['Derecho marítimo','Para ser cura']],
['f','Famosos','¿Qué era Steve Buscemi antes de ser actor?','Bombero','En Nueva York, durante cuatro años.',['Profesor de aeróbic','Árbitro de tenis']],
['f','Famosos','¿Qué aprendió a hacer la futura Isabel II en la Segunda Guerra Mundial?','Arreglar motores de camión','Se formó como conductora y mecánica del ejército.',['Descifrar mensajes en morse','Domar palomas mensajeras']],
['f','Famosos','¿Qué mascota se llevó el poeta Lord Byron a la universidad?','Un oso','El reglamento de Cambridge prohibía los perros, no los osos.',['Un pavo real','Una tortuga con ruedas']],
['f','Famosos','¿Dónde se guardan los cuadernos de Marie Curie?','En cajas forradas de plomo','Siguen siendo radiactivos.',['En una bodega de vino','En un submarino']],
['f','Famosos','¿Cómo se llamaba provisionalmente «Yesterday», de los Beatles?','Huevos revueltos','«Scrambled Eggs», hasta que Paul encontró la letra.',['Mi vecino Tom','Zapatos mojados']],
['f','Famosos','¿Qué ayudó a inventar la actriz Hedy Lamarr?','Un sistema para guiar torpedos por radio','El salto de frecuencia, precursor de técnicas inalámbricas actuales.',['El secador de pelo plegable','El semáforo para barcos']],
['f','Famosos','¿Qué probaba Roald Dahl en el colegio, años antes de escribir sobre chocolate?','Chocolatinas nuevas de Cadbury','La fábrica las enviaba a los alumnos para que las puntuaran.',['Paracaídas de juguete','Sopas de sobre para el ejército']],
['f','Famosos','¿Qué patentó el escritor Mark Twain?','Una tira ajustable para la ropa','Se parece mucho al cierre del sujetador.',['Un tintero que no se vuelca','Una gorra con ventilador']],
['g','Famosos','¿Qué parte del cuerpo perdió el astrónomo Tycho Brahe en un duelo?','Un trozo de nariz','Llevó una prótesis de metal toda la vida.',['Una oreja','Dos dedos del pie']],
['g','Famosos','¿Qué frase grosera tituló Mozart en un canon musical?','«Lámeme el culo»','«Leck mich im Arsch», de 1782.',['«Tu madre desafina»','«Huele a violinista»']],
['g','Famosos','¿Qué pidió el filósofo Jeremy Bentham que hicieran con su cadáver?','Vestirlo y exponerlo','Sigue sentado en una universidad de Londres.',['Lanzarlo desde un globo','Enterrarlo de pie con su loro']],
['g','Inventos','¿Dónde está enterrada parte de las cenizas del creador del bote de Pringles?','En un bote de Pringles','Lo pidió él y sus hijos lo cumplieron.',['Bajo la fábrica de patatas','En un campo de golf']],

['f','Leyes','¿Qué mascota no puedes tener sola en Suiza?','Una cobaya','La ley la considera un animal social.',['Un gato mayor de diez años','Un caracol']],
['f','Leyes','¿Qué golosina está prohibido vender en Singapur?','El chicle','Solo se permiten algunos con uso terapéutico.',['El regaliz negro','Las nubes de azúcar']],
['f','Leyes','¿A quién está prohibido dar de comer en Venecia?','A las palomas','Hay multa, incluso en la plaza de San Marcos.',['A los gondoleros de servicio','A los gatos de los puentes']],
['f','Leyes','¿Qué no puedes llevar en muchos yacimientos arqueológicos de Grecia?','Tacones altos','Dañan el mármol. Se prohibieron en 2009.',['Paraguas de colores','Sandalias con calcetines']],
['f','Leyes','¿Qué ropa es ilegal en Barbados, incluso para niños?','La de camuflaje','Está reservada a los militares.',['La de color amarillo chillón','Las camisetas de piratas']],
['f','Leyes','¿Qué prohibió Roma en 2005 a los dueños de peces?','Tenerlos en peceras redondas','La misma norma obligaba a pasear al perro.',['Ponerles nombre de emperador','Dejarlos solos en agosto']],
['f','Leyes','¿Qué bebida estuvo prohibida en Islandia hasta 1989?','La cerveza','El 1 de marzo todavía se celebra su vuelta.',['El café con leche','La leche de reno']],
['f','Leyes','¿Qué dulce infantil no se puede vender en Estados Unidos en su versión clásica?','El huevo Kinder Sorpresa','La ley no permite meter un juguete dentro de un dulce.',['El algodón de azúcar azul','Las piruletas con silbato']],
['f','Leyes','¿Por qué te pueden multar en una autopista alemana?','Por quedarte sin gasolina','Se considera una parada evitable.',['Por llevar el coche sucio','Por cantar con la ventanilla bajada']],
['g','Leyes','¿Con quién te puedes casar en Francia si lo autoriza el presidente?','Con una persona muerta','Hay que demostrar que ya queríais casaros.',['Con tu cuñada, pero solo en martes','Con alguien en coma']],
['g','Leyes','¿Qué es delito manejar «en circunstancias sospechosas» en el Reino Unido?','Un salmón','Lo dice la Ley del Salmón de 1986.',['Una tetera','Un saco de abono']],

['f','Animales','¿Qué forma tiene la caca del wombat?','De cubo','Así no rueda cuando marca su territorio.',['De estrella','De espiral perfecta']],
['f','Animales','¿Qué hacen algunas nutrias marinas para no separarse mientras duermen?','Se cogen de la mano','También se enrollan en algas.',['Se atan los bigotes','Se silban por turnos']],
['f','Animales','¿Qué tiene un pulpo por triplicado?','El corazón','Dos bombean hacia las branquias y uno al resto.',['El estómago','La lengua']],
['f','Animales','¿Qué regala un pingüino de Adelia para enamorar?','Una piedra','La necesitan para el nido. A veces la roban.',['Un pez sin cabeza','Una pluma suya']],
['f','Animales','¿De qué color es el líquido que protege la piel del hipopótamo?','Rojo','Funciona como crema solar y antibiótico.',['Azul turquesa','Plateado']],
['f','Animales','¿Con qué saborea la comida una mariposa?','Con las patas','Prueban la hoja al posarse.',['Con las alas','Con los ojos']],
['f','Animales','¿Qué lleva en las pinzas el cangrejo boxeador?','Anémonas vivas','Las agita como pompones para defenderse.',['Trozos de coral afilado','A sus crías']],
['f','Animales','¿Qué recuerdan los cuervos durante años?','La cara de quien les hizo daño','Y avisan a los demás cuervos.',['La matrícula de los coches','Su primer nido']],
['f','Animales','¿Con qué se orienta de noche el escarabajo pelotero?','Con la Vía Láctea','Se comprobó poniéndoles gorritas para taparles el cielo.',['Con el olor de su madre','Con el eco de la pelota']],
['f','Animales','¿Qué puede hacer la medusa Turritopsis cuando está herida?','Volver a su fase juvenil','Por eso la llaman la medusa inmortal.',['Partirse en dos y discutir','Cambiar de sexo']],
['f','Animales','¿Qué tienen los koalas casi iguales a los nuestros?','Las huellas dactilares','Cuesta distinguirlas incluso con microscopio.',['Los ronquidos','Las muelas del juicio']],
['f','Animales','¿Qué usan los delfines para llamarse entre ellos?','Un silbido propio, como un nombre','Responden cuando oyen el suyo.',['Golpes de cola en clave','Burbujas en forma de aro']],
['g','Animales','¿Qué hacen algunas libélulas para librarse de un macho pesado?','Hacerse las muertas','Se dejan caer y esperan a que se vaya.',['Presentarle a su hermana','Arrancarle un ala']],

['f','Historia','¿Cuál es el animal nacional de Escocia?','El unicornio','Aparece en su escudo desde la Edad Media.',['La oveja negra','El monstruo del lago Ness']],
['f','Historia','¿Contra qué animales perdió una «guerra» Australia en 1932?','Contra los emús','El ejército fue con ametralladoras y no pudo con ellos.',['Contra los conejos','Contra los canguros']],
['f','Historia','¿Qué trajo Liechtenstein de su última guerra, según la leyenda?','Un soldado de más','Se fueron 80 y, según se cuenta, volvieron 81.',['Una receta de fondue','La bandera equivocada']],
['f','Historia','¿Qué inundó Boston en 1919?','Melaza','Reventó un depósito y la ola fue mortal.',['Tinta de periódico','Sopa de almeja']],
['f','Historia','¿Qué no podían dejar de hacer decenas de vecinos de Estrasburgo en 1518?','Bailar','Se conoce como la epidemia de baile.',['Reírse','Contar hasta diez']],
['f','Historia','¿Para qué se vendía el kétchup en la década de 1830?','Como medicina','Lo anunciaban para la indigestión.',['Como pintura para muebles','Como cebo para pescar']],
['f','Historia','¿Qué animal fue soldado del ejército polaco en la Segunda Guerra Mundial?','Un oso','Se llamaba Wojtek y ayudaba con la munición.',['Un ganso','Una cabra con casco']],
['f','Historia','¿Con qué despertaban a los obreros británicos antes del despertador?','Disparando guisantes a la ventana','Otros usaban una caña larga. Era un oficio.',['Soltando gallos en la calle','Con un violín en la puerta']],
['f','Historia','¿De qué creía estar hecho el rey Carlos VI de Francia?','De cristal','No dejaba que lo tocaran por miedo a romperse.',['De mantequilla','De humo']],
['f','Historia','¿Por qué daban medallas olímpicas entre 1912 y 1948, además de deportes?','Por obras de arte','Pintura, escultura, música, literatura y arquitectura.',['Por el mejor bigote','Por animar en la grada']],
['f','Historia','¿Qué se afeitaban los egipcios cuando moría su gato, según Heródoto?','Las cejas','Era una señal de luto en toda la casa.',['La mitad de la cabeza','El brazo derecho']],
['g','Historia','¿Qué inundó un barrio de Londres en 1814?','Cerveza','Reventaron las cubas de una fábrica. Hubo muertos.',['Aceite de ballena','Vinagre']],
['g','Historia','¿A quién juzgó el papa Esteban VI en el año 897?','Al cadáver del papa Formoso','Lo sentaron en un trono y lo declararon culpable.',['A su propio burro','A un santo de madera']],
['g','Historia','¿Qué usó la CIA como espía en los años sesenta?','Un gato con micrófono','El proyecto se llamó Acoustic Kitty y fracasó.',['Un pavo adiestrado','Una estatua hueca']],
['g','Historia','¿A qué disparaban en los Juegos Olímpicos de París de 1900?','A palomas vivas','No se ha repetido como prueba.',['A botellas de champán','A globos con forma de rey']],

['f','Inventos','¿Qué fabricaba Nintendo cuando nació, en 1889?','Cartas para jugar','Naipes japoneses hechos a mano.',['Kimonos para muñecas','Palillos de lujo']],
['f','Inventos','¿Para qué servía la plastilina Play-Doh al principio?','Para limpiar el papel pintado','Quitaba el hollín de las paredes.',['Para tapar goteras','Para rellenar muelas']],
['f','Inventos','¿Qué querían crear los inventores del plástico de burbujas?','Un papel pintado con relieve','Nadie lo quería en su pared.',['Un traje de baño que flota','Un colchón para gatos']],
['f','Inventos','¿Qué profesión tenía uno de los creadores de la máquina de algodón de azúcar?','Dentista','William Morrison, en 1897. Negocio redondo.',['Sastre','Enterrador']],
['f','Inventos','¿Qué fabricaba Lamborghini antes que coches?','Tractores','Y siguen existiendo.',['Máquinas de coser','Campanas de iglesia']],
['f','Inventos','¿Qué vendía Samsung cuando empezó, en 1938?','Pescado seco y fideos','Era una pequeña empresa de comercio.',['Sombreros de paja','Jaulas para grillos']],
['f','Inventos','¿Con qué se jugaba antes de que existiera el frisbee?','Con moldes de tarta','De la pastelería Frisbie, de ahí el nombre.',['Con tapas de alcantarilla','Con sombreros de cura']],
['g','Inventos','¿Para qué se usaron las primeras motosierras?','Para ayudar en los partos','Eran pequeñas, a mano, y cortaban hueso.',['Para esculpir hielo','Para cortar jamones']],

['f','Cuerpo','¿Qué tiene de raro el hueso hioides?','No toca ningún otro hueso','Está en el cuello, sujeto por músculos.',['Suena al bostezar','Solo lo tienen los zurdos']],
['f','Cuerpo','¿Qué parte del ojo no tiene vasos sanguíneos?','La córnea','Toma el oxígeno directamente del aire.',['El párpado','El lagrimal']],
['f','Cuerpo','¿Qué les pasa a los astronautas tras unos meses en el espacio?','Crecen unos centímetros','La columna se estira y vuelve a su sitio en la Tierra.',['Se les rizan las pestañas','Pierden el acento']],
['f','Cuerpo','¿Qué hace estornudar a mucha gente sin estar resfriada?','Mirar una luz fuerte','Se llama reflejo fótico y es hereditario.',['Pensar en pimienta','Oír su nombre']],
['f','Cuerpo','¿Qué les falta a los dedos de la mano para moverse solos?','Músculos propios','Tiran de ellos desde la palma y el antebrazo.',['Nervios','Sangre de verdad']],

['f','Mundo','¿Qué cenan en Navidad muchas familias japonesas?','Pollo frito de KFC','Se encarga con semanas de antelación.',['Turrón con soja','Espaguetis fríos']],
['f','Mundo','¿Qué gana la pareja campeona de «cargar esposas» en Finlandia?','El peso de ella en cerveza','El mundial se celebra en Sonkajärvi.',['Una sauna portátil','Un reno con lazo']],
['f','Mundo','¿Qué persiguen cuesta abajo cada año en Gloucestershire, Inglaterra?','Un queso rodante','Suele acabar con algún hueso roto.',['Una bañera con ruedas','Al alcalde disfrazado']],
['f','Mundo','¿Sobre qué salta un hombre vestido de diablo en Castrillo de Murcia, Burgos?','Sobre bebés','Es el Colacho, en las fiestas del Corpus.',['Sobre hogueras de queso','Sobre los recién casados']],
['f','Mundo','¿De qué está lleno el pueblo japonés de Nagoro?','De muñecos de tamaño real','Una vecina los hizo al ir quedándose vacío.',['De buzones sin dueño','De relojes parados']],
['f','Mundo','¿Dónde vive casi toda la población de Whittier, en Alaska?','En el mismo edificio','Tiene hasta tienda y comisaría.',['En barcos varados','Bajo tierra']],
['f','Mundo','¿Quién fue durante años alcalde honorífico de Talkeetna, en Alaska?','Un gato','Se llamaba Stubbs.',['Un muñeco de nieve','El cartero']],
['f','Mundo','¿Qué acepta un banco italiano como garantía de un préstamo?','Quesos parmesanos','Los guarda y los cuida hasta que maduran.',['Violines','Recetas de la abuela']],
['f','Mundo','¿Cuál era la comida más robada del mundo, según un estudio de 2011?','El queso','Desaparecía cerca del 4 % de las tiendas.',['Las aceitunas','Los huevos de chocolate']],
['f','Mundo','¿Por qué se han modificado obras de carreteras en Islandia?','Para no molestar a los elfos','Se respetan rocas donde dicen que viven.',['Para no despertar a las ovejas','Porque el asfalto congelado canta']],
['f','Mundo','¿Quién es sir Nils Olav, nombrado caballero en Noruega?','Un pingüino','Vive en el zoo de Edimburgo.',['Un reno cojo','Un robot quitanieves']],
['f','Mundo','¿Qué forma tienen unas sandías carísimas de Japón?','Cuadrada','Crecen en moldes y casi todas son de adorno.',['De corazón partido','De gato']],
['f','Mundo','¿Qué ven muchos suecos en la tele cada Nochebuena?','Al Pato Donald','El mismo programa desde 1959.',['Una chimenea con anuncios','La final de curling']],
['f','Mundo','¿Qué te tiran encima en Dinamarca si cumples 25 años sin casarte?','Canela','A los 30 puede tocarte pimienta.',['Arenques','Harina y pintura azul']],
['f','Mundo','¿Qué es el plátano para los botánicos?','Una baya','La fresa, en cambio, no lo es.',['Una hierba enrollada','Una raíz']],
['f','Mundo','¿Qué tiene de raro un día en Venus?','Dura más que su año','Gira sobre sí mismo lentísimo.',['Amanece dos veces','No tiene mediodía']],
['g','Mundo','¿Qué lleva dentro el queso sardo casu marzu?','Larvas vivas','Está prohibido venderlo, y las larvas saltan.',['Tabaco','Hormigas borrachas']],
['g','Mundo','¿Quién le da el sabor a la corteza del queso mimolette?','Los ácaros','Se la van comiendo mientras madura.',['El sudor del quesero','Un hongo de los pies']],

['p','Animales','¿Qué usan los erizos equidna macho que tiene cuatro puntas?','El pene','Usan dos cada vez y van alternando.',['La lengua','El dedo de hacer cosquillas']],
['p','Animales','¿Qué animal tiene el pene más largo en proporción a su cuerpo?','El percebe y sus parientes','No se pueden mover, así que tienen que llegar.',['El colibrí','El hurón']],
['p','Animales','¿Cómo resuelven muchos conflictos los bonobos?','Con sexo','También lo usan para saludarse.',['A pedradas','Dejándose de hablar']],
['p','Animales','¿Qué hace un puercoespín macho para seducir a la hembra?','Orinarle encima','Y desde bastante lejos.',['Regalarle una púa','Aguantar la respiración']],
['p','Animales','¿Qué se clavan los caracoles de jardín al aparearse?','Un dardo del amor','Es de calcio y a veces hacen esgrima con él.',['Los cuernos','Una espina de rosal']],
['p','Animales','¿De qué muere el antequino macho, un marsupial australiano?','De tanto sexo','Puede pasar horas con cada hembra, hasta agotarse.',['De celos','De un susto al nacer sus crías']],
['p','Animales','¿Qué le pasa al macho de algunos peces abisales al encontrar pareja?','Se funde con ella para siempre','Queda pegado y casi reducido a testículos.',['Se vuelve transparente','Pierde la vista de la emoción']],
['p','Animales','¿Con qué hacen esgrima algunos gusanos planos?','Con el pene','El que pierde hace de madre.',['Con la lengua','Con un pelo del culo']],
['p','Animales','¿Qué les ponían a los pandas de un centro chino para animarlos?','Vídeos de otros pandas apareándose','La prensa lo llamó «porno para pandas».',['Baladas de los ochenta','Colonia de bambú']],
['p','Animales','¿Cómo cuelan los machos pequeños de sepia gigante su ligue ante el macho grande?','Disfrazándose de hembra','Cambian de color y pasan a su lado.',['Haciéndose los muertos','Soltando tinta y corriendo']],
['p','Animales','¿Cómo averigua una jirafa macho si la hembra está en celo?','Probando su orina','Le da toquecitos hasta que ella hace pis.',['Midiéndole el cuello','Oliéndole las pestañas']],
['p','Mundo','¿Qué colecciona un famoso museo de Reikiavik?','Penes','Tiene cientos, desde hámster hasta ballena.',['Consoladores vikingos','Cartas de despecho']],
['p','Mundo','¿Qué sacan en procesión en el festival Kanamara de Kawasaki?','Penes gigantes','Uno es rosa. Recaudan para luchar contra el VIH.',['Sujetadores bendecidos','Camas de matrimonio']],
['p','Mundo','¿Qué pintan en las fachadas de Bután para alejar los malos espíritus?','Penes','Muchos llevan lazo y hasta ojos.',['Suegras enfadadas','Culos sonrientes']],
['p','Mundo','¿Qué se repartió por cientos de miles en la villa olímpica de Río 2016?','Condones','Unos 450.000.',['Tapones para los oídos','Pastillas de menta']],
['p','Historia','¿Qué mueble encargó Eduardo VII para un burdel de París?','Una silla para hacer tríos','El «sillón del amor» le ahorraba esfuerzo, porque era muy corpulento.',['Una bañera con forma de caballo','Un trono que vibraba']],
['p','Historia','¿De qué se hacían muchos condones antes del látex y la goma?','De tripa de oveja','Se lavaban y se reutilizaban.',['De papel encerado','De piel de anguila']],
['p','Inventos','¿Para qué se estaba probando la Viagra cuando descubrieron su efecto?','Para la angina de pecho','Los voluntarios no querían devolver las pastillas.',['Para la caída del pelo','Para el mareo en barco']],
['p','Cuerpo','¿Qué dolor alivió el sexo a parte de los pacientes de un estudio alemán de 2013?','La migraña','A otros se la empeoró, así que «me duele la cabeza» sigue valiendo.',['El de muelas','El de juanetes']]
];
/** Categoría de los guiños a cada país: el motor saca uno cada pocas rondas. */
export const GUINO='Guiño';
// Añade los ficheros al banco. El orden importa: todos los móviles deben leer lo mismo.
function une(Q,textos){
  for(const k of ['f','g','p']){let cat='',pl='',blo=[];
    const cierra=()=>{if(pl)blo.forEach(([x,a,n],i)=>{const L=blo.length,o=[];for(let j=i*7+3;o.length<2;j++){const z=blo[j%L][1];if(z!==a&&!o.includes(z))o.push(z)}Q.push([k,cat,pl.replace('{}',x),a,n||'',o])});blo=[]};
    for(const li of (textos?.[k]||'').split('\n')){if(!li.trim())continue;
      if(li[0]==='@'){cierra();[cat,pl='']=li.slice(1).split('|')}
      else{const c=li.split('|');if(pl)blo.push(c);else Q.push([k,cat,c[0],c[1],c[2],[c[3],c[4]]])}}
    cierra()}
  return Q}
une(Q,globalThis.BANCO);une(Q,globalThis.GUINOS.es);
/** Las preguntas de cada idioma. No van emparejadas: hay cosas que solo funcionan en uno. */
export const PREGUNTAS={es:Q,en:une(une([],globalThis.BANCO_EN),globalThis.GUINOS.en)};

/** Explicación larga y fuente. Solo van aquí las que se han comprobado de verdad. */
export const FUENTES={
'¿Qué manualidad hacía Taylor Swift en Navidad con sus amigas?':['Las hizo con tarros de cristal, adornos de Navidad antiguos y mucha purpurina. Reconoció que era su primera vez y que sacó la idea de Pinterest.','Entrevista en la revista People, 2011'],
'¿Qué mascota no puedes tener sola en Suiza?':['Desde 2008, la ley suiza las trata como animales sociales: solas lo pasan mal, así que hay que tener dos como mínimo.','Ordenanza suiza de protección animal, artículo 13'],
'¿Hasta qué año no contó la cerveza como alcohol en la ley rusa?':['Todo lo que tuviera menos del 10 % de alcohol contaba como alimento, así que se vendía en cualquier quiosco y a cualquier hora.','Ley firmada en julio de 2011, contada por NPR y NBC News'],
'¿A quién demandó en 1995 un preso de Virginia por haberse emborrachado?':['Se reclamó cinco millones por violar sus propios derechos y pidió que pagara el Estado, porque en la cárcel no podía trabajar. La jueza lo llamó «ridículo».','The Virginian-Pilot, abril de 1995'],
'¿En qué se basaban unos falsos detectores de bombas que compró Irak?':['Empezó cambiándole la pegatina a un buscabolas de broma de unos veinte dólares y acabó cobrando miles por cada uno. Le cayeron diez años de cárcel.','Juicio a James McCormick, Londres, 2013'],
'¿Qué aplastan juntas algunas parejas en Japón al divorciarse?':['Lo inventó un comercial, Hiroki Terai, para un amigo que se separaba. El martillo tiene cabeza de rana, porque allí simboliza el cambio.','Reportajes de AFP y Time, 2010 y 2011'],
'¿Qué se alquila a sí mismo para hacer un tal Shoji Morimoto, en Tokio?':['Empezó en 2018 con un tuit en el que se ofrecía como «persona que no hace nada». Cobraba unos 10.000 yenes, más los gastos.','Su libro «Rental Person Who Does Nothing»'],
"What craft did Taylor Swift make at Christmas with her friends?":['She used jars, old Christmas ornaments and lots of glitter. She admitted it was her first time and that the idea came from Pinterest.','Interview in People magazine, 2011'],
"Which pet can't you keep on its own in Switzerland?":["Since 2008, Swiss law has treated them as social animals: they suffer alone, so you need at least two.",'Swiss Animal Protection Ordinance, article 13'],
"Until what year did Russian law not count beer as alcohol?":['Anything under 10% alcohol counted as food, so it was sold in any kiosk at any hour.','Law signed in July 2011, reported by NPR and NBC News'],
"Who did a Virginia prisoner sue in 1995 for getting himself drunk?":["He claimed five million for violating his own rights and wanted the state to pay, since he couldn't work in prison. The judge threw it out.",'The Virginian-Pilot, April 1995'],
"What were the fake bomb detectors bought by Iraq based on?":['He started by changing the label on a twenty-dollar novelty and ended up charging thousands for each one. He got ten years in prison.','Trial of James McCormick, London, 2013'],
"What do some divorcing couples in Japan smash together?":['A salesman, Hiroki Terai, came up with it for a friend who was separating. The hammer has a frog’s head, a symbol of change there.','AFP and Time reports, 2010 and 2011'],
"What does a man called Shoji Morimoto, in Tokyo, rent himself out to do?":['He began in 2018 with a tweet offering himself as “a person who does nothing”. He charged about 10,000 yen, plus expenses.','His book “Rental Person Who Does Nothing”']
};
