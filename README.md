# SQL Both Ways

![JavaScript](https://img.shields.io/badge/javascript-in%20the%20browser-F7DF1E)
![HTML](https://img.shields.io/badge/html-single%20page-E34F26)
![PostgreSQL](https://img.shields.io/badge/postgres-PGlite-4169E1)
![SQL parser](https://img.shields.io/badge/sql%20parser-node--sql--parser-336791)

Turn plain English into SQL, and SQL into plain English, in the browser. Run the queries on a real PostgreSQL database that also lives in the page, so there is no server and nothing to install.

![A question turned into SQL and run on sample data](docs/screenshot.png)

**Try it:** [www.vishnugandarapu.in/txt2sql2txt](https://www.vishnugandarapu.in/txt2sql2txt/)

## What it does

- **SQL to text:** parses a query and explains it clause by clause.
- **Text to SQL:** turns common phrasings into a query.
- **Run it:** three sample datasets (a shop, a library and an HR database), or load your own `.sql` file.

Each direction has two engines:

| Engine | Needs | Good for |
| --- | --- | --- |
| Offline (default) | Nothing | Explaining most queries; short questions like the ones below |
| LLM | Your own API key | Free-form questions and fuller explanations |

## Questions the offline engine understands

Load the **E-commerce** dataset, then try:

| Type this | Get this |
| --- | --- |
| `count of orders` | `SELECT COUNT(*) AS count FROM orders;` |
| `list customers where country = US` | `SELECT * FROM customers WHERE country = 'US';` |
| `average total of orders by status` | `SELECT status, AVG(total) FROM orders GROUP BY status;` |
| `top 5 orders by total` | `SELECT * FROM orders ORDER BY total DESC LIMIT 5;` |

It matches patterns and does not check column names against your tables, so read the SQL before you trust it.

## Using an LLM

Open settings, pick OpenRouter, Groq, Google Gemini, Anthropic or OpenAI, and paste your key. OpenRouter's `openrouter/free` model costs nothing.

The key is saved in your browser's `localStorage` and sent only to the provider you pick, along with your question or query and the table definitions. Use the offline engine for anything private. Providers retire models often; if one stops working, type a newer model name in settings.

## Run locally

```bash
git clone https://github.com/gv1shnu/txt2sql2txt.git
cd txt2sql2txt
python3 -m http.server 8000
```

Open http://localhost:8000. The page loads the SQL parser and database from a CDN, so the first visit needs a connection.

## How it works

`index.html` is the whole app and `samples.js` holds the datasets. It uses [node-sql-parser](https://github.com/taozhi8833998/node-sql-parser) to read SQL and [PGlite](https://pglite.dev) to run PostgreSQL in the browser.

## Licence

[MIT](LICENSE)
