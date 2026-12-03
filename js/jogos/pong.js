(()=>{
const E=Engine,c=E.canvas(600,400),x=c.getContext('2d');let py=170,cy=170,b={x:300,y:200,vx:4,vy:3},score=[0,0];
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();py=Math.max(0,Math.min(340,(e.clientY-r.top)/r.height*400-30));});
function reset(){b={x:300,y:200,vx:(Math.random()>.5?4:-4),vy:3};}
E.loop(()=>{b.x+=b.vx;b.y+=b.vy;if(b.y<8||b.y>392)b.vy*=-1;cy+=(b.y-30-cy)*.08;
if(b.x<35&&b.y>py&&b.y<py+60)b.vx=Math.abs(b.vx)*1.04;
if(b.x>565&&b.y>cy&&b.y<cy+60)b.vx=-Math.abs(b.vx)*1.04;
if(b.x<0){score[1]++;reset();}if(b.x>600){score[0]++;reset();}
x.fillStyle='#111';x.fillRect(0,0,600,400);x.setLineDash([8,8]);x.strokeStyle='#555';x.beginPath();x.moveTo(300,0);x.lineTo(300,400);x.stroke();x.setLineDash([]);
x.fillStyle='#4ade80';x.fillRect(15,py,12,60);x.fillStyle='#ddd';x.fillRect(573,cy,12,60);x.fillStyle='white';x.beginPath();x.arc(b.x,b.y,8,0,7);x.fill();x.font='30px sans-serif';x.fillText(`${score[0]}  x  ${score[1]}`,265,40);
});
})();