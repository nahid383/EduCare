// Draw in normalized scene coordinates. Counts of marks are sampling densities only.
function wideScene(k,args,A){
 const [x,y,z]=args, E=equations, nice=n=>abs(n)>9999||abs(n)<.001&&n?Number(n).toExponential(2):String(+n.toPrecision(5))
 const grad='<defs><linearGradient id="alloy" x2="0" y2="1"><stop stop-color="#758daa"/><stop offset=".3" stop-color="#eaf8ff"/><stop offset=".6" stop-color="#86a3bd"/><stop offset="1" stop-color="#3b556d"/></linearGradient><radialGradient id="ball" cx=".29" cy=".26" r=".73"><stop stop-color="#fffad1"/><stop offset=".48" stop-color="#ffbd43"/><stop offset="1" stop-color="#c05e15"/></radialGradient></defs>'
 const metal='url(#alloy)',silver='#b7cee0',pink='#ff8b7c',B='url(#ball)',T=(a,b,t,c=white)=>text(a,b,t,c,22)
 const labels=(a,b)=>T(152,255,a,aqua)+T(443,255,b,gold)
 const ratio=(a,b=1)=>a===0?0:Math.min(1,Math.log1p(abs(a)/b)/Math.log(11))
 let s=grad
 if(k==='echo'||k==='ultrasound'){
  const echo=k==='echo',unit=echo?' m':' mm',b=190+316*(2/PI)*atan2Safe(A,echo?100:50),d=1.6+3*(b-190)/316
  function atan2Safe(n,f){return Math.atan2(n,f)}
  s+=rect(24,219,551,8,'#335778')+rect(45,85,49,107,metal,9)+rect(60,77,30,18,gold)
  if(echo){
   s+=tube('M90 110L132 78V193L90 159Z',silver,4)+'<path d="M90 110L132 78V193L90 159Z" fill="#507893"/>'+oval(132,135,13,58,metal)+oval(133,135,9,44,navy)+oval(133,135,6,17,B)
   s+=repeat(6,j=>rect(b,51+28*j,47,26,j%2?'#cb8061':'#db9674',3)+rect(b+49,51+28*j,12,26,'#905640'))
  }else s+=rect(96,78,40,116,metal)+rect(136,73,b-136,130,'#925362')+rect(b,73,50,130,'#dc967e')
  s+=line(145,43,b,43,silver)+line(145,34,145,51)+line(b,34,b,51)+T(300,28,'d = '+nice(A)+unit)
  if(A>0)s+=arrow(145,105,b-7,105,aqua)+arrow(b-7,171,145,171,gold)+stream('M145 105H'+b+'V171H145',white,1,d,7)
  return s+labels(echo?'উৎস':'প্রোব',echo?'প্রতিফলক':'টিস্যুর সীমানা')
 }
 if(k==='toss'&&args.every(n=>abs(n)<1e30))return motionPlot(args)
 if(k==='fall'){
 let h=y?A/y:0
 return s+rect(66,230,449,12,metal)+dashed(265,36,265,229)+dot(265,212-173*h,18,B)+T(411,119,nice(A)+' m',gold)+repeat(5,i=>line(146,38+43*i,156,38+43*i)+T(92,46+43*i,nice(y*(4-i)/4)))
 }
 if(k==='pendulum'){
 let l=57+122*Math.atan(x)*2/PI,theta=y*rad*cos(2*PI*elapsed/A),u=245+l*sin(theta),w=38+l*cos(theta)
 return s+rect(157,22,175,18,metal)+dashed(245,38,245,237)+path(41,i=>[245+l*sin(rad*y*(i/20-1)),38+l*cos(rad*y*(i/20-1))],silver,2)+line(245,38,u,w,white,4)+dot(u,w,19,B)+T(443,92,nice(x)+' m')+T(446,144,'T = '+nice(A)+' s',gold)+T(438,193,'θ = '+nice(theta/rad)+'°',aqua)
 }
 if(k==='wave'||k==='osc'){
 const cycles=k==='wave'?Math.min(6,Math.max(.55,6/y)):1,phase=k==='wave'?x*z:x/y
 if(Number.isFinite(phase))return s+line(35,127,565,127,silver)+path(161,i=>[35+530*i/160,127-68*cos(2*PI*(cycles*i/160-phase))],aqua,5)+dot(35,127-68*cos(2*PI*phase),12,B)+labels(k==='wave'?'λ = '+nice(y)+' m':'T = '+nice(y)+' s',nice(A)+' '+m.unit)
 }
 if(k==='motion'||k==='velocity'||k==='inertia'||k==='momentum'||k==='ke'||k==='acc'){
 let u=k==='inertia'?y:k==='motion'||k==='velocity'?y+z*x:x,p=k==='motion'||k==='inertia'?A:k==='velocity'?x*y+.5*z*x*x:0,b=300+181*Math.atan(p/15)*2/PI
 if(Number.isFinite(u))return s+rect(24,197,552,9,metal)+repeat(19,i=>line(30+i*30,208,30+i*30,219))+rect(b-53,136,106,41,metal,10)+rect(b-31,105,62,36,aqua,10)+[-1,1].map(i=>dot(b+i*31,181,16,navy)+ring(b+i*31,181,13,white,4)).join('')+(u?arrow(b,74,b+Math.sign(u)*(16+43*ratio(u)),74,gold):'')+T(300,33,'v = '+nice(u)+' m/s')+labels(nice(A)+' '+m.unit,k==='acc'?'u = '+nice(y)+' m/s':k==='ke'||k==='momentum'?nice(y)+' kg':'s = '+nice(p)+' m')
 }
 if(switches.includes(k)&&abs(A)<1e8&&abs(x)<1e6&&abs(y)<1e6)return mechanism(k,args,A)
 if(k==='charge'||k==='field'){
 let arg=k==='charge'?5+45*Math.atan(x/18)*2/PI:1+5*Math.atan(x/3)*2/PI
 return mechanism(k,[arg,y,z],A).replace(arg+(k==='charge'?' cm':' m'),nice(x)+(k==='charge'?' cm':' m'))
 }
 if(k==='lens'||k==='curved')return opticDiagram(args,A)
 if(['net','force','reaction','momentum','friction','work'].includes(k)){
 let q=k==='net'?A:x
 return s+rect(41,203,518,11,metal)+rect(235,98,130,104,'#be7448')+tube('M235 98l24 -16h130l-24 16','#ebaf73',12)+line(365,98,389,82,pink,5)+line(389,82,389,188,pink,5)+line(389,188,365,203,pink,6)+(q?arrow(300,51,300+Math.sign(q)*210*ratio(q,4),51,gold):'')+T(300,157,nice(q)+' N')+T(300,253,nice(A)+' '+m.unit)
 }
 if(['vector','coordinate','vec','hyp','triangle','slope','shoelace','addvec'].includes(k)){
 let scale=99/Math.max(abs(x),abs(y),abs(z||0)*3,k==='shoelace'?6:0,1e-250),a=300+scale*x,b=134-scale*y
 s+=line(39,134,561,134,silver)+line(300,21,300,244,silver)+dashed(a,134,a,b)+T(116,38,'x = '+nice(x))+T(483,38,'y = '+nice(y))
 if(k==='shoelace')s+=tube('M300 134H'+(300+6*scale)+'L'+a+' '+b+'Z',aqua,3)
 else s+=arrow(300,134,a,b)+dot(a,b,7,B)
 if(k==='addvec')s+=arrow(a,b,a+2*scale*z,b-scale*z,gold)+arrow(300,134,a+2*scale*z,b-scale*z,pink)
 return s
 }
 if(['square','cubic','cube','composite','quadrilateral','rearrange','cylinder'].includes(k)){
 const w=k==='square'||k==='cubic'?x+y:x,h=k==='composite'?y+z:k==='square'||k==='cubic'||k==='cube'?w:k==='quadrilateral'?z:y
 const f=169/Math.max(w,h,k==='quadrilateral'?y:0,1e-200),a=196,b=217,w1=f*w,h1=f*h
 if(k==='cylinder')return s+rect(300-w1,b-h1,2*w1,h1,metal)+oval(300,b,w1,14,silver)+oval(300,b-h1,w1,14,aqua)+line(300,b-h1,300+w1,b-h1,gold,4)+labels('r = '+nice(x),'h = '+nice(y))
 if(k==='quadrilateral')return s+tube('M150 216h'+w1+'l'+(y*f-w1+22)+' '+(-h1)+'h'+(-y*f)+'Z',aqua)+dashed(172,216,172,216-h1)+labels('a = '+nice(x),'b = '+nice(y))
 s+=rect(a,b-h1,w1,h1,aqua)
 if(k==='cubic'||k==='cube'||k==='composite')s+='<path d="M196 '+(217-h1)+'l43 -27h'+w1+'l-43 27Z" fill="#8abfe7"/><path d="M'+(196+w1)+' 217l43 -27v-'+h1+'l-43 27Z" fill="#3886af"/>'
 if(k==='cubic'||k==='square')s+=rect(a,b-h1,x*f,x*f,gold)+rect(a+x*f,b-y*f,y*f,y*f,pink)
 return s+labels(nice(w),nice(h))
 }
 if(k==='prob'||k==='brass'||k==='salt'||k==='equilibrium'||k==='isotope'||k==='percent'||k==='molar'){
 let r=k==='prob'?A:k==='salt'||k==='equilibrium'||k==='percent'?A/100:k==='molar'?A/(1+A):x/100
 return s+rect(71,49,458,165,'#315679',24)+repeat(100,i=>dot(96+21*(i%20),72+29*Math.floor(i/20),8,i<100*r?B:aqua))+labels(nice(100*r)+'%',nice(100*(1-r))+'%')
 }
 if(k==='angle'||k==='unitcircle'||k==='sine'||k==='tangent'||k==='generator'){
 let u=rad*(x%360),a=252+99*cos(u),b=131-99*sin(u)
 return s+ring(252,131,99)+line(116,131,389,131)+line(252,15,252,247)+dashed(a,b,a,131)+arrow(252,131,a,b)+dot(a,b,7,B)+T(477,125,nice(A),gold)
 }
 if(k==='half')return mechanism(k,args,A)
 if(k==='toss')return T(300,130,'প্রদর্শনের নির্ভুলতা অতিক্রান্ত')
 // Curve only over a finite window around the actual point. Never enumerate the student's count.
 let j=args.findIndex((n,i)=>n<c[i].min||n>c[i].max);j=Math.max(j,0)
 const a=args[j],inc=E.integer(k,j)?Math.max(1,Math.floor(abs(a)/25)):Math.max(1e-12,abs(a||1)/25)
 const samples=Array.from({length:41},(_,i)=>{let w=args.slice();w[j]=a+(i-20)*inc;return E.domain(k,w)?NaN:E.forward(k,w)})
 const scale=Math.max(...samples.filter(Number.isFinite).map(abs),abs(A),1e-300)
 s+=line(53,131,550,131,silver)+line(300,39,300,215,silver)+T(300,26,m.formula.slice(0,36))
 for(let i=0;i<41;i++)if(Number.isFinite(samples[i])){
 let b=130-88*(samples[i]/scale)
 if(i&&Number.isFinite(samples[i-1])&&!E.integer(k,j))s+=line(60+i*12, b,48+i*12,130-88*(samples[i-1]/scale),aqua,3)
 else s+=dot(60+i*12,b,3,aqua)
 }
 return s+dot(300,130-88*(A/scale),8,B)+T(300,252,c[j].label+' = '+nice(a),gold)
}
