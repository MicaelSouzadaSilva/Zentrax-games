(()=>{
const E=Engine,p=E.panel('Pedra-Papel-Tesoura'),result=document.createElement('p'),score=document.createElement('p'),choices=['✊','✋','✌️'];let points=[0,0,0];
p.append(result,score);function update(){score.textContent=`Vitórias: ${points[0]} · Derrotas: ${points[1]} · Empates: ${points[2]}`;}
function play(i){let cpu=Math.floor(Math.random()*3),out=i===cpu?'Empate!':(i-cpu+3)%3===1?'Você venceu!':'CPU venceu!';points[i===cpu?2:out==='Você venceu!'?0:1]++;result.textContent=`Você: ${choices[i]}  ×  CPU: ${choices[cpu]} — ${out}`;update();}
choices.forEach((v,i)=>p.appendChild(E.btn(v,()=>play(i),{fontSize:'2rem',padding:'14px'})));
p.appendChild(E.btn('Zerar placar',()=>{points=[0,0,0];result.textContent='Placar zerado.';update();},{background:'#aab4c0'}));update();
})();