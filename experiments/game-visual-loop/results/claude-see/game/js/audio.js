// WebAudio 합성 사운드. 브라우저 정책상 첫 키 입력 때 켜진다
export class Sound {
  constructor() { this.ctx = null; this.muted = false; this.step = 0; }
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.ctx = new AC();
    this.out = c.createGain(); this.out.gain.value = this.muted ? 0 : .7;
    const comp = c.createDynamicsCompressor(); this.out.connect(comp); comp.connect(c.destination);
    const nb = this.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // 엔진
    this.eg = c.createGain(); this.eg.gain.value = 0; this.ef = c.createBiquadFilter(); this.ef.type = 'lowpass'; this.ef.frequency.value = 500; this.ef.Q.value = 2;
    this.ef.connect(this.eg); this.eg.connect(this.out);
    this.os = [['sawtooth', 1, .5], ['sawtooth', 1.007, .4], ['square', .5, .45]].map(([type, m, v]) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; g.gain.value = v; o.connect(g); g.connect(this.ef); o.start(); return { o, m }; });
    const loop = (type, f, q) => { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = nb; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b); b.connect(g); g.connect(this.out); s.start(); return { g, b }; };
    this.skid = loop('bandpass', 1500, 3); this.wind = loop('lowpass', 700, .5);
    this.mus = c.createGain(); this.mus.gain.value = .3; this.mus.connect(this.out); this.next = c.currentTime + .1;
  }
  toggle() { this.muted = !this.muted; if (this.ctx) this.out.gain.setTargetAtTime(this.muted ? 0 : .7, this.ctx.currentTime, .02); }
  tone(f, t, len, v, type = 'square', dst = this.out, f2 = 0) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + len);
    o.connect(g); g.connect(dst); o.start(t); o.stop(t + len + .02);
  }
  hiss(t, len, v, f, type = 'highpass', dst = this.out) {
    const c = this.ctx, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nb; b.type = type; b.frequency.value = f;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + len); s.connect(b); b.connect(g); g.connect(dst); s.start(t, Math.random()); s.stop(t + len);
  }
  beep(go) { if (this.ctx) this.tone(go ? 1046 : 523, this.ctx.currentTime, go ? .7 : .22, .22); }
  boost() { if (this.ctx) { const t = this.ctx.currentTime; this.tone(180, t, .5, .2, 'sawtooth', this.out, 900); this.hiss(t, .7, .25, 1200, 'bandpass'); } }
  hit(v) { if (this.ctx) { const t = this.ctx.currentTime; this.hiss(t, .22, Math.min(.5, v), 700, 'lowpass'); this.tone(110, t, .16, Math.min(.4, v), 'triangle', this.out, 45); } }
  fanfare() { if (this.ctx) [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, this.ctx.currentTime + i * .13, .6, .16, 'triangle')); }
  update(rpm, load, speed, skid) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    const f = 48 + rpm * 125; for (const { o, m } of this.os) o.frequency.setTargetAtTime(f * m, t, .03);
    this.ef.frequency.setTargetAtTime(320 + rpm * 900 + load * 900, t, .05); this.eg.gain.setTargetAtTime(.07 + load * .07, t, .05);
    this.skid.g.gain.setTargetAtTime(skid * .16, t, .05); this.wind.g.gain.setTargetAtTime((speed / 70) ** 2 * .13, t, .1);
    // 신스 배경 음악: Am F C G
    const S = 60 / 122 / 4; if (this.next < t) this.next = t + .05;
    while (this.next < t + .15) {
      const n = this.step++, b = n % 16, q = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]][Math.floor(n / 16) % 4], hz = m => 440 * 2 ** ((m - 69) / 12), T = this.next, M = this.mus;
      if (b % 4 === 0) this.tone(130, T, .2, .6, 'sine', M, 42);
      if (b % 8 === 4) this.hiss(T, .14, .3, 1500, 'highpass', M);
      if (b % 2 === 0) { this.tone(hz(q[0] - 24), T, .19, .32, 'sawtooth', M); this.hiss(T, .04, .1, 7000, 'highpass', M); }
      this.tone(hz(q[[0, 1, 2, 1][n % 4]] + 12), T, .16, .085, 'square', M);
      if (b === 0) for (const m of q) this.tone(hz(m), T, S * 15, .09, 'triangle', M);
      this.next += S;
    }
  }
}
