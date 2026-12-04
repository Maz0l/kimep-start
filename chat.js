(()=>{
const a=(t,u)=>`<a href="${u}">${t}</a>`;
const kb=[
[/advis|support|адвайз|эдвайз|помощ/i,'Ask your team leader, the advising center or the '+a('Learning Support Center','https://www.kimep.kz/current/en/learning-support-center/')+'.'],
[/moodle|e-?learn|мудл/i,'Open '+a('E-Learning KIMEP','https://el2019.kimep.kz/login/index.php')+' and sign in.'],
[/mail|почт/i,'Check your KIMEP email every day. You can also look at the '+a('student portal','https://my.kimep.kz/')+'.'],
[/map|librar|where|карт|библиот|где/i,'See the '+a('campus map','campus.html')+'. The library is building No. 11.'],
[/deadline|study|дедлайн|уч[её]б/i,'Plan your week on the '+a('Study & Deadlines','study.html')+' page.'],
[/leader|whatsapp|group|лидер|ватсап|групп/i,'Ask your team leader to add you to the WhatsApp group.'],
[/schedule|week|расписан|недел/i,'Follow the steps on the '+a('First Week','first-week.html')+' page.'],
[/hello|hi\b|привет|салем/i,'Hi! Ask me about Moodle, email, the map or deadlines.']];
const box=document.createElement('div');box.id='chat';
box.innerHTML=`<div class="win" hidden><header>Freshman helper</header><div class="log" aria-live="polite"><p>Hi! I answer simple questions about this guide.</p></div><div class="chips"><button type="button">Moodle</button><button type="button">Library</button><button type="button">Deadlines</button><button type="button">WhatsApp</button></div><form><input placeholder="Type a question..." aria-label="Question"><button>→</button></form></div><button type="button" class="open">Ask me</button>`;
document.body.appendChild(box);
const win=box.querySelector('.win'),log=box.querySelector('.log'),inp=box.querySelector('input');
function say(h,c){const p=document.createElement('p');if(c){p.className=c;p.textContent=h}else p.innerHTML=h;log.appendChild(p);log.scrollTop=log.scrollHeight}
function ask(q){if(!q.trim())return;say(q,'me');const r=kb.find(k=>k[0].test(q));say(r?r[1]:'I do not know that yet. Write to '+a('arsen.altay@kimep.kz','mailto:arsen.altay@kimep.kz')+'.')}
box.querySelector('.open').onclick=()=>win.hidden=!win.hidden;
box.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>ask(b.textContent));
box.querySelector('form').onsubmit=e=>{e.preventDefault();ask(inp.value);inp.value=''};
})();
