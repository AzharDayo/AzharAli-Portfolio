import {portal,conversation,puzzle} from './demos.mjs';
const projectList = [
 ['portal','Job Portal System','React · Node.js · MongoDB · Socket.IO',
 'A candidate has applied. What can they see while the employer reads their application?',
 'I adapted an open-source portal, working on the interface and real-time updates. In this small reconstruction, switch roles to follow one application from submission to the shortlist.',portal],
 ['messages','Instant Messaging','React Native · Express · Socket.IO · MongoDB',
 '“Yes, I can see it now.” That’s an odd way to start a conversation. The question is still on its way.',
 'I worked on message ordering, delivery and usability in an open-source app with group chats and multimedia sharing. Switch the order here to see how the timestamps change the conversation.',conversation],
 ['chess','Chess in Java','Java · OOP · Minimax',
 'A move has to be legal before it can be clever. I built a turn-based board with move validation, check and checkmate detection.',
 'I explored minimax with alpha–beta pruning for move selection. Try this one-move study to see how a single square separates stalemate from mate.',
 `<details class="search-tree"><summary>What does pruning save?</summary><p class="small">Move the sliders to compare the number of leaf positions in a uniform search tree.</p>
 <div class="range-pair"><label for="factor">Branching factor <output id="factor-val">20</output><input type="range" min="2" max="30" value="20" id="factor"></label>
 <label for="depth">Depth <output id="depth-val">4</output><input type="range" min="1" max="7" value="4" id="depth"></label></div>
 <div class="meters" aria-live="polite"><p>Full search <output id="full">160,000</output></p><progress value="1" max="1" aria-label="Full search"></progress>
 <p>Best-case pruning <output id="pruned">799</output></p><progress id="prune-bar" value="799" max="160000" aria-label="Best-case pruning"></progress></div>
 <p class="small">This is the best case. In a real game the result depends on the position and the order of moves.</p></details>`]
];
const notebook = [
 ['masoom','Masoom Shell','Operating systems','What if a command line understood Urdu? I worked on a shell that reads Urdu commands and turns them into requests to the operating system.','The interface starts with the language a person uses. A command still needs a precise operation behind it.'],
 ['meditalk','MediTalk','Data science &amp; machine learning','This academic prototype takes a spoken or typed symptom description and returns preliminary information.','The two input routes let someone choose how to describe the same concern. This was an educational exercise, unsuitable for medical decisions.'],
 ['ai-hub','AI Hub','Database management','I designed a database and connected it to an application for storing, organising and retrieving structured information.','I had to think about the question someone would ask later while deciding how to store a record today.'],
 ['network','Multi-LAN network with IoT','Cisco Packet Tracer','I simulated multiple local networks and IoT devices, configured IP addresses and tested connectivity between segments.','The test was whether devices in different segments could actually reach each other.'],
 ['layouts','2D Architecture Designer','Web engineering','I built a web interface for drawing and editing two-dimensional architectural layouts.','The important interaction was making an existing layout easy to change after the first drawing.'],
 ['assembly','Assembly GUI','Assembly language','I built a graphical application in assembly as part of my coursework.','Working at that level made the instructions behind a visible interface much easier to appreciate.'],
 ['currency','Currency Converter','C++','I connected a currency converter to live exchange rates, validated amounts and handled failed requests.','A valid amount and an available rate are separate conditions. Both have to hold before the program can show a conversion.']
];
const fields = [
 ['Languages','C, C++, Java, Python, JavaScript, Kotlin, Dart, TypeScript, C#, PHP, x86 assembly'],
 ['Mobile &amp; web','Android with Java and Kotlin, Flutter, React Native, React, Next.js, HTML, CSS, Bootstrap, accessible and responsive interfaces'],
 ['Backend &amp; databases','Flask, Express.js, Node.js, NestJS, REST APIs, automation, Socket.IO, MongoDB, MySQL, PostgreSQL, SQLite, Firebase'],
 ['AI &amp; data','Agentic AI, generative AI, machine learning and deep learning fundamentals, exploratory data analysis and predictive modelling with Python'],
 ['Computer science','Data structures, algorithms, object-oriented programming, debugging, networks, digital logic, database systems, operating systems, web engineering, cloud computing, software quality assurance, compiler construction'],
 ['Networks &amp; security','Network fundamentals, cybersecurity, ethical hacking coursework, secure coding, access control, OWASP Top 10, encryption, Cisco Packet Tracer, LAN and IoT simulation, Linux and Windows'],
 ['Security coursework','Kali Linux, Nmap, Scapy, Burp Suite, vulnerability assessment and penetration testing in lab environments'],
 ['Design &amp; development tools','Git, GitHub, Docker, Postman, VS Code, Android Studio, Figma, NI Multisim']
];
const skillsInOrbit=[
 ['Java','Chess rules and legal moves','projects.html#chess'],['Flutter','Cross-platform mobile development','experience.html#practice'],
 ['Python','Testing the difference between zero and missing data','projects.html#oscar'],['React','Two sides of a job portal','projects.html#portal'],
 ['C++','Valid amounts and exchange rates','academic.html#currency'],['Socket.IO','Putting messages in order','projects.html#messages'],
 ['Security','Walking through a login policy','security-lab.html'],['JavaScript','The browser interactions on this site','https://github.com/AzharDayo/AzharAli-Portfolio'],
 ['MongoDB','Data for a MERN application','experience.html#pearls'],['Networks','Connecting multiple LANs','academic.html#network'],
 ['Linux','Running tests in isolated workers','projects.html#oscar'],['Node.js','Application status updates','projects.html#portal']
];
export const projects=`<section class="wrap opening"><h1>Selected work</h1>
  <p class="lead">Try a repair in my coding assistant, follow a job application or find a mate in one.</p>
  <nav class="inline-links" aria-label="Browse projects"><a href="#oscar">OSCAR AI</a><a href="#portal">Job Portal</a><a href="#messages">Messaging</a><a href="#chess">Chess</a><a href="#academic-projects">Coursework</a></nav></section>
  <section class="wrap feature" id="oscar">
    <div class="story-text"><p class="micro">Python · Linux · Local AI</p>
    <h2>OSCAR AI</h2>
    <p class="lead">My local coding assistant returned the same answer for an empty list and for two numbers that cancel each other out.</p></div>
    <div class="bench editor">
      <div class="editor-top"><i></i><i></i><i></i><span>average.py</span></div>
      <div class="switch js-only"><button data-patch="0" aria-pressed="true">First patch</button><button data-patch="1" aria-pressed="false">Repair</button></div>
      <pre id="patch">def average(values):
    if sum(values):
        return sum(values) / len(values)
    return None</pre>
      <table><caption>Offline demo replay</caption><thead><tr><th>Input</th><th>Result</th><th>Test</th></tr></thead>
      <tbody id="tests"><tr><td>[]</td><td>None</td><td>Pass</td></tr><tr><td>[-5, 5]</td><td>None</td><td>Fail</td></tr><tr><td>[2, 4]</td><td>3.0</td><td>Pass</td></tr></tbody></table>
      <p role="status" id="pass-count">2 of 3 tests passed</p>
      <form id="test-average" class="js-only"><label for="numbers">Try your own list</label>
      <div><input type="text" id="numbers" value="-7, 7" maxlength="90" autocomplete="off" spellcheck="false" aria-describedby="numbers-help"><button>Run</button></div>
      <span id="numbers-help">Separate numbers with commas or leave the list empty.</span>
      <output id="trial" for="numbers" role="status"></output></form>
    </div>
    <div class="story-tail"><p>I used scripted model responses and ran the tests in separate Linux workers. After one repair, all three cases passed. I kept both patches visible so I could review the change before saving a copy.</p>
    <details><summary>Why the first patch failed</summary><p>The first version checked the sum. Both lists had a sum of zero. The repair checks whether the list itself is empty, then calculates its average.</p></details></div>
  </section>
  ${projectList.map(([id,name,tools,problem,approach,demo])=>`<section id="${id}" class="wrap feature">
   <div class="story-text"><p class="micro">${tools}</p><h2>${name}</h2><p class="lead">${problem}</p></div>
   <div class="bench ${id}">${id==='chess'?puzzle:demo}</div>
   <div class="story-tail"><p>${approach}</p>${id==='chess'?demo:''}</div>
  </section>`).join('')}
  <section class="wrap two-col section" id="more"><h2>More builds</h2><div class="notes">
    <details><summary>Snake in Java</summary><p>I built the game loop, collision checks and live scoring, then increased the difficulty as play continued.</p></details>
    <details><summary>E-commerce</summary><p>My React and Node.js app used MySQL and role-based access control so that each user could reach the relevant actions.</p></details>
    <details><summary>Gemini chatbot</summary><p>I documented how the chatbot connects to the Gemini API.</p><a class="under" href="https://github.com/AzharDayo/Simple-Gemini-API-Chatbot">Read the source</a></details>
    <details><summary>Search algorithms</summary><p>I compared iterative and recursive search in Java.</p><a class="under" href="https://github.com/AzharDayo/DSA/blob/main/DSA%20LAB/LAB_7/Search.java">Open Search.java</a></details>
    </div></section>
  <section class="wrap two-col section" id="academic-projects"><h2>Coursework</h2><div><p>From an Urdu command shell to a simulated network of connected devices.</p><a class="under" href="academic.html">Explore all seven projects</a><p><a class="under" href="security-lab.html#layers">Review application security by layer</a></p></div></section>`;
export const academic=`<section class="wrap opening"><h1>Academic work</h1><p class="lead">At Sukkur IBA, I’ve worked my way from individual instructions in assembly to networks of devices. Here are seven stops along the way.</p><nav class="inline-links" aria-label="Coursework sections"><a href="#drawing">Try the floor plan</a><a href="#masoom">Open the notebook</a></nav></section>
  <section class="wrap feature workshop" id="drawing">
    <div class="story-text">
      <p class="micro">Web engineering · Portfolio study</p>
      <h2>One wall, two rooms.</h2>
      <p class="lead">How much of a bedroom would you give up for a bigger study? Drag the wall to find out.</p></div>
    <figure class="draft" aria-labelledby="model-label">
      <div class="flex"><figcaption id="model-label">8 m × 5 m</figcaption>
        <div class="switch js-only" role="group" aria-label="Viewing angle"><button data-angle="3d" aria-pressed="true">3D view</button><button data-angle="plan" aria-pressed="false">Plan</button></div>
      </div>
      <canvas id="rooms" width="760" height="555" role="img" aria-label="A bedroom on the left and a study on the right with a shared movable wall"></canvas>
      <div class="area"><div>Bedroom <output id="bedroom" for="wall">22.5 m²</output></div><div>Study <output id="study" for="wall">17.5 m²</output></div></div>
      <div class="wall-controls"><div class="flex"><label for="wall">Move the wall</label><button id="restore">Reset</button></div>
        <input type="range" min="3" max="5" value="4.5" step="0.1" id="wall">
      </div>
      <p class="plan-note">The rooms share 40 m² of floor space. This sketch ignores wall thickness.</p>
    </figure>
    <div class="story-tail"><p>I built a 2D floor plan editor for class. For this portfolio I added a 3D view so you can see what the extra space looks like with furniture in place.</p>
      <a class="under" href="#layouts">Read the notebook entry</a>
    </div>
  </section>
  <section class="wrap notebook"><h2 class="sr">Project notebook</h2>
  <div class="sketch"><svg viewBox="0 0 400 400" role="img" aria-label="Blueprint of seven connected points, one per university project"><defs><pattern id="graph" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" opacity=".24"/></pattern></defs><rect width="400" height="400" fill="url(#graph)"/>
  <g fill="none" stroke="currentColor"><circle cx="200" cy="200" r="152" stroke-dasharray="4 8"/><path d="M200 48 69 124 69 276 200 352 331 276 331 124Z M69 124 331 276M69 276 331 124M200 48V352"/></g>
  ${[[200,48],[331,124],[331,276],[200,352],[69,276],[69,124],[200,200]].map(([x,y],i)=>`<g data-node="${i}"><circle cx="${x}" cy="${y}" r="21"/><text x="${x}" y="${y+5}" text-anchor="middle">0${i+1}</text></g>`).join('')}</svg>
  <p class="micro">Sukkur IBA · Project notebook</p></div>
  <div class="notes">${notebook.map(([id,name,course,problem,practice],i)=>`<details id="${id}" name="notebook" ${i?'':'open'}><summary><small>0${i+1} / ${course}</small>${name}</summary><p>${problem}</p><p>${practice}</p>${id==='layouts'?'<a class="under" href="#drawing">Try the interactive model</a>':''}</details>`).join('')}</div></section>`;
export const skills=`<section class="wrap split cosmos">
  <div><h1>Skill universe</h1><p class="lead">Pick a point to see where I’ve used a tool. Follow the link to try the work.</p>
  <div class="chosen" aria-live="polite"><h2 id="skill-name">Java</h2><a class="under" id="example" href="projects.html#chess">Chess rules and legal moves</a></div>
  <p><a href="#toolkit" class="under">Browse the full toolkit</a></p></div>
  <div><div class="orb" aria-label="Interactive skills" role="group"><canvas aria-hidden="true"></canvas>
  ${skillsInOrbit.map(([n,desc,href],i)=>`<a href="${href}" data-description="${desc}" class="satellite" ${i===0?'aria-current="true"':''}>${n}</a>`).join('')}</div>
  <div class="orbit-controls js-only"><button id="turn">Rotate</button><button id="shuffle">Shuffle</button><button id="reset">Reset</button></div>
  <p class="small js-only">Drag sideways to rotate, or use the arrow keys.</p></div></section>
  <section class="wrap section two-col" id="toolkit"><h2>My toolkit</h2><div class="timeline">${fields.map(([name,list])=>`<article><h3>${name}</h3><p>${list}</p></article>`).join('')}</div></section>`;
export const lab=`<section class="wrap opening"><h1>Security Lab</h1><p class="lead">What should a sign-in screen do when failed attempts keep coming? Step through a fictional event log and watch the defences respond.</p></section>
<section class="wrap console-lab">
  <div class="monitor">
    <p class="micro">Local simulation · Sign-in policy</p>
    <h2 id="policy" role="status">Ready</h2>
    <div class="lab-events" aria-hidden="true">${'<i></i>'.repeat(15)}</div>
    <dl class="counts"><div><dt>Failed</dt><dd id="failures">0</dd></div><div><dt>Limited</dt><dd id="limited">0</dd></div><div><dt>Elapsed</dt><dd id="elapsed">0s</dd></div></dl>
    <div class="actions js-only"><button class="button" id="play">Play timeline</button><button class="button outline" id="step">Step</button><button class="under" id="restart">Reset</button></div>
    <noscript>Five failures in ten seconds trigger a rate limit. Ten accepted failures lock the account.</noscript>
  </div>
  <div><div class="flex"><h3>Event log</h3><button id="empty" class="under js-only">Clear log</button></div>
  <ol id="events" tabindex="0" aria-label="Simulated sign-in log"><li>Ready to replay 15 sample events.</li></ol>
  <p class="small">No credentials, network requests or real accounts are involved. Each step represents one simulated second.</p></div>
</section>
<section class="wrap two-col section"><h2>Reading the signals</h2><div><p>This example counts up to five failures in a rolling ten-second window. Additional events in that window are rate limited. Once ten failures have been counted across windows, the account locks.</p><p>The log also shows the increasing delay a service could recommend after each failure. The playback speed stays constant so you can compare events.</p></div></section>
<section class="wrap two-col section" id="layers"><h2>Attack surface by layer</h2><div><p>Here’s how I review a web application. The diagram groups the checks by layer, from the first screen through to service performance.</p>
<div class="notes layers">${[['Interface','Can someone recover from an error without losing their work? Does the message reveal private information?'],['Client logic','Does the server repeat the important checks the browser makes?'],['API','Does the service verify the caller’s permission for each requested record?'],['Security controls','Are sign-in failures logged without recording passwords?'],['Performance','What happens to the rest of the application when one operation gets busy?']].map(([n,t],i)=>`<details ${i?'':'open'}><summary>${n}</summary><p>${t}</p></details>`).join('')}</div></div></section>`;
