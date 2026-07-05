# B2E backend

Small FastAPI service: auth (JWT), company/product/inquiry CRUD, admin exporter
creation, and a Gemini-powered "build my page with AI" endpoint. SQLite by
default — swap `DATABASE_URL` for Postgres later without code changes.

## Run locally

```bash
cd backend
python -m venv venv
./venv/Scripts/activate        # Windows; use `source venv/bin/activate` on macOS/Linux
pip install -r requirements.txt
cp .env.example .env           # then fill in GEMINI_API_KEY (see below)
python -m uvicorn main:app --reload --port 8000
```

The database (`b2e.db`) and demo data are created automatically on first
run. Point the frontend at this server via `API_BASE_URL` in `../config.js`.

## Demo accounts (seeded automatically)

| Role   | Email                  | Password   |
|--------|-------------------------|-----------|
| Admin  | admin@b2e.uz            | admin123  |
| Vendor | vendor@zarafshon.uz     | vendor123 |

**Change or remove these before any real deployment.**

## Getting a free Gemini API key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey) and sign in.
2. Create an API key (the free tier is enough for this feature).
3. Put it in `backend/.env` as `GEMINI_API_KEY=...`.

Without a key, every other feature still works — only "Build my page with
AI" will return a clear error instead of a draft.

## Environment variables (`.env`)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | SQLAlchemy connection string. Defaults to a local SQLite file. |
| `JWT_SECRET` | Signs login tokens. Set a long random value before deploying. |
| `GEMINI_API_KEY` | Required for `/api/ai/generate-profile`. |
| `GEMINI_MODEL` | Defaults to a `gemini-2.5-flash`-class model. |
| `ALLOWED_ORIGINS` | CORS origins, comma-separated, or `*` for any. |

## Deployment

This API has no Cloudflare-specific dependency — deploy it anywhere that runs
Python (Render, Railway, Fly.io, a VPS, ...). Cloudflare Pages is for the
static frontend only; Cloudflare doesn't run FastAPI directly. Steps:

1. Push this repo, create a Python web service pointed at `backend/`.
2. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`.
3. Set the environment variables above (the host's secret manager, not `.env`).
4. SQLite works to start, but confirm the host's disk persists across
   redeploys/restarts — if not, switch `DATABASE_URL` to a free Postgres
   (e.g. Neon or Supabase); no code changes needed.
5. Update `API_BASE_URL` in the frontend's `config.js` to this service's URL,
   and set `ALLOWED_ORIGINS` here to the frontend's deployed origin.

## API surface

See `main.py` — every route is declared there with FastAPI decorators, grouped
by section (auth, companies, products, inquiries, search, AI). `seed.py`
mirrors the original frontend mock data so the marketplace isn't empty on
first boot.
