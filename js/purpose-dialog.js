(function(){
  const sub=document.getElementById('sub-2'),H='#vi-sao-tui-minh-lam',still=matchMedia('(prefers-reduced-motion:reduce)'),flow=sub.querySelector('.flow');
  let xy=[innerWidth/2,innerHeight/2],anim;
  document.addEventListener('click',e=>{xy=[e.clientX,e.clientY]},true);
  document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const t=e.target.closest&&e.target.closest('.wedge');if(t){const r=t.getBoundingClientRect();xy=[r.left+r.width/2,r.top+r.height/2]}}},true);
  const ic=(bg,fg,d)=>'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="'+bg+'"/><path transform="translate(10.8 10.8) scale(1.1)" fill="'+fg+'" d="'+d+'"/></svg>';
  const ICONS=[
    ic('#1877f2','#fff','M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z'),
    ic('#f33e58','#fff','M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'),
    ic('#ffc83d','#1b2440','M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z'),
    ic('#1b2440','#fff1e0','M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z')
  ];
  function build(){
    flow.innerHTML='';if(still.matches)return;
    for(let k=0;k<42;k++){
      const s=36+Math.random()*54,el=document.createElement('span');el.className='fl';
      el.style.cssText='--s:'+s.toFixed(0)+'px;--y:'+(48+Math.random()*44).toFixed(1)+'%;--dur:'+(8+Math.random()*6).toFixed(1)+'s;--del:'+(k*.25).toFixed(1)+'s';
      el.innerHTML='<span class="pu">'+ICONS[Math.floor(Math.random()*4)]+'</span>';el.querySelector('svg').style.setProperty('--bob',(1.6+Math.random()*1.6).toFixed(1)+'s');
      flow.appendChild(el);
    }
  }
  const circ=r=>'circle('+r+'px at '+xy[0]+'px '+xy[1]+'px)';
  const rad=()=>Math.hypot(Math.max(xy[0],innerWidth-xy[0]),Math.max(xy[1],innerHeight-xy[1]))+20;
  function show(){
    if(!sub.hidden&&sub.classList.contains('show'))return;
    if(anim)anim.cancel();
    sub.hidden=false;document.body.style.overflow='hidden';sub.scrollTop=0;sub.classList.add('show');build();startPush();
    if(!still.matches)anim=sub.animate([{clipPath:circ(0)},{clipPath:circ(rad())}],{duration:850,easing:'cubic-bezier(.2,.8,.2,1)'});
    sub.querySelector('.close').focus({preventScroll:true});
  }
  function hide(){
    if(sub.hidden)return;
    document.body.style.overflow='';sub.classList.remove('show');
    const done=()=>{if(!sub.classList.contains('show')){sub.hidden=true;flow.innerHTML='';stopPush()}};
    if(still.matches){done();return}
    if(anim)anim.cancel();
    anim=sub.animate([{clipPath:circ(rad())},{clipPath:circ(0)}],{duration:600,easing:'ease-in-out'});
    anim.onfinish=done;
  }
  let mx=-9999,my=-9999,raf=0;
  sub.addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
  sub.addEventListener('pointerleave',()=>{mx=my=-9999});
  function pushTick(){
    const R=170;
    for(const el of flow.children){
      const pu=el.firstChild,r=el.getBoundingClientRect(),dx=r.left+r.width/2-mx,dy=r.top+r.height/2-my,d=Math.hypot(dx,dy)||1;
      let tx=0,ty=0;
      if(d<R){const f=(R-d)/R;tx=dx/d*f*150;ty=dy/d*f*150}
      pu._x=(pu._x||0)+(tx-(pu._x||0))*.14;pu._y=(pu._y||0)+(ty-(pu._y||0))*.14;
      pu.style.transform='translate('+pu._x.toFixed(1)+'px,'+pu._y.toFixed(1)+'px)';
    }
    raf=requestAnimationFrame(pushTick);
  }
  function startPush(){cancelAnimationFrame(raf);if(!still.matches)raf=requestAnimationFrame(pushTick)}
  function stopPush(){cancelAnimationFrame(raf)}
  window.__openSub2=()=>{if(location.hash!==H)location.hash=H;else show()};
  addEventListener('hashchange',()=>{location.hash===H?show():hide()});
  sub.querySelector('.close').addEventListener('click',()=>{location.hash='gioi-thieu'});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!sub.hidden)location.hash='gioi-thieu'});
  if(location.hash===H)show();
})();
