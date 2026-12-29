// Schematic cycles. Amounts come from integrated charge, not icon counts.
function cellScene({g,a,b,A,B,z,I,t,f,w,anion}){
 const metal=x=>({Cu:'#ef9255',Zn:'#c4d9ea',Ag:'#edf3fa',Fe:'#8fa7c0'})[x]
 const bath=x=>({Cu:'#15699a',Zn:'#31597a',Fe:'#256558',Ag:'#375a78'})[x]
 const tank=(x,width,color)=>rect(x,205,width,170,color,9)+line(x,167,x,374,white,3)+line(x+width,167,x+width,374,white,3)+line(x,375,x+width,375,white,4)+line(x,205,x+width,205,'#96dbef',2)
 const L=118-41*f,R=501-41*f,p=I?t%150/150:0
 const move=(x,y,X,Y,r,c,phase=p)=>I?dot(x+(X-x)*phase,y+(Y-y)*phase,r,c):''
 const bead=(x,y,r,c)=>dot(x,y,r,c)+dot(x-r*.27,y-r*.28,r*.26,'#ffffff9a')
 const ion=(x,y,r,c,tag)=>bead(x,y,r,c)+text(x,y+7,tag,navy,19)
 const electron=(x,X)=>arrow(x,67,X,67,aqua)+repeat(z,i=>move(x,67,X,67,5,aqua,(p+i/z)%1))
 let s='<svg viewBox="0 0 600 425" role="img" aria-label="অ্যানোড থেকে ধাতু দ্রবণে যায়, ক্যাথোডে ধাতু জমে">'
 s+=text(300,29,'e⁻   →',aqua,25)+line(82,185,82,67)+line(518,185,518,67)+line(82,67,518,67)+electron(95,211)+electron(389,505)
 s+=rect(216,43,168,48,'#3a587a')+text(300,75,g?w+' Ω':'+   উৎস   −',white,23)+arrow(210,96,97,96,gold)+arrow(504,96,390,96,gold)+text(300,118,'←  প্রবাহ I',gold,21)
 s+=g?tank(16,234,bath(a))+tank(350,234,bath(b)):tank(16,568,bath(a))
 if(g){
  s+=path(49,i=>[207+186*i/48,241-72*sin(i*PI/48)],'#b6ccda',15)
  s+=text(300,157,'NaNO₃',white,19)+text(177,197,'NO₃⁻',gold,22)+text(421,197,'Na⁺',gold,22)
  for(const d of [-1,1]){
   s+=arrow(300+d*18,174,300+d*91,236,gold)
   if(I)s+=bead(300+d*(18+p*73),174+62*p,7,gold)
  }
 }else{
  s+=text(300,186,anion,gold,22)+arrow(355,233,233,233,gold)+move(355,233,233,233,6,gold)
  s+=arrow(233,338,355,338,aqua)+move(233,338,355,338,7,aqua)+text(295,312,B[2],aqua,22)
 }
 s+='<g data-plate="anode">'+rect(46,142,L-46,212,metal(a),3)+line(53,149,53,348,'#ffffff9c',4)+'</g>'
 s+='<g data-plate="cathode">'+rect(R,142,554-R,212,metal(b),3)+line(544,149,544,348,'#ffffff9c',4)+'</g>'
 s+=text(82,132,(g?'− ':'+ ')+a,white,22)+text(518,132,(g?'+ ':'− ')+b,white,22)
 const amount=1+round(f*6)
 for(let i=0;i<8;i++){
  if(i<amount)s+=bead(135+(i%4)*24,331+23*(i>>2),8,'#93dcfb')
  if(i>=amount)s+=bead(378+(i%4)*19,331+23*(i>>2),8,aqua)
 }
 // Dissolved spectator anions and cations are separate from the transferring species.
 s+=text(175,317,A[2],aqua,22)+text(420,317,B[2],aqua,22)
 s+=arrow(L+9,244,196,244,aqua)+arrow(397,244,R-5,244,aqua)
 const releasing=p<.2,plating=p>=.8
 s+='<g data-species="'+A[2]+'">'+ion(L-5+Math.min(1,p/.86)*(194-L),278,21,releasing?metal(a):aqua,releasing?a:A[2])+'</g>'
 s+='<g data-species="'+B[2]+'">'+ion(390+Math.min(1,p/.82)*(R-389),278,21,plating?metal(b):aqua,plating?b:B[2])+'</g>'
 if(I)for(let i=0;i<z;i++){
  const start=(L+46)/2+12*i-6,end=(R+554)/2+12*i-6
  s+=move(start,269,start,146,5,navy,Math.max(0,(p-.15)/.85))+move(end,146,end,269,5,navy,Math.min(1,p/.8))
 }
 return s+text(142,407,'অ্যানোড · জারণ',gold,22)+text(458,407,'ক্যাথোড · বিজারণ',aqua,22)+'</svg>'
}
