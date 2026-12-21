// Run with "node src/build.mjs" from the repository root. Output is static.
import {writeFileSync} from 'node:fs';
import {chapters, body, links, icon, email, cv} from './chapters.mjs';
import {crossing} from './crossing.mjs';
const domain = 'https://azharalidayo.me/';
const number = n => String(n+1).padStart(2,'0');
const url = n => chapters[n].id + '.html';
const canonical = n => domain + (n ? url(n) : '');
const social = `<div class="social">
  <a href="${links.github}" aria-label="Azhar Ali on GitHub">${icon('github')}</a>
  <a href="${links.linkedin}" aria-label="Azhar Ali on LinkedIn">${icon('linkedin')}</a>
  <a href="mailto:${email}" aria-label="Email Azhar Ali">${icon('envelope')}</a>
</div>`;
const brand = `<a class="brand" href="index.html" aria-label="Azhar Ali home"><svg viewBox="0 0 58 44" width="53" height="42" aria-hidden="true">
  <path d="M6 36 23 6l14 30h-7l-8-19-10 19Zm26-13 8-14 14 27h-7l-8-17-5 9Z" fill="currentColor"/>
  <path d="M2 34Q23 33 48 8" fill="none" stroke="var(--accent)" stroke-width="2.3"/><circle cx="50" cy="6" r="3" fill="var(--accent)"/></svg></a>`;
const settings = `<div class="preferences">
  <button type="button" data-motion>Pause motion</button>
  <button type="button" data-tour>Guided tour</button>
  <button type="button" data-state>System state</button>
  <button type="button" data-terminal>Terminal <kbd>/</kbd></button>
</div>`;
const close = '<button class="close" type="button" aria-label="Close dialog" data-close>×</button>';
const pageLinks = (items,active,detail=false) => items.map(i=>`<a href="${url(i)}"${active===i?' aria-current="page"':''}>${detail?'<span>'+number(i)+'</span>':''}${chapters[i].name}</a>`).join('\n');
const all = chapters.map((_,i)=>i);
function dialogs(i) {
  return `<dialog id="menu" aria-labelledby="menu-title">
    <div class="toolbar"><h2 class="micro" id="menu-title">Eight chapters</h2>${close}</div>
    <nav aria-label="All chapters" class="chapter-links">${pageLinks(all,i,true)}</nav>
    <div class="flex"><a class="button outline" href="${cv}" download>Download résumé</a>${social}</div>
    ${settings}
  </dialog>
  <dialog id="terminal" aria-labelledby="term-title">
    <div class="toolbar"><h2 class="micro" id="term-title">azhar@portfolio ~</h2>${close}</div>
    <div class="languages" role="group" aria-label="Terminal language">
      <button data-language="en" aria-pressed="true">English</button>
      <button data-language="ur" lang="ur" dir="rtl" aria-pressed="false">اردو</button>
      <button data-language="sd" lang="sd" dir="rtl" aria-pressed="false">سنڌي</button>
    </div>
    <div id="log" role="log" aria-label="Command history"></div>
    <form id="command"><label for="cmd">azhar ~ $</label> <input id="cmd" dir="auto" aria-label="Terminal command" autocomplete="off" spellcheck="false" maxlength="80" autocapitalize="none" enterkeyhint="go"><button>Run</button></form>
    <div class="shortcuts">${['help','whoami','projects','skills','contact','clear'].map(c=>'<button data-cmd="'+c+'">'+c+'</button>').join('')}</div>
  </dialog>
  <dialog id="guide" aria-labelledby="guide-title">
    <div class="toolbar"><h2 class="micro" id="guide-title">Guided tour</h2>${close}</div>
    <div id="tour-copy" aria-live="polite"></div>
    <div class="flex"><button class="button outline" id="prev-stop">Previous</button><button class="button" id="next-stop">Next</button></div>
  </dialog>
  <dialog id="state" aria-labelledby="state-title">
    <div class="toolbar"><h2 class="micro" id="state-title">System state</h2>${close}</div>
    <dl id="readings"></dl><p class="small">Local readings from this tab. Nothing here leaves your browser.</p>
  </dialog>`;
}
for(const [i,c] of chapters.entries()){
  const next=(i+1)%chapters.length;
  const title=i?c.name+' · Azhar Ali':'Azhar Ali · Software Developer in Sukkur, Pakistan';
  const desc=c.description;
  const json={'@context':'https://schema.org','@type':'ProfilePage',url:canonical(i),name:title,description:desc,mainEntity:{'@type':'Person',name:'Azhar Ali',url:domain,jobTitle:'Software Developer',knowsLanguage:['English','Urdu','Sindhi'],email:'mailto:'+email,sameAs:Object.values(links),image:domain+'images/profile-placeholder.jpg'}};
  const html=`<!doctype html>
<html lang="en" data-sky="night">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="author" content="Azhar Ali">
  <meta name="theme-color" content="#061b22">
  <meta name="color-scheme" content="dark light">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://formsubmit.co; form-action 'self' https://formsubmit.co; base-uri 'self'; object-src 'none'">
  <link rel="canonical" href="${canonical(i)}">
  <link rel="icon" href="images/favicon-32.png">
  <link rel="apple-touch-icon" href="images/apple-touch-icon.png">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical(i)}">
  <meta property="og:image" content="${domain}images/indus-night.webp">
  <meta property="og:image:alt" content="A train crosses the Indus at Sukkur by moonlight.">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(json)}</script>
  <link rel="preload" href="fonts/fraunces.woff" as="font" type="font/woff" crossorigin>
  <script src="js/preferences.js"></script>
  <link rel="stylesheet" href="css/style.css">
  ${i?'<link rel="stylesheet" href="css/chapters.css">':'<link rel="stylesheet" href="css/background.css">'}
  ${[2,3].includes(i)?'<link rel="stylesheet" href="css/studio.css">':''}
  <script src="js/main.js" defer></script>
  ${i===3?'<script src="js/plan.js" defer></script>':''}
  ${[0,4,7].includes(i)?'<script src="js/sky.js" defer></script>':''}
  ${[2,3,4,5,7].includes(i)?'<script src="js/exhibits.js" defer></script>':''}
</head>
<body class="page-${c.id}" id="top">
  <a class="skip" href="#main">Skip to content</a>
  <header class="mast">
    ${brand}
    <nav class="primary" aria-label="Main">${pageLinks([0,1],i)}<a class="education-link" href="${i?'index.html':''}#education">Education</a>${pageLinks([2,4,7],i)}</nav>
    <div class="tools">
      <a class="compact-link" href="${i===2?'contact':'projects'}.html">${i===2?'Contact':'Projects'}</a>
      <button class="theme js-only" data-theme aria-label="Switch to daylight" title="Switch to daylight">
        <svg class="day-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.3"/><path d="M12 1v2.5m0 17V23M1 12h2.5m17 0H23M4.2 4.2 6 6m12 12 1.8 1.8m0-15.6L18 6M6 18l-1.8 1.8"/></svg>
        <svg class="night-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14A9.3 9.3 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z"/></svg>
      </button>
      <a class="menu-open" href="#chapters" data-menu>Menu <span aria-hidden="true"></span></a>
    </div>
    <span aria-hidden="true" class="distance"></span>
  </header>
  <main id="main">
    ${i?`<div class="wrap chapter-label"><a href="#chapters" data-menu>Chapter ${number(i)} / 08</a><span>${c.name}</span></div>`:''}
    ${body(c.id,social)}
  </main>
  <footer class="wrap">
    <div class="next"><div><p class="micro">${next?'Next chapter · '+number(next):'Back to the river'}</p>
      <a href="${url(next)}">${chapters[next].name}</a></div><a class="to-top" href="#top" aria-label="Back to top">${icon('chevron-up')}</a>
    </div>
    ${crossing}
    <nav id="chapters" aria-label="Footer">${pageLinks(all,i)}</nav>
    <div class="foot"><span>© <span id="year">2026</span> Azhar Ali</span><a href="${cv}" download>Download résumé</a>${social}</div>
  </footer>
  ${dialogs(i)}
</body>
</html>\n`;
  writeFileSync(url(i),html.replace(/[ \t]+$/gm,''));
}
writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+all.map(n=>'  <url><loc>'+canonical(n)+'</loc></url>').join('\n')+'\n</urlset>\n');
