import * as THREE from './lib/three.module.js';
import { ROAD, WALL, N, DS, LEN, VMAX, pts, tan, nrm, curv, line, prof, at, mod, clamp, lerp, smooth, wrapAng } from './track.js';
import { buildWorld, makeSky, SUN, FOG } from './world.js';
import { makeCar } from './car.js';
import { makePost, makeParticles, makeSkids } from './fx.js';
import { startAudio, engine, beep, burst, toggleMute } from './audio.js';

const DEBUG = true, BOT = true;
const LAPS = 3, EDGE = WALL - 1.05;
const $ = id => document.getElementById(id);

// ── 렌더러
const renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(FOG, 180, 2400);
const camera = new THREE.PerspectiveCamera(62, 1, .3, 6000);
{
  const s = new THREE.Scene(); s.add(makeSky(true));
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(s, 0, .1, 100).texture;
}
scene.add(new THREE.HemisphereLight(0xaab4ff, 0xc08a70, 2.5));
const sun = new THREE.DirectionalLight(0xffd0a0, 6);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .06;
Object.assign(sun.shadow.camera, { left: -62, right: 62, top: 62, bottom: -62, near: 10, far: 330 });
scene.add(sun, sun.target);

const world = buildWorld(scene);
const post = makePost(renderer), parts = makeParticles(scene), skids = makeSkids(scene);

const BASE_PR = Math.min(window.devicePixelRatio || 1, 2);
let quality = 1;
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(BASE_PR * quality); renderer.setSize(w, h, false);
  const b = renderer.getDrawingBufferSize(new THREE.Vector2()); post.size(b.x, b.y);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ── 노면 안내 화살표: 파랑은 그대로, 빨강은 감속
const GN = 13, GSTEP = 8;
const guide = (() => {
  const s = new THREE.Shape(); s.moveTo(-1, -.55); s.lineTo(0, .35); s.lineTo(1, -.55); s.lineTo(1, -.05); s.lineTo(0, .85); s.lineTo(-1, -.05);
  const g = new THREE.ShapeGeometry(s).rotateX(Math.PI / 2); // +z가 앞
  const o = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ transparent: true, opacity: .55, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }), GN);
  o.frustumCulled = false; for (let i = 0; i < GN; i++) o.setColorAt(i, new THREE.Color(1, 1, 1)); scene.add(o); return o;
})();

// ── 차
const ROSTER = [['나', 0xff3a1e, 0], ['한파도', 0x1487e0, .985], ['노을', 0xffb300, .955], ['보라돌', 0x8a3ff0, .925]];
const cars = ROSTER.map(([name, color, skill], i) => {
  const m = makeCar(color); scene.add(m.root);
  return { i, name, skill, css: '#' + new THREE.Color(color).getHexString(), m, me: i === 0 };
});
const me = cars[0];
const GRID = [3, 0, 1, 2]; // 플레이어는 맨 뒤에서 출발해 추월한다

let state, clock, raceT, bigTxt, toastT, wrongT, shake, flash, camYaw, camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), fov, best, lastLapAt, orbit;
const tmp = {}, keys = {};

function reset() {
  state = 'count'; clock = 0; raceT = 0; bigTxt = ''; toastT = 0; wrongT = 0; shake = 0; flash = 0; fov = 58; best = Infinity; lastLapAt = 0; orbit = 0;
  cars.forEach((c, i) => {
    const s = -7 - GRID[i] * 7.5, lat = GRID[i] % 2 ? -3 : 3, p = at(s, lat, {});
    Object.assign(c, { prog: s, lat, x: p.x, z: p.z, y: p.y, yaw: p.yaw, dir: p.yaw, v: 0, steer: 0, idx: p.i, auto: !c.me, slip: 0, latV: 0, roll: 0, pitch: 0, spin: 0,
      brake: false, drift: 0, charge: 0, boost: 0, draft: 0, grass: 0, done: 0, side: 0, sideT: 0, hitT: 0, padT: 0, vPrev: 0, lapDone: 0 });
  });
  camYaw = me.yaw;
  skids.clear(); parts.clear(); $('result').classList.remove('on'); $('toast').style.opacity = 0; $('help').style.opacity = 1; setBig('');
}
function setBig(t, col = '#fff8ee') { if (bigTxt === t) return; bigTxt = t; const e = $('big'); e.textContent = t; e.style.color = col; e.classList.remove('pop'); void e.offsetWidth; if (t) e.classList.add('pop'); }
function toast(t, col = '#ffd166', d = 1.3) { const e = $('toast'); e.textContent = t; e.style.color = col; e.style.opacity = 1; toastT = d; }

const GAMEKEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
addEventListener('keydown', e => {
  startAudio();
  if (GAMEKEYS.includes(e.key)) { keys[e.key] = true; e.preventDefault(); }
  if (e.repeat || e.metaKey || e.ctrlKey) return;
  if (e.code === 'KeyR' || e.key === 'r' || e.key === 'R') reset();
  if (e.code === 'KeyM' || e.key === 'm') toast(toggleMute() ? '소리 끔' : '소리 켬', '#fff8ee');
});
addEventListener('keyup', e => { if (GAMEKEYS.includes(e.key)) keys[e.key] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

// ── 플레이어 물리
function locate(c) {
  let b = 1e9, bi = c.idx;
  for (let j = -14; j <= 14; j++) { const i = mod(c.idx + j), d = (pts[i].x - c.x) ** 2 + (pts[i].z - c.z) ** 2; if (d < b) { b = d; bi = i; } }
  c.idx = bi;
  const dx = c.x - pts[bi].x, dz = c.z - pts[bi].z;
  const s = bi * DS + dx * tan[bi].x + dz * tan[bi].z;
  c.lat = dx * nrm[bi].x + dz * nrm[bi].z;
  let d = s - mod(c.prog, LEN); if (d > LEN / 2) d -= LEN; if (d < -LEN / 2) d += LEN;
  c.prog += d;
}

function drive(c, h) {
  const up = keys.ArrowUp, dn = keys.ArrowDown, inp = (keys.ArrowLeft ? 1 : 0) - (keys.ArrowRight ? 1 : 0);
  const p = at(c.prog, 0, tmp), off = wrapAng(p.yaw - c.yaw), fwd = Math.abs(off) < 1.3;
  c.steer += (inp - c.steer) * (1 - Math.exp(-h * (inp === 0 ? 11 : 7.5)));

  // 드리프트: 조향 중 브레이크를 톡 치면 시작, 조향을 풀거나 반대로 꺾으면 끝
  if (!c.drift && dn && inp && c.v > 24) { c.drift = inp; c.charge = 0; }
  if (c.drift && (inp !== c.drift || c.v < 17)) {
    if (c.charge > .35) { c.boost = Math.max(c.boost, .5 + c.charge * 1.1); toast('드리프트 부스트!', '#5fe3ff'); burst('boost'); }
    c.drift = 0; c.charge = 0;
  }
  if (c.drift) c.charge = Math.min(1, c.charge + h * .75);

  // 속도
  c.boost = Math.max(0, c.boost - h);
  c.grass = Math.abs(c.lat) > ROAD + 1.5 ? 1 : 0;
  const top = VMAX + (c.boost ? 15 : 0) + c.draft * 5;
  if (c.boost) c.v += 26 * h * (c.v < top ? 1 : 0);
  if (dn && !(c.drift && up)) { if (c.v > .5) c.v = Math.max(0, c.v - (c.drift ? 14 : 40) * h); else c.v = Math.max(-9, c.v - 12 * h); }
  else if (up) { if (c.v < top) c.v += (c.v < 0 ? 40 : 21 * (1 - (Math.max(c.v, 0) / (top + 6)) ** 1.7)) * h; }
  else c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 6 * h);
  if (c.v > top) c.v -= (c.v - top) * 1.6 * h;
  if (c.grass && c.v > 34 && !c.boost) c.v -= (c.v - 34) * 1.1 * h;
  c.v -= Math.abs(c.slip) * Math.max(c.v - 30, 0) * (c.drift ? .22 : .5) * h;

  // 조향. 도로 곡률을 일부 미리 더해 초보자도 코너를 따라가기 쉽다
  const a = Math.abs(c.v), rate = Math.min(a / 9, lerp(1.55, 1.0, smooth(18, 72, a)));
  let w = c.steer * rate * (c.drift ? 1.28 : 1) * (c.v < 0 ? -1 : 1);
  if (fwd && c.v > 5) { w += p.k * c.v * .5; if (!inp) w += clamp(off, -.5, .5) * 2.2; }
  c.yaw += w * h;
  const grip = c.drift ? 2.6 : 7;
  c.dir += wrapAng(c.yaw - c.dir) * (1 - Math.exp(-grip * h)) + (fwd && c.v > 5 ? p.k * c.v * .5 * h * (c.drift ? .5 : .8) : 0);
  c.slip = wrapAng(c.yaw - c.dir);
  c.x += Math.sin(c.dir) * c.v * h; c.z += Math.cos(c.dir) * c.v * h;
  locate(c);

  // 벽: 부드럽게 밀어내고 진행 방향으로 돌려 준다
  if (Math.abs(c.lat) > EDGE) {
    const sd = Math.sign(c.lat), q = at(c.prog, sd * EDGE, tmp), rel = wrapAng(c.dir - q.yaw), into = Math.sin(rel) * sd * c.v;
    c.x = q.x; c.z = q.z; c.lat = sd * EDGE;
    if (into > 0) {
      const ahead = Math.cos(rel) >= 0;
      c.dir = ahead ? q.yaw - sd * .03 : q.yaw + Math.PI + sd * .03;
      if (into > 3) { c.v *= 1 - clamp(into / 70, .02, .4); shake = Math.max(shake, clamp(into / 22, .15, 1)); burst('hit'); c.drift = 0; c.charge = 0; }
      if (ahead) c.yaw = q.yaw + wrapAng(c.yaw - q.yaw) * .35;
      for (let i = 0; i < 6; i++) parts.spawn(c.x + nrm[c.idx].x * sd, c.y + .5, c.z + nrm[c.idx].z * sd, Math.sin(c.dir) * c.v * .6 + (Math.random() - .5) * 8, Math.random() * 6, Math.cos(c.dir) * c.v * .6 + (Math.random() - .5) * 8, .45, .16, 0, 14, 6, 3, .8, 1, true);
    }
    c.v -= c.v * .25 * h;
  }

  // 부스트 패드
  c.padT -= h;
  const sm = mod(c.prog, LEN);
  if (c.padT <= 0) for (const pd of world.pads) if (sm > pd.s - 1 && sm < pd.s + 13 && Math.abs(c.lat - pd.lat) < 2.9) { c.boost = Math.max(c.boost, 1.3); c.padT = 1; flash = 1; toast('부스트!', '#5fe3ff'); burst('boost'); }

  // 슬립스트림
  let dr = 0;
  for (const o of cars) if (o !== c) { const g = o.prog - c.prog; if (g > 4 && g < 30 && Math.abs(o.lat - c.lat) < 2.2) dr = 1; }
  c.draft += (dr - c.draft) * h * 2; if (dr && up && c.v > 30) c.v += 3.5 * h;

  // 반대로 달리면 잠시 뒤 바로 세워 준다
  wrongT = !fwd && Math.abs(wrapAng(p.yaw - c.yaw)) > 1.8 ? wrongT + h : 0;
  if (wrongT > .6) toast('반대 방향이에요', '#ff5a3c', .3);
  if (wrongT > 2.2) { const q = at(c.prog, clamp(c.lat, -5, 5), tmp); Object.assign(c, { x: q.x, z: q.z, yaw: q.yaw, dir: q.yaw, v: 12, drift: 0 }); wrongT = 0; }
  const e = at(c.prog, 0, tmp); c.y = e.y;
  c.brake = !!dn;
}

// ── 상대 차 (결승선을 지난 플레이어도 이것으로 달린다)
function autopilot(c, h) {
  const p = at(c.prog, 0, tmp), i = p.i;
  let v = prof[i] * (c.me ? .7 : c.skill);
  if (!c.me && !me.done) { const gap = me.prog - c.prog; v *= 1 + clamp(gap / 550, -.24, .09); }
  if (c.done && !c.me) v *= .75;
  // 앞이 막히면 옆으로 비켜 추월한다
  c.sideT -= h;
  let block = null, bg = 22;
  for (const o of cars) if (o !== c) { const g = o.prog - c.prog; if (g > 0 && g < bg && Math.abs(o.lat - c.lat) < 2.7) { bg = g; block = o; } }
  if (block && c.sideT <= 0) { c.side = block.lat > 0 ? block.lat - 3.6 : block.lat + 3.6; c.sideT = 1.4; }
  if (block && bg < 7) v = Math.min(v, block.v * .97);
  const want = clamp(c.sideT > 0 ? c.side : line[i] * .8 + (c.i - 2) * 1.5, -6.4, 6.4);
  const a = v > c.v ? 19 * (1 - (c.v / (VMAX + 6)) ** 1.7) : -30; c.brake = v < c.v - 2;
  c.v = a > 0 ? Math.min(v, c.v + a * h) : Math.max(v, c.v + a * h);
  const lv = clamp((want - c.lat) * 1.3, -5.5, 5.5) * clamp(c.v / 20, 0, 1);
  c.latV += (lv - c.latV) * Math.min(1, h * 4);
  c.lat = clamp(c.lat + c.latV * h, -EDGE, EDGE);
  c.prog += c.v * h / (1 - p.k * c.lat);
  const q = at(c.prog, c.lat, tmp); c.x = q.x; c.z = q.z; c.y = q.y; c.idx = q.i;
  c.slip = clamp(q.k * c.v * .11, -.16, .16);
  c.dir = q.yaw + Math.atan2(c.latV, Math.max(c.v, 8));
  c.yaw += wrapAng(c.dir + c.slip - c.yaw) * Math.min(1, h * 8);
  c.steer += (clamp(q.k * 40, -1, 1) - c.steer) * Math.min(1, h * 6);
}

function shove(c, ds, dl) {
  if (c.auto) { c.prog += ds; c.lat = clamp(c.lat + dl, -EDGE, EDGE); }
  else { c.x += tan[c.idx].x * ds + nrm[c.idx].x * dl; c.z += tan[c.idx].z * ds + nrm[c.idx].z * dl; locate(c); }
}
function collide() {
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
    const a = cars[i], b = cars[j]; let ds = mod(a.prog - b.prog, LEN); if (ds > LEN / 2) ds -= LEN;
    const dl = a.lat - b.lat, ps = 4.6 - Math.abs(ds), pl = 2.1 - Math.abs(dl);
    if (ps <= 0 || pl <= 0) continue;
    const hard = Math.abs(a.v - b.v);
    if (pl < ps) { const s = Math.sign(dl) || 1; shove(a, 0, s * pl * .5); shove(b, 0, -s * pl * .5); if (a.auto) a.latV = s * 2.5; if (b.auto) b.latV = -s * 2.5; if (!a.auto) a.v *= .998; }
    else { const f = ds > 0 ? a : b, r = f === a ? b : a; shove(f, ps * .5, 0); shove(r, -ps * .5, 0); if (r.v > f.v) { const m = (r.v + f.v) / 2; r.v = m - 1; f.v = m + 2; } }
    if (a.me && a.hitT <= 0 && !a.done) { a.hitT = .5; burst('hit'); shake = Math.max(shake, clamp(hard / 25, .15, .7)); const n = nrm[a.idx], s = -Math.sign(dl); for (let k = 0; k < 10; k++) parts.spawn(a.x + n.x * s, a.y + .5, a.z + n.z * s, tan[a.idx].x * a.v * .8 + (Math.random() - .5) * 9, Math.random() * 5, tan[a.idx].z * a.v * .8 + (Math.random() - .5) * 9, .4, .14, 0, 14, 6, 3, .8, 1, true); }
  }
}

const ranking = () => [...cars].sort((a, b) => (a.done && b.done) ? a.done - b.done : a.done ? -1 : b.done ? 1 : b.prog - a.prog);
const fmt = t => { const c = Math.floor(t * 100 + 1e-6); return `${Math.floor(c / 6000)}:${String(Math.floor(c / 100) % 60).padStart(2, '0')}.${String(c % 100).padStart(2, '0')}`; };

function lapCheck(c, before) {
  const a = Math.floor(before / LEN), b = Math.floor(c.prog / LEN);
  if (b <= a || b < 1 || c.done) return;
  if (b <= (c.lapDone)) return;
  c.lapDone = b;
  const t = raceT - (c.prog - b * LEN) / Math.max(c.v, 1);
  if (c.me) { best = Math.min(best, t - lastLapAt); lastLapAt = t; }
  if (b >= LAPS) { c.done = t; if (c.me) finish(); }
  else if (c.me) { toast(b === LAPS - 1 ? '마지막 바퀴!' : `${b + 1}바퀴째`, '#ffd166', 2); beep(880, .3); }
}
function finish() {
  state = 'done'; me.auto = true; me.drift = 0; me.boost = 0; me.latV = 0; setBig('');
  const rows = ranking(), pos = rows.indexOf(me) + 1;
  // 아직 달리는 차는 남은 거리로 도착 시간을 추정한다
  const times = rows.map(c => c.done || raceT + (LAPS * LEN - c.prog) / (54 * c.skill));
  let rec = null; try { rec = +localStorage.getItem('sunsetgp') || null; if (!rec || me.done < rec) localStorage.setItem('sunsetgp', me.done); } catch { /* 저장소를 못 쓰면 기록만 생략 */ }
  $('result').innerHTML = `<h1>${pos === 1 ? '우승!' : pos + '위로 완주'}</h1><p>${rec && me.done >= rec ? '내 최고 기록 ' + fmt(rec) : '새 최고 기록!'} · 가장 빠른 바퀴 ${fmt(best)}</p><table>` +
    rows.map((c, i) => `<tr class="${c.me ? 'me' : ''}"><td>${i + 1}위</td><td>${c.name}</td><td>${fmt(times[i])}</td></tr>`).join('') + '</table><p>R 키를 누르면 다시 달려요</p>';
  $('result').classList.add('on');
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, .35), i * 130));
  confetti();
}
function confetti() {
  const cs = [[1, .3, .2], [1, .8, .3], [.3, .9, 1], [1, 1, .95], [.7, .4, 1]];
  for (let i = 0; i < 260; i++) { const p = at(me.prog + 5 + Math.random() * 45, (Math.random() - .5) * 22, tmp), c = cs[i % 5]; parts.spawn(p.x, p.y + 4 + Math.random() * 10, p.z, (Math.random() - .5) * 5, 2 + Math.random() * 4, (Math.random() - .5) * 5, 3 + Math.random() * 2, .3, 0, 2.2, ...c, 1, false); }
}

function simulate(h) {
  clock += h;
  if (state === 'count') { if (clock >= 3) { state = 'race'; setBig('출발!', '#5fe3ff'); beep(1047, .5); } else return; }
  raceT += h;
  for (const c of cars) { const b = c.prog; c.hitT -= h; if (c.auto) autopilot(c, h); else drive(c, h); lapCheck(c, b); }
  collide();
}

// ── 화면 갱신
function pose(c, dt) {
  const p = at(c.prog, 0, tmp), acc = dt > 0 ? (c.v - c.vPrev) / dt : 0; c.vPrev = c.v;
  const r = c.m.root, k = Math.min(1, dt * 8);
  r.position.set(c.x, c.y + (c.grass ? Math.random() * .04 : 0), c.z);
  r.rotation.y = c.yaw; r.rotation.x = -Math.atan(p.slope * Math.cos(c.yaw - p.yaw));
  c.roll += (clamp(c.steer * c.v * .0016 + c.slip * .12, -.11, .11) - c.roll) * k; c.pitch += (clamp(-acc * .0016, -.035, .05) - c.pitch) * k;
  c.m.body.rotation.set(c.pitch, 0, c.roll);
  c.spin += c.v * dt / .37;
  c.m.wheels.forEach(w => { w.w.rotation.x = c.spin; if (w.front) w.h.rotation.y = clamp(c.steer * .38 - (c.drift ? c.slip * .9 : 0), -.5, .5); });
  c.m.tail.material.color.setScalar(c.brake && state !== 'count' ? 7 : 1.6);
  c.m.flame.visible = c.boost > 0; if (c.boost) c.m.flame.scale.set(1, 1, 1 + Math.random() * .12);
  // 연기, 흙먼지, 타이어 자국
  const sliding = Math.abs(c.slip) > .24 && c.v > 14 || (c.me && c.brake && !c.auto && c.v > 22);
  const f = { x: Math.sin(c.yaw), z: Math.cos(c.yaw) };
  for (const s of [1, -1]) {
    const x = c.x - f.x * 1.38 + f.z * s * .92, z = c.z - f.z * 1.38 - f.x * s * .92;
    if (sliding && !c.grass) { skids.mark(c.i + ':' + s, x, c.y + .03, z, f.z, -f.x); if (Math.random() < dt * 55) parts.spawn(x, c.y + .25, z, Math.sin(c.dir) * c.v * .25 + Math.random() - .5, .8 + Math.random(), Math.cos(c.dir) * c.v * .25 + Math.random() - .5, .75, .7, 3.2, -.4, 1.0, .82, .78, .3, false); }
    else skids.lift(c.i + ':' + s);
    if (c.grass && c.v > 10 && Math.random() < dt * 45) parts.spawn(x, c.y + .2, z, Math.sin(c.dir) * c.v * .3 + Math.random() * 2 - 1, 1.5 + Math.random() * 2, Math.cos(c.dir) * c.v * .3 + Math.random() * 2 - 1, .6, .5, 2.4, 4, .62, .48, .24, .45, false);
  }
}

const V = new THREE.Vector3(), dummy = new THREE.Object3D(), cBlue = new THREE.Color(.25, 1.5, 1.9), cRed = new THREE.Color(3.2, .35, .15), cYel = new THREE.Color(2.4, 1.4, .25), cc = new THREE.Color();
function view(dt) {
  // 진행 방향을 따라가는 추격 카메라
  const target = me.dir + me.slip * .35, k = 1 - Math.exp(-dt * 6.5);
  camYaw += wrapAng(target - camYaw) * k;
  let yawC = camYaw, dist = 6.3 + clamp(me.v, 0, 90) * .012 + (me.boost ? .6 : 0), hgt = 2.35, look = 7, lh = 1.05, want = 60 + clamp(me.v / VMAX, 0, 1) * 15 + (me.boost ? 9 : 0);
  if (state === 'count') { const t = 1 - smooth(0, 2.7, clock); yawC += t * 2.75; dist += t * 1.2; hgt -= t * 1.25; look *= 1 - t; lh -= t * .35; want -= t * 12; }
  if (state === 'done') { orbit += dt; const t = smooth(0, 2, orbit); yawC += t * (2.4 + orbit * .16); dist += t * 1.6; hgt -= t * .9; look *= 1 - t; want = lerp(want, 55, t); }
  fov += (want - fov) * Math.min(1, dt * 5);
  const slopeY = at(me.prog, 0, tmp).slope;
  camPos.set(me.x - Math.sin(yawC) * dist, me.y + hgt - (state === 'race' ? slopeY * dist * .8 : 0), me.z - Math.cos(yawC) * dist);
  camLook.set(me.x + Math.sin(yawC) * look, me.y + lh + (state === 'race' ? slopeY * look : 0), me.z + Math.cos(yawC) * look);
  shake = Math.max(0, shake - dt * 2.6);
  const sh = shake * shake * .32 + (me.boost ? .018 : 0) + (me.grass ? .025 : 0), j = () => (Math.random() - .5) * sh;
  camera.position.set(camPos.x + j(), camPos.y + j(), camPos.z + j());
  camera.lookAt(camLook); if (state === 'race') camera.rotateZ(clamp(me.steer * me.v * .0005, -.035, .035));
  camera.fov = fov; camera.updateProjectionMatrix();
  world.sky.position.copy(camera.position);

  // 그림자 영역은 텍셀 단위로 옮겨 떨림을 막는다
  const f = 28, sx = Math.round((me.x + Math.sin(camYaw) * f) / 2) * 2, sz = Math.round((me.z + Math.cos(camYaw) * f) / 2) * 2, sy = Math.round(me.y / 2) * 2;
  sun.target.position.set(sx, sy, sz); sun.position.copy(SUN).multiplyScalar(160).add(sun.target.position);

  // 안내 화살표
  guide.visible = state !== 'done';
  const s0 = Math.ceil((me.prog + 9) / GSTEP);
  for (let i = 0; i < GN; i++) {
    const s = (s0 + i) * GSTEP, idx = mod(Math.round(s / DS)), p = at(s, line[idx] * .8, tmp), d = s - me.prog;
    dummy.position.set(p.x, p.y + .045, p.z); dummy.rotation.set(-Math.atan(p.slope), p.yaw, 0, 'YXZ'); dummy.scale.setScalar(.95 * smooth(8, 16, d) * smooth(GN * GSTEP + 9, GN * GSTEP - 20, d) + .001);
    dummy.updateMatrix(); guide.setMatrixAt(i, dummy.matrix);
    const over = Math.sqrt(Math.max(0, me.v * me.v - 2 * 30 * d)) - prof[idx] * 1.03;
    if (over > 4) cc.copy(cRed); else if (over > 0) cc.copy(cYel); else cc.copy(cBlue);
    guide.setColorAt(i, cc);
  }
  guide.instanceMatrix.needsUpdate = guide.instanceColor.needsUpdate = true;

  flash = Math.max(0, flash - dt * 2);
  post.u.uBlur.value = state === 'race' ? clamp((me.v - 35) / 50, 0, 1) * .07 + (me.boost ? .07 : 0) : 0;
  post.u.uFlash.value = flash; post.u.uTime.value = clock % 10;
  parts.scale.value = renderer.domElement.height / (2 * Math.tan(fov * Math.PI / 360));
}

// ── HUD
const mapC = $('map').getContext('2d'), mapBase = document.createElement('canvas'); mapBase.width = 380; mapBase.height = 340;
const mp = (x, z) => [190 + (x + 10) * .56, 170 + (z + 50) * .56];
{
  const g = mapBase.getContext('2d'); g.lineJoin = 'round';
  for (const [w, c] of [[17, 'rgba(24,14,38,.6)'], [8, '#fff8ee']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); pts.forEach((p, i) => { const q = mp(p.x, p.z); i ? g.lineTo(...q) : g.moveTo(...q); }); g.closePath(); g.stroke(); }
  const q = mp(pts[0].x, pts[0].z); g.fillStyle = '#ff5a3c'; g.fillRect(q[0] - 3, q[1] - 12, 6, 24);
}
const setTxt = (id, t) => { const e = $(id); if (e._t !== t) { e._t = t; e.innerHTML = t; } };
function hud(dt) {
  const rank = ranking().indexOf(me) + 1, lap = clamp(Math.floor(me.prog / LEN) + 1, 1, LAPS);
  setTxt('rank', `${rank}<small> / 4위</small>`); setTxt('lap', `${lap}<small> / ${LAPS}</small>`); setTxt('time', fmt(me.done || raceT));
  setTxt('speed', String(Math.round(Math.abs(me.v) * 3.6))); setTxt('best', best < 1e6 ? '최고 ' + fmt(best) : '');
  $('revs').style.transform = `scaleX(${clamp(me.v / (VMAX + 15), 0, 1)})`; $('charge').style.transform = `scaleX(${me.drift ? me.charge : clamp(me.boost / 1.6, 0, 1)})`;
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').style.opacity = 0; }
  if (state === 'count') { const n = 3 - Math.floor(clock); if (n > 0 && bigTxt !== String(n)) { setBig(String(n)); beep(523); world.setLamps(4 - n, false); } }
  if (state === 'race') { if (raceT < .1) world.setLamps(3, true); if (raceT > 1 && bigTxt) setBig(''); if (raceT > 9) $('help').style.opacity = 0; }
  mapC.clearRect(0, 0, 380, 340); mapC.drawImage(mapBase, 0, 0);
  for (let i = 3; i >= 0; i--) { const c = cars[i], q = mp(c.x, c.z); mapC.beginPath(); mapC.arc(q[0], q[1], c.me ? 13 : 9, 0, 7); mapC.fillStyle = c.css; mapC.fill(); mapC.lineWidth = 4; mapC.strokeStyle = c.me ? '#fff' : '#2a1836'; mapC.stroke(); }
}

// ── 메인 루프
let last = 0, time = 0, fAcc = 0, fN = 0, warm = 0;
function adapt(ms) {
  // 느린 기기에서는 해상도를 낮춰 부드러움을 지킨다
  if (++warm < 40 || ms > 400) return;
  // 가끔 튀는 프레임에 속지 않도록 느린 프레임의 비율로 판단한다
  if (ms > 22) fAcc++; if (++fN < 90) return;
  const share = fAcc / fN; fAcc = fN = 0;
  if (share > .5 && quality > .5) { quality = Math.max(.5, quality * .82); resize(); }
}
function frame(t) {
  requestAnimationFrame(frame);
  const ms = last ? t - last : 16; last = t; adapt(ms);
  const dt = Math.min(ms / 1000, .1); time += dt;
  if (BOT) bot();
  const n = Math.max(1, Math.ceil(dt * 100)); for (let i = 0; i < n; i++) simulate(dt / n);
  cars.forEach(c => pose(c, dt)); view(dt); parts.update(dt); world.update(time); hud(dt);
  engine(Math.abs(me.v), keys.ArrowUp && !me.auto ? 1 : 0, Math.abs(me.slip) > .2 ? Math.abs(me.slip) : 0, me.grass, state !== 'done');
  post.render(scene, camera);
  if (DEBUG) debug(dt);
}

let dbg, st = { wall: 0, grass: 0, minV: 99, log: [] };
let botT = 0, msL = [], extra = '';
{ // 지형이 도로 위로 올라오는지 검사
  let terr; scene.traverse(o => { if (o.isMesh && o.geometry.index && o.geometry.index.count === 172 * 164 * 6) terr = o; });
  terr.updateMatrixWorld(); const g = terr.geometry.attributes.position, H = (x, z) => { const u = (x + 760) / 1520 * 172, v = (z + 800) / 1440 * 164, i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j, h = (a, b) => g.getY(b * 173 + a); const A = h(i, j), B = h(i + 1, j), D = h(i, j + 1), E = h(i + 1, j + 1); return fu + fv < 1 ? A + (B - A) * fu + (D - A) * fv : E + (D - E) * (1 - fu) + (B - E) * (1 - fv); };
  let mx = -99, at0 = 0, below = 0; for (let s = 0; s < LEN; s += 3) for (const l of [-13, -8, 0, 8, 13]) { const p = at(s, l, {}), d = H(p.x, p.z) - p.y; if (d > mx) { mx = d; at0 = s; } } for (let s = 0; s < LEN; s += 3) for (const l of [-22, 22]) { const p = at(s, l, {}); below = Math.min(below, H(p.x, p.z) - p.y); }
  const cn = []; let on = false; for (let i = 0; i < N; i++) { const b = prof[i] < 60; if (b !== on) { cn.push((b ? '[' : '') + (i * DS | 0) + (b ? '' : ']')); on = b; } }
  extra = `terrain max ${mx.toFixed(2)} @${at0 | 0} skirt ${below.toFixed(2)} load ${performance.now() | 0}ms slow ${cn.join(' ')} minCorner ${curv.map((k, i) => [Math.abs(k), i]).sort((a, b) => b[0] - a[0]).slice(0, 1).map(a => a[1] * DS | 0)}`;
}
function bot() {
  if (state !== 'race') return; botT++;
  if (botT % 5) return; // 사람처럼 띄엄띄엄 반응
  const la = at(me.prog + 10 + me.v * .45, 0, {}), ln = line[la.i] * .7, q = at(me.prog + 10 + me.v * .45, ln, {}), e = wrapAng(Math.atan2(q.x - me.x, q.z - me.z) - me.dir);
  let brk = false; for (let d = 5; d < 70; d += 5) { const i = at(me.prog + d, 0, {}).i; if (Math.sqrt(Math.max(0, me.v ** 2 - 2 * 30 * d)) > prof[i] * 1.12) brk = true; }
  keys.ArrowUp = !brk; keys.ArrowDown = brk; keys.ArrowLeft = e > .06; keys.ArrowRight = e < -.06;
}
function debug(dt) {
  msL.push(dt * 1000); if (msL.length > 300) msL.shift();
  if (state === 'race') { if (Math.abs(me.lat) >= EDGE - .01) st.wall += dt; if (me.grass) st.grass += dt; st.slip = Math.max(st.slip || 0, Math.abs(me.slip)); if (me.boost > 0) st.boost = (st.boost || 0) + dt; const l = Math.floor(me.prog / LEN); if (st.l !== l) { st.l = l; st.log.push(`L${l}@${raceT.toFixed(1)} r${ranking().indexOf(me) + 1} gaps ${cars.slice(1).map(c => (c.prog - me.prog).toFixed(0))}`); } }
  if (!dbg) { dbg = document.createElement('div'); dbg.style.cssText = 'position:fixed;left:240px;bottom:90px;font:11px monospace;white-space:pre'; document.body.append(dbg); }
  V.set(me.x, me.y + .7, me.z).project(camera);
  dbg.textContent = `${location.protocol} LEN ${LEN.toFixed(0)} Rmin ${(1 / Math.max(...curv.map(Math.abs))).toFixed(1)} prof ${Math.min(...prof).toFixed(0)} q ${quality.toFixed(2)} calls ${renderer.info.render.calls}\nlat ${me.lat.toFixed(1)} v ${me.v.toFixed(1)} slip ${me.slip.toFixed(2)} drift ${me.drift} ndc ${V.x.toFixed(2)},${V.y.toFixed(2)} fov ${fov.toFixed(0)}\n` + cars.map(c => `${c.name} ${c.prog.toFixed(0)} ${c.v.toFixed(0)}`).join(' | ') + `\n${extra}\nst ${JSON.stringify(st)} p50 ${[...msL].sort((a, b) => a - b)[msL.length >> 1].toFixed(0)} n>25 ${msL.filter(x => x > 25).length} max ${Math.max(...msL).toFixed(0)}`;
}

reset(); world.setLamps(0, false);
hud(0); view(0); cars.forEach(c => pose(c, 0));
renderer.compile(scene, camera); post.render(scene, camera);
requestAnimationFrame(frame);
