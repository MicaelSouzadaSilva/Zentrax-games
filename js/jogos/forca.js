(()=>{
const E=Engine,p=E.panel('Jogo da Forca'),wordEl=document.createElement('h2'),figure=document.createElement('p'),status=document.createElement('p'),keys=document.createElement('div');
const words=['javascript','teclado','monitor','guitarra','montanha','planeta','aventura','enigma','dragao','estrela','camelo','felicidade','eclipse','pinguim','sanduiche'];
Object.assign(keys.style,{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'4px',maxWidth:'420px',margin:'12px auto'});
p.append(figure,wordEl,status,keys);let word='',used=new Set(),errors=0,done=false;
function setup(){word=words[Math.floor(Math.random()*words.length)];used.clear();errors=0;done=false;draw();}
function draw(){figure.textContent=['🪢','😐','🦴','🦴🦴','🦴🦴🦴','🦴🦴🦴🦴','💀'][errors];wordEl.textContent=[...word].map(ch=>used.has(ch)?ch.toUpperCase():'_').join(' ');status.textContent=done?(errors>=6?'Você perdeu! Palavra: '+word:'Você venceu! 🎉'):`Erros: ${errors}/6`;keys.innerHTML='';'abcdefghijklmnopqrstuvwxyz'.split('').forEach(ch=>{const b=E.btn(ch.toUpperCase(),()=>guess(ch),{padding:'8px 2px',margin:0});b.disabled=used.has(ch)||done;keys.appendChild(b);});}
function guess(ch){if(done||used.has(ch))return;used.add(ch);if(!word.includes(ch))errors++;if(errors>=6||[...word].every(ch=>used.has(ch))){done=true;setTimeout(()=>{const d=E.overlay(errors>=6?'Fim de jogo!':'Você venceu! 🎉');const t=document.createElement('p');t.textContent='Palavra: '+word;d.appendChild(t);E.restartButton(d);},100);}draw();}
setup();E.restartButton(p,'Nova palavra');
})();