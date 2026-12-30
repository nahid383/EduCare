// Directed equation registry. Each character represents a model parameter.
// l = affine, q = quadratic, d = reciprocal, s = explicit inverse,
// k = categorical selector, - = auxiliary parameter independent of this result.
const equations=(()=>{
 const map={},add=(keys,pattern,fn)=>keys.split(' ').forEach(k=>map[k]={pattern,fn})
 const PI=Math.PI,R=PI/180,{sqrt,sin,cos,abs,log,log2,log10,acos,asin,atan,tan}=Math
 const many='একাধিক সমাধান · আরও একটি শর্ত প্রয়োজন',none='এই মানে বাস্তব বা অনুমোদিত সমাধান নেই',bad='এই মানে ফল সংজ্ঞায়িত নয়'
 const div=(a,b)=>b?a/b:a===0?many:none
 const roots=(a,b,c)=>{
  if(!a)return div(-c,b)
  let delta=b*b-4*a*c
  if(delta<0&&-delta<2e-14*(b*b+abs(4*a*c)))delta=0
  if(delta<0)return none
  if(!delta)return -b/(2*a)
  const t=-.5*(b+(b>=0?1:-1)*sqrt(delta))
  return [t/a,c/t]
 }
 const both=u=>[u,-u]
 const circle=(a,period=360)=>Number.isFinite(a)?'সমাধান · '+a.toPrecision(7)+' + '+period+'k, k ∈ ℤ':none
 const sine=(a,p=360)=>abs(a)>1?none:'সমাধান · '+(asin(a)*p/(2*PI)).toPrecision(7)+' অথবা '+((.5-asin(a)/(2*PI))*p).toPrecision(7)+' · প্রতি '+p+' একক পরপর'
 add('cube trend','l')
 add('intersect','s',(j,o)=>o===0?'সব k < 0':o===1?0:o===2?'সব k > 0':none)
 const catalog=(j,o,v,k)=>{
 const c=models[k].controls[j]
 return Array.from({length:1+c.max-c.min},(_,i)=>i+c.min)
 }
 add('groups period mapping setops functional particles rainbow trials','s',catalog)
 add('filter','ss',catalog)

 add('cycle reaction pressure temp mirror coil xray mole redox poly angles circle mean plane air conserve melt ultrasound distill molecule isotope covalent metal nucleus parallel inscribed radian centerX','l')
 add('distance vessel','ll-')
 add('net momentum friction enthalpy triangle cross inertia press cap transistor ion rearrange arc','ll')
 add('average expand ogive','lll')
 add('wave','ll-')
 add('oil','s',(j,o)=>340-3*o)
 add('powerW','sss',(j,o,[t,e,p])=>j===0?div(e*p/100,o):j===1?div(o*t*100,p):div(o*t*100,e))
 add('echo','ss',(j,o,[t,v])=>div(2*o,j?t:v))
 add('acc','sss',(j,o,[v,u,t])=>j===0?u+o*t:j===1?v-o*t:div(v-u,o))
 add('velocity function region','lll')
 add('linear','ldl')
 add('ratio','dll')
 add('lever','lld')
 add('current force spring ohm switchCircuit rational mag','ld')
 add('normalPressure slope molar','dl')
 add('area center digital consistent symmetry','-')
 add('area','-l');add('center consistent symmetry','l-');add('digital','-s',(j,o)=>log2(o))
 add('symmetry','d-')
 add('ore brass','ll')
 add('specific','llk')
 add('quadrilateral','lll')
 add('composite','qll');add('cylinder watts ke','ql')
 add('series motion','qll')
 add('factor quad','qq');add('quad','ql')
 add('potential','ll')
 add('square symmetric','qq')
 add('polynomial rootEq similar','q')
 add('roots','qll')
 add('cyclic','qqq')
 add('fall','sl',(j,o,[t,h])=>j?h:sqrt((h-o)/4.9))
 add('toss','qlll')
 add('gravity','s',(j,o)=>sqrt(1/o))
 add('charge','sll',(j,o,[x,y,z])=>div(90*y*z,o)===many?many:sqrt(90*y*z/o))
 add('field','sl',(j,o,[x,y])=>div(9*y,o)===many?many:sqrt(9*y/o))
 add('collision','lss',(j,o,[v,m,n])=>j===1?div(o*n,v-o):div(m*(v-o),o))
 add('vector coordinate vec hyp congruence','ss',(j,o,[x,y])=>both(sqrt(o*o-(j?x:y)**2)))
 add('congruence','ss-',map.hyp.fn)
 add('addvec','sss',(j,o,[x,y,z])=>j===2?roots(5,4*x+2*y,x*x+y*y-o*o):both(sqrt(o*o-(j?x+2*z:y+z)**2)).map(n=>n-(j?z:2*z)))
 add('echo','ll')
 add('ph','s',(j,o)=>-log10(o))
 add('power subsets binomial','s',(j,o)=>log2(o))
 add('half','s',(j,o)=>-log2(o/100))
 add('work','sll',(j,o,[x,y,z])=>y*z?acos(o/y/z)/R:o===0?many:none)
 add('bend','ss',(j,o,[x,n])=>j?div(sin(x*R),sin(o*R)):asin(n*sin(o*R))/R)
 add('critical','-s',(j,o)=>1/sin(o*R))
 add('eye color ecg','d')
 add('lens curved','sk',(j,o,[x,y])=>{let f=y===1?10:-10;return div(f*o,o-f)})
 add('scope','s',(j,o)=>both(o))
 add('circuit','ssk',(j,o,[x,y,z])=>{let a=j?x:y;return z===1?o-a:div(o*a,a-o)})
 add('diode','s',(j,o)=>o===0?'সব V ≤ 0.7 V':o+.7)
 add('pendulum','s-s',(j,o,[x,y,z])=>j?x*(2*PI/o)**2:z*(o/(2*PI))**2)
 add('motor generator soundIO','sl',(j,o,[x,y],k)=>{let a=o/(k==='motor'?.01:1)/y
 if(!y)return !o?many:none
 if(k==='motor')return [asin(a)/R,180-asin(a)/R]
 return sine(a,k==='soundIO'?100:360)})
 add('osc','ssl',(j,o,[t,T,b])=>{
 if(!b)return !o?many:none
 const a=acos(o/b)/(2*PI)
 if(!Number.isFinite(a))return none
 if(j===0)return 't = ('+a.toPrecision(6)+' অথবা '+(1-a).toPrecision(6)+' + k) × '+T+' s, k ∈ ℤ'
 return t?'T = '+t+' / (k ± '+a.toPrecision(6)+'), T > 0, k ∈ ℤ':o===b?many:none})
 add('calor','lss',(j,o,[x,y,z])=>j===1?div(z*(o-20),x-o):div(y*(x-o),o-20))
 add('diffuse','ss',(j,o,[x,y])=>j?o*o*x:y/o**2)
 add('percent','s',(j,o)=>12*o/(1600-16*o))
 add('valence','d')
 add('acid','kl')
 add('neutral mri','ss',(j,o,[x,y])=>[x,y].slice(j?0:1,j?1:2).flatMap(v=>[v+o,v-o]))
 add('hydro','ll')
 add('rate','ld')
 add('prob salt equilibrium partition','ss',(j,o,[x,y],k)=>{let base={prob:1,salt:100,equilibrium:100,partition:12}[k];return j?div(x*(base-o),o):div(y*o,base-o)})
 add('limitChem','ssl',(j,o,[x,y,z])=>{
 if(!z)return o?none:many
 let b=100*o/z,v=j?x:2*y
 return b>v?none:b===v?'সব মান ≥ '+(j?v/2:v):j?b/2:b})
 add('hard','ss',(j,o,[x,y])=>o===0?(j?'সাবান আয়ন ≤ '+2*x:'দ্বিযোজী আয়ন ≥ '+Math.ceil(y/2)):j?o+2*x:(y-o)/2)
 add('balancechem','sss',(j,o,[x,y,z])=>{
 if(j<2){let p=o-abs(j?2*x-2*z:2*y-z),v=j?z:2*z;return p<0?none:[(v+p)/2,(v-p)/2]}
 return [[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>(2*a*x+2*b*y-o)/(2*a+b))})
 add('union decimal','l')
 add('realroot','s',(j,o)=>o*o)
 add('rootlog','ss',(j,o,[x,y])=>j?div(log(abs(x)),log(abs(o))):o**y)
 add('cubic','ss',(j,o,[x,y])=>Math.cbrt(o)-(j?x:y))
 add('trig complement','s',(j,o)=>asin(o)/R)
 add('unitcircle sine','s',(j,o)=>sine(o))
 add('height','sl',(j,o,[x,y])=>atan(o/y)/R)
 add('elevation','ss',(j,o,[x,y])=>j?div(x,tan(o*R)):y*tan(o*R))
 add('chord','s',(j,o)=>sqrt(100-o*o/4))
 add('ct','-s',map.chord.fn)
 add('tangent','s',(j,o)=>circle(o-90))
 add('divide','sss',(j,o,[x,y,z])=>!j?div(o*(y+z),120-o):o?120*x/o-x-(j===1?z:y):x===0?many:none)
 add('bisect compass','s',(j,o)=>Math.hypot(o,5))
 add('centers','s',(j,o)=>roots(1,-2*o,-16))
 add('shoelace','-s',(j,o)=>both(o/3))
 add('logGraph exponential','ss',(j,o,[x,y])=>j?o===0?x===1?many:none:x**(1/o):y**o)
 add('logvalue','ss',(j,o,[x,y])=>10**o/(j?x:y))
 add('exp','sk',(j,o,[x,y])=>log(o)/log([.25,.5,2,3][y-1]))
 add('term','s',(j,o)=>Array.from({length:9},(_,i)=>i))
 add('boil','s',(j,o)=>10**(8.07131-1730.63/(233.426+o)))
 add('buoyant','s',(j,o)=>near(o,9.8)?'সব ঘনত্ব ≥ 1000 kg/m³':o/.0098)
 add('heatwax','s',(j,o)=>o===0?'ধাপ 1 থেকে 3':o===100?'ধাপ 6 থেকে 9':o<0?(o+20)/20:o<100?3+.03*o:9+(o-100)/20)
 add('geometric infinite','ss',(j,o,[n,r])=>{
 if(!j){if(r===1)return o;if(!r)return o===1?many:none;if(r===-1)return [0,1].includes(o)?(o?'সব বিজোড় পদসংখ্যা':'সব জোড় পদসংখ্যা'):none
 return Math.round(log(abs(1+(r-1)*o))/log(abs(r)))}
 if(n===1)return o===1?many:none
 if(n===2)return o-1
 if(n===3)return roots(1,1,1-o)
 // For odd n, the negative branch has one turning point. Split there.
 const f=a=>sum(n,a),bisect=(fn,left,right,inc)=>{for(let i=0;i<120;i++){let m=(left+right)/2;if((fn(m)<0)===inc)left=m;else right=m}return (left+right)/2}
 let lo=-2,hi=2
 for(let i=0;i<510&&f(hi)<o;i++)hi*=2
 for(let i=0;i<510&&(n%2?f(lo)<o:f(lo)>o);i++)lo*=2
 if(!(n%2))return bisect(a=>f(a)-o,lo,hi,true)
 let min=bisect(a=>n*a**(n-1)*(a-1)-a**n+1,-1,0,true)
 return [bisect(a=>f(a)-o,lo,min,false),bisect(a=>f(a)-o,min,hi,true)]})
 function sum(n,r){return r===1?n:r>0?Math.expm1(n*log(r))/(r-1):(r**n-1)/(r-1)}
 function near(a,b){return a===b||Number.isFinite(a)&&Number.isFinite(b)&&abs(a-b)<=1e-8*Math.max(abs(a),abs(b),1e-12)}
 function forward(k,v){
 const [x,y,z,g]=v
 if(k==='geometric'||k==='infinite')return sum(x,y)
 if(k==='toss')return y*x+z-.5*g*x*x
 if(k==='fall')return y-4.9*x*x
 if(k==='rootlog'&&x<0&&y%2)return -((-x)**(1/y))
 if(k==='tangent')return ((x+90)%360+360)%360
 return models[k].compute(...v)
 }
 const extra={}
 function relation(keys,label,pattern,calc,fn){
  for(let k of keys.split(' '))(extra[k]??=[]).push({label,pattern,calc,fn})
 }
 relation('distance','পথ (m)','ll-',(x,y)=>x+y)
 relation('distance','গড় দ্রুতি (m/s)','lld',(x,y,t)=>(x+y)/t)
 relation('distance','গড় বেগ (m/s)','lld',(x,y,t)=>(x-y)/t)
 relation('motion','শেষ বেগ (m/s)','lll',(t,u,a)=>u+a*t)
 relation('velocity','সরণ (m)','qll',(t,u,a)=>t*(u+a*t/2))
 relation('fall','নিচের দিকে বেগ (m/s)','l-',t=>9.8*t)
 relation('toss','বেগ (m/s)','ll-l',(t,u,h,g)=>u-g*t)
 relation('toss','মাটিতে পৌঁছানোর সময় (s)','-sss',(t,u,h,g)=>flight(t,u,h,g).end,
 (j,o,[t,u,h,g])=>j===1?div(g*o*o/2-h,o):j===2?g*o*o/2-u*o:div(2*(h+o*u),o*o))
 relation('toss','সর্বোচ্চ উচ্চতা (m)','-sls',(t,u,h,g)=>h+Math.max(0,u)**2/(2*g),
 (j,o,[t,u,h,g])=>j===1?(o===h?'আদি বেগ শূন্য বা নিচের দিকে':sqrt(2*g*(o-h))):div(Math.max(0,u)**2,2*(o-h)))
 relation('force','২ সেকেন্ডে সরণ (m)','ld',(f,m)=>2*f/m)
 relation('conserve','গতিশক্তি (J)','l',h=>98-9.8*h)
 relation('powerW','মোট ক্ষমতা (W)','dl-',(t,e)=>e/t)
 relation('lens curved','বিবর্ধন','sk',(u,type)=>-(type===1?10:-10)/(u-(type===1?10:-10)),(j,o,[u,type])=>(type===1?10:-10)*(1-1/o))
 relation('circuit','মোট প্রবাহ (A)','ssk',(a,b,t)=>t===1?12/(a+b):12/a+12/b,(j,o,[x,y,t])=>t===1?12/o-(j?x:y):12/(o-12/(j?x:y)))
 for(let i=0;i<2;i++){
  relation('circuit','I'+(i?'₂':'₁')+' (A)','ssk',(a,b,t)=>12/(t===1?a+b:i?b:a),(j,o,[x,y,t])=>t===1?12/o-(j?x:y):i===j?12/o:near(o,12/(i?y:x))?many:none)
  relation('circuit','V'+(i?'₂':'₁')+' (V)','ssk',(a,b,t)=>t===1?12*(i?b:a)/(a+b):12,(j,o,[x,y,t])=>t===2?(o===12?many:none):i===j?div((j?x:y)*o,12-o):div((j?x:y)*(12-o),o))
 }
 relation('ohm switchCircuit','ক্ষমতা (W)','qd',(u,r)=>u*u/r)
 relation('watts','বিভব পার্থক্য (V)','ll',(i,r)=>i*r)
 relation('buoyant','নিমজ্জিত অংশ (%)','s',x=>Math.min(100,x/10),(j,o)=>o===100?'সব ঘনত্ব ≥ 1000 kg/m³':o*10)
 relation('vessel','ঘনত্ব (g/cm³)','ssl',(a,b,m)=>m/(a-b),(j,o,[a,b,m])=>o?j?a-m/o:b+m/o:m?none:many)
 relation('mole','অণু (×10²³)','l',x=>x*6.022/18)
 relation('brass','দস্তা (g)','ll',(x,y)=>(100-x)*y/100)
 relation('distill','লবণ (%)','s',x=>500/(100-x),(j,o)=>100-500/o)
 relation('molecule','H পরমাণু','l',x=>2*x)
 relation('isotope','ক্লোরিন–৩৭ (%)','l',x=>100-x)
 relation('equilibrium','A (%)','ss',(x,y)=>100*y/(x+y),(j,o,[x,y])=>j?div(x*o,100-o):div(y*(100-o),o))
 relation('limitChem','তাত্ত্বিক ফলন (mol)','ss-',(a,b)=>Math.min(a,2*b),(j,o,[a,b])=>map.limitChem.fn(j,o,[a,b,100]))
 relation('cross','ছেদের y','ll',(x,y)=>(x+y)/2)
 relation('series','শেষ পদ','lll',(n,a,d)=>a+(n-1)*d)
 relation('infinite','অসীম যোগফল','-s',(n,r)=>abs(r)<1?1/(1-r):NaN,(j,o)=>1-1/o)
 relation('polynomial','ভাগফলের ধ্রুবক','l',x=>x-5)
 relation('complement','পূরক (°)','l',x=>90-x)
 relation('arc','ক্ষেত্রফল','lq',(x,y)=>.5*R*x*y*y)
 relation('cylinder','মোট তলের ক্ষেত্রফল','ql',(x,y)=>2*PI*x*(x+y))
 relation('composite','বাইরের ক্ষেত্রফল','qll',(x,y,z)=>2*x*x+4*x*(y+z))
 relation('center','ভরকেন্দ্রের y','-l',(x,y)=>y/3)
 relation('centers','লম্ববিন্দুর উচ্চতা','d',x=>16/x)
 relation('term','a-এর ঘাত','l',x=>8-x)
 relation('addvec','লব্ধির x','l-l',(x,y,z)=>x+2*z)
 relation('addvec','লব্ধির y','-ll',(x,y,z)=>y+z)
 relation('vec','বিপরীত x','l-',x=>-x)
 relation('vec','বিপরীত y','-l',(x,y)=>-y)
 relation('square','মধ্যপদ 2ab','ll',(x,y)=>2*x*y)
 relation('cubic','3a²b','ql',(x,y)=>3*x*x*y)
 relation('cubic','3ab²','lq',(x,y)=>3*x*y*y)
 for(let i of [1,2])relation('divide',i===1?'দ্বিতীয় অংশ':'তৃতীয় অংশ','sss',(...v)=>120*v[i]/(v[0]+v[1]+v[2]),(j,o,v)=>{let a=v.reduce((s,x,l)=>s+(j===l?0:x),0);return j===i?div(o*a,120-o):o?120*v[i]/o-a:v[i]?none:many})
 for(let i of [-1,1])relation('quad',i===1?'বড় মূল':'ছোট মূল','ss',(b,c)=>(-b+i*sqrt(b*b-4*c))/2,(j,o,[b,c])=>j?-o*(o+b):o?-(c+o*o)/o:c?none:i===1?'সব b ≥ 0':'সব b ≤ 0')
 for(let i of [-1,1])relation('function',i===1?'সর্বোচ্চ f(x)':'সর্বনিম্ন f(x)','-sl',(x,y,z)=>z+i*5*abs(y),(j,o,[x,y,z])=>both((o-z)/5))
 relation('trig unitcircle','cos θ','s',x=>cos(x*R),(j,o,v,k)=>k==='trig'?acos(o)/R:both(acos(o)/R))
 relation('trig unitcircle','tan θ','s',x=>abs(x%180)===90?NaN:tan(x*R),(j,o,v,k)=>k==='trig'?atan(o)/R:[atan(o)/R,atan(o)/R+180])


 relation('mean','মধ্যক','s',x=>Math.max(4,Math.min(6,x)),(j,o)=>o===4?'সব x ≤ 4':o===6?'সব x ≥ 6':o)
 relation('ogive','প্রথম দুই শ্রেণির যোগফল','ll-',(x,y)=>x+y)
 relation('partition','দ্বিতীয় অংশ','ss',(x,y)=>12*y/(x+y),(j,o,[x,y])=>j?div(x*o,12-o):div(y*(12-o),o))
 relation('trials','হেডের সংখ্যা','s',x=>heads[x],catalog)
 relation('trials','টেলের সংখ্যা','s',x=>x-heads[x],catalog)
 relation('toss','সর্বোচ্চ বিন্দুর সময় (s)','-s-s',(t,u,h,g)=>Math.max(0,u)/g,(j,o,[t,u,h,g])=>j===1?(o===0?'আদি বেগ শূন্য বা নিচের দিকে':o*g):div(Math.max(0,u),o))
 relation('toss','আবার শুরুর উচ্চতায় (s)','-s-s',(t,u,h,g)=>u>0?2*u/g:NaN,(j,o,[t,u,h,g])=>j===1?o*g/2:2*u/o)
 relation('toss','ত্বরণ (m/s²)','---l',(t,u,h,g)=>-g)
 relation('fall','পতনের সময় (s)','-s',(t,h)=>sqrt(h/4.9),(j,o)=>4.9*o*o)
 relation('fall','মাটি স্পর্শের দ্রুতি (m/s)','-s',(t,h)=>sqrt(19.6*h),(j,o)=>o*o/19.6)
 relation('toss','মাটি স্পর্শের দ্রুতি (m/s)','-sss',(t,u,h,g)=>Math.hypot(u,sqrt(2*g*h)),(j,o,[t,u,h,g])=>j===1?both(sqrt(o*o-2*g*h)):div(o*o-u*u,2*(j===2?g:h)))
 relation('pendulum','কম্পাঙ্ক (Hz)','s-s',(l,a,g)=>sqrt(g/l)/(2*PI),(j,o,[l,a,g])=>j?l*(2*PI*o)**2:g/(2*PI*o)**2)
 relation('wave','পর্যায়কাল (s)','d--',f=>1/f)
 relation('collision','মোট ভরবেগ (kg·m/s)','ll-',(u,m)=>u*m)
 relation('coil','পাকের অনুপাত N₂/N₁','l',n=>n/100)
 relation('cube','আয়তন','s',x=>x**3,(j,o)=>Math.cbrt(o))
 relation('cube','তলের ক্ষেত্রফল','q',x=>6*x*x)
 relation('square','a²','q-',x=>x*x)
 relation('square','b²','-q',(x,y)=>y*y)
 relation('cubic','a³','s-',x=>x**3,(j,o)=>Math.cbrt(o))
 relation('cubic','b³','-s',(x,y)=>y**3,(j,o)=>Math.cbrt(o))
 relation('logvalue','log₁₀ a','s-',x=>log10(x),(j,o)=>10**o)
 relation('logvalue','log₁₀ b','-s',(x,y)=>log10(y),(j,o)=>10**o)
 function invert(k,v,j,o,r=map[k]){
 const mode=r?.pattern[j]
 if(!'lqds'.includes(mode))return many
 const f=t=>{const z=v.slice();z[j]=t;return r.calc?r.calc(...z):forward(k,z)}
 let ans
 if(mode==='s')ans=r.fn(j,o,v,k)
 else if(mode==='d'){let a=f(1),b=f(2);ans=div(2*(a-b),o-(2*b-a))}
 else if(mode==='l'){let a=f(0),b=f(1);ans=div(o-a,b-a)}
 else {let a=f(0),p=f(1),n=f(-1);ans=roots((p+n)/2-a,(p-n)/2,a-o)}
 let family
 if(r.calc&&k==='unitcircle'&&Array.isArray(ans)){
 const period=r.label.startsWith('cos')?360:180,n=Math.floor(v[0]/period)
 if(period===180)ans=ans.slice(0,1)
 family=ans.map(a=>a.toPrecision(6)+'° + '+period+'°k').join(' অথবা ')+' · k ∈ ℤ'
 ans=ans.flatMap(a=>[0,n,n+1,n-1].map(i=>a+i*period))
 }
 if(typeof ans==='string'&&ans!==many&&ans!==none&&['osc','tangent','sine','unitcircle','soundIO','generator'].includes(k)){
  family=ans
  if(k==='osc'){
   let [t,T,A]=v,a=acos(o/A)/(2*PI),n=Math.floor(t/T)
   ans=[0,1,n,n+1].flatMap(b=>[a,1-a].map(z=>j?t/(b+z):T*(b+z)))
  }else{
   let p=k==='soundIO'?100:360,u=asin(o/(v[1]??1))*p/(2*PI),n=Math.floor(v[j]/p)
   ans=[-1,0,1,n,n-1,n+1].flatMap(b=>(k==='tangent'?[o-90]:[u,p/2-u]).map(a=>b*p+a))
  }
 }else if(typeof ans==='string')return ans
 const valid=[]
 for(let a of [].concat(ans)){
 if(!Number.isFinite(a))continue
 const z=v.slice()
 if(patterns[k]?.[j]==='%'&&a>100&&a-100<1e-12)a=100
 if(integer(k,j)&&near(a,Math.round(a)))a=Math.round(a)
 z[j]=a
 if(domain(k,z)||!near(f(a),o)||valid.some(n=>near(n,a)))continue
 valid.push(a)
 }
 if(family)valid.family=family
 return valid.length?valid:family||none
 }

 const patterns={}
 function rule(names,p){for(let k of names.split(' '))patterns[k]=p}
 // + strictly positive, 0 nonnegative, n natural, i nonnegative integer, k catalog, % fraction in percent
 rule('momentum force ke','.+');rule('ke','0+');rule('distance','00+');rule('acc','..+');rule('motion velocity inertia','0..')
 rule('fall','00');rule('toss','0.0+');rule('pendulum','+.+');rule('gravity eye plane color springL centers','+')
 rule('collision','.++');rule('friction potential normalPressure spring','0+');rule('normalPressure','+0')
 rule('press','0+');rule('pressure air melt conserve cycle half ultrasound buoyant induce mole distill','0')
 rule('wave','++0');rule('osc','0+0');rule('echo','0+');rule('work','.00');rule('critical bend','.+')
 rule('lens curved','+k');rule('charge field','+..');rule('cap','.+');rule('current ohm switchCircuit watts mag','.+');rule('circuit','++k')
 rule('coil','n');rule('motor generator',' .0'.trim());rule('digital','nn');rule('lever','00+');rule('powerW','+0%');rule('specific','0+k');rule('expand','.+.');rule('calor','.++')
 rule('xray isotope','%');rule('mri','%%');rule('ecg boil','+');rule('soundIO','%0');rule('transistor','00');rule('particles','k0');rule('rainbow mapping functional setops trend atom period groups valence covalent','k');rule('filter','kk')
 rule('average','000');rule('vessel','000');rule('diffuse','++');rule('heatwax','0');rule('molecule poly soap nucleus','n');rule('ion hard','ii')
 rule('redox','i');rule('molar','+0');rule('limitChem','00%');rule('balancechem','iii');rule('physical percent','k');rule('acid','ki');rule('equilibrium','00')
 rule('rate','0+');rule('neutral enthalpy','00');rule('ore','0%');rule('brass','%0');rule('salt','0+');rule('hydro','nk')
 rule('decimal union term','k');rule('subsets binomial','i');rule('series geometric infinite','n.');rule('square cubic triangle construct hyp partition rearrange cylinder','++')
 rule('quadrilateral composite','+++');rule('congruence','++0');rule('area center','.+');rule('similar','+');rule('chord','0');rule('height arc','.+');rule('ratio','+++');rule('elevation','0+');rule('divide','000')
 rule('ogive','iii');rule('prob','ii');rule('trials symmetry','n');rule('rootlog','.n');rule('exp','.k');rule('exponential logGraph logvalue','++');rule('realroot rootEq cube','0')
 function integer(k,j){return 'nik'.includes(patterns[k]?.[j]||'_')}
 function domain(k,v){
 for(let i=0;i<v.length;i++){
  const a=v[i],code=patterns[k]?.[i],c=models[k].controls[i]
  if(!Number.isFinite(a))return 'সসীম সংখ্যা প্রয়োজন'
  if(integer(k,i)&&!Number.isSafeInteger(a))return c.label+' · নির্ভুল পূর্ণসংখ্যা প্রয়োজন'
  if(code==='k'&&(a<c.min||a>c.max))return c.label+' · এই বিকল্পটি মডেলে নেই'
  if((code==='+'||code==='n')&&a<=0)return c.label+' · শূন্যের চেয়ে বড় হতে হবে'
  if(['i','0'].includes(code)&&a<0)return c.label+' · ঋণাত্মক হতে পারে না'
  if(code==='%'&&(a<0||a>100))return 'এই অনুপাত ০% থেকে ১০০% হতে হয়'
 }
 const [x,y,z,g]=v
 if(['temp','phase','phasePhysics'].includes(k)&&x< -273.15)return 'পরম শূন্যের নিচে তাপমাত্রা সম্ভব নয়'
 if(['fall','toss'].includes(k)&&forward(k,v)<-1e-10*Math.max(1,k==='fall'?y:z))return 'বস্তুটি এর আগেই মাটিতে পৌঁছেছে'
 if(k==='pendulum'&&abs(y)>15)return 'ক্ষুদ্র কোণের সূত্রটি এখানে নির্ভরযোগ্য নয়'
 if(k==='vessel'&&x<=y)return 'নিমজ্জনের পর পাঠ বাড়তে হবে'
 if(k==='calor'&&(x<0||x>100))return 'এখানে স্বাভাবিক চাপে তরল পানি ধরা হয়েছে'
 if(k==='conserve'&&x>10)return 'মোট শক্তি 98 J · ১ kg বস্তুটি 10 m থেকে পড়ছে'
 if(k==='melt'&&x>334)return '১ kg বরফ গলে গেছে · অতিরিক্ত তাপ এই মডেলের বাইরে'
 if(k==='distill'&&x>95)return '১০০ g দ্রবণে ৫ g লবণ · সর্বোচ্চ ৯৫ g পানি আছে'
 if(k==='rate'&&x>1)return 'প্রারম্ভিক ঘনমাত্রা 1 mol/L · বিক্রিয়ক কমে'
 if(k==='nucleus'&&x<6)return 'কার্বনের প্রোটন সংখ্যা ৬'
 if(k==='hydro'&&x<2)return 'এই বন্ধনে দুটি কার্বন প্রয়োজন'
 if(k==='equilibrium'&&x+y===0||k==='prob'&&x+y===0||k==='divide'&&x+y+z===0||k==='rational'&&!y||k==='slope'&&!x)return 'শূন্য দিয়ে ভাগ করা যায় না'
 if(k==='angles'&&(x<=0||x>=90)||['mirror','critical','bend','fiber','trig','complement'].includes(k)&&(x<0||x>90)||k==='height'&&(x<0||x>=90)||['motor','work','parallel','inscribed'].includes(k)&&(x<0||x>180)||k==='circle'&&(x<0||x>360))return 'এই চিত্রের জন্য কোণটি প্রযোজ্য নয়'
 if(k==='bend'&&sin(x*R)>y)return 'পূর্ণ অভ্যন্তরীণ প্রতিফলন · প্রতিসরিত রশ্মি নেই'
 if(k==='critical'&&y<=1)return 'প্রথম মাধ্যমটি অধিক ঘন হতে হবে'
 if(['lens','curved'].includes(k)&&x===10&&y===1)return 'ফোকাসে বস্তু · সসীম দূরত্বে প্রতিবিম্ব নেই'
 if(k==='bisect'&&x<5||k==='compass'&&x<=5||k==='chord'&&x>10||k==='ct'&&(y<0||y>10))return 'বৃত্তের এই ব্যাসার্ধে নির্মাণ সম্ভব নয়'
 if(k==='construct'&&(x+y<=10||abs(x-y)>=10))return 'ত্রিভুজের বাহুগুলোর শর্ত মেলে না'
 if(k==='symmetry'&&x<3)return 'বহুভুজে অন্তত তিনটি বাহু লাগে'
 if(['logGraph','exponential'].includes(k)&&y===1)return 'লগের ভিত্তি ১ হতে পারে না'
 if(k==='trials'&&x>200)return 'সংরক্ষিত পরীক্ষায় ২০০টি নিক্ষেপের ফল আছে'
 if(k==='boil'&&(x<4.58||x>760))return 'এই অ্যান্টোয়ান সহগগুলো ১–১০০ °C তাপমাত্রার পানির জন্য'
 if(k==='linear'&&y===0)return x===z?many:none
 if(k==='vernier'||k==='screw'){let c=models[k].controls[0];if(x<0||x>c.max||!near(x/c.step,Math.round(x/c.step)))return 'যন্ত্রের বিস্তার বা ক্ষুদ্রতম ভাগের সঙ্গে পাঠ মেলে না'}
 return ''
 }
 return {map,extra,invert,domain,forward,near,integer,patterns}
})()


// Auxiliary laboratory relationships. Sufficient data solve one unknown at a time.
const laboratory=(()=>{
 const none='এই মানে সমাধান নেই',many='একাধিক সমাধান · আরেকটি শর্ত প্রয়োজন'
 const {log,exp,abs,sign}=Math
 function relations(k,i=0,j=0,velocity=0){
  const list=[],add=(name,axes,calc,inverse)=>list.push({name,axes,calc,inverse})
  if(k==='friction'){
   const g=9.8,fr=(f,u,m)=>!velocity&&abs(f)<=u*m*g?-f:-sign(velocity||f)*.8*u*m*g
   add('সর্বোচ্চ স্থিতি ঘর্ষণ (N)','12',(f,u,m)=>u*m*g,(j,o,[f,u,m])=>j===1?o/(m*g):u?o/(u*g):o?none:many)
   for(let [n,name] of ['ঘর্ষণ বল (N)','লব্ধি (N)','ত্বরণ (m/s²)'].entries()){
    add(name,'012',(f,u,m)=>n===0?fr(f,u,m):(f+fr(f,u,m))/(n===2?m:1),(j,o,[f,u,m])=>{
     if(!velocity&&n&&o===0)return j===0?'|F| ≤ '+u*m*g+' N':j===1?'μₛ ≥ '+abs(f)/(m*g):u?'m ≥ '+abs(f)/(u*g)+' kg':f?none:many
     if(!velocity&&!n&&o===-f&&j)return j===1?'μₛ ≥ '+abs(f)/(m*g):u?'m ≥ '+abs(f)/(u*g)+' kg':f?none:many
     if(!n&&!j){
      if(velocity)return equations.near(o,fr(f,u,m))?many:none
      const a=sign(-o)*u*m*g
      if(!u)return o?none:many
      if(equations.near(abs(o),.8*u*m*g))return 'F = '+(-o)+' অথবা '+(o<0?'F > ':'F < ')+a
      return -o
     }
     const d=sign(velocity||(!j?o:f))*.8*g
     if(!j)return o*(n===2?m:1)+d*u*m
     if(j===1)return ((n?f:0)-o*(n===2?m:1))/(d*m)
     const a=n===2?f:n?f-o:-o,b=d*u+(n===2?o:0)
     return b?a/b:a?none:many
    })
   }
  }else if(k==='rate'){
   const c=(i?45000:30000)/8.314,k0=i?.024:.05,K=T=>k0*exp(c*(1/300-1/T)),temp=k=>1/(1/300-log(k/k0)/c)
   add('হার ধ্রুবক k (s⁻¹)','0',K,(j,o)=>temp(o))
   add('অবশিষ্ট A (mol/L)','012',(T,A,t)=>A*exp(-K(T)*t),(j,o,[T,A,t])=>j===1?o*exp(t*K(T)):j===2?log(A/o)/K(T):t?temp(log(A/o)/t):o===A?many:none)
   add('বিক্রিয়ার হার (mol/L/s)','012',(T,A,t)=>K(T)*A*exp(-K(T)*t),(j,o,[T,A,t])=>{
    if(j===1)return o*exp(K(T)*t)/K(T)
    if(j===2)return log(K(T)*A/o)/K(T)
    if(!t)return temp(o/A)
    if(!(o>0))return none
    const goal=log(o)+log(t)-log(A)
    if(goal> -1+1e-12)return none
    const f=x=>log(x)-x-goal,roots=[]
    for(let rising of [true,false]){
     let lo=rising?Math.min(-1,goal-1):0,hi=rising?0:log(2-2*goal)
     for(let n=0;n<90;n++){const m=(lo+hi)/2;if((f(exp(m))<0)===rising)lo=m;else hi=m}
     roots.push(temp(exp((lo+hi)/2)/t))
    }
    return roots
   })
  }else{
   const acid=k==='acid'||k==='neutral',metal=k==='redox',active=metal?i<2-j:acid||!i&&!j,s=metal?1:100
   const amount=(x,y,p)=>active?Math.min(s*x,100*y)*(p/100):0
   function solve(a,o,[x,y,p]){
    if(!active)return o?none:'নিট বিক্রিয়া নেই · মান নির্দিষ্ট নয়'
    if(a===2)return Math.min(s*x,y*100)?o*100/Math.min(s*x,y*100):o?none:many
    if(!p)return o?none:many
    let n=o*100/p,other=a?s*x:100*y,f=a?100:s
    return equations.near(n,other)?'সব মান ≥ '+other/f:n>other?none:n/f
   }
   add(acid?'উৎপন্ন পানি (mmol)':metal?'জমা ধাতু (mmol)':'অধঃক্ষেপ (mmol)','012',amount,solve)
   if(acid){
    add('চূড়ান্ত pH','01',(x,y)=>7-Math.asinh((x-y)/4e-7)/Math.LN10,(j,o,[x,y])=>{
     const d=4e-7*Math.sinh((7-o)*Math.LN10)
     return j?x-d:y+d
    })
   }else{
    if(!metal)add('অধঃক্ষেপ (mg)','012',(...v)=>100.09*amount(...v),(a,o,v)=>solve(a,o/100.09,v))
    for(let h of metal?[1]:[0,1]){
     add(metal?'অবশিষ্ট ধাতব আয়ন (mmol)':h?'অবশিষ্ট CO₃²⁻ (mmol)':'অবশিষ্ট Ca²⁺ (mmol)','012',(...v)=>!metal&&(h?j:i)?0:v[h]*100-amount(...v),(a,o,v)=>{
      if(!metal&&(h?j:i))return o?none:'এই আয়ন দ্রবণে নেই'
      if(a!==h)return solve(a,100*v[h]-o,v)
      const b=h?v[0]*s:v[1]*100,p=active?v[2]/100:0
      if(p===1&&o===0)return '০ থেকে '+b/100+' পর্যন্ত সব মান'
      return o<(1-p)*b?o/(100*(1-p)):(o+b*p)/100
     })
    }
   }
  }
  return list
 }
 function valid(k,v){return v.every(Number.isFinite)&&(k==='friction'?v[1]>=0&&v[2]>0:k==='rate'?v[0]>0&&v[1]>0&&v[2]>=0:v.every(n=>n>=0)&&v[2]<=100)}
 function solve(k,r,v,j,o){
  if(!Number.isFinite(o))return 'সসীম সংখ্যা প্রয়োজন'
  let a=r.inverse(j,o,v)
  if(typeof a==='string')return a
  let out=[]
  for(let n of [].concat(a)){
   let w=v.slice();w[j]=n
   if(valid(k,w)&&equations.near(r.calc(...w),o)&&!out.some(x=>equations.near(x,n)))out.push(n)
  }
  return out.length?out:none
 }
 return {relations,valid,solve}
})()
