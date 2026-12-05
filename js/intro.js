(function(){
  const DATA=[{"q": "Trang web này là gì?", "a": "Golden Crack - Vết Nứt Vàng là trang web truyền thông của Nhóm 1, lớp Báo ảnh K46 - Học viện Báo chí và Tuyên truyền.", "c": "#ffc83d"}, {"q": "Vì sao tụi mình làm nó?", "a": "Trang web được tạo ra với mong muốn lan tỏa thông điệp về ứng xử văn minh trên không gian mạng - nơi mỗi bình luận, mỗi lượt chia sẻ đều có thể tạo ra vết nứt, hoặc trở thành vàng để hàn gắn nó.", "c": "#fff1e0"}, {"q": "Ở đây có gì?", "a": "Tại đây, chúng mình chia sẻ những câu chuyện, góc nhìn và thông tin gần gũi về cách giao tiếp tử tế hơn trên mạng xã hội, để mỗi người dùng mạng đều ý thức hơn về lời nói của mình.", "c": "#ef554a"}, {"q": "Lời nhắn cuối", "a": "Golden Crack không phải là nơi để phán xét, mà là nơi để cùng nhau nhìn lại và thay đổi, dù chỉ là một chút.", "c": "#a9bde0"}];
  const sec=document.getElementById('trang-2'),svg=sec.querySelector('.scene'),pop=sec.querySelector('.pop'),list=sec.querySelector('.bars');
  const wedges=[...sec.querySelectorAll('.wedge')];
  DATA.forEach((d,i)=>{const li=document.createElement('li');li.className='bar';li.style.setProperty('--c',d.c);const b=document.createElement('button');b.type='button';b.textContent=d.q;li.appendChild(b);b.addEventListener('click',()=>toggle(i));list.appendChild(li)});
  const bars=[...list.children];
  let cur=-1;
  function toggle(i){
    if(i===0){window.__openSub&&window.__openSub();return}
    if(i===1){window.__openSub2&&window.__openSub2();return}
    if(i===2){window.__openSub3&&window.__openSub3();return}
    if(i===3){window.__openSub4&&window.__openSub4();return}
    if(cur===i){close();return}
    cur=i;wedges.forEach((w,k)=>w.classList.toggle('on',k===i));bars.forEach((w,k)=>w.classList.toggle('on',k===i));
    pop.querySelector('b').textContent=DATA[i].q;pop.querySelector('p').textContent=DATA[i].a;
    pop.hidden=false;pop.style.animation='none';void pop.offsetWidth;pop.style.animation='';
  }
  function close(){cur=-1;pop.hidden=true;wedges.forEach(w=>w.classList.remove('on'));bars.forEach(w=>w.classList.remove('on'))}
  wedges.forEach((w,i)=>{w.addEventListener('click',e=>{e.stopPropagation();toggle(i)});w.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(i)}})});
  pop.querySelector('.x').addEventListener('click',close);
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  sec.addEventListener('click',e=>{if(!pop.contains(e.target)&&!e.target.closest('.bar'))close()});
  const mq=matchMedia('(max-width:760px)');
  function vb(){svg.setAttribute('viewBox',mq.matches?'790 175 780 600':'0 0 1600 900')}
  vb();mq.addEventListener('change',vb);
  window.__p2=()=>sec.classList.add('in');
})();
