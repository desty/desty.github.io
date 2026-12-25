// 코드로 만든 스포츠카 모델
import * as T from '../lib/three.module.js';

// 여러 지오메트리를 버텍스 컬러와 함께 하나로 합친다
export function merge(parts) {
  let n = 0;
  const gs = parts.map(p => { const g = p.g.index ? p.g.toNonIndexed() : p.g.clone(); if (p.m) g.applyMatrix4(p.m); n += g.attributes.position.count; return g; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
  let o = 0; const c = new T.Color();
  gs.forEach((g, k) => {
    pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
    c.set(parts[k].c ?? 0xffffff);
    const cnt = g.attributes.position.count;
    for (let i = 0; i < cnt; i++) { col[(o + i) * 3] = c.r; col[(o + i) * 3 + 1] = c.g; col[(o + i) * 3 + 2] = c.b; }
    o += cnt;
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3));
  return g;
}
export const mat4 = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
export const box = (w, h, d) => new T.BoxGeometry(w, h, d);

const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
// 단면 [z, 반폭, 아래y, 위y]를 이어 매끈한 차체를 만든다
function loft(st, n, taper, seg = 40, rows = 48) {
  const pos = [], idx = [], last = st.length - 1;
  for (let i = 0; i <= rows; i++) {
    const u = i / rows * last, k = Math.min(Math.floor(u), last - 1), t = u - k;
    const v = [0, 1, 2, 3].map(q => cr(st[Math.max(k - 1, 0)][q], st[k][q], st[k + 1][q], st[Math.min(k + 2, last)][q], t));
    for (let j = 0; j < seg; j++) {
      const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 2 / n;
      const yy = Math.sign(s) * Math.abs(s) ** e;
      pos.push(v[1] * Math.sign(c) * Math.abs(c) ** e * (1 - taper * (yy * 0.5 + 0.5)), (v[2] + v[3]) / 2 + (v[3] - v[2]) / 2 * yy, v[0]);
    }
  }
  for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) {
    const a = i * seg + j, b = i * seg + (j + 1) % seg; idx.push(a, b, a + seg, b, b + seg, a + seg);
  }
  for (const [row, flip] of [[0, 1], [rows, 0]]) {
    const c = pos.length / 3, s = row === 0 ? st[0] : st[last]; pos.push(0, (s[2] + s[3]) / 2, s[0]);
    for (let j = 0; j < seg; j++) { const a = row * seg + j, b = row * seg + (j + 1) % seg; flip ? idx.push(c, b, a) : idx.push(c, a, b); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

const bodyG = loft([[-2.24, .80, .44, .86], [-2.12, .93, .30, .97], [-1.4, 1.01, .22, 1.0], [-.5, .95, .17, .87], [.5, .94, .17, .84], [1.38, 1.0, .19, .82], [2.0, .93, .22, .65], [2.3, .78, .27, .5]], 4.2, .1);
const cabinG = loft([[-1.75, .56, .75, .93], [-1.1, .74, .75, 1.19], [-.35, .77, .75, 1.3], [.25, .76, .75, 1.24], [1.15, .66, .7, .84]], 3.4, .26);
const roofG = loft([[-1.25, .60, 1.0, 1.17], [-.9, .66, 1.02, 1.265], [-.35, .68, 1.05, 1.33], [.1, .66, 1.04, 1.30], [.3, .60, 1.05, 1.25]], 3.2, .12, 32, 24);

const D = 0x0b0c10, wheelR = .37;
const trimG = (() => {
  const p = [];
  for (const x of [-1, 1]) for (const z of [1.4, -1.36]) p.push({ g: new T.CylinderGeometry(.425, .425, .12, 28), m: mat4(x * .915, .39, z, 0, 0, Math.PI / 2), c: 0x050506 });
  for (const x of [-1, 1]) {
    p.push({ g: box(.1, .1, 1.9), m: mat4(x * .95, .2, 0), c: D });                    // 사이드 스커트
    p.push({ g: box(.05, .34, .22), m: mat4(x * .62, 1.1, -2.0, .25), c: D });          // 윙 지지대
    p.push({ g: box(.05, .26, .42), m: mat4(x * .97, 1.27, -2.12), c: D });             // 윙 끝판
    p.push({ g: box(.16, .1, .2), m: mat4(x * 1.0, .96, .55), c: D });                  // 사이드 미러
    p.push({ g: new T.CylinderGeometry(.075, .085, .2, 14), m: mat4(x * .34, .38, -2.27, Math.PI / 2), c: 0x9a9da5 });
    p.push({ g: box(.42, .13, .05), m: mat4(x * .5, .4, 2.24, -.2, x * .22), c: D });   // 흡기구
    p.push({ g: box(.34, .03, .5), m: mat4(x * .42, .815, 1.35, .12), c: D });          // 보닛 벤트
  }
  p.push({ g: box(1.92, .05, .42), m: mat4(0, 1.33, -2.12, .12), c: D });
  p.push({ g: box(1.56, .05, .42), m: mat4(0, .23, 2.1), c: D });
  p.push({ g: box(1.5, .2, .3), m: mat4(0, .33, -2.15), c: D });
  p.push({ g: box(1.62, .2, .1), m: mat4(0, .755, -2.25), c: D }, { g: box(.46, .13, .06), m: mat4(0, .55, -2.27), c: 0xf4efe4 });
  for (let i = -3; i <= 3; i++) p.push({ g: box(.03, .16, .3), m: mat4(i * .19, .26, -2.24), c: 0x1d1f26 });
  return merge(p);
})();
const headG = merge([-1, 1].map(x => ({ g: box(.4, .07, .2), m: mat4(x * .6, .6, 2.09, .42, x * .3, x * -.08) })));
const tailG = merge([{ g: box(1.5, .045, .05), m: mat4(0, .77, -2.3) }, ...[-1, 1].map(x => ({ g: box(.34, .1, .06), m: mat4(x * .62, .755, -2.3) }))]);
const wheelG = (() => {
  const p = [{ g: new T.CylinderGeometry(wheelR, wheelR, .3, 30), m: mat4(0, 0, 0, 0, 0, Math.PI / 2), c: 0x121215 }];
  for (const s of [-1, 1]) {
    p.push({ g: new T.TorusGeometry(.255, .022, 8, 28), m: mat4(s * .15, 0, 0, 0, Math.PI / 2), c: 0xe8eaf0 });
    p.push({ g: new T.CylinderGeometry(.24, .24, .01, 24), m: mat4(s * .147, 0, 0, 0, 0, Math.PI / 2), c: 0x26282e });
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; p.push({ g: box(.025, .24, .055), m: mat4(s * .158, Math.cos(a) * .125, Math.sin(a) * .125, a), c: 0xdfe2ea }); }
    p.push({ g: new T.CylinderGeometry(.045, .045, .04, 12), m: mat4(s * .16, 0, 0, 0, 0, Math.PI / 2), c: 0xffb020 });
  }
  return merge(p);
})();

const trimM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .3 });
const glassM = new T.MeshPhysicalMaterial({ color: 0x07090e, roughness: .06, metalness: .2, clearcoat: 1 });
const headM = new T.MeshBasicMaterial({ color: new T.Color(3.2, 2.9, 2.3) });
const wheelM = new T.MeshStandardMaterial({ vertexColors: true, roughness: .45, metalness: .35 });
const flameM = new T.MeshBasicMaterial({ color: new T.Color(1.2, 3.2, 6), transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false });
const flameG = new T.ConeGeometry(.1, 1, 12).translate(0, .5, 0).rotateX(-Math.PI / 2);
const blobM = (() => {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
  g.filter = 'blur(7px)'; g.fillStyle = '#000'; g.fillRect(14, 16, 36, 96);
  return new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, opacity: .75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
})();

export function makeCar(color, stripe) {
  const root = new T.Group(), body = new T.Group(); root.add(body); root.rotation.order = 'YXZ';
  const paint = new T.MeshPhysicalMaterial({ color, metalness: .3, roughness: .38, clearcoat: 1, clearcoatRoughness: .04 });
  const sc = new T.Color(stripe);
  paint.onBeforeCompile = s => {
    s.uniforms.uStripe = { value: sc };
    s.vertexShader = 'varying vec3 vLP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP=position;');
    s.fragmentShader = 'varying vec3 vLP;uniform vec3 uStripe;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float ax=abs(vLP.x), aw=fwidth(ax)+.001;
      float st=smoothstep(.09-aw,.09+aw,ax)*(1.-smoothstep(.31-aw,.31+aw,ax))*step(.5,vLP.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,uStripe,st);
      float side=step(.7,ax)*step(.3,vLP.y)*step(vLP.y,.86);
      float dl=min(abs(vLP.z-.72-(vLP.y-.5)*.25),abs(vLP.z+.62));
      diffuseColor.rgb*=1.-.75*side*(1.-smoothstep(.006,.016,dl));
      diffuseColor.rgb*=mix(.12,1.,smoothstep(.27,.29,vLP.y));`);
  };
  const tailM = new T.MeshBasicMaterial({ color: new T.Color(2, .08, .05) });
  for (const [g, m] of [[bodyG, paint], [roofG, paint], [cabinG, glassM], [trimG, trimM], [headG, headM], [tailG, tailM]]) {
    const o = new T.Mesh(g, m); o.castShadow = true; o.receiveShadow = g === bodyG; body.add(o);
  }
  const wheels = [];
  for (const [x, z] of [[-.89, 1.4], [.89, 1.4], [-.89, -1.36], [.89, -1.36]]) {
    const piv = new T.Group(); piv.position.set(x, wheelR, z);
    const w = new T.Mesh(wheelG, wheelM); w.castShadow = true; piv.add(w); root.add(piv); wheels.push({ piv, w });
  }
  const flames = [-1, 1].map(x => { const f = new T.Mesh(flameG, flameM); f.position.set(x * .34, .38, -2.34); f.visible = false; body.add(f); return f; });
  const blob = new T.Mesh(new T.PlaneGeometry(3.1, 6.2).rotateX(-Math.PI / 2), blobM); blob.position.y = .04; blob.renderOrder = 1; root.add(blob);
  return { root, body, wheels, flames, tailM, color, R: wheelR };
}
