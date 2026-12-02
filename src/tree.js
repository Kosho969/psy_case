// Árbol de mango reutilizable (portada, separadores de parte y mini-árbol de navegación).
// highlight: 'all' | 'raiz' | 'tronco' | 'fruto'. Las partes no resaltadas se atenúan.

const ROOTS = [
  'M200 332 C201 372 196 412 176 468',
  'M192 334 C164 356 122 366 66 396',
  'M208 334 C238 356 286 362 336 394',
  'M196 336 C178 378 132 414 104 466',
  'M204 336 C224 384 268 414 298 468',
  'M150 360 C136 384 120 398 96 410',
  'M252 360 C268 384 284 396 310 410',
  'M186 410 C176 430 160 444 142 452',
];

const CANOPY = [
  [200, 146, 96],
  [128, 186, 64],
  [272, 186, 64],
  [158, 104, 58],
  [244, 98, 60],
  [200, 206, 64],
];

const FRUITS = [
  [150, 196],
  [238, 214],
  [196, 128],
  [290, 160],
  [116, 146],
];

export function treeSVG(highlight = 'all', { label = true, fruits: showFruits = true } = {}) {
  const roots = ROOTS.map((d) => `<path d="${d}" pathLength="1" />`).join('');
  const canopy = CANOPY.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" />`).join('');
  const fruits = FRUITS.map(
    ([x, y], i) =>
      `<g class="t-fruit" transform="translate(${x} ${y})"><ellipse rx="11" ry="14" transform="rotate(-18)" /><path d="M0 -14 q4 -6 9 -6" /><title>Objetivo ${i + 1}</title></g>`,
  ).join('');

  return `
<svg class="tree tree--${highlight}" viewBox="0 0 400 480" role="img" aria-label="${
    label ? 'Árbol de mango: raíz, tronco y fruto' : ''
  }" ${label ? '' : 'aria-hidden="true"'}>
  <g class="t-ground"><path d="M14 332 H386" /></g>
  <g class="t-roots part-raiz">${roots}</g>
  <g class="t-trunk part-tronco">
    <path d="M176 334 C182 292 186 252 184 210 L166 182 L188 194 L198 160 L208 196 L232 176 L216 210 C214 252 218 292 226 334 Z" />
    <path class="t-ring" d="M190 300 q10 -6 20 0" /><path class="t-ring" d="M192 268 q8 -5 16 0" />
  </g>
  <g class="t-canopy">${canopy}</g>
  ${showFruits ? `<g class="t-fruits part-fruto">${fruits}</g>` : ''}
</svg>`;
}
