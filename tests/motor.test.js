import test from 'node:test';
import assert from 'node:assert/strict';
import { GUINO, PREGUNTAS, Q } from '../src/banco.js';
import { aMapa, aplica, deMapa, inicial, reparto, ronda, totales } from '../src/motor.js';

const mesa = (n, ambiente = 0, vueltas = 1) => {
  let s = aplica(inicial(), { t: 'CREAR', nom: 'J0' }, 'j0');
  for (let i = 1; i < n; i++) s = aplica(s, { t: 'ENTRAR', nom: `J${i}` }, `j${i}`);
  return aplica(s, { t: 'AJUSTE', ambiente, vueltas }, 'j0');
};

test('los dos bancos están bien formados y sin repetidas', () => {
  for (const [id, B] of Object.entries(PREGUNTAS)) {
    assert.ok(B.length > 900);
    for (const k of 'fgp') {
      assert.ok(B.filter((q) => q[0] === k).length >= 300, id + k);
      assert.ok(B.filter((q) => q[0] === k && q[1] === GUINO).length >= 12, id + k);
    }
    for (const q of B) {
      assert.equal(q[5].length, 2);
      assert.ok((id === 'es' ? q[2].startsWith('¿') : q[2].endsWith('?')) && q[3] && q[5][0] && q[5][1], q[2]);
      assert.ok(!/undefined|\{\}/.test(q.join()), q[2]);
      assert.equal(new Set([q[3], ...q[5]]).size, 3, q[2]);
    }
    assert.equal(new Set(B.map((q) => q[2])).size, B.length);
  }
});

test('2000 partidas al azar respetan las reglas', () => {
  for (let k = 0; k < 2000; k++) {
    const n = 4 + (k % 5), v = 1 + (k % 3), amb = k % 4;
    let s = aplica(mesa(n, amb, v), { t: 'EMPEZAR', semilla: k * 7919 }, 'j0');
    assert.equal(s.plan.length, n * v);
    assert.equal(new Set(s.plan.map((p) => p.q)).size, n * v);
    for (let i = 0; i < n; i++) assert.equal(s.plan.filter((p) => p.raton === i).length, v);
    if (amb === 0) assert.ok(s.plan.every((p) => Q[p.q][0] === 'f'));
    if (amb === 1) assert.ok(s.plan.every((p) => Q[p.q][0] !== 'p'));
    while (s.fase !== 'podio') {
      const p = ronda(s), id = `j${p.raton}`, r = s.r;
      assert.equal(p.mienten.length, n - 2);
      assert.equal(new Set([p.raton, p.verdad, ...p.mienten]).size, n);
      assert.equal(aplica(s, { t: 'CAZAR' }, `j${p.verdad}`), s); // solo el ratón
      s = aplica(s, { t: 'CAZAR' }, id);
      assert.equal(aplica(s, { t: 'PLANTARSE', r }, id), s); // sin morder no se planta
      while (s.fase === 'caza') {
        const quedan = s.jug.map((_, i) => i).filter((i) => i !== p.raton && !s.comidos.includes(i));
        const i = quedan[(k * 31 + s.comidos.length * 17 + s.r) % quedan.length];
        s = s.comidos.length && (k + s.r) % 3 === 0 ? aplica(s, { t: 'PLANTARSE', r }, id) : aplica(s, { t: 'MORDER', r, i }, id);
      }
      const d = reparto(s), res = s.res[s.r];
      assert.equal(d.reduce((a, b) => a + b), res < 0 ? 2 + n - 2 : res + (res === n - 2 ? 1 : 0));
      if (res < 0) assert.equal(d[p.raton], 0);
      const t = aplica(s, { t: 'SIGUIENTE', r }, 'j0');
      assert.equal(aplica(t, { t: 'SIGUIENTE', r }, 'j0'), t); // un toque doble no salta dos rondas
      s = t;
    }
    assert.equal(totales(s).length, n);
  }
});

test('la sala: nombres repetidos, quesos ocupados, aforo y permisos', () => {
  let s = aplica(mesa(3), { t: 'ENTRAR', nom: 'j1' }, 'x');
  assert.equal(s.jug[3].nom, 'j1 2');
  assert.equal(aplica(s, { t: 'QUESO', i: s.jug[0].queso }, 'x'), s);
  s = mesa(10);
  assert.equal(new Set(s.jug.map((j) => j.queso)).size, 10);
  assert.equal(aplica(s, { t: 'ENTRAR', nom: 'Nueve' }, 'j9'), s);
  assert.equal(aplica(s, { t: 'EMPEZAR', semilla: 1 }, 'j3'), s);
  const sin = aplica(aplica(aplica(aplica(inicial(), { t: 'CREAR', nom: 'A' }, 'a'), { t: 'ENTRAR', nom: 'B' }, 'b'), { t: 'ENTRAR', nom: 'C' }, 'c'), { t: 'ENTRAR', nom: 'D' }, 'd');
  assert.equal(aplica(sin, { t: 'EMPEZAR', semilla: 1 }, 'a'), sin); // hay que elegir las preguntas
  assert.equal(aplica(aplica(sin, { t: 'AJUSTE', ambiente: 2 }, 'a'), { t: 'EMPEZAR', semilla: 1 }, 'a').plan.length, 12);
  assert.equal(aplica(mesa(3), { t: 'EMPEZAR', semilla: 1 }, 'j0').fase, 'sala');
  const j = aplica(s, { t: 'EMPEZAR', semilla: 1 }, 'j0');
  assert.equal(aplica(j, { t: 'SALTAR', r: 0 }, 'j0').r, 1);
});

test('no sale nada que haya visto alguien de la mesa, y lo de otras mesas no cuenta', () => {
  assert.deepEqual(deMapa(aMapa([0, 7, 8, 1023])), [0, 7, 8, 1023]);
  assert.deepEqual(deMapa('%%%'), []);
  for (const idioma of ['es', 'en']) {
    const trozo = (r) => ({ [idioma]: aMapa(PREGUNTAS[idioma].map((_, i) => i).filter((i) => i % 4 === r)) });
    let s = aplica(inicial(), { t: 'CREAR', nom: 'A', idioma, vistas: trozo(0) }, 'a');
    for (const [i, id] of ['b', 'c', 'd', 'e'].entries()) s = aplica(s, { t: 'ENTRAR', nom: id, vistas: i < 2 ? trozo(i + 1) : undefined }, id);
    s = aplica(aplica(s, { t: 'AJUSTE', ambiente: 3, vueltas: 3 }, 'a'), { t: 'EMPEZAR', semilla: 5 }, 'a');
    assert.equal(s.plan.length, 15);
    assert.ok(s.plan.every((p) => p.q % 4 === 3));
    assert.equal(s.plan.filter((p) => PREGUNTAS[idioma][p.q][1] === GUINO).length, 3);
    const ya = s.plan.map((p) => p.q);
    s = aplica(aplica({ ...s, fase: 'podio' }, { t: 'OTRA' }, 'a'), { t: 'EMPEZAR', semilla: 5 }, 'a');
    assert.ok(s.plan.every((p) => !ya.includes(p.q)));
  }
});
