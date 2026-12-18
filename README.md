# The Household Paperwork Handbook

A markdown manual and static HTML site for building a paper filing system: five paper categories, a plain-English retention schedule, and a yearly purge routine. Built for overwhelmed adults and ADHD households who currently shove papers into drawers.

By **Asdale Dynamics, LLC** — beginner-friendly guides and tools, plain English, step by step, never condescending.

## What's Inside

- `docs/categories.md` — the only five folders you need (Active, Reference, Tax & Money, Legal & Identity, Archive)
- `docs/retention-schedule.md` — how long to keep each paper, plus shred vs. recycle rules
- `docs/yearly-purge.md` — a one-afternoon, once-a-year purge routine with a checklist
- `site/` — static HTML version of all three guides; print any page with Ctrl+P / Cmd+P

## Usage

Open the handbook in your browser (no build step, no install):

```bash
# Option 1: open the homepage directly
open site/index.html

# Option 2: serve locally and browse
python3 -m http.server 8000
# then visit http://localhost:8000/site/index.html
```

Print any guide page to tape inside your filing box:

```bash
# In your browser, on any guide page:
Ctrl + P   # Windows/Linux
Cmd + P    # macOS
```

Read the markdown manuals directly:

```bash
cat docs/categories.md
cat docs/retention-schedule.md
cat docs/yearly-purge.md
```

Run the automated checks:

```bash
npm install
npm test
```

## The Three Guides

1. [Paper categories](docs/categories.md) — five folders, one label each, one weekly inbox habit.
2. [Retention schedule](docs/retention-schedule.md) — keep forever, seven years, one year, until the item is gone, or toss today.
3. [Yearly purge](docs/yearly-purge.md) — one afternoon per year, printable checklist included.

## Credits

Created by Dylan Asdale, registered nurse turned AI author and founder of **Asdale Dynamics, LLC** (Indiana, formed October 2026). Asdale Dynamics, LLC publishes beginner-friendly AI education, books, and practical tools. More at https://dylanasdale.github.io

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
