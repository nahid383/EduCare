// Original qualitative SSC diagrams. View coordinates belong to each cutaway.
;(()=>{
const root=document.querySelector('#lab'),view=new URLSearchParams(location.search).get('view')
const id=document.getElementById('mode-'+view)?view:root.dataset.model
root.dataset.topic=id;root.classList.add('biology')
for(const a of document.querySelectorAll('.modes a'))if(new URL(a.href).search===location.search)a.setAttribute('aria-current','page')
document.querySelector('main>p')?.remove()
const ice='#c7f6ff',gold='#ffd17a',white='#f6fbff',ink='#0c2138',water='#48dbff',red='#ff6965',blue='#55acff',green='#72dea2',rose='#f3a4ae',bone='#f6e3bc'
const defs='<defs>'+[['flesh','#ffbeb4','#a82742'],['leaf','#a5ef71','#116544'],['seed','#fff3ba','#ac622b'],['blue','#4ea1ed','#153977'],['red','#ff7268','#9e1d31'],['fluid','#b1f6fa','#327891'],['purple','#ecb5ff','#7347a9'],['stone','#d9a768','#563521'],['bone','#fff7db','#bc9169']].map(([n,a,b])=>'<radialGradient id="'+n+'" cx=".35" cy=".25" r=".78"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></radialGradient>').join('')+'</defs>'
const paint=c=>c.startsWith('@')?'url(#'+c.slice(1)+')':c
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const P=(d,c='none',stroke='none',w=2)=>'<path d="'+d+'" fill="'+paint(c)+'" stroke="'+paint(stroke)+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'"/>'
const L=(d,c=ice,w=4)=>P(d,'none',c,w)
const E=(x,y,a,b,c,k='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+paint(c)+'" stroke="'+paint(k)+'" stroke-width="'+w+'"/>'
const C=(x,y,a,c,k,w)=>E(x,y,a,a,c,k,w)
const R=(x,y,w,h,c,r=10,k='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+paint(c)+'" stroke="'+k+'" stroke-width="2"/>'
const T=(x,y,s,c=white,size=23)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" stroke="#102a44" stroke-width="4" paint-order="stroke" font-size="'+size+'">'+s+'</text>'
const G=(x,y,s,scale=1,deg=0)=>'<g transform="translate('+x+' '+y+') rotate('+deg+') scale('+scale+')">'+s+'</g>'
const tap=(n,s)=>'<g data-pick="'+n+'" style="cursor:pointer">'+s+'</g>'
const tube=(d,c,w=15)=>L(d,ink,w+4)+L(d,c,w)+L(d,'#ffffff50',w*.25)
const flow=(d,c=white,seconds=3,count=4,r=5)=>rep(count,i=>'<circle r="'+r+'" fill="'+c+'" stroke="#153d55" stroke-width="1"><animateMotion path="'+d+'" dur="'+seconds+'s" begin="-'+seconds*i/count+'s" repeatCount="indefinite"/></circle>')
const track=(d,c=water,s=3,n=5,w=9)=>tube(d,c,w)+flow(d,white,s,n,4)
const beat=(s,x,y,a,t=2,phase=0)=>G(x,y,'<g><animateTransform attributeName="transform" type="scale" values="1;1;'+a+';1;1" keyTimes="0;.12;.31;.52;1" begin="-'+phase+'s" dur="'+t+'s" repeatCount="indefinite"/>'+G(-x,-y,s)+'</g>')
const leaf=(x,y,angle=0,scale=1,c='@leaf')=>G(x,y,P('M0 0 Q-63 -62 0 -140 Q65 -59 0 0',c,'#8ddd8f')+L('M0 4V-131 M0 -33L-22 -61 M0 -57L24 -87 M0 -76L-16 -98 M0 -21L19 -42','#dbf3a8',2.5),scale,angle)
const roots=(x,y)=>G(x,y,rep(7,i=>L('M0 0 Q'+(i-3)*19+' 24 '+(i-3)*28+' '+(58+22*(i%2)),bone,6)+L('M'+(i-3)*13+' 28l-18 19m18 -19l19 14',bone,2)))
const plant=(x,y,lean=0,scale=1,c='@leaf')=>G(x,y,roots(0,0)+L('M0 0 Q0 -126 '+lean+' -184',green,13)+leaf(lean*.21,-83,-61,1,c)+leaf(lean*.53,-128,51,.9,c)+leaf(lean,-181,lean*.5,.75,c),scale)
const soil=y=>R(0,y,500,480-y,'#624435',0)+rep(44,i=>E(14+(i*71)%480,y+9+(i*31)%(460-y),6+i%11,6+i%5,'@stone'))
const arrow=(x,y,a,c=white)=>G(x,y,P('M-10 -8L5 0L-10 8Z',c),1,a)
const names={},add=(keys,choices,fn)=>keys.split(' ').forEach(k=>names[k]=[choices.split('|'),fn])
let note='',height=470
function show(message,s){note=message;return s}
add('osmosis','ভেজা মাটি|সমান বিভব|লবণাক্ত মাটি',i=>{
 const dir=1-i
 const wall='M243 79 Q320 60 318 104V358 Q318 389 241 374 Q221 371 220 332V263 Q211 244 75 243 C21 242 23 202 75 199 Q212 198 220 177V110 Q219 85 243 79Z'
 let s=R(0,0,224,470,'#594031',0)+rep(24,k=>E(10+k*59%186,20+k*81%418,16+k%11,12,'@stone'))+P('M16 204Q45 159 91 165L189 172L211 269Q108 296 14 261Z','#347eaa')
 s+=rep(4,j=>R(322,57+j*94,80,92,'@leaf',19,bone)+E(362,109+j*94,25,32,'#a2d8a3')+C(338,76+j*94,8,'@purple'))
 s+=R(410,32,54,381,'#145d83',15,bone)+rep(12,j=>L('M411 '+(43+j*31)+'l51 14',bone,5))
 s+=P(wall,'@fluid',bone,14)+P(wall,'none','#074f42',6)+P(wall,'none','#7fffc7',2)+E(266,235,35,114,'#3f8fa9')+C(250,110,18,'@purple')
 s+=rep([3,8,15][i],k=>C(22+(k*47)%169,158+(k*41)%34,5,gold))+rep(8,k=>C(254+k%3*11,165+k*19,4,gold))
 s+=T(99,65,'মাটির পানি')+T(269,54,'মূলরোম')+T(366,30,'কর্টেক্স',white,20)+T(437,449,'জাইলেম',ice,20)
 s+=L('M97 337L143 300L157 248',bone,2)+T(114,361,'কোষপ্রাচীর',bone,22)+L('M111 122L131 196',green,2)+T(105,110,'কোষঝিল্লি',green,21)
 if(dir){
  const d=dir>0?'M20 248Q22 215 64 221H435V35':'M288 220H56L14 252'
  s+=L(d,water,5)+flow(d,white,4,7,6)+arrow(111,221,dir>0?0:180)
  if(dir>0)s+=arrow(367,221,0)+arrow(435,86,-90)
 }else s+=flow('M19 225H89',white,2,2)+flow('M89 215H19',water,2,2)
 return show(['মাটির পানির বিভব বেশি। পানি নির্বাচনী ভেদ্য ঝিল্লি পেরিয়ে মূলরোমে ঢোকে, তারপর কর্টেক্স হয়ে জাইলেমে যায়।','সমান পানি বিভবে দুই দিকে সমান চলাচল হয়। নিট শোষণ নেই।','মাটির পানি বিভব কমে গেলে মূলরোম থেকে পানি বেরিয়ে যেতে পারে।'][i],s+T(154,439,'● দ্রব  ·  ○ পানি',gold,21))
})
add('transpire','শুষ্ক বাতাস|আর্দ্র বাতাস|রন্ধ্র বন্ধ',i=>{
 const time=i?7:3,open=i!==2
 let s=soil(352)+plant(156,351,0,.99)+T(69,445,'মূলরোম')+T(83,322,'জাইলেম',ice)+T(240,62,'পাতার শিরা',green,21)
 const xyl='M62 417Q79 389 156 351V226Q183 194 251 151'
 s+=tube(xyl,water,9)+tube('M155 268L48 207 M156 216V102',water,5)
 if(open)s+=flow(xyl,white,time,7)+flow('M155 268L48 207',white,time,3)+arrow(156,288,-90)
 s+=L('M238 155L288 119 M238 155L289 210','#a0d4e8',2)+R(277,77,215,342,'#173854',20,'#99d1d5')+T(382,107,'পাতার ভেতর',ice,21)
 s+=rep(4,k=>R(288+48*k,126,46,67,'@leaf',13,green))+rep(3,k=>E(316+59*k,230,28,22,'@leaf',water,4))
 s+=tube('M290 194H470',water,10)+T(385,154,'জাইলেম',white,20)
 const d='M292 194H375V211Q344 229 376 255'
 s+=L(d,water,4)+E(open?334:355,309,30,17,'@leaf')+E(open?436:415,309,30,17,'@leaf')
 if(open)s+=flow(d,white,time,4)+flow('M376 255Q400 280 385 315Q360 343 412 381',ice,time,5,5)+arrow(385,317,90)
 s+=T(383,282,'বাষ্পীভবন',gold,19)+T(382,351,'পত্ররন্ধ্র',white,21)+T(385,406,'জলীয় বাষ্প',ice,20)
 return show(['মূল থেকে জাইলেমে পানি ওঠে। পাতার সিক্ত কোষপ্রাচীর থেকে পানি বাষ্প হয়ে পত্ররন্ধ্র দিয়ে বের হয়।','একই তাপমাত্রায় আর্দ্র বাতাসে বাষ্পের ঘনত্বের পার্থক্য কমে। প্রস্বেদন ধীর হয়।','রন্ধ্র বন্ধ হলে এই পথে বাষ্প হারানো প্রায় থামে। অন্য পথে সামান্য ক্ষয় এখানে দেখানো হয়নি।'][i],s)
})

const heartWall='M238 153C204 83 106 101 94 184C52 279 157 355 290 407Q346 427 369 363C406 261 448 128 331 123Q278 118 238 153Z'
function heartArt(outside,fast){
 const d=fast?.85:1.55
 const aorta='M268 258C226 179 259 58 335 69Q402 74 371 175'
 const pulmonary='M195 270Q262 222 215 108L122 70'
 let s=tube(aorta,'#d94747',40)+rep(3,k=>tube('M'+(283+k*32)+' 80l-8 -40','#ee6966',14))
 s+=tube('M124 44V333',blue,31)+tube('M437 123L331 160M446 168L338 184',red,19)+tube(pulmonary,blue,27)+tube('M219 108L428 83',blue,20)
 s+=beat(P(heartWall,'@flesh','#ff9b8b',3),247,207,.966,d)
 if(outside){
  s+=beat(P('M124 114Q66 135 100 233Q138 260 189 195Q197 106 124 114','@blue')+P('M322 131Q372 73 404 166L379 209L318 177Z','@flesh'),250,174,.85,d,.38*d)
  s+=tube(pulmonary,blue,30)+tube('M227 125Q234 177 292 211Q297 312 330 382','#9d202c',10)+L('M293 219Q233 247 221 301M286 208L352 241L362 288M299 298L260 336',red,5)
  return s+T(350,27,'মহাধমনি',rose)+T(92,24,'মহাশিরা',ice)+T(263,455,'হৃৎপেশি ও করোনারি নালি')
 }
 const chambers=[
 ['M112 161C113 96 210 124 205 176L207 207Q101 250 112 161Z','@blue',156,170],
 ['M127 251Q168 224 221 240L257 357Q160 328 127 251Z','@blue',195,278],
 ['M275 157Q344 106 386 172Q395 224 283 208Z','@red',335,171],
 ['M271 239Q317 220 362 242Q374 311 317 376Q286 347 271 239Z','@red',313,289]]
 chambers.forEach(([p,c,x,y],k)=>s+=beat(P(p,c,rose,3),x,y,k%2?.83:.9,d,k%2?0:.4*d))
 const valve=(x,y)=>G(x,y,'<g><animateTransform attributeName="transform" type="scale" values="1 1;1 0.05;1 0.05;1 1;1 1" keyTimes="0;.12;.38;.45;1" dur="'+d+'s" repeatCount="indefinite"/>'+L('M-25 0L-10 19M25 0L10 19',bone,7)+'</g>')
 s+=valve(180,220)+valve(319,219)+tube('M204 275Q242 264 221 113',blue,14)+tube('M299 291Q254 193 276 111',red,15)
 s+=flow('M124 44V159L177 194V260L205 284Q242 264 221 113L121 71',ice,d*2,6)+flow('M437 129L325 169L316 274Q252 189 278 108Q317 48 374 100',gold,d*2,6)
 s+=T(139,164,'ডান',white,19)+T(145,188,'অলিন্দ',white,19)+T(336,169,'বাম অলিন্দ',white,19)+T(125,313,'ডান নিলয়',ice,21)+T(381,315,'বাম নিলয়',bone,21)+T(245,26,'মহাধমনি',rose,21)+T(50,86,'মহাশিরা',ice,20)+L('M82 82L112 78',ice,2)+T(241,452,'কপাটিকা',gold)+L('M229 424L81 333L81 230L146 228M259 424L431 333V231H348',bone,2)
 return s
}
add('heart','ভেতরের গঠন|বাইরের গঠন|দ্রুত স্পন্দন',i=>show(['অলিন্দ থেকে নিলয়ে রক্ত নামে। নিলয় সংকুচিত হলে কপাটিকা উল্টো প্রবাহ ঠেকায়।','হৃৎপেশির নিজস্ব রক্ত সরবরাহ করে করোনারি ধমনি।','দ্রুত স্পন্দনে পরপর দুটি সংকোচনের বিরতি কমে।'][i],heartArt(i===1,i===2)))
const lungs=(x,y,k=1,side=0)=>G(x,y,P('M-19 -77Q-87 -66 -100 66Q-101 113 -15 73Q1 60 -8 1Q-7 -79 -19 -77','@flesh',rose)+P('M19 -77Q89 -58 100 64Q98 113 23 72L10 40Q41 15 12 -5Q7 -69 19 -77','@flesh',rose)+tube('M0 -114V-35L-45 7M0 -35L49 8',bone,12)+rep(2,i=>G(0,0,L('M45 6L68 -22M45 6L55 60M48 19L78 31M54 44L30 56',bone,5),1,i?0:0).replace('scale(1)','scale('+(i?1:-1)+' 1)')),k)
add('circulation','পূর্ণ পথ|ফুসফুসীয়|দৈহিক',i=>{
 height=600
 let s=C(250,53,39,'#466484')+P('M216 84Q114 95 111 151L71 339L104 351L156 197L165 351L157 548H204L248 399L279 548H332L325 351L344 194L393 354L426 343L387 148Q384 99 286 84Z','#345578','#6c93aa',2)+lungs(250,148,.67)
 const b=i===1?'#37516c':blue,r=i===1?'#604457':red
 const from='M253 476H140V283H201',to='M288 326H357V476H253'
 const right='M201 283V326H232',left='M290 278V326'
 const pa='M232 326L245 316V213L181 166',pv='M310 166L271 215V277H290'
 s+=R(173,247,157,112,'#723345',34,rose)+R(183,256,55,43,'@blue')+R(185,302,61,45,'@blue')+R(264,256,56,43,'@red')+R(264,302,56,45,'@red')
 for(const [d,c,active] of [[from,b,i!==1],[right,blue,true],[pa,i===2?'#36526b':blue,i!==2],[pv,i===2?'#604457':red,i!==2],[left,red,true],[to,r,i!==1]]){
  s+=tube(d,c,12);if(active)s+=flow(d,white,d===from||d===to?3:1.5,d===from||d===to?5:2,4)
 }
 for(const [y,x1,x2] of [[166,181,310],[476,140,357]])s+=rep(4,k=>L('M'+x1+' '+y+'q'+(x2-x1)/4+' '+(k-2)*18+' '+(x2-x1)/2+' 0',y===166?blue:red,3)+L('M'+(x1+x2)/2+' '+y+'q'+(x2-x1)/4+' '+(k-2)*18+' '+(x2-x1)/2+' 0',y===166?red:blue,3))
 s+=L('M191 299l8 8m12 -8l-8 8M280 299l8 8m12 -8l-8 8',bone,3)
 return show(['ডান হৃদ্‌ভাগ থেকে ফুসফুসে, বাম হৃদ্‌ভাগ থেকে দেহে। সাদা বিন্দুতে প্রবাহের দিক দেখো।','ডান নিলয় → ফুসফুসীয় ধমনি → ফুসফুস → ফুসফুসীয় শিরা → বাম অলিন্দ।','বাম নিলয় → মহাধমনি → দেহের কৈশিক নালি → মহাশিরা → ডান অলিন্দ।'][i],
 s+T(250,46,'ফুসফুস')+T(75,132,'ফুসফুসীয়',ice,20)+T(75,157,'ধমনি',ice,21)+L('M118 155L180 167',ice,2)+T(427,132,'ফুসফুসীয়',rose,20)+T(427,157,'শিরা',rose)+L('M379 153L311 166',rose,2)+T(71,287,'ডান অলিন্দ',ice,21)+T(72,331,'ডান নিলয়',ice,21)+T(429,282,'বাম অলিন্দ',rose,21)+T(428,330,'বাম নিলয়',rose,21)+T(74,403,'মহাশিরা',ice,21)+T(427,403,'মহাধমনি',rose,21)+T(249,520,'দেহকোষ')+T(122,580,'● কম অক্সিজেন',blue,22)+T(368,580,'● বেশি অক্সিজেন',red,22))
})

const tissueCell=(x,y,k=1)=>G(x,y,E(0,0,69,54,'@fluid','#86e7dc',5)+E(-12,-8,23,19,'@purple')+rep(3,j=>G(-35+31*j,22,mito(),.27,30*j)),k)
const mito=()=>E(0,0,53,24,'@seed',gold,3)+L('M-45 1Q-29 -34 -27 0T-9 0T7 0T24 0T44 0','#ad4535',4)
const airCell=(x,y)=>G(x,y,P('M-54 -9Q-57 -41 -8 -45Q29 -57 57 -22Q80 13 39 41Q-4 57 -46 44Q-76 19 -54 -9Z','@leaf','#a3de72',3)+E(20,5,21,12,'#40794c'))
add('stoma','আলোতে খোলা|অন্ধকারে বন্ধ|পানির ঘাটতি',i=>{
 const shut=i!==0
 let s=rep(5,j=>rep(5,k=>airCell(110*k+18+(j%2)*43,50+j*87)))
 s+=E(250,224,144,172,'#11332f')+E(250,224,65,126,'#071726')
 for(const side of [-1,1]){
  const sign=side<0?'scale(-1 1)':''
  const closed='M0 -130 C127 -156 137 164 0 130 Q2 0 0 -130Z',opened='M0 -130 C158 -165 174 164 0 130 Q101 0 0 -130Z'
  s+='<g transform="translate(250 224) '+sign+'"><path d="'+(shut?closed:opened)+'" fill="url(#leaf)" stroke="#c9fb93" stroke-width="6"><animate attributeName="d" from="'+(shut?opened:closed)+'" to="'+(shut?closed:opened)+'" dur=".75s" fill="freeze"/></path>'
  s+=rep(7,j=>E(26+(shut?38:65)*Math.sin(j*Math.PI/6),-106+j*35,10,7,'#235734','#c3f599'))+E(shut?39:75,22,13,18,'@purple')+'</g>'
 }
 if(!shut)s+=track('M231 47V354',water,3,4,6)+arrow(231,294,90)+track('M263 354V47',gold,3.5,4,6)+arrow(263,165,-90)+flow('M282 301Q286 160 315 55',white,2,4)
 return show(['আলোতে সাধারণত রক্ষীকোষে পানি ঢোকে। কোষ দুটি বাঁকে, রন্ধ্র খোলে। সালোকসংশ্লেষণ বেশি হলে নিট CO₂ ঢোকে ও O₂ বের হয়।','রক্ষীকোষের স্ফীতি কমলে পত্ররন্ধ্র বন্ধ হয়। শ্বসন চলতে থাকে।','পানি হারালে রক্ষীকোষ শিথিল হয়। পত্ররন্ধ্র সরু হয়ে বাষ্প হারানো কমে।'][i],
 s+T(100,39,'ত্বককোষ')+T(88,213,'রক্ষীকোষ')+L('M121 219L168 236',bone,2)+T(400,279,shut?'বন্ধ':'রন্ধ্র')+L('M371 278L263 259',bone,2)+(shut?'':T(229,32,'CO₂',water)+T(280,32,'O₂',gold)+T(374,51,'বাষ্প',ice))+T(257,427,shut?'শিথিল':'স্ফীত',white,27))
})
add('breath thorax','শ্বাসচক্র|শ্বাস গ্রহণ|শ্বাস ত্যাগ',i=>{
 const cycling=!i,full=i===1
 let s=P('M212 15L208 55Q178 76 95 85Q42 99 49 192L86 312L112 441H388L414 312L451 192Q458 101 405 85Q322 76 292 55L288 15Z','#b4737060','#ecb096',3)
 const ribs=rep(8,k=>L('M247 '+(107+28*k)+'Q59 '+(40+35*k)+' 113 '+(196+25*k),bone,8)+L('M253 '+(107+28*k)+'Q441 '+(40+35*k)+' 387 '+(196+25*k),bone,8))
 const animate=(a,b)=>cycling?'<animateTransform attributeName="transform" type="scale" values="'+a+';'+b+';'+a+'" dur="5s" repeatCount="indefinite"/>':''
 s+=G(250,105,'<g opacity=".72">'+animate('1 1','1.14 .93')+G(0,0,G(-250,-105,ribs),full?1.09:1)+'</g>')
 s+=G(250,99,'<g>'+animate('1 1','1.11 1.21')+G(0,105,lungs(0,0,1.21),full?1.12:1)+'</g>')+tube('M250 23V161',bone,23)+rep(8,k=>L('M237 '+(35+k*15)+'h26','#ae8963',4))
 if(id==='thorax'&&cycling)s+='<g><animate attributeName="opacity" values="1;0" calcMode="discrete" dur="5s" repeatCount="indefinite"/>'+L('M102 238H44l15 -14M44 238l15 14M398 238H456l-15 -14M456 238l-15 14',gold,6)+'</g>'
 if(id==='thorax'&&!cycling)s+=L(full?'M102 214H44l15 -14M44 214l15 14M398 214H456l-15 -14M456 214l-15 14':'M34 214H91l-15 -14M91 214l-15 14M466 214H409l15 -14M409 214l15 14',gold,7)
 const raised='M82 367 Q157 286 250 335 Q343 286 418 367',low='M82 367 Q157 355 250 375 Q343 355 418 367'
 s+='<path d="'+(full?low:raised)+'" stroke="#ef8879" stroke-linecap="round" stroke-width="19" fill="none">'+(cycling?'<animate attributeName="d" values="'+raised+';'+low+';'+raised+'" dur="5s" repeatCount="indefinite"/>':'')+'</path>'
 for(const way of [1,2]){
  if(i&&i!==way)continue
  s+='<g>'+(cycling?'<animate attributeName="opacity" values="1;0" calcMode="discrete" begin="'+(way===1?0:-2.5)+'s" dur="5s" repeatCount="indefinite"/>':'')
  for(const side of [168,332])s+=flow(way===1?'M250 17V161L'+side+' 225':'M'+side+' 225L250 161V17',way===1?water:gold,1.25,5,6)
  s+=T(361,36,way===1?'বায়ু ঢোকে':'বায়ু বের হয়',way===1?water:gold,22)+'</g>'
 }
 return show(['শ্বাস নিলে মধ্যচ্ছদা নিচে নামে, পাঁজর ওঠে ও বাইরে সরে। শ্বাস ছাড়লে উল্টোটা ঘটে।','বক্ষগহ্বর প্রসারিত হলে ফুসফুসের ভেতর চাপ কমে, বায়ু ঢোকে।','মধ্যচ্ছদা শিথিল হয়ে ওপরে ওঠে। ফুসফুসের আয়তন কমলে বায়ু বের হয়।'][i],
 s+T(143,42,'শ্বাসনালি')+L('M196 39H233',white,2)+T(74,213,'পাঁজর',bone)+T(319,260,'ফুসফুস')+T(243,418,'মধ্যচ্ছদা',rose,26)+L('M245 388L248 371',rose,2))
})
const bloodCell=(x,y)=>E(x,y,17,12,'@red',rose,2)+E(x,y,9,5,'#9e3435')
add('alveoli','বায়ুথলি|দেহকোষ|সাম্য',i=>{
 const air=i===0,equal=i===2
 let s=air?P('M210 7V84C-20 86 66 269 148 269H351C445 270 510 82 290 84V7','@fluid',ice,9)+L('M212 30H288M212 56H288',bone,8):tissueCell(248,150,2.1)
 s+=R(20,282,460,92,'#832a44',37,rose)+rep(8,j=>bloodCell(52+j*56,337+11*Math.cos(j)))
 s+=L('M90 276H413',white,4)+T(241,68,air?'অ্যালভিওলাস':'দেহকোষ')+T(250,411,'রক্তের কৈশিক নালি',rose)+T(69,245,'ঝিল্লি',white,21)+L('M64 251L120 275',white,2)
 for(const [x,oxygen] of [[170,true],[332,false]]){
  let down=air===oxygen,c=oxygen?water:gold
  for(const top of [true,false])s+=rep(equal?4:top===down?8:2,k=>C(x-42+k%4*23,(top?183:306)+Math.floor(k/4)*18,7,c,ink))
  if(!equal)s+=track(down?'M'+x+' 195V324':'M'+x+' 324V195',c,2,3,6)+arrow(x,251,down?90:-90)
  s+=T(x,153,oxygen?'O₂':'CO₂',c,27)
 }
 return show(['আংশিক চাপের পার্থক্যে O₂ বায়ুথলি থেকে রক্তে ও CO₂ রক্ত থেকে বায়ুথলিতে যায়।','অক্সিজেন রক্ত থেকে কোষে যায়। কোষে উৎপন্ন কার্বন ডাইঅক্সাইড রক্তে ঢোকে।','উভয় পাশে প্রতিটি গ্যাসের আংশিক চাপ সমান হলে তার নিট ব্যাপন থাকে না।'][i],s)
})
add('kidney','পরিস্রবণ|পুনঃশোষণ|মূত্রের পথ',i=>{
 const neph='M126 155Q169 124 198 138T248 136Q281 105 285 147V347Q312 416 334 349V177Q337 132 373 153T418 159V401'
 const cap='M16 75Q38 113 99 114C192 99 67 191 74 106S159 163 101 145S139 48 154 79Q332 31 311 154L310 326Q307 411 261 361V205L169 218'
 let s=P('M37 101Q17 207 145 166L162 117L142 159Q45 189 37 101','@seed',bone,7)+tube(neph,blue,21)+tube(cap,red,12)
 s+=i===0?flow('M10 72Q47 123 110 114V158L186 137',gold,3,6):i===1?rep(3,k=>track('M285 '+(181+52*k)+'h24',ice,1.3,2,4)):flow(neph,gold,6,12)
 return show(['গ্লোমেরুলাস থেকে পানি ও ছোট অণু বোম্যানের ক্যাপসুলে যায়। রক্তকণিকা থেকে যায়।','দরকারি দ্রব ও অধিকাংশ পানি নালিকা থেকে রক্তে ফেরে।','অবশিষ্ট তরল সংগ্রাহী নালিতে যায়। এতে পানি, ইউরিয়া ও অতিরিক্ত লবণ থাকে।'][i],s+T(125,34,'গ্লোমেরুলাস')+T(120,193,'ক্যাপসুল',bone,20)+T(130,275,'কৈশিক নালি',rose)+T(126,329,'নেফ্রন নালিকা',ice)+T(385,439,'সংগ্রাহী নালি',gold))
})
add('dialysis','বর্জ্য বেশি|ব্যাপন|সাম্য',i=>{
 let s=R(34,65,432,145,'#752543',25)+R(34,225,432,145,'#216883',25)+rep(9,k=>bloodCell(65+k*44,121+20*Math.sin(k)))
 s+=rep(18,k=>R(34+24*k,211,16,13,white,3))+rep([25,16,12][i],j=>C(54+j*53%391,88+j*37%106,5,gold))+rep([0,8,12][i],j=>C(62+j*73%369,265+j*47%78,5,gold))
 if(i===1)s+=rep(4,k=>flow('M'+(78+96*k)+' 174v96',gold,2,2))
 return show(['রক্তে ইউরিয়া বেশি। রক্তকণিকা ও বড় প্রোটিন এই ঝিল্লি পার হতে পারে না।','ইউরিয়া বেশি ঘনত্ব থেকে কম ঘনত্বের তরলে যায়।','একই ঘনত্বে নিট ব্যাপন থামে। চলমান ডায়ালাইসিসে নতুন তরল এই পার্থক্য ধরে রাখে।'][i],s+T(250,43,'রক্ত')+T(250,245,'নির্বাচনী ভেদ্য ঝিল্লি')+T(246,403,'ডায়ালাইসিস তরল')+T(247,441,'● ইউরিয়া',gold))
})

const body=P('M204 97L193 113Q114 121 118 266L153 279L173 184L166 433H335L326 184L351 279L382 266Q385 121 311 113L293 97Z','#946e6775','#b5a8a2')+E(250,70,53,57,'#b68c7c80',bone)
function hand(i){
 const a=i?105:12
 return tube('M46 238L252 238',bone,36)+C(252,238,28,'@bone')+G(252,238,tube('M15 -14H191M17 14H189',bone,13)+E(193,0,25,21,'@bone'),1,-a)+E(143,199,92,i?32:13,'@flesh')+E(142,271,90,i?12:27,'@flesh')+L(i?'M195 192L245 187':'M183 191L280 230',rose,6)+T(127,141,'বাইসেপস')+T(137,334,'ট্রাইসেপস')+T(255,389,'কনুই')
}
add('joint','কবজা সন্ধি|বল ও কোটর',i=>show(i?'কাঁধে গোলাকার অস্থিমুণ্ড কোটরের মধ্যে নানা দিকে ঘোরে।':'কনুইয়ের কবজা সন্ধিতে প্রধানত এক তলে ভাঁজ ও প্রসারণ হয়।',i?P('M104 61L262 151Q177 224 261 302L118 399Z','@bone',white)+G(275,225,'<g><animateTransform attributeName="transform" type="rotate" values="-48;52;-48" dur="5s" repeatCount="indefinite"/>'+tube('M0 0H169',bone,56)+C(0,0,59,'@bone',ice,6)+'</g>')+T(154,160,'কোটর')+T(290,376,'অস্থিমুণ্ড'):hand(1)))
add('elbow','প্রসারণ|ভাঁজ',i=>show(i?'বাইসেপস সংকুচিত হয়, ট্রাইসেপস শিথিল হয়।':'ট্রাইসেপস সংকুচিত হয়ে হাত সোজা করে।',hand(i)))
add('tissue','প্যারেনকাইমা|জাইলেম|আবরণী|পেশি',i=>{
 let s=[()=>rep(12,k=>G(82+k%4*111,100+116*Math.floor(k/4),R(-51,-53,102,106,'@leaf',22,bone)+E(0,0,40,43,'#9ad9aa')+C(-34,-28,11,'@purple'))),
 ()=>rep(3,k=>G(125+k*125,44,R(-47,0,94,356,'#795339',18,bone)+R(-32,0,64,356,'@fluid')+rep(9,j=>L('M-40 '+(23+36*j)+'l80 23',bone,7))+flow('M0 337V11',white,4,7))),
 ()=>rep(8,k=>G(53+k*56,109,R(-27,0,53,190,'@flesh',17,rose)+E(0,133,17,25,'@purple')+rep(5,j=>L('M'+(j*8-17)+' 7v-26',bone,3))))+L('M25 304H475',bone,12),
 ()=>beat(rep(5,k=>G(250,87+60*k,R(-202,-27,404,54,'@flesh',25,rose)+rep(25,j=>L('M'+(j*15-180)+' -19v39','#8c2439',5))+E(-120,-12,21,9,'@purple'))),250,232,.8,2)][i]()
 return show(['পাতলা কোষপ্রাচীরের প্যারেনকাইমা খাদ্য সঞ্চয় করে।','ফাঁপা জলবাহী নালির প্রাচীর পুরু। পানি নালির ভেতর দিয়ে ওঠে।','ঘনভাবে সাজানো কোষ নিচের টিস্যুকে রক্ষা করে।','রেখাযুক্ত পেশিতন্তু সংকুচিত হলে দৈর্ঘ্য কমে।'][i],s)
})
add('cell','ঝিল্লি|নিউক্লিয়াস|মাইটোকন্ড্রিয়া|প্রাচীর|ক্লোরোপ্লাস্ট|রসধানী',i=>{
 const hi=n=>i===n?gold:'#428780'
 let s=R(36,28,426,210,'@leaf',32,hi(3))+R(47,38,404,189,'@fluid',26,hi(0))+E(253,338,199,90,'@fluid',hi(0),5)
 s+=tap(5,R(193,65,200,119,'#34789e',32,hi(5)))+tap(4,rep(4,k=>G(92+93*k,205,E(0,0,28,15,'@leaf',hi(4),3)+L('M-14 -7V7M-4 -9V9M8 -8V8',green,5))))
 for(const y of [115,334])s+=tap(1,C(119,y,42,'@purple',hi(1),5)+C(126,y,18,'#674584'))+tap(2,G(y===115?171:326,y===115?54:y,mito()+E(0,0,57,29,'none',hi(2),4),.65))
 return show(['কোষঝিল্লি বেছে বেছে পদার্থ চলাচল নিয়ন্ত্রণ করে।','নিউক্লিয়াসে বংশগত উপাদান থাকে।','মাইটোকন্ড্রিয়ায় সবাত শ্বসনের বেশির ভাগ শক্তি মুক্ত হয়।','উদ্ভিদকোষের ঝিল্লির বাইরে দৃঢ় প্রাচীর থাকে।','পাতার সবুজ কোষে ক্লোরোপ্লাস্ট সূর্যের আলো ধরে।','পরিণত উদ্ভিদকোষের বড় রসধানীতে কোষরস থাকে।'][i],s+T(348,59,'উদ্ভিদকোষ')+T(267,402,'প্রাণিকোষ')+C(...[[253,248],[120,333],[324,333],[44,73],[186,205],[338,123]][i],16,'none',gold,5))
})
add('microscope','কম বিবর্ধন|বেশি বিবর্ধন|ফোকাস',i=>{
 let s=L('M106 129C-21 130 20 372 114 367',bone,30)+R(18,372,190,24,'@bone')+R(91,56,49,160,'@fluid')+R(84,53,62,34,'#859ca9')+R(102,206,27,35,'@seed')+R(39,267,161,18,bone)+C(61,215,22,'@seed')+L('M75 258H156',water,5)+T(104,435,'অণুবীক্ষণ যন্ত্র')
 s+='<defs><clipPath id="focus"><circle cx="342" cy="203" r="136"/></clipPath><filter id="blur"><feGaussianBlur stdDeviation="4"/></filter></defs>'+C(342,203,140,'#9fd3c2',white,5)+'<g clip-path="url(#focus)" '+(i===1?'filter="url(#blur)"':'')+'>'+rep(42,j=>{const d=i?94:48;return G(342+(j%7-3)*d,203+(Math.floor(j/7)-3)*d,R(-23,-23,46,46,'@leaf',7,white)+C(-9,6,7,'@purple'),d/48)})+'</g>'
 return show(['একসঙ্গে অনেক কোষ দেখা যায়।','বিবর্ধন বাড়লে কম কোষ দেখা যায়। স্পষ্ট করতে ফোকাস বদলাও।','ফোকাস ঠিক হলে কোষপ্রাচীর ও নিউক্লিয়াস পরিষ্কার দেখা যায়।'][i],s)
})
const chrom=(x,y,c,k=1)=>G(x,y,L('M-15 -31L15 31M15 -31L-15 31',c,10)+C(0,0,6,gold),k)
add('division mitosis','প্রোফেজ|প্রোমেটাফেজ|মেটাফেজ|অ্যানাফেজ|টেলোফেজ',i=>{
 let s=i===4?E(144,214,99,122,'@fluid')+E(357,214,99,122,'@fluid'):E(250,214,223,153,'@fluid',ice,4)
 if(i===0)s+=C(250,214,113,'#1f395a99',rose)
 if(i===4)s+=C(145,213,68,'@purple')+C(356,213,68,'@purple')
 for(let j=0;j<4;j++){
  let x=i===2?250:210+(j%2)*80,y=i<3?121+j*61:151+j*42,c=j%2?'#972a50':'#192d9f'
  if(i<3)s+=chrom(x,y,c,.82)
  for(let d of [-1,1]){
   const X=i<3?x:250+d*(i===3?81:105)
   if(i>0&&i<4)s+=L('M'+(250+201*d)+' 215L'+X+' '+y,white,2)
   if(i>=3)s+=L('M'+(X-d*13)+' '+(y-12)+'L'+X+' '+y+'l'+(-d*13)+' 12',c,8)
  }
 }
 return show(['অনুলিপি করা ক্রোমোজোম ঘনীভূত হয়।','নিউক্লিয়াসের আবরণ ভেঙে যায়। স্পিন্ডল তন্তু যুক্ত হয়।','ক্রোমোজোম বিষুবীয় তলে সাজে।','বোন ক্রোমাটিড আলাদা হয়ে বিপরীত মেরুতে যায়।','নতুন নিউক্লিয়াস তৈরি হয়। সাইটোপ্লাজম ভাগ হলে দুটি অপত্য কোষ হয়।'][i],s+T(252,421,i===4?'অপত্য কোষ':'ক্রোমোজোম',ice))
})
add('meiosis','সমসংস্থ জোড়া|প্রথম বিভাজন|দ্বিতীয় বিভাজন',i=>{
 const n=[1,2,4][i]
 return show(['সমসংস্থ ক্রোমোজোম জোড়া বাঁধে।','সমসংস্থ দুটি ক্রোমোজোম আলাদা হয়।','বোন ক্রোমাটিড পৃথক হয়। প্রতিটি কোষে এক সেট ক্রোমোজোম থাকে।'][i],rep(n,k=>G(n===1?250:130+240*(k%2),n===4?119+223*Math.floor(k/2):229,C(0,0,n===1?155:94,'@fluid',ice,3)+(i===2?L('M-20 -47L0 0L-12 50',k%2?'#932444':'#253691',17):i?chrom(0,0,k?'#932444':'#253691',1.6):chrom(-45,0,'#932444',2)+chrom(45,0,'#253691',2)))))
})
add('photo leaf','আলো ও পানি|অন্ধকার|CO₂ কম',i=>{
 let s=leaf(111,375,0,1.75)+C(80,59,35,i===1?'#455274':'@seed')+E(331,229,142,94,'@leaf',green,5)+rep(4,k=>rep(5,j=>E(245+k*54,204+j*12,24,8,'#196339',green)))
 if(i!==1)s+=rep(3,k=>track('M111 '+(51+13*k)+'L'+(224+29*k)+' 173',gold,2,2,4))
 s+=T(334,121,'ক্লোরোপ্লাস্ট')+T(237,367,'পানি',water)+T(413,367,'CO₂',ice)+T(346,52,'O₂',gold)
 if(i!==1)s+=track('M238 342L260 275',water)+track('M415 342L384 269',ice,i?7:3,i?1:4)+track('M351 184L351 71',gold,i?6:3,i?2:5)
 if(id==='photo'&&i!==1)s+=track('M319 300L319 405',gold,i?6:3,i?1:4)+T(320,441,'শর্করা',gold)
 return show(['ক্লোরোপ্লাস্টে আলো ব্যবহার করে পানি ও CO₂ থেকে শর্করা তৈরি হয়, অক্সিজেন বের হয়।','আলো না থাকলে আলোকনির্ভর ধাপ থামে। কোষের শ্বসন চলে।','আলো যথেষ্ট হলেও CO₂ কম থাকলে শর্করা তৈরির হার কমে।'][i],s)
})
add('respiration','সবাত|অক্সিজেনের ঘাটতি',i=>show(i?'পেশিকোষে গ্লুকোজ আংশিক ভেঙে ল্যাকটেট তৈরি হয়। কম শক্তি মেলে।':'অক্সিজেনের উপস্থিতিতে গ্লুকোজ সম্পূর্ণ জারিত হয়। বেশি শক্তি মেলে।',E(250,231,218,167,'@fluid')+G(283,237,mito(),2.65)+T(105,165,'গ্লুকোজ')+track(i?'M101 176L110 302':'M111 169L206 210',gold)+T(252,368,i?'ল্যাকটেট':'CO₂ ও পানি')+(i?'':track('M312 93L304 176',water)+T(311,65,'O₂'))+T(250,439,i?'কোষদ্রব্য':'মাইটোকন্ড্রিয়া')))
add('digestion','মুখ|খাদ্যনালি|পাকস্থলী|ক্ষুদ্রান্ত্র|বৃহদন্ত্র',i=>{
 const d=['M220 81H253','M253 81V208','M253 208Q324 155 318 234Q312 262 230 241','M230 241Q177 277 256 286T235 311T263 342T190 358','M190 358V271H328V372H258V424']
 let s=body+P('M246 186Q264 220 285 189C364 140 357 283 252 253Q208 254 245 234Z','@flesh')
 d.forEach((p,j)=>s+=tap(j,tube(p,i===j?gold:rose,[12,14,21,14,21][j])))
 s+=flow(d[i],white,2,3)+T(100,225,'পাকস্থলী')+L('M153 219L254 219',white,2)+T(416,309,'ক্ষুদ্রান্ত্র')+L('M361 306L290 304',white,2)
 if(i===3)s+=track('M279 339L377 383',red)+T(410,414,'রক্ত')
 return show(['লালায় শ্বেতসার ভাঙা শুরু হয়।','পেশির ঢেউ খাবারকে নিচে ঠেলে দেয়।','পাকস্থলীতে প্রোটিনের পরিপাক শুরু হয়।','ক্ষুদ্রান্ত্রের ভিলাই দিয়ে গ্লুকোজ ও অ্যামিনো অ্যাসিড রক্তে যায়।','বৃহদন্ত্রে অবশিষ্ট পানি ও কিছু লবণ শোষিত হয়।'][i],s)
})

add('taxon plantTaxon','রাজ্য|পর্ব বা বিভাগ|শ্রেণি|বর্গ|গোত্র|গণ|প্রজাতি',i=>{
 const mango=id==='plantTaxon',ranks=(mango?'Plantae Magnoliophyta Magnoliopsida Sapindales Anacardiaceae Mangifera Mangifera_indica':'Animalia Chordata Mammalia Primates Hominidae Homo Homo_sapiens').split(' ')
 return show(mango?'আমগাছ · বিস্তৃত দল থেকে একই বৈশিষ্ট্যের নির্দিষ্ট দলে।':'মানুষ · প্রতিটি পরবর্তী দলে আরও বেশি বৈশিষ্ট্য মেলে।',(mango?plant(112,337,0,.75)+E(81,256,22,36,'@seed'):G(2,75,body,.46)+L('M102 268L90 379M133 268L141 379',bone,25))+rep(7,j=>tap(j,R(221+j*3,32+j*58,269-j*6,50,i===j?'#087e74':'#264e71',13,i===j?gold:ice)+T(355,64+j*58,ranks[j].replace('_',' '),i===j?gold:white,20))))
})
add('mineral light plant variety','বাঁয়ে আলো|ওপরে আলো|ডানে আলো',i=>{
 let s=soil(353),msg=''
 if(id==='mineral'){msg=['পাতা সবুজ থাকে।','ম্যাগনেসিয়ামের ঘাটতিতে পুরোনো পাতার শিরার মাঝে সবুজ রং কমে।','তীব্র ঘাটতিতে পুরোনো পাতায় মৃত বাদামি অংশ দেখা দিতে পারে।'][i];s+=plant(267,342)+leaf(258,260,-65,1.49,['@leaf','#bdd450','#cf9b45'][i])+L('M258 260L89 186M188 231L167 191M151 211L114 220','#286f3d',5)+(i===2?E(115,200,17,12,'#935123'):'')}
 if(id==='light'){s+=C(66+i*184,51,36,'@seed')+plant(250,350,(i-1)*98,.89)+flow('M'+(66+i*184)+' 78L'+(250+(i-1)*86)+' 168',gold,2,3);msg='কাণ্ডের ছায়াযুক্ত পাশ বেশি লম্বা হলে কাণ্ড আলোর দিকে বাঁকে।'}
 if(id==='plant'){s+=R(118,45,264,349,'#689fb655',55,ice)+R(103,33,294,38,'#8da8b3')+R(129,315,242,56,'#76aaa6');s+=i===2?plant(252,319,0,.7):i===1?rep(15,j=>C(182+j%5*34,310-27*Math.floor(j/5),20,'@leaf')):leaf(209,310,41,.83);msg=['মাতৃউদ্ভিদের টিস্যুর অংশ।','কোষ বিভাজনে কোষপিণ্ড তৈরি হতে পারে।','কাণ্ড ও মূল গড়ে ছোট চারা হয়।'][i]}
 if(id==='variety'){s+=plant(137,328,0,.7)+plant(374,328,0,.7)+T(130,409,'জাত ক')+T(369,409,'জাত খ')+rep(i?4:1,j=>C(107+j*17,169+j%2*24,14,'@flesh'))+rep(i===2?6:1,j=>C(338+j*16,169+j%2*24,14,'@seed'));msg=['একই পরিবেশে দুই জাতের গাছ দেখো।','এই উদাহরণে ক জাত আগে ফুল দেয়।','পরে খ জাতেও ফুল ফোটে। একটি বৈশিষ্ট্য দিয়ে পুরো জাতের মান বোঝা যায় না।'][i]}
 return show(msg,s)
})
names.mineral[0]=['সুস্থ পাতা','ম্যাগনেসিয়াম কম','তীব্র ঘাটতি']
names.plant[0]=['টিস্যু','কোষপিণ্ড','চারা']
names.variety[0]=['চারাগাছ','আগাম ফুল','পরের ধাপ']
add('food','শর্করা|আমিষ|স্নেহ',i=>{
 const shapes=[rep(32,j=>E(122+j*41%241,119+j*33%101,14,6,white)),E(247,165,109,77,'@bone')+C(252,161,39,'@seed'),P('M250 64Q108 233 249 236Q391 230 250 64','@seed')]
 return show(['শর্করা ভেঙে গ্লুকোজ হয়।','আমিষ ভেঙে অ্যামিনো অ্যাসিড হয়।','স্নেহ ভাঙলে ফ্যাটি অ্যাসিড ও গ্লিসারল পাওয়া যায়। সমভরে স্নেহে শক্তি বেশি।'][i],E(250,169,192,116,'@fluid')+shapes[i]+track('M250 253V334',green)+T(250,392,['গ্লুকোজ','অ্যামিনো অ্যাসিড','ফ্যাটি অ্যাসিড ও গ্লিসারল'][i]))
})
add('nerve reflex','গ্রহণ|পরিবহন|সাড়া',i=>{
 const nerve='M117 227Q199 187 269 227T415 222'
 let s=rep(8,k=>G(108,225,L('M0 0L-62 -29L-91 -17M-62 -29L-79 -61','#eaac72',6),1,k*45))+C(108,225,46,'@seed')+C(111,221,18,'@purple')+L(nerve,gold,8)+rep(5,j=>G(175+45*j,208+Math.sin(j*1.4-1.2)*17+16,R(-17,-13,34,26,'@bone',11),1,Math.cos(j*1.4-1.2)*22))+rep(4,j=>L('M410 225L450 '+(163+j*42)+'l30 -6',gold,6))
 if(id==='reflex'){
  const p=['M66 380Q34 117 241 149','M241 149Q320 148 290 220','M290 220Q399 211 410 377']
  s=E(259,171,102,109,'@bone')+P('M257 165Q132 59 234 205Q130 304 261 211Q377 274 295 192Q377 62 257 165Z','@purple')+R(20,361,160,35,'@flesh')+E(397,379,74,33,'@flesh')+p.map((d,j)=>j===i?track(d,gold):L(d,j===2?red:water,7)).join('')+T(251,41,'সুষুম্নাকাণ্ড')+T(98,437,'ত্বক')+T(391,438,'পেশি')+T(82,308,'সংবেদী',ice)+T(410,295,'মোটর',rose)
 }else s+=flow(['M35 185L105 225',nerve,'M409 228L476 244'][i],white,1.5,3)+T(106,84,'ডেনড্রাইট')+T(273,153,'অ্যাক্সন')+T(390,341,'স্নায়ুপ্রান্ত')
 return show((id==='reflex'?['গ্রাহক থেকে সংবেদী স্নায়ু সংকেত বহন করে।','সুষুম্নাকাণ্ডে সংযোগকারী নিউরন সংকেত পাঠায়।','মোটর স্নায়ু থেকে সংকেত পেয়ে পেশি সংকুচিত হয়।']:['ডেনড্রাইট সংকেত গ্রহণ করে।','অ্যাক্সন ধরে বৈদ্যুতিক সংকেত এগোয়।','স্নায়ুপ্রান্তের রাসায়নিক বার্তাবাহক পরের কোষে সংকেত পৌঁছায়।'])[i],s)
})
add('hormone','পিটুইটারি|অগ্ন্যাশয়|থাইরয়েড',i=>{
 const y=[75,255,119][i]
 return show(['বৃদ্ধি হরমোন হাড়সহ বিভিন্ন টিস্যুর বৃদ্ধিতে ভূমিকা রাখে।','ইনসুলিন পেশি ও চর্বিকোষে গ্লুকোজ গ্রহণ বাড়ায়।','থাইরক্সিন কোষের বিপাকহার নিয়ন্ত্রণে সাহায্য করে।'][i],G(-95,0,body)+C(155,75,10,gold)+E(142,119,13,17,'@flesh')+E(168,119,13,17,'@flesh')+E(156,255,44,14,'@seed')+C(155,y,29,'none',gold,4)+track('M180 '+y+'Q295 182 342 200',red)+T(359,93,'রক্ত')+tissueCell(393,219,1.1)+T(388,335,'লক্ষ্যকোষ'))
})
const bloom=(i=-1)=>L('M250 417V296',green,17)+rep(2,k=>leaf(250,318,k?70:-70,.76,i===0?gold:'@leaf'))+rep(2,k=>'<g transform="translate(250 266) scale('+(k?1:-1)+' 1)">'+P('M0 0Q-196 -9 -152 -171Q-37 -191 0 0','@flesh',i===1?gold:rose,6)+'</g>')+rep(2,k=>L('M250 284Q'+(k?366:137)+' 233 '+(k?356:146)+' 155',bone,7)+E(k?356:146,149,21,31,'@seed',i===2?gold:bone,4))+L('M250 288V83',green,18)+E(250,87,39,14,'@leaf',i===3?gold:green,4)+E(250,288,54,58,'@leaf',i===4?gold:green,5)+E(250,288,31,37,bone)+C(248,289,13,'@purple')
add('flower','বৃতি|পাপড়ি|পরাগধানী|গর্ভমুণ্ড|গর্ভাশয়',i=>show(['ফুলের কুঁড়ি রক্ষা করে।','পাপড়ির রং পরাগবাহী প্রাণীকে আকর্ষণ করতে পারে।','পরাগধানীতে পরাগরেণু তৈরি হয়।','গর্ভমুণ্ডে পরাগরেণু পৌঁছানোই পরাগায়ন।','গর্ভাশয়ে ডিম্বক থাকে।'][i],bloom(i)+C(...[[193,294],[136,206],[146,148],[250,87],[250,285]][i],37,'none',gold,5)+(i===3?flow('M148 122Q144 12 252 76',gold,2,4,7):'')))
add('fertilize','পরাগায়ন|পরাগনালি|নিষেক|ফল',i=>show(['গর্ভমুণ্ডে পরাগরেণু পড়ে।','পরাগনালি গর্ভদণ্ড বেয়ে ডিম্বকে পৌঁছায়।','একটি পুংজননকোষ ডিম্বাণুর সঙ্গে যুক্ত হয়ে জাইগোট তৈরি করে।','ডিম্বক বীজে ও গর্ভাশয় ফলে পরিণত হয়।'][i],i===3?leaf(250,102,61,.9)+E(246,246,139,155,'@seed')+E(239,265,61,99,'@stone')+T(240,263,'বীজ'):bloom()+(!i?flow('M149 123Q148 6 251 77',gold):track('M250 75V248L240 278',gold,3,3,6))+(i===2?C(247,286,22,'@purple',gold,4):'')))
add('embryo','নিষেক|জাইগোট|বিভাজন|কোষপিণ্ড',i=>show(['শুক্রাণু ও ডিম্বাণুর মিলন ঘটে।','নিষিক্ত ডিম্বাণু জাইগোট।','বিভাজনে নতুন কোষ তৈরি হয়।','প্রথম দিকে মোট আয়তন তেমন না বাড়িয়ে ছোট কোষ তৈরি হয়।'][i],C(266,231,155,'#397586',ice,6)+(i===0?L('M9 207Q31 167 61 214T125 223',white)+E(122,221,17,10,white):'')+rep([1,1,2,8][i],k=>{let a=i<2?0:i===2?73:91;return G(266+a*Math.cos(k*Math.PI/4*(i===2?4:1)),231+a*Math.sin(k*Math.PI/4),C(0,0,[129,135,71,38][i],'@fluid',white)+C(i===0?33:0,0,17,'@purple'))})+(i===3?C(266,231,48,'@fluid')+C(266,231,19,'@purple'):'')))
add('dna','ক্রোমোজোম|ডিএনএ|জিন',i=>show(['ডিএনএ ও প্রোটিন মিলে ক্রোমোজোম গঠিত।','ডিএনএর দুটি সূত্র পেঁচিয়ে দ্বিসূত্রক গঠন তৈরি করে।','ডিএনএর নির্দিষ্ট অংশ জিন।'][i],i===0?chrom(250,222,'@purple',5):rep(35,k=>{const a=54+11*k,y=228+85*Math.sin(k*.36),c=i===2&&k>=12&&k<=21?gold:ice;return L('M'+a+' '+y+'V'+(456-y),c,5)+C(a,y,8,'@red')+C(a,456-y,8,'@blue')})+(i===2?T(243,88,'জিন',gold)+L('M186 124V111H286V124',gold):'')))
add('gene','Aa × Aa|AA × aa|Aa × aa',i=>{
 const a=['Aa','AA','Aa'][i],b=i?'aa':'Aa'
 return show('প্রতিটি ঘরে দুই জনকের একটি করে অ্যালিল মেলে। পূর্ণ প্রকটতার এই উদাহরণে শুধু aa-তে প্রচ্ছন্ন বৈশিষ্ট্য প্রকাশ পায়।',rep(2,j=>T(205+142*j,77,a[j],gold,30)+T(79,186+j*152,b[j],ice,30))+rep(4,k=>{const x=205+k%2*142,y=175+Math.floor(k/2)*152,p=[a[k%2],b[Math.floor(k/2)]].sort().join('');return C(x,y,64,p==='aa'?'@seed':'@purple')+T(x,y+10,p,white,30)}))
})
add('sex','X বাহী শুক্রাণু|Y বাহী শুক্রাণু',i=>show('সাধারণ XX/XY মডেলে ডিম্বাণু X বহন করে। শুক্রাণু X বা Y বহন করতে পারে।',C(128,206,80,'@fluid')+T(128,216,'X',white,34)+E(141,87,31,19,'@seed')+L('M112 87Q72 111 36 67',gold)+T(142,95,i?'Y':'X')+track('M207 209H286')+C(373,207,82,'@purple')+T(373,216,i?'XY':'XX',white,35)+T(128,351,'ডিম্বাণু')+T(373,351,'জাইগোট')))


const fish=(x,y,k=1)=>G(x,y,P('M-38 0L-69 -29V27Z','@seed')+E(0,0,48,26,'@fluid')+C(26,-7,6,ink)+L('M9 -20Q-6 0 9 20',ice,2),k)
const moth=(x,y,c)=>G(x,y,rep(2,j=>E(j?19:-19,-7,19,25,c)+E(j?14:-14,19,14,14,c))+E(0,0,5,23,ink))
add('selection','হালকা বাকল|গাঢ় বাকল|আড়াল',i=>show('বাকলের সঙ্গে মিললে শিকারির চোখে পড়ার সম্ভাবনা কমে। বংশগত রঙের এই পার্থক্য বহু প্রজন্মে জনগোষ্ঠীর গঠন বদলাতে পারে।',R(34,44,432,362,i?'#503933':'#d6b991')+rep(10,k=>L('M'+(54+k*41)+' 49q-38 109 0 189t0 160','#98684577',9))+rep(8,j=>i===2&&j%2===0?'':moth(96+j%4*98,143+Math.floor(j/4)*134,j%2?'#674534':'#f0cfac'))))
add('pond diversity','উৎপাদক|খাদক|বিয়োজক',i=>{
 const alive=id==='pond'||!i
 let s=R(0,88,500,350,'#247c95')+soil(375)+rep(alive?7:2,k=>leaf(56+65*k,391,20*Math.cos(k),.86))+rep(alive?4:1,k=>fish(101+93*k,150+83*(k%2),.75))
 if(alive||i===1)s+=rep(9,k=>C(58+k*43,317+(k%3)*11,9,'@leaf'))
 if(id==='pond')s+=E([154,287,268][i],[324,146,402][i],75,39,'none',gold,4)+rep(12,k=>C(212+9*k,397+11*Math.cos(k),6,'@purple'))
 return show((id==='pond'?['শৈবাল ও জলজ উদ্ভিদ আলো থেকে খাদ্য তৈরি করে।','প্ল্যাঙ্কটন ও ছোট মাছ অন্য জীব থেকে খাদ্য পায়।','অণুজীব মৃত জৈব পদার্থ ভেঙে খনিজ ফিরিয়ে দেয়।']:['বিভিন্ন আবাসে বিভিন্ন ধরনের জীব থাকে।','আবাস নষ্ট হলে বহু জীব খাদ্য ও আশ্রয় হারায়।','দূষণে সংবেদনশীল প্রজাতি কমতে পারে।'])[i],s)
})
names.diversity[0]=['স্বাভাবিক','আবাস হ্রাস','দূষণ']
add('chain','খাদ্যশৃঙ্খল|খাদ্যজাল|শক্তির ক্ষয়',i=>{
 let s=leaf(85,370,7,.82)+E(256,231,51,20,'@leaf')+L('M266 234l-26 -42l-28 84M291 222l39 -18',green,5)+E(403,111,56,51,'@leaf')+rep(2,k=>C(376+k*56,78,17,green)+C(376+k*56,78,8,ink))+track('M127 285L206 248',gold,2,3,i===2?20:8)+track('M290 187L348 145',gold,2,3,7)
 if(i===1)s+=moth(240,82,rose)+track('M69 242Q89 96 184 88',gold)+track('M287 81L343 95',gold)
 if(i===2)s+=flow('M242 250L265 359',rose)
 return show(['ঘাস → ঘাসফড়িং → ব্যাঙ। তীর খাদ্য থেকে খাদকের দিকে।','একই জীব একাধিক খাদ্যশৃঙ্খলে থাকতে পারে।','শ্বাসক্রিয়া ও তাপক্ষয়ে পরের স্তরে কম শক্তি পৌঁছায়।'][i],s+T(89,417,'ঘাস')+T(273,304,'ঘাসফড়িং')+T(411,203,'ব্যাঙ'))
})
if(id==='division'){
 names.division=[['বৃদ্ধি','প্রতিলিপি','বিভাজন','দুটি কোষ'],i=>{
 let s=i===3?tissueCell(126,212,1.46)+tissueCell(370,212,1.46):E(250,215,161+i*27,154,'@fluid',ice,4)
 if(i<2)s+=C(250,215,103,'@purple')+rep(4,j=>i?chrom(186+43*j,215,j%2?red:blue,.78):L('M'+(184+42*j)+' 188q33 18 3 63',j%2?red:blue,8))
 if(i===2)s+=rep(2,j=>C(146+j*210,216,78,'@purple')+rep(4,k=>L('M'+(109+j*210+k*24)+' 188q14 17 0 56',k%2?red:blue,7)))+L('M251 65V159M251 272V364',ice,5)
 return show(['কোষের বৃদ্ধি ঘটে।','বিভাজনের আগে DNA-এর প্রতিলিপি হয়।','দুই মেরুতে সমান ক্রোমোজোম যায়।','সাইটোপ্লাজম বিভক্ত হয়ে দুটি অপত্য কোষ গঠিত হয়।'][i],s)
 }]
}
const [labels,art]=names[id]
root.innerHTML='<div class="bioSwitch choices"></div><div class="stage"><svg role="img"></svg></div><div class="bioopts choices"></div><div class="bioNote" aria-live="polite"></div><div class="tools"><button class="pause">থামাও</button><button class="restart">আবার দেখো</button></div>'
const find=s=>root.querySelector(s),svg=find('svg'),pause=find('.pause'),restart=find('.restart')
let active=0,paused=false,scene=null
function render(i){
 active=i;note='';height=470
 const s=art(i)
 svg.setAttribute('viewBox','0 0 500 '+height)
 svg.innerHTML=defs+s
 svg.setAttribute('aria-label',labels[i]+' · '+note)
 svg.setCurrentTime(0)
 find('.bioNote').textContent=note
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 if(svg.hidden)scene?.select(i)
 pause.hidden=svg.hidden||!svg.querySelector('animate,animateTransform,animateMotion')
 if(paused)svg.pauseAnimations();else svg.unpauseAnimations()
}
const buttons=labels.map((label,j)=>{
 let b=document.createElement('button');b.textContent=label;b.onclick=()=>render(j);find('.bioopts').append(b);return b
})
svg.onclick=e=>{const node=e.target.closest('[data-pick]');if(node)render(+node.dataset.pick)}
pause.onclick=()=>{paused=!paused;if(paused)svg.pauseAnimations();else svg.unpauseAnimations();pause.textContent=paused?'চালাও':'থামাও'}
restart.onclick=()=>{paused=false;pause.textContent='থামাও';scene?.reset();render(0)}
render(0)
if(['cell','dna','thorax','elbow','heart','osmosis','transpire','breath','stoma','alveoli','kidney','nerve','flower'].includes(id)){
 const box=document.createElement('div');box.className='glass bio3';box.hidden=true;find('.stage').after(box)
 import('./bio3.js').then(lib=>{
  scene=lib.create(box,id)
  const sw=find('.bioSwitch')
  for(const label of ['প্রক্রিয়া','৩ডি গঠন']){
   const b=document.createElement('button');b.textContent=label;sw.append(b)
   b.setAttribute('aria-pressed',sw.children.length===1)
   b.onclick=()=>{
    for(const n of sw.children)n.setAttribute('aria-pressed',n===b)
    const spatial=b===sw.lastChild
    box.hidden=!spatial;find('.stage').hidden=svg.hidden=spatial;pause.hidden=spatial||!svg.querySelector('animate,animateTransform,animateMotion')
    if(spatial){svg.pauseAnimations();scene.select(active)}else if(!paused)svg.unpauseAnimations()
   }
  }
 }).catch(()=>box.remove())
}
})()
