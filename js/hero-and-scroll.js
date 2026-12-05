/* ===== NỘI DUNG CÓ THỂ CHỈNH SỬA ===== */
const CONFIG={
  about:"Trang web này là sản phẩm truyền thông của Nhóm 1, Lớp Báo ảnh K46, Học viện Báo chí và Tuyên truyền, với mong muốn lan tỏa thông điệp về ứng xử văn minh trên không gian mạng đến với mọi người.",
  email:"khuphovanhoaajc@gmail.com",
  phone:"0397542510",
  phoneNote:" (Linh)"
};
/* ===================================== */
document.getElementById('about').textContent=CONFIG.about;
const m=document.getElementById('c-mail');m.textContent=CONFIG.email;m.href='mailto:'+CONFIG.email;
const t=document.getElementById('c-tel');t.textContent=CONFIG.phone;t.href='tel:'+CONFIG.phone;
t.insertAdjacentText('afterend',CONFIG.phoneNote);
const root=document.documentElement;
function fit(){
  const w=document.querySelector('.title').clientWidth;
  document.querySelectorAll('[data-fit]').forEach(el=>{
    el.style.fontSize='100px';
    const c=el.getBoundingClientRect().width;
    if(c>0)el.style.fontSize=(100*w/c)+'px';
  });
}
let started=false;
function start(){if(started)return;started=true;fit();document.querySelector('.hero').classList.add('ready')}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
setTimeout(start,1800);
addEventListener('resize',fit);
/* chuyển động theo chuột + cuộn: trang 1 ghim lại, trang 2 mở ra từ tâm */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=matchMedia('(max-width:760px)');
const story=document.getElementById('story'),intro=document.getElementById('trang-2'),hero=document.getElementById('trang-chu'),ring=document.querySelector('.ring'),p3=document.getElementById('trang-3'),night=document.querySelector('.night'),nt=night.querySelector('span'),stage3=document.getElementById('stage3'),story3=document.getElementById('story3'),stick=document.querySelector('.stick');
const clamp=v=>Math.min(1,Math.max(0,v)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let tx=0,ty=0,cx=0,cy=0,U=0,cu=0,cp=0,V=0,cv=0;
function measure(){U=Math.max(0,-story.getBoundingClientRect().top/innerHeight);V=-story3.getBoundingClientRect().top/innerHeight}
function sync(){cu=U;cp=clamp(cu/2);cv=V}
function apply(){
  renderScene(cv);
  const s=root.style;s.setProperty('--sx',cx.toFixed(3));s.setProperty('--sy',cy.toFixed(3));
  if(mob.matches){s.setProperty('--sp','0');intro.classList.add('in');p3.classList.add('in');return}
  s.setProperty('--sp',clamp(cp/.55).toFixed(3));
  const q=ease(clamp((cp-.22)/.62)),R=q*Math.hypot(innerWidth,innerHeight)/2*1.04;
  intro.style.visibility=(q<=0||cu>3.95)?'hidden':'visible';
  intro.style.clipPath=q>=1?'none':'circle('+R.toFixed(1)+'px at 50% 50%)';
  intro.style.setProperty('--ip',(1-q).toFixed(3));
  hero.style.visibility=q>=1?'hidden':'visible';
  ring.style.width=ring.style.height=(2*R).toFixed(1)+'px';ring.style.opacity=(q>0&&q<.98)?1:0;
  const u=cu,na=clamp((u-2.5)/1);
  const tin=clamp((u-3.55)/.3),tout=0,tv=Math.min(tin,1-tout);
  night.style.opacity=na.toFixed(3);nt.style.opacity=tv.toFixed(3);nt.style.transform='translateY('+((1-tin)*34-tout*24).toFixed(1)+'px)';
  if(u>4.4)p3.classList.add('in');
  if(q>.55)window.__p2&&window.__p2();
}

/* ===== trang 3: điện thoại -> logo -> ngôi nhà -> phù thuỷ ===== */

const sc=document.querySelector('.s3'),capEl=p3.querySelector('.cap3'),leadP=[...p3.querySelectorAll('.lead3 p')];
const OLN='#1b2440';
const IC = [
    'instagram-1-svgrepo-com.svg',
    'facebook-color-svgrepo-com.svg',
    'messenger-color-svgrepo-com.svg',
    'Icon_of_Zalo.svg',
    'discord-v2-svgrepo-com.svg',
    'tiktok-logo-logo-svgrepo-com.svg',
    'reddit-svgrepo-com.svg',
    'youtube-color-svgrepo-com.svg',
    'Threads_(app)_logo.svg',
    'twitter-1-svgrepo-com.svg',
    'wechat-svgrepo-com.svg',
    'snapchat-svgrepo-com.svg',
    'telegram-svgrepo-com.svg',
    'linkedin-svgrepo-com.svg',
    'whatsapp-svgrepo-com.svg',
    'pinterest-color-svgrepo-com.svg'

].map(name => `
    <image
        href="images/social/${name}"
        x="0"
        y="0"
        width="100"
        height="100"
        preserveAspectRatio="xMidYMid meet"
    />
`);
function house(p,mode,grow){
  const sw='stroke="'+OLN+'" stroke-width="14" stroke-linecap="round" fill="none"',lim=c=>grow?' pathLength="100" class="'+c+'"':'';
  let s='';
  if(mode==='a')s+='<path d="M62 250C14 230-20 170-34 112C-8 130 14 120 28 96C38 140 58 156 70 172z" fill="#fff" stroke="'+OLN+'" stroke-width="5" stroke-linejoin="round"/><path d="M-34 112l36 50M28 96l22 60" stroke="#e6dccb" stroke-width="4" fill="none"/>';
  if(mode==='d')s+='<path d="M338 250C386 230 420 170 434 112C408 130 386 120 372 96C362 140 342 156 330 172z" fill="#1b2440" stroke="'+OLN+'" stroke-width="5" stroke-linejoin="round"/><path d="M372 96l-14 44M434 112l-30 40" stroke="'+OLN+'" stroke-width="4" fill="none"/>';
  s+='<path d="M150 388V440" '+sw+lim('leg')+'/><path d="M250 388V440" '+sw+lim('leg')+'/><ellipse cx="136" cy="449" rx="28" ry="13" fill="'+OLN+'"'+(grow?' class="foot"':'')+'/><ellipse cx="264" cy="449" rx="28" ry="13" fill="'+OLN+'"'+(grow?' class="foot"':'')+'/>';
  s+='<path d="M62 266C26 272 0 246-8 200" '+sw+lim('arm')+'/><path d="M338 266C374 272 400 246 408 200" '+sw+lim('arm')+'/>';
  s+='<circle cx="-8" cy="196" r="18" fill="'+p.body+'" stroke="'+OLN+'" stroke-width="6"'+(grow?' class="hand"':'')+'/><circle cx="408" cy="196" r="18" fill="'+p.body+'" stroke="'+OLN+'" stroke-width="6"'+(grow?' class="hand"':'')+'/>';
  s+='<rect x="284" y="64" width="38" height="80" fill="'+p.chim+'" stroke="'+OLN+'" stroke-width="6"/><path d="M26 178L200 38L374 178z" fill="'+p.roof+'" stroke="'+OLN+'" stroke-width="6" stroke-linejoin="round"/><rect x="58" y="172" width="284" height="218" rx="16" fill="'+p.body+'" stroke="'+OLN+'" stroke-width="6"/><rect x="150" y="280" width="100" height="110" rx="10" fill="'+p.door+'" stroke="'+OLN+'" stroke-width="5"/>';
  if(mode==='d'){
    s+='<ellipse cx="140" cy="226" rx="14" ry="18" fill="#ffe066" stroke="'+OLN+'" stroke-width="4"/><ellipse cx="260" cy="226" rx="14" ry="18" fill="#ffe066" stroke="'+OLN+'" stroke-width="4"/><ellipse cx="143" cy="228" rx="4" ry="11" fill="#d11"/><ellipse cx="257" cy="228" rx="4" ry="11" fill="#d11"/><path d="M118 200l44 18M282 200l-44 18" stroke="'+OLN+'" stroke-width="8" stroke-linecap="round"/><path d="M160 262q40 34 80 0q-40 12-80 0z" fill="#2a0a1a" stroke="'+OLN+'" stroke-width="4" stroke-linejoin="round"/><path d="M178 268l6 14 6-10zM212 268l6 10 6-14z" fill="#fff"/>';
    s+='<path d="M296 114C334 102 352 66 342 26C322 54 302 64 278 78z" fill="#e9e0cf" stroke="'+OLN+'" stroke-width="5" stroke-linejoin="round"/><path d="M232 172q0 44 9 62q9-18 9-62zM300 172q0 30 7 42q7-12 7-42z" fill="#7be03a" stroke="#4a9a1e" stroke-width="3"/><path d="M60 178h282" stroke="#7be03a" stroke-width="10" stroke-linecap="round" opacity=".75"/>';
  }else{
    s+='<ellipse cx="140" cy="226" rx="14" ry="18" fill="#fff" stroke="'+OLN+'" stroke-width="4"/><ellipse cx="260" cy="226" rx="14" ry="18" fill="#fff" stroke="'+OLN+'" stroke-width="4"/><circle cx="143" cy="230" r="7" fill="'+OLN+'"/><circle cx="257" cy="230" r="7" fill="'+OLN+'"/><path d="M165 262q35 28 70 0" fill="none" stroke="'+OLN+'" stroke-width="6" stroke-linecap="round"/><circle cx="112" cy="256" r="10" fill="#ff9b8f" opacity=".6"/><circle cx="288" cy="256" r="10" fill="#ff9b8f" opacity=".6"/>';
  }
  if(mode!=='d')s+='<ellipse cx="200" cy="14" rx="72" ry="16" fill="none" stroke="#ffc83d" stroke-width="11"'+(grow?' class="halo"':'')+'/>';
  return s;
}
const PN={body:'#ffe3a8',roof:'#ef554a',chim:'#c6382e',door:OLN},PA={body:'#fff8ec',roof:'#f4d98a',chim:'#e3be5c',door:'#2a3a7a'},PD={body:'#8f2a24',roof:'#b73a30',chim:'#7a1f1a',door:'#10162b'};
const slots=IC.map((_,i)=>[600+(i%4-1.5)*105,235+Math.floor(i/4)*105]);
let svg='<defs><linearGradient id="gIg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".3" stop-color="#fa7e1e"/><stop offset=".55" stop-color="#d62976"/><stop offset=".8" stop-color="#962fbf"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient><linearGradient id="gMs" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0099ff"/><stop offset=".6" stop-color="#a033ff"/><stop offset="1" stop-color="#ff5280"/></linearGradient><clipPath id="cL"><rect x="-120" y="-120" width="320" height="800"/></clipPath><clipPath id="cR"><rect x="200" y="-120" width="320" height="800"/></clipPath></defs>';
svg+='<g id="s3p"><g transform="translate(600 728) rotate(-12)"><rect x="-100" y="-36" width="200" height="72" rx="16" fill="#f4f4f4" stroke="#555" stroke-width="5"/><rect x="-86" y="-24" width="172" height="48" rx="8" fill="#fff" stroke="#ddd" stroke-width="2"/><circle cx="88" cy="0" r="3" fill="#999"/></g></g>';
svg+='<g id="s3h" opacity="0"><g transform="translate(400 220)"><g class="hn">'+house(PN,'n',true)+'</g><g id="s3s" opacity="0"><g clip-path="url(#cL)">'+house(PA,'a',false)+'</g><g clip-path="url(#cR)">'+house(PD,'d',false)+'</g><path id="crack" d="M200 30L214 88L190 148L212 210L188 270L210 330L192 392" fill="none" stroke="#ffc83d" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>';
svg+='<g id="s3c" opacity="0"><rect x="370" y="120" width="460" height="520" rx="28" fill="#fff" stroke="'+OLN+'" stroke-width="6"/><path d="M370 174v-26a28 28 0 0 1 28-28h404a28 28 0 0 1 28 28v26z" fill="'+OLN+'"/><circle cx="402" cy="147" r="7" fill="#ef554a"/><circle cx="426" cy="147" r="7" fill="#ffc83d"/><circle cx="450" cy="147" r="7" fill="#6bdc3b"/>'+IC.map(x=>'<g class="ic" opacity="0">'+x+'</g>').join('')+'</g>';
svg+='<rect id="tint" x="600" y="500" width="50" height="110" fill="#10162b" opacity="0"/>';
svg+='<g id="wi" opacity="0"><g transform="scale(-1 1)"><path d="M-100 18L90 -4" stroke="#7a4a22" stroke-width="9" stroke-linecap="round"/><path d="M-100 18l-56-18 6 18-6 20z" fill="#e0b341" stroke="#8a5a1f" stroke-width="3"/><path d="M-6 4l-10 34M10 4l8 32" stroke="#1b2440" stroke-width="9" stroke-linecap="round"/><path d="M-22 6C-38-22-28-52-6-56L18-56C34-50 38-24 26 4z" fill="#1b2440"/><path d="M16-40L52-26" stroke="#1b2440" stroke-width="12" stroke-linecap="round"/><circle cx="56" cy="-26" r="9" fill="#8bd05a"/><circle cx="6" cy="-70" r="16" fill="#8bd05a"/><path d="M20-72l11 4-11 4z" fill="#79bb4a"/><circle cx="12" cy="-74" r="2.6" fill="#1b2440"/><path d="M2-62q8 8 16 0" fill="none" stroke="#1b2440" stroke-width="2.5"/><ellipse cx="4" cy="-82" rx="30" ry="8" fill="#1b2440"/><path d="M-12-84L6-150L22-84z" fill="#1b2440"/><rect x="-12" y="-92" width="34" height="7" fill="#ef554a"/><rect x="2" y="-93" width="9" height="9" fill="#ffc83d"/></g></g>';
svg+='<g id="po" opacity="0"><circle cx="0" cy="8" r="18" fill="#7be03a" stroke="'+OLN+'" stroke-width="4"/><rect x="-6" y="-22" width="12" height="16" fill="#e8f5ff" stroke="'+OLN+'" stroke-width="4"/><rect x="-8" y="-28" width="16" height="8" rx="2" fill="#a56a3a" stroke="'+OLN+'" stroke-width="3"/><circle cx="-6" cy="6" r="3.2" fill="'+OLN+'"/><circle cx="6" cy="6" r="3.2" fill="'+OLN+'"/><path d="M-6 15h12" stroke="'+OLN+'" stroke-width="3"/></g>';
svg+='<g id="sp" opacity="0" transform="translate(640 455)"><circle class="ring" r="10" fill="none" stroke="#7be03a" stroke-width="10"/>'+Array.from({length:10},(_,i)=>'<circle class="dr" data-a="'+(i/10*6.283).toFixed(3)+'" r="'+(i%2?12:20)+'" fill="#7be03a" stroke="#3f8f1c" stroke-width="3"/>').join('')+'</g>';
svg+='<text id="wt" text-anchor="middle" font-family="Be Vietnam Pro,Segoe UI,Arial,sans-serif" font-weight="800" font-size="34" fill="#ef554a" stroke="#fff" stroke-width="5" paint-order="stroke" opacity="0">Hê hê hê!</text>';
sc.innerHTML=svg;
const g3=s=>sc.querySelector(s),gA=s=>[...sc.querySelectorAll(s)];
const E={phone:g3('#s3p'),house:g3('#s3h'),hn:g3('.hn'),split:g3('#s3s'),card:g3('#s3c'),tint:g3('#tint'),witch:g3('#wi'),potion:g3('#po'),splash:g3('#sp'),talk:g3('#wt'),crack:g3('#crack'),halo:g3('.hn .halo'),icons:gA('.ic'),limbs:gA('.hn .arm,.hn .leg'),ends:gA('.hn .hand,.hn .foot'),drops:gA('#sp .dr'),ring:g3('#sp .ring')};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,t)=>a+(b-a)*t,eo=t=>1-Math.pow(1-t,3),ei=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eb=t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,t)=>{const A=hx(a),B=hx(b);return 'rgb('+A.map((v,i)=>Math.round(lp(v,B[i],t))).join(',')+')'};
const dawn=p3.querySelector('.dawn'),T=(el,t)=>el.setAttribute('transform',t),wPos=v=>{const w=(v-4.5)/1.7;return[lp(1450,-350,w),135+Math.sin(v*5)*14+w*30,w]};
function renderScene(v){
  dawn.style.opacity=(1-cl(v/.9)).toFixed(3);
  const pa=cl(v/.4);E.phone.setAttribute('opacity',(pa*(1-cl((v-2.3)/.5))).toFixed(3));T(E.phone,'translate(0 '+((1-pa)*40).toFixed(1)+')');
  const ci=eo(cl((v-.1)/.35)),sh=ei(cl((v-2.3)/.7)),cs=lp(.6+.4*ci,.21,sh),cy=lp(380,555,sh);
  E.card.setAttribute('opacity',ci.toFixed(3));T(E.card,'translate(600 '+cy.toFixed(1)+') scale('+cs.toFixed(3)+') translate(-600 -380)');
  E.icons.forEach((ic,i)=>{const f=cl((v-(.45+i*.09))/.45),e=eo(f),sl=slots[i],x=lp(600,sl[0],e)+Math.sin(Math.PI*f)*(i%4-1.5)*-22,y=lp(690,sl[1],e)-Math.sin(Math.PI*f)*90;
    ic.setAttribute('opacity',f>0?Math.min(1,f*5):0);T(ic,'translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+((1-e)*(i%2?-1:1)*240).toFixed(1)+') scale('+lp(.12,.8,eb(f)).toFixed(3)+') translate(-50 -50)')});
  const ha=eo(cl((v-2.5)/.6)),th=cl((v-5.6)/.5),shx=(v>5.6&&v<5.95)?Math.sin((v-5.6)*70)*10*(1-(v-5.6)/.35):0;
  E.house.setAttribute('opacity',ha.toFixed(3));T(E.house,'translate('+shx.toFixed(1)+' 0) translate(600 610) scale('+(.8+.2*ha).toFixed(3)+') translate(-600 -610)');
  E.hn.setAttribute('opacity',(1-th).toFixed(3));E.split.setAttribute('opacity',th.toFixed(3));E.tint.setAttribute('opacity',(th*.9).toFixed(3));
  const l=ei(cl((v-3.2)/.8)),hs=cl((l-.7)/.3);
  E.limbs.forEach(a=>{a.style.strokeDashoffset=(100*(1-l)).toFixed(1);a.style.opacity=l>0?1:0});E.ends.forEach(a=>a.style.transform='scale('+hs.toFixed(3)+')');
  const hl=cl((v-3.9)/.45);E.halo.style.opacity=hl;E.halo.style.transform='translateY('+((1-eb(hl))*-80).toFixed(1)+'px)';
  const w=wPos(v),vis=w[2]>0&&w[2]<1;E.witch.setAttribute('opacity',vis?1:0);T(E.witch,'translate('+w[0].toFixed(1)+' '+w[1].toFixed(1)+')');
  if(v<5.15){E.potion.setAttribute('opacity',vis?1:0);T(E.potion,'translate('+(w[0]-56).toFixed(1)+' '+(w[1]-26).toFixed(1)+')')}
  else if(v<5.6){const t=(v-5.15)/.45,w0=wPos(5.15),x0=w0[0]-56,y0=w0[1]-26;E.potion.setAttribute('opacity',1);T(E.potion,'translate('+lp(x0,640,t).toFixed(1)+' '+(lp(y0,455,t)-130*Math.sin(Math.PI*t)).toFixed(1)+') rotate('+(t*540).toFixed(0)+')')}
  else E.potion.setAttribute('opacity',0);
  const sp=cl((v-5.6)/.55);E.splash.setAttribute('opacity',(v>5.6&&sp<1)?(1-sp).toFixed(3):0);
  E.drops.forEach(d=>{const a=+d.dataset.a,r=150*eo(sp);d.setAttribute('cx',(Math.cos(a)*r).toFixed(1));d.setAttribute('cy',(Math.sin(a)*r).toFixed(1))});E.ring.setAttribute('r',(10+170*eo(sp)).toFixed(1));
  E.talk.setAttribute('x',w[0].toFixed(1));E.talk.setAttribute('y',(w[1]-170).toFixed(1));E.talk.setAttribute('opacity',(cl((v-5.2)/.2)*(1-cl((v-5.9)/.3))).toFixed(3));
  const bt=cl((v-5.6)/1.2);p3.style.background=mixc('#fff1e0','#1b2440',bt);p3.classList.toggle('dark',bt>.5);
  const cin=eo(cl((v-6.4)/.5)),cout=cl((v-7.0)/.5);capEl.style.opacity=(cin*(1-cout)).toFixed(3);capEl.style.transform='translateY('+((1-cin)*24).toFixed(1)+'px)';
  sc.style.opacity=(1-cl((v-6.9)/.6)).toFixed(3);
  [7.4,8.0,8.6].forEach((s,i)=>{const t=eo(cl((v-s)/.4));leadP[i].style.opacity=t.toFixed(3);leadP[i].style.transform='translateY('+((1-t)*26).toFixed(1)+'px)'});
}
function place(){
  sc.setAttribute('viewBox',mob.matches?'330 20 540 780':'0 0 1200 800');
}
place();mob.addEventListener('change',()=>{place();measure();sync();apply()});

addEventListener('scroll',()=>{measure();if(still){sync();apply()}},{passive:true});
addEventListener('resize',()=>{measure();sync();apply()});
measure();sync();apply();
if(!still){
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1});
  (function tick(){cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;cu+=(U-cu)*.09;cp=clamp(cu/2);cv+=(V-cv)*.1;apply();requestAnimationFrame(tick)})();
}
