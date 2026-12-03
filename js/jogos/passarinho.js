(()=>{
const E=Engine,c=E.canvas(480,640),x=c.getContext('2d');c.style.background='#70c5ce';
let bird={y:300,vy:0},pipes=[],score=0,frame=0,dead=false;
const W=c.width,H=c.height,gap=180;
function jump(){if(!dead)bird.vy=-8;else location.reload();}
c.addEventListener('pointerdown',jump);window.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();jump();}});
function end(){if(dead)return;dead=true;E.saveBest('passarinho',score);const d=E.overlay('Fim de jogo! 🐦',document.createElement('p'));d.firstChild.insertAdjacentHTML('afterend',`<p>Pontuação: ${score} · Recorde: ${E.best('passarinho')}</p>`);E.restartButton(d);}
E.loop(()=>{
if(!dead){frame++;bird.vy+=.5;bird.y+=bird.vy;if(frame%100===0){let top=70+Math.random()*260;pipes.push({x:W,y:top,passed:false});}
pipes.forEach(p=>p.x-=3);pipes=pipes.filter(p=>p.x>-80);
for(const p of pipes){if(150>p.x-70&&150<p.x+70&&(bird.y-15<p.y||bird.y+15>p.y+gap))end();if(!p.passed&&p.x+70<150){p.passed=true;score++;}}
if(bird.y<15||bird.y>H-15)end();}
x.clearRect(0,0,W,H);x.fillStyle='#70c5ce';x.fillRect(0,0,W,H);
x.fillStyle='#39a84a';pipes.forEach(p=>{x.fillRect(p.x,0,70,p.y);x.fillRect(p.x,p.y+gap,70,H);});
x.fillStyle='#ffd83d';x.beginPath();x.arc(150,bird.y,15,0,Math.PI*2);x.fill();x.fillStyle='#fff';x.font='24px sans-serif';x.fillText(score,20,40);
});
})();