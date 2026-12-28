// Vista 3D de la letra decorada: la misma geometría que se imprime (letra, nubes, nombre) y el osito, sobre una balda.
import * as THREE from '../nube/three/three.module.min.js';
import { OrbitControls } from '../nube/three/OrbitControls.js';
import { toCreasedNormals } from '../nube/three/BufferGeometryUtils.js';

function srgb(hex) { return new THREE.Color(hex); }

function geometria(m) {
  var g = m.getMesh(), np = g.numProp, v = g.vertProperties, t = g.triVerts;
  var pos = new Float32Array((v.length / np) * 3);
  for (var i = 0, j = 0; i < v.length; i += np, j += 3) { pos[j] = v[i]; pos[j + 1] = v[i + 1]; pos[j + 2] = v[i + 2]; }
  var bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  bg.setIndex(new THREE.BufferAttribute(new Uint32Array(t), 1));
  return toCreasedNormals(bg, Math.PI / 5);
}

// osito.bin: 4 piezas (marrón, crema, negro, blanco); por pieza: nv, nt (uint32), vértices int16 en centésimas de mm, triángulos uint16
var OSITO_COL = ['#8a5a3a', '#ecd8b4', '#1f1f22', '#F4EFEB'];
var ositoBuf = null;
function cargaOsito(base) {
  if (!ositoBuf) {
    ositoBuf = fetch(base + 'osito.bin').then(function (r) { if (!r.ok) throw new Error('osito'); return r.arrayBuffer(); });
    ositoBuf.catch(function () { ositoBuf = null; });
  }
  return ositoBuf;
}
function piezasOsito(buf) {
  var dv = new DataView(buf), o = 0, out = [];
  for (var k = 0; k < 4; k++) {
    var nv = dv.getUint32(o, true), nt = dv.getUint32(o + 4, true); o += 8;
    var vi = new Int16Array(buf.slice(o, o + nv * 6)); o += nv * 6;
    var ti = new Uint16Array(buf.slice(o, o + nt * 6)); o += nt * 6;
    var pos = new Float32Array(nv * 3);
    // ejes del osito (z arriba, -y delante) -> ejes de la escena (y arriba, z delante)
    for (var i = 0; i < nv; i++) { pos[3 * i] = vi[3 * i] / 100; pos[3 * i + 1] = vi[3 * i + 2] / 100; pos[3 * i + 2] = -vi[3 * i + 1] / 100; }
    var bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    bg.setIndex(new THREE.BufferAttribute(ti, 1));
    bg.computeVertexNormals();
    out.push(new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ color: srgb(OSITO_COL[k]), roughness: 0.8 })));
  }
  return out;
}

export function crearVista(contenedor, base) {
  var W = contenedor.clientWidth || 300, H = contenedor.clientHeight || 375;
  var esMovil = (window.innerWidth || W) < 680;
  var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, esMovil ? 1.5 : 2));
  renderer.setSize(W, H);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab';
  contenedor.appendChild(renderer.domElement);

  var escena = new THREE.Scene();
  escena.background = srgb('#ebe2d8');
  var pared = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1400), new THREE.MeshStandardMaterial({ color: srgb('#eee5db'), roughness: 1 }));
  pared.position.set(0, 400, -90); pared.receiveShadow = true; escena.add(pared);
  // balda flotante de 2,2 cm de grosor y 25 cm de fondo
  var madera = new THREE.MeshStandardMaterial({ color: srgb('#d2b28b'), roughness: 0.75 });
  var balda = new THREE.Mesh(new THREE.BoxGeometry(1000, 22, 250), madera);
  balda.position.set(0, -23, 35); balda.receiveShadow = true; escena.add(balda);
  var canto = new THREE.Mesh(new THREE.BoxGeometry(1000, 22, 2), new THREE.MeshStandardMaterial({ color: srgb('#c19f77'), roughness: 0.8 }));
  canto.position.set(0, -23, 161); escena.add(canto);
  var cv = document.createElement('canvas'); cv.width = 4; cv.height = 64; var cx = cv.getContext('2d'), gr = cx.createLinearGradient(0, 0, 0, 64);
  gr.addColorStop(0, 'rgba(90,70,50,0.35)'); gr.addColorStop(1, 'rgba(90,70,50,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 4, 64);
  var som = new THREE.Mesh(new THREE.PlaneGeometry(1000, 90), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  som.position.set(0, -79, -89.5); escena.add(som);
  escena.add(new THREE.HemisphereLight(0xfff6ec, 0xb89a7c, 1.25));
  var sol = new THREE.DirectionalLight(0xfff3e6, 2.0);
  sol.position.set(-180, 620, 760); sol.castShadow = true;
  var shadowSize = esMovil ? 1024 : 2048;
  sol.shadow.mapSize.set(shadowSize, shadowSize); sol.shadow.radius = esMovil ? 4 : 6; sol.shadow.bias = -0.0004;
  var sc = sol.shadow.camera; sc.left = -300; sc.right = 300; sc.top = 320; sc.bottom = -80; sc.near = 50; sc.far = 2200;
  escena.add(sol); escena.add(sol.target);
  var relleno = new THREE.DirectionalLight(0xf2f4ff, 0.6); relleno.position.set(360, 160, 300); escena.add(relleno);

  var camara = new THREE.PerspectiveCamera(30, W / H, 10, 6000);
  camara.position.set(90, 190, 830);
  var controles = new OrbitControls(camara, renderer.domElement);
  controles.target.set(0, 105, 20);
  controles.enablePan = false; controles.enableDamping = true; controles.dampingFactor = 0.08;
  controles.minAzimuthAngle = -0.55; controles.maxAzimuthAngle = 0.55;
  controles.minPolarAngle = 1.12; controles.maxPolarAngle = 1.6;
  controles.minDistance = 480; controles.maxDistance = 1000;
  controles.update();

  var grupo = new THREE.Group(); escena.add(grupo);
  var oso = new THREE.Group(); grupo.add(oso);
  var matLetra = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0 });
  var matBlanco = new THREE.MeshStandardMaterial({ color: srgb('#F4EFEB'), roughness: 0.78, metalness: 0 });

  var pendiente = false;
  function pinta() { pendiente = false; var mov = controles.update(); renderer.render(escena, camara); if (mov) pide(); }
  function pide() { if (!pendiente) { pendiente = true; requestAnimationFrame(pinta); } }
  controles.addEventListener('change', pide);

  cargaOsito(base).then(function (buf) {
    piezasOsito(buf).forEach(function (m) { m.castShadow = true; m.receiveShadow = true; oso.add(m); });
    pide();
  }).catch(function () {});

  var ro = new ResizeObserver(function () {
    var w = contenedor.clientWidth, h = contenedor.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h); camara.aspect = w / h; camara.updateProjectionMatrix(); pide();
  });
  ro.observe(contenedor);

  return {
    actualiza: function (r, colLetra) {
      grupo.children.slice().forEach(function (o) { if (o !== oso) { grupo.remove(o); o.geometry.dispose(); } });
      matLetra.color = srgb(colLetra);
      [[r.letra, matLetra], [r.decoracion, matBlanco], [r.nombre, matBlanco]].forEach(function (p) {
        var me = new THREE.Mesh(geometria(p[0]), p[1]); me.castShadow = true; me.receiveShadow = true; grupo.add(me);
      });
      // el agujero del osito está en (0, 8) bajo su culete
      oso.position.set(r.osito.x, 0, r.osito.z + 8);
      grupo.position.set(0, 0, -60);
      pide();
    },
    destruye: function () { ro.disconnect(); controles.dispose(); renderer.dispose(); if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); }
  };
}
