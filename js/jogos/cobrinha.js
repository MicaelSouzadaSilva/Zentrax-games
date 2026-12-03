(()=>{
const E=Engine,c=E.canvas(500,500),x=c.getContext('2d');let snake=[{x:12,y:12},{x:11,y:12},{x:10,y:12}],dir={x:1,y:0},next={x:1,y:0},food={x:5,y:5},score=0,dead=false;
function foodNew(){do{food={x:Math.floor(Math.random()*25),y:Math.floor(Math.random()*25)}}while(snake.some(p=>p.x===food.x&&p.y===food.y));}
window.addEventListener('keydown',e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(m[e.key]){e.preventDefault();const [a,b]=m[e.key];if(a!==-dir.x||b!==-dir.y)next={x:a,y:b};}});
let sx=0,sy=0;c.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});c.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>Math.abs(dy))next={x:Math.sign(dx),y:0};else next={x:0,y:Math.sign(dy)};},{passive:true});
function end(){dead=true;E.saveBest('cobrinha',score);const d=E.overlay('Fim de jogo! 🐍');const p=document.createElement('p');p.textContent=`Pontos: ${score} · Recorde: ${E.best('cobrinha')}`;d.appendChild(p);E.restartButton(d);}
function tick(){if(dead)return;dir=next;let h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};if(h.x<0||h.x>=25||h.y<0||h.y>=25||snake.some(p=>p.x===h.x&&p.y===h.y)){end();return;}snake.unshift(h);if(h.x===food.x&&h.y===food.y){score++;foodNew();}else snake.pop();draw();}
function draw(){x.fillStyle='#111';x.fillRect(0,0,500,500);x.fillStyle='#ef4444';x.fillRect(food.x*20,food.y*20,20,20);x.fillStyle='#4ade80';snake.forEach(p=>x.fillRect(p.x*20+1,p.y*20+1,18,18));x.fillStyle='white';x.font='18px sans-serif';x.fillText('Pontos: '+score,10,22);}
E.hud('🐍 Cobrinha');draw();setInterval(tick,120);
})();