(()=>{
const E=Engine,p=E.panel('Adivinha o Número'),info=document.createElement('p'),input=document.createElement('input'),go=E.btn('Chutar',guess),again=E.btn('Novo jogo',reset);
input.type='number';input.min=1;input.max=100;input.placeholder='Número de 1 a 100';p.append(info,input,go,again);let secret,tries,done;
function reset(){secret=1+Math.floor(Math.random()*100);tries=0;done=false;info.textContent='Estou pensando em um número de 1 a 100.';input.value='';input.disabled=false;go.disabled=false;}
function guess(){let n=Number(input.value);if(!Number.isInteger(n)||n<1||n>100){info.textContent='Digite um número válido entre 1 e 100.';return;}if(done)return;tries++;if(n===secret){info.textContent=`Acertou em ${tries} tentativas! 🎉`;done=true;}else info.textContent=n<secret?'Muito baixo!':'Muito alto!';input.value='';}
go.onclick=guess;again.onclick=reset;input.addEventListener('keydown',e=>{if(e.key==='Enter')guess();});reset();
})();