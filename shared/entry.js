// Numeric editing shares the model's native input event with sliders and gestures.
;(()=>{
 const list=[], signedDigits='০১২৩৪৫৬৭৮৯'
 const clean=s=>s.trim().replace(/[০-৯]/g,ch=>signedDigits.indexOf(ch)).replace(/[−–]/g,'-').replace(/[٫,]/g,'.')
 const el=(tag,name,parent)=>{const n=document.createElement(tag);n.className=name;if(parent)parent.append(n);return n}
 const round10=x=>Number(x.toFixed(10))
 // Fractional quantities are allowed here. Counts, mode indices, tick scales
 // and charge integration steps keep the model's discrete resolution.
 const fine=new Set(('charge field switchCircuit cycle vector distance acc motion velocity inertia net force gravity momentum collision reaction friction ke pressure temp wave mirror bend ohm half phase phasePhysics mole ph food nerve work conserve powerW press air spring expand melt calor osc echo plane critical eye cap current watts mag motor generator diode lever ultrasound fiber vessel diffuse heatwax distill isotope rate neutral ore oil transpire alveoli joint elbow angle angles trig height similar area triangle function polynomial hyp bisect quad coordinate vec cube parallel chord tangent complement elevation arc cylinder slope shoelace addvec composite buoyant boil potential normalPressure pendulum toss').split(' '))
 function mount(source,index){
  const zero=source.tagName==='SELECT', factor=zero?(id==='screw'?.01:.1):1
  const l=source.closest('label'),group=el('div','quantity'),head=el('div','entry-head',group)
  l.before(group)
  const title=zero?'শূন্য ত্রুটি (mm)':source.getAttribute('aria-label')||l.firstChild.textContent.trim()
  const label=el('label','entry-label',head),name=el('span','',label),hint=el('small','bounds',label)
  name.textContent=title
  const area=el('div','number-pad',head)
  const field=el('input','typed')
  field.type='text';field.id='qty-'+index;label.htmlFor=field.id
  field.autocomplete='off';field.spellcheck=false;field.enterKeyHint='done'
  field.setAttribute('aria-label',title)
  const message=el('small','problem',group);message.id='issue-'+index;hint.id='bounds-'+index
  message.setAttribute('role','status');field.setAttribute('aria-describedby',hint.id+' '+message.id)
  l.firstChild.textContent='';l.classList.add('adjust');group.append(l)
  if(zero)l.hidden=true
  else{
   const out=l.querySelector('output');if(out)out.hidden=true
   const j=inputs.indexOf(source)
   const modes=['lens','curved','circuit','specific','joint','mag']
   if((j>=0&&fine.has(id)&&!(modes.includes(id)&&j>0))||source.closest('.push')){
    const resolution=id==='toss'&&j===3?.1:.01
    source.dataset.coarse=source.step
    source.step=Math.min(resolution,+source.step)
   }
   source.setAttribute('aria-label',title+' · স্লাইডার')
  }
  const bounds=()=>zero?[-3*factor,3*factor,factor]:[+source.min,+source.max,+source.step]
  const current=()=>round10(+source.value*factor)
  const [low,,precision]=bounds()
  field.inputMode=precision<1?'decimal':'numeric'
  if(low<0){
   const sign=el('button','sign',area)
   sign.type='button';sign.textContent='±';sign.setAttribute('aria-label',title+' · চিহ্ন বদলাও')
   sign.onpointerdown=e=>e.preventDefault()
   sign.onclick=()=>{
    const str=clean(field.value)
    field.focus();field.value=str.startsWith('-')?str.slice(1):'-'+str.replace(/^\+/,'')
    field.dispatchEvent(new Event('input',{bubbles:true}))
    field.setSelectionRange(field.value.length,field.value.length)
   }
  }
  area.append(field)
  let writing=false,dirty=false,lastBounds='',previous
  function warn(msg=''){
   if(message.textContent!==msg)message.textContent=msg
   field.setCustomValidity(msg);field.setAttribute('aria-invalid',String(!!msg))
  }
  function sync(force=false){
   const [a,b,s]=bounds().map(round10),now=current()
   const key=a+' … '+b
   if(key!==lastBounds){
    lastBounds=key;hint.textContent=key+(s!==1?' · ধাপ '+s:'')
    field.dataset.min=a;field.dataset.max=b;field.dataset.step=s
   }
   if(!writing&&(force||previous!==now||!dirty&&field.value==='')){
    field.value=String(now);dirty=false;warn()
   }
   previous=now
  }
  function apply(n){
   writing=true
   try{
    source.value=String(round10(n/factor))
    source.dispatchEvent(new Event('input',{bubbles:true}))
   }finally{writing=false}
   previous=current()
  }
  function edit(){
   dirty=true
   const raw=clean(field.value),n=Number(raw),[a,b,s]=bounds().map(round10)
   if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw)||!Number.isFinite(n))return warn('একটি সংখ্যা লেখো')
   if(n<a||n>b)return warn(a+' থেকে '+b+' পর্যন্ত লেখো')
   if(Math.abs(n-round10(a+Math.round((n-a)/s)*s))>1e-10)return warn(s===1?'পূর্ণসংখ্যা লেখো':'ধাপ '+s+' মেনে লেখো')
   warn();apply(n)
  }
  field.addEventListener('focus',()=>{
   if(running&&inputs.indexOf(source)===(v==='wave'?2:0)&&id!=='pendulum')stop()
   if(source.pauseClock)source.pauseClock()
   sync(true);field.select()
  })
  field.addEventListener('input',edit)
  field.addEventListener('keydown',e=>{
   if(e.key==='Enter'){e.preventDefault();if(field.validity.valid)field.blur();else field.select()}
   if(e.key==='Escape'){e.preventDefault();sync(true);field.blur()}
   if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
    if(e.key==='Home'||e.key==='End')return
    e.preventDefault();const [a,b,s]=bounds()
    apply(round10(Math.min(b,Math.max(a,current()+(e.key==='ArrowUp'?s:-s)))))
    sync(true);field.select()
   }
  })
  field.addEventListener('blur',()=>sync(true))
  source.addEventListener('input',()=>sync(true))
  list.push(sync);sync(true)
 }
 root.querySelectorAll('input[type=range],select[aria-label="শূন্য ত্রুটি"]').forEach(mount)
 window.refreshQuantities=(force=false)=>{for(const sync of list)sync(force)}
 root.addEventListener('click',e=>{if(e.target.closest('button'))window.refreshQuantities(e.target.textContent==='আগের মান')})
})()
