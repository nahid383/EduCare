// Measured quantities share one set of axes. The y-axis crosses at x=0 if visible.
function plot(xs,ys,x,y,horizontal,vertical,{baseline,discrete=false,domain}={}){
 const min=xs[0],max=id==='trials'?200:xs.at(-1)
 let [lo,hi]=domain??[Math.min(0,...ys),Math.max(0,...ys)]
 if(hi===lo){lo-=1;hi+=1}
 const X=p=>99+460*(p-min)/(max-min),Y=p=>204-155*(p-lo)/(hi-lo)
 const tick=n=>abs(n)>=10000||abs(n)>0&&abs(n)<.001?n.toExponential(1):String(+n.toPrecision(4))
 let s=text(300,28,vertical,aqua,21)
 for(let i=0;i<=4;i++){
  const k=min+(max-min)*i/4,u=lo+(hi-lo)*i/4
  s+=line(99,Y(u),559,Y(u),'#365777',1)+line(X(k),49,X(k),204,'#365777',1)
  if(i%2===0&&!(baseline!==undefined&&abs(u-baseline)<.001))s+=text(48,Y(u)+6,tick(u),white,17)
  if(!discrete||Number.isInteger(k)||i===4){let val=id==='trials'?[1,50,100,150,200][i]:k;s+=text(X(val),228,tick(val),white,18)}
 }
 s+=line(99,Y(0),559,Y(0),'#afc6df')+line(X(Math.max(min,0)),49,X(Math.max(min,0)),204,'#afc6df')
 if(baseline!==undefined)s+=dashed(99,Y(baseline),559,Y(baseline),gold)+text(49,Y(baseline)+6,tick(baseline),gold)
 if(discrete&&xs.length<=65)s+=xs.map((p,i)=>line(X(p),Y(0),X(p),Y(ys[i]),'#46729a',2)+dot(X(p),Y(ys[i]),4,aqua)).join('')
 else s+=path(xs.length,i=>[X(xs[i]),Y(ys[i])])
 s+=dashed(X(x),Y(y),X(x),204,gold)+dot(X(x),Y(y),7)+text(319,260,horizontal,white,20)
 return s
}
const dashed=(x,y,u,w,color=white)=>'<path d="M'+x+' '+y+' L'+u+' '+w+'" stroke="'+color+'" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>'
function graph(vals){
 let {min,max,label,step}=c[0]
 if(id==='motion'||id==='velocity')max=Math.max(max,Math.ceil(vals[0]/5)*5)
 const f=t=>m.compute(t,...vals.slice(1)),N=Math.min(200,round((max-min)/step)),xs=Array.from({length:N+1},(_,i)=>min+round(i*(max-min)/N/step)*step)
 let ys=xs.map(f),x=vals[0]
 const names={motion:'সরণ',velocity:'বেগ',force:'ত্বরণ',momentum:'ভরবেগ',gravity:'বলের অনুপাত',friction:'রূপান্তরিত শক্তি',ke:'গতিশক্তি',potential:'বিভব শক্তি',pressure:'বাড়তি চাপ',current:'প্রবাহ',switchCircuit:'প্রবাহ',half:'অবশিষ্ট অংশ',temp:'ফারেনহাইট',series:'যোগফল',geometric:'যোগফল',infinite:'আংশিক যোগফল',heart:'রক্তপ্রবাহ',trials:'হেডের অনুপাত',function:'f(x)',exp:'y',polynomial:'P(a)',sine:'sin θ',normalPressure:'চাপ',mole:'মোলসংখ্যা',xray:'প্রেরিত অংশ',food:'মোট শক্তি',molar:'ঘনমাত্রা'}
 const vertical=(names[id]||m.formula)+(m.unit?' ('+m.unit+')':'')
 const discrete=['infinite','series','geometric','redox','trial','subsets','switches','binomial','transistorCount'].includes(id)
 if(id==='trials'){xs.splice(x);ys.splice(x)}
 return plot(xs,ys,x,f(x),label,vertical,{discrete,...(id==='trials'?{domain:[0,1],baseline:.5}:{})})
}
function accelerationPlot([end,start,t]){
 const xs=Array.from({length:5},(_,i)=>i*t/4)
 return plot(xs,xs.map(ti=>start+(end-start)*ti/t),t,end,'সময় (s)','বেগ (m/s)')+dot(99,start===0&&end===0?126.5:204-155*(start-Math.min(0,start,end))/(Math.max(0,start,end)-Math.min(0,start,end)||1),6,white)
}
function travel([go,back,t]){
 const X=n=>300+12*n,dx=go-back
 let s=text(300,28,'মোট পথ '+(go+back)+' m    ·    সরণ '+dx+' m',white,22)
 s+=line(60,155,540,155)+repeat(9,i=>line(60+i*60,149,60+i*60,162)+text(60+i*60,184,(i-4)*5,white,18))
 s+=dashed(300,51,300,226)+dot(300,63,6,aqua)
 if(go)s+=arrow(300,63,X(go),63)
 s+=line(X(go),63,X(go),110,'#aac8da')
 if(back)s+=arrow(X(go),110,X(dx),110,gold)
 s+=dot(X(dx),110,5)+dashed(X(dx),110,X(dx),155,gold)
 if(dx)s+=arrow(300,210,X(dx),210,white)
 else s+=dot(300,210,7)
 return s+text(110,81,t+' s',aqua,22)+text(300,254,'পশ্চিম  ←     অবস্থান (m)     →  পূর্ব')
}
function opticDiagram([u,type],imageDistance){
 const lens=id==='lens',f=type===1?10:-10,side=lens?1:-1
 const k=245/Math.max(u,abs(imageDistance)),height=79/Math.max(1,abs(imageDistance/u)),X=300-u*k,Y=135-height
 const I=300+side*imageDistance*k,J=135+imageDistance/u*height
 const virtual=imageDistance<0
 let s=line(18,135,582,135,'#8cacc7')+text(97,26,'বস্তু',aqua,21)+text(496,26,virtual?'অসদ প্রতিবিম্ব':'সদ প্রতিবিম্ব',gold,21)
 if(lens){
 const d=type===1?'M300 34 Q330 135 300 236 Q270 135 300 34':'M281 34 Q309 135 281 236 L319 236 Q291 135 319 34 Z'
 s+='<path d="'+d+'" fill="#7aaeff" fill-opacity=".35" stroke="#96ceff" stroke-width="2"/>'
 }else s+=path(61,i=>[300+Math.sign(-f)*16*((i-30)/30)**2,36+3.3*i],white,6)
 for(const sign of lens?[-1,1]:[-Math.sign(f)])s+=dot(300+10*k*sign,135,4,white)+text(300+10*k*sign,163,'F',white,17)
 s+=arrow(X,135,X,Y,aqua)+arrow(I,135,I,J,gold)
 // The second mirror ray is aimed at the pole. Diverging rays have dashed extensions.
 for(let q of [Y,135]){
  s+=line(X,Y,300,q,aqua,2)
  if(virtual){
   const run=Math.min(240,(q-37)*abs((I-300)/(J-q||.001)))
   s+=dashed(300,q,I,J,gold)+line(300,q,300+side*run,q+side*run*(J-q)/(I-300),white,2.6)
  }else s+=line(300,q,I,J,white,2.6)
 }
 return s+text(300,259,'u = '+u+' cm    ·    f = '+f+' cm    ·    v = '+fmt(imageDistance)+' cm',white,19)
}
function circuitReadings([r,s,kind]){
 const series=kind===1,current=12/(series?r+s:r*s/(r+s))
 const i1=series?current:12/r,i2=series?current:12/s
 return {current,i1,i2,v1:r*i1,v2:s*i2}
}
function circuitDiagram(vals,A){
 const [x,y,z]=vals,ohm=id==='ohm',series=z===1
 let t=ohm?{current:A,i1:A,v1:x}:circuitReadings(vals)
 if(!ohm&&!closedLoop)t={current:0,i1:0,i2:0,v1:0,v2:0}
 const wire=(x,y,u,w)=>line(x,y,u,w,'#c3d8ec',3)
 const resistor=(a,b,r,c)=>rect(a-56,b-20,112,40,c,7)+text(a,b+7,r+' Ω',navy,21)
 let s=wire(82,110,82,55)+(ohm?wire(82,55,518,55):wire(82,55,430,55)+wire(489,55,518,55)+dot(430,55,7)+dot(489,55,7)+line(430,55,489,closedLoop?55:17,gold,6))+wire(518,55,518,215)+wire(518,215,82,215)+wire(82,215,82,152)
 s+=line(48,110,116,110,gold,5)+line(63,152,101,152,gold,5)+text(36,99,'+',gold,25)+text(36,172,'−',gold,25)+text(81,139,(ohm?x:12)+' V',gold,20)
 s+=resistor(300,55,ohm?y:x,aqua)
 if(t.current>0)s+=arrow(120,55,160,55,aqua)+arrow(160,215,120,215,aqua)
 if(ohm){
  s+=wire(200,55,200,137)+wire(200,137,400,137)+wire(400,137,400,55)+dot(300,137,38,white)+text(300,144,x+' V',navy,20)
 }else if(series)s+=resistor(300,215,y,gold)+text(300,111,fmt(t.v1)+' V',aqua)+text(300,176,fmt(t.v2)+' V',gold)
 else s+=wire(182,55,182,158)+wire(182,158,423,158)+wire(423,158,423,55)+resistor(300,158,y,gold)+(t.current?arrow(187,158,231,158,gold):'')+text(300,106,fmt(t.i1)+' A',aqua)+text(300,204,fmt(t.i2)+' A',gold)
 if(!ohm&&closedLoop)s+='<g data-current="'+t.current+'">'+repeat(4,i=>'<circle r="5" fill="#56f6c3"><animateMotion path="M 517 215 H 364" dur="'+(1+4/t.current)+'s" begin="-'+i*(1+4/t.current)/4+'s" repeatCount="indefinite"/></circle>')+'</g>'
 return s+dot(518,136,47,white)+text(518,142,fmt(t.current)+' A',navy,18)+text(300,260,ohm?'ভোল্টমিটার সমান্তরালে · অ্যামিটার শ্রেণিতে':series?'শ্রেণি · একই প্রবাহ':'সমান্তরাল · একই বিভব পার্থক্য',white,19)
}
function cellDiagram(part){
 const chosen=(n,c)=>part===n?gold:c
 const both=part<=3
 let s=rect(22,48,238,178,chosen(4,'#52aa73'),26)+rect(31,57,220,160,chosen(1,'#95ead9'),22)+rect(38,64,206,146,'#235847',19)
 s+=oval(148,142,72,53,chosen(6,'#559ac4'))+oval(437,139,131,89,chosen(1,aqua))+oval(437,139,123,81,'#315677')
 s+=dot(80,105,30,chosen(2,'#c3a7f4'))+dot(436,134,39,chosen(2,'#c3a7f4'))
 s+=repeat(3,i=>oval(136+i*40,77,15,9,chosen(5,'#73e17b'))+oval(375+i*60,189,17,8,chosen(3,'#fc8779')))+oval(76,189,18,8,chosen(3,'#fc8779'))
 const target=[[32,143],[80,105],[76,189],[246,54],[176,77],[150,141]][part-1]
 const second=[[548,104],[436,134],[435,189]][part-1]
 s+=text(300,26,parts[part-1].split(' · ')[0],gold,22)
 for(const p of both?[target,second]:[target]){
  s+=line(300,34,p[0],p[1],navy,5)+line(300,34,p[0],p[1],gold,2)+ring(p[0],p[1],7,navy,3)+dot(p[0],p[1],4,white)
 }
 return s+text(139,255,'পাতার কোষ')+text(437,255,'প্রাণিকোষ')
}
const drawState={total:0,red:0,last:-1}
function resetDraws(){Object.assign(drawState,{total:0,red:0,last:-1})}
function pickBalls(red,blue,n,random=Math.random){
 for(let i=0;i<n;i++){
  drawState.last=Math.floor(random()*(red+blue))
  drawState.total++
  if(drawState.last<red)drawState.red++
 }
}
function probability([red,blue]){
 const ratio=red/(red+blue),r='#ff9485',b='#73bdff',fraction=drawState.red/(drawState.total||1)
 let s=text(123,35,'লাল '+red,r,21)+text(471,35,'নীল '+blue,b,21)
 for(let i=0;i<red+blue;i++){
  let j=i<red?i:i-red,x=(i<red?52:399)+36*(j%5),y=72+38*Math.floor(j/5)
  s+=dot(x,y,12,i<red?r:b)
  if(i===drawState.last)s+=ring(x,y,17,white,3)
 }
 s+=text(300,91,red+' / '+(red+blue),gold,25)
 const bar=(y,name,value,active)=>text(91,y+6,name,white,19)+rect(176,y-12,299,23,'#334e6c')+(active?rect(176,y-12,299*value,23,r):'')+text(531,y+6,active?fmt(value)+'':'—',white,18)
 return s+bar(171,'সম্ভাবনা',ratio,true)+bar(222,'লালের অনুপাত',fraction,drawState.total>0)
}
function axesGrid(scale=20,unit=''){
 const end=scale*5
 let s=''
 for(let i=-5;i<=5;i++){
  s+=line(300+i*scale,135-end,300+i*scale,135+end,'#2a4866',1)+line(300-end,135+i*scale,300+end,135+i*scale,'#2a4866',1)
 }
 s+=arrow(41,135,562,135,white)+arrow(300,248,300,15,white)+text(576,144,'x')+text(278,26,'y')+text(284,157,'0')
 for(let i of [-4,4])s+=text(300+i*scale,157,i)+text(281,141-i*scale,i)
 return s
}
function mathView(view,[x,y,z],A){
 if(['xy','shoelace','addvec'].includes(view)){
  const X=300+19*x,Y=135-19*y
  let s=axesGrid(19)
  if(id==='slope')return s+line(300-19*x,135+19*y,X,Y,aqua,4)+line(300,135,X,135,gold,5)+line(X,135,X,Y,'#ff9184',4)+dot(X,Y,7)+text(90,54,'Δx = '+x,gold,22)+text(90,93,'Δy = '+y,'#ff9184',22)
  if(view==='shoelace')s+='<polygon points="300,135 414,135 '+X+','+Y+'" fill="#34d8bb55"/>'+line(300,135,414,135,gold,5)+text(86,213,'ভূমি 6',gold,22)+triPath([[300,135],[414,135],[X,Y],[300,135]])
  else if(x||y)s+=arrow(300,135,X,Y)
  if(view==='addvec'){
   if(z)s+=arrow(X,Y,X+38*z,Y-19*z,gold)
   if(A)s+=arrow(300,135,X+38*z,Y-19*z,'#f59ead')
  }else s+=dashed(X,135,X,Y)+dashed(300,Y,X,Y)
  return s+dot(X,Y,6)+text(x>0?98:497,45,'('+x+', '+y+')',gold,21)
 }
 if(view==='cross'||view==='consistent'){
  let f=view==='cross'?1:x,g=view==='cross'?x:1,j=view==='cross'?-1:1,k=y
  if(view==='consistent'){g=y;k=1}
  let s=axesGrid(18)+line(66,135-18*g+234*f,534,135-18*g-234*f,gold,3)+line(66,135-18*k+234*j,534,135-18*k-234*j,aqua,3)
  if(f!==j){let u=(k-g)/(f-j),w=u*f+g;s+=dot(300+18*u,135-18*w,6)+text(78,245,'('+fmt(u)+', '+fmt(w)+')',white,17)}
  return s+text(90,35,'y = '+f+'x '+(g<0?'−':'+')+' '+abs(g),gold,19)+text(504,35,'y = '+j+'x '+(k<0?'−':'+')+' '+abs(k),aqua,19)
 }
 if(view==='quad'||view==='intersect'){
  let f=t=>view==='quad'?t*t+x*t+y:t*t
  let scale=view==='intersect'?12:20;let s=axesGrid(scale)+path(321,i=>[300+(i-160)*scale/20,135-scale*f((i-160)/20)])+(view==='intersect'?line(50,135-x*scale,550,135-x*scale,gold,3):'')
  if(view==='quad'&&A>=0)for(let sign of [-1,1])s+=dot(300+10*(-x+sign*sqrt(A)),135,6)
  if(view==='intersect'&&x>=0)for(let sign of [-1,1])s+=dot(300+sign*scale*sqrt(x),135-scale*x,6)
  return s+text(107,30,view==='quad'?'y = x² + bx + c':'y = x²',aqua,20)
 }
 return ''
}
function triPath(points){return path(points.length,i=>points[i])}
function electroDiagram(g,n){
 const copper='#de8f54',zinc='#b2ccd6',water='#195883'
 const pos=n/8
 let s=rect(36,127,g?213:528,106,water,9)
 if(g)s+=rect(351,127,213,106,water,9)+path(65,i=>[206+i*188/64,169-88*sin(i*PI/64)],'#bdd6e9',13)+text(300,125,'← Cl⁻   K⁺ →',gold,18)
 else s+=text(300,163,'← SO₄²⁻      Cu²⁺ →',white,20)
 s+=line(110,40,490,40)+line(110,40,110,100)+line(490,40,490,100)
 s+=rect(228,18,144,44,'#344e6e')+text(300,47,g?'লোড':'+   উৎস   −',white,21)
 s+=arrow(130,40,215,40,aqua)+arrow(385,40,470,40,aqua)+text(172,25,'e⁻',aqua)+text(425,25,'e⁻',aqua)
 if(n)s+=dot(133+78*pos,40,6)+dot(387+78*pos,40,6)
 s+=rect(81+n,92,58-2*n,110,g?zinc:copper)+rect(470-n,92,40+2*n,110,copper)
 s+=text(55,82,g?'−   Zn':'+   Cu',white,22)+text(545,82,g?'+   Cu':'−   Cu',white,22)
 if(g){
  s+=points(n,155,180,19,gold,4)+points(8-n,376,180,19,'#81d7ff',4)+text(161,223,'Zn²⁺  +'+n,white,18)+text(438,223,'Cu²⁺  −'+n,white,18)
 }else{
  s+=repeat(8,i=>dot(157+(i*37+n*18)%288,183,6,'#81d7ff')+dot(157+(i*37+288-n*18)%288,208,6,gold))
 }
 return s+text(122,258,'অ্যানোড · জারণ',gold,20)+text(475,258,'ক্যাথোড · বিজারণ',aqua,20)
}
function focusView(view,vals,result){
 const [x,y,z]=vals
 if(id==='net'||id==='force'||id==='friction'){
  const friction=id==='friction',mass=id==='force'?y:0,F=id==='net'?x-y:x
  const X=friction?90+20*x:300,H=mass?48+4*mass:72
  let s=rect(15,189,570,12,'#7597ad')+repeat(22,i=>line(19+i*26,210,30+i*26,201,'#7597ad'))
  s+=rect(X-54,187-H,108,H,'#b66027',6)+rect(X-49,191-H,98,H-9,'#e49349')+text(X,195-H/2,mass?mass+' kg':friction?x+' m':'F',navy,22)
  if(friction){
   s+=rect(38,39,520,11,'#394e66')+rect(38,39,2.6*result,11,'#ff8750')+text(300,30,'তাপ · '+result+' J',gold,21)
   if(y)s+=arrow(X,102,X-8*y,102,gold)
   return s+text(300,252,'← ঘর্ষণ '+y+' N     ·     চলন →',white,23)
  }
  if(id==='net'){
   if(x)s+=arrow(354,150,354+11*x,150,aqua)
   if(y)s+=arrow(246,150,246-11*y,150,gold)
   s+=text(116,118,y+' N',gold,23)+text(478,118,x+' N',aqua,23)
  }
  if(F)s+=arrow(300,69,300+11*F,69,aqua)
  return s+text(300,39,'লব্ধি '+F+' N',aqua,24)+text(300,250,mass?'a = '+fmt(result)+' m/s²':F===0?'সাম্যাবস্থা':F>0?'ত্বরণ ডানে →':'← ত্বরণ বাঁয়ে',gold,24)
 }
 switch(view){
  case 'path':return travel(vals)
  case 'optic':return opticDiagram(vals,result)
  case 'ohm':case 'circuit':return circuitDiagram(vals,result)
  case 'electro':case 'galvanic':return electroDiagram(view==='galvanic',vals[0])
  case 'cell':return cellDiagram(vals[0])
  case 'prob':return probability(vals)
 }
 return id==='acc'?accelerationPlot(vals):mathView(view,vals,result)
}
function contextReadout(vals,A,more){
 const [x,y,z]=vals
 if(id==='acc'){
  let change=x*y<0?'দিক বদলেছে · প্রথমে মন্দন, পরে দ্রুতি বৃদ্ধি':abs(x)<abs(y)?'দ্রুতি কমেছে':abs(x)>abs(y)?'দ্রুতি বেড়েছে':'দ্রুতি অপরিবর্তিত'
  return '('+x+' − ('+y+')) / '+z+' · '+change
 }
 if(id==='distance')return 'পথ '+(x+y)+' m · গড় দ্রুতি '+fmt((x+y)/z)+' m/s · গড় বেগ '+fmt(A/z)+' m/s'
 if(v==='optic')return 'বিবর্ধন '+fmt(-A/x)+' · '+(A>0?'সদ ও উল্টো':'অসদ ও সোজা')
 if(v==='cell')return parts[x-1]+' · '+(x<=3?'দুই কোষেই আছে':'এখানে শুধু পাতার কোষে দেখানো হয়েছে')
 if(v==='prob')return 'লাল '+drawState.red+' বার · মোট '+drawState.total+' বার'+(drawState.total?' · সর্বশেষ '+(drawState.last<x?'লাল':'নীল'):'')
 if(v==='circuit'){
  if(!closedLoop)return 'সুইচ খোলা · 0 A'
  let {current,i1,i2,v1,v2}=circuitReadings(vals)
  return 'মোট '+fmt(current)+' A · '+(z===1?'V₁ = '+fmt(v1)+' V, V₂ = '+fmt(v2)+' V':'I₁ = '+fmt(i1)+' A, I₂ = '+fmt(i2)+' A')
 }
 if(id==='consistent')return more
 if(id==='trials')return 'হেড '+heads[x]+' · টেল '+(x-heads[x])+' · তাত্ত্বিক সম্ভাবনা ০.৫'
 return more
}

