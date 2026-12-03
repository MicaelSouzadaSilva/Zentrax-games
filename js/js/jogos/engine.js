window.Engine = {
  app() { return document.getElementById('app'); },
  canvas(w,h) {
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    Object.assign(c.style,{display:'block',background:'#111',maxWidth:'100vw',maxHeight:'100vh',width:'100%',height:'auto'});
    this.app().appendChild(c); return c;
  },
  loop(fn) { let ativo=true; const tick=t=>{if(!ativo)return;fn(t);requestAnimationFrame(tick);};requestAnimationFrame(tick);return()=>ativo=false; },
  best(id) { return parseInt(localStorage.getItem('best_'+id)||'0',10); },
  saveBest(id,v) { if(v>this.best(id))localStorage.setItem('best_'+id,String(v)); },
  hud(html) {
    const d=document.createElement('div'); Object.assign(d.style,{position:'fixed',top:'12px',right:'12px',color:'#fff',fontWeight:'bold',fontSize:'1.2rem',textShadow:'0 2px 4px #000',zIndex:50});
    d.innerHTML=html;document.body.appendChild(d);return d;
  },
  btn(text,cb,style={}) {
    const b=document.createElement('button');b.textContent=text;
    Object.assign(b.style,{padding:'12px 28px',fontSize:'1.1rem',border:'none',borderRadius:'10px',background:'#4ade80',color:'#111',fontWeight:'bold',cursor:'pointer',...style});
    b.onclick=cb;return b;
  },
  overlay(title,content) {
    const d=document.createElement('div');Object.assign(d.style,{position:'fixed',inset:'0',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'12px',background:'rgba(0,0,0,.78)',color:'#fff',textAlign:'center',padding:'20px',zIndex:80});
    const h=document.createElement('h1');h.textContent=title;Object.assign(h.style,{fontSize:'2rem',marginBottom:'8px'});d.appendChild(h);
    if(content)d.appendChild(content);document.body.appendChild(d);return d;
  },
  panel(title) {
    const d=document.createElement('section');d.className='game-ui';
    const h=document.createElement('h1');h.textContent=title;d.appendChild(h);this.app().appendChild(d);return d;
  },
  restartButton(parent,label='Jogar de novo') { const b=this.btn(label,()=>location.reload());parent.appendChild(b);return b; }
};
