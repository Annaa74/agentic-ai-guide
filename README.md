# Agentic AI Guide

A self-paced learning website with eleven chapters, full source notes, interactive diagrams, a guided roadmap, exercises, recall cards, a glossary and a research reading room. The homepage introduces the learning platform; the roadmap lives in its own journey view. The separate personal exam-preparation project is not part of this repository.

## Local development

Use Node.js 24 and npm:

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:8880>. Source files are in `dist/`; there is no development bundler. The component playground (`#designlab`) and wordmark explorations are available only in the local source preview.

## Build, verify and preview a release

```sh
npm run check
npm run preview
```

Open <http://127.0.0.1:8881>. `check` runs the functional suite against the source, creates a clean `.site/` build, repeats the suite against that production build, and checks local assets under a repository URL prefix. `.site/` is generated and ignored by Git. Only that directory is deployed. Archived layouts, research references, unused original artwork and wordmark experiments are excluded.

Tests use jsdom. They verify behavior and content, not rendered appearance, browser speech recognition or actual touchscreen gestures. Desktop/mobile visual review, keyboard navigation and real microphone permission flows require a browser.

## Build and release cycle

`.github/workflows/pages.yml` checks pull requests and pushes to `main`. It installs the lockfile dependencies, runs the full build/verification sequence, and audits production dependencies. Only a successful main-branch build can publish a Pages artifact and deploy it. Pull requests never deploy. Actions are pinned to exact commits; deployment credentials use GitHub's short-lived token, not a stored personal access token.

Each GitHub Pages deployment records the source commit and workflow run. Revert a faulty commit on `main` to rebuild and redeploy the preceding behavior. See [DEPLOYMENT.md](DEPLOYMENT.md) for initial setup and release checks.

## Learning features

- `#roadmap`: four milestones through eleven chapters, completion and next-step previews.
- `#library`: searchable chapters with understand, visualize, apply and recall stages.
- `#visual`: connected concepts and chapter diagrams.
- `#glossary`: terms, examples, aliases and chapter links.
- `#research`: papers, articles and technical documentation.
- `#revision`, `#activities`, `#practice`: recall cards, worked exercises and written practice.
- `#progress`: progress, backup export/import and reset.
- `#newsletter`: a sample reading edition and optional email-only subscription.

The Pomodoro tool persists focus/break state across reloads. Optional dictation uses the browser's speech-recognition API; availability varies by browser and the browser may use a remote recognition service. The app itself does not record or store audio.

## Personal data and service boundaries

Progress, notes, answers, bookmarks, personal materials and timer state use browser local storage under `agentic-atlas-next-v1`. They are not uploaded or shared between readers. There is no account system, backend database or cross-device synchronization. Export backups before clearing browser data or moving from localhost to the hosted domain; those are different storage origins.

Newsletter signup is disabled until `dist/newsletter-config.js` contains a real Buttondown public username. Once configured, the form posts directly to Buttondown's hosted confirmation flow. Never put API keys in frontend files. Without configuration, the site collects no subscription addresses. The sample edition is explicitly historical. Creating and delivering weekly issues requires the newsletter service and an editorial process; this site does not generate or send them automatically.

Authentication and synchronized progress require a separate backend with verified identity and per-user access controls. They are not implemented by this static release.

## Content and visual system

`dist/materials.json` contains the supplied chapter and question-bank extracts with links to the original source documents. `guides.js`, `learning.js`, `reading.js` and `glossary.js` contain the teaching layer. The supplied question bank has a source-title count that differs from its parsed entries; the interface preserves that distinction. Linked research is curated material, not a live news feed.

`DESIGN.md` records the approved visual direction. `research/` holds design rationale and earlier verification notes; some describe historical iterations. The current wordmark is the single-line **Agentic AI Guide** with a lime/coral underline. Original sculptural artwork is reused across the site. Manrope is locally hosted with its license in `dist/assets/LICENSE`.
