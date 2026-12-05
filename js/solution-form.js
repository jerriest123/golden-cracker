(function(){
  const S={
   a:{t:'Tôi đang bị công kích, bôi nhọ trên mạng',s:[['Ngắt kết nối tạm thời:','Tạm khóa bình luận, chuyển trang cá nhân về chế độ riêng tư trong 48 giờ để tránh tiếp nhận thêm năng lượng tiêu cực.'],['Thu thập bằng chứng:','Chụp màn hình toàn bộ tin nhắn, bình luận xúc phạm, đường link bài viết (có hiển thị rõ ngày giờ và tên tài khoản).'],['Tìm sự hỗ trợ:','Chia sẻ ngay với gia đình, thầy cô hoặc liên hệ Đường dây nóng Quốc gia Bảo vệ Trẻ em (111) / cơ quan công an địa phương nếu bị đe dọa đến danh dự và an toàn.']]},
   b:{t:'Tôi vô tình thấy người khác bị bắt nạt mạng',s:[['Không tiếp tay:','Tuyệt đối không tương tác (Like/Share/Comment) vào bài viết tiêu cực để tránh thuật toán đẩy bài viết đi xa hơn.'],['Hành động văn minh:','Nhấn nút Báo cáo (Report) nội dung quấy rối trên nền tảng.'],['Lan tỏa sự ấm áp:','Gửi một tin nhắn riêng tích cực cho người đang bị tấn công để họ biết rằng họ không đơn độc.']]},
   c:{t:'Tôi muốn rèn luyện thói quen dùng mạng tích cực',s:[['Thanh lọc bảng tin (Unfollow/Mute):','Hủy theo dõi các trang chuyên đăng tin giật gân, drama tiêu cực.'],['Thử thách “1 lời khen mỗi ngày”:','Dành ít nhất 1 bình luận tử tế, ghi nhận nỗ lực của người khác mỗi khi lướt mạng.'],['Quản lý thời gian:','Giới hạn thời gian dùng mạng xã hội dưới 2 tiếng/ngày để dành thời gian kết nối với gia đình và cuộc sống thực.']]}
  };
  const f=document.getElementById('gform'),sel=document.getElementById('gsel'),out=document.getElementById('gout');
  const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  let tm=0;
  f.addEventListener('submit',e=>{
    e.preventDefault();clearTimeout(tm);
    const d=S[sel.value];
    if(!d){f.classList.remove('err');void f.offsetWidth;f.classList.add('err');out.className='gout empty';out.innerHTML='';out.appendChild(h('p',null,'Hãy chọn tình huống của bạn trước nhé!'));return}
    f.classList.remove('err');out.className='gout load';out.innerHTML='<span class="dots"><i></i><i></i><i></i></span><p>Đang tìm giải pháp phù hợp…</p>';
    tm=setTimeout(()=>{
      out.className='gout done';out.innerHTML='';
      out.appendChild(h('small',null,'Giải pháp dành cho bạn'));out.appendChild(h('h3',null,d.t));
      const ol=h('ol','steps');
      d.s.forEach((s,i)=>{const li=h('li');li.style.setProperty('--k',i);li.appendChild(h('i',null,String(i+1)));const w=h('div');w.appendChild(h('b',null,s[0]));w.appendChild(h('span',null,' '+s[1]));li.appendChild(w);ol.appendChild(li)});
      out.appendChild(ol);
    },750);
  });
  sel.addEventListener('change',()=>f.classList.remove('err'));
})();
