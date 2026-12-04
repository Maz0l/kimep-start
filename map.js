(()=>{const tabs=document.querySelectorAll('.step[data-i]'),dots=document.querySelectorAll('.dot'),panels=document.querySelectorAll('.panel'),z=document.querySelector('.zoom'),zb=document.getElementById('zb');
let cur=0,big=false;
function draw(){[tabs,dots].forEach(l=>l.forEach((e,n)=>e.classList.toggle('open',n==cur)));panels.forEach((p,n)=>p.hidden=n!=cur);
z.style.transformOrigin=dots[cur].style.left+' '+dots[cur].style.top;z.style.transform=big?'scale(2.2)':'none';zb.textContent=big?'Zoom out':'Zoom in'}
[tabs,dots].forEach(l=>l.forEach((e,n)=>e.onclick=()=>{cur=n;draw()}));zb.onclick=()=>{big=!big;draw()};draw()})();
