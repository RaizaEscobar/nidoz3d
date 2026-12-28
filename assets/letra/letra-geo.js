// Geometría de la letra decorada (Nido'z 3D): letra grande + nombre encajado + nubes y estrellas + base.
// build(M, fuenteLetra, fuenteNombre, {letra, nombre}) -> piezas 3D (Manifold) en mm.
// Ejes: x a la derecha, y hacia arriba, z hacia delante (la cara de la letra mira a +z).
(function (root) {
  var GROSOR = 30, REBAJE = 3, NOMBRE_GROSOR = 8, RELIEVE = 2, ALTO_MAX = 250;

  function contornos(cmds, n) {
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
  function texto(M, font, s) { var CS = M.CrossSection, p = font.getPath(s, 0, 0, 100); var P = contornos(p.commands, 10); return CS.nonZero ? CS.nonZero(P) : new CS(P, 'NonZero'); }

  // azar con semilla (cada letra siempre sale igual)
  function azar(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

  function nube2d(M, r) {
    var CS = M.CrossSection, P = [[-1, -.25, .62], [-.35, .15, .8], [.4, .05, .72], [1, -.3, .55], [0, -.35, .7]];
    var u = CS.union(P.map(function (p) { return CS.circle(p[2] * r, 40).translate([p[0] * r, p[1] * r]); }));
    var cut = CS.square([6 * r, 6 * r]).translate([-3 * r, -0.62 * r - 6 * r + 0.0]);
    return u.subtract(cut).offset(r * 0.06, 'Round', 2, 24).offset(-r * 0.06, 'Round', 2, 24);
  }
  function estrella2d(M, r) {
    var pts = []; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, q = i % 2 ? r * 0.48 : r; pts.push([-q * Math.sin(a), q * Math.cos(a)]); }
    var CS = M.CrossSection, st = new CS([pts], 'NonZero');
    return st.offset(-r * 0.12, 'Round', 2, 16).offset(r * 0.12, 'Round', 2, 16);
  }

  function luna2d(M, r) {
    var CS = M.CrossSection; return CS.circle(r, 64).subtract(CS.circle(r * 0.82, 64).translate([r * 0.5, r * 0.22])).offset(-r * 0.05, 'Round', 2, 16).offset(r * 0.05, 'Round', 2, 16).rotate(-20);
  }
  function d2(p, q) { var dx = p[0] - q[0], dy = p[1] - q[1]; return dx * dx + dy * dy; }
  function cercanos(A, B) { var best = [1e18, null, null]; A.forEach(function (a) { a.forEach(function (p) { B.forEach(function (b) { b.forEach(function (q) { var d = d2(p, q); if (d < best[0]) best = [d, p, q]; }); }); }); }); return best; }

  function build(M, fLetra, fNombre, o) {
    var CS = M.CrossSection, MF = M.Manifold;
    var ch = (o.letra || 'M').toUpperCase().slice(0, 1), nombre = o.nombre || 'Nombre';
    var anchoMax = nombre.length > 6 ? 180 : 200;
    // --- letra
    var L = texto(M, fLetra, ch), b = L.bounds();
    var k = Math.min(ALTO_MAX / (b.max[1] - b.min[1]), anchoMax / (b.max[0] - b.min[0]));
    L = L.translate([-(b.min[0] + b.max[0]) / 2, -b.min[1]]).scale(k);
    // base plana: se recortan los remates redondeados de abajo para que la letra apoye bien
    var corte = L.bounds().max[1] * 0.04;
    L = L.intersect(CS.square([4000, 4000]).translate([-2000, corte])).translate([0, -corte]);
    var lb = L.bounds(), LW = lb.max[0] - lb.min[0], LH = lb.max[1];
    // --- nombre: más largo que la letra, centrado a media altura
    var N = texto(M, fNombre, nombre), nb = N.bounds();
    var largo = Math.min(245, LW + 44), alto = LH * (nombre.length <= 4 ? 0.52 : nombre.length <= 6 ? 0.4 : 0.32);
    var kn = Math.min(largo / (nb.max[0] - nb.min[0]), alto / (nb.max[1] - nb.min[1]));
    N = N.scale(kn); nb = N.bounds();
    N = N.translate([-(nb.min[0] + nb.max[0]) / 2, LH * 0.47 - (nb.min[1] + nb.max[1]) / 2]).offset(0.4, 'Round', 2, 24);
    // marcas sueltas (puntos, acentos) unidas a su letra
    var comps = N.decompose(), amax = 0; comps.forEach(function (c) { amax = Math.max(amax, c.area()); });
    var grandes = comps.filter(function (c) { return c.area() >= amax * 0.12; }), marcas = comps.filter(function (c) { return c.area() < amax * 0.12; });
    var G = []; grandes.forEach(function (c) { G = G.concat(c.toPolygons()); });
    var puentes = marcas.map(function (m) { var r = cercanos(m.toPolygons(), G); return CS.hull([CS.circle(1, 16).translate(r[1]), CS.circle(1, 16).translate(r[2])]); });
    N = CS.union([N].concat(puentes));
    // --- nubes y estrellas en la cara, fuera de la zona del nombre
    var zonaNombre = N.offset(9, 'Round', 2, 24);
    var libre = L.offset(-7, 'Round', 2, 24).subtract(zonaNombre), fb = libre.bounds();
    var rnd = azar(ch.charCodeAt(0) * 2654435761), deco = [], centros = [], area = libre.area();
    // 8-10 adornos en letras grandes (menos en las estrechas): 1 luna, 3-4 nubes, el resto estrellas;
    // separados entre sí y repartidos mitad arriba / mitad abajo del nombre
    var objetivo = Math.max(5, Math.min(10, Math.round(area / 1300)));
    var nNubes = objetivo >= 8 ? 4 : 3, tipos = ['luna'];
    for (var t = 0; t < nNubes; t++) tipos.push('nube');
    while (tipos.length < objetivo) tipos.push('estrella');
    var rN = LH * 0.05, rE = LH * 0.03, rL = LH * 0.05, minD = LH * 0.1, HUECO = 4, yMid = LH * 0.47;
    var ocupado = null;
    function prueba(forma) {
      var zona = ocupado ? libre.subtract(ocupado) : libre;
      return forma.subtract(zona).area() < 0.01;
    }
    var arriba = 0, abajo = 0;
    tipos.forEach(function (tipo, n) {
      var quiere = tipo === 'luna' ? 'arriba' : (arriba <= abajo ? 'arriba' : 'abajo');
      for (var intento = 0; intento < 2; intento++) {
        var y0 = fb.min[1], y1 = fb.max[1];
        if (intento === 0) { if (quiere === 'arriba') y0 = Math.max(y0, yMid); else y1 = Math.min(y1, yMid); }
        var mejor = null, mejorD = -1, mx = 0, my = 0;
        for (var c = 0; c < 200; c++) {
          var x = fb.min[0] + rnd() * (fb.max[0] - fb.min[0]), y = y0 + rnd() * (y1 - y0);
          var dmin = centros.reduce(function (m, q) { return Math.min(m, Math.sqrt(d2(q, [x, y]))); }, 1e9);
          if (dmin < minD || dmin <= mejorD) continue;
          var f = tipo === 'luna' ? luna2d(M, rL).translate([x, y]) : tipo === 'nube' ? nube2d(M, rN * (0.85 + rnd() * 0.3)).rotate((rnd() - 0.5) * 10).translate([x, y]) : estrella2d(M, rE * (0.8 + rnd() * 0.4)).rotate(rnd() * 72).translate([x, y]);
          if (!prueba(f)) continue;
          mejor = f; mejorD = dmin; mx = x; my = y;
        }
        if (mejor) {
          deco.push(mejor); centros.push([mx, my]);
          var o2 = mejor.offset(HUECO, 'Round', 2, 16); ocupado = ocupado ? ocupado.add(o2) : o2;
          if (my >= yMid) arriba++; else abajo++;
          break;
        }
      }
    });
    var D = CS.union(deco);
    // --- 3D
    var letra3 = L.extrude(GROSOR);
    var rebaje = N.intersect(L).offset(0.2, 'Round', 2, 24).extrude(REBAJE).translate([0, 0, GROSOR - REBAJE]);
    letra3 = letra3.subtract(rebaje);
    var nubes3 = D.extrude(RELIEVE).translate([0, 0, GROSOR]);
    var nombre3 = N.extrude(NOMBRE_GROSOR).translate([0, 0, GROSOR - REBAJE]);
    // pies: un taco bajo cada pata, en el color de la letra y en la misma pieza (como un zócalo)
    var ALTO_PIE = 12, FONDO = 50, FONDO_OSO = 92, MIN_PIE = 70;
    var pie = L.intersect(CS.square([LW + 40, 4]).translate([lb.min[0] - 20, 0]));
    var pies = pie.decompose().map(function (c) { var q = c.bounds(); return [q.min[0], q.max[0]]; }).sort(function (p, q) { return p[0] - q[0]; });
    var tacos = [], osX = 0, osZ = 0;
    pies.forEach(function (p, i) {
      var x0 = p[0] - 6, x1 = p[1] + 6;
      if (x1 - x0 < MIN_PIE) { var c = (x0 + x1) / 2; x0 = c - MIN_PIE / 2; x1 = c + MIN_PIE / 2; }
      var fondo = i === 0 ? FONDO_OSO : FONDO;
      if (i === 0) { x0 = Math.min(x0, p[0] - 4); osX = x0 + 28; osZ = fondo - 26; if (x1 - x0 < 58) x1 = x0 + 58; }
      var r = 5, sq = CS.square([x1 - x0 - 2 * r, fondo - 2 * r]).translate([x0 + r, r]).offset(r, 'Round', 2, 24);
      tacos.push(sq.extrude(ALTO_PIE).rotate([90, 0, 0]));
    });
    var T = MF.union(tacos), tb = T.boundingBox();
    T = T.translate([0, -tb.max[1], -tb.min[2]]); // y de -12 a 0, z de 0 hacia delante
    var hueco = MF.cylinder(7, 4.2, 4.2, 32).rotate([90, 0, 0]).translate([osX, 0, osZ]);
    letra3 = letra3.add(T).subtract(hueco);
    return {
      letra: letra3, decoracion: nubes3, nombre: nombre3,
      osito: { x: osX, z: osZ, pivote: 8, escala: 0.8 },
      info: { letra: ch, ancho: LW, alto: LH, largoNombre: N.bounds().max[0] - N.bounds().min[0], deco: deco.length, puentes: puentes.length }
    };
  }
  var api = { build: build };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LetraGeo = api;
})(this);
