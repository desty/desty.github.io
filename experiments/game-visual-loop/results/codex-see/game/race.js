function race(T){
'use strict'
const $=id=>document.getElementById(id), V=T.Vector3, PI=Math.PI, TAU=2*PI, {sin,cos,min,max,abs}=Math, clamp=(v,a,b)=>max(a,min(v,b))
let seed=917
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(64,1,.1,1300),gl=new T.WebGLRenderer({antialias:true})
document.body.prepend(gl.domElement)
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gl.setPixelRatio(min(devicePixelRatio,1.5));gl.setSize(innerWidth,innerHeight)}
resize();window.onresize=resize
scene.fog=new T.FogExp2(0xb4e6f7,.0057)
const sky=new T.Mesh(new T.SphereGeometry(950,40,28),new T.ShaderMaterial({side:T.BackSide,
vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;void main(){vec3 v=normalize(d);float h=max(v.y,0.);
vec3 col=mix(vec3(.85,.96,1.),vec3(.035,.51,.94),pow(min(h*1.75,1.),.56));
float s=max(dot(v,normalize(vec3(-.53,.39,-1.))),0.);
gl_FragColor=vec4(col+vec3(1.,.87,.55)*(.32*pow(s,12.)+.65*pow(s,260.)+smoothstep(.998,.9983,s)),1.);}`}))
scene.add(sky)
function mesh(g,m,parent=scene){let o=new T.Mesh(g,m);parent.add(o);return o}
function texture(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const white=0xfffdf5,red=0xf33839,navy=0x112039,yellow=0xffcc12
let verts=[],colors=[],uv=[],origin=new V(),angle=0
function frame(p,a=0){origin=p;angle=a}
function pt(x,y,z){return new V(origin.x+x*cos(angle)+z*sin(angle),origin.y+y,origin.z-x*sin(angle)+z*cos(angle))}
const palette=new Map()
function quad(a,b,c,d,color,k=1){
 if(!palette.has(color))palette.set(color,new T.Color(color))
 let col=palette.get(color)
 for(let v of [a,b,c,a,c,d]){verts.push(v.x,v.y,v.z);colors.push(col.r*k,col.g*k,col.b*k)}
}
function flush(parent=scene,map=null){
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 if(uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 let m=mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,map}),parent)
 verts=[];colors=[];uv=[];return m
}
function box(x,y,z,w,h,l,col){
 let p=(i,j,k)=>pt(x+i*w/2,y+j*h/2,z+k*l/2)
 let a=p(-1,-1,1),b=p(1,-1,1),c=p(1,1,1),d=p(-1,1,1),e=p(-1,-1,-1),f=p(1,-1,-1),g=p(1,1,-1),i=p(-1,1,-1)
 quad(a,b,c,d,col,.86);quad(e,f,g,i,col,.72);quad(a,d,i,e,col,.97);quad(b,c,g,f,col,.59);quad(d,c,g,i,col,1.1);quad(a,b,f,e,col,.4)
}
function ring(x,y,z,r,h,n,col,top=.7,depth=1){
 let p=(i,t)=>pt(x+cos(i*TAU/n)*r*(t?top:1),y+t*h,z+sin(i*TAU/n)*r*depth*(t?top:1))
 for(let i=0;i<n;i++){
 quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),col,.78-.25*cos((i+.5)*TAU/n))
 quad(p(i,1),p(i+1,1),pt(x,y+h,z),pt(x,y+h,z),col)
 }}
const path=new T.CatmullRomCurve3([[0,0],[0,-85],[-43,-175],[-22,-260],[85,-315],[195,-300],[229,-226],[163,-155],[187,-93],[285,-55],[301,46],[202,119],[80,132],[9,88]].map(([x,z])=>new V(x,0,z)),true)
path.arcLengthDivisions=3000
const L=path.getLength(),wrap=s=>((s%L)+L)%L
function at(s,x=0,y=0){
 let u=wrap(s)/L,p=path.getPointAt(u),t=path.getTangentAt(u)
 return p.set(p.x-t.z*x,y,p.z+t.x*x)
}
function heading(s){let t=path.getTangentAt(wrap(s)/L);return Math.atan2(-t.x,-t.z)}
function roadFrame(s,x=0,y=0){frame(at(s,x,y),heading(s))}
let asphalt=texture(512,512,c=>{
 c.fillStyle='#505564';c.fillRect(0,0,512,512)
 for(let i=0;i<100000;i++){c.fillStyle=rnd()>.5?'#ffffff14':'#00000026';c.fillRect(rnd()*512,rnd()*512,1.4,1.6)}
 for(let x of [91,143,235,277,369,421])for(let i=0;i<70;i++){c.fillStyle='#11172804';c.fillRect(x+rnd()*18-9,0,6,512)}
})
asphalt.wrapT=T.RepeatWrapping;asphalt.anisotropy=4
const N=Math.round(L/2),ds=L/N
for(let i=0;i<N;i++){
 let a=i*ds,b=a+ds
 quad(at(a,-7),at(a,7),at(b,7),at(b,-7),white)
 uv.push(0,i/7,1,i/7,1,(i+1)/7,0,i/7,1,(i+1)/7,0,(i+1)/7)
}
flush(scene,asphalt)
for(let i=0;i<N;i++){
 let a=i*ds,b=a+ds
 function strip(x,u,y,v,col){quad(at(a,x,y),at(a,u,v),at(b,u,v),at(b,x,y),col)}
 for(let j of [-1,1]){
 strip(j*6.78,j*7,.018,.018,white)
 strip(j*7,j*7.85,.015,.09,i%4<2?red:white)
 strip(j*7.85,j*9.6,0,0,0x15bec1)
 strip(j*9.6,j*9.6,-4,.98,i%12<6?0xe8edf2:0x1660ac)
 strip(j*9.6,j*10,.98,.98,white)
 strip(j*9.58,j*9.58,0,.24,navy)
 if(i%5<2)strip(j*2.3,j*2.43,.013,.013,0xd6d9da)
 if(i%40===0)strip(j*8,j*9.55,.03,.03,white)
 }
 strip(9.5,32,-.05,-.05,0x87c955)
 strip(-10,-10,-5,.98,0xb7ab94)
 strip(-9.99,-12.4,.01,.01,0x91cb45)
 strip(-12.4,-13,.01,-5,0xb7956c)
 if(i%90===89)flush()
}
flush()
roadFrame(0)
for(let i=0;i<28;i++)for(let j=0;j<3;j++)box(i*.5-6.75,.024,j*.5,.5,.012,.5,(i+j)%2?white:navy)
for(let i=0;i<4;i++){
 let x=i%2?-2.6:2.6,z=5+i*5
 box(x,.03,z-1.8,3,.02,.14,white)
 for(let j of [-1,1])box(x+1.44*j,.03,z-1.2,.12,.02,1.2,white)
}
flush()
frame(new V())
box(130,-5,0,1800,2,1800,0x00bace)
for(let i=0;i<4000;i++)box(rnd()*700-220,-3.98,rnd()*800-500,1+rnd()*6,.02,.15+rnd()*.5,i%3?0x54dfdd:0x059fc6)
for(let i=0;i<70;i++){
 let a=rnd()*TAU,r=390+rnd()*125
 ring(125+r*cos(a),-6,-100+r*sin(a),45+rnd()*70,22+rnd()*83,7,i%3?0x357fa5:0x408c99,.12)
}
flush()
for(let i=0;i<24;i++){
 let a=TAU*i/24
 for(let k=0;k<9;k++){
 let m=mesh(new T.SphereGeometry(1,9,6),new T.MeshBasicMaterial({color:k%3?0xffffff:0xe9f7ff,fog:false}))
 m.position.set(600*cos(a)+rnd()*120,55+42*sin(i*40)+rnd()*20,600*sin(a)+rnd()*100);m.scale.set(32+rnd()*50,10+rnd()*26,38)
 }}
const leafShadow=texture(256,256,c=>{
 c.translate(128,128);c.fillStyle='#0a1846'
 for(let j=0;j<11;j++){
 c.rotate(2.4);c.beginPath();c.moveTo(0,0)
 c.quadraticCurveTo(46,-26,96+24*sin(j*32),0);c.quadraticCurveTo(56,21,0,0);c.fill()
 }
 c.fillRect(-128,-4,128,8)
})
const shadeMat=new T.MeshBasicMaterial({map:leafShadow,transparent:true,opacity:.32,depthWrite:false})
const shadeGeo=new T.PlaneGeometry(8,6)
function palm(s,x,h){
 if(x<0){
 let shade=mesh(shadeGeo,shadeMat);shade.position.copy(at(s,-5.6,.038));shade.rotation.order='YXZ';shade.rotation.set(-PI/2,heading(s)-.4,0)
 }
 roadFrame(s,x)
 let lean=(x>0?-1:1)*(.7+rnd()*1.4)
 for(let i=0;i<10;i++)for(let n=0;n<7;n++){
 let trunk=(u,a)=>pt(lean*u/10+(.24-u*.01)*cos(a*TAU/7),h*u/10,(.24-u*.01)*sin(a*TAU/7))
 quad(trunk(i,n),trunk(i,n+1),trunk(i+1,n+1),trunk(i+1,n),i%2?0x935337:0xbb7243,.83-.26*cos(n))
 }
 for(let i=0;i<13;i++){
 let a=i*2.4,l=3+rnd()*2.1,rise=i%3*1.35
 function leaf(t,w){let d=t*l,b=sin(t*PI)**.6*w
 return pt(lean+d*cos(a)+b*sin(a),h+sin(t*PI)*1.12+t*rise-t*t*2-abs(b)*.55,d*sin(a)-b*cos(a))}
 for(let j=0;j<7;j++)for(let side of [-1,1]){
 let t=j/7,u=(j+1)/7
 quad(leaf(t,0),leaf(t,side*.67),leaf(u,side*.51),leaf(u,0),[0x128451,0x45b838,0x80ce31,0x087151][i%4],side===1?.83:1)
 }}
}
for(let i=0;i<L;i+=13+rnd()*10){
 palm(i,-10.6,6+rnd()*6);palm(i+7,12+rnd()*3,6+rnd()*7)
 if(rnd()<.24)flush()
}
flush()
for(let i=0;i<L;i+=24){
 roadFrame(i,24)
 if(i<152||i> L-100||i>420&&i<590||i>880&&i<1030){
 let floors=3+Math.floor(rnd()*7)
 box(0,floors*1.6-1,0,14,floors*3.2+2,19,0xffeacd)
 for(let j=0;j<floors;j++){
 let y=j*3.2
 box(-7.2,y+1.5,0,.5,2.4,17,0x3983a2)
 box(-7.8,y+2.86,0,3,.33,19.7,white)
 box(-8.9,y+.55,0,.15,.9,19,0x9cdef0)
 for(let k=-8;k<=8;k+=4)box(-7.54,y+1.52,k,.22,2.75,.32,white)
 if(j===1||j===floors-1)box(-8,y+2.56,0,3.5,.35,19,i%48?0xff6640:0xffb224)
 }
 box(0,floors*3.2,0,8,3,11,white)
 }else{
 for(let j=0;j<5;j++){
 let h=6+rnd()*25
 ring(4,-3,rnd()*22-11,10+rnd()*5,h,7,j%2?0xc68958:0xe4a66a,.64)
 ring(4,h-4,0,8,3,7,0x6aaa36)
 }}
 for(let j=0;j<6;j++)ring(-11,0,j*4-10,2,1+rnd()*2,7,j%2?0x36aa47:0x87d737)
 flush()
}
function turn(s){let d=heading(s-4)-heading(s+4);return Math.atan2(sin(d),cos(d))/8}
for(let s=38;s<L;s+=94){
 roadFrame(s,-47-34*rnd(),-4)
 angle+=.9
 ring(0,0,0,3.9,1.5,8,white,1.35,.33)
 box(0,8,0,.14,15,.14,navy)
 quad(pt(.2,3,0),pt(5,3,0),pt(.2,15,0),pt(.2,15,0),white)
 quad(pt(-.2,2,0),pt(-5,2,0),pt(-.2,13,0),pt(-.2,13,0),s%188===38?0xff5442:yellow)
}
flush()
let banner=texture(1536,192,(c,w,h)=>{
 c.fillStyle='#0b1b38';c.fillRect(0,0,w,h)
 c.fillStyle='#ffe32d';c.fillRect(0,h-10,w,10)
 c.font='italic 1000 143px Arial';c.textAlign='center';c.fillText('APEX',550,143)
 c.fillStyle='white';c.fillText('COAST',1002,143)
 for(let x of [0,1296])for(let i=0;i<5;i++)for(let j=0;j<4;j++)if((i+j)%2)c.fillRect(x+i*48,j*48,48,48)
})
function sign(tex,w,h,x,y,z,a=0){
 let m=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}))
 m.position.copy(pt(x,y,z));m.rotation.y=angle+a
}
for(let s of [0,L*.48]){
 roadFrame(s)
 for(let j of [-1,1]){
 box(j*9.1,3,0,.72,6,1,navy);box(j*9.1,3,.54,.34,5,.1,yellow)
 }
 box(0,7,0,20,2.5,1,navy);sign(banner,20,2.5,0,7,.52)
}
for(let s=5;s<L;s+=8){
 let k=turn(s),j=k>0?-1:1
 if(abs(k)>.009){
 roadFrame(s,9.28*j);angle-=j*.75
 box(0,1.1,0,.14,.8,.12,navy);box(0,2,0,2.65,1.8,.16,navy)
 for(let u of [-.6,.6])for(let t of [-1,1])quad(pt(u-.54*j,2,.1),pt(u+.04*j,2,.1),pt(u+.6*j,2+t*.78,.1),pt(u+.02*j,2+t*.78,.1),yellow)
 }else if(s%32===5){
 for(let side of [-1,1]){
 roadFrame(s,9.94*side);box(0,3,0,.09,6,.09,navy)
 quad(pt(0,6,0),pt(-side*.95,5.55,0),pt(-side*.95,1.7,0),pt(0,1.7,0),s%64===5?yellow:0xff3952)
 }}
}
flush()
frame(new V())
const shadow=texture(128,128,c=>{
 let g=c.createRadialGradient(64,64,12,64,64,64)
 g.addColorStop(0,'#081028ee');g.addColorStop(.65,'#081028aa');g.addColorStop(1,'#08102800')
 c.fillStyle=g;c.fillRect(0,0,128,128)
})
function car(paint,index){
 let root=new T.Group();scene.add(root)
 let body=new T.Group();root.add(body)
 let sh=mesh(new T.PlaneGeometry(3.9,7.1),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}),root)
 sh.rotation.x=-PI/2;sh.position.set(.14,.052,.14)
 const black=0x101423,glass=0x183454
 // Body cross sections from nose to tail
 let sections=[[-2.41,.89,.56],[-2.05,1.04,.79],[-1.32,1.11,.9],[-.5,1.04,.88],[.65,1.06,.87],[1.34,1.14,1.01],[2.18,1.09,.98],[2.34,1,.87]]
 function shell([z,w,h]){return [[-w*.9,.23],[-w,.44],[-w,h-.13],[-w*.82,h],[w*.82,h],[w,h-.13],[w,.44],[w*.9,.23]].map(([x,y])=>pt(x,y,z))}
 for(let i=1;i<sections.length;i++){
 let a=shell(sections[i-1]),b=shell(sections[i])
 for(let k=0;k<7;k++)quad(a[k],b[k],b[k+1],a[k+1],paint,[.52,.78,.96,1.13,.89,.68,.43][k])
 for(let side of [-1,1]){
 let q=(s,x)=>pt(side*x,s[2]+.008,s[0])
 quad(q(sections[i-1],.035),q(sections[i-1],.24),q(sections[i],.24),q(sections[i],.035),black)
 }}
 box(0,.49,0,1.97,.52,4.65,paint)
 box(0,.235,0,2.06,.14,4.76,black)
 // Sloping tinted canopy
 let roof=[[-1.14,.87,.9],[-.29,.73,1.42],[.54,.72,1.43],[1.52,.88,.99]]
 for(let i=1;i<roof.length;i++){
 let q=(n,t,y=0)=>pt(roof[n][1]*t,roof[n][2]+y,roof[n][0])
 quad(q(i-1,-1),q(i-1,1),q(i,1),q(i,-1),i===2?paint:glass)
 for(let j of [-1,1]){
 quad(q(i-1,j),q(i,j),pt(j*.97,.85,roof[i][0]),pt(j*.97,.85,roof[i-1][0]),black)
 quad(q(i-1,j,.01),q(i-1,j*.88,.01),q(i,j*.88,.01),q(i,j,.01),paint)
 if(i===2)quad(q(1,j*.05,.01),q(1,j*.33,.01),q(2,j*.33,.01),q(2,j*.05,.01),black)
 }}
 for(let i=0;i<5;i++)box(0,1.33-i*.067,.8+i*.154,1.29,.026,.044,0x091625)
 box(0,.731,2.339,2.02,.27,.055,black)
 box(0,.395,2.36,1.92,.25,.09,black)
 box(0,.571,2.39,.5,.17,.045,white)
 box(0,.577,2.416,.36,.066,.008,navy)
 for(let j of [-1,1]){
 box(j*.69,.997,1.95,.084,.35,.18,black)
 box(j*1.09,1.195,2,.05,.17,.43,black)
 box(j*1.11,1,-.62,.3,.14,.22,paint)
 box(j*.75,.409,2.412,.38,.152,.06,0xa1a4aa)
 box(j*.75,.409,2.45,.32,.108,.03,black)
 for(let i=0;i<3;i++){
 box(j*(.47+i*.181),.749,2.385,.143,.119,.03,0xff1735)
 box(j*(.47+i*.181),.765,2.402,.127,.035,.012,0xffac91)
 box(j*(.08+i*.16),.255,2.385,.048,.16,.19,black)
 }
 for(let z of [-1.48,1.48]){
 for(let [radius,width,color] of [[.41,.345,0x10121b],[.289,.356,0x596179],[.2,.36,black]]){
 let wheel=mesh(new T.CylinderGeometry(radius,radius,width,20),new T.MeshBasicMaterial({color}),root)
 wheel.rotation.z=PI/2;wheel.position.set(j*.964,.42,z)
 }}
 }
 box(0,1.19,2,2.19,.072,.31,black);box(0,1.201,2.161,2.15,.036,.018,paint)
 flush(body)
 let brake=mesh(new T.BoxGeometry(.75,.049,.03),new T.MeshBasicMaterial({color:0xff1333}),body)
 brake.position.set(0,.815,2.39)
 return {root,body,brake,index,paint}
}
let cars=[car(0xffc400,0),car(0xff293b,1),car(0x168cff,2),car(0xc949fa,3)],me=cars[0]
let keys=new Set(),elapsed,finished,rank,steer,lapTimes,lastLap,engine,gain
function reset(){
 elapsed=-3;finished=false;rank=4;steer=0;lapTimes=[];lastLap=0
 cars.forEach((c,i)=>Object.assign(c,{s:0,offset:20-i*5,x:i%2?2.6:-2.6,v:0,drift:0,finish:0}))
 $('results').style.display='none'
}
function sound(){
 if(engine||!window.AudioContext)return
 let ctx=new AudioContext();engine=ctx.createOscillator();engine.type='sawtooth';gain=ctx.createGain();gain.gain.value=0
 let f=ctx.createBiquadFilter();f.frequency.value=330;engine.connect(f).connect(gain).connect(ctx.destination);engine.start()
}
window.onkeydown=e=>{
 if(e.code.startsWith('Arrow')){e.preventDefault();sound()}
 if((e.code==='KeyR'||e.key==='r'||e.key==='R')&&!e.repeat)reset()
 keys.add(e.code)
}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=()=>{keys.clear();if(gain)gain.gain.value=0}
let key=s=>Number(keys.has('Arrow'+s))
function fmt(t){let n=Math.floor(max(t,0)*1000),pad=v=>String(v).padStart(2,'0');return pad(Math.floor(n/60000))+':'+pad(Math.floor(n/1000)%60)+'.'+String(n%1000).padStart(3,'0')}
function tick(dt){
 if(finished)return
 elapsed+=dt
 if(elapsed<0)return
 steer+=((key('Right')-key('Left'))-steer)*(1-Math.exp(-dt*10))
 for(let c of cars){
 let i=c.index,s=c.s-c.offset,k=turn(s)
 if(!i){
 c.v=clamp(c.v+dt*(key('Down')?-36:key('Up')?16-.166*c.v:-5.8),0,68)
 let target=steer*min(c.v*.66,8.5+c.v*.053)-k*c.v*c.v*.075-Math.sign(c.x)*max(0,abs(c.x)-4.4)*1.6*min(1,c.v/15)
 c.drift+=(target-c.drift)*(1-Math.exp(-dt*6))
 }else{
 let target=[0,56,62,66][i]-abs(turn(s+25))*335+2*sin(elapsed*.8+i)
 c.v+=clamp(target-c.v,-23*dt,(12+i*.85)*dt)
 let lane=[0,3.9,-3.9,.2][i]+sin(s*.023+i)*.92
 c.drift=clamp((lane-c.x)*1.6,-4,4)
 }
 c.x+=c.drift*dt
 if(abs(c.x)>6.53&&c.v>40)c.v=max(40,c.v-dt*21)
 if(abs(c.x)>8.28){c.x=Math.sign(c.x)*8.28;c.drift=0;c.v=min(c.v,39)}
 c.s+=c.v*dt/(1-k*c.x)
 
 }
 for(let a of cars)for(let b of cars){
 if(a.index>=b.index)continue
 let d=wrap(a.s-a.offset-b.s+b.offset+L/2)-L/2,dx=a.x-b.x
 if(abs(d)<4.82&&abs(dx)<2.28){
 let f=Math.sign(dx||1)*(2.28-abs(dx))
 if(abs(d)>4.25&&abs(dx)<1.9){
 let back=d>0?b:a,front=d>0?a:b
 back.v=min(back.v,front.v);back.s-=4.82-abs(d)
 f=Math.sign(dx||1)*dt*3.7
 }
 a.x=clamp(a.x+f*.5,-8.28,8.28);b.x=clamp(b.x-f*.5,-8.28,8.28)
 }}
 for(let c of cars)if(c.s-c.offset>=3*L&&!c.finish)c.finish=elapsed
 rank=1+cars.slice(1).filter(c=>c.finish&&c.finish<elapsed||c.s-c.offset>me.s-me.offset).length
 if(me.s-me.offset>=(lapTimes.length+1)*L){lapTimes.push(elapsed-lastLap);lastLap=elapsed}
 if(me.s-me.offset>=3*L){
 finished=true
 $('results').innerHTML='<label>APEX COAST　 /　 FINISH</label><h1>'+rank+'위　'+fmt(elapsed)+'</h1>'+lapTimes.map((v,i)=>'<p>LAP '+(i+1)+'　　 '+fmt(v)+'</p>').join('')+'<p><b>R</b>　다시 시작</p>'
 $('results').style.display='block'
 }
}
let route=new Path2D()
function mapPoint(p){return [245+(p.z+91)*.91,180-(p.x-126)*.91]}
for(let i=0;i<=250;i++)route.lineTo(...mapPoint(at(i*L/250)))
function hud(){
 $('pos').textContent=rank;$('lap').textContent=min(3,lapTimes.length+1);$('time').textContent=fmt(elapsed)
 $('speed').textContent=Math.round(me.v*3.6)
 $('center').textContent=elapsed<0?Math.ceil(-elapsed):elapsed<.8?'GO!':''
 let split=lapTimes.length&&!finished&&elapsed-lastLap<2.1
 $('split').textContent=split?('LAP '+lapTimes.length+' TIME')+'　'+fmt(lapTimes.at(-1)):''
 $('split').style.display=split?'block':'none'
 $('hint').style.display=me.s<65?'block':'none'
 let c=$('map').getContext('2d');c.clearRect(0,0,500,360)
 c.strokeStyle='#08142bcc';c.lineWidth=28;c.stroke(route);c.strokeStyle='white';c.lineWidth=10;c.stroke(route)
 let [fx,fy]=mapPoint(at(0))
 for(let x=-1;x<1;x++)for(let y=-3;y<3;y++){
 c.fillStyle=(x+y)%2?'white':'#09152c';c.fillRect(fx+x*8,fy+y*8,8,8)
 }
 for(let i=3;i>=0;i--){
 let a=cars[i];c.beginPath();c.arc(...mapPoint(a.root.position),i?13:20,0,TAU);c.fillStyle=i?'#'+a.paint.toString(16):'#ffe330';c.fill();c.strokeStyle='#07172a';c.lineWidth=5;c.stroke()
 }
 c=$('dial').getContext('2d');c.clearRect(0,0,500,430)
 c.fillStyle='#09162bd9';c.beginPath();c.arc(250,245,201,.77*PI,2.23*PI);c.fill()
 for(let i=0;i<50;i++){
 c.beginPath();c.arc(250,245,214,(.78+i*.029)*PI,(.805+i*.029)*PI)
 c.lineWidth=23;c.strokeStyle=i<me.v/68*50?i>42?'#ff5239':'#ffe32d':'#ffffff77';c.stroke()
 }
 c.fillStyle='#ffe32d';c.fillRect(198,326,104,53);c.fillStyle='#07162b';c.font='italic 900 43px Arial';c.textAlign='center';c.fillText(me.v<.1?'N':min(6,1+Math.floor(me.v/12)),250,369)
}
const wind=$('wind').getContext('2d')
function speedLines(v){
 wind.clearRect(0,0,1280,720)
 if(v<.75||finished)return
 wind.lineWidth=1.6
 for(let i=0;i<40;i++){
 let phase=(elapsed*1.73+i*.617)%1,a=i*2.4,r=.68+phase*.55
 let dx=710*cos(a),dy=410*sin(a)
 wind.strokeStyle='rgba(255,255,255,'+((v-.75)*.87*sin(phase*PI))+')'
 wind.beginPath();wind.moveTo(640+r*dx,335+r*dy);wind.lineTo(640+(r+.19)*dx,335+(r+.19)*dy);wind.stroke()
 }
}
function draw(){
 for(let c of cars){
 let s=c.s-c.offset
 c.root.position.copy(at(s,c.x));c.root.rotation.y=heading(s)-c.drift*.014
 c.body.rotation.z=c.index?0:steer*.034;c.brake.visible=!c.index&&!!key('Down')
 }
 let s=me.s-me.offset,v=me.v/68
 cam.position.copy(at(s,me.x,3.13+v*.35)).add(new V(0,0,7.65+v*.55).applyAxisAngle(new V(0,1,0),heading(s)))
 cam.lookAt(at(s+13,me.x*.84,.6+v*.56));cam.rotateZ(-steer*.024*v);cam.fov=61+v*9;cam.updateProjectionMatrix()
 sky.position.copy(cam.position)
 if(engine){engine.frequency.value=43+me.v*.93+(me.v%12)*3.6;gain.gain.value=finished||!document.hasFocus()?0:me.v?.024:0}
 speedLines(v);hud();gl.render(scene,cam)
}
reset()
let then=performance.now()
function loop(now){
 let dt=min(.25,(now-then)/1000);then=now
 while(dt>0){let h=min(dt,1/90);tick(h);dt-=h}
 draw();requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
}
