// A single active view. Keep the original model and its numerical controls.
;(()=>{
const instrument=['vernier','screw'].includes(id),cell=['electro','galvanic'].includes(id)
const main=root.parentElement
const details=document.createElement('details')
details.innerHTML='<summary>ধারণা ও সূত্র</summary>'
root.after(details)
const move=n=>{if(n)details.append(n)}
for(let p of main.querySelectorAll(':scope > p,:scope > h2'))if(!p.hidden)move(p)
for(let p of root.querySelectorAll('.hint,.assumption,.guide,:scope > .summary,:scope > p'))if(!p.matches('.model3 .guide:last-child')||id!=='collision')move(p)
if(instrument)instrumentBench()
const hint=document.createElement('div')
hint.className='cue'
const tabBar=document.createElement('div');tabBar.className='switcher'
root.prepend(tabBar,hint)
function switcher(parent,pairs,callback){
 const tabs=pairs.map(([name,el],i)=>{
  const b=document.createElement('button');b.textContent=name;parent.append(b)
  b.onclick=()=>select(i)
  return b
 })
 function select(i){
  pairs.forEach(([,els],j)=>{for(let el of els)if(el)el.hidden=i!==j;tabs[j].setAttribute('aria-pressed',i===j)})
  callback?.(i)
 }
 select(0);return {tabs,select}
}
const exp=$('.experiment')
if(exp){
 const h=exp.querySelector('h2');const name=h.textContent;h.remove();exp.querySelector('h3')?.remove()
 const group=document.createElement('div');group.className='standard'
 for(const el of [...root.children])if(![tabBar,hint,exp].includes(el))group.append(el)
 root.append(group)
 const selected=switcher(tabBar,[[name,[exp]],['মূল মডেল',[group]]],i=>{
  stop();if(exp.querySelector('.commands button')?.textContent==='থামাও')exp.querySelector('.commands button').click()
  hint.hidden=!i
 })
 if(['hard','physical','balancechem','limitChem','acid'].includes(id))selected.select(1)
}
// A draggable marker uses the inverse of the corresponding screen transform.
const stage=$('.stage'),flow=$('.flow')
if(!instrument&&!cell){
 let picked=0
 const gesture=()=>{
  if(id==='net')return ['দুই পাশের তীর টানো।',(x,y,dx)=>x-dx<300?[(null),(246-x)/11]:[(x-354)/11]]
  if(id==='force')return ['বল টেনে দিক ও মান বদলাও।',x=>[(x-300)/11]]
  if(id==='friction')return ['বাক্স টেনে তাপের পরিবর্তন দেখো।',x=>[(x-90)/20]]
  if(id==='square')return ['ছেদবিন্দু সরিয়ে a বদলাও।',x=>[values[1]*(x-194)/Math.max(1,405-x)]]
  if(id==='osc')return ['বল টেনে বিস্তার বদলাও।',x=>[0,null,abs(x-300)/23]]
  if(id==='pendulum')return ['গোলক টেনে ছেড়ে দাও।',(x,y)=>[null,Math.atan2(x-205,Math.max(1,y-25))/rad]]
  if(id==='circuit')return ['সুইচ চাপো বা রোধ দুটো ওপর-নিচে টানো।',(x,y,dx,dy,init)=>y-dy<105?[init[0]-dy/8]:[null,init[1]-dy/8]]
  if(id==='toss')return ['লেখচিত্রে আঙুল সরিয়ে সময় বদলাও।',(x,y)=>[(x-236)/225*limit()]]
  if(v==='membrane'||['heart','breath','transpire','leaf','nerve','equilibrium'].includes(id))return ['দুই পাশ টেনে আলাদা মান বদলাও।',(x,y,dx,dy,init)=>{
   const j=x-dx<300?0:1,arr=[null,null];arr[j]=init[j]-dy*(c[j].max-c[j].min)/190;return arr
  }]
  if(v==='ray'||v==='critical')return ['আপতিত রশ্মি টেনে কোণ বদলাও।',(x,y)=>[Math.atan2(Math.abs(x-300),Math.abs(135-y))/rad]]
  if(v==='plane')return ['বস্তুটি টেনে আয়না থেকে দূরত্ব বদলাও।',x=>[Math.abs(300-x)/11]]
  if(v==='ph')return ['রঙের সারিতে pH বেছে নাও।',x=>[1+(x-60)/40]]
  if(v==='color')return ['বর্ণালিতে রং বেছে নাও।',x=>[400+(x-70)/1.5]]
  if(v==='oil')return ['স্তর টেনে স্ফুটনাঙ্ক বদলাও।',(x,y)=>[40+(y-34)/.6]]
  if(v==='decimal')return ['ঘরে স্পর্শ করে অংশ বেছে নাও।',(x,y)=>[Math.floor((x-182)/22)+1+11*Math.floor((y-34)/22)]]
  if(v==='taxon')return ['স্তর বেছে নাও।',(x,y)=>[1+Math.floor((y-9)/36)]]
  if(v==='stoma')return ['পত্ররন্ধ্র টেনে খোলার মাপ বদলাও।',(x,y)=>[Math.abs(x-300)/6,Math.abs(y-135)/7]]
  if(v==='path')return ['পথের দুই প্রান্ত আলাদা করে টানো।',(x,y)=>y<90?[(x-300)/12]:[null,values[0]-(x-300)/12]]
  if(['joint','elbow','arc','unitcircle','parallel','trig','circle','inscribed','chord','light','elevation'].includes(v))return ['চিত্রে টেনে অবস্থান বদলাও।',(x,y)=>{
   let deg=(a,b)=>(Math.atan2(b,a)/rad+360)%360
   if(v==='chord')return [(135-y)/10.3]
   if(v==='light')return [(x-300)/26]
   if(v==='circle'||v==='inscribed')return [Math.atan2(Math.abs(x-300),135-y)/rad*(v==='circle'?2:1)]
   if(v==='joint'||v==='elbow')return [deg(x-300,Math.max(0,190-y))]
   if(v==='parallel')return [deg(x-300,135-y)%180]
   if(v==='trig'||v==='elevation'){
    let a=deg(Math.max(0,x-190),Math.max(0,235-y))
    return [v==='elevation'?values[1]*Math.tan(a*rad):a]
   }
   return [deg(x-300,135-y)]
  }]
  if(v==='triangle')return ['সোনালি বিন্দু টানো।',(x,y)=>[(x-166)/19,(230-y)/19]]
  if(v==='vector')return ['তীরের প্রান্ত টানো।',(x,y)=>[(x-166)/19,(230-y)/19]]
  if(['xy','shoelace','addvec'].includes(v))return ['বিন্দু টেনে স্থানাঙ্ক বদলাও।',(x,y)=>[(x-300)/19,(135-y)/19]]
  if(v==='area')return ['শীর্ষবিন্দু টেনে দেখো।',(x,y)=>[(x-95)/22,(244-y)/22]]
  if(v==='fall')return ['বল টেনে সময় বদলাও।',(x,y)=>[sqrt(Math.max(0,(y-30)/200*values[1]/4.9))]]
  if(v==='optic')return ['বস্তুটিকে ডানে বা বাঁয়ে টানো।',(x,y,dx,dy,init)=>[init[0]-dx*.12]]
  if(v==='spring')return ['ভার নিচে টানলে বল বাড়ে।',(x,y,dx,dy,init)=>[init[0]+dy*values[1]/110]]
  if(v==='circulation')return ['রক্ত চলাচলের ধাপ স্পর্শ করো।',(x,y)=>{
   let d=[[176,91],[176,182],[300,37],[424,91],[424,182],[300,233]].map(([a,b])=>hypot(x-a,y-b));return [1+d.indexOf(Math.min(...d))]
  }]
  if(v==='plantTaxon')return ['স্তর বেছে নাও।',(x,y)=>[1+Math.floor((y-9)/36)]]
  if(v==='cell')return ['কোষের অংশ স্পর্শ করো।',(x,y)=>{
   let i=x<270?0:1,points=i?[[312,140],[437,139],[388,182]]:[[34,125],[86,96],[82,188],[23,140],[147,73],[148,142]]
   let ds=points.map(([a,b])=>hypot(a-x,b-y));return [1+ds.indexOf(Math.min(...ds))]
  }]
  if(v==='prob')return ['বাক্সে চাপ দিলে একটি বল তোলা হবে।',()=>{root.querySelector('.tools button').click();return []}]
  if(svg.innerHTML.includes('#365777')&&id!=='acc')return ['লেখচিত্রের বিন্দু টানো।',x=>[c[0].min+(x-99)/460*((id==='motion'||id==='velocity'?Math.max(10,Math.ceil(values[0]/5)*5):c[0].max)-c[0].min)]]
  // Relative scrub: horizontal distance follows the displayed control's scale.
  if(c.length>1){
   const pick=document.createElement('select');pick.className='target';pick.setAttribute('aria-label','টানলে বদলাবে')
   c.forEach(k=>pick.add(new Option(k.label)))
   pick.onchange=()=>picked=pick.selectedIndex
   hint.after(pick)
  }
  return [(c.length===1?c[0].label+' · ':'')+'চিত্রে ডানে বা বাঁয়ে টানো।',(x,y,dx,dy,init)=>c.map((k,i)=>i===picked?init[i]+dx*(k.max-k.min)/440:null)]
 }
 const [tip,map]=gesture()
 hint.textContent=tip;if($('.target')){hint.append($('.target'));$('.tools button:last-child').addEventListener('click',()=>{picked=0;$('.target').selectedIndex=0})}
 const coords=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
 let start
 function change(e){
  const {x,y}=coords(e)
  const out=chartMode&&id!=='acc'?[c[0].min+(x-99)/460*(+inputs[0].max-c[0].min)]:map(x,y,x-start.x,y-start.y,start.values)
  for(let [j,n] of out.entries()){
   if(n==null||!inputs[j]||!Number.isFinite(n))continue
   inputs[j].value=n;inputs[j].oninput()
  }
 }
 svg.tabIndex=0;svg.setAttribute('aria-label',tip);svg.style.touchAction='none'
 svg.onpointerdown=e=>{if(!e.isPrimary)return;if(!chartMode&&switches.includes(id)&&coords(e).x>389&&coords(e).y<100){$('.contact').click();return}stop();svg.setPointerCapture(e.pointerId);start={...coords(e).toJSON(),values:values.slice()};change(e)}
 svg.onpointermove=e=>{if(start&&svg.hasPointerCapture(e.pointerId)&&v!=='prob')change(e)}
 svg.onpointercancel=()=>start=null;svg.onpointerup=()=>{if(start&&['pendulum','osc'].includes(id)&&!running)toggle.click();start=null}
 svg.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();let j=inputs.length>1&&/Up|Down/.test(e.key)?1:0;inputs[j].value=values[j]+(/Right|Up/.test(e.key)?1:-1)*c[j].step;inputs[j].oninput()}}
 if(id==='toss')root.querySelector('.commands').after(stage)
}
if(instrument){
 hint.textContent=calHint()
 function calHint(){return 'নমুনা টেনে বসাও। '+(id==='vernier'?'চোয়াল সরাও।':'থিম্বল ওপর–নিচে টানো।')}
 stage.nextElementSibling?.classList.contains('zoom')&&stage.nextElementSibling.remove()
}
if(cell){
 hint.textContent=id==='galvanic'?'তারে ইলেকট্রন চলে। লবণসেতুর আয়ন শুধু আধানের ভারসাম্য রাখে।':'উৎস চালালে অ্যানোডের ধাতু দ্রবীভূত হয়, ক্যাথোডে জমে।'
 const holder=$('.workshop')
 flow.after($('.halves'));$('.halves').after($('.readings'))
 $('.halves').before($('.drive .commands'))
 const zoom=root.querySelector('.zoom');flow.after(zoom)
 if(holder)holder.after(flow)
}
// Toggle between 3D and the labelled view, including devices without WebGL.
const space=$('.spin')||$('.workshop')
if(space){
 const two=cell?flow:stage,zoom=two.nextElementSibling?.classList.contains('zoom')?two.nextElementSibling:null
 const default3=['molecule','hydro','brass','salt','soap','vessel','covalent','collision','cubic','cylinder','composite','cube','dna','thorax','spring','buoyant','phase','phasePhysics','diffuse','metal','osc','elbow','conserve','ore','average','molar'].includes(id)
 two.before(space)
 const threeHint=document.createElement('div');threeHint.className='cue';threeHint.textContent='মডেলটি টেনে ঘোরাও।'
 space.before(threeHint)
 let extra=$('.particle')
 const views=switcher(tabBar,[[instrument?'যন্ত্র':cell?'বিক্রিয়া':'চিত্র',[two,zoom,hint]],['৩ডি',[space,threeHint,extra]]],i=>{
  if($('.target'))$('.target').disabled=!!i; if(!i&&extra?.textContent==='থামাও')extra.click()
 })
 views.tabs[1].disabled=true
 const observer=new MutationObserver(()=>{
  if(!space.isConnected||!space.querySelector('.glass,canvas')&&!space.classList.contains('spin')){tabBar.hidden=true;observer.disconnect();return}
  if(space.querySelector('canvas')){
   views.tabs[1].disabled=false
   if(default3&&!$('.plotMode'))views.select(1)
   for(const n of root.querySelectorAll(':scope > small:not(.readScale)'))move(n)
   observer.disconnect()
  }
 })
 observer.observe(root,{childList:true,subtree:true})
 if(!cell&&!instrument&&id!=='toss'&&$('.model3')){$('.model3').before(space);space.before(threeHint)}
 if(id==='toss')two.before(space)
}
// Put live measurements above secondary settings and shorten repeated labels.
if(!cell){
 const result=$('.values'),actions=$('.tools')
 actions.before(result)
 if(instrument){result.after($('.readScale'));actions.after($('.rack'))}
}
if(!details.children.length)details.remove()
})()

// Compare two measurements while keeping a single apparatus on screen.
;(()=>{
 const commands=$('.tools'),bar=$('.values')
 if(!commands||!bar)return
 const reset=commands.lastElementChild
 const tool=(caption,fn)=>{
  const b=document.createElement('button');b.type='button';b.textContent=caption;b.onclick=()=>fn(b)
  commands.insertBefore(b,reset);return b
 }
 if(!['screw','vernier','toss','prob','induce','half'].includes(id)){
  const checkpoint=document.createElement('button')
  checkpoint.className='baseline';checkpoint.hidden=true;bar.after(checkpoint)
  const save=tool('তুলনা',b=>{
   if(!checkpoint.hidden){checkpoint.hidden=true;b.textContent='তুলনা';return}
   const frozen=[...values],time=elapsed,contact=closedLoop
   checkpoint.textContent='আগের পাঠ · '+[...bar.children].map(n=>n.textContent).join('  →  ')+' ↶'
   checkpoint.hidden=false;b.textContent='তুলনা সরাও'
   checkpoint.onclick=()=>{stop();values=frozen.slice();elapsed=time;if(contact!==closedLoop)$('.contact')?.click();draw()}
  })
  reset.addEventListener('click',()=>{checkpoint.hidden=true;save.textContent='তুলনা'})
 }
 if(!timed&&(switches.includes(id)||['scope','induce','mag','coil','motor','generator','diode','transistor','echo','ultrasound','boil','distill','oil','ke','momentum','powerW','xray','acc','calor'].includes(id))){
  const sync=b=>{b.textContent=svg.animationsPaused()?'চালাও':'থামাও';b.hidden=!svg.querySelector('animate,animateTransform,animateMotion')}
  const b=tool('থামাও',b=>{if(svg.animationsPaused())svg.unpauseAnimations();else svg.pauseAnimations();sync(b)})
  sync(b);new MutationObserver(()=>sync(b)).observe(svg,{childList:true})
  reset.addEventListener('click',()=>{svg.unpauseAnimations();svg.setCurrentTime(0);sync(b)})
 }
 if(['force','net','square','unitcircle','pendulum','phase','phasePhysics','heart','breath','friction','osc','inertia'].includes(id)){
  const presets={
   force:[['হালকা',12,2],['ভারী',12,8]],net:[['সাম্য',8,8],['অসম বল',4,12]],square:[['a = b',4,4],['a = 2b',6,3]],
   unitcircle:[['90°',90],['180°',180],['270°',270]],pendulum:[['পৃথিবী',null,null,9.8],['চাঁদ',null,null,1.6]],
   phase:[['বরফ',-10],['পানি',27],['বাষ্প',110]],heart:[['বিশ্রাম',70],['ব্যায়াম',135]],breath:[['ধীরে',12],['দ্রুত',25]],
   friction:[['মসৃণ',null,0],['অমসৃণ',null,9]],osc:[['দ্রুত',0,1],['ধীরে',0,4]],inertia:[['স্থির',0,0],['গতিশীল',0,6]]
  }
  const group=document.createElement('div');group.className='choices';commands.after(group)
  for(const [label,...data] of presets[id==='phasePhysics'?'phase':id]){
   const b=document.createElement('button');b.textContent=label;group.append(b)
   b.onclick=()=>{data.forEach((n,j)=>{if(n!=null){inputs[j].value=n;inputs[j].oninput()}})}
  }
 }
})()
