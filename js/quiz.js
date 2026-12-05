(function(){
  const Q=[
   {q:'Bạn thấy một bài đăng “bóc phốt” một bạn sinh viên có hành vi kém duyên nơi công cộng kèm theo link Facebook cá nhân và số điện thoại của bạn ấy. Bạn sẽ làm gì?',o:['Vào trang cá nhân của bạn đó bình luận chửi mắng cho bõ ghét.','Chia sẻ về tường để cảnh báo bạn bè cùng vào xem.','Bỏ qua hoặc báo cáo bài viết vì hành vi công khai thông tin cá nhân người khác là vi phạm pháp luật.'],a:2,e:'Đáp án đúng là C. Dù người đó có sai, việc tung thông tin cá nhân (doxxing) và tấn công hội đồng là hành vi vi phạm quyền riêng tư và có thể bị xử phạt hành chính hoặc hình sự.'},
   {q:'Một người bạn thân đăng ảnh mới lên mạng xã hội và nhận về nhiều bình luận chê bai ngoại hình ác ý. Bạn làm gì?',o:['Nhắn tin riêng động viên bạn, đồng thời bình luận tích cực để đẩy lùi các bình luận xấu.','Hùa vào trêu đùa thêm vài câu cho vui vì nghĩ bạn thân không để bụng.','Mặc kệ vì sợ mình cũng bị vạ lây.'],a:0,e:'Đáp án đúng là A. Sự lên tiếng ủng hộ đúng lúc của bạn bè là “liều vắc-xin” tâm lý mạnh mẽ nhất giúp nạn nhân vượt qua sự tự ti.'},
   {q:'Bạn đọc được một tin tức gây sốc về một vụ việc đang hot nhưng đến từ một trang fanpage giải trí không rõ nguồn gốc. Bạn phản ứng thế nào?',o:['Bày tỏ phẫn nộ ngay lập tức dưới phần bình luận.','Tìm kiếm từ khóa trên các trang báo chính thống để kiểm chứng độ xác thực.','Gửi vào nhóm chat để mọi người cùng bàn tán.'],a:1,e:'Đáp án đúng là B. Hãy áp dụng nguyên tắc “Chậm lại 5 giây” để không vô tình trở thành công cụ lan truyền tin giả (Fake News).'}
  ];
  const card=document.getElementById('gcard');let i=0,score=0;
  const L=['A','B','C'];
  const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  function prog(){const p=h('div','gprog');Q.forEach((_,k)=>p.appendChild(h('span','gd'+(k<i?' done':k===i?' on':''))));return p}
  function show(){
    card.innerHTML='';const d=Q[i];
    card.appendChild(prog());card.appendChild(h('p','gk','Tình huống '+(i+1)+'/'+Q.length));card.appendChild(h('p','gq',d.q));
    const box=h('div','gopt'),fb=h('div','gfb');fb.hidden=true;const nx=h('button','gnext',i<Q.length-1?'Tình huống tiếp theo →':'Xem kết quả →');nx.hidden=true;nx.type='button';
    d.o.forEach((t,k)=>{const b=h('button');b.type='button';b.appendChild(h('i',null,L[k]));b.appendChild(h('span',null,t));
      b.addEventListener('click',()=>{
        if(box.classList.contains('lock'))return;box.classList.add('lock');
        const good=k===d.a;if(good)score++;
        [...box.children].forEach((x,j)=>{if(j===d.a){x.classList.add('ok');x.firstChild.textContent='✓'}else if(j===k){x.classList.add('no');x.firstChild.textContent='✗'}else x.classList.add('dim')});
        fb.className='gfb '+(good?'good':'bad');fb.innerHTML='';fb.appendChild(h('b',null,good?'Chính xác!':'Chưa đúng rồi!'));fb.appendChild(h('span',null,' '+d.e));fb.hidden=false;nx.hidden=false;
      });box.appendChild(b)});
    card.append(box,fb,nx);
    nx.addEventListener('click',()=>{i++;i<Q.length?show():result()});
  }
  function result(){
    card.innerHTML='';const lv=score===3?['Xuất sắc','Bạn là một công dân số văn minh. Hãy tiếp tục lan tỏa sự tử tế trên mạng nhé!']:score===2?['Khá tốt','Bạn đã có nền tảng ứng xử văn minh, chỉ cần “chậm lại 5 giây” ở những lần còn lại.']:['Cần cố gắng thêm','Đừng lo, mỗi lựa chọn tử tế đều có thể học được. Hãy đọc lại bộ quy tắc “3 KHÔNG – 3 NÊN” và thử lại nhé!'];
    card.appendChild(h('p','gk','Chỉ số Văn minh số của bạn'));
    const s=h('p','gscore');s.appendChild(h('b',null,String(score)));s.appendChild(h('span',null,' / '+Q.length));card.appendChild(s);
    card.appendChild(h('p','glv',lv[0]));card.appendChild(h('p','gq',lv[1]));
    const r=h('button','gnext','Chơi lại ↻');r.type='button';r.addEventListener('click',()=>{i=0;score=0;show()});card.appendChild(r);
  }
  show();
})();
