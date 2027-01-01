import { QUESOS } from './quesos.js';

/** Los quesos van una sola vez en la página y luego se reutilizan. */
export const HOJA = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${QUESOS.map((q, i) => `<symbol id="queso${i}" viewBox="-150 -116 300 232">${q}</symbol>`).join('')}</svg>`;
export const queso = (i, clase = '') => `<svg class="queso ${clase}" viewBox="0 0 300 232" aria-hidden="true"><use href="#queso${i}"/></svg>`;
const en = (i, x, y, w) => `<use href="#queso${i}" x="${x}" y="${y}" width="${w}" height="${(w * 232) / 300}"/>`;

const B = '#fbf8ef', G = '#e3ddcd', R = '#e8a59a', N = '#17211d';
export const antifaz = (x, y, s, mira = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M62 -8C86 -20 100 -14 118 -28C116 -12 106 -2 92 0C104 6 108 14 110 26C92 24 76 14 62 8Z" fill="#0c1310"/><path d="M-72 -12C-46 -28 -20 -20 0 -15C20 -20 46 -28 72 -12C74 14 50 26 28 20C14 16 8 7 0 7C-8 7 -14 16 -28 20C-50 26 -74 14 -72 -12Z" fill="${N}"/><g fill="#fff"><path d="M-48 -4H-14C-16 12 -46 12 -48 -4Z"/><path d="M14 -4H48C46 12 16 12 14 -4Z"/></g><circle cx="${-31 + mira}" cy="1" r="5" fill="${N}"/><circle cx="${31 + mira}" cy="1" r="5" fill="${N}"/></g>`;

/** El ratón, de perfil y mirando a la izquierda. Hocico en (0,-18), suelo en y=0. */
function raton({ cola, ojo = 'pillo', cuerpo = 'M0 -20C26 -46 58 -66 98 -74C150 -112 264 -98 272 -20C273 -6 266 0 252 0H44C20 0 -2 -6 0 -20Z', patas = '' } = {}) {
  const ojos = {
    pillo: `<path d="M50 -50H74C73 -37 52 -37 50 -50Z" fill="#fff"/><circle cx="58" cy="-46" r="3.600" fill="${N}"/>`,
    susto: `<circle cx="62" cy="-47" r="11" fill="#fff"/><circle cx="59" cy="-47" r="3.400" fill="${N}"/>`,
    feliz: `<path d="M50 -44Q61 -56 73 -45" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/>`,
  }[ojo];
  return `<path class="cola" d="${cola}" fill="none" stroke="${R}" stroke-width="9" stroke-linecap="round"/>
<ellipse cx="128" cy="-96" rx="26" ry="30" fill="${G}"/>${patas}
<clipPath id="cr${ojo}"><path d="${cuerpo}"/></clipPath><path d="${cuerpo}" fill="${B}"/>
<g clip-path="url(#cr${ojo})"><path d="M300 -60C250 -30 150 -20 30 -14V10H300Z" fill="${G}"/><path d="M40 -80L84 -88Q98 -58 92 -34Q64 -24 40 -36Q32 -50 40 -80Z" fill="${N}"/></g>
<path d="M88 -62C104 -70 112 -62 126 -68C122 -56 114 -50 104 -50C112 -44 114 -38 114 -30C102 -32 94 -38 88 -46Z" fill="#0c1310"/>
${ojos}<circle cx="98" cy="-92" r="31" fill="${B}"/><circle cx="98" cy="-91" r="20" fill="${R}"/>
<circle cx="3" cy="-21" r="7.500" fill="#c4312a"/><path d="M22 -20L-12 -8M24 -24L-16 -26" stroke="${G}" stroke-width="2.500" stroke-linecap="round"/>`;
}
const pata = (x, w = 26) => `<rect x="${x}" y="-7" width="${w}" height="10" rx="5" fill="${R}"/>`;
const andando = (ojo) => raton({ ojo, cola: 'M262 -16C330 -10 352 -46 334 -78C318 -106 288 -84 304 -62', patas: pata(70) + pata(214, 34) });

const tabla = `<rect x="-8" y="0" width="372" height="16" rx="4" fill="#d9a35f"/><rect x="-8" y="10" width="372" height="6" rx="3" fill="#b98143"/>`;
/** El golpe: cazado por la barriga, a un dedo del queso. */
export const cazado = (q) => `<svg class="arte clac" viewBox="0 0 390 300" aria-hidden="true"><g transform="translate(18 262)">${tabla}${en(q, -6, -77, 100)}
<g transform="translate(108 0) scale(.86)">${raton({ ojo: 'susto', cola: 'M250 -14C306 -30 280 -96 252 -128C222 -162 262 -206 290 -178', cuerpo: 'M0 -20C26 -46 58 -66 98 -74C124 -92 146 -86 160 -60C166 -48 178 -48 186 -60C204 -98 266 -84 272 -20C273 -6 266 0 252 0H44C20 0 -2 -6 0 -20Z', patas: pata(24) + pata(248, 40) })}</g>
<g class="hierro"><path d="M252 5V-36Q252 -50 266 -52" fill="none" stroke="#3f4f4a" stroke-width="11" stroke-linecap="round"/><path d="M238 3h30M238 -6h30" stroke="#7d8d88" stroke-width="5.500" stroke-linecap="round"/></g></g></svg>`;

/** Portada: el ratón se acerca al queso, que está en la ratonera. */
export const portada = () => `<svg class="arte" viewBox="0 0 390 260" aria-hidden="true">${en(3, -34, 60, 226)}<g transform="translate(196 226) scale(.6)">${andando('pillo')}</g><rect x="0" y="226" width="390" height="3" rx="1.500" fill="#fff" opacity=".22"/></svg>`;
/** El ratón de paseo, para apoyarlo en el borde de un panel. */
export const paseo = () => `<svg class="paseo" viewBox="-8 -140 356 146" aria-hidden="true">${andando('pillo')}</svg>`;
export const saciado = () => `<svg class="arte" viewBox="0 0 390 190" aria-hidden="true"><g transform="translate(36 160)">${andando('feliz')}</g><rect x="0" y="162" width="390" height="3" rx="1.500" fill="#fff" opacity=".22"/></svg>`;
/** De cerca, para la pantalla «Eres el ratón»: sale por la derecha y mira de reojo. */
export const primerPlano = () => `<svg class="arte plano" viewBox="0 0 390 196" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><g transform="translate(46 193) scale(1.5)">${andando('pillo')}</g><rect x="-600" y="193" width="1600" height="3" fill="#fff" opacity=".3"/></svg>`;
/** Tu queso, sobre una peana; con antifaz si le toca mentir. */
export const actor = (q, miente) => `<svg class="arte actor" viewBox="0 0 390 248" aria-hidden="true"><circle cx="195" cy="128" r="118" fill="#fff" opacity=".1"/><circle cx="195" cy="128" r="90" fill="#fff" opacity=".1"/><ellipse cx="195" cy="209" rx="138" ry="17" fill="#000" opacity=".2"/>${en(q, 75, 24, 240)}${miente ? antifaz(196, 134, 0.88, 6) : ""}</svg>`;
export const mentiroso = (q) => `<svg class="arte" viewBox="0 0 390 300" aria-hidden="true">${en(q, 25, 20, 340)}${antifaz(192, 176, 1.25, 6)}</svg>`;
export const cartel = (t) => `<svg class="arte" viewBox="0 0 390 404" role="img" aria-label="${t.busca}. ${t.recompensa}: ${t.quesitos}. ${t.cazado}"><g transform="rotate(-2 195 186)"><rect x="66" y="12" width="258" height="344" rx="3" fill="#fbf8ef"/><g font-family="Gabarito,sans-serif" text-anchor="middle" fill="${N}"><text x="195" y="68" font-size="46" font-weight="800">${t.busca}</text><rect x="88" y="86" width="214" height="148" fill="#123f36"/><g transform="translate(108 210) scale(.56)">${andando('pillo')}</g><text x="195" y="274" font-size="19" font-weight="500">${t.recompensa}</text><text x="195" y="318" font-size="42" font-weight="800">${t.quesitos}</text></g><g class="sello" transform="rotate(-9 230 222)"><rect x="152" y="187" width="172" height="52" rx="5" fill="#fbf8ef" stroke="#c4312a" stroke-width="5"/><text x="238" y="225" font-family="Gabarito,sans-serif" font-size="35" font-weight="800" text-anchor="middle" fill="#c4312a">${t.cazado}</text></g></g>${en(t.queso, 246, 306, 126)}</svg>`;

/** Tres quesos: solo uno, sin antifaz, sabe la verdad. */
export const trio = (qs, sabe) => `<svg class="arte" viewBox="0 0 390 250" aria-hidden="true"><path d="M150 14H240A18 18 0 0 1 258 32V62A18 18 0 0 1 240 80H209L195 98L181 80H150A18 18 0 0 1 132 62V32A18 18 0 0 1 150 14Z" fill="#fbf8ef"/><path d="M176 47L190 61L216 33" fill="none" stroke="#2c7a5f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${[0, 2, 1].map((k) => {
  const [x, y, w] = [[8, 128, 142], [112, 104, 166], [240, 128, 142]][k];
  return `<ellipse cx="${x + w / 2}" cy="${y + w * 0.75}" rx="${w * 0.5}" ry="9" fill="#000" opacity=".18"/>${en(qs[k], x, y, w)}${k === sabe ? '' : antifaz(x + w / 2, y + w * 0.44, w / 270, 6)}`;
}).join('')}</svg>`;
export const podio = (qs) => `<svg class="arte" viewBox="0 0 390 250" aria-hidden="true"><path d="M30 178H142V250H30Z" fill="#7da843"/><path d="M248 200H360V250H248Z" fill="#7da843"/><path d="M136 132H254V250H136Z" fill="#8fbb50"/><g font-family="Gabarito,sans-serif" font-weight="800" font-size="40" text-anchor="middle" fill="#17392c"><text x="195" y="192">1</text><text x="83" y="228">2</text><text x="304" y="240">3</text></g>${en(qs[1], 32, 100, 106)}${en(qs[2], 252, 122, 104)}${en(qs[0], 122, 24, 146)}</svg>`;

const MIGAS = ['#f0dba3', '#ece4cd', '#efc569', '#f4bd37', '#fae6ac', '#fbe5a4', '#e88a35', '#fbf8ef', '#fdf9ee', '#eadfc4'];
const GRITOS = { es: ['¡Trola!', '¡Mentira!', '¡Bola!', '¡Cuento!'], en: ['Liar!', 'Fib!', 'Porky!', 'Nonsense!'] };
/** En la última columna el ratón entra por la izquierda, para que quepa. */
const ESPEJO = ['<g transform="translate(300 0) scale(-1 1)">', '</g>'];
/**
 * Un queso mordido. Con `nuevo` se ve todo: entra el ratón, tres bocados, migas y sello.
 * Sin él se queda como acaba: comido, con el antifaz torcido y el sello puesto.
 */
export const mordido = (q, vez, izq, idioma = 'es') => {
  const [o, c] = izq ? ESPEJO : ['', ''];
  const g = GRITOS[idioma][vez % 4];
  const w = 44 + g.length * 20;
  const boca = [[262, 70, 46], [236, 128, 50], [274, 176, 48]];
  return `<svg class="queso mordida" viewBox="0 0 300 232" aria-hidden="true"><mask id="mo${q}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="272"><rect x="-20" y="-20" width="340" height="272" fill="#fff"/>${o}${boca.map(([x, y, r], i) => `<g class="diente d${i}"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x - r * 0.72}" cy="${y - r * 0.45}" r="${r * 0.36}"/><circle cx="${x - r * 0.8}" cy="${y + r * 0.35}" r="${r * 0.36}"/></g>`).join('')}${c}</mask>
<g class="tiembla"><g mask="url(#mo${q})">${en(q, 0, 0, 300)}</g><g class="cae">${antifaz(izq ? 176 : 112, 118, 0.92, -5)}</g></g>
${o}<g class="migas" fill="${MIGAS[q]}">${[[-70, -84, 12], [-20, -112, 9], [44, -92, 13], [84, -40, 9], [70, 34, 11], [-64, 52, 10], [10, 78, 12]].map(([x, y, r]) => `<path style="--x:${x}px;--y:${y}px" d="M${224 - r} 118L${222} ${118 - r}L${224 + r} ${114}L${226} ${118 + r}Z"/>`).join('')}</g>
<g class="come"><g transform="translate(226 212) scale(.8)">${andando('feliz')}</g></g>${c}
<g class="sello-t"><g transform="rotate(-10 142 178)"><rect x="${142 - w / 2}" y="146" width="${w}" height="64" rx="11" fill="#fbf8ef" stroke="#c4312a" stroke-width="8"/><text x="142" y="193" font-family="Gabarito,sans-serif" font-size="43" font-weight="800" text-anchor="middle" fill="#c4312a">${g}</text></g></g>
<g class="mas"><g transform="translate(${izq ? 62 : 238} 58)"><circle r="47" fill="#d8951f"/><circle cy="-5" r="47" fill="#ffd052"/><circle cy="-5" r="37" fill="#ffe08a"/><text y="13" font-family="Gabarito,sans-serif" font-size="50" font-weight="800" letter-spacing="-2" text-anchor="middle" fill="#6b3f08">+1</text></g></g></svg>`;
};
/** El ratón se acerca a este queso, y todavía no se sabe qué pasará. */
export const acecho = (q, izq) => `<svg class="queso acecho" viewBox="0 0 300 232" aria-hidden="true"><g class="tiembla">${en(q, 0, 0, 300)}</g>${izq ? ESPEJO[0] : ''}<g class="come"><g transform="translate(256 212) scale(.8)">${andando('pillo')}</g></g>${izq ? ESPEJO[1] : ''}</svg>`;

export const corona = `<svg class="corona" viewBox="0 0 120 84" aria-hidden="true"><path d="M8 20L34 44L60 6L86 44L112 20L102 74H18Z" fill="#ffd052"/><path d="M60 6L86 44L112 20L102 74H60Z" fill="#eeb02c"/><path d="M18 66H102V80H18Z" fill="#d8951f"/><g fill="#fff3c4"><circle cx="8" cy="18" r="7"/><circle cx="60" cy="7" r="7"/><circle cx="112" cy="18" r="7"/></g><g fill="#c4312a"><circle cx="38" cy="73" r="4"/><circle cx="60" cy="73" r="4"/><circle cx="82" cy="73" r="4"/></g></svg>`;
/** Confeti repartido siempre igual, para que repintar la pantalla no lo cambie. */
export const confeti = (() => {
  let n = 7;
  const az = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const c = ['#ffd052', '#f4bd37', '#fff3c4', '#e8433a'];
  return `<div class="confeti" aria-hidden="true">${Array.from({ length: 44 }, () => `<i style="left:${(az() * 100).toFixed(1)}%;width:${(6 + az() * 6).toFixed(0)}px;height:${(9 + az() * 9).toFixed(0)}px;background:${c[Math.floor(az() * 4)]};--g:${(az() * 900 - 450).toFixed(0)}deg;--x:${(az() * 90 - 45).toFixed(0)}px;--d:${(az() * 1.8).toFixed(2)}s;animation-duration:${(2.6 + az() * 1.9).toFixed(2)}s"></i>`).join('')}</div>`;
})();

/** La quesera que esconde tu papel. */
export const campana = `<svg class="quesera" viewBox="0 0 300 214" aria-hidden="true"><ellipse cx="150" cy="190" rx="140" ry="17" fill="#000" opacity=".2"/><path d="M14 174H286L272 192Q268 197 260 197H40Q32 197 28 192Z" fill="#b98143"/><rect x="8" y="164" width="284" height="15" rx="7" fill="#d9a35f"/><g class="tapa"><circle cx="150" cy="22" r="15" fill="#d8951f"/><circle cx="150" cy="19" r="15" fill="#ffd052"/><path d="M40 164C40 74 92 34 150 34C208 34 260 74 260 164Z" fill="#fbf8ef"/><path d="M178 37C232 50 260 94 260 164H206C212 108 204 66 178 37Z" fill="#ddd8c6"/><path d="M62 142C62 104 78 78 100 64" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><rect x="32" y="155" width="236" height="13" rx="6" fill="#e8e2d0"/><text x="150" y="138" font-family="Gabarito,sans-serif" font-size="92" font-weight="800" text-anchor="middle" fill="#17392c">?</text></g></svg>`;
