// Interactive laboratory extensions. Only curated systems are selectable.
;(()=>{
const el=(tag,cls,parent=root)=>{const n=document.createElement(tag);n.className=cls;parent.append(n);return n}
const fixed=(x,d=3)=>Number.isFinite(x)?(x&&Math.abs(x)<10**(-d)?x.toExponential(3):Number(x.toFixed(d))):'—'
function viewport(parent,kind){
 const box=el('div','workshop',parent),canvas=el('div','glass',box),note=el('small','hint',box)
 let scene,last
 note.textContent='ত্রিমাত্রিক দৃশ্য লোড হচ্ছে…'
 import('./bench.js').then(lib=>{
  scene=lib.make(canvas,kind)
  note.textContent='টেনে বা তীরচিহ্নের কী দিয়ে ঘোরাও। দুবার চাপলে প্রথম দৃশ্য ফিরবে।'
  if(last)scene.update(last)
 }).catch(()=>{canvas.remove();note.textContent='ত্রিমাত্রিক দৃশ্য পাওয়া যায়নি। নিচের চিত্রে পরিবর্তন দেখো।'})
 return {set(data){last=data;scene?.update(data)},reset(){scene?.reset()},box}
}
function control(parent,label,list){
 let l=el('label','',parent);l.append(label)
 if(typeof list[0]==='string'){
  let s=el('select','',l)
  list.forEach((v,i)=>s.add(new Option(v,i)));return s
 }
 let out=el('output','',l),s=el('input','',l)
 s.type='range';s.min=list[0];s.max=list[1];s.step=list[3];s.value=list[2]
 s.addEventListener('input',()=>out.value=s.value);out.value=s.value;return s
}
function panel(host,spec,play,reset){
 const grid=el('div','settings',host),all=spec.map(a=>control(grid,...a)),start=all.map(e=>e.value)
 const tools=el('div','commands',host),go=el('button','',tools),back=el('button','',tools)
 const stopNow=()=>{clearInterval(timer);go.textContent=+timeline.value>=+timeline.max?'আবার চালাও':play;timer=null}
 host.insertBefore(tools,grid)
 let timer,render
 const show=()=>{for(let s of all)if(s.type==='range')s.closest('label').querySelector('output').value=s.value;render(...all.map(s=>+s.value));window.refreshQuantities?.()}
 const timeline=all.at(-1)
 timeline.dataset.tick=timeline.step;timeline.pauseClock=stopNow;go.textContent=play;back.textContent='আগের মান'
 go.onclick=()=>{
  if(timer)return stopNow()
  if(+timeline.value>=+timeline.max){timeline.value=0;show()}
  go.textContent='থামাও'
  timer=setInterval(()=>{timeline.value=+timeline.value+Number(timeline.dataset.tick||timeline.step);show();if(+timeline.value>=+timeline.max)stopNow()},host.classList.contains('drive')?600:120)
 }
 all.forEach(s=>s.oninput=()=>{if(s===timeline||!timer)stopNow();show()})
 back.onclick=()=>{stopNow();all.forEach((s,i)=>s.value=start[i]);reset();go.textContent=play;show()}
 return fn=>{render=fn;show()}
}
const g=id==='galvanic'
if(g||id==='electro'){
 root.replaceChildren()
 document.querySelector('main > p').textContent=g?'দুই ধাতুর জারণ ও বিজারণ থেকে বৈদ্যুতিক শক্তি পাওয়া যায়। লবণসেতু দুই পাত্রে আধানের ভারসাম্য রাখে।':'বাহ্যিক বিদ্যুৎ উৎসের সাহায্যে অ্যানোডের ধাতু দ্রবীভূত হয়। দ্রবণের ধাতব আয়ন ক্যাথোডে ইলেকট্রন নিয়ে জমে।'
 const metals={Zn:[-.76,65.38,'Zn²⁺','ZnSO₄'],Fe:[-.44,55.845,'Fe²⁺','FeSO₄'],Cu:[.34,63.546,'Cu²⁺','CuSO₄'],Ag:[.80,107.868,'Ag⁺','AgNO₃']}
 const combos=g?[['Zn','Cu'],['Fe','Cu'],['Zn','Fe']]:[['Cu','Cu'],['Ag','Ag']]
 const picks=combos.map(([a,b])=>g?a+' / '+metals[a][3]+'  ‖  '+metals[b][3]+' / '+b:a+'  ·  '+metals[a][3]+'  ·  '+a)
 const selector=el('div','',root),app=viewport(root,id),detail=el('div','flow'),result=el('div','readings'),half=el('div','halves')
 const settings=el('div',''),method=el('small','assumption')
 selector.className='electroPick';settings.className='drive'
 const pick=control(selector,'ইলেকট্রোড ও দ্রবণ',picks)
 const bind=panel(settings,[...(g?[['অ্যানোডে প্রাথমিক ঘনমাত্রা (mol/L)',[.05,1,.5,.05]],['ক্যাথোডে প্রাথমিক ঘনমাত্রা (mol/L)',[.05,1,.5,.05]],['বাহ্যিক রোধ (Ω)',[2,50,10,1]]]:[['উৎসের ধ্রুব প্রবাহ (A)',[0,1,.5,.05]]]),['অতিক্রান্ত সময় (s)',[0,600,120,10]]],'সময় এগিয়ে নাও',()=>{pick.value=0;app.reset()})
 pick.oninput=()=>settings.querySelector('input[type=range]').oninput()
 method.textContent=g?'২৫ °C, প্রতি পাত্রে ১ L। E = E° − (0.05916/2) log₁₀([অ্যানোড আয়ন]/[ক্যাথোড আয়ন])। I = E/R। আদর্শ দ্রবণ ও নগণ্য অভ্যন্তরীণ রোধ ধরে পরিবর্তনশীল বিভব থেকে সংখ্যাগত সমাকলন। ধাতুর পুরুত্বের পরিবর্তন বড় করে দেখানো।':'আদর্শ ধাতু স্থানান্তর। Q = It, n = Q/(zF), m = nM। F ≈ 96485 C/mol। একই ধাতুর দুই পাত, পর্যাপ্ত আয়ন ও ১০০% প্রবাহ দক্ষতা ধরা হয়েছে। উৎসের ভোল্টেজ নির্ণয় করা হয়নি। পুরুত্বের পরিবর্তন বড় করে দেখানো।'
 bind((u,v,w,time)=>{
  let [a,b]=combos[+pick.value],A=metals[a],B=metals[b],z=a==='Ag'?1:2,t=g?time:v
  let q=0,E=0,I=u
  if(g){
   const data=discharge.system(+pick.value,u,v).state(w,t)
   root.classList.toggle('outOfCell',!data.length)
   if(!data.length){
    detail.textContent='এই মেরুত্ব বা সময়ে নির্ভরযোগ্য ফল নেই।'
    result.textContent=half.textContent='';return
   }
   q=data[2];E=data[6];I=data[7]
  }else q=I*t
  if(!Number.isFinite(q)){detail.textContent='গণনার নির্ভুলতা অতিক্রান্ত';result.textContent=half.textContent='';return}
  const n=q/(96485*z),f=Math.sqrt(Math.min(1,q/(g?350:600))),e=z===2?'2e⁻':'e⁻',anion=a==='Ag'?'NO₃⁻':'SO₄²⁻'
  const left=(g?'− ':'+ ')+a,right=(g?'+ ':'− ')+b
  app.set({a,b,f,I,t:I?t:0,g})
  detail.innerHTML=cellScene({g,a,b,A,B,z,I,t,f,w,anion})
  result.innerHTML=(g?'<b>'+E.toFixed(4)+' V</b>':'')+'<b>'+fixed(I,4)+' A</b><b>'+t+' s</b><b>'+fixed(q)+' C</b><b>'+fixed(n*1000,5)+' mmol '+b+'</b>'
  half.innerHTML='<div>অ্যানোড '+left+'<b>'+a+'(s) → '+A[2]+' + '+e+'</b>ভর কমেছে '+fixed(n*A[1]*1000,4)+' mg'+(g?' · '+fixed(u+n,6)+' mol/L':'')+'</div><div>ক্যাথোড '+right+'<b>'+B[2]+' + '+e+' → '+b+'(s)</b>ভর বেড়েছে '+fixed(n*B[1]*1000,4)+' mg'+(g?' · '+fixed(v-n,6)+' mol/L':'')+'</div>'
  if(!I)result.innerHTML+='প্রবাহ বন্ধ · তীরগুলো প্রবাহ চালু থাকলে দিক বোঝায়'
 })
 // Keep the experiment controls within reach before the assumptions.
 detail.after(settings)
 const legend=el('small','assumption',root)
 legend.textContent=(g?'NaNO₃ লবণসেতুর আয়ন শুধু আধানের ভারসাম্য রাখে। ':'')+'অ্যানোডে ধাতু আয়ন হয়, ক্যাথোডে ধাতব আয়ন ইলেকট্রন নিয়ে জমে। দাগ ও বিন্দু প্রতীকী। তারে সবুজ বিন্দু ইলেকট্রন। দ্রবণে সবুজ ধনায়ন, হলুদ ঋণায়ন। বিন্দুর গতি প্রতীকী। '+(g?'লবণসেতু দিয়ে আয়ন চলে, ইলেকট্রন চলে বাইরের তারে।':'অ্যানোড থেকে ইলেকট্রন উৎসের ধনাত্মক প্রান্তে যায়। ঋণাত্মক প্রান্ত ক্যাথোডে ইলেকট্রন দেয়।')
 detail.after(legend)
 const timer=settings.querySelectorAll('input')[settings.querySelectorAll('input').length-1]
 const duration=el('button','duration',settings.querySelector('.commands'))
 duration.textContent='সময় + 600 s'
 duration.onclick=()=>{timer.max=+timer.max+600;duration.textContent='সময় + 600 s';timer.oninput()}
 settings.querySelector('.commands button:nth-child(2)').addEventListener('click',()=>{timer.max=600;duration.disabled=false;duration.textContent='সময় + 600 s'})
 settings.querySelector('.commands').insertBefore(duration,settings.querySelector('.commands button:nth-child(2)'))
 const scrub=e=>{const b=detail.getBoundingClientRect();timer.value=(e.clientX-b.left)/b.width*timer.max;timer.oninput()}
 detail.style.touchAction='pan-y'
 detail.onpointerdown=e=>{detail.setPointerCapture(e.pointerId);scrub(e)}
 detail.onpointermove=e=>{if(detail.hasPointerCapture(e.pointerId))scrub(e)}
 return
}

const neutral=id==='neutral',redox=id==='redox',rate=id==='rate'
if([ 'physical','neutral','redox','rate','limitChem','hard','acid','balancechem'].includes(id)){
 const extra=el('section','experiment')
 root.prepend(extra)
 const heading=el('h2','',extra)
 heading.textContent=rate?'তাপমাত্রা ও বিক্রিয়ার হার':redox?'ধাতুর প্রতিস্থাপন':neutral||id==='acid'?'এসিড ও ক্ষার মেশানো':'দ্রবণ মিশিয়ে অধঃক্ষেপ দেখা'
 const acid=neutral||id==='acid'
 const specs=rate?[['বিক্রিয়া',['A → B','A → C']],['তাপমাত্রা (K)',[280,320,300,1]],['প্রাথমিক ঘনমাত্রা (mol/L)',[.1,1,.5,.1]],['সময় (s)',[0,60,10,1]]]:
 [[redox?'ধাতু':acid?'এসিড':'প্রথম দ্রবণ',redox?['Zn','Fe','Cu']:acid?['HCl','HNO₃']:['CaCl₂','NaCl']],
 [redox?'দ্রবণ':acid?'ক্ষার':'দ্বিতীয় দ্রবণ',redox?['CuSO₄','FeSO₄','ZnSO₄']:acid?['NaOH','KOH']:['Na₂CO₃','KNO₃']],
 [redox?'ধাতুর পরিমাণ (mmol)':'প্রথম ঘনমাত্রা (mol/L)',redox?[0,15,6,.5]:[.01,.15,.1,.01]],['দ্বিতীয় ঘনমাত্রা (mol/L)',[.01,.15,.1,.01]],['বিক্রিয়ার অগ্রগতি (%)',[0,100,100,2]]]
 const picture=el('div','flow',extra),state=el('div','summary',extra)
 const bind=panel(extra,specs,rate?'চালাও':'পরিবর্তন দেখো',()=>{})
 el('small','assumption',extra).textContent=rate?'কাল্পনিক প্রথম ক্রমের মডেল। k = k₃₀₀ exp[(Eₐ/R)(1/300 − 1/T)]। অণুর সংখ্যা প্রতীকী।':redox?'১০০ mL দ্রবণ। সক্রিয়তার ক্রম Zn > Fe > Cu। পার্শ্ববিক্রিয়া বাদ। অগ্রগতি সময় নয়।':'প্রতি দ্রবণ ১০০ mL। সম্পূর্ণ আয়নন, অপরিবর্তিত মোট আয়তন ও ২৫ °C ধরে হিসাব। অগ্রগতি চূড়ান্ত পরিবর্তনের অংশ, সময় নয়।'
 bind((i,j,x,y,p)=>{
  let thickness=36,eq,obs,amount,progress,fill='#527798',solid='',L='',R='',metal=''
  if(rate){
   const e=i?45000:30000,k=(i?.024:.05)*Math.exp(e/8.314*(1/300-1/j)),a=x*Math.exp(-k*y)
   progress=1-a/x;eq='A → '+(i?'C':'B')+' · Eₐ = '+e/1000+' kJ/mol'
   obs='অবশিষ্ট A = '+fixed(a,5)+' mol/L · k = '+fixed(k,5)+' s⁻¹'
   amount='হার '+fixed(k*a,6)+' mol/(L·s)';L='A';R=i?'C':'B'
  }else{
   const first=redox?x:100*x,second=100*y
   progress=p/100
   let n=Math.min(first,second)*progress
   if(redox){
    const a=['Zn','Fe','Cu'][i],b=['Cu','Fe','Zn'][j],active=i<2-j
    L=a;R=b+'SO₄';metal=a
    if(!active)n=0
    if(!first)metal='';else thickness=36*(1-n/first)
    eq=!first?'বিক্রিয়া হয়নি':active?a+' + '+R+' → '+a+'SO₄ + '+b:'প্রতিস্থাপন হয় না'
    obs=!first?'ধাতু নেই, প্রতিস্থাপন হয়নি':active?b+' জমে · '+a+' দ্রবীভূত হয়':'ধাতু একই বা কম সক্রিয়'
    amount=b+' জমেছে '+fixed(n)+' mmol · অবশিষ্ট '+b+'²⁺ '+fixed(second-n)+' mmol'
    solid=b==='Cu'?'#fa9958':'#9baab7'
    fill=['#158cd2','#70a08d','#66829b'][j]
    if(n>=second-1e-9)fill=i===1?'#70a08d':'#66829b'
   }else if(acid){
    const a=i?'NO₃':'Cl',b=j?'K':'Na'
    L='H'+a;R=b+'OH';eq=L+' + '+R+' → '+b+a+' + H₂O'
    const d=(first-second)/200,ph=7-Math.asinh((x-y)/4e-7)/Math.LN10
    obs='উৎপন্ন পানি '+fixed(n)+' mmol · চূড়ান্ত pH '+fixed(ph,2)
    amount='শেষে '+(ph===7?'নিরপেক্ষ':ph<7?'অম্লীয়':'ক্ষারীয়')+' · নির্দেশকের আনুমানিক রং'
    if(p===100)fill=ph===7?'#21b77e':ph<7?'#e45862':'#7b68dd'
   }else{
    L=i?'NaCl':'CaCl₂';R=j?'KNO₃':'Na₂CO₃'
    if(i||j)n=0
    eq=i||j?'নিট আয়নিক বিক্রিয়া নেই':'CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl'
    solid=white;obs=i||j?'সব আয়ন দ্রবণেই থাকে':'সাদা ক্যালসিয়াম কার্বনেট তলায় জমে'
    amount='অধঃক্ষেপ '+fixed(n)+' mmol · '+fixed(100.09*n)+' mg'
   }
   progress=n/Math.max(15,first,second)
  }
  picture.innerHTML='<svg viewBox="0 0 600 255">'+text(109,43,L,aqua,24)+text(491,43,R,gold,24)+arrow(102,67,183,114)+arrow(498,67,417,114)+rect(171,103,258,119,fill,10)+line(168,50,168,225)+line(432,50,432,225)+line(168,225,432,225)+(metal?rect(215,50,thickness,149,metal==='Cu'?'#ea955f':'#bdccda'):'')+(solid?repeat(Math.round(100*progress),k=>dot(redox?211+(thickness+7)*(k%2):183+(k*53)%234,redox?110+(k*23)%88:215-6*Math.floor(k/20),4,solid)):repeat(rate?round(x*40):40,k=>dot(188+k%10*25,122+Math.floor(k/10)*26,6,k<(rate?round(x*40):40)*progress?gold:aqua)))+'</svg>'
  state.innerHTML='<b>'+eq+'</b>'+obs+'<br>'+amount
  if(!rate&&!acid&&!redox&&!i&&!j){
   const n=Math.min(x,y)*100*p/100
   state.innerHTML+='<br>অবশিষ্ট Ca²⁺ '+fixed(100*x-n)+' mmol · CO₃²⁻ '+fixed(100*y-n)+' mmol'
  }
  if(rate||acid)state.innerHTML+='<br>হলুদ বিন্দু '+(rate?'উৎপাদ, সবুজ বিন্দু অবশিষ্ট A।':'উৎপন্ন পানির আপেক্ষিক পরিমাণ দেখায়।')
 })
 const pair=el('div','pair',extra)
 for(let select of extra.querySelectorAll('select'))pair.append(select.closest('label'))
 picture.before(pair)
 const progress=extra.querySelector('input:last-of-type')
 const ranges=extra.querySelectorAll('input')
 const slide=e=>{const r=picture.getBoundingClientRect(),s=ranges[ranges.length-1];s.value=(e.clientX-r.left)/r.width*s.max;s.oninput()}
 picture.style.touchAction='pan-y'
 picture.onpointerdown=e=>{picture.setPointerCapture(e.pointerId);slide(e)}
 picture.onpointermove=e=>{if(picture.hasPointerCapture(e.pointerId))slide(e)}
 el('h3','',extra).textContent='মূল মডেল'
}
const notes={
 toss:'বলটির ত্রিমাত্রিক দৃশ্য। ওপরের দাগ সর্বোচ্চ উচ্চতা দেখায়।',
 hydro:'কালো কার্বন, সাদা হাইড্রোজেন। দণ্ডের সংখ্যা বন্ধনের ক্রম। বন্ধন কোণ প্রতীকী।',
 collision:'প্রথম গাড়ি ৫ m পেরিয়ে দ্বিতীয়টিকে ধাক্কা দেয়। এরপর গাড়ি দুটি একসঙ্গে চলে।',
 cubic:'আটটি খণ্ড ঘুরিয়ে দেখো। সবুজ a³, নীল 3a²b, হলুদ 3ab² ও কমলা b³।',
 chord:'সবুজ জ্যা কেন্দ্র থেকে দূরে সরলে ছোট হয়। সোনালি রেখা লম্ব দূরত্ব।',
 height:'সোনালি রেখা দৃষ্টিরেখা, সবুজ অংশ ছায়া।',elevation:'চূড়া ও পর্যবেক্ষকের সংযোগ রেখা সোনালি।',
 addvec:'সবুজ ও সোনালি ভেক্টর পরপর বসালে লাল রেখা লব্ধি দেখায়।',
 cylinder:'সোনালি রেখা ব্যাসার্ধ, সবুজ রেখা উচ্চতা। মাপ বদলালে দৃশ্যের স্কেলও বদলায়।',
 fall:'মেঝে থেকে বলের উচ্চতা। দাগের ব্যবধান প্রাথমিক উচ্চতার এক দশমাংশ।',conserve:'বল নামলে বিভব শক্তি কমে, গতিশক্তি বাড়ে।',spring:'ভার বাড়লে প্রসারণ বাড়ে।',osc:'সময় বাড়িয়ে সাম্যাবস্থার দুই পাশে সরণ দেখো।',buoyant:'পানির চেয়ে বেশি ঘন হলে ঘনক ডুবে তলায় পৌঁছায়।',pressure:'সোনালি বিন্দুর গভীরতায় পানির চাপ দেখো।',
 vessel:'বাঁয়ে প্রথম পাঠ, ডানে সম্পূর্ণ নিমজ্জনের পরের পাঠ।',molar:'বিন্দুগুলো দ্রবের আপেক্ষিক পরিমাণ বোঝায়।',salt:'সাদা বিন্দু দ্রবীভূত লবণের প্রতীক।',average:'তিনটি সময়ের স্তম্ভে সাদা বৃত্ত গড় দেখায়।',
 elbow:'লাল অংশ পেশি, হলুদ অংশ সন্ধি।',thorax:'শ্বাস নিলে মধ্যচ্ছদা চ্যাপ্টা হয় এবং ফুসফুস প্রসারিত হয়।',dna:'ডিএনএর দ্বিসূত্রক প্যাঁচের ছোট অংশ। বিবর্ধন বাড়ালে কম জোড়া ক্ষারক দেখা যায়।',
 covalent:'H₂, O₂ ও N₂ মডেলে একটি দণ্ড এক জোড়া ভাগ করা ইলেকট্রন।',molecule:'লাল অক্সিজেন ও সাদা হাইড্রোজেন। পানির বন্ধন কোণ প্রায় ১০৪.৫°।',soap:'জলপ্রিয় মাথা বাইরে, তেলপ্রিয় লেজ ভেতরে।',brass:'১০০টি ঘর ভরের ভাগ দেখায়। তামা কমলা, দস্তা ধূসর।',ore:'মরচে রং আকরিকের Fe₂O₃-এর ভরভাগ দেখায়।',
}
for(let key of ['period','atom','groups','trend'])notes[key]='শক্তিস্তরের প্রতীকী বিন্যাস। সবচেয়ে বাইরের বৃত্তে যোজ্যতা ইলেকট্রন দেখো।'
for(let key of ['phase','phasePhysics','diffuse','metal'])notes[key]=key==='metal'?'মুক্ত ইলেকট্রনের গড় গতি ক্ষেত্রের বিপরীতে।':key==='diffuse'?'একই তাপমাত্রায় হালকা গ্যাসের কণার গড় দ্রুতি বেশি।':'১ atm চাপে পানির কণার প্রতীকী গতি। দশা পরিবর্তনের সীমানায় একটি দশা দেখানো।'
for(let key of ['unitcircle','radian','circle','arc'])notes[key]='সবুজ চাপে কোণ বাড়ার প্রভাব দেখো। এখানে ব্যাসার্ধ একক ধরে দেখানো।'
for(let key of ['hyp','triangle','vector','slope'])notes[key]='সবুজ অনুভূমিক বাহু, সোনালি উল্লম্ব বাহু, লাল অতিভুজ।'
const spatial='echo ultrasound pendulum current ohm switchCircuit circuit watts coil net force work mole square ratio prob'.split(' ')
if(spatial.includes(id)){
 root.classList.add('spatial')
 notes[id]=({echo:'শব্দ দেয়ালে প্রতিফলিত হয়ে উৎসে ফেরে।',ultrasound:'প্রতিফলিত স্পন্দন প্রোবে ফিরে আসে।',pendulum:'চালালে একই সময়ে গোলকের অবস্থান বদলায়।',coil:'পাকের ঘনত্ব প্রতীকী। দুই কাঁটা পরিবর্তী বিভব দেখায়।',square:'চার অংশ জুড়ে একটি বর্গ।',ratio:'সমান রঙের খণ্ডগুলোর অনুপাত তুলনা করো।',prob:'লাল ও নীল বলের অনুপাত দেখো।',mole:'প্রতীকী নমুনায় লাল অক্সিজেন ও সাদা হাইড্রোজেন।',net:'সাদা তীর লব্ধি বল।',force:'সাদা তীর লব্ধি বল।',work:'বল ও সরণের মধ্যবর্তী কোণ।'})[id]||'আলোকিত কণা তারে ইলেকট্রনের দিক দেখায়।'
}
if(notes[id]){
 const holder=el('div','model3');$('.stage').before(holder)
 if(['current','ohm','switchCircuit','circuit','watts'].includes(id))notes[id]='নীল কণা ইলেকট্রন · লাল প্রান্ত ধনাত্মক।'
 el('div','guide',holder).textContent=notes[id]
 const scene=viewport(holder,id==='toss'?'fall':id)
 let t=0,clock
 if(id==='collision'){
  const action=el('div','',holder)
  const launch=panel(action,[['ঘটনার ধাপ (%)',[0,100,0,2]]],'সংঘর্ষ দেখো',()=>scene.reset())
  const label=el('div','guide',holder)
  launch(step=>{t=step;updateCollision();draw()})
  function updateCollision(){
   const [speed,mass,target]=values,time=speed?t/10/speed:0
   label.textContent=speed?'সময় '+fixed(time)+' s · '+(t<50?'সংঘর্ষের আগে':'যৌথ বেগ '+fixed(speed*mass/(mass+target))+' m/s'):'দুটি গাড়িই স্থির।'
   root.dataset.impact=t;scene.set({values,t:time})
  }
  render3D=updateCollision
 }
 if(id!=='collision')render3D=()=>{if((spatial.includes(id)||!root.classList.contains('scaled'))&&!root.classList.contains('badMain'))scene.set({values,t,time:elapsed,connected:closedLoop})}
 if(id==='toss'){
  root.append(holder)
  render3D=()=>{const {top,Y}=flight(...values);scene.set({values:[Math.sqrt(Math.max(0,(top||1)-Y)/4.9),top||1],t:0})}
 }
 if(['phase','phasePhysics','diffuse','metal'].includes(id)){
  const button=el('button','particle',holder)
  const pause=()=>{clearInterval(clock);clock=null;button.textContent='কণার গতি দেখো'}
  pause();button.onclick=()=>{if(clock)return pause();button.textContent='থামাও';clock=setInterval(()=>{t+=.08;render3D()},80)}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
  render3D.reset=()=>{pause();t=0;scene.reset()}
 }else render3D.reset=()=>{scene.reset();holder.querySelector('.commands button:last-child')?.click()}
 render3D()
}
})()

// Accessible diagram magnifier and individual slider steps for every lesson.
;(()=>{
 for(const s of root.querySelectorAll('input[type=range]')){
  const parent=s.parentElement,out=parent.querySelector('output'),row=document.createElement('div')
  row.className='stepper';s.after(row)
  const name=parent.firstChild.textContent
  s.setAttribute('aria-label',name)
  for(const d of [-1,1]){
   let b=document.createElement('button');b.type='button';b.textContent=d===1?'+':'−';b.setAttribute('aria-label',name+(d===1?' বাড়াও':' কমাও'))
   b.onclick=e=>{e.preventDefault();const jump=Math.max(1,Math.round(+(s.dataset.coarse||s.step)/+s.step));if(d===1)s.stepUp(jump);else s.stepDown(jump);if(out)out.value=s.value;s.dispatchEvent(new Event('input',{bubbles:true}))}
   row.append(b);if(d===-1)row.append(s)
  }
  if(out) s.addEventListener('input',()=>out.value=s.value)
 }
 for(let box of root.querySelectorAll('.stage,.flow')){
  let button=document.createElement('button');button.textContent='চিত্র বড় করে দেখো';button.className='zoom';box.after(button)
  button.onclick=()=>{
   const dlg=document.createElement('dialog')
   dlg.innerHTML='<div class="scroll" tabindex="0"></div><small></small> <button>বন্ধ করো</button>'
   const marker=document.createComment('scene')
   box.before(marker);dlg.firstChild.append(box)
   document.body.append(dlg);dlg.querySelector('button').onclick=()=>dlg.close()
   dlg.onclose=()=>{marker.replaceWith(box);dlg.remove()};dlg.showModal()
  }
 }
})()
