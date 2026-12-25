// 하늘, 바다, 지형, 도로, 소품
import * as T from '../lib/three.module.js';
import { P, N, L, DS, HW, WALL, sample, at, ground, noise, rng, smooth, lerp, clamp, wrapS } from './track.js';
import { merge, mat4, box } from './car.js';

export const SUN = new T.Vector3(.78, .33, .46).normalize();
export const TUNNEL = [L * .515, L * .585];
export const PADS = [[.085, 3.5], [.215, -3], [.36, 3], [.6, 0], [.735, 2.5], [.945, -3]].map(([f, lat]) => ({ s: f * L, lat }));
const BOARDS = [.17, .33, .66, .83];

const SKY = `
vec3 skyBase(vec3 d){
  vec3 S=vec3(${SUN.x.toFixed(4)},${SUN.y.toFixed(4)},${SUN.z.toFixed(4)});
  float y=max(d.y,0.),s=max(dot(d,S),0.),hz=.5+.5*dot(normalize(d.xz+1e-5),normalize(S.xz));
  vec3 hor=mix(vec3(.50,.27,.36),vec3(1.08,.44,.15),hz*hz);
  vec3 mid=mix(vec3(.25,.22,.44),vec3(.62,.25,.27),hz*hz);
  vec3 c=mix(hor,mid,smoothstep(0.,.26,y));c=mix(c,vec3(.055,.13,.36),smoothstep(.14,.72,y));
  return c+vec3(1.,.36,.08)*pow(s,7.)*.30+vec3(1.,.55,.2)*pow(s,90.)*.6;
}`;
// 안개 색을 방향별 하늘색과 일치시켜 원경이 자연스럽게 녹아들게 한다
T.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogDir;\n#endif';
T.ShaderChunk.fog_vertex = '#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogDir=transpose(mat3(viewMatrix))*mvPosition.xyz;\n#endif';
T.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogDir;uniform vec3 fogColor;uniform float fogDensity;' + SKY + '\n#endif';
T.ShaderChunk.fog_fragment = '#ifdef USE_FOG\n{float ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);vec3 fd=normalize(vFogDir);fd.y=.02;gl_FragColor.rgb=mix(gl_FragColor.rgb,skyBase(normalize(fd)),ff);}\n#endif';

const NOISE = `
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;

function canvasTex(w, h, draw, rep = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}
const FONT = '"Arial Black","Helvetica Neue",Impact,sans-serif';

// 트랙을 따라가는 띠. profile: [lat, dy][]
function ribbon(profile, i0, i1, mat, vLen, o = {}) {
  const cnt = i1 - i0, reps = Math.max(1, Math.round(cnt * DS / vLen)), W = profile.length, pos = [], uv = [], idx = [];
  const cum = [0]; for (let j = 1; j < W; j++) cum.push(cum[j - 1] + Math.hypot(profile[j][0] - profile[j - 1][0], profile[j][1] - profile[j - 1][1]));
  for (let i = 0; i <= cnt; i++) {
    const p = P[(i0 + i) % N];
    profile.forEach(([lat, dy], j) => { pos.push(p.x - p.tz * lat, p.y + dy, p.z + p.tx * lat); uv.push(cum[j] / cum[W - 1], i / cnt * reps); });
  }
  for (let i = 0; i < cnt; i++) for (let j = 0; j < W - 1; j++) { const a = i * W + j; idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new T.Mesh(g, mat); m.receiveShadow = true; m.castShadow = !!o.cast; return m;
}

export function buildWorld(scene, renderer) {
  const R = rng(20), W = { time: { value: 0 }, anim: [] };
  const lam = (o = {}) => new T.MeshLambertMaterial({ vertexColors: true, ...o });

  // ---- 하늘 ----
  const skyMat = new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, uniforms: { time: W.time, disc: { value: 1 } },
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: 'varying vec3 d;uniform float time,disc;' + SKY + NOISE + `
    void main(){vec3 n=normalize(d);vec3 c=skyBase(n);vec3 S=vec3(${SUN.x.toFixed(4)},${SUN.y.toFixed(4)},${SUN.z.toFixed(4)});float s=max(dot(n,S),0.);
      if(n.y>.01){vec2 p=n.xz/(n.y+.16);p=p*vec2(1.1,1.7)+time*.004;
        float f=vn(p)*.5+vn(p*2.1+3.)*.27+vn(p*4.3)*.14+vn(p*9.)*.09;
        float a=smoothstep(.47,.76,f)*smoothstep(.01,.16,n.y);
        vec3 cl=mix(vec3(.34,.25,.42),vec3(1.2,.52,.32),.35+.65*pow(s,2.))+vec3(1.,.42,.14)*pow(s,14.)*.7;
        cl*=mix(1.12,.72,smoothstep(.6,.9,f));c=mix(c,cl,a*.82);}
      c+=disc*vec3(10.,4.6,1.5)*smoothstep(.9994,.9997,s);
      gl_FragColor=vec4(c,1.);}`,
  });
  const sky = new T.Mesh(new T.SphereGeometry(100, 32, 20), skyMat); sky.frustumCulled = false; sky.renderOrder = -10;
  {
    skyMat.uniforms.disc.value = 0;
    const es = new T.Scene(); es.add(sky);
    const gnd = new T.Mesh(new T.CircleGeometry(90, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x3d3a34 })); gnd.position.y = -4; es.add(gnd);
    const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, .01, .1, 300).texture; scene.environmentIntensity = .85;
    skyMat.uniforms.disc.value = 1;
  }
  scene.add(sky); scene.fog = new T.FogExp2(0xffffff, .00085);

  const hemi = new T.HemisphereLight(0xb9b0f0, 0x8a5c3c, 1.3); scene.add(hemi);
  const sun = W.sun = new T.DirectionalLight(0xffb673, 4.7); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -62, right: 62, top: 50, bottom: -50, near: 10, far: 420 }); sun.shadow.bias = -.0012; sun.shadow.normalBias = .12;
  scene.add(sun, sun.target);

  // ---- 바다 ----
  const sea = new T.Mesh(new T.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), new T.ShaderMaterial({
    uniforms: { time: W.time },
    vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: 'varying vec3 w;uniform float time;' + SKY + NOISE + `
    void main(){vec3 v=w-cameraPosition;float dist=length(v);v/=dist;
      vec2 p=w.xz;float e=.6;
      #define H(q) (vn((q)*.09+time*.25)*1.6+vn((q)*.23-time*.4)*.7+vn((q)*.7+time*.7)*.22)
      float a=H(p),b=H(p+vec2(e,0.)),c=H(p+vec2(0.,e));float k=.30/(1.+dist*.007);
      vec3 n=normalize(vec3((a-b)/e*k*2.4,1.,(a-c)/e*k*2.4));
      vec3 r=reflect(v,n);r.y=abs(r.y);
      float f=.04+.96*pow(1.-max(dot(-v,n),0.),5.);
      vec3 S=vec3(${SUN.x.toFixed(4)},${SUN.y.toFixed(4)},${SUN.z.toFixed(4)});
      vec3 col=mix(vec3(.012,.115,.15),skyBase(r)*.85,clamp(f,0.,.72));
      col+=vec3(1.,.62,.3)*pow(max(dot(r,S),0.),220.)*7.;
      float fo=1.-exp(-pow(dist*.0004,2.));vec3 fd=normalize(vec3(v.x,.02,v.z));
      gl_FragColor=vec4(mix(col,skyBase(fd),fo),1.);}`,
  }));
  sea.position.y = -1; scene.add(sea);

  // ---- 지형 ----
  {
    const x0 = -640, z0 = -560, cell = 6, nx = 206, nz = 184, pos = [], col = [], idx = [], c = new T.Color(), C = h => new T.Color(h);
    const grass = C(0x64873f), grass2 = C(0x9c9a4a), sand = C(0xe6c48c), rock = C(0x94705c), H = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + i * cell, z = z0 + j * cell; H.push(ground(x, z)); }
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const x = x0 + i * cell, z = z0 + j * cell, q = H[j * (nx + 1) + i], y = q.y;
      pos.push(x, y, z);
      const r = H[j * (nx + 1) + Math.min(i + 1, nx)], d = H[Math.min(j + 1, nz) * (nx + 1) + i], sl = Math.hypot(r.y - y, d.y - y) / cell;
      c.copy(grass).lerp(grass2, noise(x * .03, z * .03)); c.lerp(rock, smooth(.5, .85, sl)); c.lerp(sand, 1 - smooth(1.5, 4.5, y + noise(x * .05, z * .05) * 2));
      c.multiplyScalar(.88 + R() * .2); col.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; if (H[a].y < -8 && H[b + 1].y < -8) continue; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new T.Mesh(g, lam({ flatShading: true })); m.receiveShadow = true; scene.add(m);
  }

  // ---- 도로 ----
  const asphalt = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#4a4a52'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) { const v = 45 + Math.random() * 65; g.fillStyle = `rgba(${v},${v},${v + 6},.5)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 3); }
    for (const x of [.3, .43, .57, .7]) { const gr = g.createLinearGradient((x - .05) * w, 0, (x + .05) * w, 0); gr.addColorStop(0, 'rgba(15,15,20,0)'); gr.addColorStop(.5, 'rgba(15,15,20,.3)'); gr.addColorStop(1, 'rgba(15,15,20,0)'); g.fillStyle = gr; g.fillRect((x - .05) * w, 0, .1 * w, h); }
    g.fillStyle = '#f3efe6'; g.fillRect(w * .035, 0, w * .014, h); g.fillRect(w * .951, 0, w * .014, h);
    g.fillStyle = 'rgba(243,239,230,.85)'; g.fillRect(w * .4945, 0, w * .011, h * .42);
  });
  scene.add(ribbon([[-HW, 0], [-HW / 2, 0], [0, 0], [HW / 2, 0], [HW, 0]], 0, N, new T.MeshStandardMaterial({ map: asphalt, roughness: .72, metalness: .05, envMapIntensity: .7 }), 13));
  const curb = canvasTex(8, 64, (g, w, h) => { g.fillStyle = '#e23a2e'; g.fillRect(0, 0, w, h / 2); g.fillStyle = '#f7f2ea'; g.fillRect(0, h / 2, w, h / 2); });
  const curbM = new T.MeshStandardMaterial({ map: curb, roughness: .6 });
  const turf = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#7f9646'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(60,95,30,.28)'; g.fillRect(0, 0, w, h / 2); for (let i = 0; i < 9000; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(60,90,30,.35)' : 'rgba(180,190,90,.3)'; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 4); } });
  const turfM = new T.MeshLambertMaterial({ map: turf });
  const wallC = canvasTex(64, 1024, (g, w, h) => {
    g.fillStyle = '#f4eee4'; g.fillRect(0, 0, w, h);
    ['#ff5a3c', '#12b5b0', '#ffb52e', '#2a3a8c'].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * h / 4, w, h / 8); });
    g.fillStyle = 'rgba(20,20,40,.55)'; for (let i = 0; i < 16; i++) g.fillRect(0, i * h / 16, w, 3); g.fillStyle = '#23263a'; g.fillRect(0, 0, 9, h); g.fillRect(w - 6, 0, 6, h);
  });  const wallM = new T.MeshStandardMaterial({ map: wallC, roughness: .55, side: T.DoubleSide });
  for (const s of [-1, 1]) {
    const o = a => s > 0 ? a : a.map(([x, y]) => [-x, y]).reverse();
    scene.add(ribbon(o([[HW - .02, .005], [HW + .5, .09], [HW + 1.15, .02]]), 0, N, curbM, 4));
    scene.add(ribbon(o([[HW + 1.1, -.02], [WALL + 1.2, 0], [WALL + 9, -3.2]]), 0, N, turfM, 14));
    scene.add(ribbon([[s * WALL, -.1], [s * WALL, .95]], 0, N, wallM, 32, { cast: true }));
    scene.add(ribbon([[s * WALL, .95], [s * (WALL + .45), .95]].sort((a, b) => a[0] - b[0]), 0, N, new T.MeshStandardMaterial({ color: 0xf4eee4, roughness: .6 }), 32));
    scene.add(ribbon([[s * (WALL + .45), .95], [s * (WALL + .45), -.6]], 0, N, new T.MeshStandardMaterial({ color: 0xb9b0a6, side: T.DoubleSide }), 32));
  }
  // 결승선
  const chk = canvasTex(256, 64, (g, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#15151c' : '#fafafa'; g.fillRect(i * 16, j * 16, 16, 16); } });
  const deco = o => ({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, ...o });
  const road = (w, d, s, lat, mat) => { const p = sample(s), m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2).rotateY(Math.PI), mat); m.position.copy(at(s, lat, .025)); m.rotation.order = 'YXZ'; m.rotation.y = p.h; m.rotation.x = -Math.atan(p.slope); m.receiveShadow = true; scene.add(m); return m; };
  road(HW * 2, 4, 0, 0, new T.MeshStandardMaterial(deco({ map: chk, roughness: .6 })));
  const gridM = new T.MeshStandardMaterial(deco({ color: 0xf3efe6, roughness: .7 }));
  for (let i = 0; i < 4; i++) road(2.6, .25, -7 - i * 7 + 2.7, i % 2 ? 3 : -3, gridM);

  // ---- 부스트 패드 ----
  const padT = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#063a48'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 22; for (let i = -1; i < 4; i++) { const y = i * 64 + 32; g.beginPath(); g.moveTo(14, y + 40); g.lineTo(w / 2, y); g.lineTo(w - 14, y + 40); g.stroke(); } });
  for (const p of PADS) road(4.2, 9, p.s, p.lat, new T.MeshBasicMaterial(deco({ map: padT, color: new T.Color(.25, 2.3, 2.9) })));
  W.anim.push(t => { padT.offset.y = -(t * 1.6) % 1; });

  // ---- 출발 게이트 ----
  {
    const g = new T.Group(), p = sample(0); g.position.set(p.x, p.y, p.z); g.rotation.y = p.h; scene.add(g);
    const parts = []; for (const x of [-1, 1]) { parts.push({ g: box(.7, 9, .7), m: mat4(x * 14.6, 4, 0), c: 0x23263a }, { g: box(1.5, .8, 1.5), m: mat4(x * 14.6, .3, 0), c: 0xff5a3c }); }
    parts.push({ g: box(30.6, 2.6, .8), m: mat4(0, 8.2, 0), c: 0x23263a }, { g: box(8.4, 1.1, .5), m: mat4(0, 6.3, 0), c: 0x101118 });
    const m = new T.Mesh(merge(parts), new T.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .3 })); m.castShadow = true; g.add(m);
    const tx = canvasTex(2048, 168, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#ff3d5a'); gr.addColorStop(.5, '#ff8a2b'); gr.addColorStop(1, '#ff3d5a'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      for (const x0 of [0, w - 256]) for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) { c.fillStyle = '#fff'; c.fillRect(x0 + i * 32, j * 28, 32, 28); }
      c.fillStyle = '#fff'; c.font = 'italic 900 122px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SUNSET GRAND PRIX', w / 2, h / 2 + 6, 1400);
    }, false);
    for (const s of [1, -1]) { const q = new T.Mesh(new T.PlaneGeometry(29.6, 2.4), new T.MeshBasicMaterial({ map: tx, color: 0xdddddd })); q.position.set(0, 8.2, s * .42); q.rotation.y = s > 0 ? 0 : Math.PI; g.add(q); }
    W.lamps = [0, 1, 2].map(i => { const l = new T.Mesh(new T.SphereGeometry(.42, 18, 12), new T.MeshBasicMaterial({ color: 0x220505 })); l.position.set((1 - i) * 2.3, 6.3, -.22); g.add(l); return l; });
  }

  // ---- 터널 ----
  {
    const i0 = Math.round(TUNNEL[0] / DS), i1 = Math.round(TUNNEL[1] / DS), arc = (r, h, n = 14) => Array.from({ length: n + 1 }, (_, k) => { const a = Math.PI * k / n; return [-Math.cos(a) * r, Math.sin(a) ** .75 * h - .4 + (k % n ? 0 : -.8)]; });
    scene.add(ribbon(arc(WALL + .9, 8.6), i0, i1, new T.MeshStandardMaterial({ color: 0x5d5a70, roughness: .55, side: T.DoubleSide, envMapIntensity: .35 }), 20, { cast: true }));
    scene.add(ribbon(arc(WALL + 2.2, 9.7), i0, i1, new T.MeshLambertMaterial({ color: 0xb7a08c, side: T.DoubleSide }), 20, { cast: true }));
    const strip = (lat, y, w, c) => scene.add(ribbon([[lat - w, y], [lat + w, y]], i0, i1, new T.MeshBasicMaterial({ color: c, side: T.DoubleSide }), 20));
    strip(-5, 7.05, .13, new T.Color(5, 2.6, 1)); strip(5, 7.05, .13, new T.Color(5, 2.6, 1));
    const ringG = r => { const g = new T.BufferGeometry(), a = arc(WALL + .7, 8.4, 28), b = arc(WALL + (r ? 3.2 : .45), r ? 10.8 : 8.1, 28), pos = [], idx = []; a.forEach((p, k) => pos.push(-p[0], p[1], 0, -b[k][0], b[k][1], 0)); for (let k = 0; k < 28; k++) { const q = k * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const place = (g, m, i) => { const p = P[i], o = new T.Mesh(g, m); o.position.set(p.x, p.y, p.z); o.rotation.y = p.h; scene.add(o); return o; };
    const neon = [new T.Color(.3, 2.6, 3.4), new T.Color(3.6, .5, 1.9)], rg = ringG(0);
    for (let i = i0 + 3, k = 0; i < i1; i += 6, k++) place(rg, new T.MeshBasicMaterial({ color: neon[k % 2], side: T.DoubleSide }), i);
    for (const [i, d] of [[i0, -.05], [i1, .05]]) place(ringG(1), new T.MeshStandardMaterial({ color: 0xf0e6d8, side: T.DoubleSide, roughness: .7 }), i).translateZ(d);
  }

  // ---- 코너 화살표 ----
  const arrow = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#1b1d2b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd23c'; g.lineWidth = 24; g.lineJoin = 'miter'; for (const x of [50, 120, 190]) { g.beginPath(); g.moveTo(x - 20, 18); g.lineTo(x + 24, h / 2); g.lineTo(x - 20, h - 18); g.stroke(); } }, false);
  const arrowM = new T.MeshStandardMaterial({ map: arrow, side: T.DoubleSide, roughness: .5, emissive: 0xffffff, emissiveMap: arrow, emissiveIntensity: .45 }), aG = new T.PlaneGeometry(4.4, 2.2);
  const inTunnel = (s, m = 0) => wrapS(s) > TUNNEL[0] - m && wrapS(s) < TUNNEL[1] + m;
  for (let i = 0; i < N; i += 5) {
    const p = P[i]; if (Math.abs(p.k) < 1 / 95 || inTunnel(i * DS, 4)) continue;
    const s = Math.sign(p.k), m = new T.Mesh(aG, arrowM); m.position.copy(at(i * DS, s * (WALL + 3), 2.1)); m.rotation.y = p.h + Math.PI - s * .5; m.scale.x = s > 0 ? -1 : 1; m.castShadow = true; scene.add(m);
  }

  // ---- 식생 ----
  const inst = (geo, mat, list, cast = true, tint = .16) => {
    const m = new T.InstancedMesh(geo, mat, list.length), c = new T.Color();
    list.forEach((q, i) => { m.setMatrixAt(i, q); m.setColorAt(i, c.setRGB(1 - R() * tint, 1 - R() * tint, 1 - R() * tint)); });
    m.castShadow = cast; m.computeBoundingSphere(); m.boundingSphere.radius += 1; scene.add(m); return m;
  };
  // 넓게 퍼진 인스턴스는 구역별로 나눠 화면·그림자 범위 밖이면 통째로 건너뛴다
  const scatter = (geo, mat, list, cast, tint) => {
    const cells = new Map();
    for (const q of list) { const k = Math.floor(q.elements[12] / 110) + ',' + Math.floor(q.elements[14] / 110); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(q); }
    for (const l of cells.values()) inst(geo, mat, l, cast, tint);
  };
  const sway = (mat, amt, base) => { mat.onBeforeCompile = s => { s.uniforms.time = W.time; s.vertexShader = 'uniform float time;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n#ifdef USE_INSTANCING\n{float q=max(position.y-${base.toFixed(2)},0.);transformed.x+=sin(time*1.7+instanceMatrix[3].x*.7+position.x*.5)*q*${amt};transformed.z+=cos(time*1.3+instanceMatrix[3].z*.6)*q*${amt};}\n#endif`); }; return mat; };
  const palmG = (() => {
    const parts = [], H = 8; let x = 0;
    for (let i = 0; i < 6; i++) { const nx = 1.5 * ((i + 1) / 6) ** 2, a = Math.atan2(nx - x, H / 6); parts.push({ g: new T.CylinderGeometry(.17 + (5 - i) * .025, .21 + (5 - i) * .03, H / 6 * 1.04, 7), m: mat4((x + nx) / 2, (i + .5) * H / 6, 0, 0, 0, -a), c: i % 2 ? 0x9a7350 : 0x86613f }); x = nx; }
    for (let f = 0; f < 11; f++) {
      const pos = [], idx = [], S = 7, len = 3.7 + (f % 3) * .4, up = f % 2 ? .75 : .25;
      for (let i = 0; i <= S; i++) { const t = i / S, r = len * t * (1 - .15 * t), y = up * 2.3 * t - 3.1 * t * t, w = .62 * Math.sin(Math.PI * Math.min(t * .86 + .1, 1)) ** .8; pos.push(r, y - w * .55, -w, r, y, 0, r, y - w * .55, w); }
      for (let i = 0; i < S; i++) for (const j of [0, 1]) { const a = i * 3 + j; idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      parts.push({ g, m: mat4(1.5, H + .05, 0, 0, f / 11 * Math.PI * 2 + (f % 2) * .2, 0), c: f % 2 ? 0x5f9a3a : 0x477f33 });
    }
    for (let i = 0; i < 4; i++) parts.push({ g: new T.IcosahedronGeometry(.22, 1), m: mat4(1.5 + Math.cos(i * 1.6) * .28, H - .25, Math.sin(i * 1.6) * .28), c: 0x6b4526 });
    return merge(parts);
  })();
  const treeG = merge([{ g: new T.CylinderGeometry(.22, .34, 3, 7), m: mat4(0, 1.5, 0), c: 0x6e4a33 }, { g: new T.IcosahedronGeometry(2.1, 1), m: mat4(0, 4.4, 0, 0, 0, 0, 1, .9, 1), c: 0x5d8c38 }, { g: new T.IcosahedronGeometry(1.5, 1), m: mat4(1.1, 5.6, .4, .5), c: 0x79a544 }, { g: new T.IcosahedronGeometry(1.35, 1), m: mat4(-1.1, 5.1, -.6, .2, 1), c: 0x4d7a34 }]);
  const pineG = merge([{ g: new T.CylinderGeometry(.18, .3, 2.4, 6), m: mat4(0, 1.2, 0), c: 0x5d4030 }, ...[0, 1, 2, 3].map(i => ({ g: new T.ConeGeometry(2.1 - i * .45, 2.7, 8), m: mat4(0, 2.6 + i * 1.45, 0, 0, i), c: [0x2f5f3a, 0x376b3f, 0x417744, 0x4f8449][i] }))]);
  const palms = [], trees = [], pines = [], rocks = [], tuft = [], flowers = [];
  for (let s = 0; s < L; s += 13) for (const e of [-1, 1]) { // 도로변 야자수 가로수
    if (inTunnel(s, 14) || (e < 0 && s > 8 && s < 125) || R() < .3 || BOARDS.some(b => s > L * b - 75 && s < L * b + 10) || s < 8 || s > L - 8) continue;
    if (sample(s).k * e > 1 / 105) continue; // 코너 화살표 자리는 비운다
    const lat = e * (WALL + 3.2 + R() * 2.5), p = at(s, lat), g = ground(p.x, p.z); if (g.d < WALL + 1.5) continue;
    palms.push(mat4(p.x, g.y - .3, p.z, 0, R() * 6.3, 0, .85 + R() * .4));
  }
  for (let k = 0; k < 5200; k++) {
    const x = -560 + R() * 1080, z = -480 + R() * 900, q = ground(x, z); if (q.d < 27 || q.y < 1.2) continue;
    const v = R(), n = noise(x * .02 + 40, z * .02); if (n < .42 && v > .2) continue;
    const m = s => mat4(x, q.y - .3, z, 0, R() * 6.3, 0, s);
    if (q.y < 5) { if (v < .35 && q.d > 28) palms.push(m(.8 + R() * .5)); } else if (v < .45) trees.push(m(.8 + R() * .8)); else if (v < .8) pines.push(m(.9 + R() * .9)); else if (v > .94) rocks.push(mat4(x, q.y, z, R() * 3, R() * 3, 0, .6 + R() * 2.2));
  }
  for (let k = 0; k < 7000; k++) {
    const s = R() * L, e = R() < .5 ? -1 : 1, lat = e * (HW + 1.7 + R() * (k % 3 ? 3.4 : 11)); if (Math.abs(Math.abs(lat) - WALL) < .7 || inTunnel(s, 2)) continue;
    const p = at(s, lat), out = Math.max(0, Math.abs(lat) - WALL - 1.2); (k % 9 ? tuft : flowers).push(mat4(p.x, p.y - out * .41 + (out > 1.9 ? out * .41 - .85 : 0), p.z, 0, R() * 6.3, 0, .6 + R() * .8));
  }
  scatter(palmG, sway(lam({ side: T.DoubleSide }), .018, 3), palms); scatter(treeG, sway(lam({ flatShading: true }), .012, 2), trees); scatter(pineG, sway(lam({ flatShading: true }), .008, 2), pines);
  scatter(new T.IcosahedronGeometry(1, 0).applyMatrix4(mat4(0, 0, 0, 0, 0, 0, 1.2, .8, 1)), new T.MeshLambertMaterial({ color: 0x9c8574, flatShading: true }), rocks);
  const blade = c => { const pos = [], n = []; for (let i = 0; i < 6; i++) { const a = i * 1.05, r = .14, x = Math.cos(a) * r, z = Math.sin(a) * r, w = .045; pos.push(x - Math.sin(a) * w, 0, z + Math.cos(a) * w, x + Math.sin(a) * w, 0, z - Math.cos(a) * w, x * 2.6, .26 + (i % 3) * .08, z * 2.6); const q = pos.slice(-9); pos.push(q[3], q[4], q[5], q[0], q[1], q[2], q[6], q[7], q[8]); for (let j = 0; j < 6; j++) n.push(0, 1, 0); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return { g, c }; };
  const gm = lam();
  scatter(merge([blade(0x7f9f3c)]), sway(gm, .25, 0), tuft, false, .3);
  const fl = [0, 1, 2, 3].map(i => ({ g: new T.IcosahedronGeometry(.09, 0), m: mat4(Math.cos(i * 1.9) * .25, .35 + (i % 2) * .12, Math.sin(i * 1.9) * .25), c: [0xff6f91, 0xffc93c, 0xffffff, 0xff8f4a][i] }));
  scatter(merge([blade(0x7f9f3c), ...fl]), gm, flowers, false, .2);

  // ---- 관중석 ----
  {
    const crowd = [[], [], [], []], parts = [];
    for (let b = 0; b < 3; b++) {
      const s = 30 + b * 34, p = sample(s), M = new T.Matrix4().compose(at(s, -(WALL + 2.5)), new T.Quaternion().setFromEuler(new T.Euler(0, p.h, 0)), new T.Vector3(1, 1, 1));
      const add = (g, m, c) => parts.push({ g, m: M.clone().multiply(m), c }); // 로컬 +x = 트랙 바깥(왼쪽)
      for (let r = 0; r < 7; r++) { add(box(1.3, 1 + r * .75 + 3, 30), mat4(r * 1.3 + .65, (1 + r * .75 - 3) / 2, 0), r % 2 ? 0xd9d2c8 : 0xc4bcb2); for (let q = 0; q < 34; q++) if (R() < .82) crowd[Math.floor(R() * 4)].push(M.clone().multiply(mat4(r * 1.3 + .6, 1 + r * .75 + .5, -14.2 + q * .86 + R() * .2, 0, R() * .6 - .3, 0, .9 + R() * .2))); }
      add(box(11.5, .25, 31), mat4(5, 9.6, 0, 0, 0, .12), 0xff5a3c); for (const z of [-14, 0, 14]) add(box(.3, 12, .3), mat4(9.6, 4, z), 0x23263a);
    }
    const m = new T.Mesh(merge(parts), lam()); m.castShadow = m.receiveShadow = true; scene.add(m);
    const pg = merge([{ g: box(.46, .75, .34), m: mat4(0, .3, 0) }, { g: new T.IcosahedronGeometry(.18, 1), m: mat4(0, .85, 0), c: 0xe0a983 }]);
    const cs = [0xff5a3c, 0x12b5b0, 0xffb52e, 0xf6f1e8, 0x3f58c9, 0xe8478b], col = new T.Color();
    crowd.forEach((l, i) => { const im = inst(pg, lam(), l, false); l.forEach((_, k) => im.setColorAt(k, col.set(cs[k % 6]))); W.anim.push(t => { im.position.y = Math.abs(Math.sin(t * 5 + i * 1.7)) * .22; }); });
    // 깃발
    const fg = new T.PlaneGeometry(1.1, 4.2, 1, 1).translate(.6, 4.6, 0), cols = [0xff5a3c, 0x12b5b0, 0xffb52e];
    const poles = [], fl = [[], [], []]; for (let i = 0; i < 26; i++) { const s = i < 13 ? 12 + i * 10 : L - (i - 12) * 9, p = at(s, WALL + 1.6), h = sample(s).h; poles.push(mat4(p.x, p.y + 3.2, p.z)); fl[i % 3].push(mat4(p.x, p.y, p.z, 0, h + Math.PI, 0)); }
    inst(new T.CylinderGeometry(.05, .05, 7.4, 6), new T.MeshLambertMaterial({ color: 0xeeeeee }), poles);
    fl.forEach((l, i) => inst(fg, new T.MeshLambertMaterial({ color: cols[i], side: T.DoubleSide, emissive: cols[i], emissiveIntensity: .25 }), l, true, 0));
  }

  // ---- 광고판 ----
  [['NITRO COLA', '#ff3d5a', '#fff'], ['HANGANG TYRES', '#ffc42e', '#1b1d2b'], ['MOONWAVE FM', '#3a2a8c', '#7ff4ef'], ['VOLT ENERGY', '#0f8f8c', '#fff']].forEach(([t, bg, fg], i) => {
    const s = L * BOARDS[i], p = sample(s), e = p.k > 0 ? 1 : -1, q = at(s, e * (WALL + 7), 0), y = ground(q.x, q.z).y;
    const tx = canvasTex(1024, 320, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.14)'; for (let k = -2; k < 9; k++) { g.beginPath(); g.moveTo(k * 150, h); g.lineTo(k * 150 + 60, h); g.lineTo(k * 150 + 260, 0); g.lineTo(k * 150 + 200, 0); g.fill(); } g.fillStyle = fg; g.font = 'italic 900 128px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 6, w - 90); }, false);
    const grp = new T.Group(); grp.position.set(q.x, y, q.z); grp.rotation.y = p.h + Math.PI - e * .45; scene.add(grp);
    const f = new T.Mesh(merge([{ g: box(13.6, 4.6, .4), m: mat4(0, 7.5, -.25), c: 0x23263a }, { g: box(.5, 7, .5), m: mat4(-4.5, 2.4, -.3), c: 0x55586a }, { g: box(.5, 7, .5), m: mat4(4.5, 2.4, -.3), c: 0x55586a }]), lam()); f.castShadow = true; grp.add(f);
    const b = new T.Mesh(new T.PlaneGeometry(13, 4.06), new T.MeshBasicMaterial({ map: tx, color: 0xcfcfcf })); b.position.set(0, 7.5, 0); grp.add(b);
  });

  // ---- 열기구 ----
  for (let i = 0; i < 7; i++) {
    const prof = []; for (let k = 0; k <= 14; k++) { const a = k / 14 * Math.PI; prof.push(new T.Vector2(Math.max(.01, Math.sin(a) * 9 * (1 - .28 * Math.max(0, -Math.cos(a) * -1 * -1))), -Math.cos(a) * 10)); }
    const g = new T.LatheGeometry(prof, 24).toNonIndexed(), n = g.attributes.position.count, col = new Float32Array(n * 3), c1 = new T.Color([0xff4d4d, 0x12b5b0, 0xffb52e, 0xe8478b, 0x3f58c9, 0xff7a2e, 0x7bc043][i]), c2 = new T.Color(0xfff3e0);
    for (let t = 0; t < n; t += 3) { let a = 0, y = 0; const v = [0, 1, 2].map(k => [g.attributes.position.getX(t + k), g.attributes.position.getZ(t + k)]); const mx = v.reduce((s, q) => s + q[0], 0), mz = v.reduce((s, q) => s + q[1], 0); a = Math.floor((Math.atan2(mz, mx) + Math.PI) / (Math.PI * 2) * 12 + 1e-4) % 2; const c = a ? c1 : c2; for (let k = 0; k < 3; k++) col.set([c.r, c.g, c.b], (t + k) * 3); }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); const o = new T.Group(); o.add(new T.Mesh(g, lam({ side: T.DoubleSide, emissive: 0x442211 })), new T.Mesh(box(2.4, 1.8, 2.4).translate(0, -13.5, 0), new T.MeshLambertMaterial({ color: 0x7a5230 })));
    const s = L * (i + .35) / 7, e = i % 2 ? 1 : -1, p = at(s, e * (85 + R() * 60), 58 + R() * 40); o.position.copy(p); scene.add(o); W.anim.push(t => { o.position.y = p.y + Math.sin(t * .3 + i) * 4; o.rotation.y = t * .05 + i; });
  }

  // ---- 원경 산과 요트 ----
  {
    const pos = [], idx = [], A = 220, B = 14, sa = Math.atan2(SUN.z, SUN.x);
    for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) {
      const a = (i % A) / A * Math.PI * 2, r = 1050 + j * 90 + (noise(i * .9, j * 1.7) - .5) * 60, x = Math.cos(a) * r, z = Math.sin(a) * r, t = j / B;
      const n = noise(x * .0032 + 9, z * .0032) * .6 + (1 - Math.abs(noise(x * .009, z * .009 + 5) * 2 - 1)) * .4 + (noise(x * .03, z * .03) - .5) * .14;
      const open = 1 - smooth(.35, .8, Math.cos(a - sa)); // 해가 지는 쪽은 수평선을 비워 둔다
      pos.push(x, Math.max(0, n - .22) * 460 * Math.sin(Math.PI * Math.min(1, t * .75 + .05)) * open - 14, z);
    }
    for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = i * (B + 1) + j, b = a + B + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    scene.add(new T.Mesh(g, new T.MeshLambertMaterial({ color: 0x66695a, flatShading: true, side: T.DoubleSide })));
    const sail = (() => { const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(4.5, 0); s.lineTo(0, 12); return new T.ShapeGeometry(s); })();
    const yg = merge([{ g: box(9, 1.6, 2.6), m: mat4(0, .4, 0), c: 0xfafafa }, { g: sail, m: mat4(.3, 1.8, 0), c: 0xffffff }, { g: sail, m: mat4(-.3, 1.8, 0, 0, Math.PI, 0, .75), c: 0xff8a5c }]), ym = lam({ side: T.DoubleSide, emissive: 0x332a22 });
    for (let i = 0; i < 12; i++) { const a = .1 + i * .13 + R() * .1, r = 640 + R() * 380, m = new T.Mesh(yg, ym); m.position.set(Math.cos(a) * r - 40, -.8, Math.sin(a) * r); m.rotation.y = R() * 6; scene.add(m); W.anim.push(t => { m.rotation.z = Math.sin(t * .8 + i) * .05; }); }
  }
  return W;
}
