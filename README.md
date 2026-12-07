# Versalo — landing page

One-page landing page for **Versalo**, a fictional app that translates Shopify stores into 30 languages in one click. Built with Astro as a static page, with no client-side framework.

**Live:** https://versalo-luis.netlify.app

## What's on the page

- Headline: *Sell in 30 languages by Friday*
- Three benefit blocks and a Starter pricing card ($19/month)
- Signup form (name + email) with inline errors next to each field and a success message without page reload
- On a valid signup the page runs `window.dataLayer.push({event: "generate_lead", plan: "starter"})` exactly once, even on double-click
- Title, meta description, Open Graph title/description/image (1200×630) and canonical link
- Responsive down to 390px with no horizontal scroll

## Results

| Check | Result |
|---|---|
| PageSpeed Insights (mobile) | 100 Performance · 100 Accessibility · 100 Best Practices · 100 SEO |
| Automated tests | 7 Playwright tests at 390px, run on every push |
| Page weight | ~8 KB HTML, no external fonts or JS libraries |

## Decisions

- **Astro, static output.** The page is fully pre-rendered and the only JavaScript is a small inline script for the form, which keeps the performance score at 100.
- **Absolute URLs from one setting.** Canonical and `og:image` are built from `SITE_URL`, so they always point at the real domain. Social previews and canonical tags need absolute URLs.
- **Strict email validation.** ASCII address, a real domain and a 2+ letter TLD. Addresses like `joão@loja.com` are rejected, because most mail systems don't accept them.
- **One conversion per signup.** A `submitted` guard stops double-clicks from pushing `generate_lead` twice, so analytics don't count one lead as two.
- **Safe output.** The visitor's name is shown with `textContent`, so HTML in the name field is never executed.

## Tests

`tests/landing.spec.js` runs in Chromium at 390×844 and checks:

- exact headline, 3 benefits, Starter plan and price
- SEO and Open Graph tags, with absolute canonical and image URLs
- no horizontal scroll at 390px
- errors for empty fields, spaces-only name and invalid emails
- valid signup: success message, same URL, and exactly one `generate_lead` after a double-click and a repeated submit
- HTML in the name is rendered as text

## Run locally

```bash
npm install
npm run dev                          # http://localhost:4321
npx playwright install chromium      # first time only
npm test                             # builds, serves and runs the tests
```

## Deploy

Deployed on Netlify from `main`. Build settings live in `netlify.toml`.

Set the environment variable `SITE_URL` to the site's public URL (e.g. `https://versalo-luis.netlify.app`). It is used for the canonical and Open Graph URLs.

## Project structure

```
src/pages/index.astro      page, styles and form script
public/                    og-image.png, favicon.svg, robots.txt
tests/landing.spec.js      Playwright tests
.github/workflows/ci.yml   runs the tests on every push
netlify.toml               build settings and HTTP headers
```
