(()=>{
const E=Engine,p=E.panel('Jogo da Velha'),status=document.createElement('p'),board=document.createElement('div');status.textContent='Sua vez (X)';
Object.assign(board.style,{display:'grid',gridTemplateColumns:'repeat(3, minmax(65px,100px))',justifyContent:'center',gap:'7px'});
p.append(status,board);let cells=Array(9).fill(''),over=false;const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function winner(){for(const w of wins)if(cells[w[0]]&&cells[w[0]]===cells[w[1]]&&cells[w[1]]===cells[w[2]])return cells[w[0]];return cells.every(Boolean)?'tie':null;}
function finish(v){over=true;status.textContent=v==='X'?'Você venceu! 🎉':v==='O'?'PC venceu! 😢':'Empate! 😐';}
function render(){board.innerHTML='';cells.forEach((v,i)=>{const b=E.btn(v||' ',()=>play(i),{height:'85px',fontSize:'2rem',margin:'0',background:v==='O'?'#ef4444':'#4ade80'});b.disabled=!!v||over;board.appendChild(b);});}
function play(i){if(over||cells[i])return;cells[i]='X';let w=winner();if(w){finish(w);render();return;}status.textContent='Vez do PC (O)...';render();setTimeout(()=>{let free=cells.map((v,i)=>v?null:i).filter(v=>v!==null);if(free.length){cells[free[Math.floor(Math.random()*free.length)]]='O';}w=winner();if(w)finish(w);else status.textContent='Sua vez (X)';render();},400);}
render();E.restartButton(p,'Reiniciar');
})();