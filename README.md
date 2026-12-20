# Azhar Ali · Along the Indus

Eight static HTML pages tell the story of my work in software, AI and security. Open the menu for the chapter index, guided tour, motion settings and page diagnostics. The slash key opens a local command navigator with English, Urdu and Sindhi controls. The sun switches the scene to morning.

## Running and editing

Run `python3 -m http.server 8000` at the repository root and open [the homepage](http://localhost:8000). Hosting needs only static files. There are no runtime packages or CDN dependencies.

To change the copy, edit the modules under `src/` and run `node src/build.mjs` with Node 18 or later. Commit the regenerated pages and sitemap with the sources. CSS and client JS are served as written.

| File | Role |
| --- | --- |
| src/build.mjs | Metadata, navigation, dialogs, footer and sitemap |
| src/chapters.mjs | Chapter order and the Home, About and Contact pages |
| src/work.mjs | Projects, Academic Work, Skills and Security Lab |
| src/background.mjs | Degree and CGPA on arrival, visible education, experience, skills, awards and training |
| src/desk.mjs | Illustrated project index and hotspot destinations |
| src/demos.mjs | Project simulations, board and chess pieces |
| src/experience.mjs | Timeline, training, verification links and awards |
| src/crossing.mjs | Train adapted from the GitHub profile banner |
| js/preferences.js and js/main.js | Theme, reduced motion, navigation and site tools |
| js/sky.js | Camera projection, star field and the interactive skill globe |
| js/plan.js | On-demand orthographic model and camera, wall movement and floor areas |
| css/studio.css | Demo layouts and interactive controls |
| js/exhibits.js | Project demonstrations, defensive timeline and contact form |
| assets/documents/Resume(CV).pdf | Public one-page résumé assembled for this site |

## Checks

Run `node tests/links.mjs` to verify local destinations, anchors, static asset references and metadata. To run the browser checks, serve the repository as above and visit `/tests/check.html`. The page runs 12 widths against each of the eight pages. It simulates both provider outcomes in a local frame. It never calls the mail provider. The visual comparison tool lives at `/tests/review.html?w=390&h=844&pages=0,4,2`.

## Content and deployment

The five public page names remain index, projects, skills, security-lab and contact. About, academic and experience have their own URLs. The former single-page links from GitHub redirect to their chapters. The portfolio uses the public content of azharalidayo.me and the AzharDayo GitHub profile. The project examples are small interactive explanations. The chess puzzle is a single endgame position. The pruning comparison is a mathematical model. The interactive desk, furnished cutaway and multilingual site navigator are portfolio adaptations. The original shell project accepts Urdu. The OSCAR example replays fixed logic locally and never runs code from visitor input. The security timeline replays fictional events, entirely on-device.

The artwork depicts imaginary views of Sukkur. The portrait and icon sprite come from the portfolio repository. The fonts are local subsets of Fraunces, Poppins DM Mono and Noto Naskh Arabic. Their OFL files are under fonts/. The icon sprite includes its Font Awesome license notice.

The production domain is [azharalidayo.me](https://azharalidayo.me/). Verify the active hosting project, publishing branch and root before releasing, since the website observed during the redesign differed from the original GitHub branches. Preserve the CNAME and any provider verification files. If using a separate public directory, copy the eight HTML files, css, js, images, fonts, assets, .well-known, robots.txt and sitemap.xml. Exclude tests and src.

The contact form sends to the existing FormSubmit address on explicit submission. Delivery depends on the owner having activated forwarding. Assignment of a success state requires a positive response from the provider. The optional Base64 view only changes a local preview.
