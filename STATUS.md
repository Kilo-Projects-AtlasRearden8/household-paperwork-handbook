# STATUS: Household Paperwork Handbook

## What Was Built

A markdown manual plus a static HTML site for building a household paper filing system, for overwhelmed adults and ADHD households who currently shove papers into drawers.

**Files:**
- `idea.md` — quality-gate idea record, VERDICT: BUILD
- `docs/categories.md` — five paper categories (Active, Reference, Tax & Money, Legal & Identity, Archive), labels, inbox tray, builds on the 15-minute weekly habit
- `docs/retention-schedule.md` — keep forever / seven years / one year / until item gone / toss today, shred vs. recycle, special situations (home sale, small business, death, divorce, medical), digital copies, guilt note
- `docs/yearly-purge.md` — one-afternoon yearly purge routine with 6 steps, printable checklist, ADHD-friendly tips, troubleshooting
- `site/index.html`, `site/categories.html`, `site/retention-schedule.html`, `site/yearly-purge.html` — static HTML version of the three guides, interlinked
- `site/style.css` — warm, print-friendly styles (print stylesheet hides navigation)
- `site/script.js` — persistent purge checklist (localStorage)
- `README.md` — warm opening, Who This Is For, Usage section with copy-paste commands, Start Today in 15 minutes quick-start, credits Asdale Dynamics, LLC
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — `"test": "node --test tests/handbook.test.js"`, `"type": "module"`
- `tests/handbook.test.js` — 13 automated checks, all passing offline
- `STATUS.md` — this file

## How to Run It

No build step, no install required:

```bash
# Open the handbook directly
open site/index.html

# Or serve locally and browse
python3 -m http.server 8000
# visit http://localhost:8000/site/index.html

# Print any guide page: Ctrl+P (Win/Linux) or Cmd+P (Mac)

# Read the markdown manuals directly
cat docs/categories.md
cat docs/retention-schedule.md
cat docs/yearly-purge.md

# Run the test suite
npm install
npm test
```

## Verification Results

`npm test` (Node 24.22.3, offline): 13 tests, 13 pass, 0 fail.

Checks covered: idea.md verdict, three docs exist, combined guide word count >= 3000 words (measured ~3,600 words), no stubs/TODOs/placeholders, categories doc references the 15-minute weekly habit, all five site files exist, every local href resolves to an existing file, HTML structural tags balanced, homepage navigation links work, README Usage section with copy-paste commands, Asdale Dynamics, LLC credit, exact LICENSE copyright line, no `.github/workflows`, no secrets or API keys.

## Known Gaps

- The HTML pages in `site/` were hand-written to mirror the markdown guides rather than generated from them; if a guide is edited, its HTML page must be updated by hand to match.
- No automated spellcheck or link checker beyond the local-href test; external links were not fetched.
- Word count threshold is measured by the project's own test (`node:test` word counter), not an external tool.
- The purge checklist in `site/yearly-purge.html` persists state in localStorage only; no server or account required by design (local-first).

## Git

Initialized and committed as existing git identity. One commit: plain message, no Co-authored-by trailers. No push, no remote repo.
