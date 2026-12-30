const sleeve=$('#sleeve'),home=$('#home');
function turn(back){
 const apply=()=>{
 document.body.classList.toggle('reverse',back);sleeve.hidden=!back;
 for(const child of home.children)if(child!==sleeve)child.inert=back;
 $('header').inert=back;
 (back?$('#turn'):$('.sticker')).focus({preventScroll:true});
 };
 if(reduce){apply();return}
 const out=home.animate([{transform:'perspective(1700px) rotateY(0)'},{transform:'perspective(1700px) rotateY(-90deg) scale(.9)'}],{duration:270,easing:'ease-in'});
 out.onfinish=()=>{apply();home.animate([{transform:'perspective(1700px) rotateY(90deg) scale(.9)'},{transform:'perspective(1700px) rotateY(0)'}],{duration:380,easing:'ease-out'})};
}
$('.sticker').onclick=()=>turn(true);$('#turn').onclick=()=>turn(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!sleeve.hidden)turn(false)});
function jump(selector){const target=$(selector);target.closest('main').scrollTo({top:target.offsetTop-(selector==='#charts'?175:59),behavior:reduce?'instant':'smooth'})}
all('[data-jump]').forEach(a=>a.onclick=()=>addEventListener('hashchange',()=>jump(a.dataset.jump),{once:true}));
$('.jump[data-to]').onclick=()=>jump('#archive');
if(!reduce){
 const art=[['p27','p28','p26','p29','p32','p30'],[],['0_0','1_2','6_1','3_2','7_3','5_1']];
 let x=0,y=0,last=0,num=0;
 zones.forEach((zone,i)=>zone.addEventListener('pointermove',e=>{
  if(i===1||e.pointerType!=='mouse'||performance.now()-last<95||Math.hypot(e.clientX-x,e.clientY-y)<72)return;
  const rect=home.getBoundingClientRect(),img=new Image();img.alt='';img.src=art[i][num++%art[i].length]+'.webp';img.className=i?'trail still':'trail';
  const angle=(Math.random()-.5)*28;
  x=e.clientX;y=e.clientY;last=performance.now();
  img.style.left=(x-rect.left)+'px';img.style.top=(y-rect.top)+'px';home.append(img);
  const move=img.animate([{transform:'translate(-50%,-45%) scale(.66) rotate(0deg)',opacity:0},{transform:'translate(-50%,-55%) scale(1) rotate('+angle+'deg)',opacity:1,offset:.24},{opacity:1,offset:.52},{transform:'translate(-50%,-30%) scale(.88) rotate('+angle+'deg)',opacity:0}],{duration:830,easing:'ease-out'});move.onfinish=()=>img.remove()
 }));
}
const none=$('#none');none.onclick=()=>{none.textContent=none.classList.toggle('long')?'literally none.':'None';unfold([none])};
addEventListener('hashchange',()=>{none.classList.remove('long');none.textContent='None'});
tabs('#words',i=>{
 $('#lyrics').classList.toggle('light',i>0);
 all('.verse').forEach((v,n)=>v.hidden=i!==n);
 unfold(all('.verse')[i].querySelectorAll('p'));
 $('#lyrics').classList.toggle('flash',!i&&!reduce&&active.id==='music');
});
records.forEach(([title,artist,plays],i)=>{
 const b=document.createElement('button');b.setAttribute('aria-label','Flip '+title);b.setAttribute('aria-pressed','false');
 b.innerHTML='<img alt="" loading="lazy" src="p'+(i+26)+'.webp"><span><em>#'+pad(i+1)+'</em>'+title+'<em>'+plays+' PLAYS</em></span>';
 const select=()=>{$('#albumInfo').textContent=title+' — '+artist+' · '+plays.toLocaleString('en-US')+' plays'};
 b.onmouseenter=select;b.onfocus=select;
 b.onclick=()=>{const flip=!b.classList.contains('flipped');all('#crates button').forEach(v=>{v.className='';v.setAttribute('aria-pressed','false')});if(flip){b.className='picked flipped';b.setAttribute('aria-pressed','true')}select()};
 $('#crates').append(b)
});
$('#albumInfo').textContent='Select a sleeve to turn it over.';
for(let i=21;i<=25;i++){
 const b=document.createElement('button');b.innerHTML='<img src="p'+i+'.webp" alt="'+films[i-1]+'">';
 b.onclick=()=>{const saved=ids;ids=[21,22,23,24,25];box.addEventListener('close',()=>ids=saved,{once:true});show(i-21)};$('#saga').append(b)
}
$('#letter').onclick=()=>{$('#note').showModal();$('.ritual img').src='1_2.webp'};
$('#note').onclose=()=>$('.ritual img').src='1_1.webp';
const scenes=[['7_3','Twilight','One more dance before the lights go out.'],['3_2','The Shape of Water','Underwater, nobody has to say a word.'],['4_0','Call Me by Your Name','Two bicycles and a summer on borrowed time.'],['5_1','Saltburn','Even the garden looks like it’s keeping a secret.'],['6_1','Wuthering Heights','Three times back to the moors.'],['0_4','Twilight','And somehow I’m back in that meadow.']];
let pos=0;
function frame(i){pos=(i+scenes.length)%scenes.length;let [src,title,caption]=scenes[pos];$('#scene').src=src+'.webp';$('#scene').alt=title;$('#thought').textContent=caption;$('#frame').textContent=title+' · '+pad(pos+1)+' / 06';unfold([$('#scene'),$('#thought')])}
frame(0);$('#earlier').onclick=()=>frame(pos-1);$('#later').onclick=()=>frame(pos+1);
$('#joke').onclick=()=>{let open=$('.break').classList.toggle('open');$('#bananas').hidden=!open;$('#joke').setAttribute('aria-expanded',open);if(open){unfold(all('.trio img'));$('#joke').scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'})}};
if(!reduce){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return;target.classList.add('seen');if(target.id==='lyrics'&&!$('.verse').hidden)target.classList.add('flash');
 if(target.closest('.credits'))unfold([target]);observer.unobserve(target)
 }),{threshold:.25});
 all('.credits>*,#oblivion,#lyrics').forEach(v=>observer.observe(v))
}
all('.sides>div:first-child a').forEach((a,i)=>a.onclick=()=>addEventListener('hashchange',()=>{
 if(i===1){$('#ranks button').click();jump('#charts')}
 else {all('#words button')[i===0?0:i-1].click();jump('#lyrics')}
},{once:true}));
if(!reduce){
 const musicPage=$('#music'),portrait=$('.live img'),title=$('.live h2');
 let pending=false;
 musicPage.addEventListener('scroll',()=>{
 if(pending)return;
 pending=true;requestAnimationFrame(()=>{
 pending=false;
 const r=portrait.parentElement.getBoundingClientRect();
 if(r.bottom<0||r.top>innerHeight)return;
 let y=(r.top+r.height/2-innerHeight/2)/innerHeight;
 portrait.style.transform='translateY('+(-y*5)+'%) scale(1.06)';
 title.style.transform='translateX('+(y*2)+'vw)';
 })
 },{passive:true})
}

const startPage=$('#start'),roll=$('.credits'),rows=all('.credits>div');
const prints=[null,'2_2','p27','p26','0_1','1_1',null,null,'0_4'];
rows.forEach((row,i)=>{
 if(!prints[i])return;
 const frame=document.createElement('span'),image=new Image();
 frame.className='print'+(i%2?'':' right');
 image.src=prints[i]+'.webp';image.alt='';frame.append(image);row.append(frame);
});
const focusRow=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('inFocus',entry.isIntersecting);
},{root:startPage,rootMargin:'-28% 0px -28% 0px'});
rows.forEach(row=>focusRow.observe(row));
function coverScroll(){
 if(startPage.hidden)return;
 const f=Math.min(1,startPage.scrollTop/(startPage.clientHeight||1));
 home.style.setProperty('--cut',reduce?'0px':f*12+'%');
 home.style.setProperty('--drift',reduce?'0px':-f*25+'%');
 home.style.setProperty('--shade',f*.88);
 document.body.style.setProperty('--lift',reduce?'0px':-f*65+'vh');
 document.body.style.setProperty('--ink',Math.max(0,1-f*4));
 $('nav').inert=f>.24;
 home.inert=f>=.96;
}
startPage.addEventListener('scroll',coverScroll);
addEventListener('hashchange',()=>{
 $('nav').inert=false;home.inert=false;coverScroll();
});
addEventListener('resize',coverScroll);
if(!reduce)roll.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 roll.style.setProperty('--dx',(e.clientX/innerWidth-.5)*40+'px');
 roll.style.setProperty('--dy',(e.clientY/innerHeight-.5)*28+'px');
});
function scrollRoll(to){
 startPage.scrollTo({top:to?startPage.clientHeight:0,behavior:reduce?'instant':'smooth'});
}
$('#roll').onclick=()=>scrollRoll(true);
$('#toRoll').onclick=()=>addEventListener('hashchange',()=>scrollRoll(true),{once:true});
$('.credits a').onclick=e=>{e.preventDefault();scrollRoll(false)};
$('#fit').title='Toggle square cover';
coverScroll();
function secret(index,label){
 const row=rows[index],button=document.createElement('button');
 button.className='secret';button.setAttribute('aria-label',label);
 row.childNodes[1].replaceWith(button);return button;
}
const fork=secret(4,'Twilight · Show all five posters'),fan=document.createElement('span');
fork.textContent='Twilight';fan.className='fan';
for(let i=0;i<5;i++){
 const img=new Image();img.alt='';img.src='p'+(21+i)+'.webp';
 img.style.setProperty('--i',i);img.style.setProperty('--y',(i-2)**2);fan.append(img);
}
rows[4].querySelector('.print').append(fan);
let pinned=false;
function spread(show){
 rows[4].classList.toggle('openFan',show);
 fork.setAttribute('aria-expanded',String(show));
}
spread(false);
fork.onpointerenter=e=>{if(e.pointerType==='mouse')spread(true)};
fork.onpointerleave=()=>spread(pinned);
fork.onclick=()=>spread(pinned=!pinned);
const lou=secret(5,'Me Before You · Open the letter');
lou.textContent='Me Before You';lou.onclick=()=>$('#note').showModal();

// Homepage motion trail
if(!reduce){
 const trailSources=['trail01.jpg','trail02.jpg','trail03.jpg','trail04.jpg','trail05.jpg','trail06.jpg','trail07.jpg','trail08.jpg','trail09.jpg','trail10.jpg','trail11.jpg','trail12.jpg'];
 let trailIndex=0,lastTrail=0,lastTrailX=-999,lastTrailY=-999;
 home.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||document.body.dataset.page!=='home'||document.body.classList.contains('reverse'))return;
  const now=performance.now(),distance=Math.hypot(event.clientX-lastTrailX,event.clientY-lastTrailY);
  if(now-lastTrail<80||distance<48)return;
  lastTrail=now;lastTrailX=event.clientX;lastTrailY=event.clientY;
  const rect=home.getBoundingClientRect(),image=new Image();
  image.className='trail still';image.alt='';image.src=trailSources[trailIndex++%trailSources.length];
  image.style.left=(event.clientX-rect.left)+'px';image.style.top=(event.clientY-rect.top)+'px';home.append(image);
  const rotation=(Math.random()-.5)*22;
  const animation=image.animate([
   {transform:'translate(-50%,-50%) scale(.65) rotate(0deg)',opacity:0},
   {transform:'translate(-50%,-50%) scale(1) rotate('+rotation+'deg)',opacity:.95,offset:.22},
   {transform:'translate(-50%,-50%) scale(.9) rotate('+rotation+'deg)',opacity:0}
  ],{duration:900,easing:'cubic-bezier(.2,.8,.2,1)'});
  animation.onfinish=()=>image.remove();
 });
}
