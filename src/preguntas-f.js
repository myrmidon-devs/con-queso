// Ambiente familiar.
// "@Categoría" abre un bloque de líneas: pregunta|verdad|nota|mentira|mentira
// "@Categoría|Plantilla con {}" abre un bloque de líneas: hueco|verdad|nota  (las pistas salen de otras respuestas del bloque)
(globalThis.BANCO??={}).f=String.raw`
@Fobias|¿A qué le tiene miedo alguien con {}?
coulrofobia|A los payasos
triscaidecafobia|Al número trece
nomofobia|A quedarse sin móvil
tripofobia|A los agujeros muy juntos
ailurofobia|A los gatos
cinofobia|A los perros
ornitofobia|A los pájaros
talasofobia|Al mar profundo
pogonofobia|A las barbas
turofobia|Al queso|Mal juego has elegido.
onfalofobia|A los ombligos
xantofobia|Al color amarillo
globofobia|A los globos
somnifobia|A dormirse
cronofobia|Al paso del tiempo
crometofobia|A gastar dinero
filofobia|A enamorarse
gamofobia|A casarse
gerascofobia|A envejecer
glosofobia|A hablar en público
hipopotomonstrosesquipedaliofobia|A las palabras largas|Con muy mala idea.
lepidopterofobia|A las mariposas
musofobia|A los ratones
selenofobia|A la Luna
nictofobia|A la oscuridad
podofobia|A los pies
pediofobia|A las muñecas
automatonofobia|A las figuras de cera y los maniquíes
ablutofobia|A lavarse
dendrofobia|A los árboles
didascaleinofobia|A ir al colegio
ergofobia|A trabajar
mageirocofobia|A cocinar
lacanofobia|A las verduras
araquibutirofobia|A que se le pegue la crema de cacahuete al paladar
catoptrofobia|A los espejos
koumpounofobia|A los botones
siderodromofobia|A los trenes
pteronofobia|A que le hagan cosquillas con plumas
alectorofobia|A las gallinas
batracofobia|A las ranas
bibliofobia|A los libros
@Palabras raras|¿Qué significa la palabra «{}»?
petricor|El olor de la tierra mojada
nefelibata|Persona soñadora, que anda por las nubes
ósculo|Un beso
ataraxia|Una calma que nada altera
burdégano|El hijo de un caballo y una burra
conticinio|La hora de la noche en la que todo está en silencio
dingolondango|Un mimo o una carantoña
ditirambo|Un elogio exagerado
farfolla|La envoltura de la mazorca de maíz
gazuza|Mucha hambre
gurriato|La cría del gorrión
lagotear|Hacer la pelota
nictálope|Que ve mejor de noche que de día
orate|Una persona sin juicio
pábilo|La mecha de una vela
paparrucha|Una noticia falsa
perendengue|Un pendiente o un adorno de poco valor
pindonguear|Callejear sin necesidad
trampantojo|Un engaño para la vista
ucronía|Una historia de lo que habría pasado si…
vagido|El llanto de un recién nacido
zalagarda|Una emboscada
zangolotear|Mover algo sin parar
cuchipanda|Una comilona alegre entre amigos
alipori|Vergüenza ajena
andorga|La barriga
bisojo|Bizco
chiribitil|Un cuarto diminuto
cogitabundo|Muy pensativo
columbrar|Ver algo de lejos sin distinguirlo bien
fargallón|Persona que hace las cosas deprisa y mal
melifluo|Dulce como la miel
noctívago|Que pasea de noche
pantagruélico|Dicho de una comida, enorme
zaquizamí|Un desván pequeño
soponcio|Un desmayo
jerapellina|Un vestido viejo y hecho trizas
crótalo|Una castañuela, además de una serpiente
uebos|Necesidad|Sí, se escribe así y está en el diccionario.
agibílibus|Maña para buscarse la vida
@Palabras del mundo|¿Qué significa {}?
«tsundoku» en japonés|Comprar libros y dejarlos sin leer
«komorebi» en japonés|La luz que se cuela entre las hojas
«karoshi» en japonés|Morir por exceso de trabajo
«boketto» en japonés|Quedarse mirando al vacío
«Kummerspeck» en alemán|Los kilos que coges por comer de pena|Literalmente, «tocino de tristeza».
«Fernweh» en alemán|Las ganas de estar muy lejos
«Waldeinsamkeit» en alemán|La sensación de estar solo en el bosque
«Schadenfreude» en alemán|Alegrarse del mal ajeno
«Ohrwurm» en alemán|Una canción pegadiza|Literalmente, «gusano de oreja».
«Torschlusspanik» en alemán|El miedo a que se te pase el arroz
«Treppenwitz» en alemán|La respuesta perfecta que se te ocurre tarde
«gökotta» en sueco|Madrugar para oír cantar a los pájaros
«lagom» en sueco|Ni mucho ni poco, lo justo
«fika» en sueco|La pausa para el café y el dulce
«abbiocco» en italiano|El sueño que entra después de comer
«culaccino» en italiano|La marca que deja un vaso en la mesa
«tartle» en escocés|Dudar porque no recuerdas el nombre de alguien
«iktsuarpok» en inuit|Salir una y otra vez a ver si llega la visita
«kalsarikännit» en finés|Beber en casa, solo y en ropa interior
«pisan zapra» en malayo|Lo que se tarda en comer un plátano
«jayus» en indonesio|Un chiste tan malo que hace gracia
«gigil» en tagalo|Las ganas de estrujar algo muy mono
«cafuné» en portugués de Brasil|Acariciar el pelo de alguien
«desenrascanço» en portugués|Salir de un apuro improvisando
«utepils» en noruego|Una cerveza tomada al aire libre
«pochemuchka» en ruso|Alguien que hace demasiadas preguntas
«tingo» en rapanui|Pedir cosas prestadas hasta vaciarle la casa a un amigo
«cwtch» en galés|Un abrazo que da cobijo
«prozvonit» en checo|Hacer una llamada perdida para que te llamen
«uitwaaien» en neerlandés|Salir a pasear con viento para despejarte
«shemomechama» en georgiano|Comértelo todo sin querer de lo bueno que estaba
@Frases del mundo|¿Qué quieren decir {}?
en Polonia con «no es mi circo, no son mis monos»|Que no es su problema
en Alemania con «solo entiendo estación de tren»|Que no se han enterado de nada
en Alemania con «me es salchicha»|Que les da igual
en Alemania con «atarle un oso a alguien»|Engañar a alguien
en Alemania con «te aprieto los pulgares»|Que te desean suerte
en Francia con «tener la cucaracha»|Estar triste
en Francia con «plantarle un conejo a alguien»|Darle plantón
en Francia con «caerse en las manzanas»|Desmayarse
en Francia con «cuando las gallinas tengan dientes»|Nunca
en Francia con «eso no le rompe tres patas a un pato»|Que no es para tanto
en Italia con «en la boca del lobo»|Buena suerte
en Italia con «querer la cuba llena y la mujer borracha»|Quererlo todo a la vez
en Portugal con «tragar sapos»|Aguantar algo desagradable sin protestar
en Brasil con «quita tu caballito de la lluvia»|Que no te hagas ilusiones
en Brasil con «viajar en la mayonesa»|Decir cosas sin sentido
en Suecia con «no hay ninguna vaca en el hielo»|Que no hay prisa
en Suecia con «llegar deslizándose en un bocadillo de gambas»|Conseguir algo sin esfuerzo
en Dinamarca con «hay búhos en el pantano»|Que algo huele raro
en Noruega con «hablar directamente desde el hígado»|Hablar sin rodeos
en Finlandia con «soltar una rana por la boca»|Decir algo inoportuno
en Finlandia con «dar los mitones»|Rechazar a un pretendiente
en los Países Bajos con «caer con la puerta dentro de casa»|Ir directo al grano
en Rusia con «colgarle fideos de las orejas a alguien»|Contarle mentiras
en Rusia con «cuando el cangrejo silbe en la montaña»|Nunca, o vete a saber cuándo
en Rusia con «el primer crep siempre sale mal»|Que al empezar es normal fallar
en Chequia con «andar alrededor de la papilla caliente»|Evitar un tema incómodo
en Inglaterra con «y Bob es tu tío»|Que ya está, así de fácil
en Japón con «hasta los monos se caen del árbol»|Que cualquiera se equivoca
en Japón con «tener la cara ancha»|Conocer a muchísima gente
en Japón con «querer pedir prestadas las patas del gato»|Estar desbordados de trabajo
en Corea con «cuando los tigres fumaban»|Hace muchísimo tiempo
en Corea con «beberse antes de tiempo el caldo del kimchi»|Dar por hecho algo que nadie te ha prometido
en China con «caballo, caballo, tigre, tigre»|Ni bien ni mal, regular
en China con «dibujarle patas a la serpiente»|Estropear algo por añadir de más
en China con «tocarle el laúd a una vaca»|Hablarle a quien no va a entenderte
en China con «comer vinagre»|Tener celos
en Hungría con «donde ni el pájaro pasa»|Un sitio perdido y lejano
en Letonia con «soplar patitos»|Decir tonterías
en Islandia con «la pasa al final de la salchicha»|Una sorpresa agradable al final
en Alemania con «ser un contador de guisantes»|Ser un tiquismiquis
@Animales
¿Qué suelen tener las vacas que les baja el estrés?|Una mejor amiga|Se ponen más nerviosas si las separan.|Un árbol favorito|Una canción preferida
¿Qué cargo tuvo la gata Tama en Japón?|Jefa de estación de tren|Llevaba gorra y salvó la línea del cierre.|Alcaldesa de Kioto|Guardiana de un banco
¿De qué color es la piel de un oso polar bajo el pelo?|Negra|El pelo, además, es transparente.|Rosa|Azul grisácea
¿De qué color nacen los flamencos?|Grises|El rosa les llega con la comida.|Verdes|Amarillo limón
¿Qué hacen algunos gorilas mientras comen algo rico?|Tararear|Se inventan pequeñas melodías.|Cerrar un ojo|Dar palmas
¿Con qué se vio jugar a los abejorros en un experimento?|Con bolitas|Las hacían rodar sin ganar nada a cambio.|Con cordones|Con migas de pan
¿Qué hacen las ratas cuando les haces cosquillas?|Se ríen en ultrasonidos|Y persiguen la mano para que sigas.|Se desmayan|Estornudan
¿Qué se les pega a las cabritas según el grupo en el que crecen?|El acento|Sus balidos se van pareciendo.|El color de ojos|La forma de los cuernos
¿Qué aprendieron a distinguir unas palomas en un laboratorio japonés?|Cuadros de Monet y de Picasso|El estudio ganó un Ig Nobel.|Vinos blancos y tintos|A Mozart del reguetón
¿Qué bicho hace huir a los elefantes?|Las abejas|Se usan vallas de colmenas para proteger cultivos.|Las polillas|Los grillos
¿Qué saben hacer algunos cocodrilos que casi nadie espera?|Trepar a los árboles|Lo hacen para tomar el sol y vigilar.|Silbar|Caminar hacia atrás dormidos
¿Con qué no nacen los camellos?|Con la joroba formada|Se llena de grasa cuando empiezan a comer sólido.|Con pestañas|Con rodillas
¿Qué hacen sin querer las ardillas cuando olvidan sus nueces?|Plantar árboles|Nacen miles gracias a su mala memoria.|Alimentar a los topos|Atraer rayos
¿Qué no puede mover un búho?|Los ojos|Por eso gira tanto la cabeza.|El pico superior|Los dedos traseros
¿Qué órgano les falta a las estrellas de mar?|El cerebro|Tampoco tienen sangre.|El estómago|La piel
¿Qué hacen las suricatas con los escorpiones para enseñar a sus crías?|Dárselos primero sin aguijón|Van subiendo el nivel de dificultad.|Dibujarlos en la arena|Lanzarlos al aire
¿Qué guarda una nutria marina en un pliegue bajo la axila?|Su piedra para abrir mariscos|Es su bolsillo.|Caracolas de regalo|Un diente de leche
¿Qué le crece en el pelo al perezoso?|Algas|Lo camuflan de verde.|Setas|Flores diminutas
¿Qué regenera el ajolote si lo pierde?|Una pata entera|También partes del corazón y del cerebro.|La sombra|El sentido del olfato, y nada más
¿Dónde han sobrevivido los tardígrados sin protección?|En el espacio exterior|Aguantaron días en el vacío, en 2007.|Dentro de un volcán activo|En el fondo de un refresco de cola
¿Qué les hacen tragar a muchas vacas para protegerles el estómago?|Un imán|Atrapa los clavos y alambres que se comen.|Una pelota de goma|Una cuchara de madera
¿Qué hace la rana de bosque de Alaska en invierno?|Congelarse y luego descongelarse|Se le para el corazón y vuelve a latir.|Mudarse a un granero|Dormir de pie
¿Qué le pasa al pico del frailecillo con luz ultravioleta?|Que brilla|Se descubrió en 2018.|Que se encoge|Que cambia de olor
¿Qué sabor no notan los gatos?|El dulce|Les falta el receptor.|El salado|El picante del pescado
¿Para qué parecen servir las rayas de las cebras?|Para confundir a las moscas|Se posan peor sobre ellas.|Para medir la edad|Para reflejar la luna
¿Qué es en realidad el cuerno del narval?|Un diente|Puede medir más de dos metros.|Un hueso de la nariz|Pelo endurecido
¿Dónde guarda la lengua un pájaro carpintero?|Enrollada alrededor del cráneo|En algunas especies le da casi la vuelta entera.|Doblada dentro del pico|En una bolsa del cuello
¿Cómo da de mamar el ornitorrinco?|Sudando leche por la piel|No tiene pezones.|Con el pico|Por la cola
¿Qué hace el pez arquero para cazar insectos?|Escupirles agua|Acierta a más de un metro.|Imitar su zumbido|Lanzarles arena
¿Qué hacen algunas hormigas con los pulgones?|Ordeñarlos|Les sacan un líquido dulce y los protegen.|Montarlos en carreras|Usarlos de almohada
¿Qué animal puede volar hacia atrás?|El colibrí||El vencejo|El murciélago nariz de cerdo
¿Qué hacen los delfines para dormir sin ahogarse?|Apagar medio cerebro|La otra mitad vigila y se encarga de respirar.|Atarse a un alga|Subirse encima de una ballena
¿Qué hacen los caballitos de mar para no perder a su pareja al nadar?|Agarrarse por la cola||Hacerse burbujas|Tocarse la frente tres veces
@Leyes
¿Qué prohibió Palaos a los turistas para proteger sus corales?|Muchas cremas solares|Fue el primer país en hacerlo.|Las aletas de colores|Los flotadores de plástico
¿Qué estuvo prohibido en Bután hasta 1999?|La televisión|Internet llegó el mismo año.|El fútbol|Los semáforos con música
¿Qué no pueden tirar los grandes supermercados de Francia?|Comida que aún se puede comer|Deben donarla.|El pan del día anterior a los patos|Los quesos sin nombre
¿Qué salsa limitó Francia en los comedores escolares en 2011?|El kétchup|Solo se permite con platos como las patatas fritas.|La mayonesa con ajo|La barbacoa
¿Qué nombre obligó a cambiar un juez de Nueva Zelanda a una niña?|Talula Baila el Hula de Hawái|Ella decía a sus amigos que se llamaba K.|Princesa Tostadora Siete|Miércoles Sin Falta
¿Qué estuvo restringido por ley en Japón de madrugada hasta 2015?|Bailar en las discotecas|La norma era de 1948.|Cantar en el metro|Comer fideos en la calle
¿Qué no debes pisar jamás en Tailandia?|Un billete o una moneda|Llevan la imagen del rey.|La sombra de un monje|Una cáscara de coco
¿Qué objeto para bebés es ilegal vender en Canadá?|El andador con ruedas|Por los accidentes en escaleras.|El sonajero metálico|El chupete con luz
¿Qué prohibió en 1954 el alcalde de Châteauneuf-du-Pape, en Francia?|Que aterrizaran platillos volantes|Quien aterrice en sus viñedos se queda sin nave.|Que lloviera en domingo|Hablar mal del vino
¿Qué mascota está prohibida en Longyearbyen, en el Ártico noruego?|El gato|Para proteger a los pájaros.|El husky|El loro
¿Qué no verás en las carreteras de Hawái porque está prohibido?|Vallas publicitarias||Surfistas haciendo autostop|Puestos de piña
¿Qué no puede circular por la isla Mackinac, en Estados Unidos?|Los coches|Van a caballo y en bici desde 1898.|Los perros sin sombrero|Los patinetes de madera
¿Qué llegó a estar controlado por ley en Australia Occidental hasta 2016?|La venta de patatas|Había una oficina de la patata.|El largo de los bañadores|El precio de los koalas de peluche
¿Qué mascota estuvo prohibida en Reikiavik durante décadas?|El perro|Hasta los años ochenta.|El periquito|El caballo enano
¿Qué puedes acabar en la cárcel por cortar en Arizona?|Un cactus saguaro|Está protegido.|El agua de una fuente|Una señal de la Ruta 66
¿Por qué puede multarte Portofino, en Italia, en ciertas zonas?|Por pararte demasiado a hacer fotos|Hay zonas rojas en temporada alta.|Por llevar chanclas de noche|Por pedir piña en la pizza
¿Qué puede rechazar un comercio de Canadá si le pagas con ello?|Demasiadas monedas pequeñas|La ley limita cuántas valen en un solo pago.|Billetes doblados|Monedas con reinas viejas
@Historia
¿Cuánto duró la guerra entre el Reino Unido y Zanzíbar de 1896?|Menos de una hora|Unos 38 minutos.|Exactamente trece días|Una noche de luna llena
¿Qué robaron los de Módena en la guerra contra Bolonia de 1325?|Un cubo de madera|Todavía lo conservan.|Un cerdo premiado|La campana del vecino
¿Con quién se llama «de los Pasteles» una guerra de 1838?|Entre Francia y México|Un pastelero francés pidió dinero por los destrozos en su local.|Entre Austria y Suiza|Entre dos barrios de Lisboa
¿Qué vendió el estafador Victor Lustig en 1925?|La Torre Eiffel|Como chatarra.|El Big Ben|La estatua de la Libertad por piezas
¿Dónde está hoy el Puente de Londres del siglo XIX?|En Arizona|Lo compró un empresario y lo montó en el desierto.|En el fondo del Támesis|En un parque de Dubái
¿Cuánto iba a durar en pie la Torre Eiffel?|Veinte años|La salvó su utilidad como antena.|Un verano|Hasta la muerte de Eiffel
¿A qué artista interrogaron por el robo de la Mona Lisa?|A Picasso|La tenía un antiguo empleado del Louvre.|A Matisse|A Monet
¿Cómo hizo parte de la maratón olímpica de 1904 el primero que llegó a la meta?|En coche|Lo descalificaron, claro.|A caballo|En los hombros de su hermano
¿Qué truco usó Parmentier para que los franceses quisieran patatas?|Ponerles guardias|La gente las robaba creyendo que eran un tesoro.|Pintarlas de dorado|Decir que curaban la calvicie
¿Quién llevó tacones por primera vez en Europa por moda?|Los hombres|Venían de los jinetes persas.|Las monjas|Los carteros
¿Qué se alquilaba en el siglo XVIII para presumir en las fiestas inglesas?|Una piña|Costaba una fortuna.|Un pavo real|Un primo francés
¿A quién contrataban algunos nobles ingleses para vivir en su jardín?|A un ermitaño|A veces no podía cortarse el pelo ni las uñas.|A un poeta mudo|A un cazador de topos con uniforme
¿Para qué usaban gafas oscuras los jueces de la antigua China?|Para que no se les notara la expresión||Para dormir en los juicios|Para no ver a sus parientes
¿Qué hizo el emperador Diocleciano al retirarse?|Cultivar coles|Le pidieron que volviera y presumió de huerto.|Montar una taberna|Aprender a tocar la flauta
¿De qué se quejó Julio César cuando lo secuestraron unos piratas?|De que pedían poco rescate|Les hizo subirlo.|De la cama|De que cantaban mal
¿Qué animales viajaron en globo antes que las personas?|Una oveja, un pato y un gallo|En Versalles, en 1783.|Dos gatos y un mono|Un cerdo y tres palomas
¿Qué animal mandó Francia al espacio en 1963?|Una gata|Félicette volvió sana y salva.|Un caracol de Borgoña|Un caniche
¿Qué vigilaba la primera webcam del mundo?|Una cafetera|Para no levantarse si estaba vacía.|Una puerta trasera|Un acuario
¿Qué se vendió primero en eBay?|Un puntero láser roto|El comprador los coleccionaba.|Un peluche sin ojo|Una silla de oficina
¿Qué se ve en el primer vídeo de YouTube?|Los elefantes de un zoo|«Me at the zoo», de 2005.|Un gato tocando el piano|Una boda desde la última fila
¿Qué producto pasó primero por un lector de código de barras?|Un paquete de chicles|En Ohio, en 1974.|Una lata de sopa|Una bolsa de naranjas
¿Qué decía el primer SMS de la historia?|«Feliz Navidad»|Se envió el 3 de diciembre de 1992.|«¿Me recibes?»|«Hola, mamá»
¿Qué encontraron en 1947 dentro de un ordenador averiado?|Una polilla|La pegaron en el cuaderno como primer «bug» real.|Un bocadillo|Un botón de camisa
¿Por cuánto vendió su 10 % de Apple el tercer fundador?|Por 800 dólares|Ronald Wayne se fue a los doce días.|Por un coche usado|Por un millón y una bici
¿Por qué hay un trozo de Minnesota separado del resto por Canadá?|Por un mapa mal dibujado|Es el Ángulo del Noroeste.|Por una apuesta entre generales|Por un río que cambió de sitio
¿Qué universidad es más antigua que el Imperio azteca?|Oxford|Ya había clases hacia 1096.|Harvard|La Sorbona de Marsella
¿Qué es en realidad el Big Ben?|La campana, no la torre||El apellido del arquitecto|El reloj de bolsillo del rey
@Inventos
¿Cómo se llamaba Google al principio?|BackRub|O sea, «masaje de espalda».|FindyMac|El Gran Índice
¿Qué fabricaba Nokia antes de los móviles?|Papel y botas de goma|Empezó en 1865 con una papelera.|Violines y quesos|Trineos
¿De qué eran los primeros juguetes de Lego?|De madera||De corcho|De pan duro barnizado
¿De qué es LEGO uno de los mayores fabricantes del mundo?|De neumáticos|Pequeñitos, eso sí.|De cepillos|De escaleras
¿Para qué se creó el juego que dio lugar al Monopoly?|Para criticar a los caseros ricos|Lo inventó Elizabeth Magie.|Para enseñar a sumar a los presos|Para vender hoteles
¿Qué era el muelle Slinky antes de ser un juguete?|Una pieza para barcos|Se cayó de una estantería y echó a andar.|Un somier de muñecas|Un abrelatas
¿Qué se le derritió a Percy Spencer y le dio la idea del microondas?|Una chocolatina en el bolsillo|Trabajaba con radares.|La suela del zapato|Un bolígrafo
¿Quién inventó el polo de hielo por accidente?|Un niño de once años|Se dejó un refresco con un palo en el porche.|Un minero de Alaska|Una heladera despistada
¿Qué llevaba la receta original del 7Up?|Litio|Hasta mediados del siglo XX.|Extracto de pino|Un poco de mostaza
¿Qué significa Häagen-Dazs?|Nada|Se la inventaron en Nueva York para que sonara danesa.|«Nieve de abuela»|«Dos hermanos»
¿Qué eran los fundadores de Adidas y Puma?|Hermanos peleados|Dividieron el pueblo entero.|Zapateros de circo|Compañeros de celda
¿Qué hizo Volvo con el cinturón de tres puntos?|Dejar que todos lo copiaran|Ha salvado muchísimas vidas.|Venderlo solo en Suecia|Usarlo primero en ovejas
¿Qué fabricaba Peugeot antes que coches?|Molinillos de café y de pimienta|Y los de pimienta siguen a la venta.|Acordeones|Camas plegables
¿Por qué es blanco el muñeco de Michelin?|Porque los neumáticos eran claros|El negro llegó más tarde.|Porque es un fantasma|Porque la tinta era cara
¿Por qué regalan KitKat a los estudiantes japoneses?|Porque suena a «seguro que ganas»|«Kitto katsu».|Porque trae las respuestas|Porque lo receta el médico
¿Qué se inventó antes, el fax o el teléfono?|El fax|Se patentó en 1843.|El teléfono, por un día|A la vez, por gemelos
¿Qué verdura era morada antes de hacerse popular en naranja?|La zanahoria||El calabacín|El nabo
¿Qué quería tapar la inventora del líquido corrector?|Sus propios errores de mecanógrafa|Bette Nesmith, madre de uno de los Monkees.|Manchas en las paredes|Las canas de su jefe
¿Qué vendía Gillette antes de inventar la cuchilla desechable?|Tapones de botella|De ahí le vino la idea de usar y tirar.|Sombreros|Biblias de bolsillo
@Cuerpo
¿Cuándo eres un poco más alto?|Por la mañana|La columna se aplasta durante el día.|Después de comer|Los días de lluvia
¿Qué tiene de más un bebé respecto a un adulto?|Huesos|Unos cien, que luego se unen.|Papilas en la nariz|Sangre
¿Qué uña de la mano suele crecer más deprisa?|La del dedo corazón||La del meñique|La que te muerdes
¿Qué órgano gasta cerca de una quinta parte de tu energía?|El cerebro||El hígado|La lengua
¿Qué no puedes hacer a la vez que tragas?|Respirar||Parpadear|Pensar en números
¿Qué músculo ayuda a que no te deje sordo tu propia voz?|Uno diminuto del oído|El del estribo es el más pequeño del cuerpo.|Uno de la nuca|El de la campanilla
@Mundo
¿Qué país tiene la única bandera nacional que no es rectangular ni cuadrada?|Nepal|Son dos triángulos superpuestos.|Bután|Tonga
¿Qué crece unos centímetros cada verano en París?|La Torre Eiffel|El hierro se dilata.|El Arco del Triunfo|La cola del Louvre
¿Qué letra no aparece en el nombre inglés de ningún estado de Estados Unidos?|La Q||La Z|La J
¿Qué país gana dinero gracias a su terminación de internet?|Tuvalu|Es la «.tv».|Andorra|Islandia
¿Qué lanzan en un campeonato del mundo de Finlandia?|Teléfonos móviles|Se celebró por primera vez en el año 2000.|Tartas congeladas|Maridos
¿Qué instrumento tocan en el mundial de Oulu, en Finlandia?|Una guitarra invisible|Es el campeonato de «air guitar».|Un serrucho|Un pez seco
¿Qué organizan cada año en Lopburi, en Tailandia, con toneladas de fruta?|Un banquete para monos|Se comen el decorado.|Una guerra de sandías|Una boda de elefantes
¿Qué hay en la isla japonesa de Okunoshima?|Cientos de conejos sueltos||Una cárcel para gatos|Solo vending
¿Qué comen los coreanos para no fallar en el examen de acceso a la universidad?|Un caramelo pegajoso|Para que se les «pegue» el aprobado.|Sopa de algas resbaladiza|Doce uvas
¿Qué comen los italianos en Nochevieja para atraer el dinero?|Lentejas|Parecen moneditas.|Monedas de chocolate con sal|Doce aceitunas
¿Qué rompen los daneses contra las puertas de sus amigos en Nochevieja?|Platos|Cuantos más tengas, más te quieren.|Huevos|Botellas de leche
¿Qué se arroja por el balcón en Nápoles para despedir el año?|Trastos viejos||Zapatos del pie izquierdo|Espaguetis
¿Qué desierto tiene en realidad más hielo que arena?|La Antártida|Es el desierto más grande del mundo.|El Gobi|El de Atacama
¿Qué olor describen los astronautas al volver de un paseo espacial?|Carne a la brasa o metal quemado||Lavanda|Goma de borrar
¿Qué hay en Neptuno y Urano según los científicos?|Lluvia de diamantes|Por la presión sobre el carbono.|Mares de sal|Volcanes de azúcar
¿Qué tiene una comisaría de Dubái en el garaje?|Coches deportivos de lujo||Camellos eléctricos|Submarinos
¿Qué país no tiene ríos permanentes?|Arabia Saudí||Portugal|Mongolia
¿Qué ciudad está en dos continentes?|Estambul||El Cairo|Moscú
`;
