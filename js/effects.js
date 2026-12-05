(function(){
  const fine=matchMedia('(pointer:fine)').matches,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
  /* 1. chữ / khối hiện dần khi cuộn tới */
  const R=['.fm .fml','.fm h2','.fm .fms','.fm .fc','.fm .gout','.gm .gml','.gm h2','.gm .gms','.gm .gcard','.ctc .c1','.ctc .c2','.ctc .c3','.ctc .att'];
  const els=[];R.forEach((s,i)=>document.querySelectorAll(s).forEach(e=>{e.classList.add('rv2');e.style.setProperty('--d',((i%4)*.12)+'s');els.push(e)}));
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  els.forEach(e=>io.observe(e));
  /* tiêu đề tường: từng chữ trồi lên */
  const wl=document.getElementById('lien-he');
  if(wl){let n=0;wl.querySelectorAll('.wt span').forEach(sp=>{const t=sp.textContent;sp.textContent='';[...t].forEach(ch=>{const i=document.createElement('i');i.textContent=ch;i.style.transitionDelay=(n++*.07)+'s';sp.appendChild(i)})});
    new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){wl.classList.add('in');o.disconnect()}},{threshold:.1}).observe(wl)}
  if(matchMedia('(pointer:coarse)').matches){const h=document.querySelector('.wh');if(h)h.textContent='Chạm vào bức tường để hàn gắn vết nứt'}
  if(!fine||rm)return;
  /* 2. cuộn mượt có quán tính */
  root.style.scrollBehavior='auto';
  let target=scrollY,cur=scrollY,raf=0;
  const max=()=>root.scrollHeight-innerHeight,locked=()=>document.body.style.overflow==='hidden';
  function tick(){cur+=(target-cur)*.1;if(Math.abs(target-cur)<.5)cur=target;scrollTo(0,cur);raf=cur!==target?requestAnimationFrame(tick):0}
  const go=y=>{target=Math.max(0,Math.min(max(),y));if(!raf)raf=requestAnimationFrame(tick)};
  addEventListener('wheel',e=>{if(e.ctrlKey||locked()||(e.target.closest&&e.target.closest('.sub,select')))return;e.preventDefault();go(target+e.deltaY*(e.deltaMode===1?32:1))},{passive:false});
  addEventListener('scroll',()=>{if(!raf){cur=target=scrollY}},{passive:true});
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1),el=id&&document.getElementById(id);if(!el)return;e.preventDefault();go(el.getBoundingClientRect().top+scrollY)});
  /* 4. nút hút theo chuột */
  const SEL='.go,.gnext,.fb,.mnav a,.brand';let mg=null;
  addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest(SEL);
    if(mg&&mg!==el){mg.style.translate='';mg=null}
    if(el){mg=el;const r=el.getBoundingClientRect();el.style.translate=((e.clientX-r.left-r.width/2)*.28).toFixed(1)+'px '+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px'}});
})();
