// Written numbers are the authority. Range inputs are optional gesture surfaces.
;(()=>{
const E=equations,M=E.map[id],fields=[],main=[],signed='০১২৩৪৫৬৭৮৯'
const node=(tag,cls,p,t)=>{let e=document.createElement(tag);e.className=cls;if(t!=null)e.textContent=t;if(p)p.append(e);return e}
const pretty=n=>Number.isFinite(n)?String(+n.toPrecision(12)):'—'
const exact=n=>String(n)
const parse=s=>{
 s=s.trim().replace(/[০-৯]/g,c=>signed.indexOf(c)).replace(/[−–]/g,'-').replace(/[٫,]/g,'.')
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s)||!Number.isFinite(+s)||(+s===0&&/[1-9]/.test(s.split(/e/i)[0])))return NaN
 return +s
}
let target=-1,requested,chooser,answerField,updating=false,branch=null,err='',invalid=false
let active=M,formula
const calculate=()=>active?.calc?active.calc(...values):E.forward(id,values)
const primary=$('.values'),status=node('div','solveNote'),alternatives=node('div','choices alternatives')
if(primary){primary.after(status);status.after(alternatives)}
const updateSlider=(s,n)=>{
 if(!Number.isFinite(n)||s.tagName!=='INPUT')return
 if(n<+s.min)s.min=n
 if(n>+s.max)s.max=n
 if(!Number.isInteger((n-Number(s.min))/Number(s.step)))s.step='any'
 s.value=n
}
function mount(source,index,titleOverride){
 const j=source?inputs.indexOf(source):-1,zero=source?.tagName==='SELECT'
 const l=source?.closest('label'),group=node('div','quantity'),head=node('div','entry-head',group)
 const title=titleOverride||(zero?'শূন্য ত্রুটি (mm)':source.getAttribute('aria-label')||l.firstChild.textContent.trim())
 const label=node('label','entry-label',head,title),area=node('div','number-pad',head)
 const sign=node('button','sign',area,'±'),input=node('input','typed',area)
 sign.type='button';sign.setAttribute('aria-label',title+' · চিহ্ন বদলাও')
 input.id='qty-'+index;label.htmlFor=input.id;input.type='text';input.inputMode='decimal';input.enterKeyHint='done';input.autocomplete='off';input.setAttribute('aria-label',title)
 const issue=node('small','problem',group);issue.id='err-'+index;issue.setAttribute('role','status');input.setAttribute('aria-describedby',issue.id)
 const factor=zero?(id==='screw'?.01:.1):1
 const record={source,j,zero,factor,title,input,sign,issue,group,raw:null,error:'',unitStep:+source?.step||factor}
 fields.push(record)
 if(l){
  l.before(group);l.firstChild.textContent='';l.classList.add('adjust');group.append(l)
  if(zero)l.hidden=true
  else{
   let out=l.querySelector('output');if(out)out.hidden=true
   source.setAttribute('aria-label',title+' · স্লাইডার')
   l.querySelectorAll('button').forEach((b,i)=>{b.onclick=e=>{e.preventDefault();let a=read(record)+(i?1:-1)*record.unitStep;input.value=pretty(a);edit(record)}})
  }
  input.value=exact(j>=0?values[j]:+source.value*factor)
  if(j>=0)main[j]=record
  source.addEventListener('input',()=>{record.raw=null;warn(record,'');input.value=exact(read(record));if(j<0)syncAux(record)})
 }
 sign.onpointerdown=e=>e.preventDefault()
 sign.onclick=()=>{input.value=input.value.startsWith('-')?input.value.slice(1):'-'+input.value.replace(/^\+/,'');input.focus();edit(record)}
 input.onfocus=()=>{if(j>=0||!source)stop();source?.pauseClock?.();input.select()}
 input.oninput=()=>edit(record)
 input.onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();input.blur()}
  if(e.key==='Escape'){record.raw=null;input.value=exact(read(record));edit(record);input.blur()}
  if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();input.value=pretty(parse(input.value)+(e.key==='ArrowUp'?1:-1)*record.unitStep);edit(record)}
 }
 return record
}
function read(r){return r===answerField?requested:r.j>=0?values[r.j]:+r.source.value*r.factor}
function warn(r,msg){r.error=msg;r.issue.textContent=msg;r.input.setAttribute('aria-invalid',String(!!msg));r.input.setCustomValidity(msg)}
function syncAux(r){
 const host=r.source.closest('.experiment,.push,.drive,.rack,.workshop')||root
 const failed=fields.some(f=>f.source&&host.contains(f.source)&&f.error)
 host.classList.toggle('badAux',failed)
 if(host.matches('.drive,.rack'))root.classList.toggle('badMain',failed)
}
function edit(r){
 if(r.input.readOnly)return
 const n=parse(r.input.value),s=r.source
 branch=null;r.raw=r.input.value
 warn(r,Number.isFinite(n)?'':'সসীম সংখ্যা লেখো · যেমন −2.5 বা 1e3')
 if(r===answerField||r.j>=0){
  stop();if(r===answerField)requested=n
  else if(Number.isFinite(n)){values[r.j]=n;if(id==='pendulum')elapsed=0;if(v==='prob')resetDraws()}
  draw();return
 }
 if(!r.error){
  let a=n/r.factor
  if(r.zero){
   if(!E.near(a,Math.round(a))||abs(a)>3)warn(r,'এই যন্ত্রে শূন্য বিচ্যুতি ক্ষুদ্রতম ভাগের সর্বোচ্চ তিন গুণ')
   else s.value=String(Math.round(a))
  }else{
   const push=s.closest('.push'),drive=s.closest('.drive'),test=s.closest('.experiment')
   const list=[...(push||drive||test||s.parentElement).querySelectorAll('input[type=range]')],p=list.indexOf(s)
   if(push&&(p===2?n<=0:p===1&&n<0))warn(r,p===2?'ভর ধনাত্মক হতে হবে':'ঘর্ষণ গুণাঙ্ক ঋণাত্মক হয় না')
   if(!push&&n<0)warn(r,'এখানে ঋণাত্মক মান প্রযোজ্য নয়')
   if((s.closest('.workshop')||test&&id!=='rate'&&p===2)&&n>100)warn(r,'অগ্রগতি ১০০% অতিক্রম করতে পারে না')
   if((id==='galvanic'&&p<3||test&&id==='rate'&&p<2)&&n===0)warn(r,'ধনাত্মক মান প্রয়োজন')
   if(!r.error){updateSlider(s,n);if(+s.value!==n){s.step='any';s.value=n}}
  }
  if(!r.error){updating=true;try{s.oninput?.()}finally{updating=false}}
 }
 syncAux(r)
}
root.querySelectorAll('input[type=range],select[aria-label="শূন্য ত্রুটি"]').forEach((n,i)=>mount(n,i))
const numericNames={echo:'দূরত্ব d (m)',wave:'তরঙ্গের দ্রুতি v (m/s)',pendulum:'পর্যায়কাল T (s)',acc:'ত্বরণ a (m/s²)',motion:'সরণ s (m)',toss:'উচ্চতা y (m)',fall:'উচ্চতা (m)',prob:'সম্ভাবনা P',circuit:'তুল্য রোধ (Ω)',ohm:'প্রবাহ I (A)',current:'প্রবাহ I (A)',force:'ত্বরণ a (m/s²)',ke:'গতিশক্তি (J)',charge:'বল F (N)'}
if(primary&&M&&main.length&&/[lds q]/.test(M.pattern)){
 const box=node('section','solveBox')
 main[0].group.before(box)
 const cap=node('label','solveLabel',box,'নির্ণয় করো')
 chooser=node('select','unknown',cap)
 const name=numericNames[id]||m.formula.split('=')[0].trim()+(m.unit?' ('+m.unit+')':'')
 chooser.add(new Option(name,'-1'))
 for(let i=0;i<main.length;i++)if('lsdq'.includes(M.pattern[i]))chooser.add(new Option(main[i].title,i))
 answerField=mount(null,'result',name);box.append(answerField.group)
 if(E.extra[id]){
  formula=node('select','relationship',box)
  formula.setAttribute('aria-label','সম্পর্ক বেছে নাও')
  formula.add(new Option('মূল · '+name,'0'))
  E.extra[id].forEach((r,i)=>formula.add(new Option(r.label,i+1)))
  box.prepend(formula)
  formula.onchange=()=>{
   active=E.extra[id][+formula.value-1]||M
   const label=active.label||name
   chooser.replaceChildren(new Option(label,'-1'))
   main.forEach((r,i)=>{if('lsdq'.includes(active.pattern[i]))chooser.add(new Option(r.title,i))})
   answerField.group.querySelector('label').textContent=label
   answerField.input.setAttribute('aria-label',label)
   target=-1;chooser.onchange()
  }
 }
 chooser.onchange=()=>{
  stop();branch=null
  if(target===-1){requested=calculate();answerField.raw=null;if(!Number.isFinite(requested))answerField.input.value=''}
  target=+chooser.value
  for(let r of [...main,answerField]){
   let locked=r.j===target
   r.input.readOnly=locked;r.sign.hidden=locked;r.group.classList.toggle('dependent',locked)
   if(locked){warn(r,'');r.raw=null}
   if(r.source)r.source.closest('label').hidden=locked
  }
  root.classList.toggle('solving',target>=0)
  draw()
 }
}
function sync(force=false){
 if(updating)return
 for(let r of fields){
  if(force){r.raw=null;warn(r,'');if(r.source)syncAux(r)}
  if(r.error)continue
  const n=read(r)
  if(r.raw!==null&&parse(r.raw)===n)continue
  r.raw=null;r.input.value=Number.isFinite(n)?exact(n):''
 }
}
window.refreshQuantities=sync
if(primary){
 const original=draw
 function showIssue(msg){
  err=msg;stop();root.classList.add('badMain');status.textContent=msg
  if(answerField){const f=target===-1?answerField:main[target];f.input.value=''}
 }
 function repaint(){
  err='';alternatives.replaceChildren();status.textContent=''
  root.classList.remove('badMain','scaled')
  if(main.some(r=>r?.error)||answerField?.error)return showIssue('সম্পূর্ণ সসীম সংখ্যা প্রয়োজন')
  if(target!==-1){
   let ans=E.invert(id,values,target,requested,active)
   if(typeof ans==='string')return showIssue(ans)
   if(ans.family||ans.length>1){
    for(let n of ans){let b=node('button','',alternatives,pretty(n));b.onclick=()=>{branch=n;draw()}}
    if(!ans.includes(branch))return showIssue((ans.family||'একাধিক সমাধান')+' · দৃশ্যের জন্য একটি মান বেছে নাও')
   }
   if(ans.family)status.textContent=ans.family
   values[target]=ans.length===1?ans[0]:branch
  }
  let issue=E.domain(id,values)
  if(issue)return showIssue(issue)
  if(['vernier','screw'].includes(id)&&values[0]<+inputs[0].min)return showIssue('নমুনার চেয়ে কম ফাঁক সম্ভব নয়')
  let a=E.forward(id,values)
  if(!Number.isFinite(a))return showIssue('সসীম বাস্তব ফল পাওয়া যায়নি')
  if(target===-1)requested=active?.calc?calculate():a
  if(!Number.isFinite(requested)&&active?.calc)status.textContent='এই সম্পর্কে সসীম বাস্তব ফল নেই'
  for(let j=0;j<values.length;j++)updateSlider(inputs[j],values[j])
  let outside=values.some((x,i)=>(x<c[i].min||x>c[i].max)&&!(continuous&&i===(id==='wave'?2:0)))||Math.abs(a)>1e10
  if(id==='motion'||id==='velocity')outside=outside||values[0]>1e4
  if(id==='wave'&&Math.abs(values[2])>1e8)outside=true
  if(id==='toss'&&values[0]===flight(...values).end)a=0
  if(id==='fall'&&values[0]===limit())a=0
  if(target===-1)requested=active?.calc?calculate():a
  root.classList.toggle('wide3',root.classList.contains('spatial')&&values.every(n=>Math.abs(n)<=1e6)&&Math.abs(a)<1e9)
  if(chartMode&&!outside){original();sync();return}
  if(outside||id==='echo'||id==='ultrasound'){
   root.classList.add('scaled')
   if(root.classList.contains('wide3'))render3D?.(values,elapsed)
   const picture=wideScene(id,values,a)
   if(/NaN|Infinity|undefined/.test(picture))return showIssue('এই মাপে দৃশ্যের নির্ভুলতা অতিক্রান্ত')
   svg.innerHTML=picture
   primary.querySelector('span').textContent=m.formula
   primary.querySelector('b').textContent=pretty(a)+' '+m.unit
   if(id==='toss')tossPaint?.()
   if(!closedLoop&&switches.includes(id)&&id!=='circuit')primary.querySelector('b').textContent=id==='watts'?'0 W':'0 A'
  }else{
   original()
   if((Math.abs(a)<1e-4&&a!==0||Math.abs(a)>1e6)&&answerField)primary.querySelector('b').textContent=pretty(a)+' '+m.unit
  }
  if(!closedLoop&&switches.includes(id)&&answerField&&id!=='circuit')status.textContent='সমীকরণটি বন্ধ বর্তনীর জন্য · এখন সুইচ খোলা'
  sync()
 }
 draw=()=>{try{repaint()}catch(e){showIssue('এই সংখ্যার জন্য নির্ভুল দৃশ্য পাওয়া যায়নি');console.warn(e)}}
 main.forEach(r=>{let s=r.source;s.oninput=()=>{stop();r.raw=null;warn(r,'');branch=null;values[r.j]=+s.value;if(v==='prob')resetDraws();draw()}})
 if(chooser)chooser.onchange()
 else if(!['vernier','screw'].includes(id))draw()
 root.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.textContent==='আগের মান'){
   sync(true);if(formula){formula.value='0';formula.onchange()}else if(chooser){chooser.value='-1';chooser.onchange()}else draw()
  }else if(!invalid&&!err)sync()
 })
}else root.addEventListener('click',e=>{if(e.target.closest('button')?.textContent==='আগের মান')sync(true)})
// Electrodes share the same controls and renderer in both directions.
if(id==='electro'||id==='galvanic'){
 const g=id==='galvanic',host=$('.drive'),pick=$('.electroPick select'),a=fields.slice(),clock=a.at(-1).source
 const wrap=node('div','solveBox'),label=node('label','solveLabel',wrap,'নির্ণয় করো')
 host.querySelector('.settings').before(wrap)
 const selector=node('select','cellTarget',label)
 const names=g?['প্রাথমিক প্রবাহ I₀ (A)','প্রাথমিক বিভব E₀ (V)']:['আধান Q (C)','জমা ভর (mg)','জমা পদার্থ (mmol)']
 if(g)names.push('আধান Q (C)','স্থানান্তর (mmol)','অ্যানোডের ক্ষয় (mg)','ক্যাথোডে জমা (mg)','শেষ বিভব (V)','শেষ প্রবাহ (A)','শেষ অ্যানোড আয়ন (mol/L)','শেষ ক্যাথোড আয়ন (mol/L)')
 const mode=node('select','cellFormula',wrap)
 mode.setAttribute('aria-label','সম্পর্ক')
 const formulae=g?['I₀ = E₀ / R','E₀ = E° − 0.02958 log₁₀(a/c)']:['Q = It','m = 1000 MIt / (zF)','n = 1000 It / (zF)']
 if(g)formulae.push('Q = ∫ I dt','n = 1000 Q/(2F)','mₐ = nMₐ','m꜀ = nM꜀','E(t) · শেষ বিভব','I(t) = E(t)/R','a(t) = a₀ + Q/(2F)','c(t) = c₀ − Q/(2F)')
 formulae.forEach((n,i)=>mode.add(new Option(n,i)))
 wrap.prepend(mode)
 const result=mount(null,'cell',names[0]);fields.pop();wrap.append(result.group)
 const message=node('small','problem',wrap)
 let target=-1,busy=false
 const list=()=>g?discharge.axes[+mode.value]:'01'
 const lock=()=>{
  for(let [j,r] of [...a.entries(),[-1,result]]){
   r.input.readOnly=j===target;r.sign.hidden=j===target;r.group.classList.toggle('dependent',j===target)
   if(r.source)r.source.closest('label').hidden=j===target
  }
  root.querySelector('.commands button').disabled=target>=0
  $('.flow').style.pointerEvents=target>=0?'none':''
 }
 const solve=()=>{
  if(busy)return
  busy=true
  try{
   const u=a.map(r=>parse(r.input.value)),[x,y,R]=u,d=+mode.value,p=+pick.value
   const factor=d===0?1:1000*(d===1?(p?107.868:63.546):1)/(96485*(p?1:2))
   const o=parse(result.input.value)
   const n=g?discharge.solve(p,u,d,target,o):target<0?x*y*factor:o/factor/(target?x:y)
   const dest=target<0?result:a[target]
   let error=a.some((r,i)=>i!==target&&(r.error||!Number.isFinite(u[i])||u[i]<0||g&&i<3&&!u[i]))?'স্বাধীন মান পরীক্ষা করো':
    target>=0&&!Number.isFinite(o)?'সসীম সংখ্যা লেখো':
    typeof n==='string'?n:g&&target>=0&&o<0?'এই মেরুত্বে ধনাত্মক মান প্রয়োজন':
    !g&&target>=0&&!(target?x:y)?o?'এই মানে সমাধান নেই':'আরও একটি শর্ত প্রয়োজন':
    !Number.isFinite(n)?'সসীম ফল পাওয়া যায়নি':n<0||g&&n===0&&target>=0&&target<3?'এই মেরুত্বে ধনাত্মক মান প্রয়োজন':''
   message.textContent=error;root.classList.toggle('badMain',!!error)
   dest.input.value=error?'':exact(n)
   if(!error&&target>=0){
    updateSlider(dest.source,n);dest.source.oninput()
   }
  }finally{busy=false}
 }
 const reset=()=>{
  selector.replaceChildren(new Option(names[+mode.value],'-1'))
  for(let i of list())selector.add(new Option(a[i].title,i))
  result.group.querySelector('label').textContent=names[+mode.value]
  result.input.setAttribute('aria-label',names[+mode.value]);target=-1;lock();solve()
 }
 selector.onchange=()=>{clock.pauseClock();target=+selector.value;if(target>=0)warn(a[target],'');lock();solve()}
 mode.onchange=reset
 result.input.oninput=solve;result.input.onfocus=()=>{clock.pauseClock();result.input.select()}
 result.sign.onclick=()=>{result.input.value=result.input.value.startsWith('-')?result.input.value.slice(1):'-'+result.input.value;solve()}
 result.input.onkeydown=e=>{if(e.key==='Enter')result.input.blur()}
 const refresh=window.refreshQuantities
 window.refreshQuantities=(force=false)=>{
  if(busy)return
  const old=result.input.value
  refresh(force)
  if(target>=0)result.input.value=old
  solve()
 }
 for(const r of a){
  const edit=r.input.oninput
  r.input.oninput=()=>{clock.pauseClock();edit();solve()}
  r.source.addEventListener('input',solve)
 }
 root.querySelector('.commands button:last-child').addEventListener('click',()=>{mode.value='0';target=-1;refresh(true);reset()})
 root.addEventListener('click',()=>{if(target<0)solve()})
 reset()
}

const side=$('.experiment')||$('.push')
if(side){
 const a=fields.filter(r=>r.source&&side.contains(r.source))
 const box=node('section','solveBox')
 const first=side.querySelector('.settings')||a[0].group
 first.before(box)
 const relation=node('select','panelFormula',box);relation.setAttribute('aria-label','সম্পর্ক বেছে নাও')
 const label=node('label','solveLabel',box,'নির্ণয় করো'),dest=node('select','panelTarget',label)
 const picks=[...side.querySelectorAll('.pair select')]
 const list=()=>laboratory.relations(id,+picks[0]?.value||0,+picks[1]?.value||0,side.speed||0)
 list().forEach((r,i)=>relation.add(new Option(r.name,i)))
 const result=mount(null,'panel',list()[0].name);fields.pop();box.append(result.group)
 const problem=node('small','problem',box),options=node('div','choices',box)
 let j=-1,chosen=null,busy=false
 const halt=()=>{a[2].source.pauseClock?.();side.pauseMotion?.()}
 const update=()=>{
  if(busy)return
  busy=true
  try{
   const r=list()[+relation.value],v=a.map(f=>parse(f.input.value))
   let msg='',to=j<0?result:a[j]
   options.replaceChildren()
   if(a.some((f,i)=>i!==j&&(f.error||!Number.isFinite(v[i]))))msg='স্বাধীন মান পরীক্ষা করো'
   else if(j>=0){
    const solutions=laboratory.solve(id,r,v,j,parse(result.input.value))
    if(typeof solutions==='string')msg=solutions
    else{
     if(solutions.length>1){
      for(const x of solutions){const b=node('button','',options,pretty(x));b.onclick=()=>{chosen=x;update()}}
      if(!solutions.includes(chosen))msg='একাধিক সমাধান · একটি বেছে নাও'
     }
     if(!msg){
      v[j]=solutions.length===1?solutions[0]:chosen
      to.input.value=exact(v[j]);to.raw=null
      updateSlider(to.source,v[j]);to.source.oninput()
     }
    }
   }else{
    const n=r.calc(...v)
    if(laboratory.valid(id,v)&&Number.isFinite(n))to.input.value=exact(n)
    else msg='সসীম ফল পাওয়া যায়নি'
   }
   if(msg)to.input.value=''
   problem.textContent=msg;side.classList.toggle('badAux',!!msg)
  }finally{busy=false}
 }
 const lock=()=>{
  halt();chosen=null;j=+dest.value
  for(let [i,f] of [...a.entries(),[-1,result]]){
   const dependent=j===i
   f.input.readOnly=dependent;f.sign.hidden=dependent;f.group.classList.toggle('dependent',dependent)
   if(f.source)f.source.closest('label').hidden=dependent
   if(dependent)warn(f,'')
  }
  for(const b of side.querySelectorAll('.tools button,.commands button'))b.disabled=j>=0&&b.textContent!=='আগের মান'
  side.querySelector('.flow,.stage').style.pointerEvents=j<0?'':'none'
  side.classList.toggle('panelSolve',j>=0);update()
 }
 const rebuild=()=>{
  const r=list()[+relation.value]
  dest.replaceChildren(new Option(r.name,'-1'))
  for(let i of r.axes)dest.add(new Option(a[i].title,i))
  result.group.querySelector('label').textContent=r.name;result.input.setAttribute('aria-label',r.name)
  lock()
 }
 relation.onchange=rebuild;dest.onchange=lock
 result.input.oninput=()=>{chosen=null;update()}
 result.input.onfocus=()=>{halt();result.input.select()}
 result.sign.onclick=()=>{result.input.value=result.input.value.startsWith('-')?result.input.value.slice(1):'-'+result.input.value;result.input.oninput()}
 result.input.onkeydown=e=>{if(e.key==='Enter')result.input.blur()}
 const previous=window.refreshQuantities
 window.refreshQuantities=(force=false)=>{if(!busy){previous(force);update()}}
 side.addEventListener('input',e=>{if(!busy){chosen=null;update()}})
 for(let f of a)f.sign.addEventListener('click',update)
 side.addEventListener('click',e=>{if(e.target.textContent==='আগের মান'){relation.value=0;previous(true);rebuild()}})
 rebuild()
}

if(['vernier','screw'].includes(id)){
 const offset=fields.find(r=>r.zero),gap=main[0],scale=offset.factor
 const wrap=node('div','solveBox'),cap=node('label','solveLabel',wrap,'নির্ণয় করো'),menu=node('select','instrumentTarget',cap)
 const name='স্কেলের পাঠ (mm)'
 for(let [label,i] of [[name,0],['প্রকৃত ফাঁক (mm)',1],['শূন্য ত্রুটি (mm)',2]])menu.add(new Option(label,i))
 const raw=mount(null,'reading',name);fields.pop()
 wrap.append(raw.group);offset.group.before(wrap)
 const warning=node('small','problem',wrap)
 let busy=false
 function measure(){
  if(busy)return
  busy=true
  try{
   const j=+menu.value,to=[raw,gap,offset][j]
   const [a,b,d]=[raw,gap,offset].map(r=>parse(r.input.value))
   const n=[b+d,a-d,a-b][j],units=Math.round(n/scale),value=+(units*scale).toFixed(id==='screw'?2:1)
   const error=!Number.isFinite(n)?'সসীম সংখ্যা লেখো':Math.abs(value-n)>1e-10?'ক্ষুদ্রতম ভাগ '+scale+' mm':j===2&&Math.abs(units)>3?'শূন্য বিচ্যুতি তিন ভাগের মধ্যে থাকতে হবে':j===1&&(value>c[0].max||value<+inputs[0].min)?'যন্ত্রের বিস্তার বা নমুনার সঙ্গে ফাঁক মেলে না':''
   warning.textContent=error
   if(error){root.classList.add('badMain');to.input.value='';return}
   to.input.value=String(value)
   if(j===1){values[0]=value;gap.raw=null}
   if(j===2){offset.source.value=String(units);offset.raw=null}
   if(j)draw()
  }finally{busy=false}
 }
 menu.onchange=()=>{
  const j=+menu.value
  for(const [i,f] of [raw,gap,offset].entries()){
   f.input.readOnly=i===j;f.sign.hidden=i===j;f.group.classList.toggle('dependent',i===j)
   if(i===j)warn(f,'')
  }
  root.classList.toggle('solving',!!j)
  gap.source.closest('label').hidden=j===1
  for(let e of root.querySelectorAll('.load,.fit,.rack select:not(.instrumentTarget):not([aria-label="শূন্য ত্রুটি"])'))e.disabled=j===1
  measure()
 }
 raw.input.oninput=measure;raw.input.onkeydown=e=>{if(e.key==='Enter')raw.input.blur()}
 raw.sign.onclick=()=>{raw.input.value=raw.input.value.startsWith('-')?raw.input.value.slice(1):'-'+raw.input.value;measure()}
 const prior=window.refreshQuantities
 window.refreshQuantities=(force=false)=>{prior(force);if(!busy&&!+menu.value)measure()}
 for(let f of [gap,offset]){
  f.input.addEventListener('input',measure);f.sign.addEventListener('click',measure)
  f.source.addEventListener('input',measure)
 }
 root.addEventListener('click',e=>{
  if(e.target.textContent==='আগের মান'){menu.value=0;menu.onchange()}
  else if(!busy)measure()
 })
 menu.onchange()
}

})()
