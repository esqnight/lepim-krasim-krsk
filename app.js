'use strict';
const $=q=>document.querySelector(q);
const vk='https://vk.me/lepim_krasim';
const art=[
 ['Кружка для душевного чаепития','Лепка',1500,'cup0','#ffd7c1','kruzhka-dlia-dushevnogo-chaepitiia','Слепите свою кружку вручную. Подберите форму, вытяните стенки, придумайте удобную ручку и нанесите фактурный узор.'],
 ['Любимая тарелка','Лепка',1400,'plate','#ecdff6','liubimaia-tarelka-masterclass','За два с половиной часа вы познакомитесь с ручной лепкой и создадите тарелку с собственным рисунком. Идею для росписи можно набросать прямо на сайте.'],
 ['Глиняная ваза','Лепка',1500,'vase','#f9dc88','glinianaia-vaza','Узкое горлышко для одной веточки или широкая ваза для букета? Поработайте с силуэтом сосуда и придумайте декор под свой интерьер.'],
 ['Инсайт на холсте','Живопись',1400,'abstract','#d5e0c2','insait-na-kholste','Попробуйте абстрактную живопись акрилом. Соберите композицию из цветовых пятен, тонких линий и крупных мазков.'],
 ['Роспись неваляшки','Роспись',1700,'doll','#fad0d3','rospis-nevalyashki-2026','У гипсовой фигурки уже есть форма. Осталось придумать персонажа, подобрать цвета и расписать каждую деталь наряда.'],
 ['Зимний этюд. Новогодняя миниатюра','Живопись',1200,'winter','#cbdfee','zimnii-etiud-novogodniaia-miniatiura','Напишите небольшой зимний пейзаж акрилом. Поищите оттенки снега и добавьте тёплый свет в холодную зимнюю палитру.'],
 ['Керамика под гитару','Лепка',0,'music','#f7c7a6','keramika-pod-gitaru','Особая встреча с живой музыкой. Во время ручной лепки прислушайтесь к ритму гитары и попробуйте передать его в линиях и фактуре глины. Дату следующей встречи уточняйте в VK.']
];
const shows=[];
function add(id,days,hour,cost=art[id][2]){
 for(const d of days) shows.push({id,date:(d<15?'2027-01-':'2026-12-')+String(d).padStart(2,'0'),hour,cost});
}
for(const i of [0,1]){
 add(i,[18,19,20,23,25],17); add(i,[19,20],13,1500);
}
add(0,[19],15);add(2,[19,26,27,3,4],13);
for(const i of [3,5]){add(i,[22,24,29],18);add(i,[5,7],13)}
add(4,[19,26],13);add(4,[22,24,29],18);add(6,[19],17);
const stamp=s=>Date.parse(s.date+'T'+s.hour+':00:00+07:00');
shows.sort((a,b)=>stamp(a)-stamp(b));
const future=()=>shows.filter(s=>stamp(s)>Date.now());
const localDate=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,10);
const dayName=date=>new Date(date+'T12:00Z').toLocaleDateString('ru-RU',{day:'numeric',month:'short',weekday:'short',timeZone:'Asia/Krasnoyarsk'});
const price=n=>n?'от '+n.toLocaleString('ru-RU')+' ₽':'Цена на Афише';
const url=i=>'https://afisha.yandex.ru/krasnoyarsk/masterclass/'+art[i][5];
const link=(href,title)=>'<a class="pill" target="_blank" rel="noopener" href="'+href+'">'+title+' <span>↗</span></a>';
const dialog=$('dialog');
function openBox(html){
 $('#content').innerHTML=html; dialog.showModal();dialog.scrollTop=0;
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
}};
function details(i,slot){
 const [title,,cost,,,,desc]=art[i],s=slot||future().find(o=>o.id===i);
 openBox(stage(i)+'<h2 id="modalTitle">'+title+'</h2><div class="price">12+ · '+price(s?s.cost:cost)+'</div><p>'+desc+'</p><p><strong>'+(s?dayName(s.date)+' в '+s.hour+':00':'Даты уточняйте у мастера')+'</strong><br>Художественные мастерские, Высотная, 2В/1</p>'+(i===6&&!s?link(vk,'Спросить о встрече'):link(url(i),'Билеты на Яндекс Афише'))+'<p class="note">Проверьте адрес и время сеанса перед покупкой.</p>'+(i===1?'<a class="under" href="#sketch" id="try">Нарисовать эскиз ↓</a>':''));
 if($('#try')) $('#try').onclick=()=>dialog.close();
}
function stage(i){
 const [,,,key,bg]=art[i];
 return '<span class="stage" style="--bg:'+bg+'"><img loading="lazy" alt="" src="art/'+key+(i<3?'.webp':'.svg')+'"></span>';
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function tabs(el,options,action,index=0){
 el.replaceChildren();
 options.forEach((value,i)=>{
 const b=document.createElement('button');b.textContent=value;
 b.onclick=()=>{for(const t of el.children)t.setAttribute('aria-pressed',String(t===b));action(i)};
 el.append(b);
 });
 if(el.children[index])el.children[index].click();
}
const categories=['Все','Лепка','Живопись','Роспись'];
tabs($('#filters'),categories,idx=>{
 const grid=$('#grid');grid.replaceChildren();
 art.forEach(([title,type,cost],i)=>{
 if(idx&&type!==categories[idx])return;
 const b=document.createElement('button'); b.className='card';
 b.innerHTML=stage(i)+'<strong>'+title+'</strong><span class="price">'+price(cost)+' · 12+</span>';
 b.firstChild.insertAdjacentHTML('beforeend','<span class="go">↗</span>');
 b.onclick=()=>details(i);
 if(!reduced){
 b.onpointermove=e=>{if(e.pointerType!=='mouse')return; const box=b.getBoundingClientRect();
 b.style.setProperty('--rx',(0.5-(e.clientY-box.top)/box.height)*8+'deg');
 b.style.setProperty('--ry',((e.clientX-box.left)/box.width-.5)*8+'deg')};
 b.onpointerleave=()=>b.removeAttribute('style');
 }
 grid.append(b);
 });
});
let selected;
function schedule(){
 const days=[...new Set(future().map(s=>s.date))],slots=$('#slots');
 $('#date').min=localDate();
 if(!days.length){
 $('#days').replaceChildren();slots.innerHTML=link(vk,'Запросить новое расписание');return;
 }
 tabs($('#days'),days.map(dayName),idx=>{
 selected=days[idx];slots.replaceChildren();
 for(const s of future().filter(s=>s.date===selected)){
 const b=document.createElement('button');b.className='slot';
 b.innerHTML='<time>'+s.hour+':00</time><strong>'+art[s.id][0]+'</strong><span class="price">'+price(s.cost)+'</span><span>↗</span>';
 b.onclick=()=>details(s.id,s);slots.append(b);
 }
 },Math.max(0,days.indexOf(selected)));
}
schedule();
let count=future().length;
setInterval(()=>{if(count!==future().length){schedule();count=future().length}$('#date').min=localDate()},30000);
$('#burger').onclick=()=>{
 const on=$('#menu').classList.toggle('open');$('#burger').setAttribute('aria-expanded',on);$('#burger').textContent=on?'×':'☰';
};
$('#menu').onclick=()=>{if($('#menu').classList.contains('open'))$('#burger').click()};
$('#request').onsubmit=e=>{
 e.preventDefault();
 const date=$('#date').value;
 const value='Здравствуйте! Хотим провести праздник в мастерской. Повод — '+$('#occasion').value.toLowerCase()+'. Гостей — '+$('#people').value+'. '+(date?'Желаемая дата — '+date.split('-').reverse().join('.')+'. ':'Дату подберём вместе. ')+'Программа — '+$('#choice').value.toLowerCase()+'. Подскажите, пожалуйста, свободное время и стоимость для нашей группы.';
 openBox('<h2 id="modalTitle">Запрос мастеру</h2><p>Скопируйте текст и вставьте его в диалог с мастерской.</p><textarea aria-label="Ваше сообщение"></textarea><div class="actions"><button id="copy" class="under">Скопировать</button>'+link(vk,'Открыть VK')+'</div><p role="status"></p>');
 $('textarea').value=value;$('#copy').onclick=async()=>{
 const area=$('textarea'),status=$('[role=status]');area.select();
 try{await navigator.clipboard.writeText(area.value);status.textContent='Текст скопирован.'}
 catch{status.textContent='Выделенный текст можно скопировать вручную.'}
 };
};

const paints=['#244dc5','#14764d','#bf2058','#ed502b','#ffb718','#26201e'];
const names=['Кобальт','Зелёный','Малиновый','Киноварь','Охра','Уголь'];
function swatches(el,n,change){
 tabs(el,names.slice(0,n),change);
 Array.from(el.children).forEach((b,i)=>{b.setAttribute('aria-label',names[i]);b.title=names[i];b.textContent='';b.style.setProperty('--color',paints[i])});
}
swatches($('#colors'),3,i=>{
 $('#pot').src='art/hero'+i+'.webp';$('#pot').alt='Ваза и кружка. Цвет росписи вазы — '+names[i];
});
const mesh=$('#paint').getContext('2d');
const gradient=mesh.createLinearGradient(170,170,720,880);gradient.addColorStop(0,'#ffe899');gradient.addColorStop(1,'#ffcb74');
mesh.fillStyle=gradient;
mesh.fill(new Path2D('M75 542 C34 365 120 152 348 137 S725 12 880 262 C1045 529 945 675 806 755 S433 918 221 775 Q106 702 75 542'));
for(let i=0;i<6500;i++){
 mesh.fillStyle=i%3?'#a4470012':'#fff9e833';mesh.beginPath();mesh.arc(Math.random()*1000,Math.random()*920,Math.random()*1.75,0,Math.PI*2);mesh.fill();
}
if(!reduced){
 const hero=$('.hero'),pair=$('.pair');let x=0,y=0,tx=0,ty=0,frame;
 function drift(){
 x+=(tx-x)*.095;y+=(ty-y)*.095;
 pair.style.setProperty('--x',x+'px');pair.style.setProperty('--y',y+'px');
 $('#paint').style.transform='translate('+(-x*.45)+'px,'+(-y*.45)+'px)';
 frame=Math.abs(tx-x)+Math.abs(ty-y)>.03?requestAnimationFrame(drift):0;
 }
 function target(a,b){tx=a;ty=b;if(!frame)drift()}
 hero.onpointermove=e=>{if(e.pointerType==='mouse'){const r=hero.getBoundingClientRect();target(((e.clientX-r.left)/r.width-.5)*23,((e.clientY-r.top)/r.height-.5)*16)}};
 hero.onpointerleave=()=>target(0,0);
}
const canvas=$('#drawing'),ctx=canvas.getContext('2d');
let ink=paints[0],lines=[],active=null;
swatches($('#inks'),paints.length,i=>ink=paints[i]);
function circle(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function segment(a,b,color){
 ctx.strokeStyle=color;ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
}
function repaint(){
 const g=ctx.createRadialGradient(450,450,0,450,450,450);
 ['#fffdf2','#f8f0db','#d6c9b0','#fffbed','#fff9ed','#c1ab91'].forEach((c,i)=>g.addColorStop([0,.66,.76,.87,.98,1][i],c));
 circle(450,450,450,g);
 for(let i=0;i<72;i++){const a=i*Math.PI/36;circle(450+408*Math.cos(a),450+408*Math.sin(a),8,paints[0])}
 for(const {points,color} of lines){
 circle(...points[0],11,color);points.slice(1).forEach((p,i)=>segment(points[i],p,color));
 }
 $('#undo').disabled=!lines.length;$('#clear').disabled=!lines.length;
}
for(let i=0;i<8;i++){
 const a=i*Math.PI/4;
 lines.push({color:ink,points:Array.from({length:61},(_,j)=>{
 const t=j*Math.PI/30,r=139+90*Math.cos(t),v=42*Math.sin(t);
 return [450+r*Math.cos(a)-v*Math.sin(a),450+r*Math.sin(a)+v*Math.cos(a)];
 })});
}
lines.push({color:paints[3],points:Array.from({length:90},(_,i)=>[450+i*.45*Math.cos(i*.28),450+i*.45*Math.sin(i*.28)])});
repaint();
function point(e){
 const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*900/r.height];
}
canvas.onpointerdown=e=>{
 if(active!==null||e.button!==0)return;
 active=e.pointerId;canvas.setPointerCapture(active);const p=point(e);lines.push({points:[p],color:ink});circle(...p,11,ink);
 $('#undo').disabled=$('#clear').disabled=false;
};
canvas.onpointermove=e=>{
 if(active!==e.pointerId)return;const p=point(e),line=lines.at(-1);
 if(Math.hypot(p[0]-450,p[1]-450)>430)return;
 segment(line.points.at(-1),p,line.color);line.points.push(p);
};
canvas.onlostpointercapture=()=>active=null;
$('#clear').onclick=()=>{active=null;lines=[];repaint()};
$('#undo').onclick=()=>{active=null;lines.pop();repaint()};
$('#save').onclick=()=>{const a=document.createElement('a');a.href=canvas.toDataURL();a.download='my-plate.png';a.click()};



