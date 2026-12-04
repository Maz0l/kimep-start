const steps=document.querySelectorAll('.step'),panels=document.querySelectorAll('.panel'),boxes=document.querySelectorAll('.panel input');
let done=[];try{done=JSON.parse(localStorage.getItem('steps'))||[]}catch(e){}
function show(i){steps.forEach((s,n)=>s.classList.toggle('open',n==i));panels.forEach((p,n)=>p.hidden=n!=i)}
function draw(){let c=0;boxes.forEach((b,n)=>{b.checked=!!done[n];steps[n].classList.toggle('ok',b.checked);c+=b.checked});
document.getElementById('fill').style.width=c*25+'%';document.getElementById('count').textContent=c==4?'All done. You are ready!':c+' of 4 done'}
steps.forEach((s,i)=>s.onclick=()=>show(i));
boxes.forEach((b,i)=>b.onchange=()=>{done[i]=b.checked;try{localStorage.setItem('steps',JSON.stringify(done))}catch(e){}draw();if(b.checked&&i<3)setTimeout(()=>show(i+1),400)});
show(0);draw();
