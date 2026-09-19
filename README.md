# SQL Translator

A two-way **Text → SQL** and **SQL → Text** web interface that runs **100% in the browser** — no backend, deployable to GitHub Pages for free.

![status](https://img.shields.io/badge/hosting-GitHub%20Pages-blue) ![client-side](https://img.shields.io/badge/backend-none-brightgreen)

## Features

- **Text → SQL** — describe what you want in plain English, get a SQL query.
- **SQL → Text** — paste a query, get a plain-English, step-by-step explanation.
- **Offline engine (no LLM, no key)** — a built-in, deterministic engine handles both directions with zero cost or network:
  - **SQL → Text** parses the query into a syntax tree and describes every clause.
  - **Text → SQL** matches common phrasings to SQL via pattern rules.
- **Free to run** — for anything the offline engine can't handle, use a **free LLM provider**; no paid account required.
- **Bring your own model** — free options first (OpenRouter free models, Groq, Google Gemini) plus paid (Claude, OpenAI). Your API key is stored **only in your browser** (`localStorage`) and sent directly to the provider.
- **Real Postgres in the browser** — powered by [PGlite](https://pglite.dev) (WebAssembly PostgreSQL). Load a bundled sample dataset (or your own `.sql` file) and it spins up an actual Postgres instance client-side.
- **Sample datasets included** — E-commerce, Library, and HR schemas with seed data ([`samples.js`](samples.js)); pick one and query real rows.
- **Run queries in-browser** — execute generated SQL against the in-browser Postgres and see results. Nothing is uploaded.
- **Schema-aware** — the loaded schema is passed to the AI as context; you can also paste `CREATE TABLE` statements manually.
- Dark/light theme, responsive, single file.

## Why client-side?

GitHub Pages serves static files only — it can't run a server or hide a secret API key. So the app calls the LLM API **directly from the visitor's browser using their own key**. This keeps hosting free and keeps keys off any server, at the cost of requiring each user to supply a key.

## Deploy to GitHub Pages

1. Create a new GitHub repo and push these files:
   ```bash
   git add -A
   git commit -m "SQL Translator"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pick `main` / `/ (root)`, Save.
3. Wait ~1 minute, then open `https://<you>.github.io/<repo>/`.

That's it — `index.html` is the whole app.

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Offline engine (no key, no cost)

Each direction has an **Engine** selector: **Offline** (default) or **LLM**.

**SQL → Text (Offline)** is the strong one — it uses [`node-sql-parser`](https://github.com/taozhi8833998/node-sql-parser) to build an AST and generate a clause-by-clause explanation. Deterministic, instant, works on SELECT/INSERT/UPDATE/DELETE.

**Text → SQL (Offline)** is a pattern matcher — reliable only for common shapes. Recognized patterns:

| Say this | Get this |
|---|---|
| `count of orders` | `SELECT COUNT(*) AS count FROM orders;` |
| `list customers where country = US` | `SELECT * FROM customers WHERE country = 'US';` |
| `average total of orders by status` | `SELECT status, AVG(total) FROM orders GROUP BY status;` |
| `top 5 customers by spend` | `SELECT * FROM customers ORDER BY spend DESC LIMIT 5;` |

Anything free-form or ambiguous → the engine tells you to switch to **LLM**. This is the fundamental limit of rule-based Text→SQL: arbitrary English over an arbitrary schema needs a model.

## Free API keys

You don't need to pay. Pick any of these free providers in the app and grab a key:

| Provider | Free key | Notes |
|---|---|---|
| **OpenRouter** | [openrouter.ai/keys](https://openrouter.ai/keys) | Use any model ending in `:free` (e.g. `deepseek/deepseek-r1:free`, `meta-llama/llama-3.3-70b-instruct:free`) |
| **Groq** | [console.groq.com/keys](https://console.groq.com/keys) | Generous free tier, extremely fast (`llama-3.3-70b-versatile`) |
| **Google Gemini** | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) | Free tier included (`gemini-2.0-flash`) |

Paid providers (Anthropic Claude, OpenAI) are also supported if you prefer them.

## Usage

1. Pick a **sample dataset** → **Load dataset ▶** (spins up Postgres in your browser). Or load your own `.sql` file.
2. (For the LLM engine) Click ⚙︎, pick a **free** provider, paste your API key, **Save settings**.
3. **Text → SQL**: type a question → **Generate SQL** → **Run ▶** against the live database.
4. **SQL → Text**: paste a query → **Explain SQL**.

Both directions have an **Engine** toggle: **Offline** (no key) or **LLM**.

## Notes & limits

- Calling provider APIs from the browser relies on CORS. Anthropic requires the
  `anthropic-dangerous-direct-browser-access` header (already set); OpenAI and Gemini allow browser calls.
- API keys in `localStorage` are visible to anything running on the same origin — fine for personal use; don't embed a shared secret key in a public deployment.
- Update the default model IDs in `index.html` (`DEFAULT_MODELS`) as new models ship.

## License

MIT
