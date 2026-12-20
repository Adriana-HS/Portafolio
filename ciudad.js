'use strict';
const projects=[...document.querySelectorAll('.selector button')];
projects.forEach(b=>b.addEventListener('click',()=>{
 projects.forEach(other=>{other.setAttribute('aria-pressed',String(b===other));document.getElementById(other.getAttribute('aria-controls')).hidden=b!==other});
}));
for(let i=0;i<14;i++){let star=document.createElement('span');star.textContent=i%3?'·':'✦';star.style.cssText='left:'+(i*19%62+2)+'%;top:'+(i*37%46+5)+'%;animation-delay:-'+(i%6)*.45+'s;font-size:'+(12+i%4*2)+'px';document.querySelector('.sparkles').append(star)}

const light=document.querySelector('#lighting'),clock=document.querySelector('#local-time');
const zone=new Intl.DateTimeFormat('es-BO',{timeZone:'America/La_Paz',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function sceneFor(minutes){
 if(minutes<330||minutes>=1140)return 'noche';
 if(minutes<420)return 'amanecer';
 if(minutes<1050)return 'dia';
 return 'atardecer';
}
const visitor=document.querySelector('.visitor');
const guest=visitor.querySelector('canvas');
const residents={
 amanecer:['parakeet','Lorita','¿Ya compila? ¿Ya compila?'],
 dia:['macaw','Guacamayo','¡Yo hago la revisión de vuelo!'],
 atardecer:['parakeet','Lorita','¡Guarda los cambios, pues!'],
 noche:['bat','Eco','¿Me ayudas a cazar bugs?']
};
function refreshScene(){
 const parts=Object.fromEntries(zone.formatToParts(new Date()).map(p=>[p.type,p.value]));
 const time=parts.hour+':'+parts.minute;
 clock.textContent=time;clock.dateTime=time;clock.setAttribute('aria-label','Hora de Santa Cruz, '+time);
 const now=sceneFor(+parts.hour*60+Number(parts.minute));
 const label=light.querySelector('[value="'+now+'"]').textContent;
 light.options[0].textContent='Auto · '+label;
 const scene=light.value==='auto'?now:light.value;
 if(scene===document.documentElement.dataset.luz)return;
 document.documentElement.dataset.luz=scene;
 const [sprite,name,message]=residents[scene];
 guest.dataset.art=sprite;
 visitor.querySelector('.talk').textContent=message;
 visitor.setAttribute('aria-label',name+' · Jugar Turno nocturno con Eco');
 icon(guest,still.matches?0:flap);
}
light.addEventListener('change',refreshScene);
document.addEventListener('visibilitychange',refreshScene);
refreshScene();clock.parentElement.hidden=false;
setInterval(refreshScene,15000);
