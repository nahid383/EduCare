const root=document.querySelector('#lab')
const selected=typeof location==='undefined'?'':new URLSearchParams(location.search).get('view')
const template=selected&&document.getElementById('mode-'+selected)
if(template){
 root.before(template.content.cloneNode(true))
 document.querySelector('main > p').hidden=true
}
if(typeof location!=='undefined'){
 const modes=document.querySelectorAll('.modes a')
 for(const el of modes)if(new URL(el.href).search===location.search)el.setAttribute('aria-current','page')
}
const id=template?selected:root.dataset.model,m=models[id],c=m.controls,v=m.view
const fmt=x=>abs(x)>1e8?x.toExponential(4):abs(x)>1e-12&&abs(x)<.0001?x.toExponential(2):String(+x.toFixed(4)),gold='#ffc15f',aqua='#52efd0',white='#ecf6ff',navy='#10294a'
const line=(x,y,X,Y,color=white,w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+color+'" stroke-width="'+w+'" />'
const rect=(x,y,w,h,color,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'" rx="'+r+'"/>'
const dot=(x,y,r,color=gold)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>'
const text=(x,y,s,color=white,size=19)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="middle">'+s+'</text>'
const repeat=(n,f)=>Array.from({length:Math.min(1200,n)},(_,i)=>f(i)).join('')
root.innerHTML='<p>'+m.task+'</p><div class="stage"><svg viewBox="0 0 600 270" aria-label="'+m.task+'"></svg></div><div class="tools"></div><div class="values"><span></span><b aria-live="polite"></b></div>'+c.map(k=>'<label>'+k.label+'<output></output><input type="range" aria-label="'+k.label+'" min="'+k.min+'" max="'+k.max+'" step="'+k.step+'" value="'+k.value+'"></label>').join('')
const $=s=>root.querySelector(s),svg=$('svg'),inputs=[...root.querySelectorAll('input')],outputs=[...root.querySelectorAll('output')]
let closedLoop=true, chartMode=false
let tossPaint,values=c.map(k=>k.value),elapsed=0,running=false,then,frame,render3D
function draw(){
 const [x,y,z]=values,answer=v==='watch'?elapsed/x:m.compute(...values)
 let s='',more=m.more?.(...values)
 if(id==='mean')more='মধ্যক '+Math.max(4,Math.min(x,6))+([2,4,6,8].includes(x)?' · প্রচুরক '+x:' · একক প্রচুরক নেই')
 if(id==='vec')more='বিপরীত ভেক্টর ('+(-x)+', '+(-y)+')'
 if(id==='trig')more='cos θ = '+fmt(cos(x*rad))+' · tan θ = '+fmt(tan(x*rad))
 if(id==='function')more='−5 ≤ x ≤ 5 · '+fmt(z-5*abs(y))+' ≤ f(x) ≤ '+fmt(z+5*abs(y))
 if(id==='polynomial')more='ভাগফল x + ('+fmt(x-5)+')'
 if(id==='slope')more='y = ('+fmt(answer)+')x'
 more=contextReadout(values,answer,more)
 if(id==='pendulum'){
 const angle=y*cos(2*PI*elapsed/answer),L=106*x,X=205+L*sin(angle*rad),Y=25+L*cos(angle*rad)
 const point=a=>[205+L*sin(a*rad),25+L*cos(a*rad)]
 more='θ = '+angle.toFixed(1)+'° · '+elapsed.toFixed(1)+' s'
 s='<defs><radialGradient id="bob" cx=".3" cy=".25" r=".8"><stop stop-color="#fff9df"/><stop offset=".47" stop-color="#ffba45"/><stop offset="1" stop-color="#a94810"/></radialGradient></defs>'
 s+=rect(122,10,166,15,'#aac6de')+line(205,25,205,259,'#8599ad')+path(65,i=>point(-12+24*i/64),'#829fbf',2)
 for(let a of [-abs(y),abs(y)])s+=dot(...point(a),6,aqua)
 s+=line(205,25,X,Y,white,3)+dot(205,25,6)+dot(X,Y,19,'url(#bob)')+text(76,83,x+' m',aqua,24)
 s+=line(321,137,572,137)+line(321,48,321,222)+text(445,31,'θ (°) · সময় (s)',white,21)
 const q=(elapsed/answer)%1
 s+=path(101,i=>[321+245*i/100,137-6*y*cos(2*PI*i/100)],aqua,3)+dot(321+245*q,137-6*angle,8)+text(324,248,0)+text(535,248,answer.toFixed(2)+' s',gold,22)
 }else s=id==='toss'?motionPlot(values):mechanism(id,values,answer)||focusView(v,values,answer)
 if(s){}else if(v==='fall'){
 let yy=30+200*(1-answer/y)
 s=line(50,245,550,245,aqua,4)+line(202,30,202,230,white)+repeat(6,i=>line(194,30+40*i,210,30+40*i)+text(144,36+40*i,fmt(y*(5-i)/5)+' m'))+line(300,30,300,yy,aqua)+dot(300,yy,15)+text(442,Math.min(232,yy+7),fmt(answer)+' m',gold,24)
 }else if(v==='ruler'||v==='vernier'){
 const ver=v==='vernier',k=ver?16:10,a=ver?60:50,b=a+x*k
 s=rect(24,69,553,64,white)+repeat(ver?32:51,i=>line(a+i*k,132,a+i*k,i%5?114:100,navy)+(!(i%5)?text(a+i*k,94,i,navy):''))+text(300,42,ver?'মূল স্কেল · 1 mm প্রতি ভাগ':'mm')
 if(ver){
 let n=round(10*x)%10
 s+=rect(40,130,20,99,white)+rect(60,187,x*k,35,gold)+rect(b,131,171,50,aqua)+rect(b,170,21,59,aqua)+repeat(11,i=>line(b+i*14.4,132,b+i*14.4,151,navy)+(i%5?'':text(b+i*14.4,174,i,navy)))+line(b+n*14.4,109,b+n*14.4,154,'#e66c00',4)+text(300,255,'সমপাতন '+n+' · ধ্রুবক 0.1 mm',gold,20)
 }else s+=rect(a+k*y,138,(x-y)*k,30,gold)+text(300,210,(x-y)+' mm')
 }else if(v==='screw'){
 let b=195+35*x,n=round(100*x)%100
 s=rect(33,93,42,134,aqua)+rect(33,202,158,25,aqua)+rect(63,119,30,34,white)+rect(93,126,35*x,20,gold)+rect(93+35*x,119,110,34,white)+rect(192,91,220,90,white)+line(194,135,b,135,navy)+repeat(Math.floor(x)+1,i=>line(195+35*i,110,195+35*i,135,navy)+text(189+35*i,163,i,navy,17))+rect(b,48,148,174,aqua)+repeat(9,i=>line(b,55+20*i,b+25,55+20*i,navy)+text(b+57,61+20*i,(n+i+96)%100,navy))+line(b-10,135,b+27,135,'#d24909',4)+text(300,29,'প্রধান স্কেল '+Math.floor(x)+' mm  ·  বৃত্তাকার পাঠ '+n,gold,20)+text(300,255,'প্রতি পাক 1 mm  ·  প্রতি ভাগ 0.01 mm',white,19)
 }else if(v==='balance'){
 let dy=Math.sign(x-y)*Math.min(37,abs(x-y)*1.8)
 s=rect(289,83,22,158,white)+rect(221,234,158,12,aqua)+line(135,82-dy,465,82+dy,aqua,8)+dot(300,82,12)
 for(let [a,h,mass] of [[135,82-dy,y],[465,82+dy,x]])s+=line(a,h,a-70,h+109)+line(a,h,a+70,h+109)+rect(a-75,h+108,150,8,white)+rect(a-36,h+108-mass*.3,72,mass*.3,gold)+text(a,h-15,mass+' g')
 }else if(v==='watch'){
 const t=v==='watch'?elapsed:x
 s=dot(300,130,111,white)+dot(300,130,104,navy)+repeat(60,i=>dot(300+94*sin(i*PI/30),130-94*cos(i*PI/30),i%5?1.7:4,aqua))+line(300,130,300+86*sin(t*PI/30),130-86*cos(t*PI/30),gold,4)+dot(300,130,6)+text(300,178,t.toFixed(2)+' s')
 }else if(v==='forces'){
 s=rect(254,90,92,90,white)+line(346,135,346+11*x,135,aqua,6)+line(254,135,254-11*y,135,gold,6)+text(470,106,x+' N →',aqua)+text(129,106,'← '+y+' N',gold)+text(300,237,fmt(answer)+' N')
 }else if(v==='vector'||v==='triangle'){
 let X=166+19*x,Y=230-19*y
 s=line(166,230,X,230,aqua,4)+line(X,230,X,Y,aqua,4)+line(166,230,X,Y,gold,4)+dot(X,Y,8)+text((166+X)/2,257,x)+text(X+28,(230+Y)/2,y)
 }else s=detail(v,values,answer) || special(v,values,answer) || graph(values)
 if(chartMode)s=id==='acc'?accelerationPlot(values):graph(values)
 svg.innerHTML=s
 if(v==='fall'||id==='toss')inputs[0].max=Math.ceil(limit()*100)/100
 inputs.forEach((e,i)=>{outputs[i].value=fmt(values[i]);if(+e.value!==values[i])e.value=i===0&&(v==='fall'||id==='toss')&&values[0]===limit()?e.max:values[i]})
 $('.values span').textContent=(v==='cell'?'':m.formula)+(more?(v==='cell'?'':'  ·  ')+more:'')
 $('.values b').textContent=v==='cell'?parts[x-1].split(' · ')[0]:v==='prob'?fmt(answer*100)+'%':(v==='vernier'?answer.toFixed(1):v==='screw'?answer.toFixed(2):fmt(answer))+' '+m.unit
 if(!closedLoop&&switches.includes(id)&&id!=='circuit'){$('.values span').textContent='সুইচ খোলা';$('.values b').textContent=id==='watts'?'0 W':'0 A'}
 if(id==='induce'){$('.values span').textContent='গোলক';$('.values b').textContent=earth?'ধনাত্মক':'নিরপেক্ষ';$('.earth').textContent=['ভূসংযোগ দাও','ভূসংযোগ কাটো','দণ্ড সরাও','আবার শুরু'][earth]}
 render3D?.(values,elapsed)
 if(id==='toss')tossPaint?.()
 if(typeof window!=='undefined')window.refreshQuantities?.()
}
function btn(name,fn){let b=document.createElement('button');b.textContent=name;b.onclick=fn;$('.tools').append(b);return b}
let toggle,sequenceTimer
function stop(){clearInterval(sequenceTimer);cancelAnimationFrame(frame);running=false;if(toggle)toggle.textContent=timed?'চালাও':'ধাপে দেখো'}
function limit(){return id==='toss'?flight(...values).end:v==='fall'?sqrt(values[1]/4.9):c[0].max}
function tick(now){
 if(!running)return
 const dt=Math.max(0,now-then)/1000;then=Math.max(now,then)
 if(id==='pendulum')elapsed+=dt
 else if(continuous){
  const j=v==='wave'?2:0
  values[j]+=dt
  if(values[j]>+inputs[j].max)inputs[j].max=Math.ceil(values[j]/10)*10
 }
 else if(v==='watch')elapsed+=dt
 else {values[0]=Math.min(limit(),values[0]+dt);if(values[0]>=limit()){stop();toggle.textContent='আবার চালাও'}}
 draw();if(running)frame=requestAnimationFrame(tick)
}
const continuous=['motion','velocity','cycle','wave','inertia','osc'].includes(id)
const timed=['half','pendulum','toss','watch','fall','motion','cycle','inertia','osc','velocity','wave'].includes(id)
if(timed)toggle=btn('চালাও',()=>{
 if(running)return stop()
 if(!continuous&&id!=='pendulum'&&id!=='watch'&&values[0]>=limit())values[0]=0
 running=true;then=performance.now();toggle.textContent='থামাও';frame=requestAnimationFrame(tick)
})
inputs.forEach((e,i)=>e.oninput=()=>{if(id==='pendulum')elapsed=0;else if(!continuous||i===(v==='wave'?2:0))stop();values[i]=+e.value;if(v==='prob')resetDraws();if(id==='toss')values[0]=i===0?Math.min(limit(),values[0]):0;if(v==='fall')values[0]=Math.min(limit(),values[0]);draw()})
if(v==='prob'){
 for(let n of [1,20])btn(n===1?'একবার তোলো':'২০ বার তোলো',()=>{stop();pickBalls(...values,n);draw()})
}
if(v==='vernier'||v==='screw'){
 const adjust=n=>{inputs[0].value=values[0]+n*c[0].step;inputs[0].oninput()}
 btn('− '+c[0].step+' mm',()=>adjust(-1))
 btn('+ '+c[0].step+' mm',()=>adjust(1))
 btn('শূন্য',()=>{inputs[0].value=0;inputs[0].oninput()})
}
if(id==='toss'&&typeof location!=='undefined')tossPaint=setupToss()
if(timed&&id!=='pendulum')btn(id==='half'?'+ 0.1 অর্ধায়ু':'+ 0.1 s',()=>{stop();const j=v==='wave'?2:0;values[j]=Math.min(continuous?Infinity:limit(),values[j]+.1);if(values[j]>+inputs[j].max)inputs[j].max=Math.ceil(values[j]);draw()})
if(id==='pendulum')btn('+ 0.05 s',()=>{stop();elapsed+=.05;draw()})
if(switches.includes(id))btn('সুইচ খোলো',e=>{closedLoop=!closedLoop;e.currentTarget.textContent=closedLoop?'সুইচ খোলো':'সুইচ বন্ধ করো';draw()}).className='contact'
if('acc velocity motion momentum ke gravity powerW potential normalPressure pressure air temp expand boil specific echo cap charge current ohm switchCircuit mag coil motor generator transistor diode half watts xray ultrasound mole molar ratio cubic symmetric cyclic rootEq'.split(' ').includes(id))btn('লেখচিত্র',e=>{chartMode=!chartMode;e.currentTarget.textContent=chartMode?'মূল দৃশ্য':'লেখচিত্র';draw()}).className='plotMode'
if(id==='symmetric'||id==='cyclic')btn('চলক ঘোরাও',()=>{values.push(values.shift());draw()})
if(id==='induce')btn('ভূসংযোগ দাও',()=>{earth=(earth+1)%4;draw()}).className='earth'
if(id==='half')btn('নতুন নমুনা',()=>{stop();sampleDecay();values[0]=0;draw()})
if(id==='scope')for(let [name,n] of [['কাচ ও রেশম',4],['এবোনাইট ও পশম',-4],['নিরপেক্ষ',0]])btn(name,()=>{values[0]=n;draw()})
btn('আগের মান',()=>{stop();chartMode=false;if($('.plotMode'))$('.plotMode').textContent='লেখচিত্র';earth=0;closedLoop=true;inputs.slice(0,c.length).forEach((e,i)=>e.max=c[i].max);if(switches.includes(id))$('.contact').textContent='সুইচ খোলো';resetDraws();values=c.map(k=>k.value);elapsed=0;render3D?.reset?.();draw()})
if(['screw','vernier','triangle'].includes(v)){
 svg.style.touchAction='none'
 function drag(e){
 let r=svg.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*270/r.height
 inputs[0].value=v==='vernier'?(x-60)/16:v==='screw'?(x-195)/35:(x-166)/19
 inputs[0].oninput()
 if(v==='triangle'){inputs[1].value=(230-y)/19;inputs[1].oninput()}
 }
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);drag(e)}
 svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))drag(e)}
}
draw()
if(['vernier','screw'].includes(v)){
 const holder=document.createElement('div');holder.className='spin'
 const note=document.createElement('small')
 note.textContent='ত্রিমাত্রিক যন্ত্র ঘুরিয়ে দেখো। নিচের বড় স্কেল থেকে পাঠ নাও।'
 $('.stage').before(holder)
 import('./instruments.js').then(module=>{render3D=module.mount(holder,v);render3D(values);holder.before(note)}).catch(()=>holder.remove())
}
if(['cell','cube','composite'].includes(v)){
 const holder=document.createElement('div');holder.className='spin'
 const note=document.createElement('small')
 note.textContent=v==='cell'?'বাঁয়ে উদ্ভিদকোষ, ডানে প্রাণিকোষ। অংশ বাছলে রং বদলাবে। আকার আনুপাতিক নয়।':'টেনে ঘনবস্তু ঘুরিয়ে দেখো।'
 $('.stage').before(holder)
 import('./solids.js').then(module=>{render3D=module.mount(holder,v);render3D(values);holder.before(note)}).catch(()=>holder.remove())
}
