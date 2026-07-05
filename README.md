# B2E — B2B Export Marketplace

An Alibaba-style B2B marketplace connecting Uzbek exporters with wholesale
buyers in Europe. Each exporter gets a rich public profile (about, products,
revenue band, full contacts) built either through a manual constructor or
with an AI assistant (Gemini) that turns a 2-3 sentence pitch into a draft
the exporter reviews and edits.

> Machine-readable project specifications live in [`project.config.json`](project.config.json).
> Git/GitHub workflow instructions live in [`GITHUB_GUIDE.md`](GITHUB_GUIDE.md).
> Backend setup live in [`backend/README.md`](backend/README.md).

---

## Quick start

```bash
git clone https://github.com/Ilhom-Utkirov/b2b-trade-platform.git
cd b2b-trade-platform

# 1. Backend (FastAPI) — see backend/README.md for details
cd backend
python -m venv venv && ./venv/Scripts/activate
pip install -r requirements.txt
cp .env.example .env
python -m uvicorn main:app --reload --port 8000

# 2. Frontend — any static file server, from the repo root
cd ..
python -m http.server 5500
# open http://localhost:5500
```

`config.js` points the frontend at `http://localhost:8000` by default —
change `API_BASE_URL` there for a deployed backend.

## Project structure

```
b2b-trade-platform/
├── index.html            # All pages/sections (single-page app)
├── style.css              # All styles (CSS variables at the top for theming)
├── script.js               # Translations, API layer, views, router
├── config.js                # API_BASE_URL (dev vs. deployed backend)
├── backend/                  # FastAPI service: auth, data, Gemini integration
│   └── README.md              # Backend setup, env vars, deployment
├── project.config.json   # Project specifications (entities, endpoints, roles…)
├── GITHUB_GUIDE.md       # Easy git/GitHub instructions
└── README.md
```

## Features

| Area | What works today |
|---|---|
| Home | Hero, global search, categories, top companies, popular products |
| Company directory | Filters by region, category, rating |
| Company mini-site | Banner, logo, about/description, trust overview (revenue band, founded year, employees, export countries), contacts, certificates/gallery, verified-exporter badge |
| Product detail | Image gallery, MOQ, B2B price-tier table, seller link, inquiry form |
| Vendor dashboard | Tabbed profile constructor (Basics/About/Trust/Contacts/Certificates), AI assistant for drafting the About text and product ideas, product catalog CRUD, received inquiries, embeddable widget code |
| Admin | Opens exporter accounts (creates the vendor login), live marketplace stats |
| Auth | Real login (JWT) for vendor/admin; guest/buyer stay account-free |
| Embeddable widget | `#/widget/{companyId}` — a stripped, iframe-friendly trust badge card |
| Languages | English / Uzbek switcher; all UI text and product data are bilingual |
| Persistence | Backend database (see `backend/`) — no more mock localStorage DB |

Navigation is hash-based (`#/product/4`, `#/company/2`), so the browser back button
and bookmarks work. The layout is responsive down to phone widths.

## User roles

1. **Guest** — browses products and companies.
2. **Buyer** — everything a guest can do, plus sending inquiries to sellers (no account needed).
3. **Vendor / Exporter** — real account (created by an admin), manages a company profile and product catalog in the dashboard.
4. **Admin** — real account, opens exporter accounts and sees marketplace stats.

## Data model

See [`backend/models.py`](backend/models.py) for the source of truth (SQLAlchemy).
`project.config.json` documents the same entities at a glance.

## AI-assisted profile builder

The vendor dashboard has a "Build my page with AI" panel: the exporter writes
a short pitch, the backend calls Gemini (key stays server-side, never shipped
to the browser) and returns a draft About text plus a few suggested products.
The exporter reviews and edits everything before saving — the AI never
invents revenue figures, certifications, or pricing. See
[`backend/ai.py`](backend/ai.py) for the prompt and
[`backend/README.md`](backend/README.md) for getting a free Gemini key.

## Notes & known limitations

- No file uploads yet — certificates/gallery items are title + URL pairs; logos/product photos are generated placeholders.
- Inquiries don't send emails yet; they show up in the vendor dashboard.
- Companies created by an admin start in `draft` status (not publicly listed) until the vendor saves their profile once.

## Roadmap

1. ✅ Frontend MVP
2. ✅ FastAPI backend: REST API + database + auth
3. ✅ AI-assisted profile builder (Gemini)
4. ⏳ Real file uploads for certificates/gallery/product photos
5. ⏳ Email notifications for inquiries
6. ⏳ Admin moderation tools (approve/reject products & companies)
