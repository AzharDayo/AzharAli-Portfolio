'use strict';
(() => {
  const root=document.documentElement;
  const $=selector=>document.querySelector(selector);
  const on=(selector,fn)=>document.querySelectorAll(selector).forEach(el=>el.addEventListener('click',fn));
  const chapter=$('h1').textContent;
  const state=$('#state'),terminal=$('#terminal'),guide=$('#guide'),menu=$('#menu');
  $('#year').textContent=new Date().getFullYear();
  root.classList.add('js');
  const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function tick() {
    if($('[data-clock]')) $('[data-clock]').textContent=clock.format(new Date())+' PKT';
    if(!state.open) return;
    const readings={
      'Chapter':chapter,'Time on page':Math.floor(performance.now()/1000)+'s',
      'Scene':root.dataset.sky,'Motion':root.classList.contains('no-motion')?'Paused':'Enabled',
      'Viewport':innerWidth+' × '+innerHeight,'Document':document.readyState
    };
    $('#readings').replaceChildren(...Object.entries(readings).flatMap(([key,value])=>{
      const dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=key;dd.textContent=value;return [dt,dd];
    }));
  }
  tick();
  if($('[data-clock]')) setInterval(tick,15000);
  let interval;
  state.addEventListener('close',()=>clearInterval(interval));
  function preferences(){
    const day=root.dataset.sky==='day';
    const label=day?'Switch to night':'Switch to daylight';
    $('[data-theme]').setAttribute('aria-label',label);
    $('[data-theme]').title=label;
    $('meta[name=theme-color]').content=day?'#f9f5e9':'#061b22';
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('[data-motion]').disabled=reduced;
    $('[data-motion]').textContent=reduced?'Motion off (system)':root.classList.contains('no-motion')?'Resume motion':'Pause motion';
  }
  function switchScene(){
    root.dataset.sky=root.dataset.sky==='day'?'night':'day';
    try {localStorage.sky=root.dataset.sky} catch {}
    preferences();
    document.dispatchEvent(new Event('skychange'));
  }
  preferences();
  document.addEventListener('motionchange',preferences);
  on('[data-theme]',()=>{
    if(document.startViewTransition&&!root.classList.contains('no-motion')) document.startViewTransition(switchScene).ready.catch(()=>{});
    else switchScene();
  });
  on('[data-motion]',()=>document.dispatchEvent(new Event('togglemotion')));
  function open(dialog){
    if(menu.open) menu.close();
    dialog.showModal();
  }
  on('[data-menu]',e=>{
    if(menu.showModal){e.preventDefault();open(menu)}
  });
  on('[data-state]',()=>{open(state);tick();interval=setInterval(tick,1000)});
  on('[data-close]',e=>e.currentTarget.closest('dialog').close());
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const b=d.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
  }));
  const stops=[
    ['Sukkur at dusk','The train crossing the Indus comes from my GitHub banner. Switch the light in the header to see the same crossing in the morning.','index.html','Visit the river'],
    ['Where I started','I speak three languages. One became the starting point for an operating systems project.','about.html','Read my story'],
    ['A test that failed','Compare two patches for an average function and see why a little detail matters.','projects.html#oscar','Replay the tests'],
    ['University notebook','Move a wall in my floor plan, then switch from a flat drawing to a furnished room.','academic.html#drawing','Try the floor plan'],
    ['Inside the skill map','Rotate the sphere and select a tool. The example beside it takes you to the work.','skills.html','Explore my skills'],
    ['A defensive experiment','Step through the timeline to see what changes when sign-in failures pile up.','security-lab.html','Visit the lab'],
    ['Beyond the classroom','See my internships and training. Google and Coursera course verification links are listed under training.','experience.html','See my experience'],
    ['Start a conversation','Write in Sindhi, Urdu or English. You can also download a one-page résumé from the menu.','contact.html','Contact me']
  ];
  let stop=0;
  function showStop(){
    const [title,copy,href,label]=stops[stop];
    const region=$('#tour-copy');
    region.replaceChildren();
    for(const [tag,value] of [['p',(stop+1)+' / '+stops.length],['h3',title],['p',copy],['a',label]]){
      const el=document.createElement(tag);el.textContent=value;
      if(tag==='a')el.href=href;region.append(el);
    }
    $('#prev-stop').disabled=!stop;
    $('#next-stop').textContent=stop===stops.length-1?'Finish':'Next';
  }
  on('[data-tour]',()=>{stop=0;showStop();open(guide)});
  on('#next-stop',()=>{if(stop===stops.length-1)guide.close();else{stop++;showStop()}});
  on('#prev-stop',()=>{if(stop>0)stop--;showStop()});

  // This is a site navigator. Commands never go to a shell or a server.
  const log=$('#log'),input=$('#cmd');
  const paths={home:'index',about:'about',projects:'projects',work:'projects',academic:'academic',skills:'skills',lab:'security-lab',experience:'experience',contact:'contact'};
  const history=[];
  let at=0;
  const messages={
    en:{
      keys:['help','whoami','projects','skills','contact','clear'],
      welcome:'Welcome to Sukkur. Type help or pick a shortcut.',
      help:'Open a chapter with home, about, projects, academic, skills, lab, experience or contact.\nAlso try whoami, resume, theme, sukkur, or clear.',
      whoami:'Azhar Ali · Software developer\nBS Computer Science, Sukkur IBA University\nEnglish / Urdu / Sindhi',
      run:'Run',unknown:'Unknown command. Try help for the list.'
    },
    ur:{
      keys:['مدد','تعارف','منصوبے','مہارتیں','رابطہ','صاف'],
      welcome:'سکھر میں خوش آمدید۔ کوئی کمانڈ لکھیں یا نیچے سے منتخب کریں۔',
      help:'میرے بارے میں جاننے کے لیے تعارف لکھیں۔ کام دیکھنے کے لیے منصوبے، مہارتیں یا تجربہ لکھیں۔ پیغام بھیجنے کے لیے رابطہ لکھیں۔',
      whoami:'میرا نام اظہر علی ہے۔ میں سافٹ ویئر بناتا ہوں اور سکھر آئی بی اے یونیورسٹی میں کمپیوٹر سائنس پڑھتا ہوں۔',
      run:'چلائیں',unknown:'کمانڈ سمجھ نہیں آئی۔ فہرست دیکھنے کے لیے مدد لکھیں۔'
    },
    sd:{
      keys:['مدد','تعارف','ڪم','مهارتون','رابطو','صاف'],
      welcome:'سکر ۾ ڀليڪار! ڪمانڊ لکو يا هيٺان چونڊيو.',
      help:'منهنجي باري ۾ پڙهڻ لاءِ تعارف لکو. منهنجو ڪم ڏسڻ لاءِ ڪم يا مهارتون لکو. پيغام موڪلڻ لاءِ رابطو لکو.',
      whoami:'منهنجو نالو اظهر علي آهي. مان سافٽ ويئر ٺاهيان ٿو ۽ سکر آءِ بي اي يونيورسٽي ۾ ڪمپيوٽر سائنس پڙهان ٿو.',
      run:'هلايو',unknown:'ڪمانڊ سمجهه ۾ نه آئي. فهرست ڏسڻ لاءِ مدد لکو.'
    }
  };
  let language='en';
  const aliases={تجربہ:'experience',تجربو:'experience',تعلیم:'academic',تعليم:'academic',گھر:'home',گهر:'home',کام:'work',پروجيڪٽ:'projects'};
  for(const locale of Object.values(messages))locale.keys.forEach((label,i)=>aliases[label]=messages.en.keys[i]);
  function print(value,href,lang='en'){
    const p=document.createElement('p');
    p.lang=lang;p.dir=lang==='en'?'ltr':'rtl';
    if(href){const a=document.createElement('a');a.href=href;a.textContent=value;p.append(a)}
    else p.textContent=value;
    log.appendChild(p);log.scrollTop=log.scrollHeight;
  }
  function run(raw){
    const key=raw.trim().toLowerCase().replace(/^cd\s+/,'');
    input.value='';if(!matchMedia('(pointer:coarse)').matches)input.focus();
    if(!key)return;
    const cmd=Object.hasOwn(aliases,key)?aliases[key]:key;
    const local=messages[language];
    history.push(key);at=history.length;
    print('$ '+key);
    if(Object.hasOwn(paths,cmd)) {location.href=paths[cmd]+'.html';return}
    switch(cmd){
      case 'clear':log.replaceChildren();break;
      case 'help':case 'ls':print(local.help,null,language);break;
      case 'whoami':print(local.whoami,null,language);break;
      case 'resume':print('Open my résumé',$('footer [download]').href);break;
      case 'theme':switchScene();print('Scene changed to '+root.dataset.sky+'.');break;
      case 'sukkur':print('A train over the Indus, a laptop by the water. Local time is '+clock.format(new Date())+' PKT.');break;
      default:print(local.unknown,null,language);
    }
  }
  function useLanguage(code){
    language=code;
    const local=messages[code];
    document.querySelectorAll('[data-language]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.language===language)));
    const shortcuts=$('.shortcuts');
    shortcuts.lang=code;shortcuts.dir=code==='en'?'ltr':'rtl';
    shortcuts.querySelectorAll('button').forEach((btn,i)=>{btn.textContent=local.keys[i];btn.dataset.cmd=local.keys[i]});
    $('#command button').textContent=local.run;
    $('#command button').lang=code;
    input.lang=code;
    print(local.welcome,null,language);
    print(local.whoami,null,language);
  }
  function launch(start){
    open(terminal);
    if(!log.children.length||start&&start!==language)useLanguage(start||language);
    if(!matchMedia('(pointer:coarse)').matches)input.focus();
  }
  on('[data-language]',e=>useLanguage(e.currentTarget.dataset.language));
  on('[data-terminal]',e=>launch(e.currentTarget.dataset.start));
  on('[data-cmd]',e=>run(e.currentTarget.dataset.cmd));
  $('#command').addEventListener('submit',e=>{e.preventDefault();run(input.value)});
  input.addEventListener('keydown',e=>{
    if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;
    e.preventDefault();at=Math.max(0,Math.min(history.length,at+(e.key==='ArrowUp'?-1:1)));
    input.value=history[at]||'';
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,[contenteditable],dialog')||$('dialog[open]'))return;
    e.preventDefault();launch();
  });
  // Run the passing train only when its track comes into view.
  if('IntersectionObserver' in window){
    const passing=new IntersectionObserver(([entry])=>{
      entry.target.classList.toggle('passing',entry.isIntersecting);
    });
    passing.observe($('.track'));
  }
  // Keep old single-page links from the GitHub profile usable.
  function resolveHash(){
    if(!document.body.classList.contains('page-index'))return;
    const key=location.hash.slice(1);
    const redirects={profile:'about.html',about:'about.html',projects:'projects.html',contact:'contact.html'};
    if(Object.hasOwn(redirects,key)) location.replace(redirects[key]);
  }
  resolveHash();window.addEventListener('hashchange',resolveHash);
  if('IntersectionObserver' in window){
    const reveal=new IntersectionObserver(entries=>entries.filter(e=>e.isIntersecting).forEach(e=>{
      e.target.classList.add('enter');reveal.unobserve(e.target);
    }),{rootMargin:'0px 0px -5% 0px'});
    document.querySelectorAll('.story,.routes a,.feature,.section,.career article').forEach(el=>reveal.observe(el));
  }
})();
// Link each hotspot with the corresponding project title for pointer and keyboard.
(() => {
  const desk=document.querySelector('.desk');
  if(desk){
    const links=desk.querySelectorAll('[data-item]');
    const paint=id=>links.forEach(link=>link.classList.toggle('highlight',link.dataset.item===id));
    links.forEach(link=>{
      for(const type of ['pointerenter','focus'])link.addEventListener(type,()=>paint(link.dataset.item));
      for(const type of ['pointerleave','blur'])link.addEventListener(type,()=>paint(null));
    });
  }
  const mast=document.querySelector('.mast');
  let scheduled=false;
  const measure=()=>{
    const max=document.documentElement.scrollHeight-innerHeight;
    mast.classList.toggle('travel',scrollY>40);
    mast.style.setProperty('--distance',max>0?Math.min(1,Math.max(0,scrollY/max)):0);
    scheduled=false;
  };
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(measure)}}
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);
  measure();
})();

// Mark the education link while its section is in view on the homepage.
(() => {
  const records=document.querySelector('.history-columns');
  if(!records||!('IntersectionObserver' in window))return;
  const home=document.querySelector('.primary a[aria-current="page"]');
  const education=document.querySelector('.primary .education-link');
  if(!home||!education)return;
  new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){
      education.setAttribute('aria-current','location');
      home.removeAttribute('aria-current');
    }else{
      education.removeAttribute('aria-current');
      home.setAttribute('aria-current','page');
    }
  },{rootMargin:'-80px 0px -135px 0px'}).observe(records);
})();
