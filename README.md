# Versalo landing page

One-page landing page for a fictional Shopify translation app, built with Astro (static output, zero client framework).

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy (Netlify)
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `SITE_URL=https://<your-site>.netlify.app` (used for canonical and Open Graph URLs)

## Tracking
On a valid signup the page runs `window.dataLayer.push({event: "generate_lead", plan: "starter"})`.
