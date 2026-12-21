export const records = [
 ['hospital','15 June – 25 July 2026 · Sukkur','Dr. Ziauddin Hospital','IT and Network Support Intern','I helped set up workstations, troubleshoot network equipment and support hospital software. The work took me from individual computers to the database connections those computers relied on.'],
 ['pearls','Cohort 8.0 · Remote','10Pearls','MERN Stack Developer Intern','I worked with MongoDB, Express, React and Node.js. I practised connecting interfaces to REST APIs, debugging requests and working on database operations with a team.'],
 ['practice','Ongoing · Remote','Freelance development','Software Developer','I work with clients from the first brief through deployment and maintenance. I build desktop software and cross-platform mobile apps, including Flutter apps that use APIs and state management.'],
 ['volunteer','Community','Amn Bethak','IT Awareness Volunteer','I led technology workshops for more than 50 participants.']
];
const certificates = [
  ['Design Prompts for Everyday Work Tasks','BXKGWQGNW0UQ','95.83'],
  ['Start Writing Prompts like a Pro','KI1RP96S4HX8','83.33'],
  ['IT Security: Defense against the Digital Dark Arts','JSNKI6JS93WI','96.06'],
  ['Operating Systems and You: Becoming a Power User','ZRIKN98R5HZ5','95.83'],
  ['Introduction to Generative AI','AZ13J6NAQW82','100','Google Cloud'],
  ['System Administration and IT Infrastructure Services','2SFQTD64CQ0O','92.13'],
  ['The Bits and Bytes of Computer Networking','2VAZH1LJ3EXW','97.10'],
  ['Accelerate Your Job Search with AI','8JWYP1O7FPF9','100'],
  ['Speed Up Data Analysis and Presentation Building','L0KDI7R1OBWR','100'],
  ['Technical Support Fundamentals','DFGM6VSNXLS1','95.75']
];
export const awards=[
  ['SEEF Merit Scholar','Top 5% of my class at Sukkur IBA University.'],
  ['Prime Minister’s National Laptop Scheme','Merit recipient'],
  ['C++ programming competition','First place']
];
export const training=[
  ['Pak Angels','Agentic AI training','Agentic AI training · October 2026'],
  ['PITP · Government of Sindh','Mobile App Development, Cyber Security &amp; Ethical Hacking','Mobile App Development · Phase 1, Batch 2 · Completed<br>Cyber Security &amp; Ethical Hacking · Phase 2, Batch 1 · Completed'],
  ['Google &amp; Coursera','Google IT Support Professional Certificate, Google Prompting Essentials'],
  ['DataCamp','Introduction to Python, Introduction to Statistics in Python','Introduction to Python · 22 July 2024<br>Introduction to Statistics in Python · 2 October 2025']
];
const verification=`<ul class="verify">${certificates.map(([title,code,grade,org='Google'])=>`<li><a href="https://coursera.org/verify/${code}">${title}</a><small>${org} · ${grade}%</small></li>`).join('')}</ul>`;
export const experience=`<section class="wrap opening"><h1>Experience</h1><p class="lead">From a hospital workstation in Sukkur to a remote software team, I’ve worked on the connections people rely on to get through a day.</p>
  <nav class="inline-links" aria-label="Experience sections"><a href="#hospital">Work</a><a href="#certificates">Training &amp; certificates</a><a href="#awards">Recognition</a></nav></section>
  <section class="wrap career"><h2 class="sr">Work and service</h2>
    ${records.map(([id,period,org,role,detail])=>`<article id="${id}"><p class="micro">${period}</p><div><h3>${org}</h3><strong>${role}</strong><p>${detail}</p></div></article>`).join('')}
  </section>
  <section class="wrap section two-col" id="certificates">
    <h2>Training &amp; certificates</h2>
    <div class="timeline">
      ${training.map(([org,short,full])=>`<article><h3>${org}</h3><p>${full||short}</p>${org==='Google &amp; Coursera'?verification:''}</article>`).join('')}
    </div>
  </section>
  <section class="wrap section two-col" id="awards"><h2>Recognition</h2>
    <div class="timeline">${awards.map(([name,result])=>`<article><h3>${name}</h3><p>${result}</p></article>`).join('')}</div>
  </section>`;
