// Build offline with bun build game.js --outfile race.js --minify
import * as T from './lib/three.module.js'
const $=id=>document.getElementById(id),V=T.Vector3,pi=Math.PI,tau=2*pi,{sin,cos,abs,min,max}=Math
const clamp=(x,l,h)=>max(l,min(h,x)),mod=(x,m)=>(x%m+m)%m
let seed=927
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const renderer=new T.WebGLRenderer({canvas:$('view'),antialias:true,alpha:true})
const scene=new T.Scene(),camera=new T.PerspectiveCamera(63,1,.15,850)
scene.fog=new T.FogExp2(0xff928e,.0047)
const fx=$('fx').getContext('2d'),map=$('map').getContext('2d')
function resize(){
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 renderer.setSize(innerWidth,innerHeight,false)
 fx.canvas.width=innerWidth;fx.canvas.height=innerHeight
}
resize();onresize=resize
// A painted sky dome with a slatted sun and scattered stars.
const sky=new T.Mesh(new T.SphereGeometry(650,48,32),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 dir;void main(){
 vec3 d=normalize(dir);
 float y=d.y;
 vec3 c=mix(vec3(1.,.66,.43),vec3(1.,.27,.48),smoothstep(-.02,.19,y));
 c=mix(c,vec3(.32,.15,.62),smoothstep(.13,.48,y));
 c=mix(c,vec3(.055,.04,.26),smoothstep(.39,.85,y));
 vec2 grid=vec2(atan(d.x,d.z),asin(d.y))*80.;
 float seed=fract(sin(dot(floor(grid),vec2(12.9898,78.233)))*4375.5453);
 if(seed>.96)c+=smoothstep(.24,.5,y)*.7*(1.-smoothstep(.01,.11,length(fract(grid)-.5)));
 float r=distance(d,normalize(vec3(-.14,.158,-1.)));
 c+=vec3(.42,.28,.03)*exp(-6.*r);
 if(y>.14 || mod(y,.018)>.008-y*.05)c=mix(c,mix(vec3(1.,.55,.22),vec3(1.,1.,.76),smoothstep(.03,.24,y)),1.-smoothstep(.116,.118,r));
 gl_FragColor=vec4(c,1.);}`
}))
sky.renderOrder=-10;scene.add(sky)
const path=new T.CatmullRomCurve3([[0,0,0],[0,0,-110],[69,0,-194],[190,0,-203],[257,0,-140],[212,0,-34],[302,0,51],[287,0,135],[170,0,186],[75,0,139],[8,0,90]].map(a=>new V(...a)),true)
path.arcLengthDivisions=3000
const L=path.getLength(),N=Math.round(L),pts=Array.from({length:N},(_,i)=>path.getPointAt(i/N))
const at=s=>pts[mod(Math.round(s),N)]
const dirs=pts.map((p,i)=>at(i+1).clone().sub(at(i-1)).normalize())
function frame(s){
 const u=mod(s/L,1)*N,i=Math.floor(u),j=(i+1)%N
 const p=pts[i].clone().lerp(pts[j],u-i),d=dirs[i].clone().lerp(dirs[j],u-i).normalize()
 return {p,d,r:new V(-d.z,0,d.x),point:(x,y=0,z=0)=>new V(p.x-d.z*x+d.x*z,y,p.z+d.x*x+d.z*z)}
}
function bend(s){
 const a=frame(s-6).d,b=frame(s+6).d
 return (a.x*b.z-a.z*b.x)/12
}
// Batch the scenery into vertex-colored triangles.
let xyz=[],rgb=[]
const color=new T.Color()
function tri(a,b,c,col,k=1){
 color.set(col).multiplyScalar(k)
 for(const v of [a,b,c]){xyz.push(v.x,v.y,v.z);rgb.push(color.r,color.g,color.b)}
}
function quad(a,b,c,d,col,k=1){tri(a,b,c,col,k);tri(a,c,d,col,k)}
function flush(parent=scene){
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 parent.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))
 xyz=[];rgb=[]
}
function block(f,x,y,z,w,h,l,col){
 const corners=Y=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>f(x+i*w/2,Y,z+j*l/2))
 let a=corners(y-h/2),b=corners(y+h/2)
 quad(...b,col,1.2)
 for(let i=0;i<4;i++){let j=(i+1)%4;quad(a[i],a[j],b[j],b[i],col,[.76,.48,1,.63][i])}
}
const world=(x,y,z)=>new V(x,y,z)
block(world,120,-3,0,1200,2,1200,0x277294)
for(let i=0;i<2600;i++){
 let x=rand()*720-220,z=rand()*760-390
 block(world,x,-1.99,z,1+rand()*10,.02,.05+rand()*.35,rand()<.25?0xffab92:0x4fc7d1)
}
flush()
for(let i=0;i<70;i++){
 let a=i*tau/70,x=140+cos(a)*380,z=sin(a)*390
 let top=world(x,26+rand()*84,z)
 for(let j=0;j<7;j++){
 let base=t=>world(x+70*cos(t*tau/7),-3,z+70*sin(t*tau/7))
 tri(base(j),base(j+1),top,0x643782,.4+rand())
 }
}
flush()
function building(x,z,h,w){
 const col=[0x34215c,0x523473,0x271c4f,0x342960][iRand(4)]
 block(world,x,h/2-2,z,w,h,w,col)
 block(world,x,h-1,z,w*.66,2,w*.7,col)
 const neon=rand()<.5?0xff629d:0x78efef
 for(let k=0;k<4;k++){
 let a=k*pi/2
 const f=(u,v)=>world(x+cos(a)*(w*.5+.04)+sin(a)*u,v,z+sin(a)*(w*.5+.04)-cos(a)*u)
 function window(u,v,b,t,c){quad(f(u,v),f(u+b,v),f(u+b,v+t),f(u,v+t),c)}
 window(-w/2,h-3,w,.36,neon)
 for(let y=1;y<h-5;y+=2.9)for(let u=-w*.42;u<w*.35;u+=2.45)
 if(rand()<.37)window(u,y,1.45,1,rand()<.5?0xffb285:neon)
 }
 flush()
}
function iRand(n){return Math.floor(rand()*n)}
for(let x=-110;x<430;x+=22)for(let z=-295;z<260;z+=24){
 if(x<25&&z>-230||rand()<.47)continue
 if(pts.some(p=>(p.x-x)**2+(p.z-z)**2<34**2))continue
 building(x,z,10+rand()**2*64,10+rand()*9)
}
function palm(f,x){
 let h=6+rand()*6,lean=rand()*2-1
 const p=(u,y,v)=>f(x+u+lean*y/h,y,v)
 for(let j=0;j<6;j++){
 const b=(i,y,r)=>p(cos(i*pi/3)*r,y,sin(i*pi/3)*r)
 quad(b(j,-2,.36),b(j+1,-2,.36),b(j+1,h,.14),b(j,h,.14),0x482244,.4+j*.14)
 }
 for(let j=0;j<11;j++){
 let a=j*2.4,r=3+rand()*2,t=rand()*3-1
 const leaf=(l,w,y)=>p(cos(a)*r*l-sin(a)*w,h+y,sin(a)*r*l+cos(a)*w)
 for(let side of [-1,1]){
 let m=leaf(.48,0,t*.6+1.15),e=leaf(.5,.68*side,t*.6+.76)
 let c=side<0?0x11374b:0x185365
 tri(leaf(0,0,0),m,e,c);tri(m,e,leaf(1,0,t-1.25),c)
 }
 }
}
const count=Math.round(L/2)
for(let i=0;i<count;i++){
 let s=i*L/count,a=frame(s).point,b=frame((i+1)*L/count).point
 const strip=(x,X,y,Y,c)=>quad(a(x,y),a(X,Y),b(X,Y),b(x,y),c)
 strip(-8,8,0,0,i%2?0x302942:0x312a44)
 if(i%5<2)for(let x of [-2.65,2.65])strip(x-.065,x+.065,.014,.014,0xc6bdd6)
 for(let side of [-1,1]){
 const edge=(x,X,y,Y,c)=>strip(x*side,X*side,y,Y,c)
 edge(7.18,7.35,.012,.012,0xffffff)
 edge(7.42,8.42,.01,.09,i%2?0xff3557:0xffefe5)
 edge(8.42,10,.09,0,0x533958)
 edge(10,10,0,.84,0x292043)
 edge(10,10.4,.84,.84,0x9780a2)
 edge(9.98,9.98,.55,.69,side===1?0x43fff9:0xff437e)
 edge(10.4,10.4,.84,-2.1,0x573663)
 if((i+(side>0?5:0))%11===0)palm(a,side*(11.5+rand()*3))
 if(i%15===0){
 block(a,side*10.25,3,0,.14,6,.16,0x28163e)
 block(a,side*9.2,6,0,2.3,.12,.2,0xffefa8)
 }
 if(i%3===0&&bend(s)*side<-.010){
 let x=side*9.85
 block(a,x,1.65,0,.22,1.6,4.6,0x211434)
 for(let z of [-1.5,0,1.5])for(let v of [-1,1]){
 const p=(u,y)=>a(x-side*.13,1.65+y*v,z+u)
 quad(p(.5,0),p(-.12,.63),p(-.65,.63),p(-.03,0),0xffe334)
 }
 }
 }
 for(let j=0;j<10;j++){
 let x=rand()*14-7,z=rand()*2
 quad(a(x,.007,z),a(x+.035,.007,z),a(x+.035,.007,z+.55),a(x,.007,z+.55),0x494056)
 }
 if(i%24===23)flush()
}
flush()
const start=frame(0).point
for(let i=0;i<32;i++)for(let j=0;j<3;j++){
 const p=(u,v)=>start((i+u)/2-8,.023,(j+v)/2)
 quad(p(0,0),p(1,0),p(1,1),p(0,1),(i+j)%2?0x140b28:0xffffff)
}
for(let x of [-9,9]){
 block(start,x,3,0,.7,6,1,0x24173c)
 block(start,x,3,-.53,.22,6,.07,0xff376c)
}
block(start,0,6,0,19,2.3,1,0x160f2e)
for(let y of [4.86,7.14])block(start,0,y,-.52,19,.09,.1,0x68fffb)
flush()
const label=document.createElement('canvas');label.width=1536;label.height=180
let ctx=label.getContext('2d')
ctx.textAlign='center';ctx.font='italic 1000 134px Arial';ctx.fillStyle='#ffe642';ctx.fillText('SUNSET',465,140)
ctx.fillStyle='#ff4178';ctx.fillText('RUSH',930,140)
for(let sign of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)ctx.fillRect(768+sign*(547+i*35),22+j*35,sign*35,35)
let tex=new T.CanvasTexture(label);tex.colorSpace=T.SRGBColorSpace
let banner=new T.Mesh(new T.PlaneGeometry(17.8,2.08),new T.MeshBasicMaterial({map:tex,transparent:true}))
banner.position.copy(start(0,6,-.57));banner.rotation.y=-Math.asin(frame(0).d.x);scene.add(banner)
function car(paint){
 let group=new T.Group()
 const f=(x,y,z)=>new V(x,y,-z),box=(...args)=>block(f,...args)
 const black=0x110f22,glass=0x222142
 function hull(rows,c){
 let last
 for(let [z,w,y] of rows){
 let r=[f(-w,y,z),f(-w*.84,y+.07,z),f(w*.84,y+.07,z),f(w,y,z)]
 if(last)for(let i=0;i<3;i++)quad(last[i],r[i],r[i+1],last[i+1],c,[.75,1.1,.58][i])
 last=r
 }
 }
 box(0,.43,0,2.06,.52,4.35,paint)
 box(0,.77,-1.58,2.05,.27,1.21,paint)
 for(let s of [-1,1]){
 quad(f(s*.92,.77,-1.75),f(s*.74,1.36,-.53),f(s*.73,1.34,.35),f(s*.93,.7,1.35),glass)
 quad(f(s*.92,.77,-1.75),f(s*.74,1.36,-.53),f(s*.74,1.36,-.37),f(s*.95,.77,-1.16),paint)
 }
 box(0,.2,0,2.14,.16,4.48,black)
 hull([[-2.18,1.04,.85],[-1,1.06,.92],[.88,1,.72],[2.2,.99,.56]],paint)
 hull([[-1.69,.89,.91],[-.53,.74,1.36],[.35,.73,1.34],[1.35,.93,.7]],glass)
 box(0,1.415,-.1,1.31,.055,.88,paint)
 for(let s of [-1,1]){
 box(s*.986,.71,-1.03,.22,.38,2.32,paint)
 box(s*.985,.62,1.12,.18,.28,1.97,paint)
 box(s*1.09,.93,.5,.29,.13,.26,paint)
 for(let z of [-1.43,1.43]){
 box(s*.994,.34,z,.24,.66,.76,0x100d1b)
 box(s*1.12,.34,z,.012,.39,.44,0x493954)
 }
 box(s*.74,1.03,-2,.065,.36,.16,black)
 box(s*1.105,1.21,-2,.045,.19,.38,paint)
 box(s*.72,.31,-2.26,.37,.18,.1,0x92809b)
 box(s*.72,.31,-2.32,.29,.125,.03,black)
 box(s*.73,.55,2.18,.48,.09,.08,0xfffbe4)
 }
 for(let i=0;i<5;i++)box(0,1.024+i*.075,-1.61+i*.195,1.49-i*.035,.038,.1,black)
 box(0,1.21,-2,2.24,.068,.31,black)
 box(0,1.238,-2.145,2.23,.03,.036,paint)
 box(0,.667,-2.191,2.02,.31,.058,black)
 box(0,.447,-2.216,.48,.174,.03,0xffedc1)
 for(let i=-2;i<=2;i++)box(i*.155,.208,-2.235,.043,.168,.19,black)
 flush(group)
 const lights=new T.MeshBasicMaterial({color:0xff264e})
 for(let s of [-1,1])for(let j=0;j<3;j++){
 let lamp=new T.Mesh(new T.BoxGeometry(.209,.136,.04),lights)
 lamp.position.set(s*(.416+j*.242),.678,2.235);group.add(lamp)
 }
 const shadow=new T.Mesh(new T.PlaneGeometry(2.4,4.8),new T.MeshBasicMaterial({color:0x100723,transparent:true,opacity:.65}))
 shadow.rotation.x=-pi/2;shadow.position.y=.033;group.add(shadow)
 for(let x of [-.67,.67]){
 let reflection=new T.Mesh(new T.PlaneGeometry(1.95,2.9),new T.MeshBasicMaterial({map:shine,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 reflection.rotation.x=-pi/2;reflection.position.set(x,.047,2.27);group.add(reflection)
 }
 scene.add(group)
 return {group,paint,lights}
}
// Soft pool of reflected light under the rear bumper.
const halo=document.createElement('canvas');halo.width=halo.height=128
const hc=halo.getContext('2d'),gradient=hc.createRadialGradient(64,64,0,64,64,64)
gradient.addColorStop(0,'#ff194aa0');gradient.addColorStop(1,'#ff194a00')
hc.fillStyle=gradient;hc.fillRect(0,0,128,128)
const shine=new T.CanvasTexture(halo);shine.colorSpace=T.SRGBColorSpace
const cars=[0xffc400,0x00eee3,0xff215c,0x905aff].map(car),player=cars[0]
let elapsed,finished,laps,steer,slip,hit,rank,held=new Set(),audio,motor,volume
function restart(){
 elapsed=-3;finished=false;laps=[];steer=slip=hit=0;rank=4
 cars.forEach((c,i)=>Object.assign(c,{s:[-20,-14,-8,-2][i],x:[-1.65,2,-2,2][i],v:0,finish:0}))
 $('result').hidden=true
}
restart()
function sound(){
 if(audio||!window.AudioContext)return
 audio=new AudioContext()
 motor=audio.createOscillator();motor.type='sawtooth'
 let filter=audio.createBiquadFilter();filter.frequency.value=290
 volume=audio.createGain();volume.gain.value=0
 motor.connect(filter).connect(volume).connect(audio.destination);motor.start()
}
function ping(hz){
 if(!audio)return
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.value=hz;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.34)
 o.connect(g).connect(audio.destination);o.start();o.stop(t+.35)
}
onkeydown=e=>{
 if(e.code.startsWith('Arrow')||e.code==='KeyR'){
 e.preventDefault();held.add(e.code)
 if(e.code==='KeyR'&&!e.repeat)restart()
 sound()
 }
}
onkeyup=e=>held.delete(e.code)
onblur=()=>held.clear()
const key=s=>held.has('Arrow'+s)
const clock=t=>new Date(Math.floor(max(0,t)*1000)).toISOString().slice(14,23)
function tick(dt){
 if(finished)return
 let prev=elapsed;elapsed+=dt
 if(prev<0&&Math.floor(prev)!==Math.floor(elapsed))ping(elapsed>=0?880:440)
 if(elapsed<0)return
 const p=player,k=bend(p.s),throttle=key('Up'),brake=key('Down')
 hit=max(0,hit-dt)
 steer+=((key('Right')-key('Left'))-steer)*(1-Math.exp(-9*dt))
 p.v=clamp(p.v+dt*(brake?-38:throttle?19-.214*p.v:-5.5),0,65)
 const desired=steer*min(15,p.v*.52)-clamp(k*p.v*p.v*.16,-12,12)-p.x*.44*min(1,p.v/16)
 slip+=(desired-slip)*(1-Math.exp(-7*dt))
 slip=clamp(slip,-p.v,p.v)
 p.x+=slip*dt
 if(abs(p.x)>7.15)p.v=max(0,p.v-(p.v>31?24:5)*dt)
 if(abs(p.x)>8.65){p.x=Math.sign(p.x)*8.64;slip=-Math.sign(p.x)*11;if(!hit){p.v*=.83;hit=.55}}
 p.s+=p.v*dt/max(.85,1-k*p.x)
 for(let i=1;i<4;i++){
 const c=cars[i],turn=bend(c.s+12)
 const target=45+i*3.8-abs(turn)*370+clamp((p.s-c.s)*.085,-7,8)
 c.v+=clamp(target-c.v,-17*dt,(12.4+i)*dt)
 c.x+=clamp(([0,4,-3.8,.35][i]+sin(c.s*.027+i)*1.2+turn*47)-c.x,-4*dt,4*dt)
 c.s+=c.v*dt
 if(!c.finish&&c.s>=3*L)c.finish=elapsed
 const gap=c.s-p.s,dx=p.x-c.x
 if(abs(gap)<12&&abs(dx)<2.45){
 let sign=abs(dx)>.1?Math.sign(dx):(c.x>0?-1:1)
 c.x=clamp(c.x-sign*dt*6,-6.1,6.1)
 }
 if(abs(gap)<4.52&&abs(p.x-c.x)<2.23){
 let sign=p.x>=c.x?1:-1
 p.x=c.x+sign*2.23;slip=sign*3
 if(!hit){hit=.32;p.v*=.94}
 }
 }
 rank=1+cars.slice(1).filter(c=>c.s>p.s).length
 if(p.s>=(laps.length+1)*L){
 laps.push(elapsed);ping(1050)
 if(laps.length===3){
 finished=true
 let r=$('result');r.hidden=false
 r.innerHTML='<small>MIRAGE BAY　 /　 FINISH</small><b>'+rank+['','ST','ND','RD','TH'][rank]+' PLACE</b><br>'+clock(elapsed)+'<hr>'+laps.map((t,i)=>'<div>LAP 0'+(i+1)+'<span>'+clock(t-(laps[i-1]||0))+'</span></div>').join('')+'<br><small>R　 다시 시작</small>'
 }
 }
}
const route=new Path2D()
pts.forEach(p=>route.lineTo(210+(p.x-145)*.89,210+(p.z+10)*.89));route.closePath()
function hud(){
 const p=player
 $('pos').textContent=rank;$('lap').textContent=min(3,laps.length+1)
 $('time').textContent=clock(elapsed);$('km').textContent=Math.round(p.v*3.6)
 $('fill').style.transform='scaleX('+p.v/65+')'
 $('center').textContent=elapsed<0?Math.ceil(-elapsed):elapsed<.85?'GO!':''
 $('hint').hidden=finished||elapsed>6&&p.v>1
 $('notice').textContent=finished?'':hit?'CONTACT':abs(p.x)>7.15?'OFF TRACK':laps.length&&elapsed-laps.at(-1)<2.1?(laps.length===2?'FINAL LAP':'LAP 2'):''
 map.clearRect(0,0,420,420)
 for(let [w,c] of [[23,'#170d31cc'],[8,'#ffffffcc']]){
 map.lineWidth=w;map.strokeStyle=c;map.stroke(route)
 }
 map.fillStyle='#fff'
 map.fillRect(210-145*.89-16,216,32,6)
 for(let i=3;i>=0;i--){
 let c=cars[i],q=frame(c.s).p
 map.beginPath();map.arc(210+(q.x-145)*.89,210+(q.z+10)*.89,i?10:14,0,tau)
 map.fillStyle=i?'#'+c.paint.toString(16).padStart(6,'0'):'#ffe624'
 map.fill();map.strokeStyle='#1e1134';map.lineWidth=4;map.stroke()
 }
}
function draw(){
 const p=player,f=frame(p.s),power=p.v/65
 for(let c of cars){
 let a=frame(c.s)
 c.group.position.copy(a.point(c.x,.04))
 c.group.rotation.y=-Math.atan2(a.d.x,-a.d.z)-(c===p?slip*.011:0)
 c.group.rotation.z=c===p?steer*power*.035:0
 c.lights.color.set(c===p&&key('Down')?0xffc4b2:0xff1749)
 }
 camera.position.copy(f.point(p.x*.92,3.36,-7.36-power*.64))
 camera.lookAt(f.point(p.x*.79+slip*.09,1.18,7))
 camera.rotateZ(-clamp(bend(p.s)*power*2,-.045,.045))
 camera.fov=58+power*9;camera.updateProjectionMatrix()
 sky.position.copy(camera.position)
 renderer.render(scene,camera)
 const w=fx.canvas.width,h=fx.canvas.height
 fx.clearRect(0,0,w,h)
 for(let c of cars){
 const dist=camera.position.distanceTo(c.group.position)
 if(dist>65)continue
 for(let x of [-.68,.68]){
 let q=c.group.localToWorld(new V(x,.68,2.29)).project(camera)
 if(q.z>1||q.z<0)continue
 let X=(q.x+1)*w/2,Y=(1-q.y)*h/2,r=h*.72/dist
 let g=fx.createRadialGradient(X,Y,0,X,Y,r)
 g.addColorStop(0,'#ff384cb0');g.addColorStop(1,'#ff003000')
 fx.fillStyle=g;fx.fillRect(X-r,Y-r,2*r,2*r)
 }
 }
 if(power>.77){
 fx.strokeStyle='rgba(255,225,193,'+(power-.77)*.85+')'
 for(let i=0;i<42;i++){
 let a=i*5.2,r=.39+mod(i*.817+elapsed*1.6,.4)
 let pt=l=>[w*(.5+cos(a)*l),h*(.4+sin(a)*l)]
 fx.beginPath();fx.moveTo(...pt(r));fx.lineTo(...pt(r+.09));fx.stroke()
 }
 }
 if(audio){
 motor.frequency.setTargetAtTime(39+p.v*1.04+(p.v%19)*2,audio.currentTime,.05)
 volume.gain.setTargetAtTime(finished||elapsed<0?0:key('Up')?.051:.022,audio.currentTime,.05)
 }
 hud()
}
let before
function animate(t){
 let delta=before===undefined?0:min(.5,(t-before)/1000);before=t
 while(delta>0){let d=min(1/90,delta);tick(d);delta-=d}
 draw();requestAnimationFrame(animate)
}
draw()
requestAnimationFrame(animate)
