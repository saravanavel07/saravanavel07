document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let width, height, particles;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    particles = Array.from({length: Math.min(90, Math.floor(width / 16))}, () => ({
      x: Math.random()*width, y: Math.random()*height,
      vx:(Math.random-.5)*0.28, vy:(Math.random-.5)*0.28,
      r:Math.random()*1.5+.4
    }));
  }

  function animate() {
    ctx.clearRect(0,0,width,height);
    for (let i=0;i<particles.length;i++) {
      const p=particles[i]; p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(157,124,255,.48)';ctx.fill();
      for(let j=i+1;j<particles.length;j++){
        const q=particles[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<110){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(157,124,255,${0.09*(1-d/110)})`;ctx.lineWidth=.6;ctx.stroke();}
      }
    }
    requestAnimationFrame(animate);
  }
  resize(); animate(); window.addEventListener('resize', resize);

  const phrases=['AI & Data Science Engineer','Published Patent Co-Author','Computer Vision Developer','Multi-Agent AI Enthusiast'];
  const target=document.getElementById('typing-text'); let pi=0,ci=0,deleting=false;
  function type(){const phrase=phrases[pi]; if(deleting){ci--;target.textContent=phrase.slice(0,ci)}else{ci++;target.textContent=phrase.slice(0,ci)} let delay=deleting?38:72;
    if(!deleting&&ci===phrase.length){deleting=true;delay=1800}else if(deleting&&ci===0){deleting=false;pi=(pi+1)%phrases.length;delay=400}setTimeout(type,delay)} type();

  const menu=document.getElementById('menu-button'),links=document.getElementById('nav-links');
  menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',open)});
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));

  const navbar=document.getElementById('navbar');
  window.addEventListener('scroll',()=>navbar.classList.toggle('scrolled',window.scrollY>30));

  const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
});
