// One litre per compartment, divalent ions, 25 °C, negligible internal resistance.
// Integrate dQ/E(Q) in amount space so elapsed time, load and extent use one model.
const discharge=(()=>{
 const F2=192970
 const {log10,abs}=Math
 function system(p,x,y){
  const e=[1.1,.78,.32][p],ma=[65.38,55.845,65.38][p],mb=[63.546,63.546,55.845][p]
  const V=n=>e-.02958*(log10(x+n)-log10(y-n))
  const max=(y-x*10**(-e/.02958))/(1+10**(-e/.02958))
  const duration=n=>{
   if(!n)return 0
   if(n<0||n>=max||!(V(n)>0))return Infinity
   let sum=1/V(0)+1/V(n)
   for(let i=1;i<48;i++)sum+=(i%2?4:2)/V(n*(i/48))
   return F2*n*(sum/144)
  }
  function state(r,t){
   if(!(r>0&&t>=0&&x>0&&y>0&&max>0&&V(0)>0))return []
   const ratio=t/r
   if(!Number.isFinite(ratio))return []
   let l=0,h=Math.min(max,ratio*V(0)/F2)
   for(let i=0;t&&i<57;i++){
    const m=l+(h-l)/2
    if(duration(m)<ratio)l=m;else h=m
   }
   const n=(l+h)/2
   if(t&&(!n||abs(duration(n)-ratio)>1e-7*ratio||n>=max))return []
   return [V(0)/r,V(0),F2*n,n*1000,ma*n*1000,mb*n*1000,V(n),V(n)/r,x+n,y-n]
  }
  return {state,max,V,duration,ma,mb,e}
 }
 const many='আরেকটি স্বাধীন মান প্রয়োজন',none='এই মেরুত্বে সসীম সমাধান নেই বা গণনার নির্ভুলতা অতিক্রান্ত'
 function inverse(p,v,d,j,o){
  const [x,y,r,t]=v,s=system(p,x,y)
  if(!(o>=0&&Number.isFinite(o)))return none
  if(d<2){
   const V=d?o:o*r
   return [y*10**((s.e-V)/.02958),x*10**((V-s.e)/.02958),s.V(0)/o][j]
  }
  if(j<2){
   // For a fixed transferred amount, duration rises with initial anode
   // concentration and falls with initial cathode concentration.
   let n=o/[F2,1000,s.ma*1000,s.mb*1000][d-2]
   if(!t||!n)return !t&&!n?many:none
   if(!(n>0)||j===0&&n>=y)return none
   let lo=-323,hi=308.2547155599167
   for(let i=0;i<86;i++){
    const m=(lo+hi)/2,b=10**m,trial=j?system(p,x,b):system(p,b,y)
    if((trial.duration(n)<t/r)===(j===0))lo=m;else hi=m
   }
   return 10**((lo+hi)/2)
  }
  const z=10**((s.e-o*(d===7?r:1))/.02958)
  const n=d<=5?o/[F2,1000,s.ma*1000,s.mb*1000][d-2]:d===8?o-x:d===9?y-o:(z*y-x)/(1+z)
  const tau=s.duration(n)
  if(j===2&&!tau)return t?none:many
  return j===3?tau*r:t/tau
 }
 function solve(p,v,d,j,o){
  if(j<0)return system(p,v[0],v[1]).state(v[2],v[3])[d]??none
  const n=inverse(p,v,d,j,o)
  if(typeof n==='string')return n
  const u=v.slice();u[j]=n
  const b=system(p,u[0],u[1]).state(u[2],u[3])[d]
  if(!Number.isFinite(b)||!Number.isFinite(n)||abs(b-o)>1e-7*Math.max(abs(o),1e-14))return none
  return n
 }
 const axes=['012','01','0123','0123','0123','0123','23','3','23','23']
 return {system,solve,axes}
})()
