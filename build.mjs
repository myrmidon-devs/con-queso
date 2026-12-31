// Genera dist/index.html: una sola página con todo dentro (JS, CSS y preguntas).
import { build } from 'esbuild';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

async function bundle() {
  const out = await build({ entryPoints: ['src/app.js'], bundle: true, write: false, format: 'iife', target: ['es2020', 'safari15'], charset: 'utf8', minify: true });
  const js = out.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
  const css = await readFile('src/estilo.css', 'utf8');
  const html = (await readFile('index.html', 'utf8')).replace('/*__CSS__*/', () => css).replace('/*__JS__*/', () => js);
  await mkdir('dist', { recursive: true });
  await writeFile('dist/index.html', html);
  return html;
}
const html = await bundle();
console.log(`dist/index.html · ${Math.round(html.length / 1024)} KB`);
if (process.argv.includes('--serve')) {
  createServer(async (_req, res) => {
    try {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(await bundle());
    } catch (e) {
      res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }).end(String(e));
    }
  }).listen(5173, () => console.log('http://localhost:5173'));
}
