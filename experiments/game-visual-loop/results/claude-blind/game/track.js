// 서킷 중심선, 곡률, 속도 프로필, 지형 높이
import * as THREE from './lib/three.module.js';

export const ROAD = 8, WALL = 13, SEA = -3;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const wrapAng = a => Math.atan2(Math.sin(a), Math.cos(a));

const CP = [
  [-60, 207, 2], [60, 210, 2], [165, 196, 2], [262, 145, 3], [290, 50, 6], [230, -30, 9], [130, -50, 12],
  [90, -120, 15], [150, -200, 18], [130, -290, 17], [20, -310, 13], [-80, -250, 10], [-110, -150, 9],
  [-60, -60, 12], [-100, 30, 13], [-200, 20, 9], [-290, 60, 5], [-310, 150, 2], [-250, 205, 2], [-160, 204, 2],
];
const curve = new THREE.CatmullRomCurve3(CP.map(p => new THREE.Vector3(p[0], p[2], p[1])), true, 'centripetal');
curve.arcLengthDivisions = 4000;
export const N = 1000;
export const pts = curve.getSpacedPoints(N).slice(0, N);
export const LEN = curve.getLength();
export const DS = LEN / N;
export const mod = (i, n = N) => ((i % n) + n) % n;

export const tan = [], nrm = [], yaw = [], slope = [];
for (let i = 0; i < N; i++) {
  const a = pts[mod(i - 1)], b = pts[mod(i + 1)];
  const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz);
  tan.push({ x: dx / l, z: dz / l });
  nrm.push({ x: dz / l, z: -dx / l });       // 진행 방향의 왼쪽
  yaw.push(Math.atan2(dx, dz));
  slope.push((b.y - a.y) / l);
}
const blur = (src, r) => src.map((_, i) => { let s = 0; for (let j = -r; j <= r; j++) s += src[mod(i + j)]; return s / (2 * r + 1); });
export const curv = blur(yaw.map((_, i) => wrapAng(yaw[mod(i + 1)] - yaw[mod(i - 1)]) / (2 * DS)), 4);
// 안쪽으로 살짝 파고드는 주행 라인
export const line = blur(curv, 14).map(k => clamp(k * 330, -4.6, 4.6));
// 코너별 안전 속도. 뒤에서부터 훑어 제동 거리를 반영한다
export const VMAX = 72;
export const prof = curv.map(k => Math.min(VMAX, Math.sqrt(58 / Math.max(Math.abs(k), 1e-4))));
for (let pass = 0; pass < 2; pass++) for (let i = N - 1; i >= 0; i--) {
  const nx = prof[mod(i + 1)];
  prof[i] = Math.min(prof[i], Math.sqrt(nx * nx + 2 * 24 * DS));
}

export function at(s, lat = 0, out = {}) {
  const f = mod(s / DS), i = Math.floor(f) % N, j = (i + 1) % N, t = f - Math.floor(f);
  const nx = lerp(nrm[i].x, nrm[j].x, t), nz = lerp(nrm[i].z, nrm[j].z, t);
  out.x = lerp(pts[i].x, pts[j].x, t) + nx * lat;
  out.z = lerp(pts[i].z, pts[j].z, t) + nz * lat;
  out.y = lerp(pts[i].y, pts[j].y, t);
  out.yaw = yaw[i] + wrapAng(yaw[j] - yaw[i]) * t;
  out.slope = lerp(slope[i], slope[j], t);
  out.k = lerp(curv[i], curv[j], t);
  out.i = i;
  return out;
}

export function nearest(x, z) {
  let best = 1e12, bi = 0;
  for (let i = 0; i < N; i += 8) { const d = (pts[i].x - x) ** 2 + (pts[i].z - z) ** 2; if (d < best) { best = d; bi = i; } }
  const c = bi;
  for (let j = -8; j <= 8; j++) { const i = mod(c + j), d = (pts[i].x - x) ** 2 + (pts[i].z - z) ** 2; if (d < best) { best = d; bi = i; } }
  return { i: bi, d: Math.sqrt(best), lat: (x - pts[bi].x) * nrm[bi].x + (z - pts[bi].z) * nrm[bi].z };
}

const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  return lerp(lerp(hash(ix, iy), hash(ix + 1, iy), u), lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), u), v);
}
const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1 + 5, y * 2.1) * .3 + noise(x * 4.3, y * 4.3 + 9) * .15;

export function ground(x, z) {
  const n = nearest(x, z), d = n.d, base = pts[n.i].y - .9;
  let nat;
  if (n.lat > 0) nat = 7 + fbm(x * .013 + 3, z * .013) * 24 * smooth(24, 85, d);
  else {
    const l = Math.hypot(x, z + 50) || 1;
    const m = smooth(-.1, .5, (x * -.55 + (z + 50) * -.83) / l);
    const wob = (noise(x * .012, z * .012) - .5) * 30;
    const beach = lerp(1, -14, smooth(32, 84, d + wob));
    const ridge = 1 - Math.abs(fbm(x * .0075, z * .0075 + 7) * 2 - 1);
    const mount = 8 + ridge * ridge * 100 * smooth(45, 190, d) - 130 * smooth(240, 400, d + wob);
    nat = lerp(beach, mount, m);
  }
  return { h: lerp(base, nat, smooth(24, 62, d)), d, lat: n.lat };
}
