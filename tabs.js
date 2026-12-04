(()=>{const s=document.querySelectorAll('.step[data-i]'),p=document.querySelectorAll('.panel');
function show(i){s.forEach((e,n)=>e.classList.toggle('open',n==i));p.forEach((e,n)=>e.hidden=n!=i)}
s.forEach((e,i)=>e.onclick=()=>show(i));show(0)})();
