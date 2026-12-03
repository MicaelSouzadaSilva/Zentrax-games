(()=>{
const E=Engine,c=E.canvas(480,640),x=c.getContext('2d');c.style.background='#000020';
let px=240,rocks=[],stars=Array.from({length:80},()=>({x:Math.random()*480,y:Math.random()*640,s:1+Math.random()*2})),frame=0,dead=false;
function move(v){px=Math.max(20,Math.min(460,v));}
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();move((e.clientX-r.left)/r.width*480);});
window.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')px-=24;if(e.key==='ArrowRight')px+=24;move(px);});
function end(){if(dead)return;dead=true;let pts=Math.floor(frame/10);E.saveBest('foguete',pts);const d=E.overlay('Missão encerrada 🚀');const p=document.createElement('p');p.textContent=`Pontos: ${pts} · Recorde: ${E.best('foguete')}`;d.appendChild(p);E.restartButton(d);}
E.loop(()=>{if(!dead){frame++;if(frame%40===0)rocks.push({x:20+Math.random()*440,y:-20,r:10+Math.random()*18,v:3+Math.random()*3});rocks.forEach(a=>{a.y+=a.v;if(Math.hypot(a.x-px,a.y-580)<a.r+15)end();});rocks=rocks.filter(a=>a.y<670);}
x.fillStyle='#000020';x.fillRect(0,0,480,640);x.fillStyle='#fff';stars.forEach(s=>{s.y+=s.s;if(s.y>640)s.y=0;x.fillRect(s.x,s.y,2,2);});
x.fillStyle='#aaa';rocks.forEach(a=>{x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill();});
x.fillStyle='#4ade80';x.beginPath();x.moveTo(px,550);x.lineTo(px-18,590);x.lineTo(px+18,590);x.fill();x.fillStyle='#fff';x.font='20px sans-serif';x.fillText('Pontos: '+Math.floor(frame/10),15,30);});
})();