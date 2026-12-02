/* مطر العيدية — Eilan Eid money rain
   أوراق نقدية بتصميم إيلان الخاص لكل دولة: ألوان قريبة من ورقها، ألوان علمها، اسم العملة بلغتها، ورمز يدل على البلد.
   ليست صوراً لعملات حقيقية (نسخ صور العملات ممنوع بدون إذن البنك المركزي). كل ورقة مكتوب عليها «هدية رقمية · EILAN».
   وضعان: «واضح» (صور ملونة ثلاثية الأبعاد) و«حروف الكود» (ASCII). */
(function(){
'use strict';
const {hex,mixc,norm3,clamp,lerp,rnd,TAU}=Eilan3D.util;
const D3=Eilan3D.D3;
const rotX=(v,a)=>{const c=Math.cos(a),s=Math.sin(a);return [v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c];};
const rotY=(v,a)=>{const c=Math.cos(a),s=Math.sin(a);return [v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c];};
const rotZ=(v,a)=>{const c=Math.cos(a),s=Math.sin(a);return [v[0]*c-v[1]*s,v[0]*s+v[1]*c,v[2]];};
const FONT='"Segoe UI",Tahoma,"PingFang SC","Hiragino Sans","Apple SD Gothic Neo","Noto Sans CJK SC",system-ui,sans-serif';

/* flag colours are drawn as horizontal bars in a stripe on the note edge */
const CURRENCIES={
 SAR:{n:'ريال سعودي',nat:'ريال سعودي',f:'🇸🇦',s:'ر.س',m:'palm',flag:['#0f7a3f','#ffffff','#0f7a3f'],d:[[10,'#9a6a3e'],[50,'#4f9a3a'],[100,'#d23b3b'],[200,'#7a8290'],[500,'#3a7cc4']]},
 EGP:{n:'جنيه مصري',nat:'جنيه مصري',f:'🇪🇬',s:'ج.م',m:'pyramids',flag:['#ce1126','#ffffff','#111111'],d:[[50,'#c0703a'],[100,'#2f8a8a'],[200,'#6b4fa8']]},
 AED:{n:'درهم إماراتي',nat:'درهم إماراتي',f:'🇦🇪',s:'د.إ',m:'falcon',flag:['#00843d','#ffffff','#111111'],d:[[50,'#7a5b9a'],[100,'#c8506a'],[500,'#2f5fa8']]},
 KWD:{n:'دينار كويتي',nat:'دينار كويتي',f:'🇰🇼',s:'د.ك',m:'towers',flag:['#007a3d','#ffffff','#ce1126'],d:[[5,'#c0504a'],[10,'#3f8f5a'],[20,'#b88a2a']]},
 QAR:{n:'ريال قطري',nat:'ريال قطري',f:'🇶🇦',s:'ر.ق',m:'dhow',flag:['#8a1538','#ffffff','#8a1538'],d:[[50,'#3f8f6a'],[100,'#2f8a8a'],[500,'#2f5fa8']]},
 BHD:{n:'دينار بحريني',nat:'دينار بحريني',f:'🇧🇭',s:'د.ب',m:'pearl',flag:['#ce1126','#ffffff','#ce1126'],d:[[5,'#3f6fb8'],[10,'#3f9a5a'],[20,'#9a7050']]},
 OMR:{n:'ريال عماني',nat:'ريال عماني',f:'🇴🇲',s:'ر.ع',m:'fort',flag:['#ffffff','#db161b','#008000'],d:[[5,'#7a4fa8'],[10,'#b0703a'],[20,'#6a50b0']]},
 JOD:{n:'دينار أردني',nat:'دينار أردني',f:'🇯🇴',s:'د.أ',m:'arches',flag:['#111111','#ffffff','#007a3d'],d:[[5,'#d0603a'],[10,'#5a5ab8'],[20,'#2f8a9a'],[50,'#8a5a7a']]},
 USD:{n:'دولار أمريكي',nat:'DOLLARS',f:'🇺🇸',s:'$',m:'laurel',flag:['#b22234','#ffffff','#3c3b6e'],d:[[20,'#5f8a6a'],[50,'#6f8f7a'],[100,'#4f8a80']]},
 EUR:{n:'يورو',nat:'EURO',f:'🇪🇺',s:'€',m:'bridge',flag:['#003399','#ffcc00','#003399'],d:[[50,'#d0803a'],[100,'#3f9a6a'],[200,'#c8a03a']]},
 TRY:{n:'ليرة تركية',nat:'TÜRK LİRASI',f:'🇹🇷',s:'₺',m:'tulip',flag:['#e30a17','#ffffff','#e30a17'],d:[[50,'#d0803a'],[100,'#3f6fae'],[200,'#b8508a']]},
 JPY:{n:'ين ياباني',nat:'円',f:'🇯🇵',s:'¥',m:'fuji',flag:['#ffffff','#bc002d','#ffffff'],d:[[1000,'#3f6fae'],[5000,'#8a5bb8'],[10000,'#a8884a']]},
 KRW:{n:'وون كوري',nat:'원',f:'🇰🇷',s:'₩',m:'pavilion',flag:['#ffffff','#cd2e3a','#0047a0'],d:[[1000,'#3f8aae'],[10000,'#3f9a6a'],[50000,'#c8903a']]},
 CNY:{n:'يوان صيني',nat:'元',f:'🇨🇳',s:'元',m:'pagoda',flag:['#de2910','#ffde00','#de2910'],d:[[20,'#9a6a4a'],[50,'#3f9a6a'],[100,'#c8404a']]}
};
for(const k in CURRENCIES)CURRENCIES[k].code=k;
const CUR_BY_LANG={ar:'SAR',en:'USD',zh:'CNY',ja:'JPY',ko:'KRW',tr:'TRY',es:'EUR',it:'EUR'};

/* ---------- original motifs (simple vector drawings) ---------- */
const MOTIF={
 palm(x,c,s){const top=[c[0]+s*.02,c[1]-s*.18];
   x.beginPath();x.moveTo(c[0]-s*.06,c[1]+s*.55);x.quadraticCurveTo(c[0]-s*.1,c[1]+s*.15,top[0]-s*.03,top[1]);x.lineTo(top[0]+s*.03,top[1]);x.quadraticCurveTo(c[0]-s*.02,c[1]+s*.15,c[0]+s*.06,c[1]+s*.55);x.closePath();x.fill();
   x.save();x.globalCompositeOperation='destination-out';x.lineWidth=s*.012;for(let i=0;i<9;i++){const yy=c[1]+s*.5-i*s*.075,xx=c[0]-s*.035*(1-i/9);x.beginPath();x.moveTo(xx-s*.05,yy);x.quadraticCurveTo(xx,yy-s*.025,xx+s*.06,yy);x.stroke();}x.restore();
   for(let f=0;f<11;f++){const a=-Math.PI*.98+f/10*Math.PI*.96,len=s*(.42+.08*Math.sin(f*1.7)),droop=s*.2*Math.pow(Math.abs(Math.cos(a)),1.2);
     const ex=top[0]+Math.cos(a)*len,ey=top[1]+Math.sin(a)*len*.75+droop,cx2=top[0]+Math.cos(a)*len*.55,cy2=top[1]+Math.sin(a)*len*.6-s*.06;
     x.lineWidth=s*.022;x.beginPath();x.moveTo(top[0],top[1]);x.quadraticCurveTo(cx2,cy2,ex,ey);x.stroke();
     x.lineWidth=s*.012;for(let k=2;k<16;k++){const t=k/16,px=(1-t)*(1-t)*top[0]+2*(1-t)*t*cx2+t*t*ex,py=(1-t)*(1-t)*top[1]+2*(1-t)*t*cy2+t*t*ey,dx=2*(1-t)*(cx2-top[0])+2*t*(ex-cx2),dy=2*(1-t)*(cy2-top[1])+2*t*(ey-cy2),L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,ll=s*.09*(1-t*.6);
       for(const sg of[-1,1]){x.beginPath();x.moveTo(px,py);x.lineTo(px+nx*ll*sg+dx/L*ll*.6,py+ny*ll*sg+dy/L*ll*.6+ll*.35);x.stroke();}}}
   for(const sd of[-1,1])for(let i=0;i<7;i++){x.beginPath();x.arc(top[0]+sd*s*(.05+(i%3)*.025),top[1]+s*(.05+Math.floor(i/3)*.035),s*.02,0,TAU);x.fill();}},
 pyramids(x,c,s){x.beginPath();x.arc(c[0]+s*.3,c[1]-s*.32,s*.1,0,TAU);x.fill();[[-.12,.5,.42],[.22,.5,.3],[-.42,.5,.22]].forEach(([dx,by,h])=>{x.beginPath();x.moveTo(c[0]+dx*s-h*s*.9,c[1]+by*s*.6);x.lineTo(c[0]+dx*s,c[1]+by*s*.6-h*s*1.4);x.lineTo(c[0]+dx*s+h*s*.9,c[1]+by*s*.6);x.closePath();x.fill();});
   x.globalAlpha*=.5;x.fillRect(c[0]-s*.6,c[1]+s*.3,s*1.2,s*.04);},
 falcon(x,c,s){x.beginPath();x.moveTo(c[0],c[1]-s*.3);x.quadraticCurveTo(c[0]+s*.1,c[1]-s*.32,c[0]+s*.12,c[1]-s*.22);x.lineTo(c[0]+s*.06,c[1]-s*.2);x.lineTo(c[0]+s*.08,c[1]-s*.05);
   x.quadraticCurveTo(c[0]+s*.5,c[1]-s*.25,c[0]+s*.62,c[1]-s*.05);x.quadraticCurveTo(c[0]+s*.35,c[1]+s*.02,c[0]+s*.1,c[1]+s*.12);x.lineTo(c[0]+s*.16,c[1]+s*.45);x.lineTo(c[0],c[1]+s*.32);x.lineTo(c[0]-s*.16,c[1]+s*.45);
   x.lineTo(c[0]-s*.1,c[1]+s*.12);x.quadraticCurveTo(c[0]-s*.35,c[1]+s*.02,c[0]-s*.62,c[1]-s*.05);x.quadraticCurveTo(c[0]-s*.5,c[1]-s*.25,c[0]-s*.08,c[1]-s*.05);x.lineTo(c[0]-s*.06,c[1]-s*.22);x.closePath();x.fill();},
 towers(x,c,s){[[-.3,.75,.11],[0,1,.16],[.25,.45,0]].forEach(([dx,h,r])=>{const bx=c[0]+dx*s,top=c[1]+s*.45-h*s*.95;x.lineWidth=s*.035;x.beginPath();x.moveTo(bx,c[1]+s*.45);x.lineTo(bx,top);x.stroke();
   if(r){x.beginPath();x.arc(bx,top+h*s*.38,r*s,0,TAU);x.fill();if(h>.9){x.beginPath();x.arc(bx,top+h*s*.13,r*s*.55,0,TAU);x.fill();}}});x.fillRect(c[0]-s*.5,c[1]+s*.44,s,s*.04);},
 dhow(x,c,s){x.beginPath();x.moveTo(c[0]-s*.5,c[1]+s*.18);x.lineTo(c[0]+s*.55,c[1]+s*.14);x.quadraticCurveTo(c[0]+s*.35,c[1]+s*.35,c[0]-s*.3,c[1]+s*.34);x.closePath();x.fill();
   x.beginPath();x.moveTo(c[0]-s*.05,c[1]+s*.16);x.lineTo(c[0]+s*.42,c[1]-s*.45);x.quadraticCurveTo(c[0]+s*.25,c[1]-s*.05,c[0]-s*.05,c[1]+s*.16);x.fill();
   x.beginPath();x.moveTo(c[0]-s*.1,c[1]+s*.16);x.lineTo(c[0]-s*.35,c[1]-s*.25);x.quadraticCurveTo(c[0]-s*.3,c[1],c[0]-s*.1,c[1]+s*.16);x.fill();
   x.lineWidth=s*.025;for(let i=0;i<3;i++){x.beginPath();for(let k=0;k<=20;k++){const px=c[0]-s*.6+k*s*.06,py=c[1]+s*(.42+i*.08)+Math.sin(k*.9+i)*s*.015;k?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();}},
 pearl(x,c,s){x.beginPath();x.moveTo(c[0],c[1]+s*.35);for(let i=0;i<=12;i++){const a=Math.PI+i/12*Math.PI;x.lineTo(c[0]+Math.cos(a)*s*.5,c[1]+s*.35+Math.sin(a)*s*.55);}x.closePath();x.fill();
   x.save();x.globalCompositeOperation='destination-out';x.lineWidth=s*.02;for(let i=1;i<12;i++){const a=Math.PI+i/12*Math.PI;x.beginPath();x.moveTo(c[0],c[1]+s*.35);x.lineTo(c[0]+Math.cos(a)*s*.48,c[1]+s*.35+Math.sin(a)*s*.52);x.stroke();}x.restore();
   x.beginPath();x.arc(c[0],c[1]+s*.38,s*.12,0,TAU);x.fill();},
 fort(x,c,s){x.fillRect(c[0]-s*.45,c[1]-s*.05,s*.9,s*.5);x.fillRect(c[0]-s*.2,c[1]-s*.35,s*.4,s*.35);for(let i=0;i<6;i++)x.fillRect(c[0]-s*.45+i*s*.165,c[1]-s*.13,s*.09,s*.09);for(let i=0;i<3;i++)x.fillRect(c[0]-s*.2+i*s*.15,c[1]-s*.43,s*.1,s*.09);
   x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(c[0]-s*.09,c[1]+s*.45);x.lineTo(c[0]-s*.09,c[1]+s*.2);x.arc(c[0],c[1]+s*.2,s*.09,Math.PI,0);x.lineTo(c[0]+s*.09,c[1]+s*.45);x.fill();x.restore();},
 arches(x,c,s){x.beginPath();x.moveTo(c[0]-s*.5,c[1]-s*.12);x.lineTo(c[0],c[1]-s*.42);x.lineTo(c[0]+s*.5,c[1]-s*.12);x.closePath();x.fill();x.fillRect(c[0]-s*.52,c[1]-s*.12,s*1.04,s*.07);
   for(let i=0;i<6;i++)x.fillRect(c[0]-s*.46+i*s*.18,c[1]-s*.02,s*.08,s*.44);x.fillRect(c[0]-s*.55,c[1]+s*.42,s*1.1,s*.06);},
 laurel(x,c,s){x.lineWidth=s*.04;x.beginPath();x.ellipse(c[0],c[1],s*.34,s*.42,0,0,TAU);x.stroke();x.beginPath();
   for(let i=0;i<5;i++){const a=-Math.PI/2+i/5*TAU;x.lineTo(c[0]+Math.cos(a)*s*.18,c[1]+Math.sin(a)*s*.18);const b=a+TAU/10;x.lineTo(c[0]+Math.cos(b)*s*.075,c[1]+Math.sin(b)*s*.075);}x.closePath();x.fill();
   for(const sd of[-1,1])for(let i=0;i<7;i++){const a=Math.PI/2+sd*(.4+i*.32);x.beginPath();x.ellipse(c[0]+Math.cos(a)*s*.48,c[1]+Math.sin(a)*s*.52,s*.07,s*.03,a+sd*.8,0,TAU);x.fill();}},
 bridge(x,c,s){x.lineWidth=s*.06;x.beginPath();x.moveTo(c[0]-s*.6,c[1]+s*.1);x.lineTo(c[0]+s*.6,c[1]+s*.1);x.stroke();
   for(let i=0;i<3;i++){const cx=c[0]-s*.4+i*s*.4;x.beginPath();x.arc(cx,c[1]+s*.45,s*.18,Math.PI,0);x.lineWidth=s*.05;x.stroke();x.fillRect(cx-s*.2,c[1]+s*.1,s*.04,s*.36);}
   x.beginPath();x.moveTo(c[0]-s*.2,c[1]+s*.1);x.lineTo(c[0]-s*.2,c[1]-s*.25);x.arc(c[0],c[1]-s*.25,s*.2,Math.PI,0);x.lineTo(c[0]+s*.2,c[1]+s*.1);x.lineWidth=s*.06;x.stroke();},
 tulip(x,c,s){x.lineWidth=s*.05;x.beginPath();x.moveTo(c[0],c[1]+s*.5);x.quadraticCurveTo(c[0]-s*.05,c[1]+s*.15,c[0],c[1]-s*.05);x.stroke();
   x.beginPath();x.ellipse(c[0]-s*.15,c[1]+s*.3,s*.18,s*.05,-.6,0,TAU);x.fill();
   x.beginPath();x.moveTo(c[0]-s*.22,c[1]-s*.45);x.lineTo(c[0]-s*.1,c[1]-s*.3);x.lineTo(c[0],c[1]-s*.5);x.lineTo(c[0]+s*.1,c[1]-s*.3);x.lineTo(c[0]+s*.22,c[1]-s*.45);x.bezierCurveTo(c[0]+s*.26,c[1]-s*.12,c[0]+s*.12,c[1]-s*.02,c[0],c[1]-s*.02);x.bezierCurveTo(c[0]-s*.12,c[1]-s*.02,c[0]-s*.26,c[1]-s*.12,c[0]-s*.22,c[1]-s*.45);x.fill();},
 fuji(x,c,s){x.beginPath();x.arc(c[0]+s*.32,c[1]-s*.3,s*.13,0,TAU);x.fill();x.beginPath();x.moveTo(c[0]-s*.62,c[1]+s*.4);x.lineTo(c[0]-s*.12,c[1]-s*.22);x.lineTo(c[0]+s*.12,c[1]-s*.22);x.lineTo(c[0]+s*.62,c[1]+s*.4);x.closePath();x.globalAlpha*=.6;x.fill();x.globalAlpha/=.6;
   x.beginPath();x.moveTo(c[0]-s*.2,c[1]-s*.12);x.lineTo(c[0]-s*.12,c[1]-s*.22);x.lineTo(c[0]+s*.12,c[1]-s*.22);x.lineTo(c[0]+s*.2,c[1]-s*.12);x.lineTo(c[0]+s*.1,c[1]-s*.05);x.lineTo(c[0],c[1]-s*.12);x.lineTo(c[0]-s*.1,c[1]-s*.05);x.closePath();x.fill();},
 pavilion(x,c,s){x.beginPath();x.moveTo(c[0]-s*.62,c[1]-s*.12);x.quadraticCurveTo(c[0],c[1]-s*.2,c[0]+s*.62,c[1]-s*.12);x.quadraticCurveTo(c[0]+s*.4,c[1]-s*.28,c[0]+s*.3,c[1]-s*.42);x.lineTo(c[0]-s*.3,c[1]-s*.42);x.quadraticCurveTo(c[0]-s*.4,c[1]-s*.28,c[0]-s*.62,c[1]-s*.12);x.fill();
   for(let i=0;i<5;i++)x.fillRect(c[0]-s*.42+i*s*.2,c[1]-s*.12,s*.05,s*.48);x.fillRect(c[0]-s*.55,c[1]+s*.36,s*1.1,s*.07);},
 pagoda(x,c,s){for(let i=0;i<4;i++){const w=s*(.6-i*.12),y=c[1]+s*.38-i*s*.24;x.beginPath();x.moveTo(c[0]-w,y);x.quadraticCurveTo(c[0],y-s*.08,c[0]+w,y);x.lineTo(c[0]+w*.7,y-s*.1);x.lineTo(c[0]-w*.7,y-s*.1);x.closePath();x.fill();x.fillRect(c[0]-w*.55,y,w*1.1,s*.12);}
   x.lineWidth=s*.03;x.beginPath();x.moveTo(c[0],c[1]-s*.58);x.lineTo(c[0],c[1]-s*.42);x.stroke();}
};


/* guilloche rosette (spirograph rings), the classic banknote ornament */
function rosette(x,c,R,alpha){x.save();x.lineWidth=.7;
  [[R,R*.27,R*.62,48],[R*.86,R*.19,R*.5,36],[R*.7,R*.13,R*.38,30]].forEach(([a,b,d,k],i)=>{x.strokeStyle=`rgba(255,255,255,${alpha*(1-i*.15)})`;x.beginPath();
    x.beginPath();for(let j=0;j<=900;j++){const t=j/900*TAU,r=a-b+b*Math.cos(k*t)*.5,rr=r+d*.08*Math.sin(k*t*2);const px=c[0]+Math.cos(t)*rr,py=c[1]+Math.sin(t)*rr;j?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();
    x.beginPath();for(let j=0;j<=900;j++){const t=j/900*TAU,r=a-b*.6+b*.6*Math.cos(k*t+Math.PI)*.5;const px=c[0]+Math.cos(t)*r,py=c[1]+Math.sin(t)*r;j?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();});
  x.restore();}
const ARAB={SAR:1,EGP:1,AED:1,KWD:1,QAR:1,BHD:1,OMR:1,JOD:1};
function medallion(x,C,c,R,dark,lite,back){
  rosette(x,c,R*1.12,back?.22:.32);
  // eight-point star frame for Arab currencies, a scalloped ring for the rest
  x.save();x.translate(c[0],c[1]);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.4;
  if(ARAB[C.cur||'']||ARAB[C.code]){for(const rot of[0,Math.PI/4]){x.save();x.rotate(rot);x.strokeRect(-R*.66,-R*.66,R*1.32,R*1.32);x.restore();}}
  else{x.beginPath();for(let i=0;i<=240;i++){const a=i/240*TAU,r=R*.82+R*.04*Math.sin(a*16);i?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(Math.cos(a)*r,Math.sin(a)*r);}x.stroke();}
  // the disk
  const g=x.createRadialGradient(-R*.2,-R*.25,R*.05,0,0,R*.62);g.addColorStop(0,'rgba(255,255,255,.97)');g.addColorStop(1,lite);
  x.fillStyle=g;x.beginPath();x.arc(0,0,R*.62,0,TAU);x.fill();x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=2;x.stroke();
  x.strokeStyle=dark;x.globalAlpha=.35;x.lineWidth=.8;x.beginPath();x.arc(0,0,R*.56,0,TAU);x.stroke();x.globalAlpha=1;x.restore();
  // engraved emblem inside the disk: solid tone + fine hatching
  const S=Math.ceil(R*1.3),o=document.createElement('canvas');o.width=o.height=S*2;const y=o.getContext('2d');
  y.fillStyle='#000';y.strokeStyle='#000';y.lineCap='round';y.lineJoin='round';MOTIF[C.m](y,[S,S+R*.02],R*.78);
  y.globalCompositeOperation='source-in';const lg=y.createLinearGradient(0,0,S*2,S*2);lg.addColorStop(0,dark);lg.addColorStop(1,dark);y.fillStyle=lg;y.fillRect(0,0,S*2,S*2);
  y.globalCompositeOperation='source-atop';y.strokeStyle='rgba(255,255,255,.28)';y.lineWidth=.8;for(let i=-S*2;i<S*4;i+=3){y.beginPath();y.moveTo(i,0);y.lineTo(i+S*2,S*2);y.stroke();}
  const hl=y.createLinearGradient(0,0,S*2,S*2);hl.addColorStop(0,'rgba(255,255,255,.25)');hl.addColorStop(.5,'rgba(255,255,255,0)');y.fillStyle=hl;y.fillRect(0,0,S*2,S*2);
  x.save();x.globalAlpha=back?.55:.92;x.drawImage(o,c[0]-S,c[1]-S);x.restore();
}

/* ---------- one note (front or back) drawn on a canvas ---------- */
function drawNote(C,amt,col,W,H,back){
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),base=hex(col),lite=mixc(base,[255,255,255],.45),dark=mixc(base,[0,0,0],.45);
  const rgb=v=>`rgb(${v.map(Math.round).join(',')})`;
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,rgb(lite));g.addColorStop(.5,rgb(base));g.addColorStop(1,rgb(dark));x.fillStyle=g;x.fillRect(0,0,W,H);
  // fine guilloche lines
  x.strokeStyle='rgba(255,255,255,.13)';x.lineWidth=1;for(let k=0;k<16;k++){x.beginPath();for(let i=0;i<=60;i++){const px=i/60*W,py=H*(.12+k*.05)+Math.sin(i*.35+k*.7)*H*.04;i?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();}
  const mc=back?[W*.5,H*.5]:[W*.69,H*.5];
  // frame + flag stripe
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=H*.025;x.strokeRect(H*.05,H*.05,W-H*.1,H-H*.1);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=H*.01;x.strokeRect(H*.09,H*.09,W-H*.18,H-H*.18);
  const fw=W*.055,fx=back?W-H*.09-fw:H*.09;C.flag.forEach((fc,i)=>{x.fillStyle=fc;x.fillRect(fx,H*.09+i*(H-H*.18)/3,fw,(H-H*.18)/3+1);});
  // medallion: guilloche rosette + engraved emblem
  medallion(x,C,mc,H*(back?.46:.4),rgb(dark),rgb(lite),back);
  const F=(w,sz)=>`${w} ${sz}px ${FONT}`,fit=(t,max,sz,w)=>{let s=sz;x.font=F(w,s);while(x.measureText(t).width>max&&s>6){s--;x.font=F(w,s);}};
  x.fillStyle='#ffffff';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=H*.03;
  const big=amt.toLocaleString('en');
  if(back){x.textAlign='center';fit(big,W*.5,H*.42,900);x.fillText(big,W*.5,H*.5);fit('EILAN DOLL',W*.4,H*.08,800);x.fillText('EILAN DOLL',W*.5,H*.84);}
  else{x.textAlign='center';fit(big,W*.36,H*.38,900);x.fillText(big,W*.32,H*.52);
    fit(C.nat,W*.42,H*.1,800);x.fillText(C.nat,W*.32,H*.2);
    x.textAlign='left';fit(big,W*.15,H*.11,900);x.fillText(big,fw+H*.16,H*.83);x.textAlign='right';fit(big,W*.15,H*.11,900);x.fillText(big,W-H*.14,H*.18);
    // medallion with the currency symbol
    x.shadowBlur=0;x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.arc(W*.9,H*.74,H*.11,0,TAU);x.fill();x.fillStyle=rgb(dark);x.textAlign='center';fit(C.s,H*.17,H*.11,900);x.fillText(C.s,W*.9,H*.75);
    x.fillStyle='rgba(255,255,255,.8)';fit('هدية رقمية · EILAN',W*.3,H*.06,700);x.fillText('هدية رقمية · EILAN',W*.6,H*.88);}
  return c;
}

/* ---------- the gift ---------- */
D3.money={wk:'eid',occ:['eid','success','birthday'],ph:'eid',tint:'green',reveal:2.2,zoom:.25,twoSided:true,lf:true,
  kind:cfg=>cfg.style==='code'?'ascii':'custom',
  build(S){const C=CURRENCIES[S.cfg.cur]||CURRENCIES.SAR,want=C.d.filter(d=>!S.cfg.amt||String(d[0])===String(S.cfg.amt)),use=want.length?want:C.d;
    const code=S.cfg.style==='code',NW=code?72:420,NH=code?34:196;
    S.art=use.map(d=>{const col=S.cfg.c?'#'+hex(S.tint).map(v=>v.toString(16).padStart(2,'0')).join(''):d[1];return {amt:d[0],front:drawNote(C,d[0],col,NW,NH,false),back:code?null:drawNote(C,d[0],col,NW,NH,true)};});
    const N=code?9:11;S.notes=[];
    for(let k=0;k<N;k++)S.notes.push({art:k%S.art.length,x:(k/(N-1)-.5)*3.4+rnd(-.3,.3),z:rnd(-1,.6),sp:rnd(.3,.48),off:k*.47+rnd(0,.3),ax:rnd(.25,.7),ay:rnd(.2,.55),az:rnd(-.5,.5),ph:Math.random()*TAU});
    S.spark=Array.from({length:60},()=>[Math.random(),Math.random(),rnd(.3,1),Math.random()*TAU]);
    if(!code)return [];
    // code mode: sample the note pictures into points
    const P=[];S.notes.forEach((n,k)=>{const cv=S.art[n.art].front,d=cv.getContext('2d').getImageData(0,0,NW,NH).data;
      for(let j=0;j<NH;j+=1.15)for(let i=0;i<NW;i+=1.15){const o=((j|0)*NW+(i|0))*4,c=[d[o],d[o+1],d[o+2]],v=Math.max(...c)/255;
        const p=[0,0,0,0,0,1,...c,0,i/NW-.5,j/NH-.5,.35+.9*v];p.k=k;P.push(p);}});
    return P;},
  tr(S,t){return S.notes.map(n=>({y:2.3-((t*n.sp+n.off)%5),a:t*n.ax+n.ph,b:t*n.ay+n.ph*2,c:n.az+Math.sin(t+n.ph)*.4,x:n.x+Math.sin(t*.8+n.ph)*.25,z:n.z}));},
  animate(S,P,t){const tr=D3.money.tr(S,t);
    for(const p of P){const T=tr[p.k];let q=[p[10]*1.3,p[11]*.6,.05*Math.sin(p[10]*3+t*3)],n=[0,0,1];
      q=rotZ(rotY(rotX(q,T.a),T.b),T.c);n=rotZ(rotY(rotX(n,T.a),T.b),T.c);p[0]=q[0]+T.x;p[1]=q[1]+T.y;p[2]=q[2]+T.z;const N=norm3(...n);p[3]=N[0];p[4]=N[1];p[5]=N[2];}},
  // clear mode: real pictures, tumbling in 3D (affine mapping per note)
  draw(ctx,t,dt,S,W,H,cfg){
    const g=ctx.createRadialGradient(W/2,H*.4,0,W/2,H*.4,Math.max(W,H)*.8);g.addColorStop(0,'#10251a');g.addColorStop(1,'#030806');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    for(const s of S.spark){ctx.globalAlpha=s[2]*(.3+.3*Math.sin(t*2+s[3]));ctx.fillStyle='#f5c242';ctx.fillRect(s[0]*W,((s[1]+t*.02*s[2])%1)*H,2,2);}ctx.globalAlpha=1;
    const tr=D3.money.tr(S,t),cx=W/2,cy=H*(cfg.bare?.5:.43),sc=S.m*.25,L=[-.45,.62,-.64],fade=clamp(t/1);
    const proj=v=>{const f=2.6/(2.6+v[2]);return [cx+v[0]*sc*f,cy-v[1]*sc*f,v[2]];};
    const list=S.notes.map((n,k)=>{const T=tr[k],R=v=>{const q=rotZ(rotY(rotX(v,T.a),T.b),T.c);return [q[0]+T.x,q[1]+T.y,q[2]+T.z];};
      const p0=proj(R([-.65,.3,0])),p1=proj(R([.65,.3,0])),p2=proj(R([-.65,-.3,0])),nn=rotZ(rotY(rotX([0,0,1],T.a),T.b),T.c);
      return {n,p0,p1,p2,z:(p1[2]+p2[2])/2,lum:.55+.45*Math.abs(nn[0]*L[0]+nn[1]*L[1]+nn[2]*L[2])};}).sort((a,b)=>b.z-a.z);
    for(const q of list){const A=S.art[q.n.art],{p0,p1,p2}=q;const cross=(p1[0]-p0[0])*(p2[1]-p0[1])-(p1[1]-p0[1])*(p2[0]-p0[0]);
      let img=A.front,o0=p0,o1=p1,o2=p2;if(cross<0){img=A.back;o0=p1;o1=p0;o2=[p1[0]+p2[0]-p0[0],p1[1]+p2[1]-p0[1]];}
      const iw=img.width,ih=img.height;
      ctx.save();ctx.transform((o1[0]-o0[0])/iw,(o1[1]-o0[1])/iw,(o2[0]-o0[0])/ih,(o2[1]-o0[1])/ih,o0[0],o0[1]);
      ctx.globalAlpha=fade;ctx.drawImage(img,0,0);
      ctx.globalAlpha=fade*(1-q.lum)*.75;ctx.fillStyle='#000';ctx.fillRect(0,0,iw,ih);
      const sh=Math.pow(q.lum,8)*.35;if(sh>.02){ctx.globalAlpha=fade*sh;ctx.fillStyle='#fff';ctx.fillRect(0,0,iw,ih);}
      ctx.restore();}
  },
  cam(){return {yaw:0,pitch:0,tx:0,ty:0};}};

Eilan3D.CURRENCIES=CURRENCIES;Eilan3D.CUR_BY_LANG=CUR_BY_LANG;Eilan3D.drawNote=drawNote;
})();
