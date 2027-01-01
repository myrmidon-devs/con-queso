import casco from '../assets/casco.png';
import { playIntro } from './apertura.ts';
import { FUENTES, PREGUNTAS } from './banco.js';
import { acecho, actor, campana, cartel, cazado, confeti, corona, HOJA, mentiroso, mordido, paseo, podio, portada, primerPlano, queso, saciado, trio } from './dibujos.js';
import { aMapa, limpiaNombre, MIN, pleno, QUESOS, reparto, ronda, totales, recomienda, vueltasDe } from './motor.js';
import { alCambiar, crear, estado as s, hayRed, LARGO, limpiaCodigo, manda, red, salir, unirse, vuelve } from './red.js';

const app = document.getElementById('app');
const dlg = document.getElementById('dlg');
document.getElementById('hoja').innerHTML = HOJA;
const e = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/* ---------- ajustes de este móvil ---------- */
const lee = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(`con-queso/${k}`)) ?? d;
  } catch {
    return d;
  }
};
const pon = (k, v) => {
  try {
    localStorage.setItem(`con-queso/${k}`, JSON.stringify(v));
  } catch {}
};

/* ---------- idioma ---------- */
let idioma = 'es';
/** El texto en el idioma de este móvil. */
const L = (es, en) => (idioma === 'en' ? en : es);
function ponIdioma(x) {
  idioma = x === 'en' ? 'en' : 'es';
  document.documentElement.lang = idioma;
  document.title = L('Con Queso', 'I Smell a Rat');
}
ponIdioma(lee('idioma', (navigator.languages ?? [navigator.language]).some((x) => /^es/i.test(x)) ? 'es' : 'en'));
const quesitos = (n) => `${n} ${n === 1 ? L('quesito', 'wedge') : L('quesitos', 'wedges')}`;
/** Las preguntas van en el idioma de quien creó la partida: si no, cada móvil jugaría a una distinta. */
const pregunta = () => PREGUNTAS[s.idioma][ronda(s).q];
/** Lo que este móvil ya ha visto, para que quien crea la partida no lo vuelva a sacar. */
const claveVistas = (x) => (x === 'es' ? 'vistas3' : `vistas-${x}`);
const trae = () => ({ idioma, vistas: Object.fromEntries(Object.keys(PREGUNTAS).map((k) => [k, aMapa(lee(claveVistas(k), []))])) });

/* ---------- sonido ---------- */
const volumen = (k) => lee(k, lee('mudo', false) ? 0 : { musica: 40, efectos: 100 }[k]);
let bus = null; // { musica, efectos }: por aquí pasa todo lo que suena
let calla = 0; // la música se aparta hasta este instante
let ac;
function altavoz() {
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
    if (!bus) {
      bus = { musica: ac.createGain(), efectos: ac.createGain() };
      bus.musica.gain.value = 0;
      Object.values(bus).forEach((g) => g.connect(ac.destination));
    }
    bus.efectos.gain.value = (volumen('efectos') / 100) ** 1.6;
    return ac;
  } catch {
    return null;
  }
}
/** La música solo suena en la portada y en el móvil que lleva la partida: diez a la vez serían un lío. */
let bucle = null;
async function musica() {
  if (!ac || !bus) return;
  const v = volumen('musica') / 100;
  const toca = v > 0 && !document.hidden && !document.querySelector('.intro:not(.out)') && (red ? red.lleva && s.fase !== 'podio' : ui.pant !== 'unir');
  // Más baja mientras se habla, y callada tras la ratonera.
  const nivel = !toca || Date.now() < calla ? 0 : v ** 1.6 * (red && s.fase !== 'sala' ? 0.28 : 0.55);
  bus.musica.gain.setTargetAtTime(nivel, ac.currentTime, nivel ? 0.5 : 0.12);
  if (!toca || bucle) return;
  bucle = true;
  try {
    const crudo = atob(document.getElementById('musica').textContent);
    const datos = Uint8Array.from(crudo, (c) => c.charCodeAt(0)).buffer;
    const buffer = await new Promise((ok, mal) => ac.decodeAudioData(datos, ok, mal));
    const f = ac.createBufferSource();
    Object.assign(f, { buffer, loop: true, loopStart: 0.25, loopEnd: 0.25 + (32 * 4 * 60) / 126 });
    f.connect(bus.musica);
    f.start(0, 0.25);
  } catch {}
}
const aparta = (ms) => ((calla = Date.now() + ms), musica(), setTimeout(musica, ms + 50));
function suena(tipo) {
  if (!volumen('efectos')) return;
  try {
    if (!altavoz()) return;
    if (tipo === 'clac') aparta(2600);
    const t = ac.currentTime;
    const tono = (f, a, d, w, v, f2 = f) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = w;
      o.frequency.setValueAtTime(f, t + a);
      o.frequency.exponentialRampToValueAtTime(f2, t + a + d);
      g.gain.setValueAtTime(v, t + a);
      g.gain.exponentialRampToValueAtTime(0.001, t + a + d);
      o.connect(g).connect(bus.efectos);
      o.start(t + a);
      o.stop(t + a + d);
    };
    if (tipo === 'bocado') [320, 380, 300].forEach((f, i) => tono(f, i * 0.12, 0.09, 'triangle', 0.3, f * 0.4));
    if (tipo === 'clac') {
      tono(140, 0.05, 0.2, 'triangle', 0.2, 500);
      tono(1800, 0.3, 0.05, 'square', 0.3, 300);
      tono(120, 0.32, 0.4, 'sawtooth', 0.3, 40);
    }
    if (tipo === 'tapa') tono(520, 0.16, 0.18, 'sine', 0.25, 210);
    if (tipo === 'gala') {
      const caja = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const onda = caja.getChannelData(0);
      for (let i = 0; i < onda.length; i++) onda[i] = Math.random() * 2 - 1;
      const ruido = (a, d, v, f) => {
        const [r, h, g] = [ac.createBufferSource(), ac.createBiquadFilter(), ac.createGain()];
        r.buffer = caja;
        h.type = 'bandpass';
        h.frequency.value = f;
        h.Q.value = 0.6;
        g.gain.setValueAtTime(v, t + a);
        g.gain.exponentialRampToValueAtTime(0.001, t + a + d);
        r.connect(h).connect(g).connect(bus.efectos);
        r.start(t + a, Math.random());
        r.stop(t + a + d);
      };
      const metal = (f, a, d) => {
        const [o, l, g] = [ac.createOscillator(), ac.createBiquadFilter(), ac.createGain()];
        o.type = 'sawtooth';
        o.frequency.value = f;
        l.type = 'lowpass';
        l.frequency.setValueAtTime(700, t + a);
        l.frequency.linearRampToValueAtTime(2600, t + a + 0.06);
        g.gain.setValueAtTime(0.001, t + a);
        g.gain.linearRampToValueAtTime(0.075, t + a + 0.03);
        g.gain.setValueAtTime(0.075, t + a + d * 0.7);
        g.gain.exponentialRampToValueAtTime(0.001, t + a + d);
        o.connect(l).connect(g).connect(bus.efectos);
        o.start(t + a);
        o.stop(t + a + d);
      };
      // Redoble que crece, golpe con cada queso y, con el primero, platillo y fanfarria.
      for (let a = 0.1; a < 3.72; a += 0.048) ruido(a, 0.07, 0.05 + 0.2 * (a < 1.95 ? a / 1.95 : a < 2.65 ? (a - 1.95) / 0.7 : (a - 2.65) / 1.07) ** 1.5, 1900);
      for (const a of [1.97, 2.67, 3.77]) {
        tono(120, a, 0.45, 'sine', 0.6, 42);
        ruido(a, 0.16, 0.35, 1400);
      }
      ruido(3.77, 1.8, 0.4, 7000);
      for (const [a, d, ...n] of [[3.95, 0.13, 262, 330, 392], [4.1, 0.13, 262, 330, 392], [4.25, 0.13, 262, 330, 392], [4.4, 0.42, 349, 440, 523], [4.85, 0.26, 392, 494, 587], [5.13, 1.5, 392, 523, 659, 784]]) n.forEach((f) => metal(f, a, d));
      [4.4, 4.85, 5.13].forEach((a) => tono(110, a, 0.35, 'sine', 0.45, 48));
    }
    if (tipo === 'bien') [392, 523, 659].forEach((f, i) => tono(f, i * 0.11, 0.2, 'triangle', 0.22));
  } catch {}
}
const vibra = (p) => {
  if (!lee('vibra', true)) return;
  try {
    navigator.vibrate?.(p);
  } catch {}
};
let despierto = null;
async function noTeDuermas() {
  try {
    if (red && !document.hidden && (!despierto || despierto.released)) despierto = await navigator.wakeLock?.request('screen');
  } catch {}
}
document.addEventListener('visibilitychange', () => {
  noTeDuermas();
  musica();
});

/* ---------- pantallas ---------- */
let ui = { pant: 'inicio', codigo: '', error: '' };
/** Verdadero solo durante los primeros `ms` desde que algo aparece: así las animaciones no se repiten al repintar. */
const visto = new Map();
const estrena = (k, ms) => {
  if (!visto.has(k)) visto.set(k, Date.now());
  return Date.now() - visto.get(k) < ms;
};
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const cab = (izq, der = '') => `<header class="cab">${izq}${der}</header>`;
const volver = () => `<button data-a="inicio">${L('Volver', 'Back')}</button>${engranaje()}`;
const ojo = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16S8 7.500 16 7.500 29 16 29 16 24 24.500 16 24.500 3 16 3 16Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.200" fill="currentColor"/></svg>';
const rueda = `<svg class="rueda" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M10.200 1.500h3.600l.6 2.900 1.900.8 2.500-1.600 2.500 2.500-1.600 2.500.8 1.900 2.900.6v3.600l-2.900.6-.8 1.900 1.600 2.500-2.500 2.500-2.500-1.600-1.900.8-.6 2.900h-3.600l-.6-2.900-1.900-.8-2.500 1.600-2.500-2.500 1.600-2.500-.8-1.900-2.900-.6V11.100l2.900-.6.8-1.900-1.600-2.500 2.500-2.500 2.500 1.600 1.900-.8ZM12 8.200a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" transform="translate(0 -.2)"/></svg>`;
const engranaje = () => `<button class="ajustes" data-a="menu" aria-label="${L('Ajustes', 'Settings')}">${rueda}</button>`;
const boton = (a, t, x = '') => `<button class="b" data-a="${a}" ${x}>${t}</button>`;
const nombre = (i) => e(s.jug[i].nom);
const cabRonda = (yo) => cab(`<button class="con-rueda" data-a="menu" aria-label="${L('Ajustes', 'Settings')}">${rueda}${L('Ronda', 'Round')} ${s.r + 1} ${L('de', 'of')} ${s.plan.length}</button>`, `<span class="yo">${e(s.jug[yo].nom)}${queso(s.jug[yo].queso)}</span>`);

const P = {
  inicio: () => `<div class="centro"><h1 class="logo ${L('', 'largo')}" tabindex="-1">${L('Con<br>Queso', 'I Smell<br>a Rat')}</h1>${portada()}<p class="l" style="font-size:24px">${L('Cómete las mentiras.<br>No muerdas la verdad.', 'Eat up the lies.<br>Don’t bite the truth.')}</p></div>
<div class="pie">${boton('crear', L('Crear partida', 'Start a game'))}<button class="b crema" data-a="unir">${L('Tengo un código', 'I have a code')}</button><div class="bajo"><button class="t" data-a="reglas">${L('Cómo se juega', 'How to play')}</button>${engranaje()}</div></div><img class="casco" src="${casco}" alt="Myrmidon Games" width="58" height="61">`,

  crear: () => `${cab(volver())}<h2 tabindex="-1">${L('¿Cómo te llamas?', 'What’s your name?')}</h2><form id="f" data-f="crear"><label>${L('Saldrá debajo de tu queso', 'It goes under your cheese')}<input id="nom" maxlength="12" autocomplete="off" value="${e(lee('nombre', ''))}"></label></form><p class="err" role="alert">${ui.error}</p><p class="suave">${L('Tu móvil lleva la partida. Déjalo encendido y con el juego abierto.', 'Your phone runs the game. Keep it on, with the game open.')}</p><div class="pie"><button class="b" form="f">${L('Crear partida', 'Start a game')}</button></div>`,

  unir: () => `${cab(volver())}<h2 tabindex="-1">${L('Únete a la partida', 'Join the game')}</h2><form id="f" data-f="unir" style="display:grid;gap:18px"><label>${L('Código', 'Code')}<input id="cod" class="codigo" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE" value="${e(ui.codigo)}"></label><label>${L('Tu nombre', 'Your name')}<input id="nom" maxlength="12" autocomplete="off" value="${e(lee('nombre', ''))}"></label></form><p class="err" role="alert">${ui.error}</p><div class="pie"><button class="b" form="f">${L('Entrar', 'Join')}</button></div>`,

  espera: () => {
    const [t, p] = red.problema ? PROBLEMAS()[red.problema] : red.conexion === 'fallo' ? L(['No hay conexión', 'Revisa el wifi o los datos. Lo sigo intentando.'], ['No connection', 'Check your wifi or data. I’m still trying.']) : [L('Entrando…', 'Joining…'), L(`Buscando la partida ${red.codigo}.`, `Looking for game ${red.codigo}.`)];
    return `<div class="centro"><h2 tabindex="-1">${t}</h2><p class="suave" role="status">${p}</p></div><div class="pie">${red.problema === 'version' ? boton('recarga', L('Recargar', 'Reload')) : ''}<button class="b dos" data-a="salir">${L('Volver al inicio', 'Back to the start')}</button></div>`;
  },

  sala: (yo) => {
    const d = red.lleva;
    const faltan = MIN - s.jug.length;
    const lejos = (id) => d && id !== red.yo && Date.now() - (red.visto[id] ?? 0) > 20000;
    return `${cab(`<button data-a="salir?">${L('Salir', 'Leave')}</button>`, `<span class="juntos"><button data-a="reglas">${L('Cómo se juega', 'How to play')}</button>${engranaje()}</span>`)}
<div><p class="suave">${L('Código para entrar', 'Code to join')}</p><div class="fila"><p class="codigo-grande" aria-label="${[...red.codigo].join(' ')}">${red.codigo}</p><button class="invita" data-a="enlace" aria-label="${L('Invitar con un enlace', 'Invite with a link')}">${ui.copiado ? L('Copiado', 'Copied') : L('Invitar', 'Invite')}</button></div></div>
<div><h2 tabindex="-1" style="font-size:22px">${s.jug.length} ${L('en la mesa', 'at the table')}</h2>${s.jug.length < QUESOS.length ? `<p class="suave">${L('Toca un queso libre para cambiarte.', 'Tap a free cheese to switch.')}</p>` : ''}</div>
<div class="quesos todos">${QUESOS.map((q, i) => {
      const j = s.jug.find((x) => x.queso === i);
      if (!j) return `<button class="libre" data-a="queso" data-i="${i}" aria-label="${L('Cambiarme a', 'Switch to')} ${q}">${queso(i)}<span>${q}</span></button>`;
      const quita = d && j.id !== red.yo;
      return `<${quita ? `button data-a="quitar?" data-id="${j.id}" aria-label="${L('Quitar a', 'Remove')} ${e(j.nom)}"` : 'div'} class="${j.id === red.yo ? 'mio' : ''} ${estrena(`j${j.id}/${i}`, 700) ? 'llega' : ''} ${lejos(j.id) ? 'lejos' : ''}">${queso(i)}<span>${e(j.nom)}</span></${quita ? 'button' : 'div'}>`;
    }).join('')}</div>
${d ? `<section class="elige-uno ${s.ambiente === null ? 'falta' : ''}"><h2 id="tp">${L('¿Qué preguntas queréis?', 'What kind of questions?')}</h2><div class="tipos" role="radiogroup" aria-labelledby="tp">${TIPOS().map(([n, t, q], i) => `<button role="radio" aria-checked="${s.ambiente === i}" data-a="ambiente" data-i="${i}">${queso(q)}<span><b>${n}</b>${t}</span></button>`).join('')}</div></section>
<section class="elige-uno"><h2 id="tv">${L('¿Cuántas veces es ratón cada uno?', 'How many times is each of you the rat?')}</h2><div class="veces" role="radiogroup" aria-labelledby="tv">${[1, 2, 3].map((v) => `<button role="radio" aria-checked="${vueltasDe(s) === v}" data-a="vueltas" data-i="${v}">${v}</button>`).join('')}</div><p class="suave">${s.jug.length < MIN ? L('Te propongo un número según cuántos seáis.', 'I’ll suggest a number to suit your group.') : `${s.jug.length * vueltasDe(s)} ${L('rondas', 'rounds')}.${vueltasDe(s) === recomienda(s.jug.length) ? ` ${L('Es lo que recomiendo para', 'That’s what I suggest for')} ${s.jug.length}.` : ''}`}</p></section>
<div class="pie fija">${boton('empezar', faltan > 0 ? `${faltan === 1 ? L('Falta 1 persona', '1 more person needed') : L(`Faltan ${faltan} personas`, `${faltan} more people needed`)}` : s.ambiente === null ? L('Elige las preguntas', 'Pick the questions') : L('Empezar', 'Start'), faltan > 0 || s.ambiente === null ? 'disabled' : '')}</div>` : `${s.ambiente === null ? '' : `<p class="elegido">${queso(TIPOS()[s.ambiente][2])}<span>${L('Preguntas', 'Questions')}<b>${TIPOS()[s.ambiente][0]}</b></span></p>`}<div class="pie"><p class="estado">${e(s.jug.find((j) => j.id === s.dueno)?.nom ?? '')} ${L('empieza la partida cuando estéis todos.', 'starts the game once everyone’s here.')}</p></div>`}`;
  },

  ronda: (yo) => {
    const p = ronda(s);
    const texto = pregunta()[2];
    if (p.raton === yo)
      return `${cabRonda(yo)}<div class="centro"><div class="titulo"><h1 tabindex="-1">${L('Eres el ratón', 'You’re the rat')}</h1>${primerPlano()}</div><p class="pregunta">${texto}</p><p class="suave">${L('Léela en voz alta. Cada queso te dará una respuesta y solo una es verdad.', 'Read it out loud. Each cheese gives you an answer, and only one is true.')}</p></div><div class="pie">${boton('cazar', L('Ya los he oído a todos', 'I’ve heard them all'))}</div>`;
    if (!ui.ver)
      return `${cabRonda(yo)}<div class="centro"><p class="suave">${nombre(p.raton)} ${L('es el ratón', 'is the rat')}</p><p class="pregunta" tabindex="-1">${texto}</p><button class="tapado" data-a="ver">${campana}<b>${ui.visto ? L('Papel tapado', 'Role hidden') : L('Ver mi papel', 'See my role')}</b><span class="suave">${ui.visto ? L('Toca para volver a mirarlo', 'Tap to look again') : L('Que no mire nadie', 'Don’t let anyone peek')}</span></button></div><div class="pie"><p class="estado">${L('Di tu respuesta en voz alta cuando te toque.', 'Say your answer out loud when it’s your turn.')}</p></div>`;
    return papel(yo);
  },

  caza: (yo) => {
    const p = ronda(s);
    const n = s.comidos.length;
    const soy = p.raton === yo;
    if (ui.ver && !soy && s.fase === 'caza') return papel(yo);
    const cols = s.jug.length > 5 ? 3 : 2;
    const izq = (i) => (i - (i > p.raton ? 1 : 0)) % cols === cols - 1;
    const rejilla = s.jug.map((j, i) => (i === p.raton ? '' : s.comidos.includes(i) ? `<div class="comido ${estrena(`m${s.r}/${i}`, 2400) ? 'nuevo' : ''}">${mordido(j.queso, s.comidos.indexOf(i) + s.r, izq(i), idioma)}<span>${e(j.nom)}<b class="oculto">${L(', mentía', ', a liar')}</b></span></div>` : ui.acecha === i ? `<div class="nuevo">${acecho(j.queso, izq(i))}<span>${e(j.nom)}</span></div>` : soy ? `<button data-a="morder" data-i="${i}">${queso(j.queso)}<span>${e(j.nom)}</span></button>` : `<div class="${i === yo ? 'mio' : ''}">${queso(j.queso)}<span>${e(j.nom)}</span></div>`)).join('');
    return `${cabRonda(yo)}<div><h2 tabindex="-1">${soy ? L('¿Quién miente?', 'Who’s lying?') : `${nombre(p.raton)} ${L('está eligiendo', 'is choosing')}`}</h2>${soy ? '' : `<p class="pregunta chica">${pregunta()[2]}</p>`}${marcador(n, pleno(s), soy)}${soy ? `<p class="suave" style="margin-top:10px">${L('Toca a quien creas que se lo ha inventado.', 'Tap whoever you think made it up.')}</p>` : ''}</div>
<div class="quesos elige ${s.jug.length > 8 ? 'tres prietos' : s.jug.length > 5 ? 'tres' : 'dos'}">${rejilla}</div><div class="pie fija ${soy && n && estrena(`m${s.r}/${s.comidos.at(-1)}`, 2400) ? 'luego' : ''}">${soy ? `${boton('plantarse', n ? L(`Me planto con ${n}`, `Stop with ${n}`) : L('Muerde al menos a uno', 'Bite at least one'), n ? '' : 'disabled')}<button class="t" data-a="pregunta">${L('Releer la pregunta', 'Read the question again')}</button>` : s.fase === 'caza' ? `<button class="b crema mira-papel" data-a="ver">${ojo}${L('Ver mi papel', 'See my role')}</button>` : ''}</div>`;
  },

  golpe: (yo) => {
    const p = ronda(s);
    const k = s.res[s.r];
    const gana = reparto(s)[yo];
    const [h, v] = [nombre(p.raton), nombre(p.verdad)];
    const clac = L('¡Clac!', 'Snap!');
    const sale = (titulo, arte, texto) => `${cabRonda(yo)}<div class="centro"><h1 tabindex="-1" class="${k < 0 ? 'golpe' : ''} ${titulo === clac ? 'enorme' : ''}">${titulo}</h1>${arte}<p style="font-size:21px;line-height:1.35">${texto}</p></div><div class="pie">${boton('verdad', L('Ver la verdad', 'See the truth'))}</div>`;
    if (k === null) return P.verdad(yo);
    if (k < 0) {
      if (p.raton === yo) return sale(clac, cazado(s.jug[p.verdad].queso), L(`${v} decía la verdad.<br>Pierdes lo de esta ronda.`, `${v} was telling the truth.<br>You lose this round’s wedges.`));
      if (p.verdad === yo) return sale(L('¡Ha picado!', 'Gotcha!'), cartel({ queso: s.jug[yo].queso, busca: L('Se busca', 'Wanted'), recompensa: L('Recompensa', 'Reward'), quesitos: quesitos(2), cazado: L('Cazado', 'Caught') }), L(`${h} te ha mordido y era verdad.<br>Ganas 2 quesitos.`, `${h} bit you, and it was true.<br>You win 2 wedges.`));
      return sale(L('¡Trola redonda!', 'What a whopper!'), mentiroso(s.jug[yo].queso), L(`${h} ha mordido a ${v}, que decía la verdad.<br>Ganas 1 quesito.`, `${h} bit ${v}, who was telling the truth.<br>You win 1 wedge.`));
    }
    const todo = k === pleno(s);
    if (p.raton === yo) return sale(todo ? L('¡Todas!', 'All of them!') : L('¡Ñam!', 'Yum!'), saciado(), `${todo ? L('Te has comido todas las mentiras, con uno extra.', 'You ate every lie, plus one extra.') : L('Te plantas a tiempo.', 'You stopped in time.')}<br>${L('Ganas', 'You win')} ${quesitos(gana)}.`);
    return sale(todo ? L('¡Se las come todas!', 'The rat ate them all!') : L('Se planta', 'The rat stops'), saciado(), `${h} ${L('se lleva', 'takes')} ${quesitos(k + (todo ? 1 : 0))}.<br>${s.comidos.includes(yo) ? L('A ti te ha pillado.', 'You got caught.') : p.verdad === yo ? L('Y se va sin tu verdad.', 'And misses your truth.') : L('Tu trola ha colado.', 'Your fib worked.')}`);
  },

  verdad: (yo) => {
    const p = ronda(s);
    const [, , texto, verdad, nota] = pregunta();
    const [largo, fuente] = FUENTES[texto] ?? [];
    return `${cabRonda(yo)}<div class="centro verdad"><p style="font-size:22px;line-height:1.25;font-weight:800;text-wrap:balance">${texto}</p><p class="dice" tabindex="-1">${verdad}</p><div>${actor(s.jug[p.verdad].queso)}<p class="suave" style="text-align:center;margin-top:4px">${p.verdad === yo ? L('Lo sabías tú', 'You knew it') : `${L('Lo sabía', 'It was')} ${nombre(p.verdad)}`}</p></div>${largo || nota ? `<p style="font-size:20px">${largo ?? nota}</p>` : ''}${fuente ? `<p class="fuente">${L('De dónde sale', 'Source')}: ${fuente}.</p>` : ''}</div><div class="pie">${boton('tabla', s.plan[s.r + 1] ? L('Ver los quesitos', 'See the wedges') : L('Terminar la partida', 'Finish the game'))}</div>`;
  },

  tabla: (yo) => {
    const sig = s.plan[s.r + 1];
    const puedo = red.lleva || sig?.raton === yo;
    // La última ronda no enseña la clasificación: quién gana se descubre en la gala.
    if (!sig)
      return `${cab(`<button class="con-rueda" data-a="menu" aria-label="${L('Ajustes', 'Settings')}">${rueda}${L('Fin de la partida', 'End of the game')}</button>`)}<div class="centro final"><h1 tabindex="-1">${L('Se acabó la partida', 'That’s the game')}</h1>${campana}<p style="font-size:21px;text-align:center;text-wrap:balance">${L('Los quesitos ya están contados.<br>¿Quién será el gran queso?', 'The wedges have been counted.<br>Who’s the big cheese?')}</p></div><div class="pie">${puedo ? boton('siguiente', L('Que empiece la gala', 'Raise the curtain')) : `<p class="estado">${e(s.jug.find((j) => j.id === s.dueno)?.nom ?? '')} ${L('abre el telón.', 'raises the curtain.')}</p>`}</div>`;
    return `${cabRonda(yo)}<h2 tabindex="-1">${L('Quesitos', 'Wedges')}</h2>${filas(yo, reparto(s))}<div class="pie">${puedo ? boton('siguiente', L('Siguiente ronda', 'Next round')) : ''}<p class="estado">${sig.raton === yo ? L('Ahora el ratón eres tú.', 'You’re the rat now.') : L(`Ahora el ratón es ${nombre(sig.raton)}.`, `${nombre(sig.raton)} is the rat now.`)}</p></div>`;
  },

  podio: (yo) => {
    const t = totales(s);
    const orden = t.map((x, i) => ({ i, x, puesto: 1 + t.filter((y) => y > x).length })).sort((a, b) => b.x - a.x);
    const ganan = orden.filter((g) => g.puesto === 1);
    const [uno, dos, tres, ...resto] = orden;
    const titulo = ganan.length > 1 ? L('¡Empate!', 'It’s a tie!') : s.jug[uno.i].nom;
    const plaza = (g, k) => `<div class="plaza p${k} alto${g.puesto} ${g.i === yo ? 'mio' : ''}"><div class="sale" style="--hueco-pie:${(108 - PIE[s.jug[g.i].queso]) / 3}">${g.puesto === 1 ? corona : ''}${queso(s.jug[g.i].queso)}</div><div class="cajon"><b>${g.puesto}</b><span>${nombre(g.i)}</span><em>${g.x}</em></div></div>`;
    return `<section class="gala ${estrena('gala', 7500) ? 'abre' : ''}"><div class="foco u"></div><div class="foco w"></div><div class="escena">
<p class="intriga">${L('Y el gran queso es…', 'And the big cheese is…')}</p><h1 tabindex="-1" aria-label="${e(titulo)}" style="--n:${Math.max(5, titulo.length)}">${[...titulo].map((l, k) => `<span aria-hidden="true" style="--k:${k}">${l === ' ' ? '&nbsp;' : e(l)}</span>`).join('')}</h1><p class="total">${quesitos(uno.x)}</p>
<div class="podio">${plaza(dos, 2)}${plaza(uno, 1)}${plaza(tres, 3)}</div>
<div class="publico ${resto.length > 3 ? 'muchos' : ''}">${resto.map((g) => `<div class="${g.i === yo ? 'mio' : ''} ${s.jug[g.i].nom.length > 10 ? 'estrecho' : ''}">${queso(s.jug[g.i].queso)}<span>${nombre(g.i)}</span><em>${g.x}</em></div>`).join('')}</div>
<div class="pie">${red.lleva ? boton('otra', L('Otra partida', 'Play again')) : `<p class="estado">${e(s.jug.find((j) => j.id === s.dueno)?.nom ?? '')} ${L('puede empezar otra.', 'can start another.')}</p>`}<button class="t" data-a="salir?">${L('Salir', 'Leave')}</button></div></div>
<div class="telon iz"></div><div class="telon de"></div><div class="bamba"></div>${confeti}</section>`;
  },
};
/** Hasta dónde llega cada queso en su dibujo, para que en el podio se apoye y no flote. */
const PIE = [77, 98, 106, 104, 106, 64, 92, 102, 70, 90];
/** El papel secreto, destapado. Se puede mirar antes de hablar y también mientras el ratón elige. */
const papel = (yo) => {
  const p = ronda(s);
  const [, , texto, verdad, , pistas] = pregunta();
  const sabe = p.verdad === yo;
  const k = p.mienten.indexOf(yo);
  const yoQ = s.jug[yo].queso;
  const dice = sabe ? verdad : ui.idea ? (k < 2 ? pistas[k] : `<small>${IDEAS()[(k + s.r) % 5]}</small>`) : `<small>${L('Invéntate algo creíble', 'Make up something believable')}</small><button data-a="idea">${L('Dame una idea', 'Give me an idea')}</button>`;
  return `${cabRonda(yo)}<div class="centro papel"><h1 tabindex="-1">${sabe ? L('Di la verdad', 'Tell the truth') : L('Te toca mentir', 'Time to lie')}</h1><p class="suave">${texto}</p><p class="dice">${dice}</p>${actor(yoQ, !sabe)}<p>${sabe ? L('Que parezca inventado. Si el ratón te muerde, ganas 2 quesitos.', 'Make it sound made up. If the rat bites you, you win 2 wedges.') : L('Que parezca verdad. Si el ratón cae en la ratonera, ganas 1 quesito.', 'Make it sound true. If the rat falls into the trap, you win 1 wedge.')}</p></div><div class="pie"><button class="b tapar" data-a="tapar"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16S8 7.500 16 7.500 29 16 29 16 24 24.500 16 24.500 3 16 3 16Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.200" fill="currentColor"/><path d="M6 27L26 5" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/></svg>${L('Tapar mi papel', 'Hide my role')}</button></div>`;
};
/** Lo ganado en la ronda. La ficha nueva y el número cambian al acabar el bocado, para no chivar el resultado. */
const marcador = (n, max, soy) => {
  const nueva = n > 0 && estrena(`m${s.r}/${s.comidos.at(-1)}`, 2400);
  return `<div class="marcador ${n ? 'con' : ''} ${nueva ? 'nueva' : ''}"><div class="fichas" aria-hidden="true">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'llena' : ''} ${nueva && i === n - 1 ? 'ultima' : ''}"></i>`).join('')}</div><p role="status">${soy ? L('Llevas', 'You have') : L('Lleva', 'So far')} <span class="cifra"><b>${n}</b>${nueva ? `<b class="antes" aria-hidden="true">${n - 1}</b>` : ''}</span></p></div>`;
};
const filas = (yo, d) => {
  const t = totales(s);
  return `<ol class="tabla ${t.length > 8 ? 'larga' : ''}">${t.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).map(([x, i]) => `<li class="${i === yo ? 'mio' : ''}">${queso(s.jug[i].queso)}<span>${nombre(i)}</span><i>${d?.[i] ? `+${d[i]}` : ''}</i><b>${x}</b></li>`).join('')}</ol>`;
};
const IDEAS = () => L(['Di algo aburrido: lo aburrido cuela.', 'Añade un número exacto, como «desde 1974».', 'Duda un poco, como si te diera vergüenza.', 'Copia el estilo de otra respuesta y cámbiale un detalle.', 'Di algo que suene demasiado tonto para ser inventado.'], ['Say something boring: boring sounds true.', 'Add an exact number, like “since 1974”.', 'Hesitate a little, as if you’re embarrassed.', 'Copy the style of another answer and change one detail.', 'Say something too silly to be made up.']);
const PROBLEMAS = () => ({
  empezada: L(['Ya han empezado', 'Pide que te esperen para la próxima partida.'], ['They’ve already started', 'Ask them to wait for you next game.']),
  llena: L(['No cabe nadie más', 'En una partida entran diez como máximo.'], ['The table is full', 'Ten people at most can play.']),
  fuera: L(['Ya no estás en la partida', 'Puedes volver a entrar con el código si no ha empezado.'], ['You’re no longer in the game', 'You can join again with the code if it hasn’t started.']),
  cerrada: L(['La partida se ha cerrado', 'Quien la creó ha salido.'], ['The game has closed', 'The person who started it has left.']),
  nadie: L(['No encuentro esa partida', 'Revisa el código. El móvil que la creó tiene que seguir con el juego abierto.'], ['I can’t find that game', 'Check the code. The phone that started it must keep the game open.']),
  version: L(['Hay una versión nueva', 'Recarga la página para jugar todos con la misma.'], ['There’s a new version', 'Reload the page so everyone has the same one.']),
});
const TIPOS = () => [[L('Familiar', 'Family'), L('Para todos', 'For everyone'), 0], [L('Gamberra', 'Rowdy'), L('Para tus colegas', 'For your mates'), 1], [L('Picante', 'Spicy'), L('Solo adultos', 'Adults only'), 6], [L('De todo', 'Mixed'), L('Solo adultos', 'Adults only'), 3]];
/** Las reglas, en cinco láminas que se pasan con el dedo o con el botón. */
const LAMINAS = () => [
  ['raton', L('Uno es el ratón', 'One of you is the rat'), primerPlano, L('Los demás sois quesos. El ratón lee una pregunta rara en voz alta.', 'Everyone else is a cheese. The rat reads out a strange question.')],
  ['papel', L('Solo un queso sabe la verdad', 'Only one cheese knows the truth'), () => trio([5, 4, 2], 1), L('La ve en su móvil. Los otros se inventan una respuesta. Cada uno dice la suya en voz alta.', 'They see it on their phone. The others make something up. Each one says their answer out loud.')],
  ['mira', L('Muerde a los mentirosos', 'Bite the liars'), saciado, L('Cada mentira que muerde el ratón es <b>1&nbsp;quesito</b>. Si las muerde todas, <b>1&nbsp;extra</b>. Y puede plantarse cuando quiera.', 'Every lie the rat bites is worth <b>1&nbsp;wedge</b>. Bite them all for <b>1&nbsp;extra</b>. The rat can stop at any time.')],
  ['clac', L('¡Cuidado con la verdad!', 'Watch out for the truth!'), () => cazado(4), L('Si la muerde, el ratón pierde lo de esa ronda. Quien la sabía gana <b>2&nbsp;quesitos</b> y cada mentiroso, <b>1</b>.', 'Bite it and the rat loses that round’s wedges. Whoever knew it wins <b>2&nbsp;wedges</b>, and each liar, <b>1</b>.')],
  ['premio', L('Gana quien tenga más quesitos', 'Most wedges wins'), () => podio([4, 3, 6]), L('La partida acaba cuando todos habéis sido ratón las mismas veces.', 'The game ends when everyone has been the rat the same number of times.')],
];
function reglas() {
  const laminas = LAMINAS();
  dlg.className = 'reglas';
  dlg.innerHTML = `<div class="laminas" tabindex="-1" autofocus aria-label="${L('Cómo se juega', 'How to play')}">${laminas.map(([tono, t, arte, p], i) => `<section class="lamina" data-tono="${tono}" aria-label="${i + 1} ${L('de', 'of')} ${laminas.length}"><h2>${t}</h2>${arte()}<p>${p}</p></section>`).join('')}</div><button class="cierra" data-a="cerrar">${L('Cerrar', 'Close')}</button><footer><div class="puntos" aria-hidden="true">${laminas.map(() => '<i></i>').join('')}</div><button class="b" data-a="pasa"></button></footer>`;
  dlg.showModal();
  const tira = dlg.querySelector('.laminas');
  const marca = () => {
    const k = Math.round(tira.scrollLeft / tira.clientWidth);
    dlg.dataset.tono = laminas[k][0];
    dlg.querySelectorAll('.puntos i').forEach((x, i) => x.classList.toggle('es', i === k));
    dlg.querySelector('footer .b').textContent = k === laminas.length - 1 ? L('Entendido', 'Got it') : L('Siguiente', 'Next');
  };
  tira.addEventListener('scroll', marca, { passive: true });
  tira.scrollLeft = 0;
  marca();
}

/* ---------- pintar ---------- */
let antes = '', html = '', marca = '';
function pinta() {
  let pant = ui.pant;
  let yo = -1;
  if (red) {
    yo = s.jug.findIndex((j) => j.id === red.yo);
    if (red.problema || yo < 0) pant = 'espera';
    else {
      // Lo que cada uno ha tocado en su móvil se olvida al cambiar de ronda o de fase.
      const m = `${s.fase}/${s.r}`;
      if (m !== marca) {
        const nueva = marca !== '';
        const deCaza = marca === `caza/${s.r}`;
        marca = m;
        ui = { ...ui, ver: false, visto: false, idea: s.fase === 'caza' && ui.idea, paso: 'golpe', acecha: null, hasta: 0 };
        dlg.close();
        if (s.fase === 'ronda' || s.fase === 'sala') visto.clear();
        // El último bocado se ve antes de saber cómo acaba la ronda.
        const k = s.res[s.r];
        if (deCaza && s.fase === 'fin' && k !== null && (k < 0 || k === pleno(s)) && !quieto()) {
          if (k < 0) ui.acecha = ronda(s).verdad;
          ui.hasta = Date.now() + (k < 0 ? 1000 : 2100);
          setTimeout(pinta, ui.hasta - Date.now() + 20);
        }
        const espera = Math.max(0, ui.hasta - Date.now());
        if (nueva && s.fase === 'fin' && s.res[s.r] !== null) {
          const mal = s.res[s.r] < 0;
          setTimeout(() => {
            suena(mal ? 'clac' : 'bien');
            vibra(mal && ronda(s)?.raton === yo ? [0, 280, 220] : 60);
          }, espera);
        }
        if (nueva && s.fase === 'podio') {
          suena('gala');
          vibra([0, 0, 1900, 60, 640, 60, 1040, 200]);
        }
        if (s.fase === 'fin') {
          const clave = claveVistas(s.idioma);
          pon(clave, [...new Set([...lee(clave, []), ronda(s).q])].slice(-Math.floor(PREGUNTAS[s.idioma].length * 0.8)));
        }
      }
      pant = s.fase === 'fin' ? (Date.now() < ui.hasta ? 'caza' : ui.paso) : s.fase;
      if (s.fase === 'caza' || ui.hasta) {
        const n = s.comidos.length;
        if (n > (ui.oidos ?? 0)) setTimeout(suena, 420, 'bocado'); // todos oyen el bocado
        ui.oidos = n;
      } else ui.oidos = 0;
    }
  } else marca = '';
  document.documentElement.dataset.tono = tono(pant, yo);
  barra();
  musica();
  const clave = `${pant}/${s.r}/${ui.ver}`;
  const corte = red && yo >= 0 && !red.problema && (red.conexion === 'fallo' || red.conexion === 'cortada' ? L('Sin conexión. Volviendo a conectar…', 'No connection. Reconnecting…') : red.callado ? L('No llega señal del móvil que creó la partida.', 'No signal from the phone that started the game.') : '');
  const nuevo = P[pant](yo) + (corte ? `<p class="aviso" role="status">${corte}</p>` : '');
  if (nuevo === html) return;
  app.innerHTML = html = nuevo;
  app.classList.toggle('entra', clave !== antes);
  if (clave !== antes) {
    antes = clave;
    scrollTo(0, 0);
    app.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });
  }
  noTeDuermas();
}
alCambiar(pinta);
/** Qué verde toca. */
function tono(pant, yo) {
  if (pant === 'podio') return 'gala';
  if (!['ronda', 'caza', 'golpe', 'verdad', 'tabla'].includes(pant)) return 'base';
  const p = ronda(s);
  const raton = p.raton === yo;
  if (pant === 'verdad' || (pant === 'golpe' && s.res[s.r] === null)) return 'verdad';
  if (pant === 'golpe' && s.res[s.r] < 0) return raton ? 'clac' : p.verdad === yo ? 'premio' : 'trola';
  if (pant === 'ronda') return raton ? 'raton' : ui.ver ? 'papel' : 'base';
  if (pant === 'caza' && ui.ver && !raton && s.fase === 'caza') return 'papel';
  if (pant === 'tabla') return 'base';
  return raton ? 'raton' : 'mira';
}
/** Color de la barra del navegador: blanco durante la apertura y luego el de la pantalla. */
function barra() {
  const abriendo = document.querySelector('.intro:not(.out)');
  document.querySelector('meta[name=theme-color]').content = abriendo ? '#fdfdfd' : getComputedStyle(document.documentElement).getPropertyValue('--fondo').trim();
}

/* ---------- acciones ---------- */
const trazo = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONO = {
  musica: trazo('<path d="M9 17.500V6L19 4V15.500"/><circle cx="6.500" cy="17.500" r="2.500" fill="currentColor"/><circle cx="16.500" cy="15.500" r="2.500" fill="currentColor"/><path class="tacha" d="M3 3L21 21"/>'),
  efectos: trazo('<path d="M4 9.500H7.500L12 5.500V18.500L7.500 14.500H4Z" fill="currentColor"/><path class="ondas" d="M15.500 9.500A4 4 0 0 1 15.500 14.500M18 6.500A8 8 0 0 1 18 17.500"/><path class="tacha" d="M3 3L21 21"/>'),
  vibra: trazo('<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4 9V15M20 9V15"/>'),
  saltar: trazo('<path d="M5 6L12 12L5 18ZM13 6L20 12L13 18Z" fill="currentColor"/>'),
  reglas2: trazo('<path d="M8.500 9A3.500 3.500 0 1 1 13.500 12.200Q12 13 12 14.500"/><path d="M12 18.700V18.800"/>'),
  salir2: trazo('<path d="M10 4H6A1.500 1.500 0 0 0 4.500 5.500V18.500A1.500 1.500 0 0 0 6 20H10M10 12H20M16 8L20 12L16 16"/>'),
};
const abre = (h) => {
  dlg.className = '';
  delete dlg.dataset.tono;
  // El foco va al panel: si no, el iPhone enmarca la primera opción como si estuviera elegida.
  dlg.innerHTML = `<div tabindex="-1" autofocus>${h}<button class="b dos" data-a="cerrar">${L('Cerrar', 'Close')}</button></div>`;
  dlg.showModal();
};
const ve = (pant) => {
  ui = { pant, codigo: ui.codigo, error: '' };
  pinta();
};
const A = {
  inicio: () => ve('inicio'),
  crear: () => (hayRed() ? ve('crear') : abre(L('<h2>Aquí solo es una muestra</h2><p>Para jugar, abre el juego en su web.</p>', '<h2>This is only a preview</h2><p>To play, open the game on its website.</p>'))),
  unir: () => (hayRed() ? ve('unir') : A.crear()),
  reglas,
  pasa: () => {
    const t = dlg.querySelector('.laminas');
    const k = Math.round(t.scrollLeft / t.clientWidth);
    if (k === LAMINAS().length - 1) dlg.close();
    else t.scrollTo({ left: (k + 1) * t.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  },
  cerrar: () => dlg.close(),
  recarga: () => location.reload(),
  'salir?': () => abre(`<h2>${L('¿Salir de la partida?', 'Leave the game?')}</h2><p>${red.lleva ? L('La has creado tú: se cerrará para todos.', 'You started it, so it will close for everyone.') : s.fase === 'sala' ? L('Podrás volver con el código.', 'You can come back with the code.') : L('La partida seguirá sin ti y no podrás responder.', 'The game will go on and you won’t be able to answer.')}</p><button class="b" data-a="salir">${L('Salir', 'Leave')}</button>`),
  salir: () => {
    dlg.close();
    ui = { pant: 'inicio', codigo: '', error: '' };
    history.replaceState(null, '', location.pathname);
    salir();
  },
  enlace: async () => {
    const url = `${location.origin}${location.pathname}#${red.codigo}`;
    try {
      if (navigator.share) return void (await navigator.share({ title: document.title, text: L(`Entra en la partida ${red.codigo}`, `Join game ${red.codigo}`), url }));
      await navigator.clipboard.writeText(url);
      ui.copiado = true;
      pinta();
    } catch {}
  },
  queso: (b) => manda({ t: 'QUESO', i: +b.dataset.i }),
  'quitar?': (b) => {
    const j = s.jug.find((x) => x.id === b.dataset.id);
    if (j) abre(`<h2>${L('¿Quitar a', 'Remove')} ${e(j.nom)}?</h2><p>${L('Podrá volver a entrar con el código.', 'They can join again with the code.')}</p><button class="b" data-a="quitar" data-id="${j.id}">${L('Quitar', 'Remove')}</button>`);
  },
  quitar: (b) => (dlg.close(), manda({ t: 'QUITAR', id: b.dataset.id })),
  ambiente: (b) => manda({ t: 'AJUSTE', ambiente: +b.dataset.i }),
  vueltas: (b) => manda({ t: 'AJUSTE', vueltas: +b.dataset.i }),
  empezar: () => manda({ t: 'EMPEZAR', semilla: crypto.getRandomValues(new Uint32Array(1))[0] }),
  ver: () => ((ui.ver = ui.visto = true), pinta()),
  tapar: () => ((ui.ver = false), pinta(), suena('tapa'), vibra(25)),
  idea: () => ((ui.idea = true), pinta()),
  cazar: () => manda({ t: 'CAZAR' }),
  pregunta: () => abre(`<p class="pregunta">${pregunta()[2]}</p>`),
  morder: (b) => {
    if (ui.mordiendo && Date.now() - ui.mordiendo < (quieto() ? 700 : 1300)) return; // un toque doble no muerde dos veces
    ui.mordiendo = Date.now();
    vibra(40);
    manda({ t: 'MORDER', r: s.r, i: +b.dataset.i });
  },
  plantarse: () => manda({ t: 'PLANTARSE', r: s.r }),
  verdad: () => ((ui.paso = 'verdad'), pinta()),
  tabla: () => ((ui.paso = 'tabla'), pinta()),
  siguiente: () => manda({ t: 'SIGUIENTE', r: s.r }),
  otra: () => manda({ t: 'OTRA' }),
  idioma: (b) => {
    ponIdioma(b.dataset.i);
    pon('idioma', idioma);
    if (red?.lleva && s.fase === 'sala') manda({ t: 'AJUSTE', idioma });
    pinta();
    A.menu();
  },
  vibra: () => (pon('vibra', !lee('vibra', true)), vibra(60), A.menu()),
  saltar: () => (dlg.close(), manda({ t: 'SALTAR', r: s.r })),
  menu: () => {
    const repinta = dlg.open && dlg.classList.contains('hoja');
    dlg.close();
    const vol = (k, t) => `<div class="vol ${volumen(k) ? '' : 'mudo'}"><button data-a="calla" data-i="${k}" aria-label="${L('Silenciar', 'Mute')}: ${t}">${ICONO[k]}</button><label><span>${t}</span><input type="range" min="0" max="100" step="5" data-vol="${k}" value="${volumen(k)}" style="--v:${volumen(k)}%"></label></div>`;
    const op = (que, t, x = '') => `<button class="op" data-a="${que}"><i>${ICONO[que]}</i><span>${t}</span>${x}</button>`;
    const lista = [
      navigator.vibrate ? op('vibra', L('Vibración', 'Vibration'), `<b class="llave ${lee('vibra', true) ? 'si' : ''}"><span class="oculto">${lee('vibra', true) ? L('Sí', 'On') : 'No'}</span></b>`) : '',
      red?.lleva && (s.fase === 'ronda' || s.fase === 'caza') ? op('saltar', L('Saltar esta ronda', 'Skip this round')) : '',
      op('reglas2', L('Cómo se juega', 'How to play')),
      red ? op('salir2', L('Salir de la partida', 'Leave the game')) : '',
    ].join('');
    dlg.className = `hoja ${repinta ? '' : 'sube'}`;
    delete dlg.dataset.tono;
    dlg.innerHTML = `${paseo()}<div class="panel" tabindex="-1" autofocus><header><h2>${L('Ajustes', 'Settings')}</h2><button class="equis" data-a="cerrar" aria-label="${L('Cerrar', 'Close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/></svg></button></header>
<div class="lenguas" role="radiogroup" aria-label="${L('Idioma', 'Language')}">${[['es', 'Español', 'Con Queso', 3], ['en', 'English', 'I Smell a Rat', 6]].map(([k, t, n, q]) => `<button role="radio" lang="${k}" aria-checked="${idioma === k}" data-a="idioma" data-i="${k}">${queso(q)}<b>${t}</b><span>${n}</span></button>`).join('')}</div>
${red && s.fase !== 'sala' && s.idioma !== idioma ? `<p class="nota">${L('Las preguntas de esta partida siguen en inglés.', 'This game’s questions are still in Spanish.')}</p>` : ''}
${vol('musica', L('Música', 'Music'))}${vol('efectos', L('Efectos', 'Sounds'))}
${red && !red.lleva ? `<p class="nota">${L('En la partida, la música sale del móvil que la creó.', 'During the game, music plays on the phone that started it.')}</p>` : ''}
<div class="ops">${lista}</div></div>`;
    dlg.showModal();
  },
  calla: (b) => {
    const k = b.dataset.i;
    const v = volumen(k);
    if (v) pon(`antes-${k}`, v);
    pon(k, v ? 0 : lee(`antes-${k}`, 60));
    altavoz();
    musica();
    if (k === 'efectos') suena('bocado');
    A.menu();
  },
  reglas2: () => (dlg.close(), reglas()),
  salir2: () => (dlg.close(), A['salir?']()),
};
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-a]');
  if (b && !b.disabled) A[b.dataset.a]?.(b);
});
// La música arranca con el primer toque: antes, el móvil no deja.
document.addEventListener('click', () => altavoz() && musica());
// Tocar fuera de la hoja la cierra.
dlg.addEventListener('click', (ev) => ev.target === dlg && dlg.classList.contains('hoja') && dlg.close());
dlg.addEventListener('input', (ev) => {
  const k = ev.target.dataset.vol;
  if (!k) return;
  pon(k, +ev.target.value);
  ev.target.style.setProperty('--v', `${ev.target.value}%`);
  ev.target.closest('.vol').classList.toggle('mudo', !+ev.target.value);
  altavoz();
  musica();
});
dlg.addEventListener('change', (ev) => ev.target.dataset.vol === 'efectos' && suena('bocado'));
document.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const nom = limpiaNombre(document.getElementById('nom').value);
  const une = ev.target.dataset.f === 'unir';
  const cod = une ? limpiaCodigo(document.getElementById('cod').value) : '';
  const falla = (t) => {
    ui.codigo = cod;
    pon('nombre', nom);
    ui.error = t;
    pinta();
  };
  if (une && cod.length < LARGO) return falla(L(`El código tiene ${LARGO} letras o números.`, `The code has ${LARGO} letters or numbers.`));
  if (!nom) return falla(L('Escribe tu nombre.', 'Type your name.'));
  pon('nombre', nom);
  une ? unirse(cod, nom, trae()) : crear(nom, trae());
});

/* ---------- arranque ---------- */
const delEnlace = limpiaCodigo(decodeURIComponent(location.hash.slice(1)));
const enlace = delEnlace.length === LARGO ? delEnlace : '';
playIntro(() => !volumen('efectos'), altavoz).then(() => (barra(), musica()));
if (!vuelve(enlace, trae()) && enlace && hayRed()) ui = { pant: 'unir', codigo: enlace, error: '' };
pinta();
window.addEventListener('hashchange', () => {
  const c = limpiaCodigo(location.hash.slice(1));
  if (!red && c.length === LARGO && hayRed()) {
    ui = { pant: 'unir', codigo: c, error: '' };
    pinta();
  }
});
