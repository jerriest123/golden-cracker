(function(){
  const sec=document.getElementById('lien-he'),cv=sec.querySelector('canvas'),ctx=cv.getContext('2d');
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  let W=0,H=0,D=1,tex,base,segs=[],heat,gb=[],R=140,last=0,vis=false,raf=0,tmr=0;
  function build(){
    W=sec.clientWidth;H=sec.clientHeight;D = 1;cv.width=Math.round(W*D);cv.height=Math.round(H*D);
    const r=rng(11),t=document.createElement('canvas');t.width=cv.width;t.height=cv.height;const x=t.getContext('2d'),w=t.width,h=t.height;
    const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#74503a');g.addColorStop(1,'#573a2b');x.fillStyle=g;x.fillRect(0,0,w,h);
    for(let i=0;i<24;i++){const cx=r()*w,cy=r()*h,rr=(.12+r()*.3)*Math.max(w,h),rg=x.createRadialGradient(cx,cy,0,cx,cy,rr);rg.addColorStop(0,r()<.5?'rgba(255,230,200,.07)':'rgba(30,15,8,.1)');rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(0,0,w,h)}
    const n=document.createElement('canvas');n.width=n.height=256;const nx=n.getContext('2d'),id=nx.createImageData(256,256);
    for(let i=0;i<id.data.length;i+=4){const v=r()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=32}
    nx.putImageData(id,0,0);x.fillStyle=x.createPattern(n,'repeat');x.fillRect(0,0,w,h);
    const vg=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(25,12,6,.5)');x.fillStyle=vg;x.fillRect(0,0,w,h);
    tex=t;
    // mạng vết nứt
    segs=[];const q=rng(77);
    function walk(px,py,ang,steps,w0,depth){
      for(let k=0;k<steps;k++){
        ang+=(q()-.5)*.7;const len=10+q()*14,nx=px+Math.cos(ang)*len,ny=py+Math.sin(ang)*len;
        if(nx<-30||nx>W+30||ny<-30||ny>H+30)break;
        const wd=Math.max(.7,w0*(1-k/steps*.7));segs.push([px,py,nx,ny,wd]);
        if(depth<2&&k>3&&q()<.09)walk(nx,ny,ang+(q()<.5?-1:1)*(.5+q()*.9),Math.floor(steps*(.12+q()*.2))+4,wd*.7,depth+1);
        px=nx;py=ny;
      }
    }
    const steps=Math.ceil(Math.hypot(W,H)/17*1.1);
    for(let i=0;i<7;i++){
      const side=Math.floor(q()*4);let sx,sy;
      if(side===0){sx=q()*W;sy=-10}else if(side===1){sx=W+10;sy=q()*H}else if(side===2){sx=q()*W;sy=H+10}else{sx=-10;sy=q()*H}
      const tx=W*(.25+q()*.5),ty=H*(.25+q()*.5);
      walk(sx,sy,Math.atan2(ty-sy,tx-sx),steps,4.6,0);
    }
    heat=new Float32Array(segs.length);R=Math.max(120,W*.1);
    gb=[[],[],[],[]];segs.forEach((s,i)=>{gb[s[4]>=3.4?0:s[4]>=2.3?1:s[4]>=1.4?2:3].push(i)});
    // Cache the texture and all three static crack passes on resize.
    loop.dirty=true;
    base=document.createElement("canvas");base.width=cv.width;base.height=cv.height;
    const bg=base.getContext("2d");bg.drawImage(tex,0,0);bg.setTransform(D,0,0,D,0,0);bg.lineCap="round";bg.lineJoin="round";
    const pass=(off,wm,col)=>{gb.forEach((a,b)=>{if(!a.length)return;bg.beginPath();a.forEach(i=>{const s=segs[i];bg.moveTo(s[0]+off,s[1]+off);bg.lineTo(s[2]+off,s[3]+off)});bg.lineWidth=WS[b]*wm;bg.strokeStyle=col;bg.stroke()})};
    pass(1,2.2,'rgba(20,10,5,.5)');pass(0,1,'#9d968c');pass(-.8,.35,'rgba(225,218,205,.45)');
  }
  const WS=[4.6,3,1.9,1.1];
  function heatAt(mx,my){for(let i=0;i<segs.length;i++){const s=segs[i],d=Math.hypot((s[0]+s[2])/2-mx,(s[1]+s[3])/2-my);if(d<R){const h=Math.pow(1-d/R,.5);if(h>heat[i])heat[i]=h}}}
  function draw(dt){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(base,0,0);
    ctx.setTransform(D,0,0,D,0,0);ctx.lineCap='round';ctx.lineJoin='round';

    const dec=dt/2400;let any=false;
    const lv=[[],[],[],[],[],[]];
    for(let i=0;i<segs.length;i++){const h=heat[i];if(h>0){heat[i]=Math.max(0,h-dec);const l=Math.ceil(heat[i]*6)-1;if(l>=0)lv[l].push(i);any=true}}
    lv.forEach((a,l)=>{if(!a.length)return;const al=(l+1)/6;
      [[0,7,'rgba(255,190,40,'+(al*.3)+')'],[1,3.2,'rgba(255,200,61,'+al+')'],[2,1.2,'rgba(255,243,176,'+al*.9+')']].forEach(p=>{
        [[true,1],[false,.55]].forEach(c=>{ctx.beginPath();let n=0;a.forEach(i=>{const s=segs[i];if((s[4]>=2.3)!==c[0])return;ctx.moveTo(s[0],s[1]);ctx.lineTo(s[2],s[3]);n++});if(!n)return;ctx.lineWidth=p[1]*c[1];ctx.strokeStyle=p[2];ctx.stroke()})})});
    return any;
  }
  function loop(now){
    if(!vis)return;
    const dt=Math.min(50,now-(loop.p||now));loop.p=now;
    if(!still.matches || heat.some(h=>h>0) || loop.dirty){draw(dt);loop.dirty=heat.some(h=>h>0);}
    raf=requestAnimationFrame(loop);
  }
  const move=e=>{const r=sec.getBoundingClientRect();heatAt(e.clientX-r.left,e.clientY-r.top);last=performance.now();loop.dirty=true};
  sec.addEventListener('pointermove',move);sec.addEventListener('pointerdown',move);
  build();
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){loop.p=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}},{threshold:.05}).observe(sec);
  addEventListener('resize',()=>{clearTimeout(tmr);tmr=setTimeout(()=>{if(Math.abs(sec.clientWidth-W)>2||Math.abs(sec.clientHeight-H)>60)build()},200)});
})();

