
(function(){
  const scan=document.querySelector('.scan'); if(!scan) return;
  const img=scan.querySelector('img'), label=scan.querySelector('.label'), ext=scan.querySelector('a.ia');
  const ia=scan.dataset.ia, first=+scan.dataset.first, last=+scan.dataset.last, max=+scan.dataset.max;
  const printed=JSON.parse(scan.dataset.printed||'{}');
  let cur=first;
  function show(n){ if(n<0||n>max) return; cur=n;
    img.src='https://archive.org/download/'+ia+'/page/n'+n+'_w1200.jpg';
    img.alt='Scan page '+(n+1)+' of the issue';
    label.textContent='Scan '+(n+1)+(printed[n]?' · printed p. '+printed[n]:'')+(n<first||n>last?' (outside this article)':'');
    ext.href='https://archive.org/details/'+ia+'/page/n'+n+'/mode/1up';
    document.querySelectorAll('.pgmark').forEach(m=>m.classList.toggle('on',+m.dataset.page===n));
  }
  scan.querySelector('.prev').onclick=()=>show(cur-1);
  scan.querySelector('.next').onclick=()=>show(cur+1);
  scan.querySelector('.zoom').onclick=()=>scan.classList.toggle('zoom');
  document.querySelectorAll('[data-page]').forEach(m=>{ if(m.closest('.scan')) return;
    m.addEventListener('click',()=>show(+m.dataset.page)); });
  // the scan follows the text: when a page marker passes the top third of the screen, turn the page
  const marks=[...document.querySelectorAll('.pgmark')];
  if(marks.length && 'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>{ es.forEach(e=>{
      if(e.boundingClientRect.top<window.innerHeight*0.35){
        const n=+e.target.dataset.page; show(e.isIntersecting||e.boundingClientRect.top<0?n:Math.max(first,n-1)); }
    }); },{rootMargin:'0px 0px -65% 0px'});
    marks.forEach(m=>io.observe(m));
  }
  show(first);
})();
