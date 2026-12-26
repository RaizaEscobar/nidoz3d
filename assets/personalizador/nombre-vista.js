// Dibuja el nombre curvado sobre las imágenes soporte-<color>-<figura>.webp.
// Uso: capaNombre(datos, 'Zoe', 'rosa') -> { svg, limpio, alto_mm }. `datos` es nombre-posicion.json.
// Pon el svg encima de la imagen, con position:absolute; inset:0; width:100%; height:100%.
function capaNombre(datos, nombre, color) {
  const g = datos.letras.glifos, L = datos.letras, P = datos.proyeccion;
  const limpio = [...nombre.normalize('NFC').toLocaleUpperCase('es').trim()].filter(c => c === ' ' || g[c]).slice(0, L.letras_maximo).join('');
  if (!limpio) return { svg: '', limpio: '', alto_mm: 0 };
  const letras = [...limpio];
  const up = letras.some(c => 'ÁÀÄÂÃÉÈËÊÍÌÏÎÓÒÖÔÕÚÙÜÛÑ'.includes(c)) ? L.signo_arriba : 0;
  const down = letras.includes('Ç') ? L.signo_abajo : 0;
  let alto = Math.min(39 / (1 + up + down), 184 / (Math.max(letras.length, 2) * 0.72));
  // Puntos de cada letra, en centésimas del alto de la mayúscula.
  let x = 0, min = Infinity, max = -Infinity; const trazos = [];
  for (const c of letras) {
    if (c === ' ') { x += L.espacio; continue; }
    for (const t of g[c].d.split('M').slice(1)) {
      const pts = t.replace('Z', '').split('L').map(s => s.split(' ').map(Number)).map(([a, b]) => [a + x, b]);
      for (const [a] of pts) { if (a < min) min = a; if (a > max) max = a; }
      trazos.push(pts);
    }
    x += g[c].avance;
  }
  const medio = (min + max) / 2;
  alto = Math.min(alto, L.ancho_maximo_mm / ((max - min) / 100)); // nombres muy anchos
  const base = (66 - alto * (1 + up + down)) / 2 + alto * down;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const punto = (px, py, relieve) => {
    const a = (px - medio) * alto / 100 / P.radio_giro_mm, z = base + py * alto / 100;
    const r = 121 - (z - 11) * 10.5 / 44 + relieve;
    const d = [r * Math.sin(a) / 100 - P.camara[0], -r * Math.cos(a) / 100 - P.camara[1], z / 100 - P.camara[2]];
    const f = P.focal / dot(d, P.adelante);
    return [1000 * (0.5 + f * dot(d, P.derecha)), 1250 * (0.5 - f * dot(d, P.arriba) * 0.8)];
  };
  // Los tramos rectos largos se parten para que sigan la curva.
  const camino = relieve => trazos.map(t => 'M' + t.flatMap(([a, b], i) => {
    const [c, d] = t[(i + 1) % t.length], n = Math.max(1, Math.ceil(Math.abs(c - a) / 12));
    return Array.from({ length: n }, (_, k) => punto(a + (c - a) * k / n, b + (d - b) * k / n, relieve).map(v => v.toFixed(1)).join(' '));
  }).join('L') + 'Z').join('');
  const [izq, centro, der, canto] = datos.colores_letras[color];
  const id = 'luz-' + color;
  let s = `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="230" y1="0" x2="770" y2="0"><stop offset="0" stop-color="${izq}"/><stop offset=".5" stop-color="${centro}"/><stop offset="1" stop-color="${der}"/></linearGradient></defs>`;
  for (const r of [0, 1, 2]) s += `<path d="${camino(r)}" fill="${canto}"/>`;
  s += `<path d="${camino(3)}" fill="url(#${id})"/>`;
  return { limpio, alto_mm: alto, svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${limpio}" fill-rule="evenodd">${s}</svg>` };
}
if (typeof module !== 'undefined') module.exports = { capaNombre };
