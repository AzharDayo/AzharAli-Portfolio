'use strict';
// Orthographic projection in metres. Only the camera and the dividing wall move.
// Paint rear surfaces first. No external models, images, or continuous render loop.
(() => {
  const canvas=document.getElementById('rooms'),ctx=canvas.getContext('2d');
  if(!ctx)return;
  const root=document.documentElement;
  const wall=document.getElementById('wall');
  const bedroom=document.getElementById('bedroom'),study=document.getElementById('study');
  const views=[...document.querySelectorAll('[data-angle]')];
  let angle=1,goal=1,frame,grab;
  canvas.closest('figure').classList.add('ready');

  function draw(){
    const yaw=angle*.48,tilt=Math.PI/2-angle*.96;
    const cs=Math.cos(yaw),sn=Math.sin(yaw);
    const scale=86-14*angle;
    const c=Math.cos(tilt),s=Math.sin(tilt);
    const X=Number(wall.value);
    function point(x,y,z){
      const a=x-4,b=y-2.5;
      return [380+(cs*a-sn*b)*scale,277+(s*(sn*a+cs*b)-c*(z-.99))*scale];
    }
    function face(colour,...corners){
      ctx.fillStyle=colour;
      ctx.beginPath();
      corners.forEach((v,i)=>{
        const p=point(...v);
        if(i===0)ctx.moveTo(...p);else ctx.lineTo(...p);
      });
      ctx.closePath();ctx.fill();
    }
    function box(x,y,z,w,d,h,colours){
      const r=x+w,f=y+d,t=z+h;
      if(h&&angle>0){
        face(colours[2],[r,y,z],[r,f,z],[r,f,t],[r,y,t]);
        face(colours[1],[x,f,z],[r,f,z],[r,f,t],[x,f,t]);
      }
      face(colours[0],[x,y,t],[r,y,t],[r,f,t],[x,f,t]);
    }
    function mat(x,y,w,d,col,z=.01){box(x,y,z,w,d,0,[col])}
    const timber=['#d89b61','#995738','#693f33'];
    const cream=['#fff0c8','#e8ceab','#b69776'];
    const blue=['#648b95','#2f596a','#153c51'];
    const green=['#89ceae','#599d8e','#286170'];
    const amber=['#ffc581','#d27e4e','#a44c3e'];
    ctx.clearRect(0,0,760,555);

    // Slab, contrasting floorboards and the outer walls.
    mat(.08,.1,8.08,5.08,'#031c2a88',-.32);
    box(-.12,-.12,-.24,8.24,5.24,.24,blue);
    mat(0,0,X,5,'#e8bb88');mat(X,0,8-X,5,'#99c8b7');
    for(let i=.25;i<8;i+=.25)mat(i,0,.012,5,'#472c242c');
    box(-.1,-.1,0,8.2,.14,2.35,cream);
    box(-.1,.04,0,.14,5.02,2.35,cream);
    for(const left of [.6,5.6]){
      box(left,.045,.87,1.82,.065,1.17,timber);
      box(left+.06,.115,.94,1.7,.015,1.03,blue);
      box(left+.085,.134,1.0,1.65,.012,.9,['#387786','#76babb','#376271']);
      box(left+.875,.15,.94,.065,.03,1.03,cream);
      box(left+.06,.15,1.45,1.7,.03,.05,cream);
      box(left-.08,.16,.84,2,.14,.07,cream);
    }
    // Bed, linen, rug and small reading lamp.
    mat(.24,.62,2.34,3.63,'#95554b');
    mat(.32,.68,2.18,3.49,'#f1b473');
    for(let i=0;i<10;i++)mat(.33,.8+.35*i,2.16,.045,'#9a5243');
    mat(.65,.38,1.9,2.72,'#35262238');
    box(.4,.23,0,1.85,.13,1.04,timber);
    box(.4,.36,0,1.85,2.46,.41,timber);
    box(.43,.4,.41,1.79,2.38,.22,cream);
    box(.51,.54,.63,.74,.47,.14,cream);box(1.39,.54,.63,.74,.47,.14,cream);
    box(.41,1.29,.55,1.83,1.51,.15,blue);
    box(.41,1.29,.7,1.83,.21,.065,green);
    box(.4,2.3,.7,1.85,.41,.04,amber);
    box(2.34,.42,0,.48,.58,.58,timber);
    box(2.56,.67,.58,.06,.06,.5,blue);
    box(2.414,.535,1.01,.34,.34,.32,['#fff9ba','#ffdb7d','#f6b46e']);
    // Section cut. Colour matches the control, so the movable segment is legible.
    mat(X,.1,.27,3.5,'#092d3447');
    box(X-.073,.04,.01,.146,3.46,1.72,green);
    box(X-.08,.04,1.73,.16,3.46,.065,['#bcffde','#83edca','#46b497']);
    box(X-.07,4.67,0,.14,.33,.38,green);
    // Writing desk, screen, keyboard, chair and a stack of books.
    mat(5.54,.48,2.4,1.26,'#30443d52');
    mat(5.52,1.2,2.1,2.46,'#24646e');
    mat(5.6,1.28,1.94,2.3,'#548990');
    for(const dx of [5.51,7.67])box(dx,.45,.02,.09,.85,.82,blue);
    box(5.42,.35,.84,2.42,1.09,.11,timber);
    box(6.44,.66,.95,.21,.16,.25,blue);
    box(5.94,.63,1.09,1.24,.086,.71,blue);
    box(6,.716,1.15,1.12,.022,.59,['#a3daca','#143848','#81ccba']);
    for(let i=0;i<4;i++)box(6.09,.74,1.61-i*.099,.36+i%2*.31,.02,.029,green);
    box(6.04,1,.956,1,.32,.045,cream);
    box(7.26,.63,.95,.42,.58,.09,amber);
    box(7.27,.58,1.04,.39,.55,.075,blue);
    box(6.45,1.83,0,.19,.2,.47,blue);
    box(6.15,1.56,.47,.78,.73,.14,amber);
    box(6.15,2.24,.47,.78,.11,.81,amber);
    box(7.15,4.01,.02,.5,.5,.47,amber);
    for(let i=0;i<8;i++){
      const a=Math.PI*i/4;
      face(i%2?'#19574d':'#388964',[7.4,4.26,.36],[7.21,4.22,.9],
        [7.4+.48*Math.cos(a),4.26+.5*Math.sin(a),1.05+.26*Math.cos(3*a)],[7.57,4.29,.83]);
    }
    box(7.99,.05,0,.12,4.98,.23,cream);
    box(-.1,5,0,8.21,.12,.16,cream);
  }
  function update(){
    const width=Number(wall.value),a=(width*5).toFixed(1),b=(40-width*5).toFixed(1);
    bedroom.value=a+' m²';study.value=b+' m²';
    wall.setAttribute('aria-valuetext',width+' metres. Bedroom '+a+' square metres, study '+b+' square metres.');
    draw();
  }
  function rotate(target){
    goal=target;
    views.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.angle===(goal?'3d':'plan'))));
    cancelAnimationFrame(frame);
    const from=angle,begin=performance.now();
    function tick(now){
      const t=root.classList.contains('no-motion')?1:Math.min(1,Math.max(0,(now-begin)/640));
      angle=from+(goal-from)*t*t*(3-2*t);draw();
      if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(begin);
  }
  views.forEach(btn=>btn.onclick=()=>rotate(btn.dataset.angle==='3d'?1:0));
  wall.oninput=update;
  document.getElementById('restore').onclick=()=>{wall.value=4.5;update();rotate(1)};
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    grab={x:e.clientX,value:Number(wall.value),id:e.pointerId,scale:canvas.getBoundingClientRect().width/760*(86-14*angle)*Math.cos(.48*angle)};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!grab||e.pointerId!==grab.id||!grab.scale)return;
    wall.value=grab.value+(e.clientX-grab.x)/grab.scale;update();
  };
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{grab=null};
  update();
})();
