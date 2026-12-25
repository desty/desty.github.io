// 코드로 만든 스포츠카 모델
import * as THREE from './lib/three.module.js';
import { merge, T, box, canvasTex } from './world.js';

// 단면(둥근 사각형)을 앞에서 뒤로 이어 붙인 차체. st: [z, 반폭, 바닥y, 윗면y][]
function loft(st, e = .42, taper = .16, dx = 0) {
  const M = 24, P = [], I = [], pw = (v, p) => Math.sign(v) * Math.abs(v) ** p;
  const ring = ([z, w, a, b]) => { const r = []; for (let j = 0; j < M; j++) { const t = j / M * Math.PI * 2, sy = pw(Math.sin(t), e); r.push([dx + w * pw(Math.cos(t), e) * (1 - taper * Math.max(0, sy)), (a + b) / 2 + (b - a) / 2 * sy, z]); } return r; };
  st.forEach((s, i) => { ring(s).forEach(p => P.push(...p)); if (i < st.length - 1) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M, c = a + M, d = b + M; I.push(a, c, b, b, c, d); } });
  [st[0], st[st.length - 1]].forEach((s, k) => {
    const o = P.length / 3; P.push(dx, (s[2] + s[3]) / 2, s[0]); ring(s).forEach(p => P.push(...p));
    for (let j = 0; j < M; j++) { const a = o + 1 + j, b = o + 1 + (j + 1) % M; k ? I.push(o, b, a) : I.push(o, a, b); }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

const BODY = [[2.36, .66, .30, .47], [2.2, .86, .2, .56], [1.75, .96, .16, .70], [1.2, .98, .16, .80], [.5, .95, .16, .87], [-.5, .97, .16, .92], [-1.3, 1.03, .16, 1.0], [-1.95, 1.01, .22, .99], [-2.3, .92, .34, .93]];
const CABIN = [[1.0, .60, .6, .82], [.45, .72, .6, 1.10], [0, .74, .6, 1.27], [-.5, .73, .6, 1.31], [-1.1, .68, .6, 1.2], [-1.95, .55, .6, .98]];
const stripe = dx => loft(BODY.map(([z, w, a, b]) => [z, .13, b - .08, b + .008]), .3, 0, dx);
const roof = loft([[.1, .60, 1.15, 1.262], [-.1, .62, 1.18, 1.295], [-.5, .63, 1.2, 1.33], [-.95, .59, 1.16, 1.262]], .3, .1);

const WX = .92, FZ = 1.42, RZ = -1.38;
const arches = [FZ, RZ].flatMap(z => [1, -1].map(x => [new THREE.TorusGeometry(.43, .075, 8, 18, Math.PI), 0xffffff, T(x * .97, .37, z, 0, Math.PI / 2, 0, 1, 1, 1.5)]));
const PAINT = merge([[loft(BODY), 0xffffff], [roof, 0xffffff], ...arches, [box(1.96, .05, .42), 0xffffff, T(0, 1.42, -2.12, .12)],
  [box(.05, .34, .55), 0xffffff, T(.98, 1.38, -2.12)], [box(.05, .34, .55), 0xffffff, T(-.98, 1.38, -2.12)],
  [box(.22, .13, .2), 0xffffff, T(1.0, 1.0, .5)], [box(.22, .13, .2), 0xffffff, T(-1.0, 1.0, .5)]]);
const TRIM = merge([[stripe(.2), 0xfff6e6], [stripe(-.2), 0xfff6e6],
  [box(1.84, .07, .5), 0x15121c, T(0, .17, 2.2)], [box(1.6, .24, .3), 0x15121c, T(0, .36, -2.24, -.3)], [box(.08, 1, .3), 0x15121c, T(.6, .98, -2.08, 0, 0, 0, 1, .8, 1)], [box(.08, 1, .3), 0x15121c, T(-.6, .98, -2.08, 0, 0, 0, 1, .8, 1)],
  [box(.1, .12, 2.1), 0x15121c, T(.99, .22, 0)], [box(.1, .12, 2.1), 0x15121c, T(-.99, .22, 0)], [box(1.1, .16, .12), 0x15121c, T(0, .40, 2.31)],
  ...[-.45, .45].map(x => [new THREE.CylinderGeometry(.1, .1, .3, 12).rotateX(Math.PI / 2), 0xb9aeb8, T(x, .48, -2.33)]),
  ...[FZ, RZ].flatMap(z => [1, -1].map(x => [new THREE.CircleGeometry(.42, 20), 0x08070b, T(x * 1.045, .37, z, 0, x * Math.PI / 2, 0)]))]);
const HEAD = merge([[box(.42, .07, .1), [5, 4.4, 3.4], T(.56, .55, 2.17, 0, .3)], [box(.42, .07, .1), [5, 4.4, 3.4], T(-.56, .55, 2.17, 0, -.3)]]);
const TAIL = merge([[box(1.66, .07, .06), [1, .06, .05], T(0, .82, -2.31)], [box(.4, .14, .06), [1, .06, .05], T(.62, .76, -2.31)], [box(.4, .14, .06), [1, .06, .05], T(-.62, .76, -2.31)]]);
const WHEEL = merge([[new THREE.CylinderGeometry(.37, .37, .32, 24).rotateZ(Math.PI / 2), 0x17151b], [new THREE.CylinderGeometry(.26, .26, .335, 20).rotateZ(Math.PI / 2), 0x3a3640],
  ...[0, 1, 2, 3, 4].map(i => [box(.35, .47, .065), 0xe8dfe2, T(0, 0, 0, i / 5 * Math.PI, 0, 0)]), [new THREE.CylinderGeometry(.07, .07, .37, 10).rotateZ(Math.PI / 2), 0xffb347]]);
const FLAME = merge([[new THREE.ConeGeometry(.13, 1.5, 10, 1, true).rotateX(-Math.PI / 2), [.5, 2.2, 5], T(.45, .48, -3.1)], [new THREE.ConeGeometry(.13, 1.5, 10, 1, true).rotateX(-Math.PI / 2), [.5, 2.2, 5], T(-.45, .48, -3.1)],
  [new THREE.ConeGeometry(.07, .8, 8, 1, true).rotateX(-Math.PI / 2), [6, 5, 5], T(.45, .48, -2.8)], [new THREE.ConeGeometry(.07, .8, 8, 1, true).rotateX(-Math.PI / 2), [6, 5, 5], T(-.45, .48, -2.8)]]);

let shared;
export function makeCar(color) {
  shared ||= {
    glass: new THREE.MeshStandardMaterial({ color: 0x0d0c18, roughness: .06, metalness: .55, envMapIntensity: 1.5 }),
    trim: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, metalness: .1 }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
    flame: new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    cabin: loft(CABIN, .5, .3),
    blobG: new THREE.PlaneGeometry(3.1, 6).rotateX(-Math.PI / 2),
    blob: new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8,
      map: canvasTex(64, 128, (g, w, h) => { g.scale(1, 2); const r = g.createRadialGradient(32, 32, 8, 32, 32, 32); r.addColorStop(0, 'rgba(14,6,24,.8)'); r.addColorStop(.6, 'rgba(14,6,24,.5)'); r.addColorStop(1, 'rgba(14,6,24,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }) }),
  };
  const root = new THREE.Group(), body = new THREE.Group();
  root.rotation.order = 'YXZ';
  const paint = new THREE.MeshPhysicalMaterial({ color, roughness: .32, metalness: .35, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.25 });
  const add = (g, m, sh = true) => { const o = new THREE.Mesh(g, m); o.castShadow = sh; body.add(o); return o; };
  add(PAINT, paint); add(shared.cabin, shared.glass); add(TRIM, shared.trim); add(HEAD, shared.glow, false);
  const tail = add(TAIL, new THREE.MeshBasicMaterial({ vertexColors: true }), false);
  const flame = add(FLAME, shared.flame, false); flame.visible = false;
  const wheels = [];
  for (const z of [FZ, RZ]) for (const x of [WX, -WX]) {
    const h = new THREE.Group(), w = new THREE.Mesh(WHEEL, shared.trim); w.castShadow = true; h.position.set(x, .37, z); h.add(w); root.add(h); wheels.push({ h, w, front: z > 0 });
  }
  const blob = new THREE.Mesh(shared.blobG, shared.blob); blob.position.y = .05;
  root.add(body, blob);
  return { root, body, tail, flame, wheels };
}
