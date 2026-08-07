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

Production Worker deployment:

```bash
npm run deploy
```

The production script builds the site, then deploys the generated Cloudflare
Worker as `chiprank` with the custom domain `chiprank.18181788.xyz`.

## Data Sources

- SOCPK public ranking data and power curves.
- Desktop CPU/GPU image data from Bilibili creator `硬核搞机宅`.
- Mobile SoC specification supplement from `top.atechyun.com/soc`.
