(function(){
  const story=document.getElementById('story4'),st=document.getElementById('trang-4'),cards=[...st.querySelectorAll('.cd')],txs=[...st.querySelectorAll('.tx')],h4=st.querySelector('.h4'),fd=st.querySelector('.fade4'),N=cards.length;
  const mq=matchMedia('(max-width:760px)'),still=matchMedia('(prefers-reduced-motion:reduce)');
  const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,t)=>a+(b-a)*t,eo=t=>1-Math.pow(1-t,3),ss=t=>t*t*(3-2*t);
  let V=0,cv=0,last=-9,dirty=true;
  const fOf=v=>{const t=cl((v-.8)/1.5,0,N-1),k=Math.min(Math.floor(t),N-2),fr=t-k;return k+ss(cl((fr-.35)/.65))};
  function render(v){
    const W=innerWidth,H=innerHeight,m=mq.matches;
    const wS=m?W*.28:W*.17,hS=m?H*.2:H*.4,wB=m?W*.5:W*.29,hB=m?H*.3:H*.66,gap=m?W*.03:W*.02,ex=m?0:W*.27+W*.025,tw=m?W*.88:W*.27;
    const f=still.matches?Math.round(cl((v-.8)/1.5,0,N-1)):fOf(v),intro=eo(cl(v/.8));
    let x=0;const xs=[],ws=[],hs=[],as=[];
    for(let i=0;i<N;i++){const a=ss(cl(1-Math.abs(f-i)));as.push(a);ws.push(lp(wS,wB,a));hs.push(lp(hS,hB,a));xs.push(x);x+=ws[i]+gap+a*ex}
    const k=Math.min(Math.floor(f),N-2),cf=lp(xs[k]+ws[k]/2,xs[k+1]+ws[k+1]/2,f-k);
    const tx0=W/2-cf+(1-intro)*W*.35,cy=m?H*.36:H/2+H*.03;
    cards.forEach((c,i)=>{c.style.width=ws[i].toFixed(1)+'px';c.style.height=hs[i].toFixed(1)+'px';c.style.transform='translate('+(tx0+xs[i]).toFixed(1)+'px,'+(cy-hs[i]/2).toFixed(1)+'px)';c.style.opacity=intro.toFixed(3);c.querySelector('img').style.filter='brightness('+lp(.5,1,as[i]).toFixed(3)+')';c.querySelector('.frm').style.opacity=(as[i]*as[i]*intro).toFixed(3)});
    txs.forEach((t,i)=>{
      const op=cl(1-Math.abs(f-i)*2.4)*cl((v-.45)/.35),left=m?W/2-tw/2:tx0+xs[i]+ws[i]+W*.025,top=m?cy+hs[i]/2+14:cy;
      t.style.width=tw.toFixed(1)+'px';t.style.opacity=op.toFixed(3);
      t.style.transform='translate('+(left+(1-op)*24).toFixed(1)+'px,'+top.toFixed(1)+'px) translateY('+(m?0:-50)+'%)';
    });
    h4.style.opacity=intro.toFixed(3);fd.style.opacity=cl((v-5.6)/.6).toFixed(3);
  }
  const measure=()=>{V=Math.max(0,-story.getBoundingClientRect().top/innerHeight)};
  addEventListener('scroll',()=>{measure();if(still.matches){cv=V;dirty=true}},{passive:true});
  addEventListener('resize',()=>{measure();dirty=true});
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{dirty=true});
  measure();cv=V;
  (function tick(){cv+=(V-cv)*.14;if(Math.abs(cv-V)<.0005)cv=V;if(cv!==last||dirty){render(cv);last=cv;dirty=false}requestAnimationFrame(tick)})();
})();
