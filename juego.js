'use strict';
(()=>{
const $=s=>document.getElementById(s),dialog=$('game'),c=$('stage'),g=c.getContext('2d');
const lane=i=>Math.round(c.height*(.245+i*.253)),px=()=>Math.round(c.width*.16);
let row=1,player=0,t=0,spawn=0,frame=0,timer=0,points=0,count=0,combo=0,hp=3,escaped=0,best=0,last=0,status='intro',prev,muted=true,audio=null,step=false,round=0,sequence=0,targets=[],particles=[],stars=[],nextRow=1,flying=false;
try{best=+localStorage.getItem('ahs-eco-1')||0}catch{}
function sound(f,d=.08,end=f){
 if(muted)return;
 try{
   audio??=new AudioContext();if(audio.state==='suspended')audio.resume();
   const osc=audio.createOscillator(),v=audio.createGain();osc.type='triangle';osc.frequency.setValueAtTime(f,audio.currentTime);osc.frequency.linearRampToValueAtTime(end,audio.currentTime+d);v.gain.setValueAtTime(.11,audio.currentTime);v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);osc.connect(v).connect(audio.destination);osc.start();osc.stop(audio.currentTime+d)
 }catch{}
}
function size(){
 const r=c.getBoundingClientRect(),old=c.width;
 c.width=Math.max(270,Math.round(r.width));c.height=Math.max(190,Math.round(r.height));player=lane(row);
 for(let target of targets)target.x=target.x/old*c.width;
 stars=Array.from({length:50},()=>[Math.random()*c.width,Math.random()*c.height,Math.random()*3]);
 draw()
}
function info(){
 $('timer').textContent=step?'Ronda '+Math.min(10,round+1)+'/10':Math.ceil(Math.max(0,30-t))+' s';
 $('points').textContent=points+' pts';$('life').textContent='♥'.repeat(hp)+'♡'.repeat(3-hp);$('life').setAttribute('aria-label',hp+(hp===1?' vida':' vidas'));
}
function mode(which){
 status=which;
 $('curtain').hidden=which==='playing';
 $('pause').disabled=!['playing','paused'].includes(which);
 $('pause').textContent=which==='paused'?'Seguir':'Pausa';
 $('start').textContent=which==='paused'?'Seguir':which==='intro'?'Jugar 30 s':'Otra partida';
 $('training').hidden=which==='paused';$('how').hidden=which!=='intro';
 $('intro-title').textContent=which==='intro'?'Turno nocturno':which==='paused'?'Turno en pausa':count>=(step?7:10)&&hp?'¡Ciudad protegida!':'Fin del turno';
 $('rules').textContent=which==='intro'?'Guía a Eco por los tejados. Atrapa 10 bichos rojos y deja pasar las luciérnagas. Cada luciérnaga que toques cuesta una vida.':which==='paused'?'La ciudad puede esperar.':count+(count===1?' bicho atrapado · ':' bichos atrapados · ')+points+' puntos. '+(step?'Meta de práctica · 7 de 10.':'Tu récord local es de '+best+' puntos.');
 $('wrapup').hidden=which!=='end';$('practice-tip').hidden=which!=='playing'||!step;
 $('lanes').hidden=which!=='playing';c.style.pointerEvents=which==='playing'?'auto':'none';
 if(which!=='playing')$('start').focus({preventScroll:true});
}
function open(){
 if(dialog.open)return;
 prev=document.activeElement;dialog.showModal();document.documentElement.classList.add('playing');
 t=points=count=0;hp=3;step=false;targets=[];row=1;
 size();info();mode('intro')
}
function close(){
 cancelAnimationFrame(frame);dialog.close();status='intro';document.documentElement.classList.remove('playing');
 if(location.hash==='#jugar')history.replaceState(null,'',location.href.split('#')[0]);
 if(prev&&prev.focus)prev.focus({preventScroll:true})
}
function start(slow=false){
 cancelAnimationFrame(frame);step=slow;
 t=timer=spawn=points=count=combo=escaped=round=sequence=0;hp=3;row=1;player=lane(row);targets=[];particles=[];flying=false;
 mode('playing');size();info();sound(300,.17,780);last=performance.now();
 if(step)wave();
 frame=requestAnimationFrame(tick)
}
function wave(){
 nextRow=sequence===0?1:(nextRow+1+Math.floor(Math.random()*2))%3;
 let safe=(nextRow+1+Math.floor(Math.random()*2))%3;
 const travel=step?.64:Math.max(1.48,2.46-t*.031),x=step?c.width*.76:c.width+22;
 const speed=(x-px())/travel;
 targets.push({x,row:nextRow,key:'bug',speed});
 if(step||sequence>0)targets.push({x,row:safe,key:'light',speed});
 if(step)$('practice-tip').textContent='Bicho en la vía '+(nextRow+1)+'. Elige una vía con 1, 2 o 3.';
 sequence++
}
function choose(i){
 if(status!=='playing'||step&&flying)return;
 row=Math.min(2,Math.max(0,i));if(step)flying=true;
 sound(360+90*(2-row),.04);
}
function burst(x,y,color,label){
 particles.push({x,y,vx:0,vy:-38,ttl:.62,color,label});
 if(still.matches)return;
 for(let n=0;n<14;n++)particles.push({x,y,vx:Math.cos(n*1.7)*(.3+Math.random())*100,vy:Math.sin(n*1.7)*100,ttl:.39,color})
}
function check(v){
 if(v.row!==row){if(v.key==='bug'){combo=0;escaped++}return}
 if(v.key==='bug'){
   count++;combo++;let gain=combo>=4?20:10;points+=gain;sound(530,.12,1000);burst(px()+22,lane(v.row),'#ffe98b','+'+gain)
 }else{hp--;combo=0;sound(206,.19,78);burst(px()+22,lane(v.row),'#ff8093','−1 ♥')}
 info()
}
function end(){
 if(!step&&points>best){best=points;try{localStorage.setItem('ahs-eco-1',String(best))}catch{}}
 sound(hp?480:210,.32,hp?920:62);mode('end')
}
function update(dt){
 timer+=dt;player+=(lane(row)-player)*(1-Math.exp(-23*dt));
 if(!step){t+=dt;spawn-=dt;if(spawn<=0&&t<=28){wave();spawn=1.64-.019*t}info()}
 if(!step||flying){
  for(const v of targets){v.x-=v.speed*dt;
   if(!v.seen&&v.x<=px()+7){check(v);v.seen=true}}
  targets=targets.filter(v=>!v.seen);
  if(step&&flying&&!targets.length){round++;flying=false;if(round<10&&hp>0)wave();info()}
 }
 particles=particles.filter(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.ttl-=dt;return q.ttl>0});
 if(!hp||(!step&&t>=30)||(step&&round===10))end()
}
function draw(){
 const w=c.width,h=c.height,factor=Math.max(1.18,Math.min(2.38,w/372,h/184));
 g.clearRect(0,0,w,h);
 for(const [x,y,z] of stars){g.fillStyle='#ffe8b485';g.fillRect((x-(still.matches?0:timer*12*z)%w+w)%w,y,2,2)}
 for(let i=0;i<3;i++){
 const y=lane(i),r=h*.105;
 g.fillStyle=i===row?'#ffd68721':'#1b092e6e';g.fillRect(0,y-r,w,r*2);
 g.fillStyle=i===row?'#ffdd95':'#e1bdd9';g.font='600 15px monospace';g.fillText(i+1,8,y+5)
 }
 for(let v of targets){
   const y=lane(v.row)+(still.matches?0:3*Math.sin(timer*5+v.row));g.shadowBlur=12;g.shadowColor=v.key==='bug'?ink.f:ink.g;
   g.fillStyle=g.shadowColor;g.fillRect(v.x-4,y-3,9,9);g.shadowBlur=0;
   paintSprite(g,v.key,v.x,y,factor*1.44)
 }
 paintSprite(g,'bat',px(),player+(still.matches?0:Math.cos(timer*5)*3),factor,still.matches?0:Math.floor(timer*7));
 for(const q of particles){g.globalAlpha=Math.min(q.ttl*5,1);g.fillStyle=q.color;if(q.label){g.font='bold 22px monospace';g.fillText(q.label,q.x,q.y)}else g.fillRect(q.x,q.y,4,4)}g.globalAlpha=1;
}
function tick(now){
 if(status!=='playing')return;
 const dt=Math.max(0,Math.min((now-last)/1000,.075));last=now;update(dt);draw();
 if(status==='playing')frame=requestAnimationFrame(tick)
}
function pause(){
 if(status==='playing'){cancelAnimationFrame(frame);mode('paused')}
 else if(status==='paused'){mode('playing');last=performance.now();frame=requestAnimationFrame(tick)}
}
function pick(ev){let r=c.getBoundingClientRect();choose(Math.round(((ev.clientY-r.top)/r.height-.245)/.253))}
c.addEventListener('pointerdown',e=>{pick(e);c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',e=>{if(!step&&e.buttons===1)pick(e)});
document.querySelectorAll('[data-play]').forEach(el=>el.onclick=open);
$('start').onclick=()=>status==='paused'?pause():start(false);
$('training').onclick=()=>start(true);
$('pause').onclick=pause;
$('exit').onclick=close;
$('wrapup').onclick=()=>{close();location.hash='proyectos';document.getElementById('proyectos').scrollIntoView()};
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'Sonido apagado':'Sonido activo';$('mute').setAttribute('aria-pressed',String(!muted));sound(550)};
document.querySelectorAll('[data-lane]').forEach(el=>el.onclick=()=>choose(+el.dataset.lane));
dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
window.addEventListener('keydown',e=>{
 if(!dialog.open||e.ctrlKey||e.altKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==='p'){pause();return}
 if(status!=='playing'||!['arrowup','arrowdown','w','s','1','2','3'].includes(k))return;
 e.preventDefault();if(!e.repeat)choose('123'.includes(k)?+k-1:row+(['arrowup','w'].includes(k)?-1:1))
});
window.addEventListener('resize',()=>{if(dialog.open)size()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&status==='playing')pause()});
function launch(){if(location.hash==='#jugar')open()}
window.addEventListener('hashchange',launch);launch();
})();
