import test from 'node:test';
import assert from 'node:assert/strict';
import { Q } from '../src/banco.js';
import { aplica, inicial, reparto, ronda, totales } from '../src/motor.js';

const mesa = (n, ambiente = 0, vueltas = 1) => {
  let s = aplica(inicial(), { t: 'CREAR', nom: 'J0' }, 'j0');
  for (let i = 1; i < n; i++) s = aplica(s, { t: 'ENTRAR', nom: `J${i}` }, `j${i}`);
  return aplica(s, { t: 'AJUSTE', ambiente, vueltas }, 'j0');
};

test('el banco está bien formado y sin repetidas', () => {
  assert.ok(Q.length > 900);
  for (const q of Q) {
    assert.equal(q[5].length, 2);
    assert.ok(q[2].startsWith('¿') && q[3] && q[5][0] && q[5][1], q[2]);
    assert.ok(!/undefined|\{\}/.test(q.join()), q[2]);
  }
  assert.equal(new Set(Q.map((q) => q[2])).size, Q.length);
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
  s = mesa(8);
  assert.equal(new Set(s.jug.map((j) => j.queso)).size, 8);
  assert.equal(aplica(s, { t: 'ENTRAR', nom: 'Nueve' }, 'j9'), s);
  assert.equal(aplica(s, { t: 'EMPEZAR', semilla: 1 }, 'j3'), s);
  const sin = aplica(aplica(aplica(aplica(inicial(), { t: 'CREAR', nom: 'A' }, 'a'), { t: 'ENTRAR', nom: 'B' }, 'b'), { t: 'ENTRAR', nom: 'C' }, 'c'), { t: 'ENTRAR', nom: 'D' }, 'd');
  assert.equal(aplica(sin, { t: 'EMPEZAR', semilla: 1 }, 'a'), sin); // hay que elegir las preguntas
  assert.equal(aplica(aplica(sin, { t: 'AJUSTE', ambiente: 2 }, 'a'), { t: 'EMPEZAR', semilla: 1 }, 'a').plan.length, 12);
  assert.equal(aplica(mesa(3), { t: 'EMPEZAR', semilla: 1 }, 'j0').fase, 'sala');
  const j = aplica(s, { t: 'EMPEZAR', semilla: 1 }, 'j0');
  assert.equal(aplica(j, { t: 'SALTAR', r: 0 }, 'j0').r, 1);
});

test('no repite preguntas ya vistas mientras queden', () => {
  const vistas = Q.map((_, i) => i).filter((i) => i % 2);
  const s = aplica(mesa(8, 3, 3), { t: 'EMPEZAR', semilla: 5, vistas }, 'j0');
  assert.ok(s.plan.every((p) => !vistas.includes(p.q)));
});
