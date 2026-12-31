// Servidor MQTT mínimo y página, solo para las pruebas en local: node tests/servidor.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const { WebSocketServer } = createRequire(import.meta.url)(process.env.WS ?? 'ws');
const web = createServer(async (_q, r) => r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(await readFile('dist/index.html')));
const ws = new WebSocketServer({ server: web, handleProtocols: () => 'mqtt' });
const temas = new Map();
ws.on('connection', (c) => {
  c.on('message', (d) => {
    const tipo = d[0] >> 4;
    let i = 1;
    while (d[i++] & 128);
    const texto = (k) => d.subarray(k + 2, k + 2 + d.readUInt16BE(k));
    if (tipo === 1) c.send(Buffer.from([0x20, 2, 0, 0]));
    if (tipo === 12) c.send(Buffer.from([0xd0, 0]));
    if (tipo === 8) {
      const t = texto(i + 2).toString();
      temas.set(t, (temas.get(t) ?? new Set()).add(c));
      c.send(Buffer.from([0x90, 3, d[i], d[i + 1], 0]));
    }
    if (tipo === 3) for (const o of temas.get(texto(i).toString()) ?? []) o.readyState === 1 && Math.random() > (+process.env.PIERDE || 0) && o.send(d);
  });
  c.on('close', () => temas.forEach((s) => s.delete(c)));
});
web.listen(5180, () => console.log('http://localhost:5180'));
