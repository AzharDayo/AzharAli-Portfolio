// Keep the first screen, the visible résumé and the About chapter in sync.
import {records, awards, training} from './experience.mjs';
const university='Sukkur IBA University';
const cgpa='3.63/4.00';
const degree='BS Computer Science';
const education=[
  ['2023 – 2027 · Expected',degree,university+', Khairpur Campus'],
  ['2020 – 2023','Diploma of Associate Engineering in IT','Government Polytechnic Institute (Boys), Sukkur'],
  ['2022','Certificate in Information Technology','Saki Institute, Sukkur']
];

export const degreeLine=`<div class="degree-line">
  <svg viewBox="0 0 32 32" class="line" aria-hidden="true"><path d="M2 12 16 5l14 7-14 7ZM7 15v8q9 6 18 0v-8M29.5 12v10"/></svg>
  <div><p>${degree}<span aria-hidden="true"> · </span><span>${university}</span></p>
  <p>CGPA <strong>${cgpa}</strong> <span>through semester 6</span></p></div>
</div>`;

export const educationEntries=education.map(([period,programme,school],i)=>`<article>
  <p class="micro">${period}</p><h3>${programme}</h3><p>${school}</p>
  ${i===0?`<p class="result"><strong>CGPA ${cgpa}</strong> through semester 6</p>`:''}
</article>`).join('');

export const background=cv=>`<div class="wrap background" id="education-achievements">
  <div class="history-columns">
    <section id="education" aria-labelledby="edu-heading">
      <h2 id="edu-heading">Education</h2>
      <div class="record-list">${educationEntries}</div>
    </section>
    <section id="experience" aria-labelledby="work-heading">
      <h2 id="work-heading">Experience</h2>
      <div class="record-list">${records.map(([,period,org,role])=>`<article>
        <p class="micro">${period}</p><h3>${org}</h3><p>${role}</p>
      </article>`).join('')}</div>
    </section>
  </div>
  <section id="skills" class="strengths" aria-labelledby="skills-heading">
    <h2 id="skills-heading">Skills</h2>
    <dl>
      <div><dt>Web &amp; mobile</dt><dd>React, Next.js, Flutter, React Native, Android</dd></div>
      <div><dt>Programming</dt><dd>JavaScript, TypeScript, Python, Java, C++, Kotlin, Dart</dd></div>
      <div><dt>Backend &amp; data</dt><dd>Node.js, Express, Flask, MongoDB, MySQL, PostgreSQL</dd></div>
      <div><dt>AI &amp; security</dt><dd>Machine learning, AI agents, network security, access control</dd></div>
    </dl>
  </section>
  <div class="profile-links">
    <a class="under" href="${cv}" download>Download résumé</a>
    <a class="under" href="experience.html">Full work history</a>
    <a class="under" href="skills.html">Explore the skill map</a>
  </div>
</div>`;

export const credentials=`<div class="wrap distinctions">
  <section id="awards" aria-labelledby="awards-heading">
    <h2 id="awards-heading">Recognition</h2>
    ${awards.map(([name,outcome])=>`<article><h3>${name}</h3><p>${outcome}</p></article>`).join('')}
  </section>
  <section id="certificates" aria-labelledby="training-heading">
    <h2 id="training-heading">Training &amp; certificates</h2>
    ${training.map(([org,short])=>`<article><h3>${org}</h3><p>${short}</p></article>`).join('')}
    <a class="under" href="experience.html#certificates">Course dates and verification links</a>
  </section>
</div>`;
