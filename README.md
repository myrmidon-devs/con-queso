# Con Queso

Juego de fiesta para 4 a 10 personas, cada una con su móvil. En cada ronda uno es el ratón: lee una pregunta rara y escucha una respuesta de cada queso. Solo uno sabe la verdad y los demás mienten. El ratón se come las mentiras y se planta antes de morder la verdad. JavaScript sin dependencias, sin backend ni cuentas.

## Ponerlo en marcha

Hace falta Node 20 o superior.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # genera dist/index.html
npm test        # pruebas del motor, con 2000 partidas simuladas
```

`dist/index.html` es un único archivo con todo dentro. La web se publica subiéndolo a la rama `gh-pages`, igual que La Urna, y sale en `https://myrmidongames.es/con-queso/`.

## Cada uno con su móvil

Uno crea la partida y los demás entran con un código de 5 caracteres o con el enlace `https://myrmidongames.es/con-queso/#CODIGO`. El móvil que la crea lleva el estado y ejecuta el motor. Los demás le envían acciones numeradas que se repiten hasta que las confirma.

Los mensajes pasan por servidores MQTT públicos y gratuitos (`src/red.js`), cifrados con una clave que sale del código. No hay garantía de servicio: para un uso serio, pon ahí la dirección de uno vuestro.

## Vídeo de apertura

`assets/intro.mp4` sale cada vez que se abre el juego, igual que en La Urna. Para cambiarlo, sustituye ese archivo y `assets/intro-final.png`, el último fotograma. Si el móvil bloquea los vídeos automáticos, los mismos fotogramas se pintan en un lienzo; si tampoco puede, sale el logo fijo.

## Organización

| Archivo | Contenido |
| --- | --- |
| `src/motor.js` | Reglas. Funciones puras, sin navegador |
| `src/red.js` | Partida en línea: sesión, cifrado y conexión |
| `src/app.js`, `src/estilo.css` | Pantallas |
| `src/apertura.ts`, `src/mp4.ts` | Vídeo de apertura |
| `src/dibujos.js`, `src/quesos.js` | Dibujos. Los quesos se generan con `herramientas/quesos.py` |
| `src/banco.js`, `src/preguntas-*.js` | Preguntas: familiares, gamberras y picantes |
| `tests/servidor.mjs` | Servidor de prueba para jugar en local sin internet |

## Dos idiomas

En inglés se llama «I Smell a Rat». Los textos van en `src/app.js` como `L('español', 'english')`. Cada móvil ve los menús en su idioma, y las preguntas salen en el de quien crea la partida. Los bancos no están emparejados: insultos, jerga y refranes son distintos en cada uno.

## Música

`assets/musica.mp3` es un bucle hecho con `herramientas/musica.py`. Suena en la portada y solo en el móvil que lleva la partida. El volumen se cambia en los ajustes (el engranaje).

## Preguntas

`pregunta|verdad|nota|mentira|mentira`, una por línea. `FUENTES`, en `src/banco.js`, guarda la explicación larga y la fuente: solo se añaden las comprobadas. Si cambias el orden o el número de preguntas, sube `VERSION` en `src/motor.js`.

`src/questions-*.js` es el banco en inglés. `src/preguntas-guinos.js` tiene los guiños a España y a los países de habla inglesa: sale uno cada cinco rondas.

Cada móvil recuerda las preguntas que ha visto y se las pasa al que crea la partida. Así no se repite nada que conozca alguien de la mesa, sin usar la ubicación.
