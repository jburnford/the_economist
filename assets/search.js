
(async function(){
  const q=document.getElementById('q'), sec=document.getElementById('sec'), y0=document.getElementById('y0'),
        out=document.getElementById('out'), count=document.getElementById('count');
  const res=await fetch('data/articles.json'); const data=await res.json();
  const S=data.sections, A=data.articles;
  const params=new URLSearchParams(location.search); q.value=params.get('q')||''; sec.value=params.get('s')||'';
  y0.value=params.get('y')||'';
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  function run(){
    const terms=norm(q.value).split(/\s+/).filter(Boolean), s=sec.value, y=y0.value;
    const hits=[];
    for(const a of A){
      if(s && a.s!==s) continue; if(y && !a.d.startsWith(y)) continue;
      const hay=norm(a.t+' '+a.k+' '+a.x);
      if(terms.every(t=>hay.includes(t))) hits.push(a);
      if(hits.length>=500) break;
    }
    count.textContent=(hits.length>=500?'500+':hits.length)+' articles';
    out.innerHTML=hits.map(a=>'<div class="result"><a href="a/'+a.u+'.html">'+a.t+'</a>'+
      '<span class="small">'+a.dn+' · '+S[a.s]+(a.p?' · p. '+a.p:'')+(a.k?' · '+a.k:'')+'</span></div>').join('');
    history.replaceState(null,'','?'+new URLSearchParams({q:q.value,s:s,y:y}).toString());
  }
  [q,sec,y0].forEach(e=>e.addEventListener('input',run)); run();
})();
