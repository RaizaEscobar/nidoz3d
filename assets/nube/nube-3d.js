// Vista 3D de la nube con nombre: la misma geometría que se imprime, de pie sobre una balda.
import * as THREE from './three/three.module.min.js';
import { OrbitControls } from './three/OrbitControls.js';
import { toCreasedNormals } from './three/BufferGeometryUtils.js';

function srgb(hex) { return new THREE.Color(hex); }

function geometria(cs, alto) {
  var m = cs.extrude(alto), g = m.getMesh(), np = g.numProp, v = g.vertProperties, t = g.triVerts;
  var pos = new Float32Array((v.length / np) * 3);
  for (var i = 0, j = 0; i < v.length; i += np, j += 3) { pos[j] = v[i]; pos[j + 1] = v[i + 1]; pos[j + 2] = v[i + 2]; }
  var bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  bg.setIndex(new THREE.BufferAttribute(new Uint32Array(t), 1));
  if (m.delete) m.delete();
  return toCreasedNormals(bg, Math.PI / 5);
}

export function crearVista(contenedor) {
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

  // pared, balda
  var pared = new THREE.Mesh(new THREE.PlaneGeometry(2000, 1200), new THREE.MeshStandardMaterial({ color: srgb('#eee5db'), roughness: 1 }));
  pared.position.set(0, 300, -70); pared.receiveShadow = true; escena.add(pared);
  // balda flotante: tablero de 2,2 cm, 22 cm de fondo, con el canto delantero a la vista
  var madera = new THREE.MeshStandardMaterial({ color: srgb('#d2b28b'), roughness: 0.75 });
  var balda = new THREE.Mesh(new THREE.BoxGeometry(900, 22, 220), madera);
  balda.position.set(0, -11, 40); balda.receiveShadow = true; escena.add(balda);
  var canto = new THREE.Mesh(new THREE.BoxGeometry(900, 22, 2), new THREE.MeshStandardMaterial({ color: srgb('#c19f77'), roughness: 0.8 }));
  canto.position.set(0, -11, 151); escena.add(canto);
  // sombra suave de la balda sobre la pared (degradado, sin sombra dura)
  var cv = document.createElement('canvas'); cv.width = 4; cv.height = 64; var cx = cv.getContext('2d'), gr = cx.createLinearGradient(0, 0, 0, 64);
  gr.addColorStop(0, 'rgba(90,70,50,0.35)'); gr.addColorStop(1, 'rgba(90,70,50,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 4, 64);
  var som = new THREE.Mesh(new THREE.PlaneGeometry(900, 90), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  som.position.set(0, -67, -69.5); escena.add(som);
  escena.add(new THREE.HemisphereLight(0xfff6ec, 0xb89a7c, 1.25));
  var sol = new THREE.DirectionalLight(0xfff3e6, 2.3);
  sol.position.set(-260, 420, 360); sol.castShadow = true;
  var shadowSize = esMovil ? 1024 : 2048;
  sol.shadow.mapSize.set(shadowSize, shadowSize); sol.shadow.radius = esMovil ? 4 : 6; sol.shadow.bias = -0.0004;
  var sc = sol.shadow.camera; sc.left = -260; sc.right = 260; sc.top = 260; sc.bottom = -60; sc.near = 50; sc.far = 1400;
  escena.add(sol); escena.add(sol.target);
  var relleno = new THREE.DirectionalLight(0xf2f4ff, 0.6); relleno.position.set(320, 120, 260); escena.add(relleno);

  var camara = new THREE.PerspectiveCamera(30, W / H, 10, 5000);
  camara.position.set(70, 120, 640);
  var controles = new OrbitControls(camara, renderer.domElement);
  controles.target.set(0, 30, 20);
  controles.enablePan = false; controles.enableDamping = true; controles.dampingFactor = 0.08;
  controles.minAzimuthAngle = -0.5; controles.maxAzimuthAngle = 0.5;
  controles.minPolarAngle = 1.15; controles.maxPolarAngle = 1.6;
  controles.minDistance = 360; controles.maxDistance = 760;
  controles.update();

  var grupo = new THREE.Group(); escena.add(grupo);
  var matMarco = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0 });
  var matNombre = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0 });

  var pendiente = false;
  function pinta() { pendiente = false; var mov = controles.update(); renderer.render(escena, camara); if (mov) pide(); }
  function pide() { if (!pendiente) { pendiente = true; requestAnimationFrame(pinta); } }
  controles.addEventListener('change', pide);

  var ro = new ResizeObserver(function () {
    var w = contenedor.clientWidth, h = contenedor.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h); camara.aspect = w / h; camara.updateProjectionMatrix(); pide();
  });
  ro.observe(contenedor);

  return {
    actualiza: function (r, colMarco, colNombre, grosor) {
      grupo.children.slice().forEach(function (o) { grupo.remove(o); o.geometry.dispose(); });
      matMarco.color = srgb(colMarco); matNombre.color = srgb(colNombre);
      [[r.marco, matMarco], [r.nombre, matNombre]].forEach(function (p) {
        var me = new THREE.Mesh(geometria(p[0], grosor), p[1]); me.castShadow = true; me.receiveShadow = true; grupo.add(me);
      });
      grupo.position.set(0, 0, -grosor / 2);
      pide();
    },
    destruye: function () { ro.disconnect(); controles.dispose(); renderer.dispose(); if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement); }
  };
}
