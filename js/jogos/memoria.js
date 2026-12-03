(()=>{
const E=Engine,p=E.panel('Jogo da Memória'),info=document.createElement('p'),grid=document.createElement('div');
Object.assign(grid.style,{display:'grid',gridTemplateColumns:'repeat(4,minmax(48px,1fr))',gap:'8px',maxWidth:'420px',margin:'15px auto'});
p.append(info,grid);let cards,first=null,lock=false,moves=0,matches=0;
function setup(){cards=['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼', '🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼'].sort(()=>Math.random()-.5);first=null;lock=false;moves=0;matches=0;draw();}
function draw(){info.textContent=`Movimentos: ${moves} · Pares: ${matches}/8`;grid.innerHTML='';cards.forEach((v,i)=>{const b=E.btn(shown(i)?v:'❔',()=>flip(i),{padding:'12px 2px',fontSize:'1.7rem',margin:0,background:matched(i)?'#16834b':'#303b49'});b.style.minHeight='62px';grid.appendChild(b);});}
let opened=[],found=new Set();function shown(i){return found.has(i)||opened.includes(i)}function matched(i){return found.has(i)}
function flip(i){if(lock||shown(i))return;opened.push(i);if(opened.length===2){moves++;lock=true;draw();if(cards[opened[0]]===cards[opened[1]]){opened.forEach(i=>found.add(i));opened=[];lock=false;matches++;draw();if(matches===8){const d=E.overlay('🎉 Parabéns!');E.restartButton(d,'De novo');}}else setTimeout(()=>{opened=[];lock=false;draw();},800);}else draw();}
setup();E.restartButton(p,'Reiniciar');
})();