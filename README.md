# MainCrafts Technology — Full Stack Web Dev Internship (Tasks 1–4, combined)

A single project that merges all four internship tasks into one cohesive,
multi-page website:

| Task | What it added | Where it lives |
|------|----------------|----------------|
| 1 | Responsive landing page: header w/ dropdown nav, hero + CTA, feature cards, footer | `index.html` |
| 2 | Multi-page site (Home / About / Contact), shared responsive navbar, contact form | `index.html`, `about.html`, `contact.html` |
| 3 | JS form validation + LocalStorage save + a Submissions page that lists saved entries | `js/contact.js`, `submissions.html`, `js/submissions.js` |
| 4 | Task Manager Dashboard — CRUD (add/edit/delete/complete), search + status filter, LocalStorage persistence | `dashboard.html`, `js/dashboard.js` |

No backend, no build step, no npm install — everything runs directly in the browser.

---

## Project structure

```
maincrafts-project/
├── index.html          Home — hero, features, stats
├── about.html           About — story, values, team
├── contact.html          Contact — validated form (Name, Email, Message)
├── submissions.html       Lists everything saved from the contact form
├── dashboard.html         Task Manager Dashboard (CRUD)
├── css/
│   └── style.css          Shared design system (colors, type, components)
├── js/
│   ├── main.js             Mobile nav toggle + active-link highlighting (all pages)
│   ├── contact.js           Form validation + save to LocalStorage
│   ├── submissions.js        Read + render saved submissions, "Clear All"
│   └── dashboard.js          Task CRUD logic, search, filter, LocalStorage
└── README.md
```

---

## How to run it

You don't need Node, npm, or any framework. Pick whichever is easiest:

### Option A — just open it
Double-click `index.html` (or right-click → Open with your browser).
Everything works, since all data is stored in the browser via LocalStorage.

### Option B — run a tiny local server (recommended)
Some browsers restrict LocalStorage/relative paths when opened as a raw `file://`
path. A local server avoids that entirely.

**Using Python (already on most machines):**
```bash
cd maincrafts-project
python3 -m http.server 8000
```
Then open **http://localhost:8000** in your browser.

**Using VS Code:**
Install the "Live Server" extension → right-click `index.html` → "Open with Live Server".

**Using Node (if you have it):**
```bash
npx serve maincrafts-project
```

---

## Pages & features

**Home (`index.html`)**
- Sticky header with logo, nav links, and a "Services" dropdown (hover on desktop, tap on mobile)
- Hero section with heading, tagline, and CTA button
- 4 feature cards (Fast / Responsive / Scalable / Hands-on)
- Stats strip and a closing call-to-action
- Footer with quick links and copyright

**About (`about.html`)**
- Company story, a 4-step timeline, values grid, team cards

**Contact (`contact.html`)**
- Form with Name, Email, Message
- Client-side validation: empty fields and invalid email are blocked with inline
  error hints (no `alert()` — errors show inline next to each field)
- On success, the entry is saved to `localStorage["contacts"]` and the form resets
- Link to view everything that's been submitted so far

**Submissions (`submissions.html`)**
- Reads `localStorage["contacts"]` and renders each entry as a card (name, email,
  message, timestamp)
- "Clear All" button to wipe stored submissions
- Empty state when nothing has been submitted yet

**Dashboard (`dashboard.html`)**
- Add a task (Enter key or button)
- Edit a task inline (pencil icon → edit → save/Enter)
- Delete a task (trash icon)
- Mark complete/incomplete (checkbox — strikes through the task name)
- Live search box (filters by task name as you type)
- Status filter dropdown: All / Pending / Completed
- Live stats: total, pending, completed counts
- All tasks persist in `localStorage["tasks"]`, so a page refresh doesn't lose data

---

## Tech used

- **HTML5** — semantic structure across all pages
- **CSS3** — custom properties (design tokens), Flexbox + Grid, hover/focus states,
  responsive breakpoints (mobile nav under 860px)
- **Vanilla JavaScript** — no frameworks or libraries; DOM APIs, event delegation,
  `localStorage` for all persistence
- **Google Fonts** — Space Grotesk (headings) + Inter (body)

---

## Notes for future backend integration

The contact form and dashboard are structured so the LocalStorage calls are
isolated in one place each (`js/contact.js` and `js/dashboard.js`). To wire this
up to a real backend later, you'd mainly replace:
- `localStorage.setItem("contacts", ...)` → a `fetch()` POST to an API endpoint
- `localStorage.getItem("tasks")` / `setItem` → `fetch()` GET/POST/PUT/DELETE calls

No other markup or styling changes would be required.
