// 모든 소리를 WebAudio로 합성한다. 브라우저 정책상 첫 키 입력 뒤에 켜진다.
let ac, master, eng, skid, wind, noiseBuf, music, muted = false, step = 0, next = 0;
const now = () => ac.currentTime;

export function startAudio() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : .8;
  const lim = ac.createDynamicsCompressor(); master.connect(lim).connect(ac.destination);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const loop = (type, f, q) => { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl).connect(g).connect(master); s.start(); return { g, fl }; };
  skid = loop('bandpass', 1500, 4); wind = loop('lowpass', 700, .5);
  const g = ac.createGain(), fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 600; fl.Q.value = 2; g.gain.value = 0;
  const os = [['sawtooth', 1], ['square', .5], ['sawtooth', 1.503]].map(([t, r]) => { const o = ac.createOscillator(), a = ac.createGain(); o.type = t; a.gain.value = r === 1 ? .5 : .28; o.connect(a).connect(fl); o.start(); return { o, r }; });
  fl.connect(g).connect(master); eng = { g, fl, os };
  music = ac.createGain(); music.gain.value = .32; music.connect(master); next = now() + .1;
  setInterval(tick, 40);
  document.addEventListener('visibilitychange', () => document.hidden ? ac.suspend() : ac.resume());
}

function note(type, f, t, len, vol, cut) {
  const o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter(); o.type = type; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut, t); fl.frequency.exponentialRampToValueAtTime(Math.max(120, cut * .3), t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(fl).connect(g).connect(music); o.start(t); o.stop(t + len + .02);
}
function hit(t, len, vol, f, type = 'highpass') {
  const s = ac.createBufferSource(), g = ac.createGain(), fl = ac.createBiquadFilter(); s.buffer = noiseBuf; fl.type = type; fl.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(fl).connect(g).connect(music); s.start(t, Math.random() * .5); s.stop(t + len);
}
const CH = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]], hz = m => 440 * 2 ** ((m - 69) / 12);
function tick() {
  if (ac.state !== 'running') return;
  if (next < now()) next = now() + .05;
  while (next < now() + .15) {
    const s = step % 16, c = CH[(step >> 4) % 4], t = next;
    if (s % 4 === 0) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); g.gain.setValueAtTime(.9, t); g.gain.exponentialRampToValueAtTime(.001, t + .24); o.connect(g).connect(music); o.start(t); o.stop(t + .26); }
    if (s % 8 === 4) hit(t, .16, .4, 1500);
    if (s % 2 === 0) hit(t, .04, s % 4 === 2 ? .22 : .08, 8000);
    if (s % 4 !== 0) note('sawtooth', hz(c[0] - 24), t, .13, .42, 700);
    const a = c[[0, 2, 1, 3, 2, 1, 3, 2][s % 8]] + 12; note('square', hz(a), t, .16, .11, 2600); note('square', hz(a), t + .35, .14, .035, 1600);
    if (s === 0) c.forEach(m => note('sawtooth', hz(m), t, 1.7, .085, 1500));
    step++; next += 60 / 126 / 4;
  }
}
export function engine(v, throttle, slip, grass, on) {
  if (!ac) return; const t = now(), gears = [0, 14, 26, 39, 53, 200]; let gi = 0; while (v > gears[gi + 1]) gi++;
  const top = gi === 4 ? 86 : gears[gi + 1], r = (v - gears[gi]) / (top - gears[gi]), rpm = .3 + (gi ? .25 : 0) + r * (gi ? .45 : .7);
  eng.os.forEach(o => o.o.frequency.setTargetAtTime((38 + rpm * 105) * o.r, t, .03));
  eng.fl.frequency.setTargetAtTime(350 + rpm * 900 + throttle * 900, t, .05);
  eng.g.gain.setTargetAtTime(on ? .09 + throttle * .07 : .03, t, .06);
  skid.g.gain.setTargetAtTime(on ? Math.min(.16, slip * .4) : 0, t, .05); wind.g.gain.setTargetAtTime(v / 80 * .12 + grass * .14, t, .1);
}
export function beep(f, len = .18) { if (!ac || ac.state !== 'running') return; const o = ac.createOscillator(), g = ac.createGain(), t = now(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.4, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(master); o.start(t); o.stop(t + len); }
export function burst(kind) {
  if (!ac || ac.state !== 'running') return; const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), t = now(), hitK = kind === 'hit', len = hitK ? .2 : .8;
  s.buffer = noiseBuf; fl.type = hitK ? 'lowpass' : 'bandpass'; fl.frequency.setValueAtTime(hitK ? 900 : 500, t); fl.frequency.exponentialRampToValueAtTime(hitK ? 120 : 3200, t + len); g.gain.setValueAtTime(hitK ? .6 : .35, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(fl).connect(g).connect(master); s.start(t); s.stop(t + len);
}
export function toggleMute() { muted = !muted; if (master) master.gain.value = muted ? 0 : .8; return muted; }
