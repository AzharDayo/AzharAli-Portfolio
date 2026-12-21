'use strict';
// Points are in camera space. A single canvas handles the stars and the skill globe.
// No texture downloads, GPU requirement, or event loop while off screen.
(() => {
  const globe=document.querySelector('.orb');
  const canvas=document.querySelector('.sky, .orb canvas');
  if(!canvas) return;
  const context=canvas.getContext('2d');
  if(!context) return;
  const root=document.documentElement, stage=canvas.parentElement;
  const small=navigator.connection?.saveData || navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=2;
  const motion=()=>!root.classList.contains('no-motion');
  const reduced=()=>!motion()||small;
  const stars=Array.from({length:small?54:150},()=>({
    x:Math.random()-.5,y:Math.random()-.5,z:.55+Math.random(),phase:Math.random()*6.28
  }));
  let width,height,visible=true,frame,prev=0,seconds=0,px=0,py=0,x=0,y=0;
  const day=()=>root.dataset.sky==='day';
  // Place the reflection in river coordinates, including the mobile art crop.
  const river=stage.querySelector('.river');
  const glints=river&&!small?Array.from({length:82},()=>({
    u:(Math.random()+Math.random()-1),depth:Math.random(),phase:Math.random()*Math.PI*2
  })):[];
  const wakes=[];
  let scene,pointerTime=-10;
  function frameRiver(){
    if(!river)return;
    const w=river.clientWidth,h=river.clientHeight;
    const fit=Math.max(w/1817,h/866);
    const p=getComputedStyle(river).backgroundPosition.split(' ').map(s=>parseFloat(s)/100);
    scene={x:(w-1817*fit)*p[0],y:river.offsetTop+(h-866*fit)*p[1],w:1817*fit,h:866*fit};
  }
  function reflections(){
    const {x:left,y:top,w,h}=scene;
    context.save();
    context.beginPath();
    context.rect(left+.32*w,top+.748*h,.49*w,.155*h);context.clip();
    context.fillStyle=day()?'#fff6cf':'#ffd191';
    for(const g of glints){
      const wave=Math.sin(g.phase+seconds*(1.38+g.depth));
      const pos=.695+g.u*(.036+g.depth*.043)+.004*wave+.008*x;
      const len=(1.2+wave)*(1+g.depth)*w*.0026;
      context.globalAlpha=(.22+.18*wave)*(1-g.depth*.45);
      context.fillRect(left+pos*w,top+(.75+.145*g.depth+.0014*wave)*h,len,1.2);
    }
    context.lineWidth=1.2;context.strokeStyle='#f8ecd2';
    for(const ring of wakes){
      const age=seconds-ring.start;
      if(age>=2.2)continue;
      for(let i=0;i<3;i++){
        const t=(age-i*.18)/1.8;
        if(t<=0||t>=1)continue;
        const radius=Math.sqrt(t)*Math.min(w*.067,95);
        context.globalAlpha=(1-t)*.66;
        context.beginPath();context.ellipse(ring.x,ring.y,radius,radius*.18,0,0,Math.PI*2);context.stroke();
      }
    }
    context.restore();
  }
  if(river)stage.addEventListener('pointerdown',e=>{
    if(reduced()||!scene||e.target.closest('a,button'))return;
    const r=stage.getBoundingClientRect();
    const x=e.clientX-r.left,y=e.clientY-r.top;
    const u=(x-scene.x)/scene.w,v=(y-scene.y)/scene.h;
    if(u>.32&&u<.81&&v>.748&&v<.91){
      wakes.push({x,y,start:seconds});if(wakes.length>3)wakes.shift();
    }
  },{passive:true});
  function sky(){
    context.clearRect(0,0,width,height);
    const daylight=day();
    context.fillStyle=daylight?'#fffbda':'#e2fff1';
    const pointer=river&&!reduced()&&!daylight&&seconds-pointerTime<2.6;
    const radius=Math.min(138,width*.22);
    for(const star of stars){
      const u=width*(.5+star.x)+(x*16+Math.sin(seconds*.15+star.phase)*3)/star.z;
      const v=height*(.5+star.y)*(width<701?.88:.68)+y*9/star.z;
      if(!globe && v>height*.46 && width>700)continue;
      if(pointer){
        const cx=width*(x+.5),cy=height*(y+.5),dist=Math.hypot(cx-u,cy-v);
        if(dist<radius){
          context.globalAlpha=.48*(1-dist/radius)*Math.min(1,(pointerTime+2.6-seconds)*2);
          context.strokeStyle='#b2f8e4';context.lineWidth=.9;
          context.beginPath();context.moveTo(cx,cy);context.lineTo(u,v);context.stroke();
          context.beginPath();context.arc(u,v,2.7/star.z,0,Math.PI*2);context.fill();
        }
      }
      context.globalAlpha=(daylight?.26:.54)*(.66+.34*Math.sin(seconds*1.6+star.phase));
      context.beginPath();context.arc(u,v,.85/star.z,0,Math.PI*2);context.fill();
    }
    context.globalAlpha=1;
    if(scene&&!reduced())reflections();
    // Once per cycle, a single meteor travels toward the bridge.
    const t=((seconds+10)%16)/1.65;
    if(!daylight&&!globe&&t<1&&motion()){
      const u=width*(.68-.27*t),v=height*(.055+.2*t);
      const grad=context.createLinearGradient(u,v,u+78,v-28);
      grad.addColorStop(0,'#d1ffee');grad.addColorStop(1,'#a9efea00');
      context.globalAlpha=Math.sin(Math.PI*t)*.92;context.strokeStyle=grad;
      context.beginPath();context.moveTo(u,v);context.lineTo(u+78,v-28);context.stroke();
      context.globalAlpha=1;
    }
  }
  let yaw=.04,pitch=.13,targetYaw=yaw,targetPitch=pitch,grab=null,moved=false;
  let dots=[];
  const labels=globe?[...globe.querySelectorAll('.satellite')]:[];
  function layout(){
    // Three latitude bands preserve the same reading order as the plain links.
    dots=labels.map((el,i)=>{
      const band=Math.floor(i/4)-1;
      const a=i*Math.PI/2+.37+band*.47;
      const r=Math.sqrt(1-(band*.68)**2);
      return {x:r*Math.cos(a),y:band*.68,z:r*Math.sin(a),el};
    });
  }
  function project(a,b,c){
    const rx=a*Math.cos(yaw)-c*Math.sin(yaw),z=a*Math.sin(yaw)+c*Math.cos(yaw);
    const ry=b*Math.cos(pitch)-z*Math.sin(pitch),rz=b*Math.sin(pitch)+z*Math.cos(pitch);
    const size=3.8/(3.8-rz);
    const radius=Math.min((width-94)/2.1,height*.4);
    return {x:width/2+radius*rx*size,y:height/2+radius*ry*size,z:rz};
  }
  function sphere(){
    // Render the wireframe with the same perspective transform as the controls.
    context.strokeStyle=day()?'#075d543e':'#7ce3c53e';
    context.lineWidth=1;
    for(let ring=0;ring<11;ring++){
      context.beginPath();
      for(let step=0;step<=72;step++){
        const a=step*Math.PI/36,b=ring*Math.PI/6;
        const level=ring<6?0:(ring-8)*.34,r=Math.sqrt(1-level*level);
        const p=ring<6 ? project(Math.cos(a)*Math.sin(b),Math.sin(a),Math.cos(a)*Math.cos(b))
          : project(r*Math.cos(a),level,r*Math.sin(a));
        if(step===0)context.moveTo(p.x,p.y);else context.lineTo(p.x,p.y);
      }
      context.stroke();
    }
    const points=dots.map(({x,y,z,el,w,h})=>({...project(x,y,z),el,w,h}));
    // A short screen-space collision pass keeps back labels operable, even on phones.
    for(let n=0;n<12;n++){
      for(const [i,p] of points.entries()){
        for(let j=i+1;j<points.length;j++){
          const q=points[j],dy=q.y-p.y,dx=q.x-p.x;
          const overlapX=(p.w+q.w)/2+5-Math.abs(dx);
          const overlapY=(p.h+q.h)/2+5-Math.abs(dy);
          if(overlapX>0 && overlapY>0){
            if(overlapX<overlapY*.75){const d=(dx<0?-1:1)*overlapX*.52;p.x-=d;q.x+=d}
            else {const d=(dy<0?-1:1)*overlapY*.52;p.y-=d;q.y+=d}
          }
        }
        p.x=Math.max(p.w/2,Math.min(width-p.w/2,p.x));
        p.y=Math.max(p.h/2,Math.min(height-p.h/2,p.y));
      }
    }
    points.forEach(({el,x,y,z})=>{
      el.style.transform='translate(-50%,-50%) translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+(.95+.05*z)+')';
      el.style.zIndex=String(Math.round(6+z*5));
      el.style.opacity=String(.9+.1*z);
    });
  }
  function draw(now){
    frame=0;
    const dt=Math.min(.08,(now-prev)/1000);
    if(dt>=1/(small?23:42)||!prev||!motion()||globe){
      prev=now;seconds+=dt;
      const amount=motion()?1-Math.exp(-dt*10):1;
      x+=(px-x)*amount;y+=(py-y)*amount;
      yaw+=(targetYaw-yaw)*amount;pitch+=(targetPitch-pitch)*amount;
      sky();if(globe)sphere();
    }
    const turning=Math.abs(targetYaw-yaw)+Math.abs(targetPitch-pitch)>.001;
    if(visible&&!document.hidden&&motion()&&((!small&&!globe)||turning)) animate();
  }
  function animate(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
  function measure(){
    const ratio=Math.min(window.devicePixelRatio||1,small?1:1.65);
    width=canvas.clientWidth;height=canvas.clientHeight;
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    context.setTransform(ratio,0,0,ratio,0,0);
    dots.forEach(d=>{d.w=d.el.offsetWidth;d.h=d.el.offsetHeight});
    frameRiver();prev=0;animate();
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  if(globe){
    layout();globe.classList.add('ready');
    function select(index){
      labels.forEach(el=>el.removeAttribute('aria-current'));
      const el=labels[index];el.setAttribute('aria-current','true');
      document.getElementById('skill-name').textContent=el.textContent;
      const example=document.getElementById('example');
      example.textContent=el.dataset.description;example.href=el.href;
    }
    labels.forEach((el,i)=>{
      el.setAttribute('role','button');el.draggable=false;
      el.addEventListener('click',e=>{e.preventDefault();if(!moved)select(i);moved=false});
      el.addEventListener('keydown',e=>{
        if(e.key===' '||e.key==='Enter'){e.preventDefault();select(i)}
      });
    });
    globe.addEventListener('keydown',e=>{
      if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();
      const k=(e.key==='ArrowRight'||e.key==='ArrowDown')?1:-1;
      targetYaw+=k*Math.PI/6;
      const next=(labels.indexOf(document.activeElement)+k+labels.length)%labels.length;
      labels[next].focus({preventScroll:true});select(next);animate();
    });
    globe.addEventListener('pointerdown',e=>{
      moved=false;grab={x:e.clientX,y:e.clientY,a:yaw,b:pitch};
    });
    globe.addEventListener('pointermove',e=>{
      if(!grab)return;
      const dx=e.clientX-grab.x,dy=e.clientY-grab.y;
      if(!moved&&Math.hypot(dx,dy)<6)return;
      moved=true;globe.setPointerCapture(e.pointerId);
      targetYaw=grab.a+dx*.012;
      targetPitch=Math.min(.85,Math.max(-.85,grab.b-dy*.007));animate();
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']) globe.addEventListener(event,()=>grab=null);
    document.getElementById('turn').onclick=()=>{targetYaw+=Math.PI/4;animate()};
    document.getElementById('shuffle').onclick=()=>{
      const shuffled=dots.map(d=>d.el);
      for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]}
      dots.forEach((d,i)=>d.el=shuffled[i]);targetYaw+=1;measure();
    };
    document.getElementById('reset').onclick=()=>{targetYaw=.04;targetPitch=.13;select(0);layout();measure()};
    document.fonts?.ready.then(measure);
  }
  stage.addEventListener('pointermove',e=>{
    if(reduced())return;
    const bounds=stage.getBoundingClientRect();
    pointerTime=seconds;
    px=(e.clientX-bounds.left)/width-.5;py=(e.clientY-bounds.top)/height-.5;
  },{passive:true});
  stage.addEventListener('pointerleave',()=>{px=py=0;pointerTime=-10});
  if('ResizeObserver' in window)new ResizeObserver(measure).observe(stage);
  else window.addEventListener('resize',measure);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(visible)animate();else stop();
  }).observe(stage);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():animate());
  document.addEventListener('motionchange',measure);document.addEventListener('skychange',measure);
  measure();
})();