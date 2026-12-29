// Physics §2.8, printed pp. 47–49. Positive y points upward.
// Stop on contact, before the unknown impact impulse. No integration drift.
function flight(t,u,H,g){
 const speed=Math.hypot(u,Math.sqrt(2*g*H))
 const end=u<0?2*H/(speed-u):(u+speed)/g
 const peak=Math.max(0,u)/g,top=H+Math.max(0,u)**2/(2*g)
 t=Math.max(0,Math.min(end,t))
 const hit=t===end,Y=hit?0:Math.max(0,H+t*(u-.5*g*t))
 const V=hit?-speed:u-g*t
 return {t,u,H,g,end,peak,top,back:2*peak,hit,Y,V:Math.abs(V)<1e-10?0:V}
}
model('toss','সময় t (s),0,12,0,0.01;আদি বেগ u (m/s),-45,45,19.6,0.01;শুরুর উচ্চতা H (m),0,100,5,0.5;অভিকর্ষজ ত্বরণের মান g (m/s²),9,10,9.8,0.1','মাটি থেকে উচ্চতা y','m',(...args)=>flight(...args).Y,'উপরের দিক ধনাত্মক। আদি বেগ ধনাত্মক হলে বল ওপরে যায়, ঋণাত্মক হলে নিচে যায়।','toss')
function motionPlot(args){
 const {t,u,H,g,end,peak,top,back,hit,Y,V}=flight(...args)
 const num=x=>String(+x.toFixed(Math.abs(x)<.01?4:2)),scale=top||1,D=end||1
 const height=y=>348-256*y/scale,cy=height(Y)
 const stage=!end?'মাটি থেকে ওপরে ছোড়ো':hit?'মাটি স্পর্শ':!t?'শুরু':V===0?'সর্বোচ্চ বিন্দু':V>0?'ওপরে উঠছে':Math.abs(t-back)<1e-8?'শুরুর উচ্চতায় ফিরেছে':'নিচে নামছে'
 let s='<defs><radialGradient id="cricket" cx="30%" cy="25%" r="75%"><stop stop-color="#ffeac0"/><stop offset=".36" stop-color="#ff9253"/><stop offset="1" stop-color="#cf402b"/></radialGradient></defs>'
 s+=text(300,32,stage,white,24)+line(145,49,145,379,'#3c5e7a')
 s+=line(12,369,129,369,aqua,4)+line(26,92,26,348,white)+repeat(11,i=>line(25,92+i*25.6,i%5?34:43,92+i*25.6,white))
 s+=text(70,55,num(top)+' m',gold,18)+text(68,399,'মাটি · 0 m',white,18)
 s+=line(39,height(H),126,height(H),'#c4dcec',2)+dot(79,cy,20,'url(#cricket)')+'<path d="M69 '+(cy-17)+' q25 14 20 34" stroke="#fff4cf" stroke-width="2.4" fill="none"/>'
 if(V&&end)s+=arrow(118,cy,118,cy-Math.sign(V)*Math.min(V>0?cy-68:367-cy,40,14+Math.abs(V)),aqua)
 const X=q=>236+225*q/D
 function graph(y,name,lo,hi,f,col){
  const axis=z=>y+62-(z-lo)*62/(hi-lo)
  s+=text(321,y-14,name,col,20)+line(236,y,236,y+62,'#a4bfd5')+line(236,axis(0),461,axis(0),'#a4bfd5')
  s+=text(191,y+6,num(hi),white,17)+text(191,y+68,num(lo),white,17)
  if(hi>0&&lo<0&&axis(0)>y+18&&axis(0)<y+46)s+=text(216,axis(0)+5,'0',white,16)
  if(end)s+=path(81,i=>[X(i*end/80),axis(f(i*end/80))],col,3)
  s+=line(X(t),y,X(t),y+62,'#ffffff88',2)+dot(X(t),axis(f(t)),6,gold)
 }
 graph(77,'উচ্চতা y (m)',0,scale,q=>H+u*q-.5*g*q*q,aqua)
 graph(186,'বেগ v (m/s)',Math.min(-.01,u-g*end),Math.max(0,u),q=>u-g*q,'#85c9ff')
 graph(295,'ত্বরণ a (m/s²)',-10,0,()=>-g,'#ffad85')
 return s+text(235,392,'0',white,18)+text(339,392,'সময় (s)',white,19)+text(450,392,num(end),white,18)
}
function setupToss(){
 svg.setAttribute('viewBox','0 0 490 412')
 const n=(x,d=2)=>String(+x.toFixed(d))
 root.classList.add('throw-lab')
 const controls=document.createElement('div'),stats=document.createElement('div'),facts=document.createElement('div')
 controls.className='commands';stats.className='readings';facts.className='assumption'
 $('.stage').before(controls);$('.stage').after(stats);root.append(facts)
 function seek(t){stop();values[0]=t;draw()}
 function preset(label,fn){
  let b=document.createElement('button');b.textContent=label;b.onclick=()=>{fn();seek(0)};controls.append(b)
 }
 preset('ওপরে',()=>values[1]=Math.abs(values[1])||19.6)
 preset('নিচে',()=>{values[1]=-(Math.abs(values[1])||19.6);if(!values[2])values[2]=5})
 preset('বইয়ের বল · 150 km/h',()=>values=[0,41.67,0,9.8])
 const start=btn('শুরুতে',()=>seek(0))
 const apex=btn('সর্বোচ্চ বিন্দু',()=>seek(flight(...values).peak))
 const back=btn('শুরুর উচ্চতায় ফেরা',()=>seek(flight(...values).back))
 btn('মাটি স্পর্শ',()=>seek(flight(...values).end))
 const prev=root.querySelector('p')
 prev.textContent+=' শূন্য উচ্চতায় ‘নিচে’ চাপলে বলটি 5 m থেকে শুরু করে।'
 const guide=document.createElement('div')
 guide.className='summary'
 guide.innerHTML='<b>v = u − gt<br>y = H + ut − ½gt²<br>v² = u² − 2g(y − H)</b>বইয়ের নিচমুখী সমীকরণে নিচে ধনাত্মক। এখানে ওপর ধনাত্মক বলে a = −g। সর্বোচ্চ বিন্দুতে বেগ শূন্য হলেও ত্বরণ নিচের দিকে। বায়ুর বাধা নেই। ভূপৃষ্ঠের কাছে g ধ্রুব ধরা হয়েছে।<br>পৃষ্ঠা ৪৮–৪৯ এর উদাহরণে 150 km/h ≈ 41.67 m/s।'
 facts.after(guide)
 const signed=x=>(x>0?'+':'')+n(x)
 const paint=()=>{
  const {t,u,H,g,end,peak,top,hit,V,Y,back:ret}=flight(...values)
  controls.children[0].setAttribute('aria-pressed',u>0)
  controls.children[1].setAttribute('aria-pressed',u<0)
  apex.disabled=back.disabled=u<=0
  toggle.disabled=end===0
  start.disabled=t===0&&!running
  inputs[0].max=Math.ceil(end*100)/100
  outputs[0].value=n(t,3)
  stats.innerHTML='<b>t = '+n(t,3)+' s</b><b>y = '+n(Y)+' m</b><b>v = '+signed(V)+' m/s</b><b>a = −'+g+' m/s²</b>'
  facts.innerHTML=(hit?(end?'মাটি স্পর্শের ঠিক আগের বেগ ও ত্বরণ দেখানো হয়েছে। সংঘর্ষের পরের গতি এই মডেলে নেই।':'মাটি থেকে ওপরে ছুড়তে ধনাত্মক বেগ বেছে নাও।'):'')+'<p>সর্বোচ্চ উচ্চতা '+n(top)+' m · সময় '+n(peak,3)+' s<br>'+(u>0?'আগের উচ্চতায় ফেরে '+n(ret,3)+' s পরে। তখন v = −'+n(u)+' m/s।<br>':'')+'মাটি স্পর্শের সময় '+n(end,3)+' s</p>'
 }
 return paint
}
