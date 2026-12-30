// Original instrument geometry, in SVG user units. Gap is a physical length.
// A signed offset moves the engraved zero, never the contact surfaces.
function instrumentBench(){
 const cal=id==='vernier',k=cal?15:30,left=cal?80:74,step=c[0].step,digits=cal?1:2
 const samples=cal?[7.4,12.6,4.2]:[1.52,3.35,.64]
 const fmtM=n=>Number(n).toFixed(digits)
 const stage=$('.stage'),tools=$('.tools'),extra=document.createElement('div')
 extra.className='rack';tools.after(extra)
 extra.innerHTML='<label>নমুনা<select aria-label="নমুনা">'+samples.map((_,i)=>'<option value="'+i+'">'+['কাঠ','ধাতু','প্লাস্টিক'][i]+'</option>').join('')+'</select></label><button class="load">বসাও</button><button class="fit">মাপো</button><label>শূন্য ত্রুটি<select aria-label="শূন্য ত্রুটি">'+[-3,-2,-1,0,1,2,3].map(n=>'<option '+(!n?'selected':'')+' value="'+n+'">'+(n>0?'+':'')+fmtM(n*step)+' mm</option>').join('')+'</select></label>'
 const sample=extra.querySelector('select'),error=extra.querySelectorAll('select')[1],load=extra.querySelector('.load')
 let placed=false,mag=false,drag=null
 const width=()=>samples[+sample.value]
 const zoom=document.createElement('button')
 zoom.textContent='বড়';zoom.className='lens';stage.append(zoom)
 const defs='<defs>'+[['steel','#7292ab','#f6fcff','#a1bed0'],['grip','#063f45','#20b4af','#07434c'],['rim','#455d72','#cfdfef','#475967'],['wood','#a84715','#ffcd6f','#db6824'],['alloy','#526a84','#deedff','#8098ad'],['foam','#b53265','#ffadbe','#cf426f']].map(([n,a,b,c])=>'<linearGradient id="'+n+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".45" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>').join('')+'</defs>'
 const steel='url(#steel)',teal='url(#grip)',rim='url(#rim)'
 const polygon=(d,f)=>'<path d="'+d+'" fill="'+f+'" stroke="#082337" stroke-width="1.6"/>'
 const label=(x,y,t)=>text(x,y,t,navy,17)
 const nudge=val=>{inputs[0].value=Math.max(placed?width():0,val);inputs[0].oninput()}
 function loadSample(on){placed=on;mag=false;nudge(on?Math.max(width(),values[0]):values[0])}
 function sampleShape(X,Y,w){
  const color=['wood','alloy','foam'][sample.value]
  return '<g data-object="sample" style="cursor:grab">'+rect(X,Y,w,52,'url(#'+color+')',5)+line(X+2,Y+5,X+w-2,Y+5,'#ffffff77',2)+rect(X-5,Y-6,w+10,64,'transparent')+'</g>'
 }
 function paint(){
  const gap=values[0],b=left+k*gap,err=+error.value*step,raw=+(gap+err).toFixed(digits),main=Math.floor(raw),parts=Math.round((raw-main)/step)
  const W=k*width(),tray=452-W/2
  inputs[0].min=placed?width():0;window.refreshQuantities?.()
  svg.setAttribute('aria-valuemin',inputs[0].min)
  load.textContent=placed?'সরাও':'বসাও';zoom.textContent=mag?'ছোট':'বড়'
  let s=defs
  const q=b+err*k
  if(cal){
   s+=polygon('M80 106H33V54L53 23V77H80Z',steel)+polygon('M33 132H80V264L58 245L33 161Z',steel)
   s+=rect(32,84,559,61,steel)+rect(41,96,540,43,'#eff7fc')
   s+=repeat(34,i=>line(left+i*k,i%5?124:115,left+i*k,144,navy,1.6)+(i%5?'':label(left+i*k,112,i)))
   s+=rect(b-9,62,164,21,teal)+rect(b+40,40,35,23,rim)+repeat(6,i=>line(b+43+5*i,42,b+43+5*i,61,navy,1))
   s+=polygon('M'+b+' 80V27l20 23v30Z',steel)
   s+=polygon('M'+b+' 169h52l-29 75 -23 20Z',steel)+rect(b-9,144,164,49,teal)+rect(b-7,144,160,36,'#ccfff4')
   s+=repeat(11,i=>line(q+i*13.5,144,q+i*13.5,i%5?155:161,navy,1.6)+(i%5?'':label(q+i*13.5,177,i)))
   const mark=q+parts*13.5
   s+=line(mark,118,mark,160,'#e4502d',3)+text(57,314,'mm',white,18)
   s+=rect(b-9,137,166,61,'transparent')
  }else{
   s+=polygon('M24 80H62V178C62 278 246 278 246 176V74H288V180C288 339 24 339 24 177Z',teal)
   s+=rect(26,78,48,46,steel)+rect(b,83,276-b,36,steel)+rect(228,57,55,92,rim)
   const edge=298+gap*k,zero=298-err*k
   s+=rect(280,64,210,74,steel)+line(281,101,edge,101,navy,2)
   for(let i=0;i<=6;i++)if(zero+30*i<=edge+.001)s+=line(zero+i*30,76,zero+i*30,101,navy)+label(zero+i*30-3,125,i)
   s+=polygon('M'+edge+' 53l46 -17h73v130h-73l-46 -17Z',steel)+rect(edge+48,35,71,132,teal)
   for(let i=0;i<13;i++)s+=line(edge+49,37+(i*10+raw*130)%130,edge+117,37+(i*10+raw*130)%130,'#103e49',2)
   for(let j=-3;j<=3;j++)s+=line(edge,101+j*15,edge+15,101+j*15,navy,1.6)+label(edge+31,107+j*15,(parts+j+100)%100)
   s+=line(edge-15,101,edge+16,101,'#df4822',3)+text(418,202,'↕  ঘোরাও',aqua,21)
  }
  if(drag?.object)s+=sampleShape(drag.x-W/2,drag.y-26,W)
  else s+=sampleShape(placed?left:tray,placed?(cal?201:75):246,W)
  s+=text(452,324,placed?(gap===width()?'সংস্পর্শে':'ফাঁক আছে'):'নমুনা',gold,19)
  const center=cal?b+68:298+gap*k
  svg.setAttribute('viewBox',mag?[Math.max(0,Math.min(300,center-155)),cal?65:15,310,170].join(' '):'0 0 620 340')
  svg.innerHTML=s
  svg.setAttribute('aria-valuenow',fmtM(gap))
  $('.values span').textContent='পাঠ '+fmtM(raw)+' − ('+fmtM(err)+') mm'+(placed&&gap>width()?' · ফাঁক':'')
  $('.values b').textContent=fmtM(gap)+' mm'
  const msg=cal?'সমপাতন ':'বৃত্তাকার ভাগ '
  root.dataset.mark=parts
  extra.title=msg+parts
  root.querySelector('.readScale').textContent=(main<0?fmtM(raw):main+' + '+parts+' × '+step)+' mm · '+msg+parts
 }
 const sub=document.createElement('small');sub.className='readScale';$('.values').after(sub)
 const original=draw;draw=()=>{root.dataset.specimen=placed?width():0;original();paint()}
 zoom.onclick=()=>{mag=!mag;paint()}
 sample.oninput=()=>loadSample(false);load.onclick=()=>loadSample(!placed)
 extra.querySelector('.fit').onclick=()=>{placed=true;mag=false;nudge(width())}
 error.oninput=paint
 const reset=tools.lastElementChild.onclick
 tools.lastElementChild.onclick=()=>{mag=placed=false;error.value='0';sample.value='0';inputs[0].min=0;reset()}
 tools.children[2].onclick=()=>{placed=false;inputs[0].min=0;nudge(0)}
 const xy=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
 svg.tabIndex=0;svg.setAttribute('role','slider');svg.setAttribute('aria-valuemax',c[0].max);svg.setAttribute('aria-label',cal?'চোয়াল সরাও':'থিম্বল ঘোরাও')
 svg.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();nudge(values[0]+(/Right|Up/.test(e.key)?step:-step))}}
 svg.onpointerdown=e=>{
  const {x,y}=xy(e);svg.setPointerCapture(e.pointerId)
  drag={x,y,start:values[0],object:!!e.target.closest('[data-object]')}
 }
 svg.onpointermove=e=>{
  if(!drag||!svg.hasPointerCapture(e.pointerId))return
  const {x,y}=xy(e)
  if(drag.object){drag.x=x;drag.y=y;paint()}
  else nudge(drag.start+(cal?(x-drag.x)/k:Math.abs(y-drag.y)>Math.abs(x-drag.x)?(drag.y-y)/130:(x-drag.x)/k))
 }
 svg.onpointerup=e=>{
  if(!drag)return
  let obj=drag.object;drag=null
  if(obj){const {x,y}=xy(e);loadSample(x>=left-44&&x<=left+Math.max(width(),values[0])*k+60&&Math.abs(y-(cal?224:101))<87)}
 }
 svg.onpointercancel=()=>{drag=null;paint()}
 paint()
}
