const ring=(a,b,r,c=white,w=2)=>'<circle cx="'+a+'" cy="'+b+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const path=(n,fn,c=aqua,w=3)=>'<polyline fill="none" stroke="'+c+'" stroke-width="'+w+'" points="'+Array.from({length:n},(_,i)=>fn(i).join(',')).join(' ')+'"/>'
const arrow=(x,y,X,Y,c=aqua)=>{let a=Math.atan2(Y-y,X-x);return line(x,y,X,Y,c,4)+[.5,-.5].map(b=>line(X,Y,X-11*cos(a+b),Y-11*sin(a+b),c,4)).join('')}
const points=(n,x,y,d,c=gold,cols=10)=>repeat(n,i=>dot(x+(i%cols)*d,y+Math.floor(i/cols)*d,d*.34,c))
function special(view,vals,A){
 let [x,y,z,w]=vals,a=x*rad,t=300,h=135,r=100,S=sin(a),C=cos(a)
 const board=line(45,135,555,135)+line(300,15,300,255)
 const car=(x,y,c)=>rect(x-30,y-22,60,21,c)+dot(x-18,y,7)+dot(x+18,y,7)
 if(id==='cycle')return line(55,54,545,54,white)+dot(55+490*(x%120)/120,54,10)+ring(170,167,68)+dot(170+68*sin(PI*x/30),167-68*cos(PI*x/30),10)+line(310,167,555,167)+dot(432+118*sin(PI*x/30),167,10)+text(300,30,'সরলরৈখিক গতি')+text(170,257,'ঘূর্ণন')+text(432,257,'স্পন্দন')
 if(view==='cart')return line(50,176,550,176)+car(82+4.3*(A%100),168,aqua)+text(300,54,'F = 0 · v = '+y+' m/s')+text(300,225,(100*Math.floor(A/100))+' m   ⟶   '+(100+100*Math.floor(A/100))+' m')
 if(id==='collision'&&typeof location!=='undefined'){
  const step=x?(+root.dataset.impact||0):0,left=step<50?90+step*3:240+(step-50)*3*y/(y+z),right=step<50?300:left+60
  return line(22,172,576,172)+car(left,164,aqua)+car(right,164,gold)+text(300,39,step<50?'সংঘর্ষের আগে':'একসঙ্গে চলছে',white,24)+text(left,118,y+' kg',aqua,19)+text(right,118,z+' kg',gold,19)+text(300,231,(step<50?x+' m/s   →    0 m/s':'v = '+fmt(A)+' m/s'),white,23)
 }
 if(id==='collision')return text(300,33,'সংঘর্ষের আগে')+car(110,102,aqua)+arrow(145,87,148+x*20,87)+car(409,102,white)+text(300,157,'সংঘর্ষের পরে')+car(225,225,aqua)+car(285,225,white)+arrow(321,213,324+A*20,213,gold)
 if(id==='reaction')return dot(251,h,49,aqua)+dot(349,h,49,gold)+(x?arrow(251,113,251+9*x,113,white)+arrow(349,157,349-9*x,157,white):'')+text(200,45,x+' N')+text(400,45,-x+' N')
 if(view==='work')return arrow(150,150,150+38*z,150)+arrow(150,150,150+6*y*C,150-6*y*S,gold)+text(300,230,'সরণ  →   ·   সোনালি তির বল')
 if(view==='energy')return rect(100,40,400,55,navy)+rect(100,40,4*A,55,gold)+rect(100,152,4*(98-A),55,aqua)+text(300,123,'বিভব শক্তি')+text(300,237,'গতিশক্তি')
 if(view==='hydraulic')return rect(70,85,70,135,'#488be0')+rect(105,198,350,22,'#488be0')+rect(420-35*sqrt(y),85,70*sqrt(y),135,'#488be0')+rect(70,78,70,12,white)+rect(420-35*sqrt(y),78,70*sqrt(y),12,white)+arrow(105,24,105,72,gold)+arrow(420,72,420,24)+text(205,50,x+' N')+text(520,50,A+' N')
 if(view==='spring')return line(180,19,420,19)+path(160,i=>[300+24*sin(i*PI/8),20+i*(80+110*A)/159])+rect(265,100+110*A,70,38,gold)
 if(view==='melt')return rect(150,50,300,170,'#4797c5')+rect(150,50,300*(1-A),170,white)+text(300,253,'0 °C')
 if(view==='osc')return line(50,h,550,h)+line(t,40,t,230)+dot(t+23*A,h,17)+text(t,40,'সাম্যাবস্থা')
 if(view==='wave')return line(40,76,560,76)+path(301,i=>[40+520*i/300,76-44*sin(2*PI*(i/30/y-x*z))])+repeat(4,j=>repeat(72,i=>dot(45+7.08*i+6*sin(2*PI*(i/7.2/y-x*z)),171+j*10,2.5,gold)))+text(300,145,'অনুপ্রস্থ তরঙ্গ · '+x+' Hz')+text(300,243,'অনুদৈর্ঘ্য তরঙ্গ')
 if(view==='ray'||view==='critical'){
 let mir=id==='mirror'||view==='critical'&&x>A,b=(view==='critical'&&!mir?asin(Math.min(1,y*S)):mir?a:A*rad)
 return rect(0,135,600,135,'#17658c')+board+arrow(300-129*S,135-129*C,300,135,gold)+arrow(300,135,300+129*sin(b),135+(mir?-1:1)*129*cos(b))+text(80,38,'i = '+x+'°')+text(510,228,'r = '+fmt(b/rad)+'°')
 }
 if(view==='plane')return line(t,20,t,250)+line(60,195,540,195)+arrow(t-11*x,195,t-11*x,80)+arrow(t+11*x,195,t+11*x,80,gold)
 if(view==='eye')return ring(295,h,118)+line(388,71,388,199,gold,5)+[85,185].map(i=>line(50,i,188,i)+line(188,i,188+10*x,h,aqua,3)).join('')+dot(188+10*x,h,6)
 if(view==='color')return repeat(301,i=>rect(70+1.5*i,90,2,80,'hsl('+(270-.9*i)+' 90% 56%)',0))+arrow(70+1.5*(x-400),35,70+1.5*(x-400),86)+text(300,225,x+' nm')
 if(view==='scope')return dot(300,45,24)+text(300,51,x>0?'+':x<0?'−':'0',navy)+line(300,50,300,130,gold,6)+[-1,1].map(i=>line(300,130,300+i*95*sin(x*.23),130+95*cos(x*.23),gold,8)).join('')+ring(300,145,120)
 if(view==='mag')return dot(300,135,23,white)+text(300,144,x>0?'⊙':x<0?'⊗':'0',navy,31)+(x?repeat(4,i=>ring(300,135,40+i*25,aqua)+arrow(304,95-i*25,300-18*Math.sign(x),95-i*25,gold)):'')+dot(300+12*y,135,6)
 if(view==='digital')return path(300,i=>[50+i*1.67,135-90*sin(i*PI/150)])+repeat(x,i=>{let p=50+i*500/x,q=225-180*round((sin(2*PI*i/x)+1)*(A-1)/2)/(A-1);return dot(p,q,5)+line(p,q,p+500/x,q,gold,3)})
 if(view==='fiber')return rect(30,85,540,100,'#22718c')+path(541,i=>[30+i,85+abs((50+i/tan(a))%200-100)],gold)
 return science(view,vals,A)
}
function heating(x){return x<1?20*x-20:x<3?0:x<6?(x-3)*100/3:x<9?100:100+20*(x-9)}
function science(v,[x,y,z,w],A){
 const red='#ff8677',blue='#72caff',beaker=(a,b,c,d)=>rect(a,b,150,150,white)+rect(a+5,b+5,140,140,navy)+rect(a+5,b+145-1.4*c,140,1.4*c,d)
 if(v==='vessel')return beaker(70,50,y,blue)+beaker(380,50,x,blue)+rect(410,195-1.4*A,90,1.4*A,gold)+text(300,113,z+' g',gold,21)+text(300,145,fmt(z/A),aqua,19)+text(300,172,'g/cm³',white,18)+text(145,234,y+' mL')+text(455,234,x+' mL')
 if(v==='diffuse')return [x,y].map((p,k)=>rect(40+280*k,30,200,182,'#205071')+repeat(20,i=>{let a=60+280*k+i%4*45,b=49+34*Math.floor(i/4);return dot(a,b,4+k*2,k?gold:aqua)+line(a,b,a+28/sqrt(p),b-9/sqrt(p))})+text(140+k*280,247,p+' g/mol')).join('')
 if(v==='phase')return rect(145,20,310,230,'#225371')+repeat(48,i=>{let g=x>100||x===100&&i<24,d=x<0||x===0&&i<24;return dot(g?170+(i*79)%259:170+i%8*36+(d?0:10*sin(i)),g?36+(i*47)%192:224-Math.floor(i/8)*25+(d?0:7*cos(i)),8,g?gold:d?white:aqua)})
 if(v==='heat')return path(201,i=>[50+i*2.5,210-heating(i/20)*1.5])+dot(50+x*50,210-A*1.5,9)+text(118,184,'0 °C')+text(415,40,'100 °C')
 if(v==='distill')return beaker(75,90,100-x,blue)+beaker(375,90,x,aqua)+arrow(150,52,445,52,gold)+text(150,254,'দ্রবণ')+text(450,254,'পাতিত পানি')
 if(v==='molecule')return repeat(x,i=>{let a=90+i%4*140,b=i<4?68:190;return dot(a,b,27,red)+dot(a-25,b+24,16,white)+dot(a+25,b+24,16,white)})
 if(v==='atom')return dot(300,135,26,gold)+text(300,142,elements[x-1],navy)+[Math.min(2,x),Math.min(8,x-2),x-10].map((n,k)=>{let r=46+34*k;return n>0?ring(300,135,r,blue)+repeat(n,i=>dot(300+r*cos(i*2*PI/n),135+r*sin(i*2*PI/n),7,aqua)):''}).join('')
 if(v==='trend')return repeat(7,i=>dot(62+79*i,130,37-3*i,x===11+i?gold:blue)+text(62+79*i,213,elements[10+i]))
 if(v==='ion'||v==='acid'||v==='neutral')return points(v==='acid'?y:x,80,59,40,aqua,5)+points(y,350,59,40,gold,5)+text(160,243,v==='ion'?'Ca²⁺':v==='acid'&&x===2?'Na⁺':'H₃O⁺')+text(430,243,v==='ion'||v==='acid'&&x===1?'Cl⁻':'OH⁻')
 if(v==='valence'||v==='bond'||v==='oxide'||v==='functional'){
 let label=v==='valence'?(x===1?'Cl⁻    Mg²⁺    Cl⁻':'Mg²⁺    O²⁻'):v==='oxide'?(x===1?'C≡O':'O=C=O'):v==='functional'?['CH₃–CH₂–OH','CH₃–CHO','CH₃–COOH'][x-1]:['H','O','N'][x-1]
 return v!=='bond'?text(300,147,label,aqua,38):ring(240,135,92,aqua)+ring(360,135,92,gold)+text(210,145,label)+text(390,145,label)+repeat(x,i=>dot(291,135+28*(i-(x-1)/2),6)+dot(309,135+28*(i-(x-1)/2),6,aqua))
 }
 if(v==='metal')return repeat(24,i=>dot(70+i%8*65,60+75*Math.floor(i/8),18,blue)+text(70+i%8*65,67+75*Math.floor(i/8),'+',navy)+dot(102+i%8*65-4*x,94+75*Math.floor(i/8),6))+text(300,26,x<0?'e⁻ →':x>0?'← e⁻':'E = 0')
 if(v==='physical'){
 const water=(a,b)=>dot(a,b,29,red)+dot(a-27,b+22,17,white)+dot(a+27,b+22,17,white)
 return (x===3?dot(130,125,18,white)+dot(165,125,18,white)+dot(435,125,18,white)+dot(470,125,18,white)+dot(275,125,29,red)+dot(325,125,29,red):water(191,x===1?115:155)+water(409,x===1?115:93))+text(300,234,['বরফ · 2H₂O','তরল · 2H₂O','বিশ্লেষণ · 2H₂ + O₂'][x-1])
 }
 if(v==='balancechem'){
 let l=x,b=y,r=z
 return text(134,45,'H × '+2*l+'  ·  O × '+2*b)+text(458,45,'H × '+2*r+'  ·  O × '+r)+points(l*2,57,87,29,white,6)+points(2*b,57,177,29,red,6)+points(2*r,380,87,29,white,6)+points(r,380,177,29,red,6)+arrow(251,134,344,134)+text(300,245,x+' H₂ + '+y+' O₂   →   '+z+' H₂O')
 }
 if(v==='ph')return repeat(13,i=>rect(40+i*40,75,40,95,'hsl('+i*22+' 77% 52%)',0)+text(60+i*40,202,i+1))+arrow(60+(x-1)*40,24,60+(x-1)*40,71)+text(300,242,'pH')
 if(v==='oil')return repeat(100,i=>rect(217,30+i*2,166,2.1,'hsl('+(210-2*i)+' 70% 54%)',0))+arrow(380,230-2*A,501,230-2*A)+text(138,40,'40 °C')+text(138,232,'340 °C')
 if(v==='hydro')return repeat(x,i=>text(300+(i-(x-1)/2)*80,144,'C',white,28)+(i===x-1?'':repeat(i===0?y:1,j=>{let a=300+(i-(x-1)/2)*80,b=135+9*(j-(i===0?(y-1)/2:0));return line(a+18,b,a+62,b,aqua,3)})))
 if(v==='soap')return dot(300,135,75,gold)+repeat(x,i=>{let a=2*PI*i/x;return line(300+60*cos(a),135+60*sin(a),300+109*cos(a),135+109*sin(a),white,4)+dot(300+109*cos(a),135+109*sin(a),9,aqua)})+text(300,142,'তেল',navy)+text(100,75,'পানি')
 return extension(v,[x,y,z,w],A) || life(v,[x,y,z,w],A)
}
const oval=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>'
const palette=['#65dcc3','#ff906d','#ffe096','#ab8aff','#70baff','#ec8cba']
function life(v,[x,y,z],A){
 const red='#ff8874',blue='#72caff',shade=(n,c=aqua)=>x===n?gold:c
 const seq=labels=>labels.map((s,i)=>{let a=300+(i-(labels.length-1)/2)*115;return dot(a,130,45,shade(i+1))+text(a,136,s,navy,15)+(i===labels.length-1?'':arrow(a+47,130,a+66,130))}).join('')
 if(v==='taxon')return repeat(7,i=>rect(90+i*28,9+i*36,420-i*56,31,shade(i+1,'#255875'))+text(300,31+i*36,taxa[i],x===i+1?navy:white,16))
 if(v==='tissue')return repeat(x===2?5:18,i=>{let a=60+i%6*82,b=28+Math.floor(i/6)*75;return x===2?rect(85+i*90,20,66,224,blue)+repeat(8,j=>line(85+i*90,27+j*27,151+i*90,43+j*27,navy,3)):x===4?oval(a+35,b+32,40,12,red)+dot(a+35,b+32,5,navy):rect(a,b,79,x===3?33:70,aqua,x===3?2:23)+dot(a+35,b+16,7,navy)})
 if(v==='microscope')return '<defs><clipPath id="lens"><circle cx="300" cy="135" r="111"/></clipPath></defs>'+ring(300,135,114)+ '<g clip-path="url(#lens)">'+repeat(225,i=>{let k=8+Math.sqrt(A)*3;let a=300+(i%15-7)*k,b=135+(Math.floor(i/15)-7)*k;return dot(a,b,k*.48,aqua)+dot(a,b,k*.13,navy)})+'</g>'
 if(v==='division'||v==='embryo')return (v==='embryo'?ring(300,135,113):'')+repeat(A,i=>{let n=Math.ceil(sqrt(A)),d=(v==='embryo'?172:222)/n;return dot(300+(i%n-(n-1)/2)*d,135+(Math.floor(i/n)-(Math.ceil(A/n)-1)/2)*d,d*.46,aqua)+dot(300+(i%n-(n-1)/2)*d,135+(Math.floor(i/n)-(Math.ceil(A/n)-1)/2)*d,d*.16,navy)})
 if(v==='meiosis')return repeat(2**x,i=>{let b=300+(i-(2**x-1)/2)*140;return ring(b,135,66)+repeat(A,j=>text(b+((j%4)-(Math.min(4,A)-1)/2)*23,130+28*Math.floor(j/4),x===2?'I':'X',j%2?red:blue,23))})
 if(v==='photo'||v==='respiration')return text(300,58,v==='photo'?6*x+' CO₂ + '+6*x+' H₂O':y+' C₆H₁₂O₆ + '+A+' O₂',white,25)+arrow(300,83,300,180,gold)+text(414,135,v==='photo'?'আলো':'শক্তি নির্গমন')+text(300,218,v==='photo'?x+' C₆H₁₂O₆ + '+A+' O₂':x===1?6*y+' CO₂ + '+6*y+' H₂O':2*y+' C₃H₆O₃',aqua,25)
 if(v==='mineral'||v==='light'){
 let b=v==='light'?300+26*x:300
 return path(31,i=>[300+(b-300)*(i/30)**2,241-i*5],aqua,6)+oval(b,84,82,49,v==='light'?'#62b371':['#409354','#81ac45','#afb73c','#dfcf53','#ead781'][x])+line(b,130,b,39,'#245f49',4)+repeat(5,i=>line(b,116-i*13,b-49,93-i*10,'#245f49')+line(b,116-i*13,b+49,93-i*10,'#245f49'))+(v==='light'?dot(300+48*x,24,19):'')
 }
 if(v==='digestion')return seq(['মুখ','খাদ্যনালি','পাকস্থলী','ক্ষুদ্রান্ত্র','বৃহদন্ত্র'])
 if(v==='membrane'){
  const water=id==='osmosis',oxygen=id==='alveoli',direction=Math.sign(water?y-x:x-y)
  const [L,R,tag]=water?['বাইরে','ভেতরে','পানি']:oxygen?['বায়ুথলি','রক্ত','O₂']:['রক্ত','ডায়ালাইসেট','বর্জ্য']
  const count=n=>oxygen?round(n/5):n
  const side=(start,n,cap)=>rect(start,20,253,225,'#204565',13)+text(start+126,52,cap+' · '+n+(oxygen?' mmHg':''),white,20)+repeat(count(n),i=>dot(start+25+34*(i%7),79+19*Math.floor(i/7),6,gold))
  let s=side(35,x,L)+side(312,y,R)+repeat(13,i=>rect(294,18+19*i,12,14,'#9abacf'))
  s+=text(300,258,tag+' · '+(direction?(direction>0?'→ '+R:L+' ←'):'নিট প্রবাহ নেই'),white,20)
  if(direction){
   const l=300-142*direction,r=300+142*direction
   s+=arrow(l,173,r,173,aqua)
   s+='<circle cy="173" r="9" fill="'+(water?white:gold)+'"><animate attributeName="cx" values="'+l+';'+r+'" dur="'+(2.4-1.3*Math.min(1,abs(A)/(oxygen?80:10)))+'s" repeatCount="indefinite"/></circle>'
  }
  if(water)s+=text(148,212,'● দ্রব',gold,19)+text(449,212,'● পানি',white,19)
  return s
 }
 if(id==='heart'||id==='breath'){
  const heart=id==='heart',duration=60/x,amp=y/(heart?100:800)
  let s=text(300,33,heart?'রক্তপ্রবাহ':'বায়ু চলাচল',white,22)
  const body=heart?'<path d="M0 82 C-154 -24 -71 -106 0 -47 C71 -106 154 -24 0 82" fill="#ee6b78"/>':oval(-49,8,42,76,'#ffa4a4')+oval(49,8,42,76,'#ffa4a4')+line(0,-78,0,-20,white,9)+line(0,-20,46,14,white,6)+line(0,-20,-46,14,white,6)
  const end=1-.36*amp
  s+='<g transform="translate(300 137)"><g>'+body+'<animateTransform attributeName="transform" type="scale" values="1;'+end+';1" keyTimes="0;'+(heart?.34:.5)+';1" dur="'+duration+'s" repeatCount="indefinite"/></g></g>'
  return s+rect(448,161,103,8,'#496487')+rect(448,161,103*amp,8,gold)+text(96,130,x+' / min',aqua,22)+text(498,130,y+' mL',gold,22)+text(300,249,heart?'এক স্পন্দনে রক্তের আয়তন':'এক শ্বাসে বাতাসের আয়তন',white,19)
 }
 if(id==='transpire'||id==='leaf'){
  const leaf=id==='leaf',rate=leaf?A/100:A/20
  let s=line(262,228,333,70,'#66bb7c',8)+oval(300,133,96,66,'#358963')+line(214,156,386,107,aqua,4)
  for(let i=0;i<4;i++)s+=line(245+i*36,146-i*10,240+i*36,94-i*4,aqua,2)
  if(leaf)s+=text(393,41,'O₂',aqua,21)+dot(84,78,12+.35*x,gold)+text(84,160,'আলো '+x)+points(round(y/5),430,67,24,'#aec3fb',5)+text(475,175,'CO₂ '+y)
  else s+=text(94,130,x+' g')+text(500,130,y+' h')
  if(rate>0)s+=repeat(5,i=>'<circle cx="'+(246+i*28)+'" fill="'+aqua+'" r="5"><animate attributeName="cy" values="105;28" begin="-'+i*.4+'s" dur="'+(3-2.5*rate)+'s" repeatCount="indefinite"/></circle>')
  return s+text(300,254,leaf?(x===y?'দুই উপাদান সমান':x<y?'আলো সীমিত':'CO₂ সীমিত'):'জলীয় বাষ্প',white,20)
 }
 if(id==='nerve'){
  const end=80+215*x
  return line(80,137,end,137,white,9)+dot(80,137,27,blue)+dot(end,137,18,gold)+text(300,56,x+' m · '+y+' m/s')+text(300,228,'সংকেত · ধীরগতিতে দেখানো',white,19)+(x?'<circle cy="137" r="9" fill="'+aqua+'"><animate attributeName="cx" values="80;'+end+'" dur="'+(A*.02)+'s" repeatCount="indefinite"/></circle>':'')
 }
 if(id==='equilibrium'){
  const n=round(A)
  return points(100-n,44,48,17,aqua,10)+points(n,395,48,17,gold,10)+text(120,241,'A')+text(466,241,'B')+arrow(226,97,369,97)+arrow(369,152,226,152,gold)+text(300,66,'k₁ = '+x)+text(300,196,'k₂ = '+y)
 }
 if(id==='limitChem'){
  const limit=Math.min(x,2*y)
  return text(112,55,'H₂ · '+x+' mol')+text(112,158,'O₂ · '+y+' mol')+points(x,48,81,30,white,5)+points(y,48,190,30,red,5)+arrow(223,137,368,137)+text(300,102,z+'%')+text(478,66,'H₂O · '+fmt(A)+' mol')+rect(393,91,169,116,'#315477')+rect(393,207-11.6*A,169,11.6*A,aqua)+line(393,207-11.6*limit,562,207-11.6*limit,gold,3)+text(474,237,'সীমা '+limit+' mol')
 }
 if(v==='stoma')return oval(264-x*7,135,44,y*8,aqua)+oval(336+x*7,135,44,y*8,aqua)+oval(300,135,6*x,y*7,navy)
 if(v==='joint'||v==='elbow')return line(80,190,300,190,white,24)+line(300,190,300+170*cos(x*rad),190-170*sin(x*rad),aqua,22)+dot(300,190,22,gold)+(v==='joint'&&y===2?oval(300+170*cos(x*rad),190,18,40,blue):line(132,164,300+51*cos(x*rad),182-51*sin(x*rad),red,11))
 if(v==='hormone')return seq(['পিটুইটারি','অগ্ন্যাশয়','থাইরয়েড'])+text(300,228,['বৃদ্ধি ও বিকাশ','রক্তে গ্লুকোজ নিয়ন্ত্রণ','বিপাক নিয়ন্ত্রণ'][x-1],gold)
 if(v==='flower'||v==='fertilize'){
 let part=(n,c)=>v==='flower'?shade(n,c):c
 return line(300,256,300,158,aqua,12)+oval(300,187,103,21,part(1,'#51994f'))+oval(186,120,68,48,part(2,'#f3b2cd'))+oval(414,120,68,48,part(2,'#f3b2cd'))+line(300,150,300,53,white,12)+oval(300,50,29,12,part(4,aqua))+[-1,1].map(i=>line(300,175,300+i*80,74,white,5)+oval(300+i*80,73,17,24,part(3,red))).join('')+oval(300,160,45,39,part(5,'#62c176'))+dot(300,160,13,white)+(v==='fertilize'?dot(300,34,7)+line(300,36,300,36+Math.min(x-1,2)*62,gold,5)+(x===4?oval(300,155,64,50,red)+dot(300,155,17,gold):''):'')
 }
 if(v==='gene')return repeat(2,i=>text(245+110*i,34,alleles[x][i])+text(170,111+90*i,alleles[y][i]))+repeat(4,i=>{let p=alleles[x][i%2]+alleles[y][Math.floor(i/2)],a=245+i%2*110,b=104+Math.floor(i/2)*90;return rect(a-51,b-41,102,82,p==='aa'?gold:aqua)+text(a,b+10,p==='aA'?'Aa':p,navy,29)})
 if(v==='sex')return text(120,145,'X',aqua,44)+text(180,145,'+')+text(240,145,x===1?'X':'Y',gold,44)+arrow(300,135,381,135)+text(460,145,x===1?'XX':'XY',white,44)
 if(v==='dna')return x===1?line(235,42,365,228,aqua,32)+line(235,228,365,42,red,32):repeat(42,i=>{let p=54*sin(i*.3),a=54+12*i;return line(a,135+p,a,135-p,x===3&&i>=14&&i<27?gold:blue,4)+dot(a,135+p,6,aqua)+dot(a,135-p,6,red)})
 if(v==='selection'||v==='variety')return points(x,66,48,42,red,5)+points(y,365,48,42,blue,5)+text(150,242,x)+text(450,242,y)
 if(v==='pond')return seq(['শৈবাল','প্ল্যাঙ্কটন','মাছ','বিয়োজক'])
 if(v==='diversity')return repeat(24,i=>dot(76+(i%8)*64,60+Math.floor(i/8)*72,22,palette[i%x]))
 return maths(v,[x,y,z],A)
}
const heads=[0];for(let i=1,state=811;i<=200;i++){state=state*16807%2147483647;heads.push(heads[i-1]+(state<1073741824?1:0))}
function maths(v,[x,y,z],A){
 let r=103,a=x*rad,C=cos(a),S=sin(a),X=300+20*x,Y=135-20*y
 const board=line(38,135,562,135)+line(300,14,300,256),circle=ring(300,135,r),tri=(x,y,u,w,j,k,c=aqua)=>path(4,i=>[[x,y],[u,w],[j,k],[x,y]][i],c)
 const scale=(n,color=aqua)=>dot(300+11*n,135,7,color)+text(300+11*n,color===gold?95:179,fmt(n),color)
 if(v==='number'||v==='ineq')return line(50,135,550,135)+repeat(9,i=>line(80+i*55,128,80+i*55,142)+text(80+i*55,222,i*5-20))+ (v==='number'?scale(A):scale(2*x)+scale(5*x,gold))
 if(v==='decimal')return repeat(99,i=>rect(182+i%11*22,34+Math.floor(i/11)*22,20,20,i<x?gold:'#36537a'))
 if(v==='subsets')return repeat(A,i=>{let a=28+(i%4)*143,b=15+Math.floor(i/4)*31;return rect(a,b,134,28,'#254464')+repeat(x,j=>dot(a+16+24*j,b+14,8,i&(1<<j)?gold:navy))})
 if(v==='mapping')return repeat(5,i=>{let j=x===1?i-2:x===2?(i-2)**2:1;return text(115,44+i*47,i-2)+arrow(151,38+i*47,446,190-27*j)+text(485,197-27*j,j,gold)})
 if(v==='union'||v==='setops')return ring(236,135,112,aqua)+ring(364,135,112,gold)+text(138,30,'A')+text(462,30,'B')+(v==='union'?text(206,142,8-x)+text(300,142,x)+text(394,142,6-x):text(207,142,'1, 2',x===1||x===3?gold:blueGrey())+text(300,142,3,x<=2?gold:blueGrey())+text(394,142,'4, 5',x===1||x===4?gold:blueGrey()))
 if(v==='square'){let d=211*x/(x+y);return rect(194,25,d,d,aqua)+rect(194+d,25,211-d,d,gold)+rect(194,25+d,d,211-d,gold)+rect(194+d,25+d,211-d,211-d,white)+text(104,85,'a² = '+x*x,aqua,22)+text(498,85,'ab = '+x*y,gold,22)+text(498,190,'b² = '+y*y,white,22)+dot(194+d,25+d,8,navy)+text(151,25+d/2,x)+text(151,131+d/2,y)}
 if(v==='parallel')return line(50,86,550,86)+line(50,184,550,184)+line(300-123/tan(a),258,300+123/tan(a),12,gold,4)+text(300+49/tan(a)+60,73,x+'°')+text(300-49/tan(a)+60,171,x+'°')
 if(v==='trig'||v==='elevation'){
 let b=v==='elevation'?A*rad:a,j=195*cos(b),k=195*sin(b)
 return tri(190,235,190+j,235,190+j,235-k)+line(190,235,190+j,235-k,gold,4)+text(126,230,fmt(b/rad)+'°')+text(445,118,id==='height'?fmt(A)+' m':v==='elevation'?x+' m':'sin θ = '+fmt(sin(b)))+(v==='elevation'?line(90,235-k,190+j,235-k):'')
 }
 if(v==='construct'||v==='bisect'){
 let b=v==='bisect'?x:y,u=(x*x-b*b+100)/20,j=sqrt(Math.max(0,x*x-u*u))
 return ring(245,135,11*x,aqua)+ring(355,135,11*b,gold)+line(245,135,355,135)+(x+b>10?tri(245,135,355,135,245+11*u,135-11*j,white)+dot(245+11*u,135-11*j,6)+dot(245+11*u,135+11*j,6)+(v==='bisect'?line(300,18,300,252):''):'')
 }
 if(v==='quadshape')return path(5,i=>[[100,224],[100+23*x,224],[145+23*y,224-23*z],[145,224-23*z],[100,224]][i])+line(145,224,145,224-23*z,gold)
 if(v==='chord')return circle+line(300-A*5.15,135-x*10.3,300+A*5.15,135-x*10.3,gold,4)+line(300,135,300,135-x*10.3)+dot(300,135,4)
 if(v==='circle'||v==='inscribed'){
 let b=v==='circle'?a/2:a,p=300-r*sin(b),q=300+r*sin(b),j=135-r*cos(b)
 return circle+tri(p,j,q,j,300,238)+line(p,j,300,v==='circle'?135:32,gold,4)+line(q,j,300,v==='circle'?135:32,gold,4)+text(85,137,x+'°')+text(510,137,A+'°')
 }
 if(v==='tangent'||v==='unitcircle'){
 let p=300+r*C,q=135-r*S
 return (v==='unitcircle'?line(300,135,p,135,gold,7)+line(300,q,p,q,'#76a2be')+text(91,105,'cos θ',gold,23)+text(91,176,(abs(C)<1e-9?0:C).toFixed(2),white,24)+text(502,105,'sin θ',aqua,23)+text(502,176,(abs(S)<1e-9?0:S).toFixed(2),white,24):'')+circle+board+arrow(300,135,p,q,gold)+(v==='tangent'?line(p-70*S,q-70*C,p+70*S,q+70*C,aqua,4):line(p,q,p,135,aqua,4))+dot(p,q,6)
 }
 if(id==='arc'){r=y*10;return ring(300,135,r)+line(300,135,300+r,135)+line(300,135,300+r*C,135-r*S)+path(101,i=>[300+r*cos(a*i/100),135-r*sin(a*i/100)],gold,6)+text(104,136,'r = '+y,aqua,24)+text(502,136,x+'°',gold,24)}
 if(v==='arc')return circle+line(300,135,403,135)+line(300,135,300+r*C,135-r*S)+path(101,i=>[300+r*cos(a*i/100),135-r*sin(a*i/100)],gold,7)
 if(v==='divide')return rect(60,90,4*A,90,aqua)+rect(60+4*A,90,480*y/(x+y+z),90,gold)+rect(540-480*z/(x+y+z),90,480*z/(x+y+z),90,white)
 if(v==='partition')return line(60,135,540,135)+line(60,135,60+A*40,135,aqua,6)+dot(60+A*40,135,9)+text(60+A*40,100,fmt(A))
 if(v==='similar')return tri(50,227,134,227,134,167)+tri(231,227,231+84*x,227,231+84*x,227-60*x,gold)
 if(v==='symmetry')return repeat(x,i=>line(300,135,300+r*cos(i*2*PI/x),135-r*sin(i*2*PI/x),'#52739b'))+path(x+1,i=>[300+r*cos(i*2*PI/x+rad*y),135-r*sin(i*2*PI/x+rad*y)],gold,4)
 if(v==='area'||v==='center'){
 let b=v==='area'?10:12,k=95+x*22,j=244-22*y
 return line(50,j,550,j)+tri(95,244,95+22*b,244,k,j)+line(k,j,k,244,gold)+(v==='center'?line(95,244,(359+k)/2,(244+j)/2)+line(359,244,(95+k)/2,(244+j)/2)+line(k,j,227,244)+dot(95+22*A,244-22*y/3,8):'')
 }
 if(v==='rearrange')return rect(60,228-16*y,16*x,16*y,aqua)+tri(310,228,310+16*x,228,310+8*x,228-32*y,gold)
 if(v==='cylinder')return rect(300-15*x,215-16*y,30*x,16*y,'#337b93')+oval(300,215,15*x,4*x,'#337b93')+oval(300,215-16*y,15*x,4*x,aqua)+line(300,215-16*y,300+15*x,215-16*y,navy)
 if(v==='ogive')return repeat(3,i=>rect(65+i*150,234-[x,y,z][i]*7,146,[x,y,z][i]*7,'#2e6790'))+path(4,i=>[65+i*150,234-[0,x,x+y,A][i]*7],gold)+repeat(4,i=>text(65+i*150,222-[0,x,x+y,A][i]*7,[0,x,x+y,A][i]))+path(3,i=>[138+i*150,234-[x,y,z][i]*7])
 if(v==='bars'||v==='term'){
 let b=v==='bars'?[2,4,6,8,x]:Array.from({length:9},(_,i)=>choose(8,i)),d=480/b.length,k=186/Math.max(...b)
 return repeat(b.length,i=>rect(60+i*d,230-b[i]*k,d-6,b[i]*k,i===x&&v==='term'?gold:aqua)+text(60+i*d+d/2,220-b[i]*k,b[i]))+(v==='bars'?line(48,230-A*k,550,230-A*k,gold,4):'')
 }
 if(v==='compass')return ring(183,135,80)+ring(183+8*x,135,8*x,gold)+[1,-1].map(i=>line(183+16*x,135,183+400/x,135+i*80*sqrt(1-25/x**2))).join('')
 if(v==='ineqregion'||v==='region')return repeat(200,i=>{let j=Math.max(0,Math.min(270,135-22*y-x*(i*3-300)));return rect(3*i,j,3,270-j,'#205a6d',0)})+board+line(0,135+300*x-22*y,600,135-300*x-22*y,gold,3)+dot(300+22*z,135-22*A,7)
 if(v==='pascal')return repeat(x+1,j=>repeat(j+1,i=>text(300+49*(i-j/2),31+31*j,choose(j,i),j===x?gold:white)))
 if(v==='cube'||v==='composite'){
 let d=15*x,k=v==='cube'?d:14*(y+z),b=300-d*.72
 const face=(j,c)=>path(5,i=>[[b,j],[b+d,j],[b+1.43*d,j-.28*d],[b+.43*d,j-.28*d],[b,j]][i],c)
 return face(234,aqua)+face(234-k,aqua)+repeat(4,i=>{let a=b+(i%2)*d+(i>1?.43*d:0),h=234-(i>1?.28*d:0);return line(a,h,a,h-k)})+(v==='cube'?line(b,234,b+d*1.43,234-k-.28*d,gold,4):face(234-14*y,gold))
 }
 return ''
}
function blueGrey(){return '#96aabb'}
function bow(k){
 let n=[1.331,1.335,1.343][k-1],i=asin(sqrt((4-n*n)/3))
 return (4*asin(sin(i)/n)-2*i)/rad
}
function extension(v,[x,y,z],A){
 let a=x*rad
 if(v==='float'){
 let b=x>1000?150:105-85+85*x/1000
 return rect(38,105,524,130,'#236f98')+rect(247,b,85,85,gold)+line(38,105,562,105,white)+arrow(290,b+42,290,b+42-6*A)+text(130,55,'ρ = 1000 kg/m³')
 }
 if(v==='mirage')return repeat(9,i=>rect(0,30*i,600,31,'hsl('+(200-i*x*2)+' 44% 28%)',0))+path(201,i=>[43+i*2.5,43+185*i/200-19*x*(i/200)**2],gold,4)+line(20,240,580,240,white,6)
 if(v==='rainbow'){
 let n=[1.331,1.335,1.343][x-1],i=asin(sqrt((4-n*n)/3)),r=asin(sin(i)/n),p=PI+i,q=p+PI-2*r,b=q+PI-2*r
 let f=t=>[300+76*cos(t),92+76*sin(t)],src=f(p),last=f(b)
 return dot(300,92,76,'#366897')+ring(300,92,76,aqua)+path(5,k=>[[36,src[1]],src,f(q),last,[last[0]-127*cos(A*rad),last[1]+127*sin(A*rad)]][k],['#ff6565','#58ff99','#d7a7ff'][x-1],5)
 }
 if(v==='field')return dot(300,135,20,gold)+text(300,142,Math.sign(y)>0?'+':y<0?'−':'0',navy)+(y?repeat(12,i=>{let a=i*PI/6,b=y>0?24:113,c=y>0?113:24;return arrow(300+b*cos(a),135+b*sin(a),300+c*cos(a),135+c*sin(a))}):'')+dot(300+18*x,135,6,white)
 if(v==='particles')return rect(140,12,320,17,gold)+rect(140,238,320,17,aqua)+text(110,28,'+')+text(110,252,'−')+path(121,i=>[60+4*i,135+(x===1?8:x===2?-20:0)*y*(i/120)**2],white,4)
 if(v==='soundIO')return path(161,i=>[130+2*i,135-16*y*sin(i*PI/80)])+dot(130+3.2*x,135-16*A,8)+line(64+6*A,85,64+6*A,185,white,9)+line(525+6*A,75,525+6*A,195,white,10)+text(102,248,'মাইক্রোফোন')+text(510,248,'স্পিকার')
 if(v==='mri')return oval(300,135,153,110,'hsl(0 0% '+x+'%)')+oval(237,135,54,69,'hsl(0 0% '+y+'%)')+oval(363,135,54,69,'hsl(0 0% '+y+'%)')+oval(300,135,12,26,navy)
 if(v==='ecg')return repeat(21,i=>line(40+i*26,23,40+i*26,238,'#294b70'))+path(801,i=>{let t=i*.0025%x/x,f=(p,r)=>Math.exp(-(((t-p)/r)**2));return [40+.65*i,154-16*f(.17,.04)+19*f(.28,.012)-100*f(.31,.014)+37*f(.34,.015)-31*f(.65,.085)]})+text(300,257,'সময়  0 – 2 s')
 if(v==='ct')return ring(300,135,100)+path(2,i=>[300-10*y*sin(a)+(i?1:-1)*A*5*cos(a),135+10*y*cos(a)+(i?1:-1)*A*5*sin(a)],gold,5)+dot(300,135,5)
 if(v==='root')return line(50,139,550,139)+repeat(6,i=>text(50+100*i,181,i)+line(50+100*i,126,50+100*i,151))+dot(50+100*A,139,10)+text(50+100*A,95,'√'+x,gold)
 return ''
}
const plantGroups=['রাজ্য · Plantae','বিভাগ · Magnoliophyta','শ্রেণি · Magnoliopsida','বর্গ · Sapindales','গোত্র · Anacardiaceae','গণ · Mangifera','প্রজাতি · Mangifera indica']
const blood=['ডান অলিন্দ','ডান নিলয়','ফুসফুস','বাঁ অলিন্দ','বাঁ নিলয়','দেহ']
function detail(v,[x,y,z],A){
 const red='#ff8171',blue='#77c8ff',colors=['#ff5050','#45ed8b','#6099ff']
 if(v==='filter')return dot(114,135,58,x===1?white:colors[x-2])+arrow(178,135,256,135,x===1?white:colors[x-2])+dot(325,135,62,A?colors[y-1]:'#020614')+(A?arrow(391,135,534,135,colors[y-1]):'')
 if(v==='induce')return rect(190-16*x,45,51,180,blue)+repeat(5,i=>text(215-16*x,74+32*i,'−',navy,26))+dot(357,135,107,white)+repeat(5,i=>text(354-70/sqrt(x),80+31*i,'+',navy,24)+text(360+70/sqrt(x),80+31*i,'−',navy,24))
 if(v==='nucleus')return points(6,132,98,38,gold,3)+points(A,360,98,38,blue,3)+text(170,222,'প্রোটন')+text(402,222,'নিউট্রন')
 if(v==='plantTaxon')return repeat(7,i=>rect(84+i*19,9+i*36,432-i*38,31,x===i+1?gold:'#285976')+text(300,31+i*36,plantGroups[i],x===i+1?navy:white,16))
 if(v==='mitosis')return oval(300,135,196,112,'#305076')+(x===5?ring(191,135,72)+ring(409,135,72):'')+repeat(4,i=>{let a=x<3?282+54*sin(i+x):300,b=65+i*44;return x<4?text(a,b+8,'X',i%2?gold:aqua,30):text(300-(x===4?61:108),b+8,'‹',i%2?gold:aqua,35)+text(300+(x===4?61:108),b+8,'›',i%2?gold:aqua,35)})
 if(v==='circulation'){
 const xy=[[176,91],[176,182],[300,37],[424,91],[424,182],[300,233]]
 return path(7,i=>xy[i%6],white,3)+repeat(6,i=>{let [a,b]=xy[i];return oval(a,b,63,27,i+1===x?gold:i<2||i===5?blue:red)+text(a,b+6,blood[i],navy,16)})
 }
 if(v==='thorax')return line(300,22,300,105,white,12)+line(300,103,208,153,white,12)+line(300,103,392,153,white,12)+oval(213,127,47+2*x,51+3*x,red)+oval(387,127,47+2*x,51+3*x,red)+path(101,i=>[115+i*3.7,236-(60-5*x)*sin(i*PI/100)],aqua,7)+text(300,262,'মধ্যচ্ছদা')
 if(v==='reflex')return repeat(5,i=>dot(81+109*i,134,28,i+1===x?gold:aqua)+text(81+109*i,142,i+1,navy)+(i<4?arrow(114+i*109,134,155+i*109,134):''))
 if(v==='congruence')return [0,1].map(i=>{let b=60+i*29*z;return path(4,j=>[[b,220],[b+24*x,220],[b+24*x,220-24*y],[b,220]][j],i?gold:aqua)}).join('')
 if(v==='centers')return path(4,i=>[[220,196],[380,196],[300,196-20*x],[220,196]][i])+ring(300,196-20*A,(x-A)*20,white)+line(300,13,300,237)+dot(300,196-20*A,7,gold)+dot(300,196-320/x,6,red)
 if(id==='linear')return line(300,125,300,229)+line(172,229,428,229)+line(95,125,505,125,gold,5)+rect(71,64,172,54,aqua)+rect(360,64,172,54,aqua)+text(157,99,y+'x + ('+z+')',navy)+text(446,99,x,navy)+text(300,177,'x = '+fmt(A))
 if(id==='plant')return repeat(20,i=>{let a=64+i%10*52,b=94+Math.floor(i/10)*106,c=i<round(20*x/y)?aqua:'#556a7b';return line(a,b,a,b-30,c,3)+oval(a+8,b-31,12,6,c)+oval(a-9,b-18,12,6,c)})+text(300,249,'প্রতি ২০টিতে আনুমানিক '+round(20*x/y)+'টি')
 if(id==='chain')return text(300,61,'ঘাস · '+y+' kJ')+arrow(300,76,300,105)+text(300,137,'ঘাসফড়িং · '+fmt(x*y/100)+' kJ')+arrow(300,155,300,185)+text(300,219,'ব্যাঙ · '+fmt(A)+' kJ')
 if(id==='poly')return repeat(Math.min(x,5),i=>rect(35+i*107,91,101,79,aqua)+text(85+i*107,139,'CH₂–CH₂',navy,18)+(i<Math.min(x,5)-1?line(136+i*107,130,142+i*107,130):''))+text(300,220,x>5?'প্রথম ৫টি একক · মোট '+x+'টি':'একক '+x+'টি')
 if(id==='ore'||id==='brass'||id==='salt')return text(300,53,fmt(A)+(id==='ore'?' kg':id==='brass'?' g':' %'),gold,22)+rect(64,85,472,90,blue)+rect(64,85,472*A/(id==='ore'?x:id==='brass'?y:100),90,gold)+text(300,221,id==='ore'?'সোনালি অংশ · লোহা':id==='brass'?'সোনালি অংশ · তামা':'সোনালি অংশ · লবণ')
 return ''
}
