// Horizontal block. SI, Coulomb friction, analytic reversal at v = 0.
function resistance(F,m,mu,v){
 const normal=9.8*m
 return !v&&Math.abs(F)<=normal*mu?-F:-Math.sign(v||F)*.8*mu*normal
}
function advance(state,F,m,mu,dt){
 let {x,v,q}=state
 for(let i=0;i<2&&dt>0;i++){
  const friction=resistance(F,m,mu,v),a=(F+friction)/m
  const crosses=v*a<0&&-v/a<=dt
  const h=crosses?-v/a:dt,s=v*h+a*h*h/2
  x+=s;q+=Math.abs(friction*s);v=crosses?0:v+a*h;dt-=h
 }
 return {x,v,q}
}
;(()=>{
 const dock=document.createElement('div'),panel=document.createElement('div'),tab=document.createElement('div')
 dock.className='loss';panel.className='push';tab.className='choices'
 for(const n of [...root.children])dock.append(n)
 root.append(tab,panel,dock)
 tab.innerHTML='<button>তাপ ও পথ</button><button>বাক্স ঠেলো</button>'
 panel.innerHTML='<div class="cue">বাক্স থেকে টেনে বল দাও। ছাড়লে বল শূন্য।</div><div class="stage"><svg viewBox="0 0 600 310" tabindex="0" aria-label="বাক্সের ওপর বল"></svg></div><div class="readings"></div><div class="tools"><button>চালাও</button><button>+ 0.1 s</button><button>আগের মান</button></div><div class="choices"><button>2 kg</button><button>5 kg</button><button>10 kg</button><button>তীর</button></div>'
 const [play,step,reset,...choices]=panel.querySelectorAll('button')
 const scene=panel.querySelector('svg'),out=panel.querySelector('.readings')
 const fields=[['প্রয়োগ বল (N)',-60,60,1,25],['স্থিতি ঘর্ষণ গুণাঙ্ক μₛ',0,.8,.05,.4],['ভর (kg)',1,10,.1,5]].map(([name,min,max,step,value])=>{
  const l=document.createElement('label')
  l.innerHTML=name+'<output></output><input type="range" aria-label="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">'
  panel.append(l);const e=l.querySelector('input');e.oninput=()=>paint();return e
 })
 let state,mass,frame,now,time,show
 const number=x=>Number.isFinite(x)?(+x.toPrecision(6)):'—'
 function paint(dt=0){
  const [F,mu,m]=fields.map(e=>+e.value);mass=m
  fields.forEach(e=>e.previousElementSibling.value=e.value)
  time+=dt;state=advance(state,F,mass,mu,dt)
  panel.speed=state.v;window.refreshQuantities?.()
  const {x,v,q}=state,f=resistance(F,mass,mu,v)
  const shift=(x*52%52+52)%52,h=54+72*Math.atan(mass/12)*2/Math.PI
  scene.innerHTML=rect(0,223,600,31,'#8298ad')+repeat(13,i=>line(52*i-shift,225,52*i-shift,253,navy,3))+
   rect(235,222-h,130,h,'#ba652e')+rect(241,228-h,118,h-12,'#ffbc72')+text(300,231-h/2,mass+' kg',navy,27)+
   text(300,30,'প্রয়োগ '+F+' N',aqua,24)+text(300,289,'ঘর্ষণ '+number(f)+' N',gold,24)+
   (show&&F?arrow(300,56,300+242*Math.tanh(F/54),56,aqua):'')+(show&&f?arrow(300,246,300+242*Math.tanh(f/54),246,gold):'')+
   text(300,97,'ΣF = '+number(F+f)+' N',white,25)
  out.innerHTML=[number(time)+' s',number(x)+' m',number(v)+' m/s',number((F+f)/mass)+' m/s²',number(q)+' J'].map(n=>'<b>'+n+'</b>').join('')
  choices.slice(0,3).forEach((b,i)=>b.setAttribute('aria-pressed',[2,5,10][i]===mass))
  choices[3].setAttribute('aria-pressed',show)
 }
 function pause(){cancelAnimationFrame(frame);frame=null;play.textContent='চালাও'}
 panel.pauseMotion=pause
 function loop(t){paint(Math.max(0,(t-now)/1000));now=t;frame=requestAnimationFrame(loop)}
 play.onclick=()=>{if(frame)return pause();play.textContent='থামাও';now=performance.now();frame=requestAnimationFrame(loop)}
 step.onclick=()=>{pause();paint(.1)}
 reset.onclick=()=>{pause();state={x:0,v:0,q:0};time=0;mass=5;show=true;fields.forEach(e=>e.value=e.defaultValue);paint()}
 choices.forEach((b,i)=>b.onclick=()=>{if(i===3)show=!show;else fields[2].value=[2,5,10][i];paint()})
 const apply=e=>{fields[0].value=(new DOMPoint(e.clientX,e.clientY).matrixTransform(scene.getScreenCTM().inverse()).x-300)/4.5;paint()}
 scene.style.touchAction='none'
 scene.onpointerdown=e=>{scene.setPointerCapture(e.pointerId);apply(e);if(!frame)play.click()}
 scene.onpointermove=e=>{if(scene.hasPointerCapture(e.pointerId))apply(e)}
 scene.onpointerup=scene.onpointercancel=()=>{fields[0].value=0;paint()}
 scene.onkeydown=e=>{if(panel.classList.contains('panelSolve'))return;if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();fields[0].value=+fields[0].value+(e.key==='ArrowRight'?1:-1);paint()}}
 Array.from(tab.children).forEach((b,i)=>b.onclick=()=>{pause();dock.hidden=!!i;panel.hidden=!i;Array.from(tab.children).forEach(n=>n.setAttribute('aria-pressed',n===b))})
 reset.click();tab.children[0].click()
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 const p=document.createElement('p');p.textContent='বাক্স ঠেলো · ডান দিক ধনাত্মক। μₖ = 0.8μₛ, g = 9.8 m/s²। বাক্সের সাপেক্ষে মাটি সরে। শক্তি J এককে ঘর্ষণে উৎপন্ন তাপ।'
 document.querySelector('main details').append(p)
})()
