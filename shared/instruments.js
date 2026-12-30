import * as T from './assets/vendor/three.module.min.js'
export function mount(host,type){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-12,12,6,-6,.1,100),renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setSize(960,480,false);camera.position.z=38
 const base=new T.Group(),slider=new T.Group(),wheel=new T.Group()
 scene.add(base);base.add(slider);slider.add(wheel)
 const metal=new T.MeshStandardMaterial({color:0xbecfde,metalness:.48,roughness:.31}),dark=new T.MeshStandardMaterial({color:0x187573}),ink=new T.MeshStandardMaterial({color:0x112436}),brass=new T.MeshStandardMaterial({color:0xffb03d,metalness:.3})
 const add=(g,geo,mat,x,y,z)=>{let o=new T.Mesh(geo,mat);g.add(o);o.position.set(x,y,z);return o}
 const box=(g,x,y,z,a,b,c,m=metal)=>add(g,new T.BoxGeometry(a,b,c),m,x,y,z)
 const cyl=(g,x,y,z,r,h,m=metal)=>{let o=add(g,new T.CylinderGeometry(r,r,h,48),m,x,y,z);o.rotation.z=Math.PI/2;return o}
 const ticks=(g,x,n,d,y,z,i)=>{for(let k=0;k<=n;k++)box(g,x+d*k,y, z,.039,k%5?.34:.65,.03,k===i?brass:ink)}
 let sample
 if(type==='vernier'){
 box(base,0,.7,0,20,1.55,.65)
 ticks(base,-8,35,.5,.42,.34)
 for(let [g,x,f] of [[base,-8,-1],[slider,0,1]]){
 const shape=new T.Shape();shape.moveTo(x,0);shape.lineTo(x,-4);shape.lineTo(x+.45*f,-3.9);shape.lineTo(x+1.6*f,-1.7);shape.lineTo(x+1.6*f,.6);shape.lineTo(x,.6)
 add(g,new T.ExtrudeGeometry(shape,{depth:.78,bevelThickness:.04,bevelSize:.03,bevelSegments:2}),metal,0,0,-.39)
 box(g,x+.38*f,2,0,.75,2,.53)
 }
 box(slider,2.35,.42,0,5.35,2.4,1.11,dark);box(slider,2.35,.76,.59,5.35,1.1,.08)
 ticks(slider,0,10,.45,.67,.65)
 cyl(slider,3.65,1.97,0,.46,.72,brass).rotation.z=0
 sample=box(base,-8,-2.5,0,1,1.9,1.7,brass)
 }else{
 const arc=new T.TorusGeometry(3.25,.74,24,64,Math.PI)
 const u=add(base,arc,dark,-5,0,0);u.rotation.z=Math.PI
 for(let a of [-8.25,-1.75]){box(base,a,.94,0,1.48,2,1.48,dark);cyl(base,a,1.65,0,.82,1.64)}
 cyl(base,-7.35,1.65,0,.44,.9);cyl(base,.85,1.65,0,.86,4.8)
 ticks(base,-1,6,.63,1.88,.9)
 cyl(slider,-3.45,1.65,0,.445,6.9)
 wheel.position.set(0,1.65,0)
 cyl(wheel,2.7,0,0,1.28,5.4);cyl(wheel,4.64,0,0,1.36,1.6,dark);cyl(wheel,6.3,0,0,.72,1.8,brass)
 for(let i=0;i<100;i++){
 let a=i*2*Math.PI/100
 box(wheel,.45,1.29*Math.sin(a),1.29*Math.cos(a),i%5?.43:.84,.036,.036,ink)
 if(i%2===0)box(wheel,4.64,1.36*Math.sin(a),1.36*Math.cos(a),1.57,.09,.09,metal)
 }
 sample=box(base,-6.9,1.65,0,1,1.5,1.7,brass)
 }
 scene.add(new T.HemisphereLight(0xffffff,0x556889,2))
 for(let [x,y,z] of [[-8,10,9],[7,2,-5]]){let l=new T.DirectionalLight(0xffffff,2.7);l.position.set(x,y,z);scene.add(l)}
 const canvas=renderer.domElement;host.append(canvas)
 let yaw=-.27,pitch=.34,last
 function render(){base.rotation.set(pitch,yaw,0);renderer.render(scene,camera)}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=[e.clientX,e.clientY]}
 canvas.onpointermove=e=>{if(!canvas.hasPointerCapture(e.pointerId))return;yaw+=(e.clientX-last[0])*.014;pitch=Math.min(1.4,Math.max(-1.4,pitch+(e.clientY-last[1])*.014));last=[e.clientX,e.clientY];render()}
 canvas.tabIndex=0;canvas.setAttribute('aria-label','মডেল ঘোরাতে তিরচিহ্ন ব্যবহার করো')
 canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=({'ArrowRight':.16,'ArrowLeft':-.16}[e.key]||0);pitch+=({'ArrowUp':.16,'ArrowDown':-.16}[e.key]||0);render()}}
 for(let [symbol,key,label] of [['↶','ArrowLeft','বামে ঘোরাও'],['↷','ArrowRight','ডানে ঘোরাও']]){
  let spin=document.createElement('button');spin.textContent=symbol;spin.setAttribute('aria-label',label)
  spin.onclick=()=>canvas.dispatchEvent(new KeyboardEvent('keydown',{key}));host.append(spin)
 }
 const update=([x])=>{const cal=type==='vernier',w=x*(cal?.5:.63)
 slider.position.x=(cal?-8:0)+w;const size=Number(document.querySelector('#lab').dataset.specimen||0)*(cal?.5:.63)
 sample.visible=size>0;sample.scale.x=Math.max(.0001,size);sample.position.x=(cal?-8:-6.9)+size/2;wheel.rotation.x=x*2*Math.PI;render()}
 update.reset=()=>{yaw=-.27;pitch=.34}
 return update
}
