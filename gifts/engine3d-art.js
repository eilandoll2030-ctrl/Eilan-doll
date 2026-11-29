/* فنّ الكود من إيلان — Eilan Code-Art gifts (3D, shaded code characters)
   ثقب أسود، مطر العيدية، وردة تتفتح، خاتم ألماس، أسماك ذهبية، باقة زنبق تكبر، قطعة كيك الميلاد.
   كلها أفكار وكود أصلي من إيلان دول. تُضاف إلى Eilan3D.D3 */
(function(){
'use strict';
const {hex,mixc,norm3,clamp,lerp,rnd,easeOut,TAU,hash}=Eilan3D.util;
const D3=Eilan3D.D3;
const rotY=(x,y,z,a)=>{const c=Math.cos(a),s=Math.sin(a);return [x*c+z*s,y,-x*s+z*c];};
const rotX=(x,y,z,a)=>{const c=Math.cos(a),s=Math.sin(a);return [x,y*c-z*s,y*s+z*c];};
const rotZ=(x,y,z,a)=>{const c=Math.cos(a),s=Math.sin(a);return [x*c-y*s,x*s+y*c,z];};
// a point: [x,y,z,nx,ny,nz,r,g,b,kind,a,b,lumMul,emissive]
const pt=(x,y,z,n,c,k,a,b,lf)=>{const p=[x,y,z,n[0],n[1],n[2],c[0],c[1],c[2],k||0,a||0,b||0,lf==null?1:lf];return p;};
function textMask(txt,W,H,font){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let fs=H*.82;
  const F=()=>x.font=`900 ${fs}px ${font||'"Segoe UI",Tahoma,"PingFang SC","Hiragino Sans","Apple SD Gothic Neo","Noto Sans CJK SC",system-ui,sans-serif'}`;F();
  while(x.measureText(txt).width>W*.96&&fs>6){fs-=1;F();}x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(txt,W/2,H/2);return x.getImageData(0,0,W,H).data;}

/* ================= 1. black hole ================= */
D3.blackhole={wk:'world',occ:['love','anyday','success'],ph:'love',tint:'gold',kind:'ascii',reveal:3,zoom:.34,unit:.3,bb:true,stars:true,
  build(S){const P=[],T=S.cfg.c?hex(S.tint):null;
    const temp=r=>{const k=clamp((r-1.25)/2);return T?mixc(mixc(T,[255,255,255],.6),mixc(T,[60,10,0],.55),k):mixc(mixc([255,248,225],[255,176,70],clamp(k*1.6)),[150,40,8],clamp(k*1.4-.4));};
    for(let i=0;i<11000;i++){const r=1.3+Math.pow(Math.random(),1.6)*1.9,ph=Math.random()*TAU,c=temp(r);const p=pt(0,rnd(-.025,.025)*(r-1),0,[0,1,0],c,1,r,ph);p.c0=c;P.push(p);}
    for(let i=0;i<2600;i++){const u=Math.random()*TAU,v=Math.acos(rnd(-1,1)),n=[Math.sin(v)*Math.cos(u),Math.cos(v),Math.sin(v)*Math.sin(u)];const p=pt(n[0]*.98,n[1]*.98,n[2]*.98,n,[0,0,0],2);p[13]=0;P.push(p);}
    // lensed light: photon ring + the far side of the disk bent over the top and under the bottom (drawn facing the camera)
    for(let i=0;i<2400;i++){const a=Math.random()*TAU,rr=1.04+Math.pow(Math.random(),3)*.12,c=temp(1.3);const p=pt(Math.cos(a)*rr,Math.sin(a)*rr,.6,[0,0,-1],mixc(c,[255,255,255],.3),9);p.ring=1;P.push(p);}
    for(let i=0;i<3200;i++){const a=rnd(.04,.96)*Math.PI,rr=1.12+Math.pow(Math.random(),1.8)*.85,top=Math.random()<.72,c=temp(1.3+(rr-1.12)*2);
      const p=pt(Math.cos(a)*rr,(top?1:-1)*Math.sin(a)*rr*(top?.62:.3),.7,[0,0,-1],c,9,rr,a);p.arc=top?1:-1;P.push(p);}
    return P;},
  animate(S,P,t){const pitch=.42+.3*Math.sin(t*.18),grow=easeOut(clamp(t/2.6));S.pitch=pitch;
    for(const p of P){if(p[9]===1){const r=p[10]*(1+2.2*(1-grow)),w=.55*Math.pow(p[10],-1.5),a=p[11]+t*w*2.2+(1-grow)*4;p[0]=Math.cos(a)*r;p[2]=Math.sin(a)*r;
        const dop=1+.65*Math.cos(a+.3);p[12]=clamp(dop*.9,.2,1.6)*(grow*.8+.2);}
      else if(p[9]===9){const pulse=.85+.15*Math.sin(t*1.7+p[11]*3);p[13]=p.ring?.95*grow:clamp((1-(p[10]-1.12)/.9)*.9,.08,1)*pulse*grow*(p.arc<0?.55:1)*(.6+.5*Math.sin(pitch));}}},
  shade(p,d){return .35+.65*Math.max(0,d);},lf:true,
  cam(S,t){return {yaw:.25*Math.sin(t*.12),pitch:S.pitch||.42,roll:-.12,tx:0,ty:0};}};

/* currencies for the Eid money rain — Eilan's own note design (symbol + amount + colours), never a copy of a real banknote */
const CURRENCIES={
 SAR:{n:'ريال سعودي',f:'🇸🇦',s:'ر.س',d:[[50,'#e08a3a'],[100,'#8a5bd1'],[500,'#3fae6a']]},
 EGP:{n:'جنيه مصري',f:'🇪🇬',s:'ج.م',d:[[50,'#d4783a'],[100,'#4f7fd1'],[200,'#7a5bc4']]},
 AED:{n:'درهم إماراتي',f:'🇦🇪',s:'د.إ',d:[[50,'#7a5bc4'],[100,'#d24a5a'],[500,'#3a6fd1']]},
 KWD:{n:'دينار كويتي',f:'🇰🇼',s:'د.ك',d:[[5,'#d24a5a'],[10,'#3fae6a'],[20,'#e0a03a']]},
 QAR:{n:'ريال قطري',f:'🇶🇦',s:'ر.ق',d:[[50,'#3fae6a'],[100,'#2fa59a'],[500,'#3a6fd1']]},
 BHD:{n:'دينار بحريني',f:'🇧🇭',s:'د.ب',d:[[5,'#e0a03a'],[10,'#3fae6a'],[20,'#d24a5a']]},
 OMR:{n:'ريال عماني',f:'🇴🇲',s:'ر.ع',d:[[5,'#d24a5a'],[10,'#e0a03a'],[20,'#3fae6a']]},
 JOD:{n:'دينار أردني',f:'🇯🇴',s:'د.أ',d:[[10,'#7a5bc4'],[20,'#3a9fd1'],[50,'#d4783a']]},
 USD:{n:'دولار أمريكي',f:'🇺🇸',s:'$',d:[[20,'#4f9a6a'],[50,'#6aa07a'],[100,'#5a9a8a']]},
 EUR:{n:'يورو',f:'🇪🇺',s:'€',d:[[50,'#e08a3a'],[100,'#3fae6a'],[200,'#e0c03a']]},
 TRY:{n:'ليرة تركية',f:'🇹🇷',s:'₺',d:[[50,'#e08a3a'],[100,'#4f7fd1'],[200,'#d24a8a']]},
 JPY:{n:'ين ياباني',f:'🇯🇵',s:'¥',d:[[1000,'#4f7fd1'],[5000,'#a26bd1'],[10000,'#c9a050']]},
 KRW:{n:'وون كوري',f:'🇰🇷',s:'₩',d:[[1000,'#4f9fd1'],[10000,'#3fae6a'],[50000,'#e0a03a']]},
 CNY:{n:'يوان صيني',f:'🇨🇳',s:'元',d:[[20,'#a26b4a'],[50,'#3fae6a'],[100,'#d24a5a']]}
};
const CUR_BY_LANG={ar:'SAR',en:'USD',zh:'CNY',ja:'JPY',ko:'KRW',tr:'TRY',es:'EUR',it:'EUR'};
/* ================= 2. Eid money rain (generic notes, no real currency) ================= */
D3.money={wk:'eid',occ:['eid','success','birthday'],ph:'eid',tint:'green',kind:'ascii',reveal:2.2,zoom:.25,twoSided:true,lf:true,
  build(S){const P=[],TW=72,TH=34,CUR=CURRENCIES[S.cfg.cur]||CURRENCIES.SAR;
    const denoms=CUR.d.filter(d=>!S.cfg.amt||String(d[0])===String(S.cfg.amt));const use=denoms.length?denoms:CUR.d;
    const texFor=amt=>{const c=document.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d');const F=(w,sz)=>`${w} ${sz}px "Segoe UI",Tahoma,"PingFang SC","Hiragino Sans","Apple SD Gothic Neo",system-ui,sans-serif`;
      x.fillStyle='#7a7a7a';x.fillRect(0,0,TW,TH);x.strokeStyle='#e8e8e8';x.lineWidth=2;x.strokeRect(2,2,TW-4,TH-4);x.strokeStyle='#2a2a2a';x.lineWidth=1;x.strokeRect(5,5,TW-10,TH-10);
      for(let i=0;i<7;i++){x.strokeStyle='rgba(255,255,255,.16)';x.beginPath();x.arc(TW*.72,TH/2,4+i*2.2,0,TAU);x.stroke();}
      x.fillStyle='#d8d8d8';x.beginPath();x.ellipse(TW*.77,TH/2,9,11,0,0,TAU);x.fill();x.fillStyle='#262626';x.textAlign='center';x.textBaseline='middle';
      let fs=11;x.font=F(900,fs);while(x.measureText(CUR.s).width>17&&fs>5){fs--;x.font=F(900,fs);}x.fillText(CUR.s,TW*.77,TH/2+1);
      x.fillStyle='#ffffff';const big=String(amt);fs=22;x.font=F(900,fs);while(x.measureText(big).width>TW*.46&&fs>6){fs--;x.font=F(900,fs);}x.fillText(big,TW*.33,TH/2+1);
      x.font=F(800,6);x.fillText(big,12,9);x.fillText(CUR.s,TW-12,TH-8);
      return x.getImageData(0,0,TW,TH).data;};
    const texs=use.map(d=>({amt:d[0],col:S.cfg.c?hex(S.tint):hex(d[1]),tex:texFor(d[0])}));
    const N=9;S.notes=[];
    for(let k=0;k<N;k++){const T=texs[k%texs.length];S.notes.push({x:(k/(N-1)-.5)*3.2+rnd(-.3,.3),z:rnd(-1,.6),sp:rnd(.32,.5),off:k*.51+rnd(0,.3),ax:rnd(.25,.7),ay:rnd(.2,.55),az:rnd(-.5,.5),ph:Math.random()*TAU});
      for(let j=0;j<TH;j+=1.15)for(let i=0;i<TW;i+=1.15){const v=T.tex[((j|0)*TW+(i|0))*4]/255;const c=mixc(mixc(T.col,[10,30,20],.45),mixc(T.col,[255,255,255],.25),v);
        const txt=v>.92;const p=pt(0,0,0,[0,0,1],txt?mixc(T.col,[255,255,255],.75):c,0,i/TW-.5,j/TH-.5,txt?1.35:.2+.7*v);p.k=k;P.push(p);}}
    return P;},
  animate(S,P,t){const tr=[];for(const n of S.notes){const y=2.3-((t*n.sp+n.off)%5);tr.push({y,a:t*n.ax+n.ph,b:t*n.ay+n.ph*2,c:n.az+Math.sin(t+n.ph)*.4,x:n.x+Math.sin(t*.8+n.ph)*.25,z:n.z});}
    for(const p of P){const T=tr[p.k],u=p[10]*1.3,v=p[11]*.6,bend=.05*Math.sin(u*3+t*3);let q=[u,v,bend],n=[-.15*Math.cos(u*3+t*3),0,1];
      q=rotX(...q,T.a);n=rotX(...n,T.a);q=rotY(...q,T.b);n=rotY(...n,T.b);q=rotZ(...q,T.c);n=rotZ(...n,T.c);
      p[0]=q[0]+T.x;p[1]=q[1]+T.y;p[2]=q[2]+T.z;const nn=norm3(...n);p[3]=nn[0];p[4]=nn[1];p[5]=nn[2];}},
  cam(){return {yaw:0,pitch:0,tx:0,ty:0};}};

/* ================= 3. a 3D rose that blooms ================= */
D3.rose3d={wk:'forYou',occ:['love','anniversary','thanks'],ph:'love',tint:'red',kind:'ascii',reveal:5.2,zoom:.42,twoSided:true,lf:true,cy:.36,
  build(S){const P=[],base=hex(S.tint);S.petals=[];
    const LAY=6;for(let k=0;k<LAY;k++){const n=k<1?3:5;for(let i=0;i<n;i++){const id=S.petals.length;S.petals.push({k,th:i/n*TAU+k*.62,H:(.24+.055*k)*1.45,W:(.07+.022*k)*1.45,r0:(.006+.016*k)*1.45,y0:-.03*k});
      for(let q=0;q<520+k*60;q++){const u=Math.sqrt(Math.random()),v=rnd(-1,1);const c=mixc(mixc(base,[60,0,10],.5),base,clamp(u*1.5));const p=pt(0,0,0,[0,0,1],u>.86?mixc(c,[255,255,255],.22):c,1,u,v);p.id=id;P.push(p);}}}
    // sepals
    for(let i=0;i<5;i++)for(let q=0;q<90;q++){const u=Math.random(),v=rnd(-1,1),th=i/5*TAU+.3;const p=pt(0,0,0,[0,1,0],[40,150,70],2,u,v);p.th=th;P.push(p);}
    // stem (curved) + thorns
    for(let q=0;q<1800;q++){const s=Math.random(),a=Math.random()*TAU,cx=.06*Math.sin(s*3),y=.05-s*1.35;P.push(pt(cx+Math.cos(a)*.035,y,Math.sin(a)*.035,[Math.cos(a),0,Math.sin(a)],mixc([30,120,55],[70,190,95],Math.random()),3,s));}
    // leaves
    [[.5,1,-.4],[.9,-1,.8]].forEach(([s,side,rot])=>{for(let q=0;q<700;q++){const u=Math.random(),v=rnd(-1,1),w=.12*Math.sin(Math.PI*u)*v;
      let L=[side*u*.62,u*.16-u*u*.22,w*1.4];L=rotY(...L,rot);const vein=Math.abs(v)<.1?.6:1;const p=pt(.06*Math.sin(s*3)+L[0],.05-s*1.35+L[1],L[2],norm3(...rotY(0,1,.3,rot)),mixc([25,110,50],[80,200,105],u*.6+Math.random()*.3),4,s,u,vein);P.push(p);}});
    return P;},
  animate(S,P,t){const grow=clamp(t/1.4),bloom=easeOut(clamp((t-1.1)/3.6));
    for(const p of P){const k=p[9];
      if(k===3||k===4){p._h=p[10]>grow;continue;}
      if(k===1){const P2=S.petals[p.id],u=p[10],v=p[11],open=lerp(.03+.015*P2.k,.04+.065*P2.k,bloom),al=open+u*u*(.08+.32*Math.pow(P2.k/5,2))*bloom,hs=lerp(.55,1,bloom);
        const dir=[Math.sin(al)*Math.cos(P2.th),Math.cos(al),Math.sin(al)*Math.sin(P2.th)],tan=[-Math.sin(P2.th),0,Math.cos(P2.th)],w=v*P2.W*Math.pow(Math.sin(Math.PI*Math.min(1,u*.92+.08)),.6)*hs,cup=-.25*P2.W*v*v*hs;
        const rad=[Math.cos(P2.th),0,Math.sin(P2.th)];
        p[0]=rad[0]*P2.r0+dir[0]*u*P2.H*hs+tan[0]*w+rad[0]*cup;p[1]=.12+P2.y0+dir[1]*u*P2.H*hs;p[2]=rad[2]*P2.r0+dir[2]*u*P2.H*hs+tan[2]*w+rad[2]*cup;
        const n=norm3(Math.cos(al)*rad[0],-Math.sin(al),Math.cos(al)*rad[2]);p[3]=n[0];p[4]=n[1];p[5]=n[2];p._h=grow<.9;p[12]=.75+.35*(1-Math.abs(v));}
      if(k===2){const u=p[10],v=p[11],th=p.th,al=1.1+u*.6;p[0]=Math.cos(th)*(.05+u*.15*Math.sin(al))+(-Math.sin(th))*v*.03;p[1]=.1-u*.05;p[2]=Math.sin(th)*(.05+u*.15)+Math.cos(th)*v*.03;p._h=grow<.9;}}},
  cam(S,t){return {yaw:t*.42,pitch:.28+.08*Math.sin(t*.4),tx:0,ty:-.12};}};

/* ================= 4. diamond ring ================= */
D3.ring3d={wk:'forever',occ:['engagement','wedding','anniversary'],ph:'engagement',tint:'gold',kind:'ascii',reveal:2,zoom:.36,fadeIn:1.2,cy:.45,
  build(S){const P=[],band=S.cfg.c?hex(S.tint):[226,228,238];
    for(let i=0;i<7000;i++){const a=Math.random()*TAU,b=Math.random()*TAU,R=.9,r=.1;const n=[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)];
      P.push(pt(Math.cos(a)*(R+r*Math.cos(b)),-.25+Math.sin(a)*0+r*Math.sin(b)*1.0,Math.sin(a)*(R+r*Math.cos(b)),n,band,1,a,b));}
    // ring stands upright: rotate band about X so it faces the viewer
    for(const p of P){const q=rotX(p[0],p[1]+.25,p[2],Math.PI/2),n=rotX(p[3],p[4],p[5],Math.PI/2);p[0]=q[0];p[1]=q[1]-.15;p[2]=q[2];p[3]=n[0];p[4]=n[1];p[5]=n[2];}
    // diamond: table + crown + pavilion (faceted)
    const top=.98,gir=1.12,tab=1.2,F=16;
    for(let i=0;i<5200;i++){const f=(Math.random()*F)|0,af=(f+.5)/F*TAU,a=af+rnd(-.5,.5)/F*TAU,part=Math.random();let x,y,z,n;
      if(part<.18){const r=Math.sqrt(Math.random())*.13;x=Math.cos(a)*r;z=Math.sin(a)*r;y=tab;n=[0,1,0];}
      else if(part<.48){const s=Math.random(),r=lerp(.13,.24,s);x=Math.cos(a)*r;z=Math.sin(a)*r;y=lerp(tab,gir,s);n=norm3(Math.cos(af)*.6,1,Math.sin(af)*.6);}
      else{const s=Math.random(),r=lerp(.24,0,s);x=Math.cos(a)*r;z=Math.sin(a)*r;y=lerp(gir,top-.12,s);n=norm3(Math.cos(af),-.7,Math.sin(af));}
      P.push(pt(x,y,z,n,[235,245,255],2,f));}
    // prongs
    for(let k=0;k<4;k++){const a=k/4*TAU+.4;for(let i=0;i<120;i++){const s=Math.random();P.push(pt(Math.cos(a)*(.25-s*.02),lerp(.92,1.17,s),Math.sin(a)*(.25-s*.02),[Math.cos(a),0,Math.sin(a)],band,1));}}
    S.glints=[];return P;},
  shade(p,d,t){if(p[9]===2){const sp=Math.pow(Math.max(0,d),22),tw=hash(p[10],Math.floor(t*6))>.86?.6:0;return .3+.45*Math.max(0,d)+sp*1.6+tw;}return .2+.6*Math.max(0,d)+Math.pow(Math.max(0,d),30)*1.4;},
  cam(S,t){return {yaw:t*.7,pitch:.12+.1*Math.sin(t*.5),tx:0,ty:-.1};}};

/* ================= 5. goldfish school ================= */
function fishLocal(p,t,ph,st){ // returns local coords for template point p (kind in p.fk)
  const k=p.fk,a=p[10],b=p[11];let x,y,z,n,c,lf=1;
  if(k===0){const u=a,th=b,r=st.R*Math.pow(Math.sin(Math.PI*(u*.86+.07)),.75);x=.42-u*.62;y=Math.sin(th)*r*1.2;z=Math.cos(th)*r*.7+.05*Math.sin(u*4-t*7+ph)*u;n=norm3(u<.15?.6:0,Math.sin(th),Math.cos(th)*1.3);
    c=mixc(st.c0,st.c1,u*.8+(Math.sin(th)>.3?-.2:.1));lf=1.1;}
  else if(k===1){const s=a,ang=b*st.spread+Math.PI,len=st.tail*s,wv=Math.sin(s*3.2-t*6+b*1.5+ph)*.12*s;x=-.2+Math.cos(ang)*len;y=Math.sin(ang)*len;z=wv+.05*Math.sin(t*7+ph)*s;n=[0,0,1];
    c=mixc(st.c1,st.c2,s);lf=(.5+.4*s)*(.6+.4*Math.abs(Math.sin(b*30)));}
  else if(k===2){const v=a,h=b;x=.15-v*.3-h*.06;y=st.R*1.1+h*.13*Math.sin(Math.PI*v);z=Math.sin(v*4-t*5+ph)*.03*h;n=[0,.2,1];c=mixc(st.c1,st.c2,h);lf=.55+.35*h;}
  else{const s=a,an=b*.5-1.1+Math.sin(t*6+ph)*.3;x=.12+Math.cos(an)*s*.14;y=-.06+Math.sin(an)*s*.14;z=.1;n=[0,0,1];c=mixc(st.c1,st.c2,.6);lf=.7;}
  return [x,y,z,n,c,lf];}
D3.goldfish={wk:'joy',occ:['anyday','birthday','success'],ph:'general',tint:'gold',kind:'ascii',reveal:2,zoom:.38,twoSided:true,lf:true,bubbles:true,fadeIn:1,
  build(S){const P=[],T=S.cfg.c?hex(S.tint):null;
    const st={R:.17,tail:.34,spread:.85,c0:T?mixc(T,[255,255,255],.25):[255,178,70],c1:T||[255,120,20],c2:T?mixc(T,[255,255,255],.6):[255,215,170]};S.st=st;
    S.fish=[[-.2,.55,.2,.28,1,1],[1.2,-.35,-.6,.22,-1,.8],[-1.5,-.05,.8,.3,1,.9],[.6,.9,-1.4,.2,-1,.65],[2,.2,-.9,.25,1,.7],[-.9,-.85,.1,.26,-1,.85],[.1,-1.25,-1.6,.18,1,.6]].map((f,i)=>({x0:f[0]*.65,y:f[1],z:f[2],sp:f[3],dir:f[4],sc:f[5],ph:i*1.7}));
    S.fish.forEach((F,fi)=>{const n=Math.round(2600*F.sc);for(let i=0;i<n;i++){const r=Math.random();let fk,a,b;
      if(r<.5){fk=0;a=Math.random();b=Math.random()*TAU;}else if(r<.85){fk=1;a=Math.sqrt(Math.random());b=rnd(-1,1);}else if(r<.95){fk=2;a=Math.random();b=Math.random();}else{fk=3;a=Math.random();b=rnd(-1,1);}
      const p=pt(0,0,0,[0,0,1],[0,0,0],0,a,b);p.fk=fk;p.fi=fi;P.push(p);}
      for(let i=0;i<40;i++){const th=Math.random()*TAU,r=Math.sqrt(Math.random())*.025;const p=pt(0,0,0,[0,0,1],[20,10,0],0,0,0);p.eye=[.33+Math.cos(th)*r,.05+Math.sin(th)*r];p.fi=fi;p.fk=9;P.push(p);}});
    return P;},
  animate(S,P,t){const W=2.3;const tr=S.fish.map(F=>{let x=F.x0+F.dir*t*F.sp;x=((x+W)%(2*W)+2*W)%(2*W)-W;return {x,y:F.y+.08*Math.sin(t*.9+F.ph),z:F.z,yaw:(F.dir>0?0:Math.PI)+.25*Math.sin(t*.7+F.ph),sc:F.sc,ph:F.ph};});
    for(const p of P){const T=tr[p.fi];let x,y,z,n,c,lf;
      if(p.fk===9){x=p.eye[0];y=p.eye[1];z=.1;n=[0,0,1];c=[25,12,5];lf=.35;}else[x,y,z,n,c,lf]=fishLocal(p,t,T.ph,S.st);
      const q=rotY(x*T.sc,y*T.sc,z*T.sc,T.yaw),nn=rotY(...n,T.yaw);p[0]=q[0]+T.x;p[1]=q[1]+T.y;p[2]=q[2]+T.z;const N=norm3(...nn);p[3]=N[0];p[4]=N[1];p[5]=N[2];p[6]=c[0];p[7]=c[1];p[8]=c[2];p[12]=lf;}},
  cam(){return {yaw:0,pitch:.05,tx:0,ty:0};}};

/* ================= 6. lily bouquet that grows ================= */
D3.lilies={wk:'forYou',occ:['love','mothersday','thanks'],ph:'mom',tint:'pink',kind:'ascii',reveal:7.2,zoom:.42,twoSided:true,lf:true,cy:.44,bareCy:.56,
  build(S){const P=[],pink=hex(S.tint);S.fl=[];
    const tops=[[0,1.05,0],[-.45,.85,.2],[.48,.9,-.1],[-.25,.62,-.45],[.3,.6,.42],[-.62,.45,-.2],[.66,.42,.25],[.05,.5,.55]];
    tops.forEach(([x,y,z],i)=>{const base=[x*.12,-1.25,z*.12],ctrl=[x*.4,0,z*.4];S.fl.push({top:[x,y,z],axis:norm3(x*.9,1.2,z*.9),t0:3.2+i*.22,white:i===7||i===5});
      for(let q=0;q<230;q++){const s=Math.random(),pp=[lerp(lerp(base[0],ctrl[0],s),lerp(ctrl[0],x,s),s),lerp(lerp(base[1],ctrl[1],s),lerp(ctrl[1],y,s),s),lerp(lerp(base[2],ctrl[2],s),lerp(ctrl[2],z,s),s)],a=Math.random()*TAU;
        P.push(pt(pp[0]+Math.cos(a)*.018,pp[1],pp[2]+Math.sin(a)*.018,[Math.cos(a),0,Math.sin(a)],mixc([40,140,50],[120,210,80],Math.random()*.6),1,s,i));}
      for(let l=0;l<5;l++){const s=.2+l*.14,side=l%2?1:-1,rot=Math.random()*TAU;const pp=[lerp(lerp(base[0],ctrl[0],s),lerp(ctrl[0],x,s),s),lerp(lerp(base[1],ctrl[1],s),lerp(ctrl[1],y,s),s),lerp(lerp(base[2],ctrl[2],s),lerp(ctrl[2],z,s),s)];
        for(let q=0;q<70;q++){const u=Math.random(),v=rnd(-1,1);let L=[side*u*.3,u*.2-u*u*.12,v*.04*Math.sin(Math.PI*u)];L=rotY(...L,rot);
          P.push(pt(pp[0]+L[0],pp[1]+L[1],pp[2]+L[2],norm3(...rotY(0,1,.4,rot)),mixc([60,160,60],[150,220,90],u*.7),2,s,i));}}
      const white=i===7||i===5,col=white?[255,246,240]:pink;
      for(let pe=0;pe<6;pe++)for(let q=0;q<(white?140:260);q++){const u=Math.sqrt(Math.random()),v=rnd(-1,1);const p=pt(0,0,0,[0,1,0],col,3,u,v);p.fi=i;p.pe=pe;p.spot=!white&&u<.45&&Math.random()<.08;P.push(p);}
      if(!white)for(let q=0;q<6;q++)for(let r=0;r<10;r++){const p=pt(0,0,0,[0,1,0],r>7?[240,120,30]:[230,230,170],4,r/9,q);p.fi=i;P.push(p);}});
    return P;},
  animate(S,P,t){const grow=easeOut(clamp(t/2.6));
    for(const p of P){const k=p[9];
      if(k===1){p._h=p[10]>grow;continue;}
      if(k===2){p._h=p[10]>grow-.05||t<1+p[10]*1.5;continue;}
      const F=S.fl[p.fi],open=easeOut(clamp((t-F.t0)/2)),bud=clamp((t-F.t0+1.6)/1.2);p._h=bud<=0;if(p._h)continue;
      const ax=F.axis,ref=Math.abs(ax[1])<.9?[0,1,0]:[1,0,0];let e1=norm3(ax[1]*ref[2]-ax[2]*ref[1],ax[2]*ref[0]-ax[0]*ref[2],ax[0]*ref[1]-ax[1]*ref[0]);const e2=[ax[1]*e1[2]-ax[2]*e1[1],ax[2]*e1[0]-ax[0]*e1[2],ax[0]*e1[1]-ax[1]*e1[0]];
      if(k===3){const u=p[10],v=p[11],az=p.pe/6*TAU+(p.pe%2?.25:0),be=lerp(.12,1.15,open)+u*u*.9*open,L=lerp(.18,.44,open)*Math.min(1,bud*1.4),Wd=lerp(.04,.12,open)*Math.sin(Math.PI*Math.min(1,u*.95+.05));
        const rad=[e1[0]*Math.cos(az)+e2[0]*Math.sin(az),e1[1]*Math.cos(az)+e2[1]*Math.sin(az),e1[2]*Math.cos(az)+e2[2]*Math.sin(az)],tan=[-e1[0]*Math.sin(az)+e2[0]*Math.cos(az),-e1[1]*Math.sin(az)+e2[1]*Math.cos(az),-e1[2]*Math.sin(az)+e2[2]*Math.cos(az)];
        const d=[ax[0]*Math.cos(be)+rad[0]*Math.sin(be),ax[1]*Math.cos(be)+rad[1]*Math.sin(be),ax[2]*Math.cos(be)+rad[2]*Math.sin(be)];
        for(let j=0;j<3;j++)p[j]=F.top[j]+d[j]*u*L+tan[j]*v*Wd;
        const n=norm3(rad[0]*Math.cos(be)-ax[0]*Math.sin(be),rad[1]*Math.cos(be)-ax[1]*Math.sin(be),rad[2]*Math.cos(be)-ax[2]*Math.sin(be));p[3]=n[0];p[4]=n[1];p[5]=n[2];
        const g=[110,190,80],base=F.white?[255,246,240]:S.pinkC||(S.pinkC=hex(S.tint));const c=mixc(g,mixc(base,[255,255,255],Math.abs(v)>.8?.45:0),clamp(open*1.4));
        p[6]=c[0];p[7]=c[1];p[8]=c[2];p[12]=p.spot&&open>.5?.35:(.75+.3*(1-Math.abs(v)))*(Math.abs(v)<.12&&!F.white?.85:1);}
      if(k===4){p._h=open<.6;const az=p[11]/6*TAU,s=p[10];for(let j=0;j<3;j++)p[j]=F.top[j]+ax[j]*s*.2+(e1[j]*Math.cos(az)+e2[j]*Math.sin(az))*s*.07;p[13]=p[10]>.7?.95:.6;}}},
  cam(S,t){return {yaw:.35*Math.sin(t*.25),pitch:.08,tx:0,ty:-.22};}};

/* ================= 7. birthday cake slice + candle + marquee lights ================= */
D3.cakeslice={wk:'bday',occ:['birthday'],ph:'birthday',tint:'pink',kind:'ascii',reveal:4.2,zoom:.5,bb:true,lf:true,cy:.5,bareCy:.5,
  build(S){const P=[],fro=mixc(hex(S.tint),[255,255,255],.55),A0=-.55,A1=.55,R=1,Y0=-.34,Y1=.36;S.confetti={on:false,list:[]};
    const layer=y=>{const k=(y-Y0)/(Y1-Y0);return k>.93?fro:(k>.62&&k<.7)||(k>.3&&k<.37)?[255,240,220]:(k>.7&&k<.73)?[220,60,90]:[205,140,75];};
    for(let i=0;i<4200;i++){const r=Math.sqrt(Math.random())*R,a=rnd(A0,A1);P.push(pt(Math.cos(a)*r,Y1,Math.sin(a)*r,[0,1,0],fro,1));}
    for(let i=0;i<2600;i++){const a=rnd(A0,A1),y=rnd(Y0,Y1);P.push(pt(Math.cos(a)*R,y,Math.sin(a)*R,[Math.cos(a),0,Math.sin(a)],y>Y1-.06-.04*Math.max(0,Math.sin(a*30))?fro:[230,190,140],1));}
    for(const A of[A0,A1])for(let i=0;i<3200;i++){const r=Math.random()*R,y=rnd(Y0,Y1),n=[-Math.sin(A)*(A<0?-1:1),0,Math.cos(A)*(A<0?-1:1)];P.push(pt(Math.cos(A)*r,y,Math.sin(A)*r,n,layer(y),1,0,0,(.85+.15*hash(r*40|0,y*60|0))));}
    const SPR=[[255,90,120],[91,180,255],[245,194,66],[120,230,140],[190,140,255]];for(let i=0;i<120;i++){const r=Math.sqrt(Math.random())*R*.95,a=rnd(A0+.03,A1-.03);const p=pt(Math.cos(a)*r,Y1+.01,Math.sin(a)*r,[0,1,0],SPR[i%5],1);p[13]=.85;P.push(p);}
    for(let i=0;i<1800;i++){const r=Math.sqrt(Math.random())*.78,a=Math.random()*TAU;P.push(pt(Math.cos(a)*r+.45,Y0-.04,Math.sin(a)*r,[0,1,0],[190,200,225],1,0,0,.55));}
    // candle
    const cx=.5,cz=0;for(let i=0;i<900;i++){const a=Math.random()*TAU,y=Y1+Math.random()*.5;P.push(pt(cx+Math.cos(a)*.04,y,cz+Math.sin(a)*.04,[Math.cos(a),0,Math.sin(a)],Math.sin(a*1+y*40)>0?[235,40,60]:[255,240,240],2));}
    for(let i=0;i<240;i++){const p=pt(cx,0,cz,[0,0,-1],[255,200,90],3,Math.random(),rnd(-1,1));P.push(p);}S.flameAt=[cx,Y1+.55,cz];
    // marquee: the birthday word in light bulbs (facing the camera)
    const words=S.word.split(/\s+/),lines=words.length>1?[words.slice(0,Math.ceil(words.length/2)).join(' '),words.slice(Math.ceil(words.length/2)).join(' ')]:[S.word];
    P.forEach(p=>{p[0]-=.5;});S.flameAt[0]-=.5;
    lines.forEach((ln,li)=>{const MW=220,MH=46,d=textMask(ln,MW,MH);const col=li?mixc(hex(S.tint),[255,255,255],.2):[255,206,90];
      for(let y=0;y<MH;y+=2)for(let x=0;x<MW;x+=2)if(d[(y*MW+x)*4+3]>120){const p=pt((x/MW-.5)*2.5,(lines.length>1?(li?1.2:1.62):1.4)-(y/MH)*.45,0,[0,0,-1],col,9,x/2+y/2,li);p[13]=0;P.push(p);}});
    return P;},
  animate(S,P,t){const lit=t>2.2,mk=clamp((t-2.6)/.8);if(lit)S.confetti.on=t>2.8;
    for(const p of P){if(p[9]===3){const u=p[10],v=p[11],h=.16*(lit?clamp((t-2.2)/.4):0)*(.9+.15*Math.sin(t*13+u*5));p[0]=S.flameAt[0]+v*.035*Math.sin(Math.PI*u)+Math.sin(t*9)*.006*u;p[1]=S.flameAt[1]-.06+u*h;p[2]=S.flameAt[2];p[13]=lit?(.65+.35*Math.sin(t*20+u*9))*(u<.25?.7:1):0;p._h=!lit;p[6]=255;p[7]=u>.5?220:150;p[8]=u>.5?130:40;}
      else if(p[9]===9){const on=((Math.floor(p[10]/3)+Math.floor(t*6))%4)!==0;p[13]=mk*(on?1:.28);}}},
  cam(S,t){return {yaw:-.8+.4*Math.sin(t*.35),pitch:.42,tx:0,ty:-.3};}};

Eilan3D.CURRENCIES=CURRENCIES;Eilan3D.CUR_BY_LANG=CUR_BY_LANG;
})();
