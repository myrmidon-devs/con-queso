import { aplica, inicial, MAX, VERSION } from './motor.js';

/**
 * Cada uno con su móvil, con el mismo sistema que La Urna. Quien crea la partida tiene el
 * estado bueno y ejecuta el motor. Los demás le mandan acciones numeradas hasta que confirma
 * haberlas recibido, y él reparte el estado cada vez que cambia. Si se pierde un mensaje, da igual.
 */
const LETRAS = 'ABCDEFGHJKMNPQRTUVWXYZ2346789'; // sin las que se confunden al dictarlas
export const LARGO = 5;
export const limpiaCodigo = (s) => [...String(s).toUpperCase()].filter((c) => LETRAS.includes(c)).join('').slice(0, LARGO);
const nuevoCodigo = () => Array.from(crypto.getRandomValues(new Uint32Array(LARGO)), (n) => LETRAS[n % LETRAS.length]).join('');
/** Dentro de Claude no se pueden abrir conexiones: ahí solo se ve la portada. */
export const hayRed = () => !window.claude?.use;

/* ---------- cifrado: el servidor intermedio es público, la clave sale del código ---------- */
const utf8 = new TextEncoder();
async function cifrador(codigo) {
  const base = await crypto.subtle.importKey('raw', utf8.encode(codigo), 'PBKDF2', false, ['deriveBits', 'deriveKey']);
  const p = (sal) => ({ name: 'PBKDF2', hash: 'SHA-256', iterations: 150000, salt: utf8.encode(sal) });
  const clave = await crypto.subtle.deriveKey(p('con-queso/clave'), base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const id = new Uint8Array(await crypto.subtle.deriveBits(p('con-queso/sala'), base, 80));
  return {
    sala: Array.from(id, (b) => b.toString(16).padStart(2, '0')).join(''),
    async cierra(texto) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const datos = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, clave, utf8.encode(texto)));
      let s = '';
      for (const b of [iv, datos]) for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
      return btoa(s);
    },
    async abre(texto) {
      const b = Uint8Array.from(atob(texto), (c) => c.charCodeAt(0));
      return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, clave, b.subarray(12)));
    },
  };
}

/* ---------- conexión MQTT 3.1.1 por WebSocket ---------- */
// Servidores públicos y gratuitos: reparten mensajes y no guardan nada. La primera letra del
// código dice cuál toca. Para no depender de terceros, cambia esta lista por un servidor propio.
const SERVIDORES = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];

function paquete(tipo, ...partes) {
  let n = partes.reduce((t, p) => t + p.length, 0);
  const cab = [tipo];
  do {
    cab.push((n % 128) | (n >= 128 ? 128 : 0));
    n = Math.floor(n / 128);
  } while (n > 0);
  return Uint8Array.from([cab, ...partes].flatMap((p) => [...p]));
}
const texto = (s) => {
  const b = utf8.encode(s);
  return Uint8Array.of(b.length >> 8, b.length & 255, ...b);
};

function abreCanal(codigo, sala, lleva, alRecibir, alCambiar) {
  const lista = globalThis.CQ_SERVIDORES ?? SERVIDORES;
  const url = lista[LETRAS.indexOf(codigo[0]) % lista.length];
  const entra = `conqueso/1/${sala}/${lleva ? 'c' : 'h'}`;
  const sale = `conqueso/1/${sala}/${lleva ? 'h' : 'c'}`;
  let ws = null, listo = false, cerrado = false, intentos = 0, espera, oido = 0;
  function conecta() {
    if (cerrado) return;
    clearTimeout(espera);
    const c = new WebSocket(url, 'mqtt');
    ws = c;
    oido = Date.now();
    c.binaryType = 'arraybuffer';
    let mem = new Uint8Array(0);
    c.onopen = () => c.send(paquete(0x10, texto('MQTT'), Uint8Array.of(4, 2, 0, 30), texto(`cq-${Math.random().toString(36).slice(2, 14)}`)));
    c.onmessage = (e) => {
      oido = Date.now();
      const mas = new Uint8Array(e.data);
      const todo = new Uint8Array(mem.length + mas.length);
      todo.set(mem);
      todo.set(mas, mem.length);
      mem = todo;
      for (;;) {
        // Un mensaje de red puede traer varios paquetes, o medio.
        let n = 0, i = 1, d = 0, b = 128;
        while (b & 128) {
          if (i >= mem.length || i > 4) return;
          b = mem[i++];
          n += (b & 127) << d;
          d += 7;
        }
        if (mem.length < i + n) return;
        const tipo = mem[0] >> 4, qos = (mem[0] >> 1) & 3, cuerpo = mem.slice(i, i + n);
        mem = mem.slice(i + n);
        if (tipo === 2 && cuerpo[1] === 0) c.send(paquete(0x82, Uint8Array.of(0, 1), texto(entra), Uint8Array.of(0)));
        else if (tipo === 2) c.close();
        else if (tipo === 9) {
          listo = true;
          intentos = 0;
          alCambiar('bien');
        } else if (tipo === 3) alRecibir(new TextDecoder().decode(cuerpo.subarray(2 + ((cuerpo[0] << 8) | cuerpo[1]) + (qos ? 2 : 0))));
      }
    };
    c.onclose = () => {
      if (ws !== c) return;
      listo = false;
      if (cerrado) return;
      alCambiar(++intentos > 3 ? 'fallo' : 'cortada');
      espera = setTimeout(conecta, Math.min(8000, 500 * 2 ** intentos));
    };
    c.onerror = () => c.close();
  }
  const otra = () => {
    const v = ws;
    ws = null;
    listo = false;
    v?.close();
    conecta();
  };
  const late = setInterval(() => {
    if (listo) ws?.send(paquete(0xc0));
    if (ws && Date.now() - oido > 25000) otra(); // muerta sin aviso: de wifi a datos, por ejemplo
  }, 10000);
  const despierta = () => !document.hidden && (!ws || ws.readyState > 1 || Date.now() - oido > 12000) && otra();
  document.addEventListener('visibilitychange', despierta);
  window.addEventListener('online', despierta);
  conecta();
  return {
    manda: (m) => listo && ws?.readyState === 1 && ws.send(paquete(0x30, texto(sale), utf8.encode(m))),
    cierra() {
      cerrado = true;
      clearInterval(late);
      clearTimeout(espera);
      document.removeEventListener('visibilitychange', despierta);
      window.removeEventListener('online', despierta);
      ws?.close();
    },
  };
}

/* ---------- sesión ---------- */
const CLAVE = 'con-queso/partida';
const guarda = (v) => {
  try {
    v ? localStorage.setItem(CLAVE, JSON.stringify(v)) : localStorage.removeItem(CLAVE);
  } catch {}
};
const lee = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE));
  } catch {
    return null;
  }
};

export let red = null; // { lleva, codigo, yo, nom, conexion, problema, callado, visto }
export let estado = inicial();
let avisa = () => {};
export const alCambiar = (f) => (avisa = f);

let canal = null, cif = null, vuelta = 0, relojes = [], cola = Promise.resolve();
let recibidas = {}, problemas = {}, rev = 0; // quien lleva la partida
let pendientes = [], seq = 0, dentro = false, ultimaRev = -1, oidoDueno = 0; // los demás

const pon = (x) => {
  if (!red) return;
  red = { ...red, ...x };
  avisa();
};
function envia(m) {
  const mia = vuelta;
  // En cola: cifrar es asíncrono y los mensajes tienen que salir en orden.
  cola = cola.then(async () => {
    if (mia === vuelta && cif && canal) canal.manda(await cif.cierra(JSON.stringify(m)));
  }).catch(() => {});
}
const reparteEstado = () => red?.lleva && envia({ estado, rev, recibidas, problemas });
const informa = () => red && !red.lleva && envia({ id: red.yo, nom: red.nom, todo: pendientes });
const guardaTodo = () => red && guarda({ lleva: red.lleva, codigo: red.codigo, yo: red.yo, nom: red.nom, ...(red.lleva ? { estado, recibidas } : {}) });

function hazlo(a, de) {
  const antes = estado;
  estado = aplica(estado, a, de);
  if (estado !== antes) rev++;
  return estado !== antes;
}
function deInvitado(m) {
  if (typeof m.id !== 'string' || !Array.isArray(m.todo) || m.id === red.yo) return;
  let cambia = false;
  for (const { n, a } of m.todo) {
    if (!(n > (recibidas[m.id] ?? 0))) continue;
    recibidas = { ...recibidas, [m.id]: n };
    if (!a || a.t === 'CREAR') continue;
    if (a.t === 'ENTRAR' && !estado.jug.some((j) => j.id === m.id)) {
      const { [m.id]: _, ...resto } = problemas;
      problemas = estado.fase !== 'sala' ? { ...resto, [m.id]: 'empezada' } : estado.jug.length >= MAX ? { ...resto, [m.id]: 'llena' } : resto;
    }
    cambia = hazlo(a, m.id) || cambia;
  }
  const volvia = Date.now() - (red.visto[m.id] ?? 0) > 20000;
  red = { ...red, visto: { ...red.visto, [m.id]: Date.now() } };
  guardaTodo();
  reparteEstado();
  if (cambia || volvia) avisa();
}
function deDueno(m) {
  if (m.adios) return pon({ problema: 'cerrada' });
  if (!m.estado?.jug) return;
  oidoDueno = Date.now();
  pendientes = pendientes.filter((p) => p.n > (m.recibidas[red.yo] ?? 0));
  const estoy = m.estado.jug.some((j) => j.id === red.yo);
  const problema = m.estado.version !== VERSION ? 'version' : estoy ? null : m.problemas[red.yo] ?? (dentro ? 'fuera' : null);
  dentro ||= estoy;
  const cambia = m.rev !== ultimaRev || problema !== red.problema || red.callado || estoy !== red.dentro;
  ultimaRev = m.rev;
  estado = m.estado;
  if (cambia) pon({ problema, callado: false, dentro: estoy });
}

function conecta(lleva, codigo, yo, nom) {
  const mia = ++vuelta;
  red = { lleva, codigo, yo, nom, dentro: lleva, conexion: 'conectando', problema: null, callado: false, visto: {} };
  guardaTodo();
  const inicio = Date.now();
  const alEstado = (conexion) => {
    if (mia !== vuelta) return;
    if (conexion !== red.conexion) pon({ conexion });
    if (conexion === 'bien') lleva ? reparteEstado() : informa();
  };
  (async () => {
    try {
      const c = await cifrador(codigo);
      if (mia !== vuelta) return;
      cif = c;
      canal = abreCanal(codigo, c.sala, lleva, (t) => {
        c.abre(t).then((claro) => {
          if (mia !== vuelta) return;
          const m = JSON.parse(claro);
          lleva ? deInvitado(m) : deDueno(m);
        }).catch(() => {}); // mensaje ajeno o estropeado
      }, alEstado);
    } catch {
      alEstado('fallo');
    }
  })();
  relojes = lleva
    ? [setInterval(reparteEstado, 3000), setInterval(() => avisa(), 15000)]
    : [
        setInterval(informa, 6000),
        setInterval(() => pendientes.length && informa(), 1200),
        setInterval(() => {
          if (!red || red.problema) return;
          if (!red.dentro && !oidoDueno && red.conexion === 'bien' && Date.now() - inicio > 8000) pon({ problema: 'nadie' });
          else if (red.dentro && !red.callado && Date.now() - oidoDueno > 10000) pon({ callado: true });
        }, 1000),
      ];
  avisa();
}
function suelta() {
  vuelta++;
  relojes.forEach(clearInterval);
  canal?.cierra();
  canal = cif = red = null;
  relojes = [];
  pendientes = [];
  recibidas = {};
  problemas = {};
  dentro = false;
  ultimaRev = -1;
  oidoDueno = 0;
  estado = inicial();
  guarda(null);
}
const nuevoId = () => `u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** `trae`: el idioma de este móvil y las preguntas que ya ha visto. */
export function crear(nom, trae = {}) {
  suelta();
  const yo = nuevoId();
  rev = Date.now();
  estado = aplica(estado, { t: 'CREAR', nom, ...trae }, yo);
  conecta(true, nuevoCodigo(), yo, nom);
}
export function unirse(codigo, nom, trae = {}, yo = nuevoId()) {
  suelta();
  seq = Date.now(); // siempre mayor que lo ya confirmado, aunque se recargue la página
  conecta(false, codigo, yo, nom);
  manda({ t: 'ENTRAR', nom, ...trae });
}
export function manda(a) {
  if (!red) return;
  if (red.lleva) {
    if (hazlo(a, red.yo)) {
      guardaTodo();
      reparteEstado();
      avisa();
    }
    return;
  }
  pendientes = [...pendientes, { n: ++seq, a }];
  informa();
}
export function salir() {
  if (red && canal && cif) {
    const [c, k] = [canal, cif];
    const adios = red.lleva ? { adios: true } : { id: red.yo, nom: red.nom, todo: [...pendientes, { n: ++seq, a: { t: 'SALIR' } }] };
    k.cierra(JSON.stringify(adios)).then((x) => {
      // Nadie confirma una despedida: se repite por si se pierde.
      [0, 200, 500, 900, 1400].forEach((ms) => setTimeout(() => c.manda(x), ms));
      setTimeout(() => c.cierra(), 1700);
    });
    canal = null;
  }
  suelta();
  avisa();
}
/** Al abrir la página: vuelve a la partida en la que estaba este móvil. */
export function vuelve(codigoDelEnlace, trae) {
  const g = lee();
  if (!g?.codigo || !hayRed() || (codigoDelEnlace && codigoDelEnlace !== g.codigo)) return false;
  if (!g.lleva) {
    unirse(g.codigo, g.nom, trae, g.yo);
    return true;
  }
  if (g.estado?.version !== VERSION) return false;
  estado = g.estado;
  rev = Date.now();
  recibidas = g.recibidas ?? {};
  conecta(true, g.codigo, g.yo, g.nom);
  return true;
}
