# KARVON — B2B Global Trade Platform (Frontend MVP)

A frontend-only MVP for a B2B export marketplace that connects local exporting companies
(Uzbekistan / Central Asia) with international wholesale buyers — similar in spirit to Alibaba.

**No frameworks, no build tools.** Pure HTML + CSS + vanilla JavaScript.
Open `index.html` in any browser and it runs.

> Machine-readable project specifications live in [`project.config.json`](project.config.json).
> Git/GitHub workflow instructions live in [`GITHUB_GUIDE.md`](GITHUB_GUIDE.md).

---

## Quick start

```bash
git clone https://github.com/Ilhom-Utkirov/b2b-trade-platform.git
cd b2b-trade-platform
open index.html        # macOS — or just double-click the file
```

No server, no `npm install`, no compilation. Everything works offline.

## Project structure

```
b2b-trade-platform/
├── index.html            # All pages/sections (single-page app)
├── style.css             # All styles (CSS variables at the top for theming)
├── script.js             # Translations, mock database, API layer, views, router
├── project.config.json   # Project specifications (entities, endpoints, roles…)
├── GITHUB_GUIDE.md       # Easy git/GitHub instructions
└── README.md
```

## Features

| Area | What works today |
|---|---|
| Home | Hero, global search, categories, top companies, popular products |
| Company directory | Filters by region, category, rating |
| Company mini-site | Banner, logo, description, contacts, certificate/gallery placeholders, company products |
| Product detail | Image gallery, MOQ, B2B price-tier table, seller link, inquiry form |
| Vendor dashboard | Company profile form, add/edit/delete products with price tiers, received inquiries |
| Admin | Placeholder page with live counters (full tools come with the backend) |
| Languages | English / Uzbek switcher; all UI text and product data are bilingual |
| Roles | Guest / Buyer / Vendor / Admin simulator (top-right) — gates the dashboard, admin link and inquiries |
| Persistence | localStorage (mock) — vendor edits and inquiries survive page reloads |

Navigation is hash-based (`#/product/4`, `#/company/2`), so the browser back button
and bookmarks work. The layout is responsive down to phone widths.

## User roles

1. **Guest** — browses products and companies.
2. **Buyer** — everything a guest can do, plus sending inquiries to sellers.
3. **Vendor / Exporter** — manages a company profile and product catalog in the dashboard.
4. **Admin** — placeholder for future moderation tools.

Use the **“View as”** selector in the header to switch roles (this simulates login
until the backend provides real authentication).

## Data model (future database)

The mock data in `script.js` (`DB` object) mirrors these tables one-to-one,
with the same snake_case column names:

| Table | Columns |
|---|---|
| `users` | id, email, password, role |
| `companies` | id, user_id, company_name, logo, banner, description, address, phone, email, website, status |
| `products` | id, company_id, title, description, category, moq, status |
| `product_images` | id, product_id, image_path |
| `price_tiers` | id, product_id, min_qty, price |
| `inquiries` | id, buyer_name, buyer_email, product_id, company_id, quantity, message |

Localized text columns use `_en` / `_uz` suffixes (e.g. `title_en`, `title_uz`).

## Connecting the Java backend

Everything the backend engineer needs to touch is in **one place**: the `api` object
in `script.js` (section 5). Each method:

- maps to exactly one REST endpoint, written in a comment above it, e.g.
  `// TODO: Replace with backend API call → POST /api/inquiries`
- currently reads/writes the mock `DB` + localStorage,
- should be replaced with a `fetch()` call keeping the same inputs/outputs:

```js
async getCompanies(filters) {
  const res = await fetch("/api/companies?" + new URLSearchParams(filters));
  return res.json();
}
```

The full planned endpoint list is in [`project.config.json`](project.config.json)
under `plannedApi`.

Two mock-only mechanisms disappear once the backend exists:

- **localStorage persistence** (section 4 of `script.js`) — the database becomes the source of truth;
- **generated SVG placeholder images** — `image_path` becomes a real upload URL like `/uploads/products/123.jpg`.

## Notes & known limitations

- Authentication is simulated by the role selector; there is no real login yet.
- The "logged-in vendor" is hard-coded to company #1 (`state.vendorCompanyId`).
- Inquiries only get stored locally and shown in the vendor dashboard; no emails are sent.
- "Reset demo data" (footer) clears localStorage and restores the seed data.

## Roadmap

1. ✅ Frontend MVP (this repository)
2. ⏳ Java backend: REST API + database (entities above)
3. ⏳ Real authentication (JWT), image uploads, email notifications
4. ⏳ Admin moderation tools
