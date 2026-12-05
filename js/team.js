(function(){
  const P=[{"n": "ĐINH HÀ VY", "s": "images/embedded/asset-10.jpg"}, {"n": "PHẠM THỊ MAI ANH", "s": "images/embedded/asset-11.jpg"}, {"n": "PHẠM KHÁNH LY", "s": "images/embedded/asset-12.jpg"}, {"n": "PHAN THANH THẢO", "s": "images/embedded/asset-13.jpg"}, {"n": "ĐINH NGỌC PHƯƠNG ANH", "s": "images/embedded/asset-14.jpg"}, {"n": "VŨ LÊ NGỌC TRÚC", "s": "images/embedded/asset-15.jpg"}, {"n": "NGUYỄN HÀ LINH", "s": "images/embedded/asset-16.jpg"}],box=document.querySelector('#sub-1 .pt');
  const arrow='<svg width="46" height="50" viewBox="0 0 46 50" aria-hidden="true"><path d="M8 4C26 2 36 14 30 34" fill="none" stroke="#1b2440" stroke-width="3.4" stroke-linecap="round"/><path d="M19 28L30 40L38 26" fill="none" stroke="#1b2440" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  for(let k=0;k<2;k++)P.forEach(p=>{
    const f=document.createElement('figure');f.className='pc';f.setAttribute('aria-label',p.n);
    const im=document.createElement('img');im.src=p.s;im.alt=p.n;im.loading='lazy';
    const t=document.createElement('div');t.className='tg';const sp=document.createElement('span');sp.textContent=p.n;t.appendChild(sp);t.insertAdjacentHTML('beforeend',arrow);
    f.append(im,t);f.addEventListener('click',()=>{const on=f.classList.contains('act');box.querySelectorAll('.pc.act').forEach(x=>x.classList.remove('act'));if(!on)f.classList.add('act')});box.appendChild(f);
  });
})();
