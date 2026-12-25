// 후처리(블룸, 속도감 블러, 톤매핑), 입자, 스키드 마크
import * as THREE from './lib/three.module.js';

const VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;

export function makePost(renderer) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  const cam = new THREE.Camera(), quad = new THREE.Mesh(geo); quad.frustumCulled = false;
  const mk = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
  const opt = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  const main = new THREE.WebGLRenderTarget(4, 4, { ...opt, samples: 4 });
  const lv = [0, 1, 2].map(() => [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { ...opt, depthBuffer: false })));
  const tex = v => ({ value: v }), px = tex(new THREE.Vector2());
  const bright = mk(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px;
    vec3 s(vec2 o){ return clamp(texture2D(t,vUv+o*px).rgb,0.,12.); }
    void main(){ vec3 c=(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.95,1.9,l),1.); }`, { t: tex(null), px });
  const blur = mk(`varying vec2 vUv; uniform sampler2D t; uniform vec2 d;
    void main(){ vec3 c=texture2D(t,vUv).rgb*.227; c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316; c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }`, { t: tex(null), d: tex(new THREE.Vector2()) });
  const comp = mk(`varying vec2 vUv; uniform sampler2D t,b0,b1,b2; uniform float uBlur,uTime,uFlash;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){
      vec2 c=vec2(.5,.54), d=vUv-c; float r=length(d*vec2(1.25,1.));
      float k=uBlur*smoothstep(.22,.8,r);
      vec3 col=texture2D(t,vUv).rgb;
      if(k>.002){ float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*.5; for(int i=1;i<8;i++){ col+=min(texture2D(t,vUv-d*k*(float(i)-j)/7.).rgb,vec3(12.)); } col/=8.; }
      col+=texture2D(b0,vUv).rgb*.30+texture2D(b1,vUv).rgb*.32+texture2D(b2,vUv).rgb*.36;
      col*=.92; float l=dot(col,vec3(.2126,.7152,.0722)); col=max(mix(vec3(l),col,1.12),0.);
      col=aces(col);
      col=mix(col,col*col*(3.-2.*col),.22);
      col+=vec3(.018,.004,.03)*(1.-l);
      col*=1.-smoothstep(.45,1.05,r)*.42; col+=uFlash*vec3(.5,.8,1.)*.18*smoothstep(.3,.9,r);
      col=mix(col*12.92,1.055*pow(max(col,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,col));
      col+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;
      gl_FragColor=vec4(col,1.); }`, { t: tex(null), b0: tex(null), b1: tex(null), b2: tex(null), uBlur: tex(0), uTime: tex(0), uFlash: tex(0) });
  const pass = (m, to) => { quad.material = m; renderer.setRenderTarget(to); renderer.render(quad, cam); };
  return {
    u: comp.uniforms,
    size(w, h) { main.setSize(w, h); lv.forEach((p, i) => p.forEach(r => r.setSize(Math.max(2, w >> (i + 2)), Math.max(2, h >> (i + 2))))); },
    render(scene, camera) {
      renderer.setRenderTarget(main); renderer.render(scene, camera);
      bright.uniforms.t.value = main.texture; px.value.set(1 / main.width, 1 / main.height); pass(bright, lv[0][0]);
      lv.forEach(([a, b], i) => {
        blur.uniforms.t.value = i ? lv[i - 1][0].texture : a.texture;
        blur.uniforms.d.value.set((i ? .8 : 1) / a.width, 0); pass(blur, b);
        blur.uniforms.t.value = b.texture; blur.uniforms.d.value.set(0, 1 / a.height); pass(blur, a);
      });
      comp.uniforms.t.value = main.texture; lv.forEach((p, i) => { comp.uniforms['b' + i].value = p[0].texture; });
      pass(comp, null);
    },
  };
}

export function makeParticles(scene, MAX = 500) {
  const pos = new Float32Array(MAX * 3), col = new Float32Array(MAX * 4), siz = new Float32Array(MAX), ps = Array.from({ length: MAX }, () => ({ life: 0 }));
  const g = new THREE.BufferGeometry(), A = (n, a, k) => { const b = new THREE.BufferAttribute(a, k); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); return b; };
  const at = [A('position', pos, 3), A('aCol', col, 4), A('aSize', siz, 1)], scale = { value: 500 };
  const m = new THREE.ShaderMaterial({ uniforms: { uScale: scale }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=min(aSize*uScale/max(-p.z,.5),260.); gl_Position=projectionMatrix*p; }`,
    fragmentShader: `varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.15,d); gl_FragColor=vC*a; }` });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; scene.add(o);
  let n = 0;
  return {
    scale,
    // add=true 이면 빛처럼 더해진다
    spawn(x, y, z, vx, vy, vz, life, size, grow, grav, r, gg, b, a, add) { Object.assign(ps[n], { x, y, z, vx, vy, vz, life, max: life, size, grow, grav, r, g: gg, b, a, add }); n = (n + 1) % MAX; },
    clear() { ps.forEach(p => { p.life = 0; }); },
    update(dt) {
      ps.forEach((p, i) => {
        if (p.life <= 0) { siz[i] = 0; col[i * 4 + 3] = col[i * 4] = col[i * 4 + 1] = col[i * 4 + 2] = 0; return; }
        p.life -= dt; p.vy -= p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.size += p.grow * dt;
        const a = p.a * Math.max(0, p.life / p.max);
        pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z; siz[i] = p.size;
        col[i * 4] = p.r * a; col[i * 4 + 1] = p.g * a; col[i * 4 + 2] = p.b * a; col[i * 4 + 3] = p.add ? 0 : a;
      });
      at.forEach(b => { b.needsUpdate = true; });
    },
  };
}

export function makeSkids(scene, MAX = 700) {
  const pos = new Float32Array(MAX * 12), idx = [];
  for (let i = 0; i < MAX; i++) { const a = i * 4; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(), b = new THREE.BufferAttribute(pos, 3); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', b); g.setIndex(idx);
  const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x120c18, transparent: true, opacity: .42, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
  o.frustumCulled = false; scene.add(o);
  let n = 0; const last = {};
  return {
    clear() { pos.fill(0); b.needsUpdate = true; for (const k in last) delete last[k]; },
    lift(k) { delete last[k]; },
    mark(k, x, y, z, nx, nz) {
      const p = [x + nx * .15, y, z + nz * .15, x - nx * .15, y, z - nz * .15], l = last[k];
      if (l && Math.hypot(l[0] - p[0], l[2] - p[2]) < .5) return;
      if (l) { pos.set(l, n * 12); pos.set(p, n * 12 + 6); n = (n + 1) % MAX; b.needsUpdate = true; }
      last[k] = p;
    },
  };
}
