(function(){
  const story=document.getElementById('story5'),st=document.getElementById('trang-5');
  const q=s=>st.querySelector(s),wc=q('.wc'),wx=wc.getContext('2d'),hv=q('.hv'),cT=q('.hf.top canvas'),cB=q('.hf.bot canvas'),hT=q('.hf.top'),hB=q('.hf.bot'),fp=q('.fp'),fc=fp.querySelector('canvas'),ft=fp.querySelector('.ft'),t5=q('.t5'),tt=q('.tt'),vps=[...st.querySelectorAll('.vp')],fps=[...ft.querySelectorAll('p')];
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,t)=>a+(b-a)*t,eo=t=>1-Math.pow(1-t,3),ss=t=>t*t*(3-2*t);
  const S0=1.6,L=4.5,F0=S0+3*L,CK0=.6,CK1=1.8,SP0=1.9,SP1=2.8;
  let W=0,H=0,D=1,tex,texD,cracks=[],gold,snap,sx,fx,prep=-1,lastKey='',lastG='',V=0,cv=0,last=-9,dirty=true,tmr=0;
  function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  const mk=()=>{const c=document.createElement('canvas');c.width=Math.round(W*D);c.height=Math.round(H*D);return c};
  function genWall(){
    const c=mk(),x=c.getContext('2d'),w=c.width,h=c.height,r=rng(7);
    const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#efe3cf');g.addColorStop(.55,'#e2d3ba');g.addColorStop(1,'#cdbb9d');x.fillStyle=g;x.fillRect(0,0,w,h);
    for(let i=0;i<26;i++){const cx=r()*w,cy=r()*h,rr=(.12+r()*.3)*Math.max(w,h),rg=x.createRadialGradient(cx,cy,0,cx,cy,rr);rg.addColorStop(0,r()<.5?'rgba(255,255,255,.1)':'rgba(70,60,45,.08)');rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(0,0,w,h)}
    const n=document.createElement('canvas');n.width=n.height=256;const nx=n.getContext('2d'),id=nx.createImageData(256,256);
    for(let i=0;i<id.data.length;i+=4){const v=r()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=30}
    nx.putImageData(id,0,0);x.fillStyle=x.createPattern(n,'repeat');x.fillRect(0,0,w,h);
    const vg=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(30,22,14,.4)');x.fillStyle=vg;x.fillRect(0,0,w,h);
    return c;
  }
  function genCrack(seed){
    const r=rng(seed),segs=[],N=Math.max(24,Math.round(W/18)),main=[];
    let y=H*(.46+r()*.08),vy=0;
    for(let i=0;i<=N;i++){vy=vy*.55+(r()-.5)*H*.026;if(r()<.12)vy+=(r()-.5)*H*.06;y+=vy+(H*.5-y)*.05;y=Math.min(H*.66,Math.max(H*.34,y));main.push([i*W/N,y])}
    const dd=i=>Math.abs(main[i][0]-W/2)/(W/2);
    for(let i=0;i<N;i++){const a=dd(i),b=dd(i+1),inn=a<b?i:i+1,out=a<b?i+1:i;segs.push({x1:main[inn][0],y1:main[inn][1],x2:main[out][0],y2:main[out][1],w:lp(6.5,1.5,(a+b)/2),t0:Math.min(a,b),t1:Math.max(a,b)})}
    function branch(x,y,ang,t,n,w0,depth){
      let px=x,py=y,pt=t;
      for(let k=0;k<n;k++){
        const len=H*(.012+r()*.02);ang+=(r()-.5)*.9;
        const nx=px+Math.cos(ang)*len,ny=py+Math.sin(ang)*len;
        if(nx<-5||nx>W+5||ny<-5||ny>H+5)break;
        const dt=len/(W*.55)*.9,w=Math.max(.6,w0*(1-k/n*.8));
        segs.push({x1:px,y1:py,x2:nx,y2:ny,w,t0:pt,t1:pt+dt});
        if(depth<2&&k>1&&k<n-2&&r()<.2)branch(nx,ny,ang+(r()<.5?-1:1)*(.6+r()*.6),pt+dt,Math.max(3,n-k-2),w*.7,depth+1);
        px=nx;py=ny;pt+=dt;
      }
    }
    const nb=Math.round(10+W/160);
    for(let b=0;b<nb;b++){
      const j=4+Math.floor(r()*(N-8)),side=r()<.5?-1:1,od=main[j][0]<W/2?-1:1,off=.45+r()*1;
      branch(main[j][0],main[j][1],Math.atan2(side*Math.sin(off),od*Math.cos(off)),dd(j),6+Math.floor(r()*9),lp(3.4,1.4,dd(j)),0);
    }
    let gm=1;segs.forEach(s=>{if(s.t1>gm)gm=s.t1});
    return{main,segs,gm};
  }
  const TH=[6,5,4,3,2.4,1.8,1.3,0],WS=[6.5,5.4,4.4,3.4,2.6,2,1.5,1];
  function drawCrack(x,ck,g,isGold){
    const G=g*ck.gm;if(G<=0)return;
    const bk=TH.map(()=>[]);
    ck.segs.forEach(s=>{if(G<=s.t0)return;const f=Math.min(1,(G-s.t0)/Math.max(1e-6,s.t1-s.t0));let b=0;while(s.w<TH[b])b++;bk[b].push([s.x1,s.y1,s.x1+(s.x2-s.x1)*f,s.y1+(s.y2-s.y1)*f])});
    x.save();x.scale(D,D);x.lineCap='round';x.lineJoin='round';
    const pass=(wm,off,blur,col)=>{bk.forEach((a,i)=>{if(!a.length)return;x.beginPath();a.forEach(p=>{x.moveTo(p[0]+off,p[1]-off);x.lineTo(p[2]+off,p[3]-off)});x.lineWidth=WS[i]*wm;x.strokeStyle=col;x.shadowBlur=blur;x.shadowColor=col;x.stroke()})};
    if(isGold){pass(2.8,0,0,'rgba(255,190,40,.3)');pass(1.2,0,5,'#ffc83d');pass(.45,0,0,'#fff3b0')}
    else{pass(2.8,0,0,'rgba(0,0,0,.2)');pass(1,0,0,'#1b130d');pass(.35,1.2,0,'rgba(255,255,255,.42)')}
    x.restore();
  }
  function paintWall(x,k,g){x.clearRect(0,0,W*D,H*D);x.drawImage(tex,0,0);drawCrack(x,cracks[k],g,false)}
  function paintGold(g){fx.clearRect(0,0,W*D,H*D);fx.drawImage(texD,0,0);drawCrack(fx,gold,g,true)}
  function poly(main,top){
    const pts=[top?[0,0]:[0,H],top?[W,0]:[W,H]];
    for(let i=main.length-1;i>=0;i--)pts.push(main[i]);
    return 'polygon('+pts.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')';
  }
  function prepare(k){
    if(prep===k)return;
    paintWall(sx,k,1);
    [cT,cB].forEach(c=>{const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(snap,0,0)});
    cT.style.clipPath=poly(cracks[k].main,true);cB.style.clipPath=poly(cracks[k].main,false);prep=k;
  }
  function build(){
    W=st.clientWidth||innerWidth;H=st.clientHeight||innerHeight;D=Math.min(devicePixelRatio||1,1.5);
    [wc,cT,cB,fc].forEach(c=>{c.width=Math.round(W*D);c.height=Math.round(H*D)});
    tex=genWall();texD=mk();const x=texD.getContext('2d');x.drawImage(tex,0,0);x.fillStyle='rgba(11,16,32,.8)';x.fillRect(0,0,texD.width,texD.height);
    snap=mk();sx=snap.getContext('2d');fx=fc.getContext('2d');
    cracks=[31,57,93].map(genCrack);gold=genCrack(121);
    prep=-1;lastKey='';lastG='';dirty=true;
  }
  const RV=vp=>[...vp.querySelectorAll('.rv')];
  function render(v){
    const ti=cl((v-.1)/.3),to=cl((v-.8)/.3);
    tt.style.opacity=(ti*(1-to)).toFixed(3);tt.style.transform='translateY('+((1-ti)*20).toFixed(1)+'px)';
    t5.style.opacity=(v<1.1?1:1-cl((v-1.1)/.7)).toFixed(3);t5.style.visibility=v<1.8?'visible':'hidden';
    let k=0,t=v-S0;
    if(v>=S0){k=Math.min(2,Math.floor((v-S0)/L));t=v-(S0+k*L)}
    const fin=v>=F0;
    const showWall=!fin&&t<SP0,wop=k===0?1:cl(t/.4),g=cl((t-CK0)/(CK1-CK0));
    wc.style.opacity=showWall?wop.toFixed(3):0;
    if(showWall){const key=k+':'+g.toFixed(3);if(key!==lastKey){paintWall(wx,k,g);lastKey=key}}
    const splitting=!fin&&t>=SP0&&t<SP1;
    if(splitting){
      prepare(k);const s=ss(cl((t-SP0)/(SP1-SP0))),off=(H*.72+50)*s;
      hv.style.visibility='visible';
      hT.style.transform='translateY('+(-off).toFixed(1)+'px) rotate('+(-.5*s).toFixed(3)+'deg)';
      hB.style.transform='translateY('+off.toFixed(1)+'px) rotate('+(.5*s).toFixed(3)+'deg)';
    }else hv.style.visibility='hidden';
    vps.forEach((vp,i)=>{
      const a=S0+i*L+SP0,vis=v>=a&&v<=(i<2?S0+(i+1)*L+.4:F0+.6);
      vp.style.visibility=vis?'visible':'hidden';
      if(!vis)return;
      const cp=cl((v-a)/1.7),sc=(i===k&&splitting)?lp(1.07,1,ss(cl((t-SP0)/(SP1-SP0)))):1;
      vp.style.transform='scale('+sc.toFixed(4)+')';
      RV(vp).forEach((e,j)=>{const o=cl((cp-j*.1)/.28);e.style.opacity=o.toFixed(3);e.style.transform='translateY('+((1-o)*22).toFixed(1)+'px)'});
    });
    const fo=cl((v-F0)/.6);fp.style.visibility=fin?'visible':'hidden';fp.style.opacity=fo.toFixed(3);
    if(fin){const gg=cl((v-F0-.2)/1.4),key=gg.toFixed(3);if(key!==lastG){paintGold(gg);lastG=key}}
    fps.forEach((p,i)=>{const o=eo(cl((v-(F0+1+i*.6))/.45));p.style.opacity=o.toFixed(3);p.style.transform='translateY('+((1-o)*24).toFixed(1)+'px)'});
    st.classList.toggle('lite',v>1.5&&!fin&&t<SP0+.45&&(k===0||t>.25));
  }
  const measure=()=>{V=Math.max(0,-story.getBoundingClientRect().top/innerHeight)};
  addEventListener('scroll',()=>{measure();if(still.matches){cv=V;dirty=true}},{passive:true});
  addEventListener('resize',()=>{clearTimeout(tmr);tmr=setTimeout(()=>{const w=st.clientWidth,h=st.clientHeight;if(Math.abs(w-W)>2||Math.abs(h-H)>60){build()}measure()},200)});
  build();measure();cv=V;
  (function tick(){cv+=(V-cv)*.12;if(Math.abs(cv-V)<.0005)cv=V;if(cv!==last||dirty){render(cv);last=cv;dirty=false}requestAnimationFrame(tick)})();
})();
