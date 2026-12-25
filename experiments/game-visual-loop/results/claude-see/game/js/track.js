// 서킷 중심선, 트랙 좌표(s, lat) 변환, 지형 높이, AI 속도 프로파일
import * as T from '../lib/three.module.js';

export const HW = 8;        // 도로 반폭
export const WALL = 13.5;   // 방호벽까지의 거리
export const N = 1000;      // 중심선 샘플 수

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
export function rng(seed) {
  return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// [x, z, 높이]
const CP = [
  [-150, 200, 6], [-20, 205, 6], [120, 200, 7], [230, 165, 9], [275, 70, 13], [225, -10, 18],
  [130, -30, 23], [90, -100, 26], [150, -170, 24], [140, -250, 19], [30, -275, 14], [-70, -215, 10],
  [-90, -120, 9], [-60, -30, 14], [-110, 50, 19], [-210, 30, 19], [-270, -45, 15], [-340, 10, 11],
  [-335, 120, 8], [-260, 190, 6],
];

let pts = new T.CatmullRomCurve3(CP.map(p => new T.Vector3(p[0], p[2], p[1])), true, 'centripetal');
pts.arcLengthDivisions = 4000;
pts = pts.getSpacedPoints(N).slice(0, N);
for (let k = 0; k < 70; k++) {
  pts = pts.map((p, i) => {
    const a = pts[(i + N - 1) % N], b = pts[(i + 1) % N];
    return new T.Vector3((a.x + 2 * p.x + b.x) / 4, (a.y + 2 * p.y + b.y) / 4, (a.z + 2 * p.z + b.z) / 4);
  });
}
{
  const c = new T.CatmullRomCurve3(pts, true, 'centripetal');
  c.arcLengthDivisions = 6000;
  pts = c.getSpacedPoints(N).slice(0, N);
}

export const P = pts.map(p => ({ x: p.x, y: p.y, z: p.z }));
let len = 0;
for (let i = 0; i < N; i++) {
  const a = P[i], b = P[(i + 1) % N], c = P[(i + N - 1) % N];
  len += Math.hypot(b.x - a.x, b.z - a.z);
  const dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz);
  a.tx = dx / d; a.tz = dz / d; a.h = Math.atan2(dx, dz); a.slope = (b.y - c.y) / d;
}
export const L = len, DS = L / N;
for (let i = 0; i < N; i++) {
  const w = 4;
  P[i].k = wrapA(P[(i + w) % N].h - P[(i + N - w) % N].h) / (2 * w * DS); // 양수 = 좌회전
}
// AI 주행 라인: 넓은 창으로 평균한 곡률의 안쪽
for (let i = 0; i < N; i++) {
  let m = 0; for (let j = -14; j <= 14; j++) m += P[(i + j + N) % N].k;
  P[i].line = clamp(-m / 29 * 330, -5, 5);
}
// 코너 속도 + 제동 구간
for (const p of P) p.v = Math.min(66, Math.sqrt(54 / Math.max(Math.abs(p.k), 0.001)));
for (let pass = 0; pass < 2; pass++)
  for (let i = N - 1; i >= 0; i--) { const n = P[(i + 1) % N].v; P[i].v = Math.min(P[i].v, Math.sqrt(n * n + 2 * 24 * DS)); }

export const wrapS = s => ((s % L) + L) % L;
export const diffS = (a, b) => { let d = wrapS(a - b); return d > L / 2 ? d - L : d; };

export function sample(s, o = {}) {
  const f = wrapS(s) / DS, i = Math.floor(f) % N, t = f - Math.floor(f), a = P[i], b = P[(i + 1) % N];
  o.x = lerp(a.x, b.x, t); o.y = lerp(a.y, b.y, t); o.z = lerp(a.z, b.z, t);
  o.h = a.h + wrapA(b.h - a.h) * t;
  o.tx = Math.sin(o.h); o.tz = Math.cos(o.h); o.rx = -o.tz; o.rz = o.tx; // r = 진행 방향의 오른쪽
  o.k = lerp(a.k, b.k, t); o.slope = lerp(a.slope, b.slope, t); o.v = lerp(a.v, b.v, t); o.line = lerp(a.line, b.line, t);
  return o;
}
export function at(s, lat, dy = 0) { const o = sample(s); return new T.Vector3(o.x + o.rx * lat, o.y + dy, o.z + o.rz * lat); }

// 이전 s 근처에서 월드 좌표를 트랙 좌표로 투영
export function project(x, z, s) {
  let i = Math.floor(wrapS(s) / DS) % N, f = 0;
  for (let k = 0; k < 24; k++) {
    const p = P[i]; f = ((x - p.x) * p.tx + (z - p.z) * p.tz) / DS;
    if (f >= 1.02) i = (i + 1) % N; else if (f < -0.02) i = (i + N - 1) % N; else break;
  }
  const ns = (i + clamp(f, 0, 1)) * DS, o = sample(ns);
  return { s: ns, lat: (x - o.x) * o.rx + (z - o.z) * o.rz };
}

// ---- 지형 ----
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return lerp(lerp(hash(i, j), hash(i + 1, j), a), lerp(hash(i, j + 1), hash(i + 1, j + 1), a), b);
}
export function ground(x, z) {
  let best = 1e9, sw = 0, sy = 0;
  for (let i = 0; i < N; i += 2) {
    const p = P[i], dx = p.x - x, dz = p.z - z, d2 = dx * dx + dz * dz;
    if (d2 < best) best = d2;
    const q = 1 / (d2 + 1), w = q * q * q; sw += w; sy += w * p.y;
  }
  const d = Math.sqrt(best), base = sy / sw - 0.75;
  const hill = (noise(x * 0.013 + 7, z * 0.013) * 0.7 + noise(x * 0.04, z * 0.04 + 3) * 0.3) * 34 - 9;
  // 남쪽(출발 직선 옆)과 동쪽은 언덕 없이 바로 바다로 떨어져 노을이 보인다
  const shore = Math.max(smooth(175, 214, z), smooth(215, 268, x));
  let y = base + hill * smooth(23, 95, d) * (1 - shore);
  y = lerp(y, -14, smooth(lerp(85, 24, shore), lerp(200, 88, shore), d + (noise(x * 0.01, z * 0.01) * 50 - 25) * (1 - shore * 0.7)));
  return { y, d };
}
