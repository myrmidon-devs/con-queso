import { Q } from './banco.js';

/** Reglas del juego. Funciones puras: entra un estado y una acción, sale otro estado. */
export const MIN = 4;
export const MAX = 8;
export const VERSION = 2;
export const AMBIENTES = ['Familiar', 'Gamberra', 'Picante', 'De todo un poco'];
export const QUESOS = ['Manchego', 'Cabrales', 'Tetilla', 'Emmental', 'Edam', 'Brie', 'Mimolette', 'Burrata'];
/** Vueltas para que salgan entre 7 y 12 rondas. Vale mientras quien crea la partida no elija otra cosa. */
export const recomienda = (n) => (n <= 4 ? 3 : n <= 6 ? 2 : 1);
export const vueltasDe = (s) => s.vueltas ?? recomienda(s.jug.length);
export const limpiaNombre = (s) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, 12);

export const inicial = () => ({ version: VERSION, fase: 'sala', dueno: null, ambiente: null, vueltas: null, jug: [], plan: [], r: 0, comidos: [], res: [] });

const azar = (a) => () => {
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const baraja = (lista, r) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Reparto de la partida: qué pregunta toca, quién es el ratón y quién sabe la verdad. */
export function reparte({ semilla, ambiente, n, vueltas, vistas = [] }) {
  const r = azar(semilla);
  const ya = new Set(vistas);
  // Primero las que este grupo no ha visto; las ya vistas quedan al final por si hicieran falta.
  const mazo = (k) => {
    const ids = baraja(Q.map((_, i) => i).filter((i) => !k || Q[i][0] === k), r);
    return [...ids.filter((i) => ya.has(i)), ...ids.filter((i) => !ya.has(i))];
  };
  const [A, B] = [[mazo('f'), []], [mazo('g'), mazo('f')], [mazo('p'), mazo('g')], [mazo(), []]][ambiente];
  const ultimas = [];
  const saca = (m) => {
    for (let j = m.length - 1; j >= Math.max(0, m.length - 40); j--) if (!ultimas.includes(Q[m[j]][1])) return m.splice(j, 1)[0];
    return m.pop();
  };
  const sale = Math.floor(r() * n);
  return Array.from({ length: n * vueltas }, (_, i) => {
    const q = saca((i % 3 === 2 && B.length) || !A.length ? B : A);
    ultimas.push(Q[q][1]);
    if (ultimas.length > 3) ultimas.shift();
    const raton = (sale + i) % n;
    const [verdad, ...mienten] = baraja([...Array(n).keys()].filter((x) => x !== raton), r);
    return { q, raton, verdad, mienten };
  });
}

export const ronda = (s) => s.plan[s.r];
export const pleno = (s) => s.jug.length - 2;

/** Quesitos que da cada ronda. res: -1 = ratonera, null = saltada, n = mentiras comidas. */
export function reparto(s, i = s.r) {
  const d = Array(s.jug.length).fill(0);
  const k = s.res[i];
  const p = s.plan[i];
  if (k === undefined || k === null) return d;
  if (k < 0) {
    d[p.verdad] = 2;
    p.mienten.forEach((m) => (d[m] = 1));
  } else d[p.raton] = k + (k === pleno(s) ? 1 : 0);
  return d;
}
export const totales = (s) => s.res.reduce((t, _, i) => reparto(s, i).map((x, j) => x + t[j]), Array(s.jug.length).fill(0));

const cierra = (s, k) => ({ ...s, fase: 'fin', res: [...s.res.slice(0, s.r), k] });
const avanza = (s) => (s.r === s.plan.length - 1 ? { ...s, fase: 'podio' } : { ...s, fase: 'ronda', r: s.r + 1, comidos: [] });

/** `de` es quien pide la acción; el móvil que lleva la partida comprueba si puede. */
export function aplica(s, a, de) {
  const yo = s.jug.findIndex((j) => j.id === de);
  const dueno = de === s.dueno;
  switch (a.t) {
    case 'CREAR':
      return { ...inicial(), dueno: de, jug: [{ id: de, nom: limpiaNombre(a.nom) || 'Sin nombre', queso: 3 }] };
    case 'ENTRAR': {
      if (yo >= 0 || s.fase !== 'sala' || s.jug.length >= MAX) return s;
      const base = limpiaNombre(a.nom) || 'Sin nombre';
      let nom = base;
      for (let i = 2; s.jug.some((j) => j.nom.toLowerCase() === nom.toLowerCase()); i++) nom = `${base.slice(0, 10)} ${i}`;
      const queso = QUESOS.findIndex((_, i) => !s.jug.some((j) => j.queso === i));
      return { ...s, jug: [...s.jug, { id: de, nom, queso }] };
    }
    case 'QUESO':
      if (yo < 0 || s.fase !== 'sala' || !QUESOS[a.i] || s.jug.some((j) => j.queso === a.i)) return s;
      return { ...s, jug: s.jug.map((j, k) => (k === yo ? { ...j, queso: a.i } : j)) };
    case 'SALIR':
      return s.fase === 'sala' && yo >= 0 && !dueno ? { ...s, jug: s.jug.filter((j) => j.id !== de) } : s;
    case 'QUITAR':
      return dueno && s.fase === 'sala' && a.id !== de ? { ...s, jug: s.jug.filter((j) => j.id !== a.id) } : s;
    case 'AJUSTE':
      if (!dueno || s.fase !== 'sala') return s;
      return { ...s, ambiente: AMBIENTES[a.ambiente] ? a.ambiente : s.ambiente, vueltas: [1, 2, 3].includes(a.vueltas) ? a.vueltas : s.vueltas };
    case 'EMPEZAR':
      if (!dueno || s.fase !== 'sala' || s.jug.length < MIN || s.ambiente === null) return s;
      return { ...s, fase: 'ronda', r: 0, comidos: [], res: [], plan: reparte({ semilla: a.semilla, vistas: a.vistas, n: s.jug.length, ambiente: s.ambiente, vueltas: vueltasDe(s) }) };
    case 'CAZAR':
      return s.fase === 'ronda' && ronda(s).raton === yo ? { ...s, fase: 'caza' } : s;
    case 'MORDER': {
      if (s.fase !== 'caza' || a.r !== s.r) return s;
      const p = ronda(s);
      if (p.raton !== yo || a.i === yo || !s.jug[a.i] || s.comidos.includes(a.i)) return s;
      if (a.i === p.verdad) return cierra(s, -1);
      const t = { ...s, comidos: [...s.comidos, a.i] };
      return t.comidos.length === pleno(s) ? cierra(t, pleno(s)) : t;
    }
    case 'PLANTARSE':
      return s.fase === 'caza' && a.r === s.r && ronda(s).raton === yo && s.comidos.length ? cierra(s, s.comidos.length) : s;
    case 'SIGUIENTE': // la pide quien será el ratón, o quien creó la partida
      if (s.fase !== 'fin' || a.r !== s.r) return s;
      return dueno || s.plan[s.r + 1]?.raton === yo ? avanza(s) : s;
    case 'SALTAR':
      return dueno && a.r === s.r && (s.fase === 'ronda' || s.fase === 'caza') ? avanza({ ...s, res: [...s.res.slice(0, s.r), null] }) : s;
    case 'OTRA':
      return dueno && s.fase === 'podio' ? { ...s, fase: 'sala', plan: [], r: 0, comidos: [], res: [] } : s;
    default:
      return s;
  }
}
