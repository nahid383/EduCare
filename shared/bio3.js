import * as T from './assets/vendor/three.module.min.js'
// Rotatable structural companion to the labelled process diagrams.
export function create(host,id){
 const gl=new T.WebGLRenderer({alpha:true,antialias:true}),canvas=gl.domElement
 gl.setSize(innerWidth<600?480:700,innerWidth<600?480:700,false);host.append(canvas);canvas.tabIndex=0
 const camera=new T.OrthographicCamera(-6,6,6,-6,.1,100),scene=new T.Scene(),g=new T.Group()
 camera.position.z=22;scene.add(g,new T.HemisphereLight(0xfffaff,0x899bbd,1.5))
 const lamp=new T.DirectionalLight(0xfff5dd,2.6);lamp.position.set(-5,9,9);scene.add(lamp)
 const draw=()=>gl.render(scene,camera),reset=()=>{g.rotation.set(.1,-.24,0);draw()}
 const turn=(x,y)=>{g.rotation.y+=x;g.rotation.x=Math.max(-1.4,Math.min(1.4,g.rotation.x+y));draw()}
 canvas.setAttribute('aria-label','গঠন ঘোরাতে টানো বা তীরচিহ্ন চাপো')
 canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId)
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))turn(e.movementX*.012,e.movementY*.012)}
 canvas.onkeydown=e=>{const keys={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]};if(keys[e.key]){e.preventDefault();turn(...keys[e.key])}}
 for(const [txt,fn] of [['↶',()=>turn(-.4,0)],['সামনে',()=>{g.rotation.set(0,0,0);draw()}],['↷',()=>turn(.4,0)],['আগের দৃশ্য',reset]]){
  const b=document.createElement('button');b.textContent=txt;b.onclick=fn;host.append(b)
 }
 const red=0xef575e,vein=0x338adb,skin=0xba4353,pink=0xf799a0,green=0x57b260,cyan=0x52e7e7,bone=0xffdfb4,seed=0xe9aa43,light=0xfff097,purple=0xa167ca
 const mat=new Map(),sphere=new T.SphereGeometry(1,26,18),cube=new T.BoxGeometry()
 function put(geo,c,a=1){
  const key=c+' '+a
  if(!mat.has(key))mat.set(key,new T.MeshStandardMaterial({color:c,transparent:a<1,opacity:a,depthWrite:a===1,roughness:.48,side:T.DoubleSide}))
  const o=new T.Mesh(geo,mat.get(key));g.add(o);return o
 }
 function oval(x,y,z,w,h,d,c,a=1,geo=sphere){const o=put(geo,c,a);o.position.set(x,y,z);o.scale.set(w,h,d);return o}
 function tube(c,r,...pts){return put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),36,r,9,false),c)}
 const twig=(p,q,c,r)=>tube(c,r,p,q)
 let clock=0,motion=[],qEnd
 let frame,paused=false,phase=0,last=0,beat=[]
 const btn=document.createElement('button')
 if(['nerve','breath','alveoli','thorax','transpire','osmosis','heart','stoma','kidney'].includes(id)){btn.textContent='থামাও';host.append(btn)}
 const pump=now=>{
  if(paused||!host.getClientRects().length||document.hidden){frame=null;return}
  if(now-last>=48){
   clock+=Math.min(80,now-last)/1000;phase=(phase+Math.min(80,now-last)/1000/(host.dataset.fast==='1'?.85:['thorax','breath'].includes(id)?4.6:1.55))%1;last=now
   const atr=phase>.72?Math.max(0,Math.sin((phase-.72)*Math.PI/.25)):0,vent=phase<.46?Math.sin(phase*Math.PI/.46):0
   for(const [obj,base,k] of beat){
    if(k==='valve')obj.rotation.z=base*(phase<.46?.1:1)
    else obj.scale.copy(base).multiplyScalar(1-(k==='v'?.13*vent:k==='a'?.1*atr:.035*vent))
   }
   for(const f of motion)f(phase)
   draw()
  }
  frame=requestAnimationFrame(pump)
 }
 const wake=()=>{if(!frame&&(id==='heart'||motion.length)&&!paused)frame=requestAnimationFrame(pump)}
 btn.onclick=()=>{paused=!paused;btn.textContent=paused?'চালাও':'থামাও';wake()}
 new ResizeObserver(wake).observe(host);document.addEventListener('visibilitychange',wake)
 function select(i){
  for(const m of g.children)if(m.geometry!==sphere&&m.geometry!==cube)m.geometry.dispose()
  g.clear();motion=[]
  if(id==='heart'){
   const wall=new T.LatheGeometry([[.02,-3.55],[.78,-3.21],[1.57,-2.36],[2.36,-1.05],[2.6,.25],[2.3,1.12],[1.4,1.75],[0,1.9]].map(v=>new T.Vector2(...v)),44)
   const o=put(wall,skin,i===1?1:.23);o.rotation.z=.36;beat=[[o,o.scale.clone(),'wall']];host.dataset.fast=i===2?'1':'0';wake()
   for(let k of [-1,1]){
    const upper=oval(k*1.38,1.48,-.16,1.21,1.18,1.4,k<0?vein:red)
    const lower=oval(k+.25,-.92,.25,.98,k>0?2.03:1.6,1.18,k<0?0x3565be:0xc32942);lower.rotation.z=.32;beat.push([upper,upper.scale.clone(),'a'],[lower,lower.scale.clone(),'v'])
    for(let j of [-1,1]){let valve=oval(k+j*.31,.22,1.1,.27,.14,.29,bone);valve.rotation.z=j*.42;beat.push([valve,j*.42,'valve'])}
   }
   tube(vein,.34,[-2.1,-2,-.4],[-2.3,1.3,-.5],[-2.36,4.14,-.6])
   tube(red,.46,[1,0,.3],[.18,2.6,.1],[.66,3.9,0],[2.25,3.69,-.45],[2.6,-2,-1])
   for(let k of [-1,1]){
    tube(vein,.34,[-.6,-.1,1],[-.24,2.52,1.36],[k*3.9,2.82,.4])
    tube(red,.28,[k*3.9,1.88,-1.66],[1.1,1.5,-.78])
   }
   for(let k=0;k<3;k++)twig([.6+k*.52,3.8,-.1],[.52+k*.56,4.9,-.2],red,.19)
   if(i===1)tube(red,.12,[-1,1.6,1.4],[.37,.2,2.5],[1,-1.3,2],[1.42,-2.78,1.15])
  }else if(id==='breath'||id==='thorax'||id==='alveoli'){
   if(id==='alveoli'){
    if(i!==0){
    oval(0,.8,0,3.34,2.44,1.8,pink,.52);oval(.44,1,.66,1,.95,.85,purple)
    twig([-4,-2.52,0],[4,-2.52,0],red,.74)
    for(let k=-3;k<4;k++)oval(k,-2.52,.75,.51,.24,.14,skin)
   }else{
   twig([0,5,0],[0,1.6,0],bone,.48)
    for(let j=0;j<9;j++){const a=j*.7,x=2.4*Math.sin(a),y=2.4*Math.cos(a)-.6
     oval(x,y,0,1.46,1.56,1.5,pink,.78)
     tube(j<4?vein:red,.12,[x-1,y,1],[x,y-.77,1.43],[x+1,y,1],[x,y+.84,1.34],[x-1,y,1])
    }
   }
   }else{
    const f=i===1?1.1:i===2?.88:1
    twig([0,5,0],[0,1,0],bone,.32)
    for(let k of [-1,1]){
     oval(1.9*k,-.24,0,1.6*f,2.94*f,1.4,pink,.8).rotation.z=.18*k
     tube(bone,.2,[0,1,0],[1.2*k,0,0],[2*k,-1.6,.56])
     for(let j=0;j<7;j++)tube(bone,.07,[0,2.36-j*.62,2],[k*3.38*f,2-j*.72,1],[k*4*f,1.3-j*.67,0],[0,1.33-j*.68,-2])
    }
    oval(0,-2.8*f-.64,0,3.78*f,i===1?.24:.59,1.94,skin)
   }
  }else if(id==='transpire'||id==='osmosis'){
   if(id==='transpire'){
    twig([0,-3,0],[0,3.8,0],green,.39);twig([0,-3,.32],[0,3,.32],i===2?bone:cyan,.125)
    for(let k=0;k<7;k++){
     let d=k%2?1:-1
     tube(bone,.08,[0,-2.5,0],[d*(k*.2+.35),-3.4,Math.sin(k)],[d*(.66+k*.35),-4.76,Math.cos(k)])
     let y=-1.58+k*.81
     oval(1.56*d,y+1,0,1,2,.21,green).rotation.z=-d*.96
     twig([0,y,.19],[d*3,y+2,.25],cyan,.046)
     if(i!==2&&k%(i+1)===0)oval(d*3,y+2.3,.1,.13,.17,.13,cyan)
    }
   }else{
    oval(0,0,0,1.4,3,1.65,green,.42)
    tube(green,.6,[0,0,0],[-2,-.5,.1],[-4.48,.3,.18])
    oval(-4.45,.32,0,1,1.28,1.27,vein,.54)
    for(let k=0;k<4;k++)oval(2,k*2.12-3,0,1.12,1,1,green,.6)
    twig([4,-4,0],[4,4,0],vein,.7)
    for(let j=0;j<[2,5,10][i];j++)oval(-5+Math.sin(j)*.45,Math.cos(j)*.77,.88,.14,.14,.14,seed)
    oval(-.26,1.5,1,.6,.59,.5,purple)
   }
  }else if(id==='stoma'){
   for(let k of [-1,1]){
    tube(green,1.12,[0,3,0],[k*(i?1.12:2.32),0,.2],[0,-3,0])
    for(let j=0;j<5;j++)oval(k*(i?1.12:2.32)*Math.sin(.54*j+.5),2-j,1.25,.22,.31,.2,light)
   }
   for(let j=0;j<12;j++)oval(4.56*Math.sin(j*.524),4.56*Math.cos(j*.524),-.2,1.22,1.34,.56,0x38724b)
  }else if(id==='cell'){
   const mark=(k,c)=>i===k?light:c
   oval(0,0,0,8,8,5,mark(3,green),.18,cube);oval(0,0,0,7.5,7.5,4.5,mark(0,cyan),.22,cube)
   oval(-1.77,.44,1,1.34,1.38,1.38,mark(1,purple))
   oval(1.47,.64,0,1.94,2.57,1.9,mark(5,vein),.67)
   for(let k=0;k<4;k++)oval(-2.7+k*1.8,-2.72,1,.76,.41,.4,mark(4,green))
   oval(-1.86,2.76,.5,1,.5,.5,mark(2,seed))
  }else if(id==='dna'){
   if(!i)for(const d of [-1,1]){tube(purple,.62,[2*d,4,0],[.48*d,1,.42*d],[.45*d,0,.32*d],[1.8*d,-4,0]);for(let a of [-1,1])oval(1.92*d,4*a,0,.59,.59,.59,purple)}
   else for(let k=0;k<40;k++){
    let p=[1.72*Math.cos(k*.33),k*.24-4.7,1.72*Math.sin(k*.33)],q=[-p[0],p[1],-p[2]]
    oval(...p,.28,.28,.28,red);oval(...q,.28,.28,.28,vein);twig(p,q,i===2&&k>13&&k<25?light:bone,.105)
   }
  }else if(id==='elbow'){
   let q=qEnd=i?[-1,3.7,.35]:[4.6,.68,0]
   twig([-5,-1,0],[0,-1,0],bone,.45);oval(0,-1,0,.74,.72,.74,bone)
   for(let d of [-.34,.34])twig([0,-1,d],[q[0],q[1],d],bone,.25)
   oval(-2.65,.19,0,2,i?.88:.41,.6,red);oval(-2.65,-1.88,0,2,i?.42:.71,.5,pink)
  }else if(id==='kidney'){
   oval(-2,2,0,1.55,1.55,1.55,bone,.45)
   tube(red,.16,...Array.from({length:47},(_,j)=>[-2+Math.sin(j*.8),2+Math.cos(j),.9*Math.sin(j*.4)]))
   tube(i===2?seed:cyan,.35,[-2,.7,0],[-.3,1.4,.6],[.2,-3,0],[1,-3.5,0],[2,1,0],[3.7,1.33,.25],[3.7,-4,0])
  }else if(id==='flower'){
   twig([0,-5,0],[0,0,0],green,.25);oval(0,-1,0,1,1.26,1,i===4?light:green)
   for(let k=0;k<6;k++){
    const a=k*Math.PI/3
    const petal=oval(2.16*Math.sin(a),.56,2.16*Math.cos(a),1.29,2.47,.32,i===1?light:pink,.73)
    petal.rotation.order='YXZ';petal.rotation.y=a;petal.rotation.x=.61
    twig([0,-1.6,0],[Math.sin(a)*2.82,-1,Math.cos(a)*2.82],i===0?light:green,.24)
    twig([0,-1,0],[Math.sin(a)*1.25,2.53,Math.cos(a)*1.25],bone,.07)
    oval(Math.sin(a)*1.25,2.53,Math.cos(a)*1.25,.34,.51,.27,i===2?light:seed)
   }
   twig([0,0,0],[0,3.68,0],green,.22);oval(0,3.7,0,.63,.26,.62,i===3?light:green)
  }else if(id==='nerve'){
   oval(-2.6,0,0,1.1,1,1,seed)
   for(let j=0;j<9;j++)twig([-2.6,0,0],[-3.68-Math.cos(j)*1.4,3*Math.sin(j),Math.cos(j)],i===0?light:pink,.13)
   twig([-2,0,0],[4,0,0],i===1?light:seed,.14)
   for(let j=0;j<4;j++)oval(-.9+1.22*j,0,0,.55,.34,.34,bone)
   for(let j=0;j<4;j++)twig([3.5,0,0],[5,j-1.5,0],i===2?light:pink,.13)
  }
  const pulse=(path,color,n=4,speed=1)=>{
   const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
   for(let a=0;a<n;a++){
    const o=oval(...path[0],.15,.15,.15,color)
    motion.push(()=>o.position.copy(curve.getPointAt((a/n+clock*speed)%1)))
   }
  }
  if(id==='osmosis'){
   tube(bone,.035,[-.3,.61,.45],[-2,.04,.57],[-4.4,.92,.54])
   const soil=[-5.3,.3,1.1],hair=[-3.4,0,1],mid=[0,.15,1.75]
   if(!i)pulse([soil,hair,[-2,-.5,1],mid,[2,.7,1.2],[4,1,.8],[4,4,.8]],0x70eeff,9,.32)
   else if(i===2)pulse([mid,[-2,-.5,1],hair,soil],0x70eeff,4,.52)
   else {pulse([soil,hair],cyan,2);pulse([hair,soil],bone,2)}
   for(let a=0;a<9;a++)twig([3.45,-3.6+a*.84,.56],[4.55,-3.24+a*.84,.56],cyan,.052)
  }
  if(id==='transpire'){
   for(let a of [-1,1]){
    const path=[[a*1.8,-4.76,.45],[a*.84,-3.4,.36],[0,-2.5,.56],[0,2,.56],[a*1.5,3,.53],[a*2.65,3.7,.39]]
    if(i!==2)pulse(path,0xc6f9ff,i?3:7,i?.21:.47)
    if(i!==2)pulse([path.at(-1),[a*3.2,4.4,.4],[a*3.6,5.38,0]],cyan,i?1:3,.63)
   }
  }
  if(id==='nerve')pulse([[[-5,1.5,.5],[-2.6,0,1.15]],[[-2.6,0,1.15],[0,0,.44],[3.6,0,.35]],[[3.6,0,.35],[5,1.5,.1]]][i],0xfff476,1,1)
  if(id==='kidney'){
   const p=[[-2,2,1.48],[-2,.7,.42],[-.3,1.4,1],[.2,-3,.4],[1,-3.5,.35],[2,1,.4],[3.7,1.33,.65],[3.7,-4,.4]]
   tube(red,.11,[-4,4,0],[-2,2,0],[-.86,3.4,0],[.2,2.4,-.2],[-.5,-2.6,0],[1.34,-3.92,0],[2.86,1,.02],[3.3,2,0])
   if(i===1)for(let a of [2,3,5])pulse([p[a],[p[a][0]+(a===5?.82:-.7),p[a][1],.1]],0x98f7dc,1)
   else pulse(i===0?p.slice(0,3):p.slice(2),i===0?bone:seed,i===0?3:7,.32)
  }
  if(id==='stoma'&&!i){
   pulse([[-.45,0,4],[-.45,0,0],[-.45,0,-4]],cyan,4,.55)
   pulse([[.45,0,-4],[.45,0,0],[.45,0,4]],seed,4,.55)
  }
  if(id==='alveoli'&&i===2)for(let d of [-1,1]){
   pulse([[d,0,1.9],[d,-2.52,1]],cyan,2,.42)
   pulse([[d+.33,-2.52,1],[d+.33,0,1.9]],cyan,2,.42)
  }
  if(id==='alveoli'&&i!==2){
   for(let d of [-1,1]){
    let p=i?[[d,0,1.9],[d,-1.5,1.45],[d,-2.52,1]]:[[d*1.4,1.3,.54],[d*2.3,1.15,1.6],[d*2.9,.8,2.23]]
    pulse((d===-1)!==!!i?p:p.reverse(),d===-1?cyan:seed,3,.62)
   }
  }
  if(id==='breath'||id==='thorax'){
   const lungs=g.children.filter(o=>o.geometry===sphere&&o.material.color.getHex()===pink)
   const diaphragm=g.children.find(o=>o.geometry===sphere&&o.material.color.getHex()===skin)
   const ribs=g.children.filter(o=>o.geometry.parameters?.radius===.07)
   for(let d of [-1,1]){
    const path=new T.CatmullRomCurve3([[0,5,.42],[0,1,.42],[d*1.36,0,1.36],[d*2,-1.6,1.45]].map(v=>new T.Vector3(...v)))
    for(let j=0;j<4;j++){
     const o=oval(0,5,.42,.15,.15,.15,cyan)
     motion.push(t=>o.position.copy(path.getPointAt((j/4+2+(i===1?t:i===2?-t:-Math.cos(2*Math.PI*t)*.42))%1)))
    }
   }
   if(!i)motion.push(t=>{
    const q=(1-Math.cos(2*Math.PI*t))/2,f=.88+.22*q
    lungs.forEach(o=>o.scale.set(1.6*f,2.94*f,1.4*f))
    ribs.forEach(o=>{o.scale.x=f;o.position.y=q*.23})
    if(diaphragm){diaphragm.position.y=-2.8*f-.64;diaphragm.scale.set(3.78*f,.59-.35*q,1.94)}
   })
  }
  if(id==='elbow'){
   for(let d of [-1,1]){
    const b=[qEnd[0]*.36,qEnd[1]*.36-.64,.53]
    tube(d===1?red:pink,.12,[-4.92,-1,.42],[-2.6,d===1?.19:-1.88,.59],[-.7,d===1?.2:-1.83,.44],b)
   }
  }
  if(id==='dna'&&!i)oval(0,0,0,.85,.69,.72,seed)
  btn.hidden=id!=='heart'&&!motion.length;wake()

  draw()
 }
 reset()
 return {select,reset}
}
