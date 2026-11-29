/* Eilan Workshop — shared engine for personalised occasion kits (cube style, live preview, PDF).
   Each kit page sets window.KIT (config) before loading this file. */
(function(){
'use strict';
var K=window.KIT;if(!K)return;
var W=1754,H=1240,UNLOCKED=false,NOMARK=false,BARE=new URLSearchParams(location.search).get('bare')==='1';
var EN=new URLSearchParams(location.search).get('lang')==='en';
function A(a){return a==null?'':(typeof a==='string'?a:(EN?a[1]:a[0]))}
function T(s){var p=String(s).split('|');return EN&&p[1]!==undefined?p[1]:p[0]}
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function bi(a){return esc(a[0])+'|'+esc(a[1])}

/* ---------- page shell ---------- */
var CUBES='<div class="cubes" aria-hidden="true"><i style="background:#0F6B44"></i><i style="background:#1E44C8"></i><i style="background:#E2B450;transform:translateY(-7px)"></i><i style="background:#4A2A8F"></i><i style="background:#07341F"></i><i style="background:#0B1F5E"></i></div>';
function stepH(n,label){return '<h2><span class="n">'+n+'</span><span data-t="'+bi(label)+'"></span></h2>'}
function fieldHTML(f){var id='f_'+f.k,lab='<label class="f" for="'+id+'" data-t="'+bi(f.label)+'"></label>';
 if(f.type==='textarea')return lab+'<textarea id="'+id+'" maxlength="'+(f.max||120)+'"></textarea>';
 return lab+'<input type="'+(f.type||'text')+'" id="'+id+'"'+(f.max?' maxlength="'+f.max+'"':'')+'>'}
function fieldsHTML(group){var fs=K.fields.filter(function(f){return(f.group||'basic')===group}),h='',i=0;
 while(i<fs.length){var f=fs[i];if(f.half&&fs[i+1]&&fs[i+1].half){h+='<div class="row2"><div>'+fieldHTML(f)+'</div><div>'+fieldHTML(fs[i+1])+'</div></div>';i+=2}else{h+=fieldHTML(f);i++}}return h}
function shell(){var n=1,steps='<div class="step">'+stepH(n++,['الأساسيات','The basics'])+fieldsHTML('basic')+'</div>'+
 '<div class="step">'+stepH(n++,['شكل الباقة','Kit style'])+'<div class="seg" id="theme"></div></div>';
 if(K.list)steps+='<div class="step">'+stepH(n++,K.list.label)+'<div class="chips" id="lst"></div><div class="add"><input type="text" id="lstIn" maxlength="24" data-ph="'+bi(K.list.addPh)+'" aria-label="add"><button class="btn" type="button" id="lstAdd" data-t="أضف|Add"></button></div><div class="err" id="lstErr"></div></div>';
 if(K.cards)steps+='<div class="step">'+stepH(n++,K.cards.label)+'<div class="list tasks" id="crd"></div><button class="btn" type="button" id="crdAdd" data-t="'+bi(K.cards.addLabel)+'"></button></div>';
 if(K.fields.some(function(f){return f.group==='end'}))steps+='<div class="step">'+stepH(n++,K.endLabel)+fieldsHTML('end')+'</div>';
 steps+='<div class="step">'+stepH(n++,['الصفحات اللي تبيها','Pages to include'])+'<div class="chips" id="pagesSel"></div></div>';
 return '<header class="top"><a class="brand" href="/"><img src="/assets/logo/eilan-icon.svg" alt=""><span><b data-t="إيلان دول|EILAN DOLL"></b><small data-t="ورشة إيلان|Eilan Workshop"></small></span></a><span class="sp"></span><button class="ib" id="langBtn" type="button">EN</button><a class="ib" href="/templates" data-t="القوالب|Templates"></a><a class="ib" href="/" data-t="الرئيسية|Home"></a></header>'+
 '<main class="wrap"><section class="hero">'+CUBES+'<div><div class="eyebrow">EILAN WORKSHOP · '+esc(K.eyebrow)+'</div><h1 data-t="'+bi(K.title)+'"></h1><p class="lead" data-t="'+bi(K.lead)+'"></p></div></section>'+
 '<section class="box" aria-labelledby="eT"><h2 class="t" id="eT"><span data-t="١ · باقة تخصّصها إيلان|1 · Made by Eilan for you"></span><span class="badge" data-t="الأسهل|Easiest"></span></h2><p class="d" data-t="'+bi(K.eDesc)+'"></p><div class="gal" id="galE"></div><div class="row"><span class="price" data-t="السعر قريبًا|Price coming soon"></span><a class="btn g" href="#make" data-t="صمّم باقتك تحت|Design yours below"></a></div></section>'+
 '<section class="box cv" aria-labelledby="cT"><h2 class="t" id="cT" data-t="٢ · قوالب كانفا تعدّلها بنفسك|2 · Canva templates you edit yourself"></h2><p class="d" data-t="'+bi(K.cDesc)+'"></p><div class="gal" id="galC" style="display:none"></div><div class="opts">'+
 '<div class="opt"><b data-t="القالب الفاضي|Blank template"></b><span data-t="نفس التصميم بدون كلام، تكتب كل شي بنفسك.|Same design, no text — write everything yourself."></span><span class="price" data-t="السعر قريبًا|Price coming soon"></span></div>'+
 '<div class="opt"><b data-t="القالب الجاهز (المثال)|Ready template (the sample)"></b><span data-t="'+bi(K.readyDesc)+'"></span><span class="price" data-t="السعر قريبًا|Price coming soon"></span></div>'+
 '<div class="opt"><b data-t="القالبين مع بعض|Both templates"></b><span data-t="الفاضي والجاهز في طلب واحد.|Blank and ready in one order."></span><span class="price" data-t="السعر قريبًا|Price coming soon"></span></div></div>'+
 '<div class="row"><span></span><button class="btn" type="button" id="soonBtn" data-t="يفتح البيع قريبًا|Sales open soon"></button></div><p class="soon" id="soonMsg" role="status"></p></section>'+
 '<h2 id="make" style="font-family:\'Reem Kufi\',var(--ui);font-size:22px;margin:6px 0 2px" data-t="صمّم باقة إيلان|Design your Eilan kit"></h2><p class="lead" style="margin-bottom:12px" data-t="أي شي تكتبه أو تختاره يتغيّر في المعاينة على طول. والخانة اللي تتركها فاضية تطلع بكلام المثال.|Whatever you type or pick updates the preview instantly. Empty fields use the sample text."></p>'+
 '<div class="grid"><form class="panel" id="form" autocomplete="off" onsubmit="return false">'+steps+'</form>'+
 '<aside class="prev"><div class="pv-h"><b data-t="معاينة باقتك|Your kit preview"></b><small id="pvCount"></small></div><div class="pages" id="pages"></div><div class="buy"><button class="btn g full" type="button" id="dl" data-t="حمّل نسخة المعاينة PDF|Download the preview PDF"></button><p data-t="هذي نسخة معاينة عليها كلمة «معاينة». النسخة النظيفة الجاهزة للطباعة تفتح بعد الشراء، والبيع يفتح قريبًا.|This preview carries a “preview” mark. The clean print-ready version unlocks after purchase — sales open soon."></p></div><p class="note" data-t="الباقة تُبنى في جهازك وما تنرسل بياناتك لأي مكان. للاستخدام الشخصي فقط، وإعادة بيعها غير مسموحة.|The kit is built on your device; your details are not sent anywhere. Personal use only — reselling is not allowed."></p></aside></div></main>'}
document.body.insertAdjacentHTML('afterbegin',shell());

/* ---------- state ---------- */
var THEMES=[
 {id:'blue',n:['ليل أزرق','Blue night'],sky1:'#0B1F5E',sky2:'#07080C',acc:'#1E44C8',card:'#0B1F5E'},
 {id:'purple',n:['ليل بنفسجي','Purple night'],sky1:'#251147',sky2:'#07080C',acc:'#4A2A8F',card:'#251147'},
 {id:'green',n:['ليل أخضر','Green night'],sky1:'#07341F',sky2:'#07080C',acc:'#0F6B44',card:'#07341F'}];
var st={theme:K.theme||'blue',pages:{}};
K.fields.forEach(function(f){st[f.k]=f.init||''});
if(K.list)st.list=K.list.items.map(function(b){return{t:[b[0],b[1]],on:!!b[2]}});
if(K.cards)st.cards=K.cards.items.map(function(x){return{role:x[0],who:x[1]||''}});
K.pages.forEach(function(p){st.pages[p.id]=1});
var SAMPLE0=JSON.parse(JSON.stringify(st));
function txt(v){return typeof v==='string'?v:A(v)}
function F(k){for(var i=0;i<K.fields.length;i++)if(K.fields[i].k===k)return K.fields[i];return null}
function raw(k){var v=st[k];return v==null?'':String(v).trim()}
function val(k){var f=F(k),v=raw(k);if(!f)return v;if(f.type==='time')return t12(v||f.init||'');if(f.type==='date')return dateStr(v);return v||A(f.def)}
function t12(v){if(!v)return'';var p=v.split(':'),h=+p[0],m=p[1]||'00',am=h<12;h=h%12||12;return h+':'+m+' '+(EN?(am?'AM':'PM'):(am?'ص':'م'))}
function dateStr(v){if(!v)return EN?'Date to be set':'التاريخ يُحدَّد';try{var d=new Date(v+'T12:00:00');return d.toLocaleDateString(EN?'en-GB':'ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}catch(e){return v}}
function S(x){if(x==null)return'';if(typeof x==='string')return x;if(Array.isArray(x))return A(x);if(x.k)return(x.pre?A(x.pre):'')+val(x.k)+(x.post?A(x.post):'');return''}

/* ---------- UI ---------- */
function applyLang(){document.documentElement.lang=EN?'en':'ar';document.documentElement.dir=EN?'ltr':'rtl';
 document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=T(e.getAttribute('data-t'))});
 document.querySelectorAll('[data-ph]').forEach(function(e){e.placeholder=T(e.getAttribute('data-ph'))});
 $('langBtn').textContent=EN?'عربي':'EN';
 K.fields.forEach(function(f){var e=$('f_'+f.k);if(e&&f.def&&f.type!=='time'&&f.type!=='date')e.placeholder=A(f.def)})}
function chip(label,on,onclick,removable,onremove){var b=document.createElement('button');b.type='button';b.className='chip'+(on?' on':'');b.setAttribute('aria-pressed',on?'true':'false');b.textContent=label;b.onclick=onclick;
 if(removable){var x=document.createElement('span');x.className='x';x.textContent='✕';x.setAttribute('aria-label',T('شيل|Remove'));x.onclick=function(e){e.stopPropagation();onremove()};b.appendChild(x)}return b}
function drawTheme(){var c=$('theme');c.innerHTML='';THEMES.forEach(function(t){var b=document.createElement('button');b.type='button';b.className=st.theme===t.id?'on':'';b.innerHTML='<span class="dot" style="background:'+t.acc+'"></span>';b.appendChild(document.createTextNode(A(t.n)));b.onclick=function(){st.theme=t.id;drawTheme();queue()};c.appendChild(b)})}
var LMAX=function(){return K.list.max||10};
function limMsg(){return T('وصلت الحد الأعلى ('+LMAX()+')، شيل واحد أول|You reached the limit ('+LMAX()+'). Remove one first')}
function drawList(){if(!K.list)return;var c=$('lst');c.innerHTML='';st.list.forEach(function(it,i){c.appendChild(chip(txt(it.t),it.on,function(){if(!it.on&&st.list.filter(function(x){return x.on}).length>=LMAX()){$('lstErr').textContent=limMsg();return}$('lstErr').textContent='';it.on=!it.on;drawList();queue()},!!it.custom,function(){st.list.splice(i,1);drawList();queue()}))})}
function drawPagesSel(){var c=$('pagesSel');c.innerHTML='';K.pages.forEach(function(p){c.appendChild(chip(A(p.name),!!st.pages[p.id],function(){var n=0;for(var k in st.pages)n+=st.pages[k];if(st.pages[p.id]&&n<=1)return;st.pages[p.id]=st.pages[p.id]?0:1;drawPagesSel();queue()}))})}
function inp(v,ph,max,on){var e=document.createElement('input');e.type='text';e.value=v;if(ph)e.placeholder=ph;if(max)e.maxLength=max;e.oninput=function(){on(e.value);queue()};return e}
function delBtn(on){var b=document.createElement('button');b.type='button';b.className='del';b.textContent='✕';b.setAttribute('aria-label',T('حذف|Delete'));b.onclick=on;return b}
function drawCards(){if(!K.cards)return;var c=$('crd');c.innerHTML='';st.cards.forEach(function(p,i){var r=document.createElement('div');r.className='it';
 r.appendChild(inp(txt(p.role),A(K.cards.rolePh),26,function(v){p.role=v}));r.appendChild(inp(p.who,A(K.cards.whoPh),20,function(v){p.who=v}));
 r.appendChild(delBtn(function(){st.cards.splice(i,1);drawCards();queue()}));c.appendChild(r)})}
function drawAll(){applyLang();drawTheme();drawList();drawCards();drawPagesSel()}
K.fields.forEach(function(f){var e=$('f_'+f.k);if(!e)return;if(f.type==='time'||f.type==='date')e.value=st[f.k]||'';e.addEventListener('input',function(){st[f.k]=e.value;queue()})});
if(K.list){$('lstAdd').onclick=function(){var v=$('lstIn').value.trim();if(!v){$('lstErr').textContent=T('اكتب شي أول|Type something first');return}
  if(st.list.filter(function(x){return x.on}).length>=LMAX()){$('lstErr').textContent=limMsg();return}
  st.list.push({t:v,on:true,custom:true});$('lstIn').value='';$('lstErr').textContent='';drawList();queue()};
 $('lstIn').addEventListener('input',function(){$('lstErr').textContent=''});
 $('lstIn').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();$('lstAdd').click()}})}
if(K.cards)$('crdAdd').onclick=function(){if(st.cards.length>=8)return;st.cards.push({role:'',who:''});drawCards();queue()};
$('langBtn').onclick=function(){EN=!EN;var u=new URL(location.href);if(EN)u.searchParams.set('lang','en');else u.searchParams.delete('lang');history.replaceState(null,'',u);drawAll();renderGalleryE();renderGalleryC();queue()};
$('soonBtn').onclick=function(){$('soonMsg').textContent=T('البيع يفتح قريبًا. تقدر الحين تشوف المثال وتجرّب باقة إيلان.|Sales open soon — explore the sample and try the Eilan kit now.')};

/* ---------- drawing helpers ---------- */
function th(){for(var i=0;i<THEMES.length;i++)if(THEMES[i].id===st.theme)return THEMES[i];return THEMES[0]}
function rng(seed){var s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function cube(c,x,y,s,col){var r=Math.max(2,s*.18);rr(c,x,y,s,s,r);c.fillStyle=col;c.fill();c.save();rr(c,x,y,s,s,r);c.clip();c.fillStyle='rgba(255,255,255,.16)';c.fillRect(x,y,s,s*.28);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x,y+s*.78,s,s*.22);c.restore()}
function sky(c,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,t.sky1);g.addColorStop(1,t.sky2);c.fillStyle=g;c.fillRect(0,0,W,H)}
function stars(c,seed,n,maxY){var R=rng(seed);for(var i=0;i<n;i++){var s=4+Math.floor(R()*3)*4,x=R()*W,y=R()*maxY;c.globalAlpha=.35+R()*.6;cube(c,x,y,s,R()<.15?'#E2B450':'#D8FFE6')}c.globalAlpha=1}
function confetti(c,seed,n){var R=rng(seed),cols=['#E2B450','#D8FFE6','#1E44C8','#0F6B44','#4A2A8F'];for(var i=0;i<n;i++){var x=R()*W,y=R()*H*.6,s=8+R()*10;c.save();c.translate(x,y);c.rotate(R()*3);c.globalAlpha=.55+R()*.4;cube(c,-s/2,-s/2,s,cols[i%5]);c.restore()}c.globalAlpha=1}
function glow(c,x,y,r,col){c.save();c.fillStyle=col||'rgba(226,180,80,.09)';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
/* pattern of cubes: rows of chars, '.'=empty; map char->colour ('a' = theme accent) */
function pat(c,cx,top,s,rows,map){var g=s+Math.max(2,s*.14),w=rows[0].length,t=th();rows.forEach(function(r,ri){for(var ci=0;ci<r.length;ci++){var k=r[ci];if(k==='.')continue;var col=map[k]==='a'?t.acc:(map[k]||'#E2B450');cube(c,cx+(ci-(w-1)/2)*g-s/2,top+ri*g,s,col)}});return rows.length*g}
var GOLD={'1':'#C9A227','2':'#E2B450','3':'#F6DFA0','4':'#FFF3C4','m':'#D8FFE6','g':'#0F6B44','d':'#07341F','p':'#4A2A8F','a':'a','w':'#EDEFF6','b':'#5A3A1E'};
var P={
 gift:['.2...2.','..2.2..','aaa2aaa','aaa2aaa','2222222','aaa2aaa','aaa2aaa'],
 heart:['.22.22.','2333332','2333332','.22222.','..222..','...2...'],
 star:['...2...','..232..','2233322','.22322.','.22.22.','.2...2.'],
 balloon:['.222.','22332','22222','22222','.222.','..1..','..m..','.m...'],
 cap:['.....2.....','...22222...','.222222222.','22222222221','.222222222.','..aaaaaaa.1','..aaaaaaa.1','..aaaaaaa.2'],
 trophy:['1222221','1.232.1','.12321.','..222..','...2...','..222..','.11111.'],
 lantern:['...2...','...1...','..121..','.11111.','.13431.','.14441.','.13431.','.11111.','..111..'],
 cake:['.3.3.3.','.m.m.m.','aaaaaaa','2222222','aaaaaaa','ggggggg','ggggggg'],
 scroll:['3333333','3w2w2w3','3wwwww3','3w2w2w3','3wwwww3','3333333','..2.2..'],
 envelope:['aaaaaaa','2aaaaa2','a2aaa2a','aa222aa','aaa2aaa','aaaaaaa'],
 moon:['..222','.22..','22...','22...','22...','.22..','..222'],
 cloud:['...mm...','..mmmm..','.mmmmmmm','mmmmmmmm','.mmmmmm.'],
 bottle:['..2..','.mmm.','.www.','wwwww','wawaw','wwwww','wwwww','.www.'],
 coffee:['.2...','.22..','11111','13331.','133311','11111.','.111..']
};
function crescent(c,cx,cy,R,s){var g=s+3,ox=cx+R*.42,oy=cy-R*.22,r2=R*.86;glow(c,cx,cy,R*1.35,'rgba(226,180,80,.08)');
 for(var y=cy-R;y<=cy+R;y+=g)for(var x=cx-R;x<=cx+R;x+=g){var dx=x+s/2-cx,dy=y+s/2-cy,ex=x+s/2-ox,ey=y+s/2-oy;
  if(dx*dx+dy*dy<=R*R&&ex*ex+ey*ey>r2*r2){var d=Math.sqrt(ex*ex+ey*ey)-r2;cube(c,x,y,s,d<g*1.2?'#F6DFA0':(d<g*3?'#E2B450':'#C9A227'))}}}
function firework(c,cx,cy,R,seed,col){var R2=rng(seed),n=12;glow(c,cx,cy,R*1.1,'rgba(216,255,230,.06)');for(var i=0;i<n;i++){var a=i/n*Math.PI*2+R2()*.2;for(var k=1;k<=5;k++){var d=R*k/5,s=k<4?14:10;c.globalAlpha=1-(k-1)*.14;cube(c,cx+Math.cos(a)*d-s/2,cy+Math.sin(a)*d-s/2,s,k%2?(col||'#E2B450'):'#D8FFE6')}}c.globalAlpha=1;cube(c,cx-11,cy-11,22,'#FFF3C4')}
function balloonBig(c,cx,cy,s,col){var t=th();var rows=['..111..','.11111.','1111111','1111111','1111111','.11111.','..111..','...2...'];var g=s+3;
 c.strokeStyle='rgba(216,255,230,.5)';c.lineWidth=3;c.beginPath();c.moveTo(cx,cy+g*8);c.bezierCurveTo(cx-20,cy+g*10,cx+20,cy+g*11,cx,cy+g*13);c.stroke();
 pat(c,cx,cy,s,rows,{'1':col||t.acc,'2':'#E2B450'});cube(c,cx-g*2,cy+g*1.5,s*.7,'rgba(255,255,255,.55)')}
var FLOORLESS={};
function floor(c,t,y){var s=26,g=s+4;for(var r=0;r<3;r++)for(var x=-g;x<W+g;x+=g){c.globalAlpha=1-r*.28;cube(c,x+(r%2)*g/2,y+r*g,s,r===0?t.acc:(r===1?'#0F6B44':'#07341F'))}c.globalAlpha=1}
/* motif decor: a = primary, b = secondary; k = scale */
var MOTIF={
 eid:{a:function(c,x,y,k){crescent(c,x,y,130*k,Math.round(15*k))},b:function(c,x,y,k){firework(c,x,y,150*k,5,'#E2B450');pat(c,x+120*k,y+130*k,Math.round(14*k),P.gift,GOLD)},icon:'gift',back:function(c){stars(c,7,120,H*.7)}},
 birthday:{a:function(c,x,y,k){var t=th();balloonBig(c,x-70*k,y-150*k,Math.round(14*k),t.acc);balloonBig(c,x+70*k,y-120*k,Math.round(14*k),'#E2B450');balloonBig(c,x,y-30*k,Math.round(14*k),'#0F6B44')},b:function(c,x,y,k){glow(c,x,y,170*k);pat(c,x,y-90*k,Math.round(24*k),P.cake,GOLD)},icon:'balloon',back:function(c){confetti(c,9,70);stars(c,7,60,H*.6)}},
 grad:{a:function(c,x,y,k){glow(c,x,y,170*k);pat(c,x,y-110*k,Math.round(26*k),P.cap,GOLD)},b:function(c,x,y,k){glow(c,x,y,160*k,'rgba(216,255,230,.06)');pat(c,x,y-100*k,Math.round(24*k),P.trophy,GOLD)},icon:'star',back:function(c){confetti(c,13,60);stars(c,7,80,H*.6)}},
 baby:{a:function(c,x,y,k){crescent(c,x,y,110*k,Math.round(13*k));pat(c,x-30*k,y+120*k,Math.round(14*k),P.cloud,GOLD)},b:function(c,x,y,k){c.strokeStyle='rgba(226,180,80,.5)';c.lineWidth=3;[-90,0,90].forEach(function(d,i){var yy=y-60*k+(i%2)*60*k;c.beginPath();c.moveTo(x+d*k,0);c.lineTo(x+d*k,yy);c.stroke();pat(c,x+d*k,yy,Math.round(11*k),i===1?P.heart:P.star,GOLD)})},icon:'heart',back:function(c){stars(c,7,120,H*.7)}}
};
function M(){return MOTIF[K.motif]||MOTIF.eid}
var LOGO=null;
function logoImg(){if(LOGO)return Promise.resolve(LOGO);return new Promise(function(res){var i=new Image();i.onload=function(){LOGO=i;res(i)};i.onerror=function(){res(null)};i.src='/assets/logo/eilan-icon.svg'})}
function font(sz,w,fam){return(w||700)+' '+sz+'px '+(fam==='k'?"'Reem Kufi'":"'Tajawal'")+',system-ui,sans-serif'}
function text(c,s,x,y,sz,col,align,w,fam){c.direction=EN?'ltr':'rtl';c.font=font(sz,w,fam);c.fillStyle=col;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(s,x,y)}
function wrap(c,s,maxW,sz,w,fam){c.font=font(sz,w,fam);var words=String(s).split(/\s+/),lines=[],cur='';words.forEach(function(wd){var t=cur?cur+' '+wd:wd;if(c.measureText(t).width>maxW&&cur){lines.push(cur);cur=wd}else cur=t});if(cur)lines.push(cur);return lines}
function fit(c,s,maxW,sz,w,fam){while(sz>20){c.font=font(sz,w,fam);if(c.measureText(s).width<=maxW)break;sz-=4}return sz}
function footer(c){var y=H-62,s=EN?'EILAN DOLL · إيلان دول':'إيلان دول · EILAN DOLL';c.font=font(26,700);var tw=c.measureText(s).width,x0=W/2-(70+tw)/2;if(LOGO)c.drawImage(LOGO,x0,y-28,56,56);text(c,s,x0+70+tw/2,y,26,'rgba(216,255,230,.88)','center',700)}
function mark(c){if(UNLOCKED||NOMARK)return;c.save();c.translate(W/2,H/2);c.rotate(-0.42);c.globalAlpha=.16;text(c,EN?'PREVIEW · معاينة':'معاينة · PREVIEW',0,0,190,'#D8FFE6','center',900);c.restore()}
function panel(c,x,y,w,h,col,alpha){c.save();c.globalAlpha=alpha||.82;rr(c,x,y,w,h,36);c.fillStyle=col;c.fill();c.globalAlpha=1;c.lineWidth=3;c.strokeStyle='rgba(216,255,230,.18)';c.stroke();c.restore()}
function arch(c,x,y,w,h){var r=w/2;c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+r);c.bezierCurveTo(x,y+r*.35,x+r*.7,y+r*.12,x+r,y);c.bezierCurveTo(x+r*1.3,y+r*.12,x+w,y+r*.35,x+w,y+r);c.lineTo(x+w,y+h);c.closePath()}
function pageTitle(c,s,sub){text(c,s,W/2,150,fit(c,s,W*.8,96,700,'k'),'#D8FFE6','center',700,'k');if(sub)text(c,sub,W/2,236,fit(c,sub,W*.8,34,700),'#E2B450','center',700)}
function frame(c,t){c.save();c.lineWidth=6;c.strokeStyle='#E2B450';rr(c,90,80,W-180,H-200,40);c.stroke();c.lineWidth=2;c.strokeStyle='rgba(226,180,80,.5)';rr(c,120,110,W-240,H-260,30);c.stroke();c.restore();
 for(var i=0;i<4;i++){var cx=i%2?W-170:130,cy=i<2?120:H-200;cube(c,cx,cy,40,i%2?t.acc:'#0F6B44');cube(c,cx+12,cy+12,16,'#E2B450')}}
function listItems(){return st.list?st.list.filter(function(b){return b.on}).map(function(b){return txt(b.t)}).slice(0,LMAX()):[]}

/* ---------- page types ---------- */
var TYPES={
 cover:function(c,p){var t=th(),m=M();sky(c,t);m.back(c);if(BARE){m.a(c,W*.36,H*.36,1.25);m.b(c,W*.64,H*.40,1.1);floor(c,t,H-210);return}m.a(c,W*.1,H*.38,.85);m.b(c,W*.9,H*.40,.85);floor(c,t,H-210);
  text(c,A(p.eyebrow),W/2,190,40,'#E2B450','center',700);
  var nm=S(p.big),sz=fit(c,nm,W*.56,150,700,'k');text(c,nm,W/2,p.huge?300:330,sz,'#D8FFE6','center',700,'k');
  if(p.huge){var hv=S(p.huge);if(hv)text(c,hv,W/2,500,fit(c,hv,W*.4,200,700,'k'),'#E2B450','center',700,'k')}
  var subY=p.huge?640:440;if(p.sub)text(c,S(p.sub),W/2,subY,fit(c,S(p.sub),W*.56,40,400),'#B9C7C0','center',400);
  var line=(p.info||[]).map(S).filter(Boolean).join('  ·  ');if(line){var py=p.huge?700:520;panel(c,W/2-460,py,920,120,'#07080C',.72);text(c,line,W/2,py+60,fit(c,line,860,40,700),'#D8FFE6','center',700)}
  footer(c);mark(c)},
 invite:function(c,p){var t=th(),m=M();sky(c,t);m.back(c);
  var deco=EN?W-300:300,mx=EN?(140+W-520)/2:(520+W-140)/2;m.a(c,deco,H*.32,.9);m.b(c,deco,H*.74,.75);
  panel(c,EN?140:520,110,W-660,H-260,'#07080C',.8);
  text(c,A(p.eyebrow),mx,240,40,'#E2B450','center',700);
  var nm=S(p.big);text(c,nm,mx,350,fit(c,nm,W-760,92,700,'k'),'#D8FFE6','center',700,'k');
  text(c,A(p.sub),mx,445,36,'#B9C7C0','center',400);
  (p.rows||[]).forEach(function(r,i){var y=570+i*110,v=S(r[1])||'—';panel(c,mx-440,y-42,880,84,t.card,.92);text(c,A(r[0]),EN?mx-410:mx+410,y,32,'#E2B450',EN?'left':'right',700);text(c,v,EN?mx+410:mx-410,y,fit(c,v,600,36,700),'#D8FFE6',EN?'right':'left',700)});
  if(p.note&&raw(p.note)){var ls=wrap(c,raw(p.note),840,30,400),ny=570+(p.rows||[]).length*110;ls.slice(0,2).forEach(function(l,i){text(c,l,mx,ny+i*42,30,'#B9C7C0','center',400)})}
  footer(c);mark(c)},
 grid:function(c,p){var t=th(),m=M();sky(c,t);stars(c,19,90,H*.5);
  pageTitle(c,A(p.title),S(p.sub));
  var items=listItems();if(!items.length)items=[A(K.list.items[0])];
  var perRow=items.length>5?Math.ceil(items.length/2):items.length,rows=Math.ceil(items.length/perRow),gap=26,cw=Math.min(300,(W-240-(perRow-1)*gap)/perRow),ch=rows>1?340:500,top=rows>1?300:340;
  items.forEach(function(s,i){var col=i%perRow,row=Math.floor(i/perRow),inRow=Math.min(perRow,items.length-row*perRow),rowW=inRow*cw+(inRow-1)*gap,rx0=(W-rowW)/2;
   var X=EN?rx0+col*(cw+gap):rx0+rowW-cw-col*(cw+gap),Y=top+row*(ch+30);
   c.save();if(p.arch)arch(c,X,Y,cw,ch);else rr(c,X,Y,cw,ch,30);c.globalAlpha=.9;c.fillStyle=i%2?t.card:'#07341F';c.fill();c.globalAlpha=1;c.lineWidth=4;c.strokeStyle='rgba(226,180,80,.7)';c.stroke();c.restore();
   if(p.numbered){text(c,String(i+1),X+cw/2,Y+(p.arch?cw*.42:46),34,'#E2B450','center',700)}
   var isz=rows>1?13:17;pat(c,X+cw/2,Y+ch*.3,isz,P[p.icon||m.icon],GOLD);
   var ls=wrap(c,s,cw-36,34,700);if(ls.length>2)ls=[ls[0],ls.slice(1).join(' ')];var by=Y+ch*.8;
   ls.forEach(function(l,j){text(c,l,X+cw/2,by+(j-(ls.length-1)/2)*40,fit(c,l,cw-30,34,700),'#D8FFE6','center',700)})});
  footer(c);mark(c)},
 cards:function(c,p){var t=th(),m=M();sky(c,t);stars(c,29,60,H);
  pageTitle(c,A(p.title),A(p.sub));
  var list=st.cards.filter(function(x){return txt(x.role)}).slice(0,8);if(!list.length)list=[{role:K.cards.items[0][0],who:''}];
  var cols=4,rows=Math.ceil(list.length/cols),cw=(W-280-3*30)/4,ch=Math.min(rows>1?330:500,(H-330-170-(rows-1)*30)/rows);
  list.forEach(function(x,i){var col=i%cols,row=Math.floor(i/cols),X=EN?140+col*(cw+30):W-140-cw-col*(cw+30),Y=310+row*(ch+30);
   c.save();c.setLineDash([14,10]);c.strokeStyle='rgba(216,255,230,.35)';c.lineWidth=3;rr(c,X-10,Y-10,cw+20,ch+20,30);c.stroke();c.restore();
   panel(c,X,Y,cw,ch,i%2?t.card:'#07341F',.92);
   pat(c,X+cw/2,Y+26,rows>1?11:15,P[p.icon||m.icon],GOLD);
   var r=txt(x.role),ls=wrap(c,r,cw-40,40,700,'k');if(ls.length>2)ls=[ls[0],ls.slice(1).join(' ')];
   ls.forEach(function(l,j){text(c,l,X+cw/2,Y+ch*.6+(j-(ls.length-1)/2)*48,fit(c,l,cw-40,40,700,'k'),'#D8FFE6','center',700,'k')});
   var who=x.who.trim();if(p.whoLabel&&(who||p.whoLine))text(c,A(p.whoLabel),X+cw/2,Y+ch*.8,24,'#B9C7C0','center',400);
   if(who)text(c,who,X+cw/2,Y+ch*.89,fit(c,who,cw-40,32,700),'#E2B450','center',700);
   else{c.fillStyle='rgba(216,255,230,.4)';c.fillRect(X+40,Y+ch*.9,cw-80,3)}});
  footer(c);mark(c)},
 cert:function(c,p){var t=th(),m=M();sky(c,t);stars(c,31,110,H);frame(c,t);
  text(c,A(p.eyebrow),W/2,230,44,'#E2B450','center',700);
  var ti=S(p.big);text(c,ti,W/2,360,fit(c,ti,W*.72,140,700,'k'),'#D8FFE6','center',700,'k');
  text(c,EN?'Proudly awarded to':'تُمنح هذه الشهادة إلى',W/2,490,38,'#B9C7C0','center',400);
  var nm=p.name_ref?raw(p.name_ref):'';if(nm)text(c,nm,W/2,600,fit(c,nm,W*.6,90,700,'k'),'#E2B450','center',700,'k');else{c.fillStyle='rgba(216,255,230,.5)';c.fillRect(W/2-420,640,840,4)}
  var rs=S(p.reason);text(c,rs,W/2,720,fit(c,rs,W*.7,36,700),'#D8FFE6','center',700);
  pat(c,W/2,790,20,P[m.icon],GOLD);
  if(p.date)text(c,val(p.date),W/2,H-200,28,'#B9C7C0','center',400);
  footer(c);mark(c)},
 thanks:function(c,p){var t=th(),m=M();sky(c,t);m.back(c);frame(c,t);
  m.a(c,W/2-(K.motif==='birthday'?0:0),250,.75);
  var ti=A(p.title);text(c,ti,W/2,490,fit(c,ti,W*.75,120,700,'k'),'#D8FFE6','center',700,'k');
  var ms=S(p.msg);text(c,ms,W/2,600,fit(c,ms,W*.7,44,400),'#B9C7C0','center',400);
  c.fillStyle='rgba(226,180,80,.6)';c.fillRect(W/2-260,665,520,4);
  text(c,A(p.from||['مع تحيات','With love from']),W/2,735,36,'#E2B450','center',700);
  var h=S(p.host);text(c,h,W/2,825,fit(c,h,W*.6,72,700,'k'),'#D8FFE6','center',700,'k');
  footer(c);mark(c)}
};

/* ---------- render ---------- */
var canvases={},timer=null,gE={};
function activePages(){return K.pages.filter(function(p){return st.pages[p.id]})}
function paint(cv,p){var c=cv.getContext('2d');c.clearRect(0,0,W,H);TYPES[p.type](c,p)}
function figure(box,cv,p,i,sample){var fig=document.createElement('figure');if(i===0)fig.className='big';cv.setAttribute('role','img');cv.setAttribute('aria-label',A(p.name));fig.appendChild(cv);
 var cap=document.createElement('figcaption');cap.textContent=(i+1)+' · '+A(p.name);fig.appendChild(cap);if(sample&&i===0){var sm=document.createElement('span');sm.className='smp';sm.textContent=T('مثال|Sample');fig.appendChild(sm)}box.appendChild(fig)}
function mk(store,id){var cv=store[id];if(!cv){cv=document.createElement('canvas');cv.width=W;cv.height=H;store[id]=cv}return cv}
function render(){logoImg().then(function(){var box=$('pages'),act=activePages();box.innerHTML='';act.forEach(function(p,i){var cv=mk(canvases,p.id);paint(cv,p);figure(box,cv,p,i,false)});$('pvCount').textContent=act.length+' '+T('صفحات|pages')})}
function renderGalleryE(){logoImg().then(function(){var keep=st;st=JSON.parse(JSON.stringify(SAMPLE0));NOMARK=true;var box=$('galE');box.innerHTML='';
 K.pages.forEach(function(p,i){var cv=mk(gE,p.id);paint(cv,p);figure(box,cv,p,i,true)});NOMARK=false;st=keep})}
function queue(){clearTimeout(timer);timer=setTimeout(render,220)}

/* ---------- Canva sample gallery (shown only once the Canva background images exist) ---------- */
var CW=1920,CH=1080,CBG=null,gC={};
function cfont(sz,w,k){return(w||400)+' '+sz+'px '+(k?'"Reem Kufi",':'')+'"Readex Pro","Tajawal",system-ui,sans-serif'}
function ctext(c,s,x,y,sz,col,al,w,maxW,alpha,k){if(!s)return;c.save();c.direction=EN?'ltr':'rtl';if(maxW){while(sz>18){c.font=cfont(sz,w,k);if(c.measureText(s).width<=maxW)break;sz-=2}}c.font=cfont(sz,w,k);c.fillStyle=col;c.globalAlpha=alpha==null?1:alpha;c.textAlign=al||'center';c.textBaseline='middle';c.fillText(s,x,y);c.restore()}
function renderGalleryC(){var box=$('galC');if(!K.canva||!CBG||!CBG.some(Boolean)){box.style.display='none';return}box.style.display='';box.innerHTML='';
 K.canva.pages.forEach(function(pg,i){var cv=mk(gC,i),c=cv.getContext('2d');c.fillStyle='#05070d';c.fillRect(0,0,CW,CH);if(CBG[i])c.drawImage(CBG[i],0,0,CW,CH);
  (pg.texts||[]).forEach(function(x){ctext(c,A(x[0]),x[1],x[2],x[3],x[4]||'#FFFFFF',x[5]==='r'?(EN?'left':'right'):(x[5]||'center'),x[6]||400,x[7],x[8],x[9])});
  figure(box,cv,{name:pg.name},i,true)})}
if(K.canva){var CBGW=K.canva.w||1920;Promise.all(K.canva.pages.map(function(pg,i){return new Promise(function(res){var im=new Image();im.onload=function(){res(im)};im.onerror=function(){res(null)};im.src=K.canva.dir+'bg'+(i+1)+'.jpg'})})).then(function(r){CBG=r;renderGalleryC()})}

/* ---------- tiny PDF writer (JPEG pages, A4 landscape) ---------- */
function b64ToBytes(b64){var s=atob(b64),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function buildPdf(jpegs){var enc=new TextEncoder(),parts=[],off=0,offs=[];
 function push(x){var b=typeof x==='string'?enc.encode(x):x;parts.push(b);off+=b.length}
 function obj(n,body){offs[n]=off;push(n+' 0 obj\n');body();push('\nendobj\n')}
 var PW=842,PH=595,n=jpegs.length,kids=[];for(var i=0;i<n;i++)kids.push((3+i*3)+' 0 R');
 push('%PDF-1.4\n%âãÏÓ\n');obj(1,function(){push('<< /Type /Catalog /Pages 2 0 R >>')});obj(2,function(){push('<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>')});
 jpegs.forEach(function(j,i){var p=3+i*3,img=p+1,cs=p+2,content='q '+PW+' 0 0 '+PH+' 0 0 cm /Im0 Do Q';
  obj(p,function(){push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Resources << /XObject << /Im0 '+img+' 0 R >> >> /Contents '+cs+' 0 R >>')});
  obj(img,function(){push('<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+j.length+' >>\nstream\n');push(j);push('\nendstream')});
  obj(cs,function(){push('<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream')})});
 var total=3+n*3,xref=off;push('xref\n0 '+total+'\n0000000000 65535 f \n');for(var k=1;k<total;k++)push(String(offs[k]).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<< /Size '+total+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
$('dl').onclick=function(){var btn=$('dl');btn.disabled=true;var old=btn.textContent;btn.textContent=T('جاري التجهيز…|Preparing…');
 clearTimeout(timer);logoImg().then(function(){var jp=activePages().map(function(p){var cv=mk(canvases,p.id);paint(cv,p);return b64ToBytes(cv.toDataURL('image/jpeg',.9).split(',')[1])});
  var blob=buildPdf(jp),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=A(K.pdfName)+'.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},60000);
  btn.disabled=false;btn.textContent=old})};

drawAll();
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){return document.fonts?Promise.all([document.fonts.load(font(40,700,'k')),document.fonts.load(font(40,700)),document.fonts.load(font(40,400))]):null}).catch(function(){}).then(function(){render();renderGalleryE()});
window.EilanKit={render:render,st:function(){return st}};
})();
