# Portfolio

Morgane Simon-Provo's portfolio: a light, typography-led single page.
Giant-name hero with the portrait set into it, filterable project grid with a detail view,
about, experience and contact. Plain HTML, CSS and ES modules: no framework, no build step.

The previous 3D version (silver spine and helix of panels) is kept, unchanged and runnable, in `archive/3d/`.

## Run locally
Double-click **`start.command`** (serves the folder with caching off and opens the browser),
or run `python3 -m http.server 8000` and open http://localhost:8000.
Opening `index.html` directly does not work: browsers block ES modules on `file://`.

## English / French / Spanish
The page is in English, French or Spanish. Send a direct link to one version:
- English: `https://morganespb.github.io/?lang=en`
- French: `https://morganespb.github.io/?lang=fr`
- Spanish: `https://morganespb.github.io/?lang=es`

Without `?lang=`, visitors get their last choice, else their browser's language. The EN / FR / ES switch is in the header.
- **Page text** (hero, about, contact, labels): all three languages are in `src/i18n.js`.
  In `index.html`, elements carry `data-i18n="key"`; the English there is only the fallback.
- **Projects, groups and jobs:** English in `src/data/projects.js`, French in `src/data/projects.fr.js`, Spanish in `src/data/projects.es.js` (matched by `id`).
  A missing translated field shows the English, so nothing breaks while you translate.
- French text uses non-breaking spaces before `: ; ? !` and inside numbers like `30 jours` (typed as `\u00a0`), so lines never break there.

## The assistant ("Ask me anything")
A small chat in the corner that answers questions about availability, skills, tools, languages, jobs and projects,
in English, French and Spanish. It doesn't use AI or a server: `src/assistant/brain.js` recognises the question and builds the
answer from the site's own data, so it can't invent anything.
- **Teach it:** add skills and aliases in `src/data/profile.js`. Add a `note` to any skill (how and where you used it,
  a version…) and the assistant includes it in its answer. The About skills block is built from the same file.
- **The window:** `src/components/assistant.js` and `styles/components/assistant.css`.
- **Upgrading to real AI later:** keep `answer(question)` returning `{ text, list, actions }` and swap its insides for a
  call to a small server (Cloudflare Worker) that holds the Claude API key. The window won't need to change.

## Edit content
- **Projects, experience and education:** `src/data/projects.js` (`PROJECTS`, `EXPERIENCE`, `EARLIER`, `EDUCATION`). The page renders from it.
  Each project has a `group` (Algorithms, Systems, Graphics, Other school projects, Personal projects: see `GROUPS`),
  an `origin` (`school` = 42 Paris, or `personal`) and `ai` (`true` = AI-assisted, `false` = written by hand,
  `null` = not stated yet, so no tag is shown). Within a group, the order in the file is the order on the page.
  `featured: true` (one project) shows it large at the top of the work section, with its `wide` picture.
- **Project pictures:** a real screenshot goes in `assets/` and in the project's `img`. Projects without one use a
  generated black-and-white cover from `assets/covers/`; edit and rerun `python3 tools/make-covers.py` to change them.
- **Text** (hero, about, contact): directly in `index.html`.
- **Colours, fonts, spacing:** `styles/base/tokens.css`.
- **CV:** `assets/Morgane_Simon-Provo_Resume.pdf`. To update it, replace that file (same name); the “Download CV” button in About only shows while the file exists.
- **Portrait:** `assets/portrait.png`, a transparent cut-out shown in colour on a grey studio tile.
  If it's missing, the tile shows a monogram instead.

## Structure
```
index.html                    all markup, section by section
assets/                       images (screenshots, portrait, favicon)
styles/
  main.css                    imports everything below, in cascade order
  base/                       tokens · reset · typography · layout (sections, reveal-on-scroll)
  components/                 button · status · portrait · header · menu · project-card · project-dialog
  sections/                   hero (+ marquee) · work · about · experience · contact · footer
src/
  main.js                     entry: translates the page, renders the data sections, wires the components
  i18n.js                     English / French / Spanish: language choice, page strings, the EN / FR / ES switch
  data/projects.js            content (English)
  data/projects.fr.js         French texts for it
  data/projects.es.js         Spanish texts for it
  data/profile.js             skills, spoken languages, contact details (About skills block + assistant)
  assistant/brain.js          the assistant's answers (no AI: reads the data files)
  lib/dom.js                  $, $$ and h() (builds elements without innerHTML)
  components/                 one behaviour per file
    clock.js                  live local time in the header and menu
    fit-text.js               sizes the hero name to fill the width exactly
    cv-link.js                shows “Download CV” only when the resume PDF exists
    menu.js                   overlay menu (<dialog>)
    project-card.js           a card in the grid
    project-media.js          screenshot or name-in-type tile
    project-dialog.js         project detail sheet, ← → to browse
    contact-form.js           opens the mail app with the message filled in
    copy-button.js            copy the email address
    portrait.js               falls back to the monogram if the photo fails
    reveal.js                 fade sections in on scroll
  sections/
    work.js                   category filters + grid
    experience.js             experience rows
tools/make-covers.py          draws the project covers in assets/covers/ (not needed on the live site)
archive/3d/                   the previous 3D version
```

## Deploy
Copy the folder to the root of `morganespb.github.io` (leave out `archive/`, `tools/` and the `IMG_*.PNG`
reference screenshots if you like), keep `.nojekyll`, push. When you change CSS or JS,
bump the `?v=` numbers in `index.html` so visitors get the new files.
