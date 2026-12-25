// 게임 루프, 차량 물리, AI, 카메라, HUD
import * as T from '../lib/three.module.js';
import { P, L, HW, WALL, clamp, lerp, smooth, wrapA, sample, at, project, diffS } from './track.js';
import { buildWorld, SUN, PADS } from './world.js';
import { makeCar } from './car.js';
import { Post, Particles, Skids } from './fx.js';
import { Sound } from './audio.js';

const LAPS = 3, VMAX = 65, $ = id => document.getElementById(id);
const renderer = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.toneMapping = T.NoToneMapping;
$('stage').appendChild(renderer.domElement);
const scene = new T.Scene(), camera = new T.PerspectiveCamera(62, 1, .3, 6000);
const world = buildWorld(scene, renderer), post = new Post(renderer), parts = new Particles(), skids = new Skids(), sound = new Sound();
scene.add(parts.mesh, skids.mesh);

let quality = Math.min(devicePixelRatio || 1, 1.75);
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setPixelRatio(quality); renderer.setSize(w, h);
  const pw = Math.floor(w * quality), ph = Math.floor(h * quality); post.size(pw, ph); parts.u.h.value = ph; camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ---- 입력 ----
const keys = {}, MAP = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1 };
addEventListener('keydown', e => {
  sound.start(); if (MAP[e.key]) { keys[e.key] = true; e.preventDefault(); }
  if (e.repeat) return;
  if (e.code === 'KeyR' || e.key === 'r' || e.key === 'R') reset();
  if (e.code === 'KeyM') sound.toggle();
});
addEventListener('keyup', e => { if (MAP[e.key]) keys[e.key] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

// ---- 차량 ----
const DEF = [
  { name: '나', color: 0xff1f35, stripe: 0xffffff, css: '#ff4457' },
  { name: 'BOLT', color: 0x0a9be8, stripe: 0x0b1030, css: '#3fc0ff', skill: 1.0 },
  { name: 'NOVA', color: 0xffb60a, stripe: 0x17181f, css: '#ffc93c', skill: .965 },
  { name: 'ZEST', color: 0x7a35f0, stripe: 0x7ff4ef, css: '#b48bff', skill: .93 },
];
const cars = DEF.map((d, i) => { const m = makeCar(d.color, d.stripe); scene.add(m.root); return { ...d, m, i, player: i === 0 }; });
const me = cars[0];
let state, clock, raceT, countN, wallT = 0, camH, shake = 0, fovK = 0, lapStart, best, popT = 0, wrongT = 0, endT = 0, hintT = 0, leadRank = 4, finishShown = false;

function reset() {
  cars.forEach(c => {
    const slot = c.player ? 3 : c.i - 1, s = -7 - slot * 7, lat = slot % 2 ? 3 : -3, o = sample(s);
    Object.assign(c, { s: (s + L) % L, prog: s, lat, x: o.x + o.rx * lat, z: o.z + o.rz * lat, y: o.y, h: o.h, vx: 0, vz: 0, v: 0, latV: 0, steer: 0, boost: 0, drift: 0, driftDir: 0, slip: 0, auto: !c.player, done: 0, delay: .1 + Math.random() * .3, wob: Math.random() * 9, acc: 0, pitch: 0, roll: 0, spin: 0, off: false, brake: false, bias: (c.i - 2) * 1.5, draft: 0, padCd: 0 });
  });
  state = 'count'; clock = -3; raceT = 0; countN = 4; camH = me.h; shake = 0; lapStart = 0; best = Infinity; popT = 0; wrongT = 0; endT = 0; hintT = 7; leadRank = 4; finishShown = false; fovK = 0;
  parts.clear(); skids.clear(); $('result').className = ''; $('hud').className = ''; $('hint').className = 'on'; $('pop').className = ''; $('big').className = ''; $('wrong').className = '';
  world.lamps.forEach(l => l.material.color.setRGB(.1, .02, .02));
}
function pop(t, cls = '') { const e = $('pop'); e.textContent = t; e.className = ''; void e.offsetWidth; e.className = 'on ' + cls; popT = 1.6; }
function big(t, cls = '') { const e = $('big'); e.textContent = t; e.className = ''; void e.offsetWidth; e.className = 'on ' + cls; }

function giveBoost(c, t) { if (c.player && c.boost < .15) { sound.boost(); shake = Math.max(shake, .25); } c.boost = Math.max(c.boost, t); }

function stepPlayer(c, dt) {
  const up = keys.ArrowUp, down = keys.ArrowDown, st = (keys.ArrowLeft ? 1 : 0) - (keys.ArrowRight ? 1 : 0); // + = 왼쪽
  c.steer += (st - c.steer) * (1 - Math.exp(-dt * (st ? 8 : 12)));
  const road = sample(c.s), fx = Math.sin(c.h), fz = Math.cos(c.h), rx = -fz, rz = fx;
  let vf = c.vx * fx + c.vz * fz, vl = c.vx * rx + c.vz * rz; const v0 = vf;
  c.off = Math.abs(c.lat) > HW + 1.2; c.boost = Math.max(0, c.boost - dt); c.padCd = Math.max(0, c.padCd - dt);

  // 드리프트: 달리면서 방향키 + 브레이크
  if (!c.drift && down && st && vf > 22 && !c.off) { c.drift = .001; c.driftDir = st; }
  if (c.drift) {
    c.drift += dt;
    if (st !== c.driftDir || vf < 17 || c.off) { if (c.drift > .65 && vf >= 17 && !c.off) { giveBoost(c, clamp(c.drift * .75, .6, 1.5)); pop('드리프트 부스트!', 'hot'); } c.drift = 0; }
  }
  // 슬립스트림
  let dr = 0; for (const o of cars) if (o !== c) { const d = diffS(o.s, c.s); if (d > 5 && d < 24 && Math.abs(o.lat - c.lat) < 1.9 && vf > 35) dr = 1; }
  c.draft = clamp(c.draft + (dr ? dt : -dt * 2), 0, 1);

  const vmax = (c.boost ? 80 : VMAX + c.draft * 5) * (c.off && !c.boost ? .62 : 1), pow = c.boost ? 46 : 25 + c.draft * 5;
  c.brake = !!down && vf > .5;
  if (up || c.boost) vf += (vf < vmax ? pow * (1 - (Math.max(vf, 0) / vmax) ** 2) + 1 : -(vf - vmax) * 1.6) * dt;
  else vf -= Math.sign(vf) * Math.min(Math.abs(vf), (4 + Math.abs(vf) * .06) * dt);
  if (vf > vmax && !(up || c.boost)) vf -= (vf - vmax) * 1.6 * dt;
  if (down) vf = vf > .5 ? Math.max(0, vf - (c.drift ? 3 : 44) * dt) : Math.max(-11, vf - 14 * dt);

  // 조향
  const a = Math.abs(vf);
  let yaw = c.steer * Math.min(a / 7.5, 38 / Math.max(a, 1), 1.75) * Math.sign(vf || 1);
  const err = wrapA(sample(c.s + Math.max(vf, 0) * .22).h + Math.sign(c.lat) * .15 * smooth(HW - 3.5, HW + .8, Math.abs(c.lat)) - c.h);
  if (vf > 8 && Math.abs(err) < 1.2) { yaw += road.k * vf * .33; if (!st) yaw += err * 1.7; } // 초보자용 조향 보조
  if (c.drift) { yaw = yaw * 1.18 + c.driftDir * .12; const sl = Math.atan2(vl, a); if (Math.abs(sl) > .55) yaw *= .55; }
  c.h = wrapA(c.h + yaw * dt); c.yaw = yaw;
  // 옆으로 미끄러지는 속도를 접지력으로 줄이고 일부를 전진 속도로 되돌린다
  const nvl = vl * Math.exp(-dt * (c.drift ? 2.5 : c.off ? 3.6 : 7.5)), e0 = Math.hypot(vf, vl), e1 = Math.hypot(vf, nvl);
  if (vf > 3) vf += (e0 - e1) * (c.drift ? .88 : .72); vl = nvl;
  // 새 heading 기준으로 월드 속도 재구성(속도 벡터는 이전 축 기준)
  c.vx = fx * vf + rx * vl; c.vz = fz * vf + rz * vl;
  c.x += c.vx * dt; c.z += c.vz * dt;

  const q = project(c.x, c.z, c.s); c.prog += diffS(q.s, c.s); c.s = q.s; c.lat = q.lat;
  const lim = WALL - 1.15, o = sample(c.s);
  if (Math.abs(c.lat) > lim) {
    const sg = Math.sign(c.lat), out = (c.vx * o.rx + c.vz * o.rz) * sg;
    c.x -= o.rx * (c.lat - sg * lim); c.z -= o.rz * (c.lat - sg * lim); c.lat = sg * lim;
    if (out > 0) {
      const k = out > 2.5 ? 1 - Math.min(.25, out * .012) : 1; // 스치는 접촉은 감속하지 않는다
 c.vx = (c.vx - o.rx * sg * out * 1.3) * k; c.vz = (c.vz - o.rz * sg * out * 1.3) * k;
      if (out > 2.5) { sound.hit(out / 14); shake = Math.max(shake, Math.min(1, out / 13)); sparks(c.x + o.rx * sg, o.y + .5, c.z + o.rz * sg, c, Math.min(26, 5 + out * 1.6)); }
      c.drift = 0;
    }
    c.h += wrapA(o.h + sg * .12 - c.h) * Math.min(1, dt * 6); // 도로 쪽으로 살짝 돌려 준다
    const f = Math.exp(-dt * .5); c.vx *= f; c.vz *= f;
  }
  c.slip = Math.atan2(vl, Math.max(a, 4)); c.v = vf; c.y = o.y; c.acc = lerp(c.acc, (vf - v0) / dt, .1);
  for (const p of PADS) if (!c.padCd && Math.abs(diffS(c.s, p.s)) < 4.6 && Math.abs(c.lat - p.lat) < 2.9) { giveBoost(c, 1.35); c.padCd = 1; pop('부스트!', 'cool'); }
}

const sm = {};
function stepAuto(c, dt) {
  if (c.delay > 0) { c.delay -= dt; return; }
  const o = sample(c.s, sm), look = sample(c.s + 6 + c.v * .35);
  let tgt = clamp(look.line + (c.bias || 0) * (1 - Math.abs(look.line) / 7), -6, 6), spd = Math.min(o.v, look.v + 4), gap = c.prog - me.prog;
  if (!c.player) {
    // 순위 다툼이 이어지도록 거리에 따라 살짝 조절
    spd *= c.skill * (gap > 0 ? lerp(1, .72, smooth(5, 170, gap)) : lerp(1, 1.12, smooth(5, 80, -gap)));
    spd += Math.sin(raceT * .35 + c.wob) * 1.2;
  } else spd *= .72;
  for (const q of cars) if (q !== c) {
    const d = diffS(q.s, c.s); if (d > 0 && d < 9 + Math.max(0, c.v - q.v) * 1.4 + 6) {
      const side = c.lat - q.lat; if (Math.abs(side) < 2.7) { let dir = side >= 0 ? 1 : -1; if (Math.abs(q.lat + dir * 3) > 6.6) dir = -dir; tgt = clamp(q.lat + dir * 3.1, -6.6, 6.6); if (d < 6.5) spd = Math.min(spd, q.v - .5); }
    }
  }
  const v0 = c.v; c.v += clamp((spd - c.v) * 3, -34, (24 * (1 - (c.v / 74) ** 2))) * dt; c.v = Math.max(0, c.v); c.brake = spd < c.v - 2.5;
  const want = clamp((tgt - c.lat) * 1.1, -6.5, 6.5) * Math.min(1, c.v / 15); c.latV += (want - c.latV) * (1 - Math.exp(-dt * 3.2)); c.lat = clamp(c.lat + c.latV * dt, -WALL + 1.2, WALL - 1.2);
  const ds = c.v * dt / (1 + o.k * c.lat); c.s = (c.s + ds + L) % L; c.prog += ds;
  sample(c.s, sm); c.x = sm.x + sm.rx * c.lat; c.z = sm.z + sm.rz * c.lat; c.y = sm.y; c.yaw = sm.k * c.v;
  c.slip = -sm.k * c.v * .1; c.h = wrapA(sm.h - Math.atan2(c.latV, Math.max(c.v, 6)) - c.slip * .9);
  c.vx = sm.tx * c.v + sm.rx * c.latV; c.vz = sm.tz * c.v + sm.rz * c.latV; c.steer = clamp(c.yaw * 1.1, -1, 1); c.acc = lerp(c.acc, (c.v - v0) / dt, .1); c.boost = Math.max(0, c.boost - dt); c.drift = 0; c.off = false;
}

function shove(c, ds, dl, dv, dlv) { // 트랙 좌표 기준으로 밀고 속도를 더한다
  const o = sample(c.s);
  if (c.auto) { c.s = (c.s + ds + L) % L; c.prog += ds; c.lat = clamp(c.lat + dl, -WALL + 1.2, WALL - 1.2); c.v = Math.max(0, c.v + dv); c.latV += dlv; }
  else { c.x += o.tx * ds + o.rx * dl; c.z += o.tz * ds + o.rz * dl; c.vx += o.tx * dv + o.rx * dlv; c.vz += o.tz * dv + o.rz * dlv; }
}
function collide() {
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
    const a = cars[i], b = cars[j], d = diffS(b.s, a.s), l = b.lat - a.lat, ps = 4.5 - Math.abs(d), pl = 2.05 - Math.abs(l); if (ps <= 0 || pl <= 0) continue;
    let hit = 0;
    if (pl * 1.6 < ps) { const g = l >= 0 ? 1 : -1; shove(a, 0, -g * pl / 2, 0, -g * 1.6); shove(b, 0, g * pl / 2, 0, g * 1.6); hit = 2; }
    else { const g = d >= 0 ? 1 : -1, oa = sample(a.s), va = a.vx * oa.tx + a.vz * oa.tz, ob = sample(b.s), vb = b.vx * ob.tx + b.vz * ob.tz, rel = (va - vb) * g; shove(a, -g * ps / 2, 0, rel > 0 ? -g * rel * .6 : 0, 0); shove(b, g * ps / 2, 0, rel > 0 ? g * rel * .6 : 0, 0); hit = Math.max(0, rel); }
    if (hit > 1.5 && (a.player || b.player) && raceT - wallT > .3) { wallT = raceT; sound.hit(.2 + hit / 25); shake = Math.max(shake, .2 + hit / 30); sparks((a.x + b.x) / 2, a.y + .6, (a.z + b.z) / 2, a, 12); }
  }
}

function sparks(x, y, z, c, n) { for (let i = 0; i < n; i++) parts.emit({ x, y, z, vx: c.vx * .6 + (Math.random() - .5) * 13, vy: 1 + Math.random() * 6, vz: c.vz * .6 + (Math.random() - .5) * 13, life: .25 + Math.random() * .45, s: .1 + Math.random() * .1, r: 7, g: 3.2, b: .8, add: 1, grav: 16 }); }

function pose(c, dt) {
  const m = c.m, o = sample(c.s), fx = Math.sin(c.h), fz = Math.cos(c.h), rx = -fz, rz = fx;
  m.root.position.set(c.x, c.y, c.z); m.root.rotation.set(-Math.atan(o.slope) * Math.cos(c.h - o.h), c.h, 0);
  const curb = Math.abs(c.lat) > HW - .8, bump = (c.off || curb) && c.v > 8 ? (Math.random() - .5) * (c.off ? .06 : .035) : 0;
  c.roll = lerp(c.roll, clamp((c.yaw || 0) * c.v * .0019, -.09, .09), 1 - Math.exp(-dt * 8)); c.pitch = lerp(c.pitch, clamp(-c.acc * .0013, -.035, .05), 1 - Math.exp(-dt * 8));
  m.body.rotation.set(c.pitch + bump * .3, 0, c.roll + bump * .4); m.body.position.y = bump;
  c.spin += c.v / m.R * dt; m.wheels.forEach((w, i) => { w.w.rotation.x = c.spin; if (i < 2) w.piv.rotation.y = clamp(c.steer * .42 + (c.drift ? c.slip * .8 : 0), -.6, .6); });
  m.tailM.color.setRGB(c.brake ? 9 : 2, c.brake ? .5 : .07, c.brake ? .3 : .05);
  m.flames.forEach(f => { f.visible = c.boost > 0; f.scale.set(1, 1, .8 + Math.random() * .9); });
  if (dt <= 0) return;
  const sl = Math.abs(c.slip), hard = c.v > 14 && (c.drift || sl > .13 || (c.brake && c.v > 20 && c.player)), rate = dt * 60;
  for (const s of [-1, 1]) {
    const x = c.x - fx * 1.36 + rx * s * .88, z = c.z - fz * 1.36 + rz * s * .88;
    if (c.player || c.v > 30) skids.add(c.i * 2 + (s + 1) / 2, x, c.y, z, rx, rz, hard && !c.off ? clamp(.25 + sl * 1.5, .25, .7) : 0);
    if ((c.drift || sl > .2) && c.v > 14 && !c.off && Math.random() < .85 * rate) parts.emit({ x, y: c.y + .2, z, vx: c.vx * .22 + (Math.random() - .5) * 2, vy: .7 + Math.random(), vz: c.vz * .22 + (Math.random() - .5) * 2, life: .7 + Math.random() * .6, s: .7, gs: 3.4, r: .95, g: .82, b: .78, a: .26, drag: 1.2 });
    if (c.off && c.v > 8 && Math.random() < .6 * rate) parts.emit({ x, y: c.y + .1, z, vx: c.vx * .3 + (Math.random() - .5) * 4, vy: 1 + Math.random() * 2.5, vz: c.vz * .3 + (Math.random() - .5) * 4, life: .5 + Math.random() * .5, s: .4, gs: 2.6, r: .5, g: .42, b: .22, a: .35, grav: 3, drag: 1 });
    if (c.boost && Math.random() < .7 * rate) parts.emit({ x: c.x - fx * 2.5 + rx * s * .34, y: c.y + .4, z: c.z - fz * 2.5 + rz * s * .34, vx: c.vx * .6 + (Math.random() - .5) * 3, vy: Math.random(), vz: c.vz * .6 + (Math.random() - .5) * 3, life: .25 + Math.random() * .2, s: .26, r: .5, g: 2.2, b: 4.5, add: 1 });
  }
}

// ---- 카메라 ----
const look = new T.Vector3();
function updateCam(dt) {
  const c = me, o = sample(c.s), ahead = wrapA(sample(c.s + 24).h - o.h), sp = clamp(c.v / VMAX, 0, 1.25);
  const tgt = c.h - clamp(c.slip, -.6, .6) * .55 + ahead * .16; camH += wrapA(tgt - camH) * (1 - Math.exp(-dt * 6.5));
  fovK += ((c.boost ? 1 : 0) - fovK) * (1 - Math.exp(-dt * 5)); shake = Math.max(0, shake - dt * 1.9);
  let ang = 0, dist = 6.1 + sp * .5 + fovK * .9, hgt = 2.15, lx = 7, ly = 1.15;
  if (state === 'count') { const k = 1 - smooth(-3, -.5, clock); ang = k * 2.55; dist = lerp(dist, 5.6, k); hgt = lerp(hgt, 1.05, k); lx = lerp(7, 0, k); ly = lerp(ly, .75, k); }
  if (state === 'done') { const k = smooth(0, 1.6, endT); ang = k * (2.5 + Math.sin(endT * .22) * .7); dist = lerp(dist, 7.4, k); hgt = lerp(hgt, 1.7, k); lx = lerp(7, 0, k); }
  const h = camH + ang; let x = c.x - Math.sin(h) * dist, z = c.z - Math.cos(h) * dist; const q = project(x, z, c.s), qs = sample(q.s), g = qs.y;
  const over = q.lat - clamp(q.lat, -WALL + .7, WALL - .7); x -= qs.rx * over; z -= qs.rz * over; // 방호벽 밖으로 나가지 않게
  camera.position.set(x, lerp(c.y, g, .75) + hgt, z);
  look.set(c.x + Math.sin(camH) * lx, c.y + ly + o.slope * lx * .7, c.z + Math.cos(camH) * lx);
  const s = shake * shake * .35 + (c.off && c.v > 10 ? .025 : 0) + fovK * .012; camera.position.x += (Math.random() - .5) * s; camera.position.y += (Math.random() - .5) * s; camera.position.z += (Math.random() - .5) * s;
  // 결과 패널에 가리지 않게 차를 화면 오른쪽으로 옮긴다
  const sx = state === 'done' ? smooth(.6, 2, endT) * .2 : 0;
  if (sx && innerWidth > 820) camera.setViewOffset(innerWidth, innerHeight, -innerWidth * sx, 0, innerWidth, innerHeight); else if (camera.view?.enabled) camera.clearViewOffset();
  camera.lookAt(look); if (state !== 'done') camera.rotateZ(clamp((c.yaw || 0) * c.v * -.0008, -.045, .045));
  const f = 60 + sp * 13 + fovK * 12; if (Math.abs(f - camera.fov) > .02) { camera.fov = f; camera.updateProjectionMatrix(); }
  const b = c.v > 20 ? .035 * sp * sp + fovK * .07 : 0; post.final.uniforms.blur.value = state === 'done' ? 0 : b; post.final.uniforms.boost.value = fovK;
  const st = world.sun.target.position.set(c.x + Math.sin(camH) * 26, c.y, c.z + Math.cos(camH) * 26); st.x = Math.round(st.x * 8) / 8; st.z = Math.round(st.z * 8) / 8; world.sun.position.copy(st).addScaledVector(SUN, 190);
}

// ---- HUD ----
const fmt = t => { const c = Math.floor(t * 100 + 1e-6); return `${Math.floor(c / 6000)}:${String(Math.floor(c / 100) % 60).padStart(2, '0')}.${String(c % 100).padStart(2, '0')}`; };
const cache = {}, set = (id, t) => { if (cache[id] !== t) { cache[id] = t; $(id).textContent = t; } };
const ranking = () => [...cars].sort((a, b) => (a.done || 1e9) - (b.done || 1e9) || b.prog - a.prog);
const mm = $('map'), mg = mm.getContext('2d'), mbg = document.createElement('canvas');
const bb = P.reduce((a, p) => [Math.min(a[0], p.x), Math.max(a[1], p.x), Math.min(a[2], p.z), Math.max(a[3], p.z)], [1e9, -1e9, 1e9, -1e9]), ms = Math.min(330 / (bb[1] - bb[0]), 270 / (bb[3] - bb[2]));
const mx = x => 180 + (x - (bb[0] + bb[1]) / 2) * ms, my = z => 150 + (z - (bb[2] + bb[3]) / 2) * ms;
{
  mm.width = mbg.width = 360; mm.height = mbg.height = 300; const g = mbg.getContext('2d'); g.lineJoin = 'round';
  for (const [w, c] of [[17, 'rgba(10,12,28,.55)'], [9, '#fff']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(mx(p.x), my(p.z)) : g.moveTo(mx(p.x), my(p.z))); g.closePath(); g.stroke(); }
  const a = at(0, 22), b = at(0, -22); g.strokeStyle = '#ff4457'; g.lineWidth = 6; g.beginPath(); g.moveTo(mx(a.x), my(a.z)); g.lineTo(mx(b.x), my(b.z)); g.stroke();
}
let disp = 0;
function hud(dt) {
  const order = ranking(), rank = order.indexOf(me) + 1;
  set('rank', String(rank)); set('lap', String(clamp(Math.floor(me.prog / L) + 1, 1, LAPS))); set('time', fmt(me.done || raceT));
  disp = lerp(disp, Math.abs(me.v) * 3.9, .3); set('speed', String(Math.round(disp))); $('bar').style.transform = `scaleX(${clamp(disp / 312, 0, 1)})`; $('bar').className = me.boost ? 'b' : '';
  set('last', best < Infinity ? '최고 랩 ' + fmt(best) : '');
  if (state === 'race' && raceT > 3 && rank !== leadRank) { if (rank < leadRank && popT <= .4) pop(rank === 1 ? '선두!' : '추월! ' + rank + '위'); } leadRank = rank;
  mg.clearRect(0, 0, 360, 300); mg.drawImage(mbg, 0, 0);
  for (const c of [...cars].reverse()) { mg.beginPath(); mg.arc(mx(c.x), my(c.z), c.player ? 11 : 8, 0, 7); mg.fillStyle = c.css; mg.fill(); mg.lineWidth = 3; mg.strokeStyle = c.player ? '#fff' : '#14162a'; mg.stroke(); }
  if (popT > 0 && (popT -= dt) <= 0) $('pop').className = '';
  if (hintT > 0 && state === 'race' && (hintT -= dt) <= 0) $('hint').className = '';
}
function finish() {
  state = 'done'; endT = 0; me.done = raceT; me.auto = true; me.delay = 0; me.bias = 0; const o = sample(me.s); me.latV = me.vx * o.rx + me.vz * o.rz; me.v = Math.max(me.v, 0); me.boost = 0; me.drift = 0;
  big('FINISH', 'go'); sound.fanfare(); $('hud').className = 'off'; $('wrong').className = ''; $('pop').className = ''; $('hint').className = '';
}
function showResult() {
  finishShown = true; const order = ranking(), rank = order.indexOf(me) + 1;
  let rec = 0; try { rec = +localStorage.getItem('sunset-best') || 0; if (!rec || me.done < rec) localStorage.setItem('sunset-best', String(me.done)); } catch { /* 저장소를 못 쓰면 기록만 생략 */ }
  $('rTitle').textContent = ['우승!', '2위', '3위', '4위'][rank - 1]; $('rSub').textContent = ['완벽한 레이스였어요', '우승까지 한 끗 차이!', '시상대에 올랐어요', '다음엔 부스트 패드를 노려 보세요'][rank - 1];
  $('rTime').textContent = fmt(me.done); $('rBest').textContent = fmt(best); $('rRec').textContent = !rec || me.done < rec ? '신기록!' : fmt(rec);
  let prev = 0; $('rList').replaceChildren(...order.map((c, i) => {
    const t = c.done || Math.max(prev + .05, raceT + (LAPS * L - c.prog) / 52); prev = t;
    const li = document.createElement('li'); if (c.player) li.className = 'me';
    for (const [k, v] of [['b', i + 1], ['i', ''], ['span', c.name], ['em', i ? '+' + (t - (order[0].done || t)).toFixed(2) + '초' : fmt(t)]]) { const e = document.createElement(k); e.textContent = v; if (k === 'i') e.style.background = c.css; li.append(e); }
    return li;
  }));
  $('result').className = 'on';
}
function confetti() { const cs = [[1, .25, .3], [.1, .8, .8], [1, .7, .15], [1, 1, 1], [.55, .35, 1]]; for (let i = 0; i < 5; i++) { const a = Math.random() * 6.3, r = 2 + Math.random() * 7, c = cs[Math.floor(Math.random() * 5)]; parts.emit({ x: me.x + me.vx * .5 + Math.cos(a) * r, y: me.y + 5 + Math.random() * 3, z: me.z + me.vz * .5 + Math.sin(a) * r, vx: me.vx * .8 + (Math.random() - .5) * 3, vy: 0, vz: me.vz * .8 + (Math.random() - .5) * 3, life: 2.2, s: .16, r: c[0], g: c[1], b: c[2], grav: 2.5 }); } }

// ---- 루프 ----
function tick(dt) {
  if (state === 'count') {
    clock += dt; const n = Math.ceil(-clock);
    if (n !== countN && n > 0) { countN = n; big(String(n)); sound.beep(false); world.lamps[3 - n].material.color.setRGB(7, .4, .2); }
    if (clock >= 0) { state = 'race'; big('GO!', 'go'); sound.beep(true); world.lamps.forEach(l => l.material.color.setRGB(.4, 6, 1.4)); }
  }
  if (state !== 'count') {
    const n = Math.max(1, Math.ceil(dt * 100)), h = dt / n;
    for (let i = 0; i < n; i++) {
      raceT += h; const lap0 = Math.floor(me.prog / L);
      for (const c of cars) c.auto ? stepAuto(c, h) : stepPlayer(c, h);
      collide();
      for (const c of cars) if (!c.player && !c.done && c.prog >= LAPS * L) c.done = raceT;
      if (state === 'race') {
        const lap = Math.floor(me.prog / L);
        if (lap > lap0 && lap >= 1 && lap > (me.lapDone || 0)) { me.lapDone = lap; best = Math.min(best, raceT - lapStart); lapStart = raceT; if (lap < LAPS) pop(lap === LAPS - 1 ? '마지막 바퀴!' : lap + 1 + '바퀴째', 'hot'); }
        if (me.prog >= LAPS * L) finish();
      }
    }
    if (state === 'race') { wrongT = me.v > 4 && Math.cos(me.h - sample(me.s).h) < -.3 ? wrongT + dt : 0; $('wrong').className = wrongT > .8 ? 'on' : ''; }
    if (state === 'done') { endT += dt; if (endT > 1.7 && !finishShown) showResult(); if (endT < 9) confetti(); }
  } else me.lapDone = 0;
  cars.forEach(c => pose(c, dt)); updateCam(dt); parts.update(dt);
  const gear = clamp(Math.floor(Math.abs(me.v) / 11.5), 0, 5), rpm = clamp((Math.abs(me.v) - gear * 11.5) / 11.5 * .6 + .25 + gear * .09, 0, 1.4), revs = state === 'count' ? (keys.ArrowUp ? .7 : .12) : rpm;
  set('gear', me.v < -.5 ? '후진' : gear + 1 + '단'); sound.update(revs, keys.ArrowUp && state !== 'done' ? 1 : 0, me.v, me.drift ? 1 : clamp((Math.abs(me.slip) - .1) * 4, 0, .7)); hud(dt);
}

const Q0 = quality; let last = 0, T0 = 0, slow = 0, fast = 0, ups = 0;
function frame(now) {
  requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; const dt = clamp(raw, .001, .1); T0 += dt; world.time.value = T0; world.anim.forEach(f => f(T0));
  // 느린 기기에서는 해상도를 자동으로 낮춘다
  if (raw < .25) { slow = raw > .0205 ? slow + raw : Math.max(0, slow - raw * .7); if (slow > 1 && quality > .75) { quality = Math.max(.75, quality * .82); slow = 0; resize(); } else if (slow > 3 && world.sun.shadow.mapSize.x > 1024) { slow = 0; world.sun.shadow.mapSize.set(1024, 1024); world.sun.shadow.map?.dispose(); world.sun.shadow.map = null; } }
  // 잠깐 끊겨서 낮아진 해상도는 몇 번까지 다시 올린다
  if (quality < Q0) { fast = raw < .0205 ? fast + raw : Math.max(0, fast - raw * 6); if (fast > 5 && ups < 4) { ups++; fast = 0; quality = Math.min(Q0, quality / .82); resize(); } }
  tick(dt); post.final.uniforms.time.value = T0 % 10; post.render(scene, camera);
}
reset(); cars.forEach(c => pose(c, 0)); updateCam(.016); post.render(scene, camera); // 카운트다운 전에 셰이더 컴파일을 끝낸다
$('load').className = 'off'; window.__ready = true;
requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); });
