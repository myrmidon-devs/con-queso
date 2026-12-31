import casco from '../assets/casco.png';
import { playIntro } from './apertura.ts';
import { FUENTES, Q } from './banco.js';
import { acecho, actor, campana, cartel, cazado, confeti, corona, HOJA, mentiroso, mordido, podio, portada, primerPlano, queso, saciado, trio } from './dibujos.js';
import { AMBIENTES, limpiaNombre, MIN, pleno, QUESOS, reparto, ronda, totales, recomienda, vueltasDe } from './motor.js';
import { alCambiar, crear, estado as s, hayRed, LARGO, limpiaCodigo, manda, red, salir, unirse, vuelve } from './red.js';

const app = document.getElementById('app');
const dlg = document.getElementById('dlg');
document.getElementById('hoja').innerHTML = HOJA;
const e = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const quesitos = (n) => `${n} ${n === 1 ? 'quesito' : 'quesitos'}`;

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

/* ---------- sonido ---------- */
let ac;
function altavoz() {
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
    return ac;
  } catch {
    return null;
  }
}
function suena(tipo) {
  if (lee('mudo', false)) return;
  try {
    altavoz();
    const t = ac.currentTime;
    const tono = (f, a, d, w, v, f2 = f) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = w;
      o.frequency.setValueAtTime(f, t + a);
      o.frequency.exponentialRampToValueAtTime(f2, t + a + d);
      g.gain.setValueAtTime(v, t + a);
      g.gain.exponentialRampToValueAtTime(0.001, t + a + d);
      o.connect(g).connect(ac.destination);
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
        r.connect(h).connect(g).connect(ac.destination);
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
        o.connect(l).connect(g).connect(ac.destination);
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
document.addEventListener('visibilitychange', noTeDuermas);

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
const volver = '<button data-a="inicio">Volver</button>';
const boton = (a, t, x = '') => `<button class="b" data-a="${a}" ${x}>${t}</button>`;
const nombre = (i) => e(s.jug[i].nom);
const cabRonda = (yo) => cab(`<button data-a="menu">Ronda ${s.r + 1} de ${s.plan.length}</button>`, `<span class="yo">${e(s.jug[yo].nom)}${queso(s.jug[yo].queso)}</span>`);

const P = {
  inicio: () => `<div class="centro"><h1 class="logo" tabindex="-1">Con<br>Queso</h1>${portada()}<p class="l" style="font-size:24px">Cómete las mentiras.<br>No muerdas la verdad.</p></div>
<div class="pie">${boton('crear', 'Crear partida')}<button class="b dos" data-a="unir">Tengo un código</button><button class="t" data-a="reglas">Cómo se juega</button></div><img class="casco" src="${casco}" alt="Myrmidon Games" width="58" height="61">`,

  crear: () => `${cab(volver)}<h2 tabindex="-1">¿Cómo te llamas?</h2><form id="f" data-f="crear"><label>Saldrá debajo de tu queso<input id="nom" maxlength="12" autocomplete="off" value="${e(lee('nombre', ''))}"></label></form><p class="err" role="alert">${ui.error}</p><p class="suave">Tu móvil lleva la partida. Déjalo encendido y con el juego abierto.</p><div class="pie"><button class="b" form="f">Crear partida</button></div>`,

  unir: () => `${cab(volver)}<h2 tabindex="-1">Únete a la partida</h2><form id="f" data-f="unir" style="display:grid;gap:18px"><label>Código<input id="cod" class="codigo" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE" value="${e(ui.codigo)}"></label><label>Tu nombre<input id="nom" maxlength="12" autocomplete="off" value="${e(lee('nombre', ''))}"></label></form><p class="err" role="alert">${ui.error}</p><div class="pie"><button class="b" form="f">Entrar</button></div>`,

  espera: () => {
    const [t, p] = red.problema ? PROBLEMAS[red.problema] : red.conexion === 'fallo' ? ['No hay conexión', 'Revisa el wifi o los datos. Lo sigo intentando.'] : ['Entrando…', `Buscando la partida ${red.codigo}.`];
    return `<div class="centro"><h2 tabindex="-1">${t}</h2><p class="suave" role="status">${p}</p></div><div class="pie">${red.problema === 'version' ? boton('recarga', 'Recargar') : ''}<button class="b dos" data-a="salir">Volver al inicio</button></div>`;
  },

  sala: (yo) => {
    const d = red.lleva;
    const faltan = MIN - s.jug.length;
    const lejos = (id) => d && id !== red.yo && Date.now() - (red.visto[id] ?? 0) > 20000;
    return `${cab('<button data-a="salir?">Salir</button>', '<button data-a="reglas">Cómo se juega</button>')}
<div><p class="suave">Código para entrar</p><div class="fila"><p class="codigo-grande" aria-label="${[...red.codigo].join(' ')}">${red.codigo}</p><button class="invita" data-a="enlace" aria-label="Invitar con un enlace">${ui.copiado ? 'Copiado' : 'Invitar'}</button></div></div>
<div><h2 tabindex="-1" style="font-size:22px">${s.jug.length} en la mesa</h2>${s.jug.length < 8 ? '<p class="suave">Toca un queso libre para cambiarte.</p>' : ''}</div>
<div class="quesos">${QUESOS.map((q, i) => {
      const j = s.jug.find((x) => x.queso === i);
      if (!j) return `<button class="libre" data-a="queso" data-i="${i}" aria-label="Cambiarme a ${q}">${queso(i)}<span>${q}</span></button>`;
      const quita = d && j.id !== red.yo;
      return `<${quita ? `button data-a="quitar?" data-id="${j.id}" aria-label="Quitar a ${e(j.nom)}"` : 'div'} class="${j.id === red.yo ? 'mio' : ''} ${estrena(`j${j.id}/${i}`, 700) ? 'llega' : ''} ${lejos(j.id) ? 'lejos' : ''}">${queso(i)}<span>${e(j.nom)}</span></${quita ? 'button' : 'div'}>`;
    }).join('')}</div>
${d ? `<section class="elige-uno ${s.ambiente === null ? 'falta' : ''}"><h2 id="tp">¿Qué preguntas queréis?</h2><div class="tipos" role="radiogroup" aria-labelledby="tp">${TIPOS.map(([n, t, q], i) => `<button role="radio" aria-checked="${s.ambiente === i}" data-a="ambiente" data-i="${i}">${queso(q)}<span><b>${n}</b>${t}</span></button>`).join('')}</div></section>
<section class="elige-uno"><h2 id="tv">¿Cuántas veces es ratón cada uno?</h2><div class="veces" role="radiogroup" aria-labelledby="tv">${[1, 2, 3].map((v) => `<button role="radio" aria-checked="${vueltasDe(s) === v}" data-a="vueltas" data-i="${v}">${v}</button>`).join('')}</div><p class="suave">${s.jug.length < MIN ? 'Te propongo un número según cuántos seáis.' : `${s.jug.length * vueltasDe(s)} rondas.${vueltasDe(s) === recomienda(s.jug.length) ? ` Es lo que recomiendo para ${s.jug.length}.` : ''}`}</p></section>
<div class="pie fija">${boton('empezar', faltan > 0 ? `${faltan === 1 ? 'Falta 1 persona' : `Faltan ${faltan} personas`}` : s.ambiente === null ? 'Elige las preguntas' : 'Empezar', faltan > 0 || s.ambiente === null ? 'disabled' : '')}</div>` : `${s.ambiente === null ? '' : `<p class="elegido">${queso(TIPOS[s.ambiente][2])}<span>Preguntas<b>${AMBIENTES[s.ambiente]}</b></span></p>`}<div class="pie"><p class="estado">${e(s.jug.find((j) => j.id === s.dueno)?.nom ?? 'Quien la creó')} empieza la partida cuando estéis todos.</p></div>`}`;
  },

  ronda: (yo) => {
    const p = ronda(s);
    const [, , texto, verdad, , pistas] = Q[p.q];
    if (p.raton === yo)
      return `${cabRonda(yo)}<div class="centro"><div class="titulo"><h1 tabindex="-1">Eres el ratón</h1>${primerPlano()}</div><p class="pregunta">${texto}</p><p class="suave">Léela en voz alta. Cada queso te dará una respuesta y solo una es verdad.</p></div><div class="pie">${boton('cazar', 'Ya los he oído a todos')}</div>`;
    const sabe = p.verdad === yo;
    const k = p.mienten.indexOf(yo);
    const yoQ = s.jug[yo].queso;
    if (!ui.ver)
      return `${cabRonda(yo)}<div class="centro"><p class="suave">${nombre(p.raton)} es el ratón</p><p class="pregunta" tabindex="-1">${texto}</p><button class="tapado" data-a="ver">${campana}<b>${ui.visto ? 'Papel tapado' : 'Ver mi papel'}</b><span class="suave">${ui.visto ? 'Toca para volver a mirarlo' : 'Que no mire nadie'}</span></button></div><div class="pie"><p class="estado">Di tu respuesta en voz alta cuando te toque.</p></div>`;
    const dice = sabe ? verdad : ui.idea ? (k < 2 ? pistas[k] : `<small>${IDEAS[(k + s.r) % IDEAS.length]}</small>`) : '<small>Invéntate algo creíble</small><button data-a="idea">Dame una idea</button>';
    return `${cabRonda(yo)}<div class="centro papel"><h1 tabindex="-1">${sabe ? 'Di la verdad' : 'Te toca mentir'}</h1><p class="suave">${texto}</p><p class="dice">${dice}</p>${actor(yoQ, !sabe)}<p>${sabe ? 'Que parezca inventado. Si el ratón te muerde, ganas 2 quesitos.' : 'Que parezca verdad. Si el ratón cae en la ratonera, ganas 1 quesito.'}</p></div><div class="pie"><button class="b tapar" data-a="tapar"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16S8 7.500 16 7.500 29 16 29 16 24 24.500 16 24.500 3 16 3 16Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.200" fill="currentColor"/><path d="M6 27L26 5" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/></svg>Tapar mi papel</button></div>`;
  },

  caza: (yo) => {
    const p = ronda(s);
    const n = s.comidos.length;
    const soy = p.raton === yo;
    const cols = s.jug.length > 5 ? 3 : 2;
    const izq = (i) => (i - (i > p.raton ? 1 : 0)) % cols === cols - 1;
    const rejilla = s.jug.map((j, i) => (i === p.raton ? '' : s.comidos.includes(i) ? `<div class="comido ${estrena(`m${s.r}/${i}`, 2400) ? 'nuevo' : ''}">${mordido(j.queso, s.comidos.indexOf(i) + s.r, izq(i))}<span>${e(j.nom)}<b class="oculto">, mentía</b></span></div>` : ui.acecha === i ? `<div class="nuevo">${acecho(j.queso, izq(i))}<span>${e(j.nom)}</span></div>` : soy ? `<button data-a="morder" data-i="${i}">${queso(j.queso)}<span>${e(j.nom)}</span></button>` : `<div class="${i === yo ? 'mio' : ''}">${queso(j.queso)}<span>${e(j.nom)}</span></div>`)).join('');
    return `${cabRonda(yo)}<div><h2 tabindex="-1">${soy ? '¿Quién miente?' : `${nombre(p.raton)} está eligiendo`}</h2>${marcador(n, pleno(s), soy)}${soy ? '<p class="suave" style="margin-top:10px">Toca a quien creas que se lo ha inventado.</p>' : ''}</div>
<div class="quesos elige ${s.jug.length > 5 ? 'tres' : 'dos'}">${rejilla}</div><div class="pie fija ${n && estrena(`m${s.r}/${s.comidos.at(-1)}`, 2400) ? 'luego' : ''}">${soy ? `${boton('plantarse', n ? `Me planto con ${n}` : 'Muerde al menos a uno', n ? '' : 'disabled')}<button class="t" data-a="pregunta">Releer la pregunta</button>` : ''}</div>`;
  },

  golpe: (yo) => {
    const p = ronda(s);
    const k = s.res[s.r];
    const gana = reparto(s)[yo];
    const [h, v] = [nombre(p.raton), nombre(p.verdad)];
    const sale = (titulo, arte, texto) => `${cabRonda(yo)}<div class="centro"><h1 tabindex="-1" class="${k < 0 ? 'golpe' : ''} ${titulo === '¡Clac!' ? 'enorme' : ''}">${titulo}</h1>${arte}<p style="font-size:21px;line-height:1.35">${texto}</p></div><div class="pie">${boton('verdad', 'Ver la verdad')}</div>`;
    if (k === null) return P.verdad(yo);
    if (k < 0) {
      if (p.raton === yo) return sale('¡Clac!', cazado(s.jug[p.verdad].queso), `${v} decía la verdad.<br>Pierdes lo de esta ronda.`);
      if (p.verdad === yo) return sale('¡Ha picado!', cartel({ queso: s.jug[yo].queso, busca: 'Se busca', recompensa: 'Recompensa', quesitos: '2 quesitos', cazado: 'Cazado' }), `${h} te ha mordido y era verdad.<br>Ganas 2 quesitos.`);
      return sale('¡Trola redonda!', mentiroso(s.jug[yo].queso), `${h} ha mordido a ${v}, que decía la verdad.<br>Ganas 1 quesito.`);
    }
    const todo = k === pleno(s);
    if (p.raton === yo) return sale(todo ? '¡Todas!' : '¡Ñam!', saciado(), `${todo ? 'Te has comido todas las mentiras, con uno extra.' : 'Te plantas a tiempo.'}<br>Ganas ${quesitos(gana)}.`);
    return sale(todo ? '¡Se las come todas!' : 'Se planta', saciado(), `${h} se lleva ${quesitos(k + (todo ? 1 : 0))}.<br>${s.comidos.includes(yo) ? 'A ti te ha pillado.' : p.verdad === yo ? 'Y se va sin tu verdad.' : 'Tu trola ha colado.'}`);
  },

  verdad: (yo) => {
    const p = ronda(s);
    const [, , texto, verdad, nota] = Q[p.q];
    const [largo, fuente] = FUENTES[texto] ?? [];
    return `${cabRonda(yo)}<div class="centro verdad"><p style="font-size:22px;line-height:1.25;font-weight:800;text-wrap:balance">${texto}</p><p class="dice" tabindex="-1">${verdad}</p><div>${actor(s.jug[p.verdad].queso)}<p class="suave" style="text-align:center;margin-top:4px">${p.verdad === yo ? 'Lo sabías tú' : `Lo sabía ${nombre(p.verdad)}`}</p></div>${largo || nota ? `<p style="font-size:20px">${largo ?? nota}</p>` : ''}${fuente ? `<p class="fuente">De dónde sale: ${fuente}.</p>` : ''}</div><div class="pie">${boton('tabla', s.plan[s.r + 1] ? 'Ver los quesitos' : 'Terminar la partida')}</div>`;
  },

  tabla: (yo) => {
    const sig = s.plan[s.r + 1];
    const puedo = red.lleva || sig?.raton === yo;
    // La última ronda no enseña la clasificación: quién gana se descubre en la gala.
    if (!sig)
      return `${cab(`<button data-a="menu">Fin de la partida</button>`)}<div class="centro final"><h1 tabindex="-1">Se acabó la partida</h1>${campana}<p style="font-size:21px;text-align:center;text-wrap:balance">Los quesitos ya están contados.<br>¿Quién será el gran queso?</p></div><div class="pie">${puedo ? boton('siguiente', 'Que empiece la gala') : `<p class="estado">${e(s.jug.find((j) => j.id === s.dueno)?.nom ?? '')} abre el telón.</p>`}</div>`;
    return `${cabRonda(yo)}<h2 tabindex="-1">Quesitos</h2>${filas(yo, reparto(s))}<div class="pie">${puedo ? boton('siguiente', sig ? 'Siguiente ronda' : 'Ver quién gana') : ''}<p class="estado">${sig ? (sig.raton === yo ? 'Ahora el ratón eres tú.' : `Ahora el ratón es ${nombre(sig.raton)}.`) : puedo ? '' : 'Era la última ronda.'}</p></div>`;
  },

  podio: (yo) => {
    const t = totales(s);
    const orden = t.map((x, i) => ({ i, x, puesto: 1 + t.filter((y) => y > x).length })).sort((a, b) => b.x - a.x);
    const ganan = orden.filter((g) => g.puesto === 1);
    const [uno, dos, tres, ...resto] = orden;
    const titulo = ganan.length > 1 ? '¡Empate!' : s.jug[uno.i].nom;
    const plaza = (g, k) => `<div class="plaza p${k} alto${g.puesto} ${g.i === yo ? 'mio' : ''}"><div class="sale">${g.puesto === 1 ? corona : ''}${queso(s.jug[g.i].queso)}</div><div class="cajon"><b>${g.puesto}</b><span>${nombre(g.i)}</span><em>${g.x}</em></div></div>`;
    return `<section class="gala ${estrena('gala', 7500) ? 'abre' : ''}"><div class="foco u"></div><div class="foco w"></div><div class="escena">
<p class="intriga">Y el gran queso es…</p><h1 tabindex="-1" aria-label="${e(titulo)}" style="--n:${Math.max(5, titulo.length)}">${[...titulo].map((l, k) => `<span aria-hidden="true" style="--k:${k}">${l === ' ' ? '&nbsp;' : e(l)}</span>`).join('')}</h1><p class="total">${quesitos(uno.x)}</p>
<div class="podio">${plaza(dos, 2)}${plaza(uno, 1)}${plaza(tres, 3)}</div>
<div class="publico">${resto.map((g) => `<div class="${g.i === yo ? 'mio' : ''}">${queso(s.jug[g.i].queso)}<span>${nombre(g.i)}</span><em>${g.x}</em></div>`).join('')}</div>
<div class="pie">${red.lleva ? boton('otra', 'Otra partida') : `<p class="estado">${e(s.jug.find((j) => j.id === s.dueno)?.nom ?? '')} puede empezar otra.</p>`}<button class="t" data-a="salir?">Salir</button></div></div>
<div class="telon iz"></div><div class="telon de"></div><div class="bamba"></div>${confeti}</section>`;
  },
};
/** Lo ganado en la ronda. La ficha nueva y el número cambian al acabar el bocado, para no chivar el resultado. */
const marcador = (n, max, soy) => {
  const nueva = n > 0 && estrena(`m${s.r}/${s.comidos.at(-1)}`, 2400);
  return `<div class="marcador ${n ? 'con' : ''} ${nueva ? 'nueva' : ''}"><div class="fichas" aria-hidden="true">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'llena' : ''} ${nueva && i === n - 1 ? 'ultima' : ''}"></i>`).join('')}</div><p role="status">${soy ? 'Llevas' : 'Lleva'} <span class="cifra"><b>${n}</b>${nueva ? `<b class="antes" aria-hidden="true">${n - 1}</b>` : ''}</span></p></div>`;
};
const filas = (yo, d) => {
  const t = totales(s);
  return `<ol class="tabla">${t.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).map(([x, i]) => `<li class="${i === yo ? 'mio' : ''}">${queso(s.jug[i].queso)}<span>${nombre(i)}</span><i>${d?.[i] ? `+${d[i]}` : ''}</i><b>${x}</b></li>`).join('')}</ol>`;
};
const IDEAS = ['Di algo aburrido: lo aburrido cuela.', 'Añade un número exacto, como «desde 1974».', 'Duda un poco, como si te diera vergüenza.', 'Copia el estilo de otra respuesta y cámbiale un detalle.', 'Di algo que suene demasiado tonto para ser inventado.'];
const PROBLEMAS = {
  empezada: ['Ya han empezado', 'Pide que te esperen para la próxima partida.'],
  llena: ['No cabe nadie más', 'En una partida entran ocho como máximo.'],
  fuera: ['Ya no estás en la partida', 'Puedes volver a entrar con el código si no ha empezado.'],
  cerrada: ['La partida se ha cerrado', 'Quien la creó ha salido.'],
  nadie: ['No encuentro esa partida', 'Revisa el código. El móvil que la creó tiene que seguir con el juego abierto.'],
  version: ['Hay una versión nueva', 'Recarga la página para jugar todos con la misma.'],
};
const TIPOS = [['Familiar', 'Para todos', 0], ['Gamberra', 'Para tus colegas', 1], ['Picante', 'Solo adultos', 6], ['De todo', 'Solo adultos', 3]];
/** Las reglas, en cinco láminas que se pasan con el dedo o con el botón. */
const LAMINAS = [
  ['raton', 'Uno es el ratón', primerPlano, 'Los demás sois quesos. El ratón lee una pregunta rara en voz alta.'],
  ['papel', 'Solo un queso sabe la verdad', () => trio([5, 4, 2], 1), 'La ve en su móvil. Los otros se inventan una respuesta. Cada uno dice la suya en voz alta.'],
  ['mira', 'Muerde a los mentirosos', saciado, 'Cada mentira que muerde el ratón es <b>1&nbsp;quesito</b>. Si las muerde todas, <b>1&nbsp;extra</b>. Y puede plantarse cuando quiera.'],
  ['clac', '¡Cuidado con la verdad!', () => cazado(4), 'Si la muerde, el ratón pierde lo de esa ronda. Quien la sabía gana <b>2&nbsp;quesitos</b> y cada mentiroso, <b>1</b>.'],
  ['premio', 'Gana quien tenga más quesitos', () => podio([4, 3, 6]), 'La partida acaba cuando todos habéis sido ratón las mismas veces.'],
];
function reglas() {
  dlg.className = 'reglas';
  dlg.innerHTML = `<div class="laminas" tabindex="-1" autofocus aria-label="Cómo se juega">${LAMINAS.map(([tono, t, arte, p], i) => `<section class="lamina" data-tono="${tono}" aria-label="${i + 1} de ${LAMINAS.length}"><h2>${t}</h2>${arte()}<p>${p}</p></section>`).join('')}</div><button class="cierra" data-a="cerrar">Cerrar</button><footer><div class="puntos" aria-hidden="true">${LAMINAS.map(() => '<i></i>').join('')}</div><button class="b" data-a="pasa"></button></footer>`;
  dlg.showModal();
  const tira = dlg.querySelector('.laminas');
  const marca = () => {
    const k = Math.round(tira.scrollLeft / tira.clientWidth);
    dlg.dataset.tono = LAMINAS[k][0];
    dlg.querySelectorAll('.puntos i').forEach((x, i) => x.classList.toggle('es', i === k));
    dlg.querySelector('footer .b').textContent = k === LAMINAS.length - 1 ? 'Entendido' : 'Siguiente';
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
        ui = { ...ui, ver: false, visto: false, idea: false, paso: 'golpe', acecha: null, hasta: 0 };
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
        if (s.fase === 'fin' && red.lleva) pon('vistas3', [...new Set([...lee('vistas3', []), ronda(s).q])].slice(-Math.floor(Q.length * 0.8)));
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
  const clave = `${pant}/${s.r}/${ui.ver}`;
  const corte = red && yo >= 0 && !red.problema && (red.conexion === 'fallo' || red.conexion === 'cortada' ? 'Sin conexión. Volviendo a conectar…' : red.callado ? 'No llega señal del móvil que creó la partida.' : '');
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
  if (pant === 'tabla') return 'base';
  return raton ? 'raton' : 'mira';
}
/** Color de la barra del navegador: blanco durante la apertura y luego el de la pantalla. */
function barra() {
  const abriendo = document.querySelector('.intro:not(.out)');
  document.querySelector('meta[name=theme-color]').content = abriendo ? '#fdfdfd' : getComputedStyle(document.documentElement).getPropertyValue('--fondo').trim();
}

/* ---------- acciones ---------- */
const abre = (h) => {
  dlg.className = '';
  delete dlg.dataset.tono;
  // El foco va al panel: si no, el iPhone enmarca la primera opción como si estuviera elegida.
  dlg.innerHTML = `<div tabindex="-1" autofocus>${h}<button class="b dos" data-a="cerrar">Cerrar</button></div>`;
  dlg.showModal();
};
const ve = (pant) => {
  ui = { pant, codigo: ui.codigo, error: '' };
  pinta();
};
const A = {
  inicio: () => ve('inicio'),
  crear: () => (hayRed() ? ve('crear') : abre('<h2>Aquí solo es una muestra</h2><p>Para jugar, abre el juego en su web.</p>')),
  unir: () => (hayRed() ? ve('unir') : A.crear()),
  reglas,
  pasa: () => {
    const t = dlg.querySelector('.laminas');
    const k = Math.round(t.scrollLeft / t.clientWidth);
    if (k === LAMINAS.length - 1) dlg.close();
    else t.scrollTo({ left: (k + 1) * t.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  },
  cerrar: () => dlg.close(),
  recarga: () => location.reload(),
  'salir?': () => abre(`<h2>¿Salir de la partida?</h2><p>${red.lleva ? 'La has creado tú: se cerrará para todos.' : s.fase === 'sala' ? 'Podrás volver con el código.' : 'La partida seguirá sin ti y no podrás responder.'}</p><button class="b" data-a="salir">Salir</button>`),
  salir: () => {
    dlg.close();
    ui = { pant: 'inicio', codigo: '', error: '' };
    history.replaceState(null, '', location.pathname);
    salir();
  },
  enlace: async () => {
    const url = `${location.origin}${location.pathname}#${red.codigo}`;
    try {
      if (navigator.share) return void (await navigator.share({ title: 'Con Queso', text: `Entra en la partida ${red.codigo}`, url }));
      await navigator.clipboard.writeText(url);
      ui.copiado = true;
      pinta();
    } catch {}
  },
  queso: (b) => manda({ t: 'QUESO', i: +b.dataset.i }),
  'quitar?': (b) => {
    const j = s.jug.find((x) => x.id === b.dataset.id);
    if (j) abre(`<h2>¿Quitar a ${e(j.nom)}?</h2><p>Podrá volver a entrar con el código.</p><button class="b" data-a="quitar" data-id="${j.id}">Quitar</button>`);
  },
  quitar: (b) => (dlg.close(), manda({ t: 'QUITAR', id: b.dataset.id })),
  ambiente: (b) => manda({ t: 'AJUSTE', ambiente: +b.dataset.i }),
  vueltas: (b) => manda({ t: 'AJUSTE', vueltas: +b.dataset.i }),
  empezar: () => manda({ t: 'EMPEZAR', semilla: crypto.getRandomValues(new Uint32Array(1))[0], vistas: lee('vistas3', []) }),
  ver: () => ((ui.ver = ui.visto = true), pinta()),
  tapar: () => ((ui.ver = false), pinta(), suena('tapa'), vibra(25)),
  idea: () => ((ui.idea = true), pinta()),
  cazar: () => manda({ t: 'CAZAR' }),
  pregunta: () => abre(`<p class="pregunta">${Q[ronda(s).q][2]}</p>`),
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
  mudo: () => (pon('mudo', !lee('mudo', false)), A.menu()),
  saltar: () => (dlg.close(), manda({ t: 'SALTAR', r: s.r })),
  menu: () => {
    dlg.close();
    abre(`<h2>Partida ${red.codigo}</h2>${red.lleva && (s.fase === 'ronda' || s.fase === 'caza') ? '<button class="op" data-a="saltar"><span>Saltar esta ronda</span></button>' : ''}<button class="op" data-a="mudo"><span>Sonido</span><b>${lee('mudo', false) ? 'No' : 'Sí'}</b></button><button class="op" data-a="reglas2"><span>Cómo se juega</span></button><button class="op" data-a="salir2"><span>Salir de la partida</span></button>`);
  },
  reglas2: () => (dlg.close(), reglas()),
  salir2: () => (dlg.close(), A['salir?']()),
};
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-a]');
  if (b && !b.disabled) A[b.dataset.a]?.(b);
});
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
  if (une && cod.length < LARGO) return falla(`El código tiene ${LARGO} letras o números.`);
  if (!nom) return falla('Escribe tu nombre.');
  pon('nombre', nom);
  une ? unirse(cod, nom) : crear(nom);
});

/* ---------- arranque ---------- */
const delEnlace = limpiaCodigo(decodeURIComponent(location.hash.slice(1)));
const enlace = delEnlace.length === LARGO ? delEnlace : '';
playIntro(() => lee('mudo', false), altavoz).then(barra);
if (!vuelve(enlace) && enlace && hayRed()) ui = { pant: 'unir', codigo: enlace, error: '' };
pinta();
window.addEventListener('hashchange', () => {
  const c = limpiaCodigo(location.hash.slice(1));
  if (!red && c.length === LARGO && hayRed()) {
    ui = { pant: 'unir', codigo: c, error: '' };
    pinta();
  }
});
