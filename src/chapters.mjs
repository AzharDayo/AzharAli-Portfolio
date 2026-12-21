import {degreeLine,educationEntries,background,credentials} from './background.mjs';
import {desk} from './desk.mjs';
import {projects,academic,skills,lab} from './work.mjs';
import {experience} from './experience.mjs';
export const chapters = [
  ['index','Home','Azhar Ali is a software developer and computer science student in Sukkur, Pakistan. Explore his apps, AI experiments and interactive security lab.'],
  ['about','About','Meet Azhar Ali, a BS Computer Science student at Sukkur IBA University, and read about his approach to software and research.'],
  ['projects','Projects','Try interactive demonstrations of OSCAR AI, job search, real-time messaging and a Java chess project by Azhar Ali.'],
  ['academic','Academic work','Seven coursework projects, from an Urdu command shell and a 2D layout editor to databases and simulated networks.'],
  ['skills','Skills','Explore Azhar Ali’s programming languages, tools and computer science coursework in an interactive 3D skill map.'],
  ['security-lab','Security Lab','Step through a simulated login timeline to see rate limiting, progressive delays, logging and account lockout in action.'],
  ['experience','Experience','Internships at Dr. Ziauddin Hospital and 10Pearls, freelance work, community workshops, training, certificates and academic awards.'],
  ['contact','Contact','Contact Azhar Ali about software projects, internships, research and remote collaborations.']
].map(([id,name,description])=>({id,name,description}));
export const links={github:'https://github.com/AzharDayo',linkedin:'https://www.linkedin.com/in/azhar-ali-994242330'};
export const email='azharalidayo10@gmail.com';
export const cv='assets/documents/Resume%28CV%29.pdf';
export const icon=id=>`<svg class="icon" aria-hidden="true"><use href="images/icons.svg#icon-${id}"></use></svg>`;
const location = `<div class="location"><svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>Sukkur, Pakistan <time data-clock></time></div>`;
const terminal = `<button class="launch js-only" data-terminal><svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 5 7 7-7 7m9-1h7"/></svg>Open terminal <kbd>/</kbd></button>`;
const home = social=>`<section class="hero" id="home" aria-labelledby="name">
    <div class="river" aria-hidden="true"></div><canvas class="sky" aria-hidden="true"></canvas>
    <div class="intro">
      <p class="availability"><span></span>Available for internships &amp; freelance work</p>
      <h1 id="name">Azhar Ali<span class="cursor" aria-hidden="true"></span></h1>
      <p class="role">Software Developer</p>
      ${degreeLine}
      <div class="actions"><a class="button" href="projects.html"><svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19V5a1 1 0 0 1 1-1h5l3 3h8a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm0-9h18"/></svg>View projects</a>${terminal}</div>
    </div>
    <div class="horizon">
      ${location}
      <a class="scroll" href="#education"><span class="mouse" aria-hidden="true"></span>Education &amp; experience</a>
      ${social}
    </div>
  </section>
  ${background(cv)}
  ${desk}
  ${credentials}
  <section class="wrap story">
    <div><p class="micro">Along the Indus</p><h2>From Sukkur,<br>in three languages.</h2></div>
    <div><p>I speak Sindhi, Urdu and English. Most of the computers I’ve used expect commands in English. So, for my operating systems course, I worked on a shell that understands Urdu.</p>
    <p>That’s one of my favourite ways into a project. Start with something we take for granted, then see what happens when it changes.</p>
    <p class="terminal-note">Try a little of that idea here. My portfolio terminal accepts commands in all three languages.</p>
    <div class="actions"><button class="button js-only" data-terminal data-start="ur">Try it in Urdu</button><a class="under" href="academic.html#masoom">Explore Masoom Shell</a></div></div>
  </section>
  <section class="wrap itinerary">
    <div class="route-heading"><p class="micro">Chapter guide</p><h2>Where to next?</h2>
    <p>Follow the train through all eight chapters, or skip ahead to what interests you.</p></div>
    <div class="routes">${chapters.slice(1).map(({id,name},i)=>`<a href="${id}.html"><span>0${i+2}</span><strong>${name}</strong><small>${['My path to computer science','Try the demos','Seven university projects','Rotate the skill map','Test login defences','Work and recognition','Start a conversation'][i]}</small></a>`).join('')}</div>
  </section>`;
const about=`<section id="profile" class="wrap portrait split">
  <div><h1>I’m Azhar.</h1>
  <p class="lead">I study computer science at Sukkur IBA University’s Khairpur campus. My focus is cybersecurity, data science and machine learning. I work in English, Urdu and Sindhi.</p>
  <p>In a messaging app, two people can disagree about which message came first. In a coding assistant, a result of zero can be mistaken for a missing answer. Those small details are where I like to spend time.</p>
  <p>I build desktop tools, mobile apps and websites. I’ve also worked on an Urdu command shell and a local AI coding assistant. Working with clients has taught me to ask what a person needs to do before deciding what belongs on the screen.</p>
  <div class="actions"><a class="button" href="${cv}" download>Download résumé</a><a class="under" href="experience.html">Work history</a></div></div>
  <figure><img src="images/profile-placeholder.webp" width="512" height="512" alt="Azhar Ali in a grey suit"><figcaption>${location}</figcaption></figure>
  </section>
  <section id="education-achievements" class="wrap section two-col">
    <h2>Education</h2><div class="timeline">${educationEntries}</div>
  </section>
  <section class="wrap section two-col"><h2>What I want to study next</h2><div>
    <p class="lead">I’m looking for a research-focused master’s in computer science. One question I’d like to explore is how a coding agent can show someone enough evidence to decide whether to trust a change.</p>
    <p>My interests include machine learning, intelligent agents, software engineering, networks, security and databases. My academic instruction is in English, and I can provide an English proficiency certificate.</p>
    <a class="under" href="projects.html#oscar">See how I tested OSCAR AI</a>
  </div></section>`;
const contact=`<section class="wrap correspondence split" id="contact">
  <div>
    <h1>Write to me.</h1>
    <p class="lead">Tell me what you’re building, where you’re stuck, or what you’d like to research together.</p>
    <p>I’m open to internships and freelance projects, including remote work worldwide. You can write in English, Urdu or Sindhi.</p>
    <a class="address" href="mailto:${email}">${email}</a>
    <div class="network"><a class="under" href="${links.linkedin}">LinkedIn</a><a class="under" href="${links.github}">GitHub</a><a class="under" href="${cv}" download>Résumé</a></div>
    ${location}
  </div>
  <form class="letter" id="contact-form" action="https://formsubmit.co/${email}" method="post">
    <label>Your name<input name="name" required autocomplete="name" maxlength="120"></label>
    <label>Your email<input name="email" required type="email" autocomplete="email" maxlength="254"></label>
    <label>Subject<input name="subject" required maxlength="180"></label>
    <label>Message<textarea name="message" rows="4" maxlength="5000" required></textarea></label>
    <input name="_honey" hidden tabindex="-1" autocomplete="off" aria-label="Leave this blank">
    <input type="hidden" name="_subject" value="New portfolio message">
    <input type="hidden" name="_template" value="table">
    <details class="encoding js-only"><summary>Try the Base64 demo</summary><p>Preview your message as Base64. This changes the representation only. It doesn’t encrypt or change what you send.</p><output id="encoded"></output></details>
    <p class="small">FormSubmit forwards your message to my email.</p>
    <button class="button" type="submit">Send message</button>
    <p id="form-status" role="status"></p>
  </form>
</section>
<div class="return-river" role="img" aria-label="A train crossing the Indus at Sukkur"><canvas class="sky" aria-hidden="true"></canvas></div>`;
export function body(id,social){
 return {index:home(social),about,projects,academic,skills,'security-lab':lab,experience,contact}[id];
}
