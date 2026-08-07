# ChipRank

ChipRank is a vinext/React ranking site for CPU and GPU performance and
efficiency comparisons.

## Commands

```bash
npm install
npm run dev
npm test
```

Local preview:

```bash
npm run dev
```

Worker deployment dry run:

```bash
npm run deploy:dry-run
```

First-time production Worker deployment (binds custom domain):

```bash
npm run deploy
```

Update an already-deployed Worker (no domain rebinding):

```bash
npm run update
```

Dry-run the update path:

```bash
npm run update:dry-run
```

The production `deploy` script builds the site, then deploys the generated
Cloudflare Worker as `chiprank` with the custom domain `chiprank.18181788.xyz`.
Use `update` for later releases after the domain is already attached.

Both scripts disable `workers.dev` publishing so Wrangler will not prompt you to
register a `*.workers.dev` subdomain.

## Page views

Homepage opens are recorded in Cloudflare D1 (same IP counts once per 30 minutes).

View stats at `/admin/views` (password: `qiu`).

First-time D1 setup before production deploy:

```bash
npx wrangler d1 create chiprank
# copy the database_id into .openai/d1.json (see .openai/d1.json.example)
npm run update
```

Local/dev uses the Miniflare D1 binding automatically when `.openai/hosting.json` has `"d1": "DB"`.

## Data Sources

- SOCPK public ranking data and power curves.
- Desktop CPU/GPU image data from Bilibili creator `硬核搞机宅`.
- Mobile SoC specification supplement from `top.atechyun.com/soc`.
