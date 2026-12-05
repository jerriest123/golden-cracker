(function(){
  const gh=document.getElementById('gh'),story=document.getElementById('story'),s3=document.getElementById('story3'),s4=document.getElementById('story4'),s5=document.getElementById('story5'),s6=document.getElementById('story6'),s7=document.getElementById('story7'),gm=document.getElementById('game'),fm=document.getElementById('goc-go-roi'),wl=document.getElementById('lien-he'),p3=document.getElementById('trang-3'),p5=document.getElementById('trang-5'),dawn=p3.querySelector('.dawn'),hero=document.getElementById('trang-chu'),links=[...gh.querySelectorAll('.mnav a')],mq=matchMedia('(max-width:760px)');
  const top=e=>e.getBoundingClientRect().top;
  function upd(){
    let show,lite=false,pg=0;
    if(mq.matches)show=hero.getBoundingClientRect().bottom<=70?1:0;
    else show=Math.min(1,Math.max(0,(-top(story)/innerHeight-1.5)/.4));
    if(top(wl)<=40){pg=3}
    else if(top(fm)<=40){pg=2;lite=true}
    else if(top(gm)<=40){pg=2}
    else if(top(s7)<=40||top(s6)<=40){pg=2;lite=true}
    else if(top(s5)<=40){pg=1;lite=p5.classList.contains('lite')}
    else if(top(s4)<=40)pg=1;
    else if(top(s3)<=40){pg=1;lite=!p3.classList.contains('dark')&&(parseFloat(dawn.style.opacity)||0)<.5}
    gh.style.opacity=show;gh.style.visibility=show>0?'visible':'hidden';
    gh.classList.toggle('lite',lite);
    links[0].classList.toggle('on',pg===0);links[1].classList.toggle('on',pg===1);links[2].classList.toggle('on',pg===2);links[3].classList.toggle('on',pg===3);
  }
  (function loop(){upd();requestAnimationFrame(loop)})();
})();
