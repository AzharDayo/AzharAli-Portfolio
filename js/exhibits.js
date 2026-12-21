'use strict';
(() => {
  const $=s=>document.querySelector(s);
  function activate(selector,callback) {
    const group=document.querySelectorAll(selector);
    group.forEach(button=>button.addEventListener('click',()=>{
      group.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
      callback(button);
    }));
  }
  if($('#oscar')){
    const first=$('#patch').textContent;
    activate('[data-patch]',button=>{
      const repaired=button.dataset.patch==='1';
      $('.editor').classList.toggle('repaired',repaired);
      $('#patch').textContent=repaired?'def average(values):\n    if not values:\n        return None\n    return sum(values) / len(values)':first;
      if(tried)runTrial();
      const row=$('#tests').rows[1].cells;
      row[1].textContent=repaired?'0.0':'None';
      row[2].textContent=repaired?'Pass':'Fail';
      $('#pass-count').textContent=(repaired?'3':'2')+' of 3 tests passed';
    });
    // Evaluate only the two fixed conditions displayed above. Never run user code.
    const numbers=$('#numbers'),trial=$('#trial');
    let tried=false;
    function runTrial(){
      const raw=numbers.value.trim(),parts=raw?raw.split(',').map(s=>s.trim()):[];
      const decimal=/^[+-]?(?:\d+\.?\d*|\.\d+)$/;
      if(parts.some(s=>!decimal.test(s)||Math.abs(Number(s))>1e9)){
        trial.textContent='Use numbers from −1 billion to 1 billion, separated by commas.';
        return;
      }
      const sum=parts.reduce((total,n)=>total+Number(n),0);
      const fixed=$('.editor').classList.contains('repaired');
      const missing=fixed?!parts.length:sum===0;
      const result=missing?'None':String(Number((sum/parts.length).toPrecision(10)));
      trial.textContent='Result → '+result+(missing&&parts.length?' · Lost a valid zero. Try Repair.':!parts.length?' · Empty list.':' · Average of '+parts.length+' values.');
    }
    $('#test-average').onsubmit=e=>{e.preventDefault();tried=true;runTrial()};
    numbers.oninput=()=>{tried=false;trial.textContent=''};
    // One shared application. Either side can inspect the same state at any point.
    let stage=0,employer=false;
    const steps=[
      ['The role is open. Apply with a sample profile.','The listing is live. No applications yet.'],
      ['Application sent. The employer can now review it.','One sample applicant. Open the application to review it.'],
      ['Your application is under review.','Reviewing a sample profile with React and CSS experience.'],
      ['You made the shortlist.','You shortlisted the applicant. The candidate can see your update.']
    ];
    function renderPortal(){
      const changeOwner=stage===0?employer:!employer;
      $('#flow-status').textContent=steps[stage][Number(employer)];
      [...$('#flow').children].forEach((li,i)=>{
        li.classList.toggle('done',i<=stage);
        if(i===stage)li.setAttribute('aria-current','step');
        else li.removeAttribute('aria-current');
      });
      $('#apply').textContent=stage===3||changeOwner?
        (employer?'View as candidate':'View as employer'):
        ['Try applying','Review profile','Shortlist applicant'][stage];
    }
    activate('[data-flow]',button=>{employer=button.dataset.flow==='employer';renderPortal()});
    $('#apply').onclick=()=>{
      if(stage===3||(!stage&&employer)||(stage>0&&!employer)){
        $(employer?'[data-flow=candidate]':'[data-flow=employer]').click();
      }else{stage++;renderPortal()}
    };
    $('#start-again').onclick=()=>{stage=0;$('[data-flow=candidate]').click()};
    renderPortal();

    const thread=$('.thread'),bubbles=[...thread.children];
    let sorted=false;
    $('#order').onclick=()=>{
      const previous=bubbles.map(el=>el.getBoundingClientRect().top);
      sorted=!sorted;
      thread.replaceChildren(...(sorted?bubbles.slice().sort((a,b)=>a.dataset.seq-b.dataset.seq):bubbles));
      if(!document.documentElement.classList.contains('no-motion')){
        bubbles.forEach((el,i)=>{
          const dy=previous[i]-el.getBoundingClientRect().top;
          if(dy)el.animate?.([{transform:'translateY('+dy+'px)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.18,.8,.16,1)'});
        });
      }
      $('#order').setAttribute('aria-pressed',String(sorted));
      $('#order').textContent=sorted?'Show arrival order':'Sort by sent time';
      $('#delivery').textContent=sorted?'Sent order · The question comes first.':'Arrival order · The reply came first.';
    };

    // Endgame study. The black king on h8 has exactly three adjacent squares.
    // For each move test check, escape and capture separately, including king protection.
    const file='abcdefgh',destinations=[...document.querySelectorAll('[data-square]')];
    const point=id=>[file.indexOf(id[0]),8-Number(id[1])];
    const [kx,ky]=point('f6');
    function assess(id){
      const [x,y]=point(id);
      const attack=s=>{
        const [a,b]=point(s);
        if(a===x&&b===y)return false;
        if(a!==x&&b!==y&&Math.abs(a-x)!==Math.abs(b-y))return false;
        const dx=Math.sign(a-x),dy=Math.sign(b-y);
        for(let i=x+dx,j=y+dy;i!==a||j!==b;i+=dx,j+=dy)if(i===kx&&j===ky)return false;
        return true;
      };
      const escapes=['g7','g8','h7'].filter(s=>{
        const [a,b]=point(s);
        return Math.max(Math.abs(a-kx),Math.abs(b-ky))>1&&!attack(s);
      });
      if(!escapes.length)return attack('h8')?'Checkmate! The king on f6 guards your queen. She covers every escape.':'Stalemate. The king has no move, but it isn’t in check.';
      if(escapes.includes(id))return 'Black can take the queen on '+id+'. Try a protected square.';
      return (attack('h8')?'Check. ':'No check. ')+'Black can move to '+escapes[0]+'. Try another square.';
    }
    function place(id){
      const [x,y]=point(id||'g3');
      $('#queen').style.transform='translate('+(x-6)+'px,'+(y-5)+'px)';
      for(const btn of destinations)btn.setAttribute('aria-pressed',String(btn.dataset.square===id));
      $('#verdict').textContent=id?'Q'+id+' · '+assess(id):'Find a check that leaves the king no escape.';
      $('#instruction').textContent=id?'Pick another dot to try again from g3.':'Move the queen from g3 to a marked square.';
    }
    destinations.forEach((button,i)=>{
      const [x,y]=point(button.dataset.square);
      button.style.gridColumn=x+1;button.style.gridRow=y+1;
      button.tabIndex=i===0?0:-1;
      button.onclick=()=>place(button.dataset.square);
      button.onfocus=()=>destinations.forEach(other=>other.tabIndex=other===button?0:-1);
      button.onkeydown=e=>{
        if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
        e.preventDefault();
        const dir=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1;
        destinations[(i+dir+destinations.length)%destinations.length].focus();
      };
    });
    $('#rewind').onclick=()=>place('');
    function compare(){
      const b=Number($('#factor').value),d=Number($('#depth').value);
      const total=b**d,best=b**Math.ceil(d/2)+b**Math.floor(d/2)-1;
      $('#factor-val').value=b;$('#depth-val').value=d;
      $('#full').value=total.toLocaleString('en-US');$('#pruned').value=best.toLocaleString('en-US');
      $('#prune-bar').max=total;$('#prune-bar').value=best;
    }
    if(matchMedia('(min-width:801px)').matches)$('.search-tree').open=true;
    $('#factor').oninput=compare;$('#depth').oninput=compare;compare();
  }
  if($('.notebook')){
    const entries=[...document.querySelectorAll('.notes details')];
    function update(){entries.forEach((el,i)=>$('[data-node="'+i+'"]').classList.toggle('lit',el.open))}
    function focusEntry(){
      const entry=entries.find(el=>el.id===location.hash.slice(1));
      if(entry){entry.open=true;entry.scrollIntoView({block:'start'})}
    }
    entries.forEach(el=>el.addEventListener('toggle',update));
    update();focusEntry();window.addEventListener('hashchange',focusEntry);
  }
  if($('#play')){
    // Deterministic, local policy illustration. No input fields or network requests.
    const marks=[...document.querySelectorAll('.lab-events i')];
    const play=$('#play'),step=$('#step'),events=$('#events');
    let time=0,limited=0,failures=[],timer=null;
    function pause(){clearInterval(timer);timer=null;play.textContent='Play timeline'}
    function advance(){
      if(time===marks.length)return;
      if(!time)events.replaceChildren();
      time++;
      const recent=failures.filter(n=>n>time-10);
      let kind='failed',status='Failure logged',message;
      if(recent.length>=5){
        kind='limited';status='Rate limited';limited++;
        message='Rate limit active. No extra failure counted.';
      } else {
        failures.push(time);
        message='Failure '+failures.length+' · Suggested delay '+failures.length+'s';
        if(failures.length===10){
          kind='locked';status='Account locked';message='Tenth failure. Sign-in paused for account recovery.';
        }
      }
      marks[time-1].dataset.kind=kind;
      $('#elapsed').textContent=time+'s';$('#failures').textContent=failures.length;
      $('#limited').textContent=limited;$('#policy').textContent=status;
      const row=document.createElement('li');row.textContent='+'+time+'s · '+message;
      events.append(row);events.scrollTop=events.scrollHeight;
      if(time===marks.length){pause();play.textContent='Complete';play.disabled=step.disabled=true}
    }
    play.onclick=()=>{
      if(timer){pause();return}
      play.textContent='Pause';timer=setInterval(advance,900);advance();
    };
    step.onclick=()=>{pause();advance()};
    $('#empty').onclick=()=>events.replaceChildren();
    $('#restart').onclick=()=>{
      pause();time=limited=0;failures=[];play.disabled=step.disabled=false;
      for(const el of marks)delete el.dataset.kind;
      $('#policy').textContent='Ready';$('#elapsed').textContent='0s';
      $('#failures').textContent=$('#limited').textContent='0';
      events.replaceChildren();const row=document.createElement('li');
      row.textContent='Ready to replay 15 sample events.';events.append(row);
    };
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)pause()});
  }
  const form=$('#contact-form');
  if(form){
    function preview(){
      if(!$('.encoding').open)return;
      const bytes=new TextEncoder().encode(form.elements.message.value);
      $('#encoded').textContent=bytes.length?btoa(String.fromCharCode(...bytes)):'Type a message above to see the preview.';
    }
    $('.encoding').ontoggle=preview;form.elements.message.oninput=preview;
    if(!window.fetch)return;
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      const status=$('#form-status'),submit=form.querySelector('button');
      if(submit.disabled||form.elements._honey.value)return;
      if([...form.querySelectorAll('[required]')].some(el=>!el.value.trim())){
        status.textContent='Please complete each field before sending.';return;
      }
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),15000);
      submit.disabled=true;status.textContent='Sending…';
      try{
        const response=await fetch(form.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{
          method:'POST',headers:{Accept:'application/json'},body:new FormData(form),signal:controller.signal
        });
        const data=await response.json();
        if(!response.ok||String(data.success)!=='true')throw new Error('Unconfirmed');
        status.textContent='Thank you. FormSubmit accepted your message.';form.reset();preview();
      }catch{
        status.textContent='I couldn’t confirm delivery. Your text is still here. Please email me at azharalidayo10@gmail.com.';
      }finally{clearTimeout(timeout);submit.disabled=false}
    });
  }
})();