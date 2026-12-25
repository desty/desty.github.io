// 하늘, 바다, 지형, 도로, 소품
import * as THREE from './lib/three.module.js';
import { ROAD, WALL, SEA, N, DS, LEN, pts, nrm, curv, line, at, ground, mod, clamp, lerp, smooth, noise } from './track.js';

export const SUN = new THREE.Vector3(.80, .36, .48).normalize();
export const FOG = new THREE.Color().setRGB(.92, .50, .36);
const M4 = THREE.Matrix4, C = THREE.Color;
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// 여러 도형을 정점 색이 있는 하나의 도형으로 합친다. parts: [geometry, color|[r,g,b], matrix?]
export function merge(parts) {
  const P = [], Nn = [], Cc = [];
  for (const [g0, col, m] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0.clone();
    if (m) g.applyMatrix4(m);
    const p = g.attributes.position.array, n = g.attributes.normal.array;
    const c = Array.isArray(col) ? col : new C(col).toArray();
    for (let i = 0; i < p.length; i++) { P.push(p[i]); Nn.push(n[i]); Cc.push(c[i % 3]); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3));
  return g;
}
export const T = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new M4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
export const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);

export function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const SKY = /* glsl */`
  uniform vec3 uSun;
  float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
  vec3 skyBase(vec3 d){
    float y=max(d.y,0.);
    float s=max(dot(d,uSun),0.);
    vec3 hor=mix(vec3(.80,.42,.42),vec3(1.05,.56,.28),s*s);
    vec3 mid=mix(vec3(.38,.30,.58),vec3(.86,.44,.42),s);
    vec3 c=mix(hor,mid,smoothstep(0.,.26,y));
    c=mix(c,vec3(.10,.17,.46),smoothstep(.16,.75,y));
    c+=vec3(1.,.5,.2)*pow(s,8.)*.28+vec3(1.,.7,.4)*pow(s,64.)*.7;
    return c;
  }`;

export function makeSky(env) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uSun: { value: SUN }, uTime: { value: 0 }, uEnv: { value: env ? 1 : 0 } },
    vertexShader: `varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: SKY + /* glsl */`
      varying vec3 vD; uniform float uTime,uEnv;
      void main(){
        vec3 d=normalize(vD); vec3 c=skyBase(d); float s=max(dot(d,uSun),0.);
        if(d.y>0.){
          vec2 p=d.xz/(d.y+.16)*1.5+vec2(uTime*.006,0.);
          float f=vn(p)*.5+vn(p*2.1+3.)*.27+vn(p*4.3)*.15+vn(p*9.)*.08;
          float a=smoothstep(.50,.78,f)*smoothstep(.02,.22,d.y);
          vec3 cc=mix(vec3(.50,.30,.50),vec3(1.5,.82,.52),clamp(.25+s*.7+(.62-f)*1.5,0.,1.));
          c=mix(c,cc,a*.8);
        }
        c+=vec3(1.,.75,.45)*smoothstep(.9990,.9996,s)*mix(14.,3.,uEnv);
        if(uEnv>.5) c=mix(c,vec3(.16,.11,.12),smoothstep(.02,-.08,d.y));
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(env ? 50 : 3500, 32, 20), m);
  mesh.frustumCulled = false; mesh.renderOrder = -10;
  return mesh;
}

function ribbon(profile, uvScale, opt = {}) {
  // profile: [lat, dy, u][] 단면을 트랙을 따라 쓸어 만든다
  const P = [], UV = [], CO = [], I = [], w = profile.length, reps = Math.max(1, Math.round(LEN / uvScale));
  for (let i = 0; i <= N; i++) {
    const k = i % N;
    profile.forEach(([l, dy, u]) => {
      P.push(pts[k].x + nrm[k].x * l, pts[k].y + dy, pts[k].z + nrm[k].z * l);
      const v = i / N * reps;
      if (opt.wall) UV.push(opt.wall * v, u); else UV.push(u, v);
      if (opt.color) CO.push(...opt.color(k, l));
    });
    if (i < N && (!opt.skip || !opt.skip(k))) for (let j = 0; j < w - 1; j++) {
      const a = i * w + j, b = a + 1, c = a + w, d = c + 1;
      I.push(a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  if (opt.color) g.setAttribute('color', new THREE.Float32BufferAttribute(CO, 3));
  g.setIndex(I); g.computeVertexNormals();
  return g;
}

const FONT = 'italic 900 ';
const FAM = '"Avenir Next","Arial Black",Arial,sans-serif';

export function buildWorld(scene) {
  const upd = [];
  const lam = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const flat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true });
  const add = (g, m, cast = true, recv = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = recv; scene.add(o); return o; };
  const place = (o, s, lat, dy = 0, turn = 0) => { const p = at(s, lat); o.position.set(p.x, p.y + dy, p.z); o.rotation.y = p.yaw + turn; return o; };

  const sky = makeSky(false); scene.add(sky);

  // ── 지형
  const X0 = -760, Z0 = -800, SX = 1520, SZ = 1440, nx = 172, nz = 164;
  const tp = [], tc = [], ti = [], depth = new Uint8Array((nx + 1) * (nz + 1) * 4);
  const g1 = new C(0x8fae3e), g2 = new C(0x4d7d3a), sand = new C(0xf0d09a), rock = new C(0x9a6f66), rock2 = new C(0x6d5068), col = new C();
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = X0 + SX * i / nx, z = Z0 + SZ * j / nz, { h, d } = ground(x, z);
    tp.push(x, h, z);
    col.copy(g1).lerp(g2, smooth(.3, .7, noise(x * .03, z * .03)));
    col.lerp(rock, smooth(26, 44, h + noise(x * .05, z * .05) * 14)).lerp(rock2, smooth(55, 90, h));
    if (d > 26) col.lerp(sand, 1 - smooth(-.5, 2.2, h));
    col.multiplyScalar(.9 + noise(x * .4, z * .4) * .2);
    tc.push(col.r, col.g, col.b);
    const o = (j * (nx + 1) + i) * 4;
    depth[o] = clamp((SEA - h) / 11, 0, 1) * 255; depth[o + 3] = 255;
    if (i < nx && j < nz) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, e = c + 1; ti.push(a, c, b, b, c, e); }
  }
  const tg = new THREE.BufferGeometry();
  tg.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3));
  tg.setAttribute('color', new THREE.Float32BufferAttribute(tc, 3));
  tg.setIndex(ti); tg.computeVertexNormals();
  add(tg, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), false);

  // ── 바다
  const dt = new THREE.DataTexture(depth, nx + 1, nz + 1);
  dt.magFilter = dt.minFilter = THREE.LinearFilter; dt.needsUpdate = true;
  const seaM = new THREE.ShaderMaterial({
    uniforms: { uSun: { value: SUN }, uTime: { value: 0 }, uDepth: { value: dt }, uFog: { value: FOG } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: SKY + /* glsl */`
      varying vec3 vW; uniform float uTime; uniform sampler2D uDepth; uniform vec3 uFog;
      void main(){
        vec2 p=vW.xz; vec3 V=cameraPosition-vW; float dist=length(V); V/=dist;
        vec2 q=p*.09; float t=uTime;
        float e=.35, w0=vn(q+t*.35)+.5*vn(q*2.7-t*.5)+.25*vn(q*6.1+t*.7);
        float wx=vn(q+vec2(e,0)+t*.35)+.5*vn((q+vec2(e,0))*2.7-t*.5)+.25*vn((q+vec2(e,0))*6.1+t*.7);
        float wz=vn(q+vec2(0,e)+t*.35)+.5*vn((q+vec2(0,e))*2.7-t*.5)+.25*vn((q+vec2(0,e))*6.1+t*.7);
        float amp=.34/(1.+dist*.0016);
        vec3 n=normalize(vec3((w0-wx)*amp,1.,(w0-wz)*amp));
        vec2 uv=(p-vec2(${X0}.,${Z0}.))/vec2(${SX}.,${SZ}.);
        float dp=1.; if(uv.x>0.&&uv.y>0.&&uv.x<1.&&uv.y<1.) dp=texture2D(uDepth,uv).r;
        vec3 body=mix(vec3(.12,.62,.60),vec3(.02,.17,.30),smoothstep(0.,.85,dp));
        float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.);
        vec3 R=reflect(-V,n); R.y=abs(R.y);
        vec3 c=mix(body,skyBase(R),clamp(fr,0.,.85));
        c+=vec3(1.,.62,.32)*pow(max(dot(R,uSun),0.),260.)*9.;
        float foam=smoothstep(.55,.8,sin(dp*34.-t*1.3+w0*3.)*.5+.5)*smoothstep(.26,.02,dp);
        c=mix(c,vec3(1.05,.92,.82),clamp(foam+smoothstep(.045,.0,dp),0.,1.)*.8);
        c=mix(c,uFog,smoothstep(300.,2800.,dist)*.9);
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(7000, 7000).rotateX(-Math.PI / 2), seaM);
  sea.position.y = SEA; scene.add(sea);
  upd.push(t => { seaM.uniforms.uTime.value = t; sky.material.uniforms.uTime.value = t; });

  // ── 도로
  const asphalt = canvasTex(512, 1024, (g, w, h) => {
    g.fillStyle = '#5b5566'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 16000; i++) { const v = 60 + rnd() * 70 | 0; g.fillStyle = `rgba(${v},${v - 4},${v + 10},.35)`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
    for (const x of [.3, .7]) { const gr = g.createLinearGradient((x - .13) * w, 0, (x + .13) * w, 0); gr.addColorStop(0, 'rgba(30,24,40,0)'); gr.addColorStop(.5, 'rgba(30,24,40,.32)'); gr.addColorStop(1, 'rgba(30,24,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    g.fillStyle = '#fff4e2'; g.fillRect(8, 0, 13, h); g.fillRect(w - 21, 0, 13, h);
    g.globalAlpha = .75; for (let y = 0; y < 2; y++) g.fillRect(w / 2 - 4, y * h / 2 + 60, 8, h / 4);
  });
  asphalt.wrapT = THREE.RepeatWrapping;
  const roadM = new THREE.MeshStandardMaterial({ map: asphalt, roughness: .62, metalness: 0, envMapIntensity: .7 });
  add(ribbon([[ROAD, 0, 0], [-ROAD, 0, 1]], 32), roadM, false);

  const kerbT = canvasTex(4, 64, (g) => { g.fillStyle = '#fff6ea'; g.fillRect(0, 0, 4, 64); g.fillStyle = '#e8412f'; g.fillRect(0, 0, 4, 32); });
  kerbT.wrapT = THREE.RepeatWrapping;
  const kerbM = new THREE.MeshLambertMaterial({ map: kerbT });
  const skip = k => { for (let j = -9; j <= 9; j += 3) if (Math.abs(curv[mod(k + j)]) > .0065) return false; return true; };
  add(ribbon([[ROAD + 1.4, .02, 0], [ROAD + 1.1, .11, .2], [ROAD - .1, .025, 1]], 5, { skip }), kerbM, false);
  add(ribbon([[-ROAD + .1, .025, 0], [-ROAD - 1.1, .11, .8], [-ROAD - 1.4, .02, 1]], 5, { skip }), kerbM, false);

  const va = new C(0x9cbc46).toArray(), vb = new C(0x82a63c).toArray();
  const verge = k => (Math.floor(k / 5) % 2 ? va : vb);
  add(ribbon([[24, -2.6, 0], [14.6, -.04, 0], [ROAD - .2, -.04, 1]], 10, { color: verge }), lam, false);
  add(ribbon([[-ROAD + .2, -.04, 0], [-14.6, -.04, 1], [-24, -2.6, 1]], 10, { color: verge }), lam, false);

  // ── 방호벽
  const wallT = canvasTex(2048, 64, (g, w, h) => {
    const cs = ['#ff5a3c', '#fff3e0', '#2b2f77', '#ffd166'], tx = ['SUNSET GP', 'NEON TIRE', 'HANBADA', 'APEX'], ink = ['#fff3e0', '#2b2f77', '#fff3e0', '#2b1836'];
    cs.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * w / 4, 0, w / 4, h); g.fillStyle = ink[i]; g.font = FONT + '46px ' + FAM; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tx[i], (i + .5) * w / 4, h / 2 + 3); });
    g.fillStyle = 'rgba(20,10,30,.35)'; g.fillRect(0, h - 7, w, 7);
  });
  wallT.wrapS = THREE.RepeatWrapping;
  const wallM = new THREE.MeshLambertMaterial({ map: wallT, side: THREE.DoubleSide });
  add(ribbon([[WALL, -.1, 0], [WALL, 1.05, .97], [WALL + .4, 1.05, 1]], 40, { wall: 1 }), wallM);
  add(ribbon([[-WALL - .4, 1.05, 1], [-WALL, 1.05, .97], [-WALL, -.1, 0]], 40, { wall: -1 }), wallM);

  // ── 출발선과 게이트
  const chk = canvasTex(256, 32, (g, w, h) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#fff' : '#17121f'; g.fillRect(x * 16, y * 16, 16, 16); } });
  chk.magFilter = THREE.NearestFilter;
  const lineMesh = add(new THREE.PlaneGeometry(ROAD * 2 - 1, 2.4).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: chk, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), false);
  place(lineMesh, 0, 0, .03);

  const gate = new THREE.Group();
  const gm = new THREE.Mesh(merge([
    [box(1, 9.4, 1), 0x2b2150, T(-13.9, 4.2, 0)], [box(1, 9.4, 1), 0x2b2150, T(13.9, 4.2, 0)],
    [box(28.8, 2.6, 1.2), 0x2b2150, T(0, 8, 0)],
  ]), lam); gm.castShadow = true;
  const signT = canvasTex(2048, 192, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#ff3d6e'); gr.addColorStop(.5, '#ff8a3c'); gr.addColorStop(1, '#ffd166'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff8ee'; g.font = FONT + '150px ' + FAM; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SUNSET GP', w / 2, h / 2 + 8);
    for (let i = 0; i < 20; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) { g.fillRect(i * 24, j * 24, 24, 24); g.fillRect(w - 480 + i * 24, j * 24, 24, 24); }
  });
  const signM = new THREE.MeshBasicMaterial({ map: signT });
  for (const f of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(27, 2.4), signM); p.position.set(0, 8, f * .62); if (f < 0) p.rotation.y = Math.PI; gate.add(p); }
  const lamps = [];
  for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(.55, 16, 12), new THREE.MeshBasicMaterial()); l.position.set((i - 1) * 1.7, 5.9, .4); gate.add(l); lamps.push(l); }
  const lb = new THREE.Mesh(box(5.6, 1.5, .5), new THREE.MeshLambertMaterial({ color: 0x17121f })); lb.position.set(0, 5.95, 0); gate.add(lb);
  gate.add(gm); place(gate, 1, 0, 0, Math.PI); scene.add(gate);
  // n: 켜진 빨간 불 수, go: 초록
  const setLamps = (n, go) => lamps.forEach((l, i) => go ? l.material.color.setRGB(.2, 5, 1) : i < n ? l.material.color.setRGB(6, .35, .15) : l.material.color.setRGB(.12, .05, .06));

  // ── 네온 아치
  [[.2, [4, .7, 1.8]], [.47, [.5, 2.6, 4]], [.72, [4, 1.7, .4]]].forEach(([f, c]) => {
    const p = at(f * LEN);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(merge([[new THREE.TorusGeometry(13.9, .2, 8, 48, Math.PI), c]]), glow);
      place(m, f * LEN + i * 5, 0, -.1); scene.add(m);
    }
  });

  // ── 코너 화살표 표지판
  const chevT = canvasTex(128, 128, (g) => { g.fillStyle = '#ff4630'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#fff8ee'; g.lineWidth = 24; g.beginPath(); g.moveTo(86, 20); g.lineTo(42, 64); g.lineTo(86, 108); g.stroke(); });
  const L = [], R = [];
  for (let s = 0; s < LEN; s += 11) { const p = at(s); if (Math.abs(p.k) > .0115) (p.k > 0 ? L : R).push(s); }
  [[L, 1], [R, -1]].forEach(([list, dir]) => {
    const g = new THREE.PlaneGeometry(2.6, 2.3); if (dir < 0) { const u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setX(i, 1 - u.getX(i)); }
    const im = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ map: chevT, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: chevT, emissiveIntensity: .35 }), list.length);
    list.forEach((s, i) => { const p = at(s, -dir * 14.4); im.setMatrixAt(i, T(p.x, p.y + 2.1, p.z, 0, p.yaw + Math.PI + dir * -.35, 0)); });
    im.castShadow = true; im.frustumCulled = false; scene.add(im);
  });

  // ── 관중석
  const standParts = [];
  for (let r = 0; r < 7; r++) standParts.push([box(30, 1 + r * .95, 1.5), r % 2 ? 0xe9dccb : 0xcdbfb6, T(0, (1 + r * .95) / 2, -r * 1.5)]);
  standParts.push([box(31, .3, 13), 0xff5a3c, T(0, 11.6, -5, .12)], [box(31, 9, .4), 0x3b2c5a, T(0, 5, -10.8)]);
  for (const x of [-15, -5, 5, 15]) standParts.push([box(.3, 12, .3), 0x3b2c5a, T(x, 6, -10)], [box(.3, 4, .3), 0xe9dccb, T(x, -2, 0)]);
  const standG = merge(standParts);
  const crowdG = merge([[box(.55, .8, .4), 0xffffff, T(0, .4, 0)], [new THREE.SphereGeometry(.24, 6, 5), 0xffd3b0, T(0, 1.02, 0)]]);
  const crowdCols = [0xff5a3c, 0xffd166, 0x5fe3ff, 0xfff3e0, 0xb77bff, 0x59c36a].map(c => new C(c));
  const stands = [-40, -6, 28, 62], cm = [];
  stands.forEach(s => {
    const o = place(add(standG, lam), s, 18, -.3, -Math.PI / 2); // 도로 쪽(-왼쪽)을 바라본다
    o.updateMatrix();
    for (let r = 0; r < 7; r++) for (let x = -14.2; x < 14.5; x += .85) if (rnd() < .8)
      cm.push(o.matrix.clone().multiply(T(x + rnd() * .2, 1 + r * .95, -r * 1.5, 0, rnd() - .5, 0)));
  });
  const crowd = new THREE.InstancedMesh(crowdG, lam, cm.length);
  cm.forEach((m, i) => { crowd.setMatrixAt(i, m); crowd.setColorAt(i, crowdCols[rnd() * 6 | 0]); });
  crowd.frustumCulled = false; scene.add(crowd);
  // 관중이 뛰는 움직임은 정점 셰이더에서 처리
  const crowdM = lam.clone(), crowdT = { value: 0 };
  crowdM.onBeforeCompile = s => { s.uniforms.uT = crowdT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.y += abs(sin(uT*5.+instanceMatrix[3].x*3.1+instanceMatrix[3].y*5.))*.28;'); };
  crowd.material = crowdM; upd.push(t => { crowdT.value = t; });

  // ── 깃발
  const flagG = new THREE.PlaneGeometry(1.1, 4.6, 1, 6).translate(.6, 4.2, 0);
  const flagM = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), flagT = { value: 0 };
  flagM.onBeforeCompile = s => { s.uniforms.uT = flagT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.z += sin(uT*6.+position.y*1.4+instanceMatrix[3].x)*.28*position.x;'); };
  upd.push(t => { flagT.value = t; });
  const fl = []; for (let s = -70; s < 170; s += 9) fl.push([s, -14.6]); for (let s = 90; s < 170; s += 9) fl.push([s, 14.6]);
  const flags = new THREE.InstancedMesh(flagG, flagM, fl.length), poles = new THREE.InstancedMesh(merge([[box(.1, 7, .1), 0xf5e9da, T(0, 3.2, 0)]]), lam, fl.length);
  fl.forEach(([s, l], i) => { const p = at(s, l), m = T(p.x, p.y, p.z, 0, p.yaw + Math.PI, 0); flags.setMatrixAt(i, m); poles.setMatrixAt(i, m); flags.setColorAt(i, crowdCols[i % 5]); });
  flags.castShadow = poles.castShadow = true; flags.frustumCulled = poles.frustumCulled = false; scene.add(flags, poles);

  // ── 나무와 바위
  const palm = (() => {
    const parts = []; let x = 0, y = 0;
    for (let i = 0; i < 6; i++) { const a = i * .05; parts.push([new THREE.CylinderGeometry(.2 - i * .014, .24 - i * .014, 1.5, 6), i % 2 ? 0x9b7355 : 0x86614a, T(x + Math.sin(a) * .7, y + .7, 0, 0, 0, -a)]); x += Math.sin(a) * 1.4; y += Math.cos(a) * 1.4; }
    for (let i = 0; i < 9; i++) {
      const g = new THREE.PlaneGeometry(.95, 4.2, 2, 5), p = g.attributes.position;
      for (let v = 0; v < p.count; v++) { const t = (p.getY(v) + 2.1) / 4.2, w = p.getX(v); p.setXYZ(v, w * (1 - t * .8) * (.4 + t * 1.6 > 1 ? 1 : .4 + t * 1.6), .9 * Math.sin(t * 2.2) - t * t * 2.1 - Math.abs(w) * .5, t * 3.9); }
      g.computeVertexNormals();
      parts.push([g, i % 2 ? 0x5d9440 : 0x7bb04a, T(x, y, 0, 0, i / 9 * Math.PI * 2, 0)]);
    }
    return merge(parts);
  })();
  const pine = merge([[new THREE.CylinderGeometry(.2, .3, 2, 6), 0x6e4a3c, T(0, 1, 0)], [new THREE.ConeGeometry(2.1, 3.4, 8), 0x2f6646, T(0, 3, 0)], [new THREE.ConeGeometry(1.65, 3, 8), 0x3b7a4b, T(0, 4.8, 0, 0, .4)], [new THREE.ConeGeometry(1.1, 2.6, 8), 0x4d8f52, T(0, 6.5, 0, 0, .8)]]);
  const bushy = merge([[new THREE.CylinderGeometry(.18, .28, 2.4, 6), 0x7a5142, T(0, 1.2, 0)], [new THREE.IcosahedronGeometry(1.9, 1), 0xf08a4b, T(0, 3.8, 0, 0, 0, 0, 1, .85, 1)], [new THREE.IcosahedronGeometry(1.3, 1), 0xffa95e, T(.9, 4.7, .5)], [new THREE.IcosahedronGeometry(1.2, 1), 0xe06f45, T(-1, 4.4, -.4)]]);
  const stone = merge([[new THREE.IcosahedronGeometry(1, 0), 0xa88478, T(0, .3, 0, .3, .5, 0, 1.3, .8, 1)]]);
  const lists = { palm: [], pine: [], bushy: [], stone: [] };
  const keep = (x, z) => !(z < 200 && z > 160 && x > -130 && x < 60); // 관중석 자리
  for (let i = 0; i < 5200 && lists.pine.length < 420; i++) {
    const near = i % 2, a = at(rnd() * LEN, (rnd() < .5 ? 1 : -1) * (18 + rnd() ** 1.6 * (near ? 26 : 150)));
    const g = ground(a.x, a.z); if (g.d < 17.5 || g.h < -.8 || g.h > 48 || !keep(a.x, a.z)) continue;
    const s = .8 + rnd() * .6, low = g.h < 7;
    const kind = rnd() < .07 ? 'stone' : low && g.lat < 0 ? 'palm' : low ? (rnd() < .5 ? 'palm' : 'bushy') : rnd() < .7 ? 'pine' : 'bushy';
    if (kind === 'palm' && lists.palm.length > 240) continue;
    lists[kind].push(T(a.x, g.h - .35, a.z, 0, rnd() * 6.3, 0, s, s * (.9 + rnd() * .3), s));
  }
  // 출발 직선 바닷가 쪽 야자수 길
  for (let s = -110; s < 330; s += 14) { const p = at(s, -18.5); lists.palm.push(T(p.x, ground(p.x, p.z).h - .3, p.z, 0, s, 0, 1.15)); }
  [[palm, 'palm', lam], [pine, 'pine', flat], [bushy, 'bushy', flat], [stone, 'stone', flat]].forEach(([g, k, m]) => {
    const im = new THREE.InstancedMesh(g, m, lists[k].length); lists[k].forEach((x, i) => im.setMatrixAt(i, x));
    im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
  });

  // ── 열기구
  [[180, 60, 40, 1], [40, 75, 330, 1.2], [420, 70, 210, 1.3], [-30, 85, -160, 1.1], [360, 95, -120, 1.5], [-230, 80, 130, 1]].forEach(([x, y, z, s], n) => {
    const g = new THREE.SphereGeometry(9, 20, 14).toNonIndexed(), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { const t = -p.getY(i) / 9; p.setX(i, p.getX(i) * (1 - t * .25)); p.setZ(i, p.getZ(i) * (1 - t * .25)); p.setY(i, p.getY(i) * 1.35); }
    g.computeVertexNormals();
    const b = merge([[g, 0xffffff], [box(2.2, 1.8, 2.2), 0x8a5a3c, T(0, -16.5, 0)], [new THREE.CylinderGeometry(1.7, 1, 4, 6, 1, true), 0xf5e9da, T(0, -13.6, 0)]]);
    const cs = [[0xff5a3c, 0xfff3e0], [0x2b9fb8, 0xffd166], [0xb7449a, 0xffd166], [0xffd166, 0xff7a3c], [0x5b4bb8, 0xff8fa0], [0xfff3e0, 0xe8412f]][n].map(c => new C(c)), ca = b.attributes.color, bp = b.attributes.position;
    for (let i = 0; i < p.count; i += 3) { const cx = (bp.getX(i) + bp.getX(i + 1) + bp.getX(i + 2)), cz = (bp.getZ(i) + bp.getZ(i + 1) + bp.getZ(i + 2)); const c = cs[Math.floor((Math.atan2(cx, cz) + Math.PI) / (Math.PI / 5)) & 1]; for (let j = 0; j < 3; j++) ca.setXYZ(i + j, c.r, c.g, c.b); }
    const o = add(b, lam, false, false); o.scale.setScalar(s);
    upd.push(t => o.position.set(x + Math.sin(t * .05 + n) * 12, y + Math.sin(t * .3 + n * 2) * 3, z));
  });

  // ── 요트, 등대, 먼 섬
  const boat = merge([[new THREE.CylinderGeometry(1.6, .8, 9, 6).rotateX(Math.PI / 2), 0xfff3e0, T(0, .3, 0, 0, 0, 0, 1, .6, 1)], [box(.15, 11, .15), 0x6e4a3c, T(0, 6, 0)],
    [new THREE.ConeGeometry(3, 9.5, 3).scale(.12, 1, 1), 0xffffff, T(0, 6.4, -1.6)], [new THREE.ConeGeometry(2, 7, 3).scale(.12, 1, 1), 0xff7a3c, T(0, 5, 2)]]);
  [[0, 330, .4], [120, 390, 1], [250, 330, 2], [420, 180, .2], [470, 60, 1.4], [-130, 360, 2.6], [560, 300, .8], [420, -60, 2.2]].forEach(([x, z, r], n) => { const o = add(boat, lam, false, false); o.scale.setScalar(1.5); upd.push(t => { o.position.set(x + Math.sin(t * .04 + n) * 20, SEA, z); o.rotation.set(Math.sin(t + n) * .04, r, Math.sin(t * .8 + n) * .07); }); });
  const lh = add(merge([[new THREE.CylinderGeometry(2.4, 3.6, 7, 14), 0xfff3e0, T(0, 3.5, 0)], [new THREE.CylinderGeometry(1.9, 2.4, 6, 14), 0xe8412f, T(0, 10, 0)], [new THREE.CylinderGeometry(1.6, 1.9, 6, 14), 0xfff3e0, T(0, 16, 0)], [new THREE.CylinderGeometry(2.5, 2.5, .4, 14), 0x3b2c5a, T(0, 19.2, 0)], [new THREE.ConeGeometry(1.9, 2, 14), 0xe8412f, T(0, 22.6, 0)], [new THREE.CylinderGeometry(9, 13, 9, 9), 0x9a6f66, T(0, -4, 0)]]), lam);
  lh.position.set(385, 1, 118);
  const lamp = add(merge([[new THREE.CylinderGeometry(1.1, 1.1, 2.2, 10), [6, 4, 1.6]]]), glow, false, false); lamp.position.set(385, 21.5, 118);
  [[1500, 700, 210, 420], [1900, 200, 300, 520], [900, 1500, 170, 380], [-300, 1800, 240, 520], [-1500, 1000, 260, 600], [1500, -900, 330, 600], [300, -1900, 380, 700], [-1700, -500, 420, 760]].forEach(([x, z, h, r], n) => {
    const g = new THREE.ConeGeometry(r, h, 22, 6), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), k = .72 + .5 * noise(Math.cos(a) * 2.5 + n * 9 + 20, Math.sin(a) * 2.5 + p.getY(i) * .012 + 20); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
    const o = add(merge([[g, n % 2 ? 0x7a5a78 : 0x6a5f86]]), flat, false, false); o.position.set(x, h / 2 - 20, z);
  });

  // ── 부스트 패드
  const padT = canvasTex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 20; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(14, i * 64 + 52); g.lineTo(64, i * 64 + 14); g.lineTo(114, i * 64 + 52); g.stroke(); } });
  padT.wrapT = THREE.RepeatWrapping;
  const padM = new THREE.MeshBasicMaterial({ map: padT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }); padM.color.setRGB(.5, 2.8, 3.6);
  upd.push(t => { padT.offset.y = -t * 1.6; });
  // 도로 굴곡을 그대로 따르는 작은 리본
  const pads = [[.075, 0], [.31, 3], [.6, -3], [.86, 0]].map(([f, lat]) => {
    const s = f * LEN, P = [], U = [], I = [];
    for (let i = 0; i <= 6; i++) for (const e of [1, -1]) { const p = at(s + i * 2, lat + e * 2); P.push(p.x, p.y + .04, p.z); U.push(e > 0 ? 0 : 1, i / 6); if (i < 6 && e > 0) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
    scene.add(new THREE.Mesh(g, padM));
    return { s, lat };
  });

  return { update: t => upd.forEach(f => f(t)), setLamps, pads, sky };
}
