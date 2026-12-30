import * as T from './assets/vendor/three.module.min.js'
export function mount(host,type){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-12,12,6,-6,.1,100)
 renderer.setSize(920,460,false);cam.position.z=36
 const group=new T.Group();scene.add(group)
 const canvas=renderer.domElement;host.append(canvas)
 const material=(color,opacity=1)=>new T.MeshStandardMaterial({color,metalness:.05,roughness:.28,transparent:opacity<1,opacity,depthWrite:opacity===1})
 const mesh=(parent,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);parent.add(o);o.position.set(x,y,z);return o}
 const edge=(obj,c)=>{let l=new T.LineSegments(new T.EdgesGeometry(obj.geometry),new T.LineBasicMaterial({color:c}));obj.add(l)}
 const left=new T.Group(),right=new T.Group();group.add(left,right)
 const parts=[]
 function organ(parent,k,x,y,z,a,b,c,color){
 let o=mesh(parent,new T.SphereGeometry(1,24,18),material(color),x,y,z);o.scale.set(a,b,c);parts.push([o,k]);return o
 }
 const amber=0xffbd45,mint=0x45e8c4
 if(type==='cell'){
 left.position.x=-5.4;right.position.x=5.4
 const wall=mesh(left,new T.BoxGeometry(8,7.6,5),material(0x52c988,.12));edge(wall,mint);parts.push([wall,4])
 const mem=mesh(left,new T.BoxGeometry(7.65,7.2,4.6),material(0x8de7ff,.13));edge(mem,0x6fc6df);parts.push([mem,1])
 const animal=organ(right,1,0,0,0,4.4,3.8,3.5,0x77bce6);animal.material.transparent=true;animal.material.depthWrite=false;animal.material.opacity=.2
 organ(left,6,.74,0,0,2.45,2.35,1.98,0x5bace2)
 for(let parent of [left,right]){
 const n=organ(parent,2,parent===left?-2.52:0,.35,0,parent===left?.74:1.52,parent===left?1.15:1.4,1.25,0xb49beb)
 for(let j=0;j<5;j++){
 let a=2*Math.PI*j/5
 let o=organ(parent,3,parent===left?-2.6+j*1.25:2.95*Math.cos(a),parent===left?-2.95:2.45*Math.sin(a),.45*Math.sin(2*a),.51,.25,.33,0xf78070);o.rotation.z=.38
 if(parent===left)organ(parent,5,-2.85+j*1.4,2.88,.65*Math.sin(a),.55,.32,.42,0x5be888)
 }
 }
 }else{
 const solid=mesh(left,new T.BoxGeometry(1,1,1),material(mint,.27));edge(solid,0x8df7e7)
 const top=mesh(right,new T.BoxGeometry(1,1,1),material(amber,.25));edge(top,amber);right.visible=type==='composite'
 if(type==='cube'){
 const u=new T.Vector3(-.5,-.5,-.5),v=new T.Vector3(.5,.5,.5)
 solid.add(new T.Line(new T.BufferGeometry().setFromPoints([u,v]),new T.LineBasicMaterial({color:amber})))
 for(const p of [u,v])mesh(solid,new T.SphereGeometry(.03),material(amber),p.x,p.y,p.z)
 }
 }
 scene.add(new T.HemisphereLight(0xffffff,0x7794c9,1.8))
 const l=new T.DirectionalLight(0xffffff,2.2);l.position.set(3,6,8);scene.add(l)
 let last,scale=1,pitch=.28,yaw=type==='cell'?-.15:-.49
 const draw=()=>{group.rotation.set(pitch,yaw,0);cam.zoom=scale;cam.updateProjectionMatrix();renderer.render(scene,cam)}
 canvas.tabIndex=0;canvas.setAttribute('aria-label','টেনে বা তিরচিহ্নে ঘোরাও')
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=e}
 canvas.onpointermove=e=>{if(!canvas.hasPointerCapture(e.pointerId))return;pitch+=(e.clientY-last.clientY)*.014;yaw+=(e.clientX-last.clientX)*.014;last=e;draw()}
 canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=({ArrowLeft:-.16,ArrowRight:.16}[e.key]||0);pitch+=({ArrowUp:-.16,ArrowDown:.16}[e.key]||0);draw()}
 const button=(s,fn)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{fn();draw()};host.append(b)}
 button('ছোট',()=>scale=Math.max(.5,scale-.2));button('বড়',()=>scale=Math.min(1.65,scale+.2));button('আগের দৃশ্য',()=>{scale=1;pitch=.28;yaw=type==='cell'?-.15:-.49})
 for(let [symbol,key,label] of [['↶','ArrowLeft','বামে ঘোরাও'],['↷','ArrowRight','ডানে ঘোরাও']]){
  let spin=document.createElement('button');spin.textContent=symbol;spin.setAttribute('aria-label',label)
  spin.onclick=()=>canvas.dispatchEvent(new KeyboardEvent('keydown',{key}));host.append(spin)
 }
 const update=([x,y,z])=>{
 if(type==='cell'){
 for(let [o,k] of parts){
 o.material.emissive.setHex(k===x?0xd38d0c:0)
 if(k===1||k===4)o.material.opacity=k===x?.45:.12
 }
 }else if(type==='cube')left.scale.setScalar(7*x/(2+x))
 else{const f=7.4/Math.max(x,y+z);left.scale.set(x*f,y*f,x*f);right.scale.set(x*f,z*f,x*f);left.position.y=-z*f/2;right.position.y=y*f/2}
 draw()
 }
 update.reset=()=>{scale=1;pitch=.28;yaw=type==='cell'?-.15:-.49}
 return update
}
