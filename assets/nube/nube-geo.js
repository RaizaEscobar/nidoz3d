// Geometría de la nube con nombre (Nido'z 3D). Funciona igual en el navegador y en node.
// build(M, font, {nombre, ancho}) -> { marco, nombre, info }   (CrossSection de manifold-3d, en mm, y hacia arriba)
(function (root) {
  // Silueta B (boceto aprobado): círculos en unidades del boceto, y hacia abajo
  var B = [[115, 215, 62], [185, 165, 78], [270, 130, 95], [360, 165, 80], [425, 215, 58], [270, 230, 70], [180, 235, 55], [360, 235, 55]];
  var X0 = 53, X1 = 483, YTOP = 35, YBASE = 250; // la base plana corta los círculos 40 unidades por encima de su punto más bajo (290-40)

  // Las Q necesitan el punto de partida fijo durante la subdivisión
  function curvasQ(cmds, n) {
    var out = [], cur = [], x = 0, y = 0;
    cmds.forEach(function (c) {
      if (c.type === 'M') { if (cur.length > 2) out.push(cur); cur = [[c.x, -c.y]]; x = c.x; y = c.y; }
      else if (c.type === 'L') { cur.push([c.x, -c.y]); x = c.x; y = c.y; }
      else if (c.type === 'Q') { for (var i = 1; i <= n; i++) { var t = i / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t; cur.push([a * x + b * c.x1 + d * c.x, -(a * y + b * c.y1 + d * c.y)]); } x = c.x; y = c.y; }
      else if (c.type === 'C') { for (var j = 1; j <= n; j++) { var u = j / n, v = 1 - u; cur.push([v * v * v * x + 3 * v * v * u * c.x1 + 3 * v * u * u * c.x2 + u * u * u * c.x, -(v * v * v * y + 3 * v * v * u * c.y1 + 3 * v * u * u * c.y2 + u * u * u * c.y)]); } x = c.x; y = c.y; }
      else if (c.type === 'Z') { if (cur.length > 2) out.push(cur); cur = []; }
    });
    if (cur.length > 2) out.push(cur);
    return out;
  }

  function silueta(M, ancho) {
    var CS = M.CrossSection, s = ancho / (X1 - X0), parts = B.map(function (c) { return CS.circle(c[2] * s, 96).translate([(c[0] - X0) * s, -(c[1]) * s]); });
    var u = CS.union(parts), H = (YBASE - YTOP) * s;
    var cut = CS.square([ancho * 2, H * 3]).translate([-ancho / 2, -YBASE * s]);
    u = u.intersect(cut).translate([-ancho / 2, YBASE * s]); // base en y=0, centrada en x
    var r = ancho * 0.03; u = u.offset(r, 'Round', 2, 64).offset(-r, 'Round', 2, 64); // redondea los entrantes
    var r2 = ancho * 0.012; u = u.offset(-r2, 'Round', 2, 64).offset(r2, 'Round', 2, 64);
    return u;
  }

  function dist2(p, q) { var dx = p[0] - q[0], dy = p[1] - q[1]; return dx * dx + dy * dy; }
  function masCercanos(A, Bp) { // puntos más cercanos entre dos listas de contornos (por vértices)
    var best = [1e18, null, null];
    A.forEach(function (ca) { ca.forEach(function (p) { Bp.forEach(function (cb) { cb.forEach(function (q) { var d = dist2(p, q); if (d < best[0]) best = [d, p, q]; }); }); }); });
    return best;
  }
  function capsula(M, p, q, w) {
    var CS = M.CrossSection, c1 = CS.circle(w / 2, 24).translate(p), c2 = CS.circle(w / 2, 24).translate(q);
    return CS.hull([c1, c2]);
  }

  function build(M, font, o) {
    var CS = M.CrossSection, ancho = o.ancho || 150, nombre = (o.nombre || 'Nombre');
    var t = ancho * 0.042;                 // ancho del marco
    var out = silueta(M, ancho), inner = out.offset(-t, 'Round', 2, 64), ring = out.subtract(inner);
    var bbI = inner.bounds(), yIn = bbI.min[1];
    // nombre en tamaño 100 y luego se escala
    var path = font.getPath(nombre, 0, 0, 100), polys = curvasQ(path.commands, 10);
    var txt = CS.nonZero ? CS.nonZero(polys) : new CS(polys, 'NonZero');
    var tb = txt.bounds(), tw = tb.max[0] - tb.min[0];
    var allowed = inner.offset(t * 0.55, 'Round', 2, 64).add(out.intersect(CS.square([ancho * 2, t * 1.6]).translate([-ancho, 0])));
    var engorde = Math.max(0.35, ancho * 0.0022);
    function coloca(k) {
      var n = txt.scale(k), b = n.bounds();
      var base = Math.max(yIn - t * 0.5, t * 0.3 - b.min[1]); // línea base medio marco dentro; si hay colas (g, j, p), que acaben dentro de la base
      n = n.translate([-(b.min[0] + b.max[0]) / 2, base]);
      return n.offset(engorde, 'Round', 2, 32);
    }
    function cabe(n) { return n.subtract(allowed).area() < 0.05; }
    var lo = 0.02, hi = (ancho / tw) * 1.2;
    for (var it = 0; it < 30; it++) { var mid = (lo + hi) / 2; if (cabe(coloca(mid))) lo = mid; else hi = mid; }
    var nm = coloca(lo);
    // si el nombre queda bajo y hay hueco arriba, súbelo un poco para centrar visualmente (sin perder el contacto con la base)
    // unir piezas sueltas (puntos, acentos, letras separadas)
    var ringP = ring.toPolygons(), comps = nm.decompose(), atados = [], sueltos = [];
    comps.forEach(function (c) { if (c.intersect(ring).area() > 0.2) atados.push({ cs: c, marca: false }); else sueltos.push(c); });
    var puentes = [], wb = Math.max(1.6, t * 0.3), guard = 0;
    var amax = 0; comps.forEach(function (c) { amax = Math.max(amax, c.area()); });
    var esMarca = function (c) { return c.area() < amax * 0.12; };   // puntos, acentos, virgulillas
    sueltos.sort(function (a, b) { return b.area() - a.area(); });
    function debajo(P, Q) { // puntos de Q por debajo del arranque de P (los puentes van hacia abajo)
      var y0 = 1e9, y1 = -1e9; P.forEach(function (c) { c.forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
      var lim = y0 + (y1 - y0) * 0.35; return Q.map(function (c) { return c.filter(function (q) { return q[1] < lim; }); }).filter(function (c) { return c.length; });
    }
    while (sueltos.length && guard++ < 60) {
      var bestI = -1, best = [1e18];
      var letras = []; atados.forEach(function (a) { if (!a.marca) letras = letras.concat(a.cs.toPolygons()); });
      sueltos.forEach(function (s, i) {
        var P = s.toPolygons(), L = debajo(P, letras), R = debajo(P, ringP);
        var rl = L.length ? masCercanos(P, L) : [1e18], rr = R.length ? masCercanos(P, R) : masCercanos(P, ringP);
        var r = (esMarca(s) ? rl[0] < 1e17 : rl[0] <= rr[0] * 2.5) ? rl : rr;
        if (r[0] < best[0]) { best = r; bestI = i; }
      });
      var s = sueltos.splice(bestI, 1)[0], pu = null;
      if (best[0] > 1e-6) { pu = capsula(M, best[1], best[2], wb); puentes.push(pu); }
      atados.push({ cs: pu ? s.add(pu) : s, marca: esMarca(s) });
    }
    var nombreCS = CS.union([nm].concat(puentes)).intersect(out);
    var marco = ring.subtract(nombreCS);
    var bo = out.bounds();
    return { marco: marco, nombre: nombreCS, info: { ancho: bo.max[0] - bo.min[0], alto: bo.max[1] - bo.min[1], marco_mm: t, puentes: puentes.length, escala: lo } };
  }
  var api = { build: build, silueta: silueta };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NubeGeo = api;
})(this);
