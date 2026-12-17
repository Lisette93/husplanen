# Husplanen

From everyday chaos to a clear plan for the house.

Husplanen is a mobile-first web app for homeowners. You write down everything the house needs, big or small, and the app sorts it into rooms and gives each task a priority (Prio 1–3), a time estimate, a cost range and a short reason. Home shows what to do first, Plan shows the whole house and the cost per month, the Calendar shows dates and recurring chores, and the Timeline keeps the house's history.

Examination project, Frontendutvecklare React, Yrkeshögskolan Borås, 2026 – Lisette Storm.

**Live:** https://husplanen.vercel.app
**Test house (demo data):** https://husplanen.vercel.app/testhus
**Reset local data:** https://husplanen.vercel.app/aterstall

## Stack

- Next.js 16, React 19, TypeScript 5.9
- Tailwind CSS 4 (design tokens in `app/globals.css`)
- PWA, data stored in `localStorage` (no database yet)
- Claude API (Claude Haiku 5.5) via a server route, so the API key never reaches the browser
- Zod to validate the AI's answers
- Deployed on Vercel

## Run locally

```bash
npm install
cp .env.example .env.local   # set ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000.

`ANTHROPIC_API_KEY` is the only environment variable. It is read on the server by the two AI routes (`app/api/parse-dump` and `app/api/bedom-igen`). Without it the app still runs, but sorting the free text and re-assessing a task fail with an error message.

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run lint         # ESLint
npx tsc --noEmit     # type check
```

## Project structure

```
app/               Pages and routes (App Router), plus the AI server routes in app/api/
components/        UI components
lib/               Data model, localStorage store, AI prompt and helpers
public/            Icons and PWA images
assets/fonts/      Fonts used to render the Open Graph image
tests/qa/          QA scripts run against the dev server (see below)
tests/ai/          Scripts that compare AI models and prompts, with saved results
docs/              Build rules, build plan, design handoff and QA reports
design/, skarmar/  Design files and screen maps from the design phase
CLAUDE.md          Project memory for Claude Code (must stay in the root)
AGENTS.md          Next.js notes for coding agents, written by `next dev`
```

## QA scripts

The scripts in `tests/qa/` drive Chrome through the DevTools protocol. The AI route is mocked, so they cost nothing to run.

- `audit.mjs` – runs axe (WCAG 2.2 AA) and measures layout at 320 and 375 px on every screen. Writes the result to the JSON file you name.
- `dead.mjs` – clicks every button and link and lists the ones that do nothing.
- `cdp.mjs` – shared helper: opens a tab, sets the screen width and mocks `api/parse-dump`.

Start the dev server and a Chrome with remote debugging, then run a script from the project root:

```bash
npm run dev
chrome --remote-debugging-port=9333
node tests/qa/audit.mjs audit.json
node tests/qa/dead.mjs
```

## How it was built

I did the UX research, design and decisions, and wrote and reviewed code myself. AI agents were part of my toolkit for the build:

- **Decisions** were made in a separate Claude chat with all research and earlier decisions. Each decision became a written order for Claude Code.
- **`CLAUDE.md`** – project memory Claude Code reads at the start of every session: what Husplanen solves, the problem statement and what the interviews confirmed.
- **`docs/BYGGREGLER.md`** – build rules: colors, components and accessibility.
- **`docs/BUILD_PLAN.md`** – the build split into steps.
- **`docs/DESIGN_HANDOFF.md`** – the design handoff: screens, data model and copy principles.
- **`qa-testare`** (`.claude/agents/qa-testare.md`) – a QA subagent that runs build, types, lint and axe, but cannot edit files. I decided what to fix.

The full process – interviews, personas, user tests and reflections – is described in the examination report.

## Not yet

A backend (Neon/Postgres) is the next step after graduation. Until then there is no sharing between devices, no uploads and no push notifications.
