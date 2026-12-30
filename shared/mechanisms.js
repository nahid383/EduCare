// Scene geometry is schematic. Moving markers indicate direction, not individual drift speeds.
const switches=['circuit','current','ohm','switchCircuit','watts']
let earth=0, lifetimes=[]
function sampleDecay(){lifetimes=Array.from({length:160},()=>-Math.log2(1-Math.random()))}
sampleDecay()
function stream(d,c,n=6,t=4,r=5,label=''){
 return repeat(n,i=>'<g>'+dot(0,0,r,c)+(label?text(0,5,label,navy,16):'')+'<animateMotion path="'+d+'" dur="'+t+'s" begin="-'+(t*i/n)+'s" repeatCount="indefinite"/></g>')
}
const tube=(d,c,w=5)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
function mechanism(k,[x,y,z],A){
 let s='',pink='#ff8d84',blue='#6ebdff',grey='#9bb4c8'
 const label=(a,b,t,c=white)=>text(a,b,t,c,23),sign=q=>q>0?'+':q<0?'−':'0'
 const gradient='<defs><linearGradient id="silver" x2="0" y2="1"><stop stop-color="#83a2bc"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#7390ad"/></linearGradient></defs>'
 const metal='url(#silver)'
 if(switches.includes(k)){
 const net=k==='circuit',parallel=net&&z===2,I=!closedLoop?0:net?12/A:k==='watts'?x:A,V=net?12:k==='watts'?x*y:k==='current'?null:x
 const wire='M68 120V58H420M500 58H536V228H68V160',bridge='M420 58L500 '+(closedLoop?58:19)
 s=tube(wire,grey,8)+tube(bridge,gold,6)+dot(420,58,8)+dot(500,58,8)+(x<0?line(51,120,85,120,aqua,6)+line(38,160,98,160,pink,7)+label(25,123,'−',aqua)+label(25,169,'+',pink):line(38,120,98,120,pink,7)+line(51,160,85,160,aqua,6)+label(25,123,'+',pink)+label(25,169,'−',aqua))+label(122,191,V===null?'উৎস':fmt(V)+' V')
 const resistor=(a,b,R)=>rect(a-52,b-18,104,36,k==='watts'?'hsl('+Math.max(1,49-A/18)+' 90% 65%)':aqua,10)+text(a,b+7,R+' Ω',navy,22)
 if(parallel)s+=tube('M140 58V157H400V58',grey,8)+resistor(270,157,y)
 if(net)s+=resistor(parallel?270:262,58,x)+(parallel?'':resistor(270,228,y))
 else if(k==='current')s+=dot(263,58,30,I?gold:grey)+tube('M240 58l12 -12 22 24 12 -12',navy)
 else s+=resistor(270,58,y)
 const flows=(p,q,current,n)=>current?'<g data-current="'+current+'">'+stream(current<0?q:p,blue,n,Math.max(1.8,n/(1+Math.sqrt(Math.abs(current))*2)),7,'−')+stream(current<0?p:q,gold,Math.ceil(n/2),Math.max(1.8,n/(1+Math.sqrt(Math.abs(current))*2)),4)+'</g>':''
 if(I){
 s+=flows('M68 160V228H536V58H400','M400 47H547V240H57V161',I,12)+flows('M140 58H68V120','M57 120V47H140',I,3)
 s+=flows('M400 58H140','M140 34H400',parallel?12/x:I,5)
 if(parallel)s+=flows('M400 58V157H140V58','M129 58V182H411V58',12/y,7)
 }
 s+=label(272,110,parallel?fmt(closedLoop?12/x:0)+' A':fmt(I)+' A',gold)
 if(parallel)s+=label(272,211,fmt(closedLoop?12/y:0)+' A',gold)
 return !I?s+label(300,265,closedLoop?'প্রবাহ নেই':'সুইচ খোলা · 0 A'):s+label(159,265,I<0?'e⁻  →  উপরের তার':'e⁻  ←  উপরের তার',blue)+label(440,265,I<0?'প্রবাহ  ←':'প্রবাহ  →',gold)
 }
 if(k==='half'){
 let count=0
 s=repeat(160,i=>{let a=53+26*(i%20),b=54+23*Math.floor(i/20),live=lifetimes[i]>x
 if(live)count++
 return live?dot(a-4,b,6,gold)+dot(a+4,b,6,pink)+dot(a,b-5,5,gold):ring(a,b,7,grey,2)})
 return label(300,28,'নমুনা · '+count+' অবশিষ্ট · '+(160-count)+' ক্ষয়প্রাপ্ত')+s+label(300,260,'● অক্ষয়িত     ○ ক্ষয়প্রাপ্ত',gold)
 }
 if(k==='scope'){
 const plus=x>0,n=abs(x),q=plus?pink:blue,d=12+n*11
 s=gradient+rect(43,46,168,84,plus?'#c09cc7':'#e9cf99',23)+repeat(9,i=>line(51+18*i,58,68+18*i,117,white,2))
 s+='<g>'+rect(88,113,283,32,plus?metal:'#527391',16)+repeat(n,i=>label(165+34*i,137,sign(x),plus?navy:white))+(n?'<animateTransform attributeName="transform" type="translate" values="-35 0;35 0;-35 0" dur="2s" repeatCount="indefinite"/>':'')+'</g>'
 s+=repeat(n,i=>label(62+i*31,78,sign(-x),navy)+stream(plus?'M'+(137+i*25)+' 118l-30 -46':'M'+(88+i*25)+' 78l41 36',blue,1,1.8,10,'−'))
 return s+label(125,31,plus?'রেশম':'পশম')+label(218,182,x?(plus?'কাচ → রেশম · e⁻':'পশম → এবোনাইট · e⁻'):'ঘর্ষণের আগে')+ring(480,161,94,grey)+dot(480,64,28,metal)+label(480,72,sign(x),navy)+line(480,87,480,142,white,6)+[-1,1].map(j=>line(480,142,480+j*d,216-n*5,q,7)+label(480+j*d,239-n*5,sign(x),q)).join('')+label(470,28,'স্পর্শের পরে')
 }
 if(k==='induce'){
 let a=239-18*x,t=earth===3
 s=gradient+dot(366,125,101,metal)+rect(356,226,20,21,grey)+rect(302,246,128,9,grey)
 if(!t)s+=rect(a-35,45,46,155,'#487db2',17)+repeat(5,i=>label(a-13,72+i*28,'−'))
 s+=repeat(6,i=>{let u=PI*i/3;return label(366+(t?73*cos(u):-88+5*x+7*(i%2)),t?135+73*sin(u):71+24*i,'+','#b31b26')+(!earth?label(450-5*x-7*(i%2),71+24*i,'−','#0b4588'):'')})
 if(earth===1)s+=tube('M467 125H540V211',gold)+repeat(3,i=>line(514+7*i,211+8*i,566-7*i,211+8*i,white,4))+'<g>'+dot(0,0,10,blue)+label(0,7,'−',navy)+'<animateMotion path="M441 125H540V211" dur="2s" fill="freeze"/></g>'
 return s+label(139,28,['আধান পৃথক','e⁻ → মাটি','ভূসংযোগ বিচ্ছিন্ন','দণ্ড সরানো হয়েছে'][earth])
 }
 if(k==='charge'||k==='field'){
 let two=k==='charge',a=two?300-(69+2.5*x):157,b=two?600-a:a+60*x,p=two?y:y,q=two?z:0
 // Trace curves with the local normalized field. Reverse the integration for sinks.
 for(let [start,src] of [[a,p],[b,q]]){
  if(!src||src<0&&p*q<0&&abs(src)<=abs(start===a?q:p))continue
  for(let j=0;j<10;j++){
   let u=start+29*cos(j*PI/5),w=119+29*sin(j*PI/5),d='M'+u+' '+w
   for(let n=0;n<95;n++){
    let r=hypot(u-a,w-119),h=hypot(u-b,w-119)
    if(u<6||u>594||w<5||w>235||r<27||h<27)break
    let ex=p*(u-a)/r**3+q*(u-b)/h**3,ey=(p/r**3+q/h**3)*(w-119)
    let norm=hypot(ex,ey);if(norm<1e-8)break
    u+=Math.sign(src)*4*ex/norm;w+=Math.sign(src)*4*ey/norm;d+='L'+u.toFixed(1)+' '+w.toFixed(1)
   }
   s+=tube(d,'#365e7b',1.6)
  }
 }
 // Vector sum sampled at points in the plane containing both charges.
 for(let i=25;i<=580;i+=43)for(let j=22;j<=236;j+=39){
 const r=hypot(i-a,j-119),h=hypot(i-b,j-119)
 if(r<37||h<36)continue
 let u=p*(i-a)/r**3+q*(i-b)/h**3,vv=p*(j-119)/r**3+q*(j-119)/h**3,M=hypot(u,vv)
 if(M>1e-12)s+='<g transform="translate('+i+' '+j+') rotate('+Math.atan2(vv,u)/rad+') scale('+(.45+Math.min(.55,M*1600))+')">'+arrow(-12,0,12,0,'#74b5d6')+'</g>'
 }
 for(let [h,f] of [[a,p],[b,q]])s+=dot(h,119,27,two||h===a?(f>0?pink:f<0?blue:grey):white)+label(h,127,!two&&h===b?'E':sign(f),navy)
 if(A){let d=Math.sign(A)*(33+Math.min(55,37*sqrt(abs(A))))
 s+=arrow(b,119,b+d,119,gold)
 if(two)s+=arrow(a,119,a-d,119,gold)}
 return s+label(300,265,two?(!A?'বল শূন্য':A>0?'বিকর্ষণ':'আকর্ষণ')+' · '+x+' cm':'পরীক্ষা বিন্দু · '+x+' m',gold)
 }
 if(k==='mag'){
 let a=195,r=28+8*y
 s=gradient+dot(a,132,24,metal)+label(a,139,x>0?'⊙':x<0?'⊗':'০',navy)
 if(x)for(let j=35;j<=122;j+=21)s+=ring(a,132,j,aqua,1+abs(x)*.25)+arrow(a+j,132,a+j,132-18*Math.sign(x))
 return s+dot(a+r,132,20,white)+arrow(a+r,132,a+r,132-16*Math.sign(x),navy)+label(451,84,x>0?'প্রবাহ বাইরে':x<0?'প্রবাহ ভেতরে':'প্রবাহ নেই')+label(451,139,'কম্পাস · '+y+' cm')+label(451,193,'B = '+fmt(abs(A))+' μT',gold)
 }
 if(k==='coil'){
 s=tube('M170 48H430V209H170Z','#667d9a',37)+tube('M170 48H430V209H170Z',grey,25)
 for(let [a,n,b,c] of [[170,10,67,gold],[430,round(x/10),537,aqua]]){
 s+=tube('M'+b+' 130V67H'+a+'M'+b+' 130V191H'+a,c,4)+repeat(n,i=>tube('M'+(a-26)+' '+(67+i*124/n)+'l52 '+(100/n),c,Math.min(7,88/n)))+dot(b,130,27,white)+label(b,137,b===67?'∿':'V',navy)
 s+='<g>'+dot(0,0,6,pink)+'<animateMotion path="M'+b+' 101V67H'+a+'" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" dur="3s" repeatCount="indefinite"/></g>'
 }
 return s+label(300,25,'পরিবর্তনশীল ফ্লাক্স')+'<g>'+tube('M170 48H430V209H170Z',gold,5).replace('stroke-linecap','stroke-dasharray="16 18" stroke-linecap').replace('/>','><animate attributeName="stroke-dashoffset" values="0;-102;0" dur="3s" repeatCount="indefinite"/></path>')+'</g>'+label(300,132,'লোহার কোর')+label(139,254,'12 V ∿ 100 পাক',gold)+label(452,254,fmt(A)+' V ∿ '+x+' পাক',aqua)
 }
 return apparatus(k,x,y,z,A)
}
function apparatus(k,x,y,z,A){
 const blue='#65bbfd',pink='#ff8780',grey='#abc2d3',L=(a,b,t,c=white)=>text(a,b,t,c,22)
 let s=''
 const jar=(a,b,h,w,col)=>rect(a,b-h,w,h,col,5)+tube('M'+a+' 46V'+b+'h'+w+'V46',white,4)+repeat(5,i=>line(a,62+i*33,a+16,62+i*33))
 const atom=(a,b,t,col=grey,r=19)=>dot(a,b,r,col)+dot(a-r*.37,b-r*.45,r*.25,'#ffffff66')+text(a,b+7,t,navy,20)
 const wheel=a=>dot(a,0,13,grey)+dot(a,0,6,navy)
 const cart=(u,mass)=>rect(-41,-26,82,22,aqua)+wheel(-26)+wheel(26)+rect(-24,-38-mass*4,48,14+mass*4,gold)+(!u?'':arrow(0,-89,Math.sign(u)*14+u*3,-89,gold))
 if(['motion','velocity','ke','momentum','acc'].includes(k)){
 const track=k==='motion'||k==='velocity',change=k==='acc',d=track?x*y+.5*z*x*x:0,u=track?y+z*x:x,mass=track||change?1:y
 let scale=Math.max(20,Math.ceil(abs(d)/20)*20),a=300+196*d/scale
 s=line(35,191,565,191,grey,4)+repeat(11,i=>line(50+50*i,192,50+50*i,206,white))
 if(track)return s+'<g transform="translate('+a+' 176)">'+cart(Math.max(-14,Math.min(14,u)),mass)+'</g>'+L(300,38,'v = '+fmt(u)+' m/s')+L(300,246,'s = '+fmt(d)+' m',gold)+line(300,216,a,216,gold,5)
 if(change)return s+[[y,139],[x,449]].map(([v,a])=>'<g transform="translate('+a+' 176)">'+cart(v,1)+'</g>'+L(a,41,fmt(v)+' m/s')+L(a,246,a===139?'শুরু':z+' s পরে')).join('')
 return s+'<g>'+cart(u,mass)+(u?'<animateMotion path="'+(u>0?'M77 176H523':'M523 176H77')+'" dur="'+10/abs(u)+'s" repeatCount="indefinite"/>':'<animateMotion path="M300 176L300 176" dur="1s" repeatCount="indefinite"/>')+'</g>'+L(300,40,mass+' kg · '+u+' m/s')+L(300,245,k==='ke'?'দ্রুতি দ্বিগুণ ⇒ শক্তি চার গুণ':'বেগের দিকেই ভরবেগ')
 }
 if(k==='gravity'){let a=244-17*x;return dot(a,126,41,blue)+dot(600-a,126,28,gold)+arrow(a,126,a+55*A,126,white)+arrow(600-a,126,600-a-55*A,126,white)+line(a,202,600-a,202)+L(300,242,x+' × r₀')+L(300,32,'পারস্পরিক আকর্ষণ')}
 if(k==='potential'||k==='powerW'){
 let h=k==='potential'?8*x:160*y*z/100000,w=k==='potential'?y:6
 return line(50,232,550,232,grey,7)+rect(163,29,18,203,grey)+rect(164,23,222,13,grey)+dot(351,35,18,gold)+line(351,36,351,202-h,white,4)+rect(309,202-h,84,30,gold)+L(351,225-h,k==='potential'?w+' kg':'ভার',navy)+(h?arrow(428,230,428,230-h):'')+L(506,131,k==='potential'?x+' m':fmt(y*z/100)+' J')+(k==='powerW'?L(300,262,x+' s · দক্ষতা '+z+'%'):'')
 }
 if(k==='normalPressure'){
 let a=20+32*sqrt(x)
 return rect(28,176,544,60,'#b49263')+rect(300-a/2,111,a,65,grey)+arrow(300,99-y*.79,300,110,gold)+repeat(9,i=>line(300-a/2+i*a/8,177,300-a/2+i*a/8,177+Math.min(54,6*sqrt(A)),pink,4))+L(300,151,x+' cm²',navy)+L(421,72,y+' N')
 }
 if(k==='pressure')return jar(98,238,200,400,'#277bb4')+dot(300,38+19*x,14,gold)+repeat(4,i=>'<g transform="translate(300 '+(38+19*x)+') rotate('+i*90+')">'+(x?arrow(19+1.7*x,0,14,0):'')+'</g>')+L(300,26,x+' m')+L(409,143,fmt(A)+' kPa')
 if(k==='air')return rect(120,195,360,45,grey)+tube('M120 167V241H480V167',white)+rect(252,19,58,194,'#13263a')+rect(257,195-.2*x,48,.2*x+19,grey)+tube('M252 211V19H310V211',white)+arrow(171,99,171,194,gold)+arrow(416,99,416,194,gold)+L(419,61,'বায়ুচাপ')+L(183,62,x+' mm')+L(300,263,'পারদ')
 if(k==='temp')return [x,A].map((u,i)=>{let a=144+284*i;return rect(a,26,27,189,white,14)+rect(a+6,192-(x+40),15,28+x+40,pink)+dot(a+13,216,24,pink)+repeat(8,j=>line(a+27,192-j*20,a+40,192-j*20))+L(a+12,264,fmt(u)+(i?' °F':' °C'))}).join('')
 if(k==='expand')return rect(81,55,31*y,28,grey)+rect(81,158,31*y,28,pink)+rect(81+31*y,158,A*68,28,gold)+line(81+31*y,32,81+31*y,201)+L(300,126,'ΔT = '+x+' K')+L(300,242,'বাড়তি দৈর্ঘ্য বড় করে দেখানো',gold)
 if(k==='calor')return jar(29,216,y*.8,137,pink)+jar(435,216,z*.8,137,blue)+jar(233,216,(y+z)*.4,134,'hsl('+(208-2.7*(A-20))+' 61% 49%)')+arrow(171,123,227,123,gold)+arrow(429,123,374,123,gold)+L(96,31,x+' °C')+L(505,31,'20 °C')+L(300,31,fmt(A)+' °C',gold)+L(300,254,'তাপের আদান-প্রদান শেষে')
 if(k==='specific')return jar(139,205,30+y*23,237,[pink,grey,blue][z-1])+tube('M166 180l22 -20 22 20 22 -20 22 20 22 -20 22 20 22 -20 22 20','hsl('+(65-x*1.5)+' 99% 56%)',9)+L(261,32,['তামা','অ্যালুমিনিয়াম','পানি'][z-1])+rect(427,41,23,160,grey)+rect(430,194-x*3.6,17,x*3.6,pink)+L(467,239,'ΔT = '+x+' K')
 if(k==='boil'||k==='heatwax'){
 const heat=k==='heatwax',h=heat?Math.min(1,Math.max(0,(9-x)/3)):1,ice=heat?Math.min(1,Math.max(0,(3-x)/2)):0
 return jar(121,225,145*h,246,'#2d75ac')+rect(144,214-120*ice,204,120*ice,'#cdefff')+((heat?x>=6:true)?repeat(8,i=>stream('M'+(152+i*26)+' '+(heat?80:204)+'q-12 -36 0 -65',white,2,1+i*.21,4)):'')+L(472,124,fmt(A)+' °C',gold)+L(470,173,heat?x<1?'বরফ':x<3?'গলন':x<6?'পানি':x<9?'স্ফুটন':'বাষ্প':x+' mmHg')+rect(122,235,244,10,pink)
 }
 if(k==='echo'||k==='ultrasound'){
 let a=158+360*A/(k==='echo'?350:154)
 return rect(51,82,64,106,grey)+rect(a,26,26,212,pink)+tube('M115 94H'+a+'V164H115',blue,2)+stream('M115 94H'+a+'V164H115',gold,1,.6+2*A/160,9)+arrow(120,94,155,94)+arrow(155,164,120,164)+L(300,250,k==='echo'?'শব্দ → বাধা → প্রতিধ্বনি':'প্রোব → টিস্যুর সীমানা → প্রতিফলন')+L(300,28,fmt(A)+(k==='echo'?' m':' mm'))
 }
 if(k==='cap')return rect(198,42,19,182,pink)+rect(383,42,19,182,blue)+repeat(Math.ceil(A/15),i=>L(185+i%2*-28,58+Math.floor(i/2)*21,'+',pink)+L(417+i%2*28,58+Math.floor(i/2)*21,'−',blue))+repeat(Math.ceil(x/2),i=>arrow(225,65+i*26,375,65+i*26,gold))+L(300,256,'বিপরীত আধান · '+fmt(A)+' μC')
 if(k==='motor'||k==='generator'){
 let a=sin(x*rad)*105
 return rect(36,53,92,141,pink)+rect(472,53,92,141,blue)+L(82,131,'N',navy)+L(518,131,'S',navy)+repeat(4,i=>arrow(144,64+i*39,454,64+i*39,'#5a88ad'))+tube('M'+(300-a)+' 40h'+(2*a)+'v161h'+(-2*a)+'Z',gold,8)+line(300,14,300,219,grey,4)+arrow(300,119,300+118*cos(x*rad),119-88*sin(x*rad),aqua)+L(300,252,k==='motor'?'টর্ক · '+fmt(A)+' N·m':'আবিষ্ট বিভব · '+fmt(A)+' V',gold)
 }
 if(k==='diode'||k==='transistor'){
 let tr=k==='transistor'
 s=tube('M63 121V50H532V210H63V154',grey)+line(36,121,90,121,gold,7)+line(46,154,80,154,white,5)
 if(tr)return tube('M330 38V95L279 124V153L330 182V237M62 139H279',grey)+line(279,96,279,176,aqua,8)+arrow(286,157,321,177,gold)+L(401,49,'C')+L(400,238,'E')+L(100,107,'B · '+x+' μA')+L(462,128,fmt(A)+' mA',gold)+(x?stream('M62 139H279L330 182V237',blue,3,3)+stream('M330 38V95L279 124V153L330 182V237',gold,5,4/(1+A),6):'')
 return s+rect(218,22,82,58,pink)+rect(300,22,82,58,blue)+L(255,58,'P',navy)+L(341,58,'N',navy)+rect(249,191,102,38,gold)+L(300,218,'1 kΩ',navy)+L(300,146,A?'সম্মুখ প্রবাহ':'প্রবাহ নেই')+L(127,143,x+' V')+(A?stream('M63 121V50H532V210H63V154',aqua,12,8/(1+A)):'' )
 }
 if(k==='lever')return tube('M89 37L111 189H'+(111+12*x*0+12*y),grey,19)+dot(111,189,18,gold)+tube('M89 37L'+(111+12*z)+' 186',pink,15)+arrow(111+12*z,181,111+12*z,181-Math.min(123,12*sqrt(A)))+arrow(111+12*y,194,111+12*y,194+2*x,gold)+L(376,64,'পেশি · '+fmt(A)+' N')+L(389,149,'ভার · '+x+' N')
 if(k==='xray')return rect(32,92,53,88,grey)+rect(242,25,90,220,'#8c7185')+rect(260,47,49,172,white,22)+rect(514,38,39,191,'hsl(202 60% '+(15+A*.7)+'%)')+repeat(10,i=>stream('M86 '+(97+i*8)+'L'+(i<A/10?515:254)+' '+(52+i*18),gold,4,2,3))+L(300,264,'উৎস → টিস্যু → ডিটেক্টর')
 return matter(k,x,y,z,A,jar,atom,L)
}
function matter(k,x,y,z,A,jar,atom,L){
 let s='',red='#ff867e',blue='#71bdff',grey='#bbccdb'
 const H=(a,b)=>atom(a,b,'H',white,14),O=(a,b)=>atom(a,b,'O',red),C=(a,b)=>atom(a,b,'C'),water=(a,b)=>O(a,b)+H(a-21,b+18)+H(a+21,b+18)
 if(k==='conserve')return line(37,242,555,242,grey,7)+dot(141,222-18*x,15,gold)+dashed(141,42,141,222)+L(67,136,x+' m')+rect(256,77,306,31,navy)+rect(256,77,3*A,31,gold)+rect(256,173,306,31,navy)+rect(256,173,3*(98-A),31,aqua)+L(399,63,'বিভব শক্তি')+L(399,159,'গতিশক্তি')
 if(k==='melt')return jar(135,226,163*A,334,blue)+rect(162,50,277,160*(1-A),white,9)+L(300,32,'বরফ · '+fmt(1-A)+' kg')+L(300,259,'পানি · '+fmt(A)+' kg · 0 °C')
 if(k==='work')return rect(211,145,77,53,grey)+line(52,201,548,201)+arrow(250,145,250+6*y*cos(x*rad),145-6*y*sin(x*rad),gold)+arrow(250,223,250+26*z,223)+L(113,81,y+' N · '+x+'°',gold)+L(388,254,z+' m',aqua)
 if(k==='soundIO')return rect(61,65,62,119,grey,31)+repeat(5,j=>line(65,96+12*j,119,96+12*j,navy))+line(92,183,92,212)+line(59,212,122,212)+path(101,j=>[137+j*3,133-16*y*sin(j*PI/50)],aqua,4)+dot(137+3*x,133-16*A,9)+rect(454,95,38,78,grey)+tube('M491 95L'+(541+4*A)+' 54V215L491 173',gold,8)+L(105,253,'মাইক্রোফোন')+L(500,253,'স্পিকার')
 if(k==='angles'||k==='trig'||k==='complement'){
 let a=190+195*cos(x*rad),b=235-195*sin(x*rad)
 s=line(190,235,a,235,blue,5)+line(a,235,a,b,aqua,5)+line(190,235,a,b,gold,5)+dot(a,b,7)
 if(a>221&&b<208)s+=tube('M'+(a-16)+' 235v-16h16',grey,2)
 return s+L(115,236,x+'°',gold)+L(477,52,fmt(90-x)+'°',aqua)+L(480,137,k==='angles'?'α + β = 90°':k==='trig'?'sin θ = '+fmt(A):'cos '+fmt(90-x)+'°')+L(485,183,k==='angles'?'সমকোণ':k==='trig'?'cos θ = '+fmt(cos(rad*x)):'= sin '+x+'°',aqua)
 }
 if(k==='height'||k==='elevation'){
 let h=k==='height'?A:x,u=180/Math.max(h,y*.75),a=190+y*u,b=235-h*u
 return line(36,235,558,235,grey,4)+rect(a-9,b,18,235-b,aqua)+tube('M'+a+' '+b+'h45l-12 9 12 9h-45',red)+dashed(190,235,a,b,gold)+dot(190,235,8)+L(102,215,fmt(k==='height'?x:A)+'°',gold)+L(495,140,fmt(h)+' m')+L(300,263,y+' m')
 }
 if(k==='partition')return line(60,135,540,135,gold,8)+line(60,135,60+A*40,135,aqua,8)+dot(60+A*40,135,10)+repeat(13,i=>line(60+i*40,149,60+i*40,158,grey))+L(160,86,fmt(A),aqua)+L(441,86,fmt(12-A),gold)+L(300,224,x+' : '+y)
 if(k==='realroot')return rect(62,95-13*A,13*A,13*A,aqua)+L(231,69,'ক্ষেত্রফল = '+x)+line(50,152,550,152)+repeat(6,i=>text(50+100*i,194,i)+line(50+100*i,139,50+100*i,164))+dot(50+100*A,152,10)+L(300,242,'√'+x+' = '+fmt(A),gold)
 if(k==='quadrilateral')return '<polygon points="100,224 '+(100+23*x)+',224 '+(145+23*y)+','+(224-23*z)+' 145,'+(224-23*z)+'" fill="#25786e" stroke="'+aqua+'" stroke-width="4"/>'+dashed(145,224,145,224-23*z,gold)+L(100+11.5*x,254,x)+L(145+11.5*y,209-23*z,y)+L(525,133,'h = '+z,gold)
 if(k==='rearrange')return rect(60,228-16*y,16*x,16*y,aqua)+line(60,228-16*y,60+16*x,228,navy,3)+tube('M310 228h'+(16*x)+'l'+(-8*x)+' '+(-32*y)+'Z',gold,4)+dashed(310+8*x,228-32*y,310+8*x,228)+L(132,49,'b × h')+L(505,119,'½b × 2h')
 if(k==='average')return [x,y,z].map((t,i)=>{let a=109+i*190;return ring(a,109,70,white,4)+rect(a-10,23,20,13,grey)+repeat(12,j=>dot(a+59*sin(j*PI/6),109-59*cos(j*PI/6),3,aqua))+arrow(a,109,a+49*sin(t*PI/30),109-49*cos(t*PI/30),gold)+L(a,208,t+' s')}).join('')+L(300,251,'গড় · '+fmt(A)+' s',gold)
 if(k==='distill')return jar(34,222,1.42*A,173,blue)+jar(425,222,1.42*x,144,'#4ca6d1')+tube('M34 46H207M121 46V23L487 91',white,9)+tube('M240 45L389 73',blue,25)+stream('M121 74V23L487 91V'+(219-1.42*x),aqua,6,5)+L(123,258,'দ্রবণ')+L(316,121,'ঘনীভবন')+L(492,258,'পাতিত পানি')
 if(k==='isotope')return repeat(100,i=>dot(86+22*(i%20),69+32*Math.floor(i/20),9,i<x?gold:blue))+L(155,32,'³⁵Cl · '+x+'%',gold)+L(450,32,'³⁷Cl · '+(100-x)+'%',blue)+L(300,251,'গড় ভর · '+fmt(A)+' u')
 if(k==='valence'||k==='percent'){
 let mg=k==='valence',two=mg?x===1:x===2,b=two?300:226,e=mg?two?'Cl⁻':'O²⁻':'O'
 return (mg?'':repeat(two?2:3,j=>line(two?159:226,114+j*10,441,114+j*10,white,4)))+atom(b,126,mg?'Mg²⁺':'C',gold,44)+atom(441,126,e,blue,41)+(two?atom(159,126,e,blue,41):'')+L(300,235,mg?(two?'MgCl₂':'MgO'):(two?'CO₂':'CO'))
 }
 if(k==='ion'||k==='acid'){
 let ca=k==='ion',n=ca?x:y,b=ca?'Cl⁻':x===1?'Cl⁻':'OH⁻',a=ca?'Ca²⁺':x===1?'H⁺':'Na⁺'
 return repeat(n,i=>atom(65+61*(i%4),66+62*Math.floor(i/4),a,gold,27))+repeat(y,i=>atom(340+63*(i%4),45+56*Math.floor(i/4),b,blue,24))+L(300,260,ca?'নিট আধান · '+A+' e':(x===1?'HCl':'NaOH')+' → '+a+' + '+b)
 }
 if(k==='mole'||k==='salt'||k==='molar'){
 let salt=k==='salt',mol=k==='mole',h=salt?(x+y)*.8:mol?x:x*.18,n=salt?x:mol?0:y*30
 s=jar(54,237,h,280,'hsl(207 60% '+(66-Math.min(34,A*2))+'%)')
 if(mol)s+=water(459,99)+L(466,189,fmt(A)+' mol')+L(462,228,'18 g/mol',aqua)
 else s+=repeat(Math.round(n),i=>dot(89+(i*71)%212,233-((i*23)%101)*h*.0094,5,gold)+(salt?dot(95+(i*53)%214,231-((i*19)%98)*h*.0094,5,white):''))+L(462,114,salt?'Na⁺ ও Cl⁻':fmt(y)+' mol')+L(462,162,salt?y+' g পানি':x+' mL')
 return s
 }
 if(k==='enthalpy')return atom(71,122,'A')+line(90,122,140,122,white,6)+atom(156,122,'B',red)+arrow(183,141,243,86,gold)+atom(265,73,'A')+atom(346,73,'B',red)+arrow(371,90,427,141,aqua)+atom(451,151,'A')+line(470,151,516,151,white,6)+atom(533,151,'C',blue)+atom(355,189,'B',red)+atom(114,188,'C',blue)+L(148,39,'শোষণ '+x+' kJ',gold)+L(465,39,'নির্গমন '+y+' kJ',aqua)+L(300,229,A<0?'তাপ উৎপাদী':A>0?'তাপহারী':'নিট তাপ শূন্য')
 if(k==='ore'||k==='brass'){
 const alloy=k==='brass',w=alloy?y/500:x/100
 if(alloy)return repeat(60,i=>dot(76+i%12*40+(Math.floor(i/12)%2)*15,56+35*Math.floor(i/12),9+9*w,i*37%60<.6*x?'#f7a869':grey))+L(151,243,'Cu · '+fmt(A)+' g',gold)+L(438,243,'Zn · '+fmt(y-A)+' g')
 return repeat(36,i=>dot(53+i%6*32,63+30*Math.floor(i/6),6+11*w,i*17%36<.36*y?'#d38255':grey))+arrow(251,140,340,140,gold)+rect(376,215-2.4*A,145,2.4*A,grey)+L(141,28,'Fe₂O₃ · '+y+'%')+L(453,248,'Fe · '+fmt(A)+' kg')
 }
 if(k==='oil'){
 let a=214-1.8*A
 return rect(188,20,185,213,'#3f6b80',25)+repeat(7,i=>line(195,39+i*30,360,39+i*30,'hsl('+(190-31*i)+' 72% 62%)',6))+L(96,42,'40 °C',blue)+L(96,231,'340 °C',red)+tube('M280 233V'+a+'H519',grey,9)+stream('M280 233V'+a+'H519',gold,6,4)+L(461,a+32,x+' °C',gold)
 }
 if(k==='hydro'){
 let a=300-(x-1)*44
 for(let i=0;i<x;i++){
 let u=a+i*88,n=4-(i?(i===1?y:1):0)-(i===x-1?0:i?1:y)
 if(i<x-1)s+=repeat(i?1:y,j=>line(u,126+(j-(i?0:(y-1)/2))*9,u+88,126+(j-(i?0:(y-1)/2))*9,white,4))
 for(let j=0;j<n;j++){let b=j<2?u:u+(i?49:-49),h=[65,187,126][j];s+=line(u,126,b,h)+H(b,h)}
 s+=C(u,126)
 }
 return s+L(300,245,'C'+x+'H'+A,gold)
 }
 if(k==='functional')return atom(142,131,'CH₃',grey,35)+line(177,131,282,131,white,4)+atom(300,131,x===1?'CH₂':x===2?'CH':'C',grey,33)+(x>1?line(293,100,293,53)+line(307,100,307,53)+O(300,35):'')+(x!==2?line(332,131,420,131)+atom(448,131,'OH',red,30):'')+L(300,233,['CH₃CH₂OH','CH₃CHO','CH₃COOH'][x-1],gold)
 if(k==='hard')return jar(73,231,175,454,'#366686')+repeat(Math.floor(Math.min(x,y/2)),i=>atom(108+i*41,208,'Ca',gold,16)+line(106+i*41,193,94+i*41,170)+line(110+i*41,193,119+i*41,170))+repeat(A,i=>ring(98+i*21,79+28*(i%3),11,white))+L(300,30,'অদ্রবণীয় ক্যালসিয়াম লবণ ও ফেনা')
 if(k==='ratio'){
 let r=416/Math.max(x+y,z+A)
 return [[x,y],[z,A]].map(([a,b],i)=>rect(79,44+i*107,a*r,43,aqua)+rect(79+a*r,44+i*107,b*r,43,gold)+L(300,118+i*107,fmt(a)+' : '+fmt(b))).join('')
 }
 if(k==='rootEq')return rect(194,28,21*x,21*x,aqua)+L(105,139,'a = '+x)+L(487,139,'x = '+fmt(A),gold)
 if(k==='cyclic'||k==='symmetric'){
 let nums=k==='cyclic'?[x*x*y,y*y*z,z*z*x]:[x*x,x*y,y*y],labels=k==='cyclic'?['x²y','y²z','z²x']:['x²','xy','y²']
 return nums.map((n,i)=>{let h=n*(k==='cyclic'?.99:4.4),a=117+i*181;return rect(a-49,145-Math.max(0,h),98,abs(h),[gold,aqua,blue][i])+L(a,145-h+(h>=0?-9:24),n)+L(a,248,labels[i])}).join('')+line(30,145,570,145)
 }
 if(k==='cubic'){
 let u=162*x/(x+y),b=173+u
 return rect(173,68,162,162,blue)+rect(173,68,u,u,aqua)+rect(b,68,162-u,u,gold)+rect(b,68+u,162-u,162-u,red)+tube('M173 68l56 -46h162l-56 46M391 22V184L335 230M'+b+' 68l56 -46M335 '+(68+u)+'l56 -46',white,3)+L(477,98,'a = '+x)+L(477,147,'b = '+y)+L(477,195,'V = '+A,gold)
 }
 return ''
}
