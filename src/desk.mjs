// Each point sits on an object in the illustration and leads straight to a demo.
const objects = [
  ['projects.html#oscar','OSCAR AI','Find the bug that turned zero into an empty answer.','laptop'],
  ['projects.html#chess','Chess in Java','Can you find checkmate in one move?','board'],
  ['academic.html#drawing','2D Architecture Designer','Move a wall and watch both rooms change.','book']
];
export const desk = `<section class="wrap desk" id="journey" aria-labelledby="desk-title">
  <div class="desk-heading">
    <p class="micro">Selected work</p><h2 id="desk-title">On my desk.</h2>
    <p>Pick an object to try a project.</p>
  </div>
  <figure class="desk-scene">
    <img src="images/desk.webp" loading="lazy" decoding="async" width="764" height="508" alt="An open laptop, a chessboard and a stack of notebooks by a window overlooking the Indus.">
    ${objects.map(([url,name,,object],i)=>`<a class="pin ${object}" href="${url}" data-item="${i}" aria-label="Try ${name}">0${i+1}</a>`).join('')}
  </figure>
  <div class="desk-list">
    ${objects.map(([url,name,description],i)=>`<a class="desk-link" href="${url}" data-item="${i}"><span>0${i+1}</span><div><h3>${name}</h3><p>${description}</p></div><svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5H6m13 0v13"/></svg></a>`).join('')}
    <a class="under" href="projects.html">See all projects</a>
  </div>
</section>`;
