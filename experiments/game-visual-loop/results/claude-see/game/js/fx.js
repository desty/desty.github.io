// 후처리(블룸/모션블러/톤매핑), 파티클, 타이어 자국
import * as T from '../lib/three.module.js';

const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (fs, uniforms, extra = {}) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 vUv;\n' + fs, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });

export class Post {
  constructor(renderer) {
    this.r = renderer;
    this.rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 });
    this.mips = Array.from({ length: 6 }, () => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false }));
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false;
    this.scene = new T.Scene(); this.scene.add(this.quad);
    this.down = pass(`uniform sampler2D t;uniform vec2 px;uniform float th;
      vec3 s(vec2 o){return min(texture2D(t,vUv+o*px).rgb,vec3(24.));}
      void main(){vec3 c=s(vec2(0))*.25+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
      float b=max(c.r,max(c.g,c.b));c*=max(b-th,0.)/max(b,.0001);gl_FragColor=vec4(c,1.);}`, { t: { value: null }, px: { value: new T.Vector2() }, th: { value: 0 } });
    this.up = pass(`uniform sampler2D t;uniform vec2 px;
      vec3 s(vec2 o){return texture2D(t,vUv+o*px).rgb;}
      void main(){vec3 c=s(vec2(0))*4.+(s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.+s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
      gl_FragColor=vec4(c/16.*.85,1.);}`, { t: { value: null }, px: { value: new T.Vector2() } }, { blending: T.AdditiveBlending, transparent: true });
    this.final = pass(`uniform sampler2D t,b;uniform float blur,time,boost;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){
        vec2 d=vUv-vec2(.5,.47);float r=length(d*vec2(1.25,1.));
        float k=blur*smoothstep(.2,.75,r);
        vec3 c=vec3(0.);float j=h(vUv*917.+time);
        for(int i=0;i<8;i++){c+=min(texture2D(t,vUv-d*k*((float(i)+j)/8.)).rgb,vec3(30.));}
        c/=8.;
        c+=texture2D(b,vUv).rgb*(.16+boost*.05);
        c*=.98;
        c=aces(c);
        float l=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(l),c,1.14);
        c=mix(c,c*vec3(.93,.99,1.1),(1.-smoothstep(0.,.45,l))*.6);
        c*=1.-.42*smoothstep(.38,1.,r);
        c=mix(c*12.92,1.055*pow(max(c,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,c));
        c+=(h(vUv*531.+time)-.5)*.014;
        gl_FragColor=vec4(c,1.);}`, { t: { value: this.rt.texture }, b: { value: this.mips[0].texture }, blur: { value: 0 }, time: { value: 0 }, boost: { value: 0 } });
  }
  size(w, h) {
    this.rt.setSize(w, h);
    this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
  }
  draw(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, camera) {
    const r = this.r;
    r.autoClear = true; r.setRenderTarget(this.rt); r.render(scene, camera);
    r.autoClear = false; const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    let src = this.rt;
    this.mips.forEach((m, i) => { this.down.uniforms.t.value = src.texture; this.down.uniforms.px.value.set(1 / src.width, 1 / src.height); this.down.uniforms.th.value = i ? 0 : 1.05; this.draw(this.down, m); src = m; });
    for (let i = this.mips.length - 1; i > 0; i--) { const m = this.mips[i]; this.up.uniforms.t.value = m.texture; this.up.uniforms.px.value.set(1 / m.width, 1 / m.height); this.draw(this.up, this.mips[i - 1]); }
    this.draw(this.final, null);
    r.shadowMap.autoUpdate = sh;
  }
}

// add=true 이면 가산(불꽃), 아니면 일반(연기)
export class Particles {
  constructor(n = 900) {
    this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ life: 0, max: 1, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, s: 1, gs: 0, r: 1, g: 1, b: 1, a: 0, add: 0, grav: 0, drag: 0 }));
    const g = this.g = new T.BufferGeometry();
    this.pos = new T.BufferAttribute(new Float32Array(n * 3), 3); this.col = new T.BufferAttribute(new Float32Array(n * 4), 4); this.sz = new T.BufferAttribute(new Float32Array(n), 1);
    g.setAttribute('position', this.pos); g.setAttribute('col', this.col); g.setAttribute('sz', this.sz);
    this.u = { h: { value: 720 } };
    this.mesh = new T.Points(g, new T.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: 'attribute vec4 col;attribute float sz;uniform float h;varying vec4 c;void main(){c=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;vec4 q=projectionMatrix*vec4(m.xy,min(m.z+sz*1.6,-.4),1.);gl_Position.z=q.z/q.w*gl_Position.w;gl_PointSize=min(sz*h*projectionMatrix[1][1]*.5/max(-m.z,.1),h*(sz<.21?.014:sz<.3?.032:.6));if(sz<=0.)gl_Position=vec4(2.,2.,2.,1.);}',
      fragmentShader: 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=1.-smoothstep(.15,1.,d);gl_FragColor=vec4(c.rgb*a,c.a*a);}',
    }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
  }
  emit(o) { Object.assign(this.p[this.i], { gs: 0, grav: 0, drag: 0, add: 0, a: 1, r: 1, g: 1, b: 1 }, o, { max: o.life }); this.i = (this.i + 1) % this.n; }
  clear() { for (const p of this.p) p.life = 0; }
  update(dt) {
    for (let i = 0; i < this.n; i++) {
      const p = this.p[i];
      if (p.life <= 0) { this.sz.array[i] = 0; continue; }
      p.life -= dt; const dr = Math.exp(-p.drag * dt);
      p.vx *= dr; p.vz *= dr; p.vy = p.vy * dr - p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.s += p.gs * dt;
      const t = Math.max(p.life / p.max, 0), a = p.a * t * Math.min(1, (1 - t) * 8 + .2);
      this.pos.setXYZ(i, p.x, p.y, p.z); this.sz.array[i] = p.s; this.col.setXYZW(i, p.r * a, p.g * a, p.b * a, p.add ? 0 : a);
    }
    this.pos.needsUpdate = this.col.needsUpdate = this.sz.needsUpdate = true;
  }
}

export class Skids {
  constructor(n = 900) {
    this.n = n; this.i = 0; this.last = new Map();
    const g = this.g = new T.BufferGeometry();
    this.pos = new T.BufferAttribute(new Float32Array(n * 18), 3); this.col = new T.BufferAttribute(new Float32Array(n * 24), 4);
    g.setAttribute('position', this.pos); g.setAttribute('color', this.col);
    this.mesh = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: T.DoubleSide }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 0;
  }
  clear() { this.pos.array.fill(0); this.col.array.fill(0); this.pos.needsUpdate = this.col.needsUpdate = true; this.last.clear(); }
  // 좌우 벡터(rx,rz)로 폭을 준다. a=0 이면 끊는다
  add(key, x, y, z, rx, rz, a) {
    const l = this.last.get(key);
    if (a <= 0) { if (l) this.last.delete(key); return; }
    const w = .13, q = { x, y: y + .03, z, a, lx: x - rx * w, lz: z - rz * w, rx: x + rx * w, rz: z + rz * w };
    if (!l) { this.last.set(key, q); return; }
    const d = Math.hypot(x - l.x, z - l.z); if (d < .45) return;
    this.last.set(key, q); if (d > 6) return;
    const v = [[l.lx, l.y, l.lz, l.a], [l.rx, l.y, l.rz, l.a], [q.lx, q.y, q.lz, a], [l.rx, l.y, l.rz, l.a], [q.rx, q.y, q.rz, a], [q.lx, q.y, q.lz, a]];
    v.forEach((p, k) => { const o = this.i * 6 + k; this.pos.setXYZ(o, p[0], p[1], p[2]); this.col.setXYZW(o, .015, .013, .015, p[3]); });
    this.i = (this.i + 1) % this.n; this.pos.needsUpdate = this.col.needsUpdate = true;
  }
}
