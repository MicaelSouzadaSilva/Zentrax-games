(()=>{
const E=Engine,p=E.panel('Teste de Reação'),area=document.createElement('button'),info=document.createElement('p'),again=E.btn('Tentar de novo',start);
Object.assign(area.style,{width:'100%',minHeight:'180px',fontSize:'1.5rem',background:'#2a2a4a',color:'white',margin:'10px 0'});p.append(area,info,again);
let state='wait',timer,startAt,best=0;try{best=Number(localStorage.getItem('best_reacao')||0)}catch(e){}
function start(){clearTimeout(timer);state='wait';area.textContent='Espere o verde...';area.style.background='#2a2a4a';info.textContent=`Melhor tempo: ${best?best+' ms':'—'}`;timer=setTimeout(()=>{state='go';area.textContent='CLIQUE!';area.style.background='#4ade80';area.style.color='#111';startAt=performance.now();},1000+Math.random()*3000);}
area.onclick=()=>{if(state==='wait'){clearTimeout(timer);state='early';area.textContent='Muito cedo! 😅';info.textContent='Espere a tela ficar verde.';return;}if(state==='go'){let ms=Math.round(performance.now()-startAt);state='done';if(!best||ms<best){best=ms;localStorage.setItem('best_reacao',String(best));}area.textContent=ms+' ms';info.textContent=`Seu tempo: ${ms} ms · Recorde: ${best} ms`;area.style.background='#253244';area.style.color='white';}};
again.onclick=start;start();
})();