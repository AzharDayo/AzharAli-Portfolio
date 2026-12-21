// These are portfolio-specific illustrations. No application or message ever leaves the tab.
export const portal = `<div class="portal-top flex"><span>Job portal</span><span>Local demo</span></div>
<div class="portal-body">
  <div class="switch js-only" role="group" aria-label="View the demo as">
    <button aria-pressed="true" data-flow="candidate">Candidate</button><button aria-pressed="false" data-flow="employer">Employer</button>
  </div>
  <div class="vacancy">
    <svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v14H3ZM8 7V3h8v4M3 11q9 6 18 0M12 13v3"/></svg>
    <div><strong>Frontend developer</strong><p>Sample role · Remote</p></div>
  </div>
  <ol id="flow" aria-label="Application progress"><li>Open</li><li>Applied</li><li>Review</li><li>Shortlist</li></ol>
  <p id="flow-status" role="status">The role is open. Apply with a sample profile.</p>
  <div class="actions js-only"><button class="button" id="apply">Try applying</button><button class="under" id="start-again">Reset</button></div>
  <noscript>After a candidate applies, the employer can review the application and shortlist the candidate.</noscript>
</div>`;

export const conversation = `<div class="chat-preview">
  <div class="chat-header"><span class="avatar" aria-hidden="true">A</span><div><strong>Project chat</strong><p>Sample conversation</p></div>
    <svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20V18m5 2v-6m5 6V9m5 11V4"/></svg>
  </div>
  <div class="thread">
    <p class="incoming" data-seq="1">Yes, I can see it now.<time>10:02</time></p>
    <p class="outgoing" data-seq="0">Did the file arrive?<time>10:01</time></p>
    <p class="outgoing" data-seq="2">Great. Check the last page.<time>10:03</time></p>
    <p class="incoming" data-seq="3">Found the plans. Thanks!<time>10:04</time></p>
  </div>
  <div class="chat-footer"><p role="status" id="delivery">Arrival order · The reply came first.</p>
  <button class="button js-only" id="order" aria-pressed="false">Sort by sent time</button></div>
</div>`;

// Draw the pieces explicitly so their shapes do not depend on platform chess fonts.
const king = `<path d="M24 3v12m-5-8h10M12 31C3 18 10 12 17 16q4 2 7 8 3-6 7-8c7-4 14 2 5 15l-2 6H14Z"/><path d="M12 32q12-5 24 0m-23 4h22l4 6H9Z"/>`;
const queen = `<path d="m7 14 11 8 6-14 6 14 11-8-6 18H13Z"/><circle cx="6" cy="12" r="3"/><circle cx="24" cy="7" r="3"/><circle cx="42" cy="12" r="3"/><path d="M13 31h22v5H13Zm0 5h22l4 6H9Z"/>`;
function piece(id,x,y,shape){
 return `<svg viewBox="0 0 48 48" x="${x}" y="${y}" width="1" height="1" id="${id}">${shape}</svg>`;
}
const candidateMoves=['a3','b3','c3','d3','e3','f3','h3','g1','g2','g4','g5','g6','g7','g8','h2','h4','f2','e1','f4','e5','d6','c7','b8'];
export const puzzle=`<div class="match">
  <div class="flex"><p class="micro">White to move</p><button class="under js-only" id="rewind">Reset board</button></div>
  <h3>Mate in one</h3>
  <p class="keyboard-note">Use the arrow keys to cycle through moves and Enter to play.</p><p id="instruction">Move the queen from g3 to a marked square.</p>
  <div class="board-field">
    <svg class="position" aria-hidden="true" viewBox="0 0 8 8">
      <defs><pattern id="checks" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#edd9ae"/><path d="M1 0h1v1H1zM0 1h1v1H0z" fill="#885841"/></pattern></defs>
      <rect width="8" height="8" fill="url(#checks)"/>
      <g class="white-piece">${piece('white-king',5,2,king)}${piece('queen',6,5,queen)}</g>
      <g class="black-piece">${piece('black-king',7,0,king)}</g>
    </svg>
    <div class="chess-targets" role="group" aria-label="White king f6, queen g3. Black king h8. Use arrow keys to cycle through destinations. Press Enter to play.">
    ${candidateMoves.map(s=>`<button data-square="${s}" class="js-only" aria-label="Queen to ${s}" aria-pressed="false"></button>`).join('')}
    </div>
    <div class="ranks" aria-hidden="true">${[...'87654321'].map(r=>'<span>'+r+'</span>').join('')}</div>
    <div class="files" aria-hidden="true">${[...'abcdefgh'].map(r=>'<span>'+r+'</span>').join('')}</div>
  </div>
  <p role="status" id="verdict">Find a check that leaves the king no escape.</p>
  <details><summary>Give me a hint</summary><p>Use the white king on f6 to protect the queen as she moves next to the black king.</p></details>
  <noscript>The solution is Qg7. The king on f6 protects the queen, which covers h8, g8 and h7.</noscript>
</div>`;
