# Con Queso

Juego de fiesta para 4 a 8 personas, cada una con su móvil. En cada ronda uno es el ratón: lee una pregunta rara y escucha una respuesta de cada queso. Solo uno sabe la verdad y los demás mienten. El ratón se come las mentiras y se planta antes de morder la verdad. JavaScript sin dependencias, sin backend ni cuentas.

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

## Preguntas

`pregunta|verdad|nota|mentira|mentira`, una por línea. `FUENTES`, en `src/banco.js`, guarda la explicación larga y la fuente: solo se añaden las comprobadas. Si cambias el orden o el número de preguntas, sube `VERSION` en `src/motor.js`.
