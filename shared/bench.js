import * as T from './assets/vendor/three.module.min.js'
export function make(host,kind){
 const r=new T.WebGLRenderer({antialias:true,alpha:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,6.25,-6.25,.1,100)
 cam.position.z=35
 r.setSize(Math.min(1120,Math.max(600,host.clientWidth*1.6)),Math.min(700,Math.max(375,host.clientWidth)),false)
 const canvas=r.domElement;host.append(canvas);canvas.tabIndex=0;canvas.setAttribute('aria-label','ঘোরানো যায় এমন ত্রিমাত্রিক মডেল')
 const group=new T.Group();scene.add(group)
 scene.add(new T.HemisphereLight(0xe4f6ff,0x577d9d,1.9))
 for(let [x,y,z,p] of [[-5,8,6,2.2],[6,4,-3,2.8]]){const l=new T.DirectionalLight(0xffffff,p);l.position.set(x,y,z);scene.add(l)}
 const draw=()=>r.render(scene,cam)
 const zoom=document.createElement('button')
 zoom.textContent='বড়'
 zoom.onclick=()=>{cam.zoom=cam.zoom===1?1.45:1;zoom.textContent=cam.zoom===1?'বড়':'ছোট';cam.updateProjectionMatrix();draw()}
 const reset=()=>{cam.zoom=1;zoom.textContent='বড়';cam.updateProjectionMatrix();group.rotation.set(['current','ohm','switchCircuit','circuit','watts'].includes(kind)?1.06:.22,-.16,0,'XYZ');draw()}
 const turn=(x,y)=>{group.rotation.y+=x;group.rotation.x=Math.max(-1.4,Math.min(1.4,group.rotation.x+y));draw()}
 canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId)
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))turn(e.movementX*.012,e.movementY*.012)}
 canvas.ondblclick=reset
 canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();turn((e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0),(e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0))}}
 for(let [label,fn] of [['↶',()=>turn(-.32,0)],['সামনে',()=>{group.rotation.set(0,0,0);draw()}],['ওপর থেকে',()=>{group.rotation.set(1.42,0,0);draw()}],['↷',()=>turn(.32,0)]]){const b=document.createElement('button');b.textContent=label;b.onclick=fn;b.setAttribute('aria-label',label==='↶'?'বামে ঘোরাও':label==='↷'?'ডানে ঘোরাও':label);host.append(b)}
 reset()
 host.append(zoom)
 const mats=new Map(),geo=new Map()
 function mesh(key,create,c,x,y,z,alpha=1){
  let k=c+'-'+alpha
  if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,metalness:.14,roughness:.26,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1,side:alpha<1?T.DoubleSide:T.FrontSide}))
  if(!geo.has(key))geo.set(key,create())
  const o=new T.Mesh(geo.get(key),mats.get(k));o.position.set(x,y,z);group.add(o);return o
 }
 const ball=(x,y,z,s,c,a=1)=>{let o=mesh('sphere',()=>new T.SphereGeometry(1,18,12),c,x,y,z,a);o.scale.setScalar(s);return o}
 const box=(x,y,z,w,h,d,c,a=1)=>{let o=mesh('box',()=>new T.BoxGeometry(),c,x,y,z,a);o.scale.set(w,h,d);return o}
 const cyl=(x,y,z,w,h,c,a=1)=>{let o=mesh('cylinder',()=>new T.CylinderGeometry(1,1,1,48),c,x,y,z,a);o.scale.set(w,h,w);return o}
 const rod=(a,b,s,c,opacity)=>{let p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p),v=p.add(q).multiplyScalar(.5),o=cyl(...v.toArray(),s,d.length(),c,opacity);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
 const circle=(x,y,z,R,c)=>{let o=mesh('rim',()=>new T.TorusGeometry(1,.025,8,56),c,x,y,z);o.scale.setScalar(R);o.rotation.x=Math.PI/2;return o}
 const cyan=0x35edd8,ice=0xb8ebff,rust=0xe57740,red=0xf45452,amber=0xffbb34,blue=0x2fa1ff,steel=0x8ea9c6,white=0xf5faff,dark=0x273b53
 const tau=2*Math.PI,{sin,cos,sqrt}=Math
 function jar(x,R,h,c){
  cyl(x,-1.3,0,R,5.8,ice,.095)
  circle(x,1.6,0,R,ice);circle(x,-4.18,0,R,steel)
  if(h){cyl(x,-4+h/2,0,R*.975,h,c,.4);circle(x,-4+h,0,R*.975,c)}
  for(let i=1;i<11;i++)box(x-R*.68,-4+i*.49,R*.75,i%2?.25:.52,.038,.04,ice)
 }
 function bath({a,b,f,I,t,g}){
  const shade=k=>({Zn:0x9cadbb,Cu:rust,Ag:0xe4f2ff,Fe:0x657182})[k],liquid=k=>k==='Cu'?blue:k==='Fe'?0x5fc698:ice
  box(0,-4.44,0,16,.39,6.5,dark)
  if(g){
   jar(-4,2.68,3.85,liquid(a));jar(4,2.68,3.85,liquid(b))
   for(let j of [-1,1]){rod([j*2.52,-1,0],[j*2.52,2.28,0],.32,ice,.6);ball(j*2.52,2.28,0,.32,ice,.65)}
   rod([-2.52,2.28,0],[2.52,2.28,0],.32,ice,.6)
  }else jar(0,4.65,3.74,liquid(a))
  const d=g?4.8:3.38
  if(I){
   const u=t%150/150
   ball(-d+.45+u*1.47,-1,1,.25,u<.18?shade(a):cyan)
   ball(d-2.03+u*1.56,-1,1,.25,u>.82?shade(b):cyan)
  }
  for(let j of [-1,1]){
   let x=d*j
   box(x,-.52,0,.89+j*.62*f,5.86,1.85,shade(j<0?a:b))
   box(x,2.18,0,.83,.45,1,j===(g?1:-1)?red:dark)
   rod([x,2.25,0],[x,4.1,0],.095,steel)
   rod([x,4.1,0],[0,4.1,0],.095,steel)
   ball(x,4.1,0,.11,steel)
   for(let i=0;i<5;i++){
    const p=(t/180+i/5)%1
    if(I)ball((j<0?-d:1.55)+p*(d-1.55),4.1,0,.16,cyan)
    let X=g?j*(2.52+1.88*(j>0?p:1-p)):(2*p-1)*(d-.46)
    ball(g?X:(j===1?X:-X),-1-i*.5+(g?0:j*.12),.62,.14,g||j===1?cyan:amber)
    if(g&&I)ball(j*2.52,2.28-3.35*p,0,.115,amber)
   }
   if(j===1)for(let i=0;i<Math.ceil(f*35);i++)ball(d-.46-.31*f,-.55-(i%7)*.39,-.71+Math.floor(i/7)*.32,.14,shade(b))
  }
  box(0,4.1,0,3.1,1.27,1.25,g?0xbb844e:dark)
  if(g){for(let i of [-1,-.58,.54,1])box(i,4.1,0,.18,1.32,1.31,Math.abs(i)===1?dark:red)}
  else for(let j of [-1,1]){box(j*.7,4.1,.66,.6,.13,.08,j===-1?red:ice);if(j===-1)box(j*.7,4.1,.66,.13,.6,.08,red)}
 }
 function solids([x,y,z],t){
  if(kind==='cubic'){
   let s=7/(x+y)
   for(let i=0;i<8;i++){
    const sides=[1,2,4].map(n=>i&n?y:x),centres=[1,2,4].map(n=>i&n?x*s/2+.16:-y*s/2-.16)
    box(...centres,...sides.map(a=>a*s),[cyan,blue,amber,rust][[1,2,4].filter(n=>i&n).length])
   }
  }else if(kind==='height'||kind==='elevation'){
   let h=kind==='height'?y*Math.tan(x*Math.PI/180):x,k=8/Math.max(y,h),d=y*k,H=h*k
   box(0,-4.12,0,11,.24,4,dark);cyl(-d/2,-4+H/2,0,.16,H,ice)
   rod([-d/2,H-4,0],[d/2,-4,0],.065,amber);rod([-d/2,-3.97,0],[d/2,-3.97,0],.072,cyan)
   ball(-d/2,H-4,0,.23,red)
  }else if(kind==='chord'){
   circle(0,0,0,4,ice).rotation.x=0
   let h=.4*x,k=sqrt(Math.max(0,16-h*h))
   rod([-k,h,0],[k,h,0],.11,cyan);if(h)rod([0,0,0],[0,h,0],.085,amber)
   rod([0,0,0],[k,h,0],.06,ice);ball(0,0,0,.21,red)
  }else if(['hyp','triangle','vector','slope','addvec'].includes(kind)){
   let u=kind==='addvec'?x+2*z:x,v=kind==='addvec'?y+z:y
   const add=kind==='addvec',mx=Math.min(0,x,u),my=Math.min(0,add?y:0,v),dx=Math.max(0,x,u)-mx,dy=Math.max(0,add?y:0,v)-my
   let s=Math.min(14/(dx||1),8.4/(dy||1)),A=[-(mx+dx/2)*s,-(my+dy/2)*s,0]
   let B=[A[0]+x*s,A[1]+(add?y*s:0),0],C=[A[0]+u*s,A[1]+v*s,0]
   for(let [p,q,c] of [[A,B,cyan],[B,C,amber],[A,C,red]])if(p.join()!=q.join()){
    const offset=add&&c===red?.22:0
    rod([p[0],p[1],offset],[q[0],q[1],offset],.113,c)
    if(add||kind==='vector'&&c===red){
     const a=Math.atan2(q[1]-p[1],q[0]-p[0])
     for(let d of [-.5,.5])rod([q[0],q[1],offset],[q[0]-.78*cos(a+d),q[1]-.78*sin(a+d),offset],.11,c)
    }
   }
   if(!add&&x&&y){
    const h=Math.sign(x)*Math.min(.62,Math.abs(x*s/3)),v1=Math.sign(y)*Math.min(.62,Math.abs(y*s/3))
    rod([B[0]-h,B[1],0],[B[0]-h,B[1]+v1,0],.04,ice);rod([B[0]-h,B[1]+v1,0],[B[0],B[1]+v1,0],.04,ice)
   }
   for(let p of [A,B,C])ball(...p,.17,ice)
  }else if(kind==='hydro'){
   // Acyclic terminal alkene/alkyne or alkane. Show each C–H explicitly.
   const step=2.18
   for(let i=0;i<x;i++){
    let X=(i-(x-1)/2)*step,order=i===0?y:1,H=4-(i===0?0:i===1?y:1)-(i===x-1?0:order)
    ball(X,0,0,.56,dark)
    if(i<x-1)for(let j=0;j<order;j++)rod([X,(j-(order-1)/2)*.29,0],[X+step,(j-(order-1)/2)*.29,0],.09,steel)
    for(let j=0;j<H;j++){
     let a=tau*j/H+i*.9,d=i===0?(H===1?-1.43:-.65):i===x-1?.65:0
     let P=[X+d,(H===1&&i===0?0:1.4)*cos(a),(H===1&&i===0?0:1.4)*sin(a)]
     ball(...P,.31,white);rod([X,0,0],P,.075,ice)
    }
   }
  }else if(kind==='collision'){
   const V=x*y/(y+z),p=x*t<5?-7+x*t:-2+(t-5/x)*V,q=x*t<5?0:p+2
   box(0,-1.5,0,18,.25,3,steel)
   for(let [X,M,C] of [[p,y,amber],[q,z,cyan]]){
    box(X,-.67,0,2,.69,1.66,C);box(X,-.14+M*.07,0,1.3,.33+.14*M,1.48,C)
    for(let j of [-1,1])for(let i of [-1,1])rod([X+j*.58,-1.07,i*.75],[X+j*.58,-1.07,i*.99],.32,dark)
   }
  }else if(kind==='cylinder'){

   const s=9/Math.max(x*2,y),R=x*s,H=y*s
   cyl(0,0,0,R,H,blue,.35);for(let j of [-1,1])circle(0,j*H/2,0,R,ice)
   rod([0,H/2,0],[R,H/2,0],.09,amber);rod([0,H/2,0],[0,-H/2,0],.08,cyan)
  }else if(['fall','conserve','buoyant','pressure','spring','osc','vessel','molar','salt','average'].includes(kind)){
   if(kind==='spring'||kind==='osc'){
    const h=kind==='spring'?3+5*x/y:5-z*.35*cos(tau*x/y)
    box(0,4.5,0,6,.35,3,steel)
    let p=i=>[.75*cos(i*.48),4.35-i*h/104,.75*sin(i*.48)]
    for(let i=0;i<104;i++)rod(p(i),p(i+1),.095,ice)
    box(0,3.54-h,0,2.3,1.6,2,amber)
   }else if(kind==='fall'||kind==='conserve'){
    let frac=kind==='fall'?(y?Math.max(0,1-4.9*x*x/y):0):x/10
    box(0,-4.8,0,10,.36,5,steel);box(-2,0,0,.21,9.5,.22,ice)
    for(let i=0;i<=10;i++)box(-1.72,-4+8*i/10,0,.7,.05,.06,white)
    ball(0,-4+8*frac,0,.62,amber)
   }else if(kind==='average'){
    for(let [i,v] of [x,y,z].entries()){cyl(i*4-4,-4+v*.14,0,1,v*.28,[cyan,amber,blue][i]);circle(i*4-4,-4+(x+y+z)*.28/3,0,1.28,ice)}
   }else if(kind==='vessel'){
    jar(-3,2,5.3*y/100,blue);jar(3,2,5.3*x/100,blue)
    const h=5.3*(x-y)/100
    cyl(3,-4+h*.5,0,1.95,h,amber)
   }else{
    const h=kind==='molar'?x/200:kind==='salt'?y/40:4
    jar(0,3.62,h,blue)
    if(kind==='buoyant')box(0,x>1000?-2.8:1.2-2.4*x/1000,0,2.4,2.4,2.4,amber)
    else if(kind==='pressure'){rod([0,4,0],[0,-.35*x,0],.043,ice);ball(0,-.35*x,0,.45,amber)}
    else for(let i=0;i<Math.round(kind==='salt'?x*4:y*60);i++)ball(2.85*cos(3*i)*sin(i),-4+h*(.12+.76*((i*17)%61)/61),2.75*sin(i*3),.12,ice)
   }
  }else if(kind==='elbow'){
   let q=[4.8*cos(Math.PI*x/180),4.8*sin(Math.PI*x/180)-1,0]
   rod([-5,-1,0],[0,-1,0],.56,ice);ball(0,-1,0,.79,amber)
   for(let j of [-.32,.32])rod([0,-1,j],[q[0],q[1],j],.28,white)
   rod([-3,0,0],[q[0]*.45,q[1]*.45+.2,0],.22+x/450,red)
  }else if(kind==='thorax'){
   cyl(0,3.36,0,.39,3.2,ice)
   for(let j of [-1,1]){
    rod([0,2,0],[j*2.2,0,0],.29,white)
    ball(j*2.14,.36-x*.06,0,1,0xff797d,.63).scale.set(1.43+.062*x,2.32+x*.107,1.56+x*.047)
   }
   ball(0,-4.55,0,1,cyan,.55).scale.set(5,2.38-.2*x,2.6)
  }else if(kind==='dna'){
   let n=[28,20,10][x-1]
   for(let i=0;i<n;i++){
    let a=i*tau/10.5,Y=(i-(n-1)/2)*9/n
    for(let j of [-1,1]){let p=[j*2.36*cos(a),Y,j*2.36*sin(a)]
     ball(...p,.26,ice);rod(p,[0,Y,0],.15,(i%2?[red,cyan]:[amber,blue])[j===1?0:1])
     if(i)rod(p,[j*2.36*cos(a-tau/10.5),Y-9/n,j*2.36*sin(a-tau/10.5)],.14,ice)}
   }
  }else chemistry(x,y,z,t)
 }

 function chemistry(x,y,z,t){
  if(kind==='covalent'){
   const c=[ice,red,blue][x-1]
   for(let j of [-1,1])ball(j*2.57,0,0,1.69,c)
   for(let i=0;i<x;i++)rod([-2.5,.64*(i-(x-1)/2),0],[2.5,.64*(i-(x-1)/2),0],.16,white)
  }else if(kind==='molecule'){
   for(let i=0;i<x;i++){
    let X=(i%4-1.5)*4.1,Y=i<4?1.75:-2.32
    ball(X,Y,0,.92,red)
    for(let j of [-1,1]){let p=[X+j*1.28,Y+.99*cos(i),.99*sin(i)];ball(...p,.53,white);rod([X,Y,0],p,.15,ice)}
   }
  }else if(['trend','atom','period','groups'].includes(kind)){
   ball(0,0,0,.74,rust)
   for(let [i,n] of [Math.min(2,x),Math.max(0,Math.min(8,x-2)),Math.max(x-10,0)].entries()){
    if(!n)continue
    let R=1.6+i*1.67
    circle(0,0,0,R,i===Math.ceil((x-2)/8)?amber:steel).rotation.x=0
    for(let j=0;j<n;j++)ball(R*cos(j*tau/n),R*sin(j*tau/n),0,.28,cyan)
   }
  }else if(kind==='soap'){
   ball(0,0,0,2.4,amber)
   for(let i=0;i<x;i++){
    let a=2*i/x-1,b=sqrt(1-a*a),v=[b*cos(i*2.4),a,b*sin(i*2.4)]
    rod(v,v.map(j=>j*4),.14,rust);ball(...v.map(j=>j*4),.45,cyan)
   }
  }else if(kind==='brass'||kind==='metal'||kind==='ore'){
   for(let i=0;i<100;i++){
    let X=(i%5-2)*1.55,Y=(Math.floor(i/5)%5-2)*1.55,Z=(Math.floor(i/25)-1.5)*1.55
    ball(X,Y,Z,.69,kind==='brass'?((i*37)%100<x?rust:steel):kind==='ore'?((i*37)%100<y?rust:dark):steel)
    if(kind==='metal'&&i%3===0)ball(((X+5-x*t*.8)%9+9)%9-4.5,Y+.7,Z,.18,cyan)
   }
  }else if(kind==='phase'||kind==='phasePhysics'||kind==='diffuse'){
   const gas=kind==='diffuse',L=gas?2.6:4.2
   for(let j of gas?[-1,1]:[0]){
    box(j*4,0,0,2*L,8,2*L,ice,.09)
    for(let i=0;i<48;i++){
     let a=i*7.81,b=i*5.29,k=t*(gas?sqrt(16/(j===-1?x:y)):sqrt((273+x)/298))
     let X=(i%4-1.5)*1.5,Y=(Math.floor(i/4)%4-1.5)*1.5,Z=(Math.floor(i/16)-1)*1.5
     if(gas||x>=100){X=(L-.38)*sin(a+k);Y=3.6*sin(b+k*1.18);Z=(L-.38)*cos(b+a+k*.88)}
     else if(x>0){X=3.6*sin(a+k*.5);Y=-2+1.5*sin(b+k*.44);Z=3.6*cos(b+a+k*.48)}
     else{X+=.09*cos(k*8+i);Y+=.09*sin(k*8+i)}
     ball(j*4+X,Y,Z,gas?.28:.35,j===1?amber:cyan)
    }
   }
  }else if(kind==='unitcircle'||kind==='radian'||kind==='circle'||kind==='arc'){
   let a=x*tau/360,radius=kind==='arc'?2.1+.22*y:4
   circle(0,0,0,radius,steel).rotation.x=0
   rod([-5,0,0],[5,0,0],.045,ice);rod([0,-5,0],[0,5,0],.045,ice)
   let P=[radius*cos(a),radius*sin(a),0]
   rod([0,0,0],P,.085,cyan);ball(...P,.21,white)
   if(Math.abs(P[1])>.001)rod(P,[P[0],0,0],.09,amber)
   for(let i=0;i<Math.min(x,360);i+=3)ball(radius*cos(i*tau/360),radius*sin(i*tau/360),0,.132,cyan)
  }
 }
 // Optional spatial apparatus. Geometry is rebuilt on control changes only.
 let animate=null,frame=null,frozen=false,clock=0,stamp=0
 const play=document.createElement('button')
 play.textContent='থামাও';play.hidden=true;host.append(play)
 function loop(now){
  frame=null
  if(!animate||frozen)return
  if(host.getClientRects().length&&!document.hidden){
   if(now-stamp>=40){clock+=Math.min(.08,(now-stamp)/1000);stamp=now;animate(clock);draw()}
   frame=requestAnimationFrame(loop)
  }
 }
 function wake(){if(animate&&!frame&&!frozen&&host.getClientRects().length)frame=requestAnimationFrame(loop)}
 new ResizeObserver(wake).observe(host)
 document.addEventListener('visibilitychange',wake)
 play.onclick=()=>{frozen=!frozen;play.textContent=frozen?'চালাও':'থামাও';wake()}
 function kit({values:[x,y,z],time=0,connected=true}){
  const tube=(points,color,R=.09)=>{for(let j=1;j<points.length;j++)rod(points[j-1],points[j],R,color)}
  const wire=(a,b,c,d,e,f)=>rod([a,b,c],[d,e,f],.09,steel)
  const slab=(x,y,w,h,c)=>box(x,y,0,w,h,3,c)
  const arrow=(x,y,z,u,v,c)=>{
   if(!u&&!v)return
   const t=Math.atan2(v,u)
   rod([x,y,z],[x+u,y+v,z],.09,c)
   for(let i of [-1,1])rod([x+u,y+v,z],[x+u-.48*cos(t+i*.54),y+v-.48*sin(t+i*.54),z],.085,c)
  }
  const table=()=>box(0,-4.46,0,16,.38,6,dark)
  if(kind==='echo'||kind==='ultrasound'){
   const echo=kind==='echo',d=echo?x*y/2:x*.77,p=-4.7,w=-1+8*Math.atan(d/(echo?100:50))/1.57
   table()
   box(-6,-.7,0,2.3,5,3.7,steel);box(-6,-3.7,0,1,1.3,1,ice)
   for(let i=0;i<6;i++)cyl(-5.1+i*.22,-.75,0,.8+i*.17,.24,i===5?amber:dark).rotation.z=1.571
   if(echo)for(let i=0;i<6;i++)for(let j=0;j<3;j++)box(w,-3.73+1.17*i,(j-1)*1.83,.85,1.11,1.77,i%2?rust:0xb67354)
   else for(let i=0;i<4;i++)box(w+.36*i,-.7,0,.36,6,4,i%2?red:0xe8a08b)
   let waves=Array.from({length:3},(_,i)=>circle(0,-.75,0,1,cyan))
   if(d>0)animate=t=>{
    waves.forEach((o,i)=>{let f=(t/(1.6+2.4*(w+1)/8)+i*.11)%1
     o.position.x=p+(w-p-.38)*(1-Math.abs(1-2*f));o.rotation.set(0,1.571,0);o.scale.setScalar(.99+1.3*f)
     o.material=f<.5?mats.get(cyan+'-1'):mats.get(amber+'-1')})
   }
   else waves.forEach(o=>o.visible=false)
  }else if(kind==='pendulum'){
   table()
   const l=2.7+4.48*Math.atan(x)*2/Math.PI,a=y*Math.PI/180*cos(time*sqrt(z/x)),q=[l*sin(a),4-l*cos(a),0]
   for(let d of [-1,1])rod([0,-4.32,2.5*d],[0,4,1.3*d],.13,steel)
   rod([0,4,-1.55],[0,4,1.55],.18,ice);ball(0,4,0,.22,cyan)
   rod([0,4,0],q,.045,ice);ball(...q,.64,amber)
   for(let i=0;i<=16;i++){let a=(i-8)*y*Math.PI/1440;ball(l*sin(a),4-l*cos(a),0,.055,cyan)}
  }else if(['current','ohm','switchCircuit','circuit','watts'].includes(kind)){
   const net=kind==='circuit',parallel=net&&z===2
   const I=connected?(net?12/(parallel?x*y/(x+y):x+y):kind==='watts'?x:x/y):0
   box(0,-.5,0,16,.34,9,dark)
   const P=(a,b,h=.25)=>[a,h,b]
   const lines=[]
   function path(points,i){
    tube(points,steel,.074)
    if(i){
     const curve=new T.CurvePath()
     for(let j=1;j<points.length;j++)curve.add(new T.LineCurve3(new T.Vector3(...points[j-1]),new T.Vector3(...points[j])))
     lines.push([curve,i,Array.from({length:Math.ceil(curve.getLength()/1.6)},()=>ball(0,0,0,.16,cyan))])
    }
   }
   path([P(-6,-1.5),P(-6,-3.4),P(-4,-3.4)],I)
   path([P(-4,-3.4),P(2,-3.4)],parallel?(connected?12/x:0):I)
   path([P(2,-3.4),P(3,-3.4)],I)
   if(connected)path([P(3,-3.4),P(4.8,-3.4)],I)
   path([P(4.8,-3.4),P(6,-3.4),P(6,3.4),P(-6,3.4),P(-6,1.5)],I)
   for(let a of [3,4.8])ball(a,.25,-3.4,.26,amber)
   rod(P(3,-3.4),connected?P(4.8,-3.4):P(4.35,-3.4,1.7),.15,rust)
   cyl(-6,.25,0,.55,3,blue).rotation.x=1.571
   cyl(-6,.25,I<0?1.2:-1.2,.58,.6,red).rotation.x=1.571
   if(kind==='current'){
    cyl(-1,.25,-3.4,.7,.8,steel);ball(-1,1.26,-3.4,.96,I?amber:ice,.62)
   }else{
    const resistor=(b,r)=>{
     cyl(-1,.25,b,.38,3,rust).rotation.z=1.571
     for(let j=0;j<4;j++)cyl(-2+j*.62,.25,b,.41,.16,[dark,amber,blue,ice][j]).rotation.z=1.571
    }
    resistor(-3.4,net?x:y)
    if(parallel)path([P(-4,-3.4),P(-4,0),P(2,0),P(2,-3.4)],connected?12/y:0)
    if(net)resistor(parallel?0:3.4,y)
   }
   if(I)animate=t=>{for(let [curve,current,beads] of lines)beads.forEach((b,i)=>{
    b.position.copy(curve.getPointAt((1+i/beads.length-(Math.sign(current)*t*(1+4*Math.atan(Math.abs(current)))/curve.getLength())%1)%1));b.position.y+=.53
   })}
  }else if(kind==='coil'){
   table()
   for(let j of [-1,1]){box(0,3.6*j,0,10,1.3,1.6,steel);box(4.3*j,0,0,1.4,6.2,1.6,steel)}
   for(let [a,n,c] of [[-4.3,10,rust],[4.3,Math.max(1,Math.round(30*x/(200+x))),amber]]){
    const pts=Array.from({length:12*n+1},(_,j)=>[a+1.31*cos(j*tau/12),-2.65+5.3*j/(12*n),1.3*sin(j*tau/12)])
    tube(pts,c,.08)
    for(let d of [-1,1])wire(a+1.31,2.65*d,0,Math.sign(a)*7,2.65*d,0)
    wire(Math.sign(a)*7,2.65,0,Math.sign(a)*7,-2.65,0)
    ball(Math.sign(a)*7,0,0,.82,dark)
   }
   const needles=[-7,7].map(a=>box(a,0,.83,.09,1.22,.08,ice))
   const flux=Array.from({length:25},()=>ball(0,0,0,.12,cyan))
   animate=t=>{needles.forEach((o,i)=>o.rotation.z=sin(t*2)*(i?1.5*Math.atan(x/100):1));flux.forEach((o,i)=>{
    let p=(i*4/25+.28*cos(t*2)+4)%4
    o.position.set(p<1?-4.3+8.6*p:p<2?4.3:p<3?4.3-8.6*(p-2):-4.3,p<1?3.6:p<2?3.6-7.2*(p-1):p<3?-3.6:-3.6+7.2*(p-3),1.6)
   })}
  }else if(kind==='net'||kind==='force'||kind==='work'){
   table();slab(0,-2.55,3.7,3.45,rust)
   if(kind==='work'){const L=5.5*y/(4+y);arrow(0,-.8,0,L*cos(x*tau/360),L*sin(x*tau/360),amber);arrow(0,-3.3,2,6*z/(5+z),0,cyan)}
   else{
    let x1=kind==='net'?x:Math.max(0,x),x2=kind==='net'?y:Math.max(0,-x)
    let s=4.8/Math.max(15,x1,x2)
    arrow(1.86,-2.3,0,x1*s,0,cyan);arrow(-1.86,-2.3,0,-x2*s,0,amber)
    arrow(0,1.5,0,kind==='force'?5*Math.tanh(x/y/3):(x1-x2)*s,0,white)
   }
  }else if(kind==='mole'||kind==='acid'||kind==='ion'||kind==='neutral'){
   jar(0,3.35,4.5,blue)
   let N=kind==='mole'?Math.min(40,Math.ceil(x/9)):Math.min(48,kind==='acid'?2*y:x+y)
   for(let j=0;j<N;j++){
    let b=2.6*cos(j*2.4),d=2.4*sin(j*2.4),a=-3.55+(j*1.41)%3.6
    if(kind==='mole'||kind==='neutral'&&j<Math.min(x,y)){
     ball(b,a,d,.32,red);ball(b-.32,a+.24,d,.22,white);ball(b+.32,a+.24,d,.22,white)
    }else ball(b,a,d,.28,kind==='acid'?j%2?cyan:amber:j<x?amber:cyan)
   }
  }else if(kind==='square'||kind==='ratio'||kind==='partition'){
   const total=kind==='ratio'?Math.max(x+y,z+z*y/x):x+y
   let f=kind==='square'?8/total:13/total
   if(kind==='square'){
    for(let [u,a] of [[-y,x],[x,y]])for(let [v,b] of [[-y,x],[x,y]])box(u*f/2,v*f/2,0,a*f-.01,b*f-.01,.73,a===b?u<0?amber:rust:cyan)
   }else for(let i=0;i<2;i++){
    let a=i&&kind==='ratio'?z:x,b=i&&kind==='ratio'?z*y/x:y
    box(-6.5+a*f/2,1.6-i*3,0,a*f,1.6,1.5,cyan);box(-6.5+(a+b/2)*f,1.6-i*3,0,b*f,1.6,1.5,amber)
   }
  }else if(kind==='prob'){
   table();box(0,-1.4,0,12,5.5,4,ice,.15)
   const n=Math.min(40,x+y)
   for(let i=0;i<n;i++)ball(-5+i%10*1.1,-3.5+Math.floor(i/10)*1.1,0,.5,i<Math.round(n*x/(x+y))?red:blue)
  }else return false
  return true
 }


 function update(data){
  if(data.values&&data.values.some(v=>!Number.isFinite(v)||Math.abs(v)>1e6))return
  if(data.values&&['hydro','molecule','metal','salt','molar','arc','radian','covalent'].includes(kind)&&data.values.some(v=>Math.abs(v)>1100))return
  group.clear()
  if(kind==='electro'||kind==='galvanic')bath(data)
  else {
   animate=null
   if(!kit(data))solids(data.values,data.t)
   play.hidden=!animate
   if(animate){animate(clock);wake()}
  }
  draw()
 }
 return {update,reset(){clock=0;frozen=false;play.textContent='থামাও';reset();wake()}}
}
