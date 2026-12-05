(function(){
  const sub=document.getElementById('sub-1'),H='#trang-web-la-gi',still=matchMedia('(prefers-reduced-motion:reduce)');
  let xy=[innerWidth/2,innerHeight/2],anim;
  document.addEventListener('click',e=>{xy=[e.clientX,e.clientY]},true);
  document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const t=e.target.closest&&e.target.closest('.wedge');if(t){const r=t.getBoundingClientRect();xy=[r.left+r.width/2,r.top+r.height/2]}}},true);
  const circ=r=>'circle('+r+'px at '+xy[0]+'px '+xy[1]+'px)';
  const rad=()=>Math.hypot(Math.max(xy[0],innerWidth-xy[0]),Math.max(xy[1],innerHeight-xy[1]))+20;
  function show(){
    if(!sub.hidden&&sub.classList.contains('show'))return;
    if(anim)anim.cancel();
    sub.hidden=false;document.body.style.overflow='hidden';sub.scrollTop=0;sub.classList.add('show');
    if(!still.matches)anim=sub.animate([{clipPath:circ(0)},{clipPath:circ(rad())}],{duration:850,easing:'cubic-bezier(.2,.8,.2,1)'});
    sub.querySelector('.close').focus({preventScroll:true});
  }
  function hide(){
    if(sub.hidden)return;
    document.body.style.overflow='';sub.classList.remove('show');
    if(still.matches){sub.hidden=true;return}
    if(anim)anim.cancel();
    anim=sub.animate([{clipPath:circ(rad())},{clipPath:circ(0)}],{duration:600,easing:'ease-in-out'});
    anim.onfinish=()=>{if(!sub.classList.contains('show'))sub.hidden=true};
  }
  window.__openSub=()=>{if(location.hash!==H)location.hash=H;else show()};
  addEventListener('hashchange',()=>{location.hash===H?show():hide()});
  sub.querySelector('.close').addEventListener('click',()=>{location.hash='gioi-thieu'});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!sub.hidden)location.hash='gioi-thieu'});
  if(location.hash===H)show();
})();
