(function(){
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  let xy=[innerWidth/2,innerHeight/2];
  document.addEventListener('click',e=>{xy=[e.clientX,e.clientY]},true);
  document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const t=e.target.closest&&e.target.closest('.wedge');if(t){const r=t.getBoundingClientRect();xy=[r.left+r.width/2,r.top+r.height/2]}}},true);
  const circ=r=>'circle('+r+'px at '+xy[0]+'px '+xy[1]+'px)';
  const rad=()=>Math.hypot(Math.max(xy[0],innerWidth-xy[0]),Math.max(xy[1],innerHeight-xy[1]))+20;
  const SKN='#f6c9a0',SKD='#e8ae85',OL='#5b2f27',NVC='#1b2440',CRM='#fff1e0';
  const HL='images/embedded/asset-08.webp',HR='images/embedded/asset-09.webp';
  function hands(){
    let sp='',bk='';
    for(let i=0;i<10;i++){const a=i/10*Math.PI*2,d=70+(i%2)*40;sp+='<span class="sp2" style="--dx:'+(Math.cos(a)*d).toFixed(0)+'px;--dy:'+(Math.sin(a)*d*.8).toFixed(0)+'px"></span>'}
    [[270,60,95],[520,45,60],[835,15,70],[545,385,45],[430,175,28],[990,520,45],[120,420,34]].forEach((c,i)=>{bk+='<span class="bk2" style="left:'+(c[0]/1050*100).toFixed(1)+'%;top:'+(c[1]/564*100).toFixed(1)+'%;width:'+(c[2]*2/1050*100).toFixed(1)+'%;animation-delay:-'+i*.7+'s"></span>'});
    return '<div class="hands2">'+bk+'<div class="hl2"><img src="'+HL+'" alt=""></div><div class="hr2"><img src="'+HR+'" alt=""></div>'+sp+'</div>';
  }
  const PP={
    1:{hair:'#7a3f1d',shirt:'#cfe9ee',sleeve:'#a9d3dd',pants:'#5a4a42',shoe:'#8fc2e0'},
    2:{hair:'#2b2a33',shirt:'#e8f4f6',sleeve:'#4a413f',pants:'#5b9ac7',shoe:'#3a3d4a'},
    3:{hair:'#6b3a1f',shirt:'#e8493e',sleeve:'#5b9ac7',pants:'#2a1517',shoe:'#e8493e'}
  };
  function person(x,k,t){
    const P=PP[t];let lower,torso,sl='',back='',front,extra='';
    if(t===3){
      lower='<rect x="52" y="200" width="14" height="84" fill="'+SKD+'"/><rect x="74" y="200" width="14" height="84" fill="'+SKD+'"/><path d="M36 168h68l10 38H26z" fill="'+P.pants+'"/><rect x="48" y="282" width="22" height="14" rx="7" fill="'+P.shoe+'"/><rect x="70" y="282" width="22" height="14" rx="7" fill="'+P.shoe+'"/>';
      torso='<rect x="34" y="98" width="72" height="76" rx="14" fill="'+P.shirt+'"/><rect x="34" y="98" width="22" height="76" rx="10" fill="'+P.sleeve+'"/><rect x="84" y="98" width="22" height="76" rx="10" fill="'+P.sleeve+'"/><circle cx="70" cy="118" r="4.5" fill="#1b1b24"/><circle cx="70" cy="134" r="4.5" fill="#1b1b24"/><circle cx="70" cy="150" r="4.5" fill="#1b1b24"/>';
      sl='<rect x="12" y="100" width="26" height="36" rx="13" fill="'+P.sleeve+'"/><rect x="102" y="100" width="26" height="36" rx="13" fill="'+P.sleeve+'"/>';
      back='<path d="M30 56a40 40 0 0 1 80 0v66a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10z" fill="'+P.hair+'"/>';
      front='<path d="M36 52a34 34 0 0 1 68 0c-8-12-22-16-34-14-12-2-26 2-34 14z" fill="'+P.hair+'"/>';
      extra='<path d="M40 22L24 12v20zM40 22L56 12v20z" fill="#e8493e"/><circle cx="40" cy="22" r="4.5" fill="#c9372d"/>';
    }else{
      lower='<rect x="42" y="170" width="56" height="30" rx="6" fill="'+P.pants+'"/><rect x="44" y="190" width="23" height="94" fill="'+P.pants+'"/><rect x="73" y="190" width="23" height="94" fill="'+P.pants+'"/><rect x="38" y="282" width="30" height="14" rx="7" fill="'+P.shoe+'"/><rect x="72" y="282" width="30" height="14" rx="7" fill="'+P.shoe+'"/>';
      if(t===1){torso='<rect x="34" y="98" width="72" height="80" rx="14" fill="'+P.shirt+'"/>';sl='<rect x="12" y="100" width="26" height="42" rx="13" fill="'+P.sleeve+'"/><rect x="102" y="100" width="26" height="42" rx="13" fill="'+P.sleeve+'"/>';
        front='<path d="M36 52a34 34 0 0 1 68 0c-8-12-22-16-34-14-12-2-26 2-34 14z" fill="'+P.hair+'"/>'}
      else{torso='<rect x="34" y="98" width="72" height="80" rx="14" fill="'+P.sleeve+'"/><rect x="56" y="98" width="28" height="80" fill="'+P.shirt+'"/>';sl='<rect x="12" y="100" width="26" height="88" rx="13" fill="'+P.sleeve+'"/><rect x="102" y="100" width="26" height="88" rx="13" fill="'+P.sleeve+'"/>';
        front='<path d="M36 50C32 14 70 6 92 16c10 5 14 20 12 34-8-14-20-20-34-20s-26 6-34 20z" fill="'+P.hair+'"/>'}
    }
    const arms='<rect x="16" y="112" width="18" height="84" rx="9" fill="'+SKN+'"/><rect x="106" y="112" width="18" height="84" rx="9" fill="'+SKN+'"/>'+sl+'<circle cx="25" cy="200" r="11" fill="'+SKN+'"/><circle cx="115" cy="200" r="11" fill="'+SKN+'"/>';
    const head='<g class="hd"><circle cx="36" cy="58" r="9" fill="'+SKN+'"/><circle cx="104" cy="58" r="9" fill="'+SKN+'"/><circle cx="70" cy="54" r="34" fill="'+SKN+'"/>'+front+'<g class="ft"><circle cx="57" cy="60" r="3.6" fill="#2b2b3a"/><circle cx="83" cy="60" r="3.6" fill="#2b2b3a"/><circle cx="70" cy="69" r="4" fill="#eba67a"/><path d="M60 77q10 9 20 0" fill="none" stroke="'+(t===3?'#e8493e':'#c0624a')+'" stroke-width="3" stroke-linecap="round"/></g><ellipse class="ht" cx="70" cy="50" rx="35" ry="31" fill="'+P.hair+'"/>'+extra+'</g>';
    return '<g transform="translate('+x+' 24)"><g class="rise" style="--k:'+k+'">'+lower+'<g class="up">'+back+arms+torso+'<rect x="60" y="80" width="20" height="24" fill="'+SKD+'"/>'+head+'</g></g></g>';
  }
  function bows(){
    return '<svg class="bows" viewBox="0 0 560 330">'+person(20,0,1)+person(210,1,2)+person(400,2,3)+'</svg><p class="cap">Cảm ơn bạn!</p>';
  }
  function make(cfg){
    const sub=document.getElementById(cfg.id),H=cfg.hash,out=sub.querySelector('.outro');let anim,busy=false;
    function clear(){out.classList.remove('play');out.innerHTML=''}
    function show(){
      if(!sub.hidden&&sub.classList.contains('show'))return;
      if(anim)anim.cancel();clear();
      sub.hidden=false;document.body.style.overflow='hidden';sub.scrollTop=0;sub.classList.add('show');
      if(!still.matches)anim=sub.animate([{clipPath:circ(0)},{clipPath:circ(rad())}],{duration:850,easing:'cubic-bezier(.2,.8,.2,1)'});
      sub.querySelector('.close').focus({preventScroll:true});
    }
    function hide(){
      if(sub.hidden)return;
      document.body.style.overflow='';sub.classList.remove('show');
      const done=()=>{if(!sub.classList.contains('show')){sub.hidden=true;clear();busy=false}};
      if(still.matches){done();return}
      if(anim)anim.cancel();
      anim=sub.animate([{clipPath:circ(rad())},{clipPath:circ(0)}],{duration:600,easing:'ease-in-out'});
      anim.onfinish=done;
    }
    window[cfg.fn]=()=>{if(location.hash!==H)location.hash=H;else show()};
    addEventListener('hashchange',()=>{location.hash===H?show():hide()});
    sub.querySelector('.close').addEventListener('click',()=>{
      if(busy)return;
      if(still.matches){location.hash='gioi-thieu';return}
      busy=true;out.innerHTML=cfg.outro();void out.offsetWidth;out.classList.add('play');
      setTimeout(()=>{if(!sub.hidden&&busy)location.hash='gioi-thieu'},cfg.ms);
    });
    addEventListener('keydown',e=>{if(e.key==='Escape'&&!sub.hidden)location.hash='gioi-thieu'});
    if(location.hash===H)show();
  }
  make({id:'sub-3',hash:'#o-day-co-gi',fn:'__openSub3',ms:2900,outro:hands});
  make({id:'sub-4',hash:'#loi-nhan-cuoi',fn:'__openSub4',ms:3700,outro:bows});
})();
