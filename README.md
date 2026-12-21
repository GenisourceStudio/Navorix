# NAVORIX Website

React + Vite + Tailwind CSS + React Router premium B2B marine equipment website.

## Run
Node.js 20.19+ or 22.12+: `npm install`, `npm run dev`. Production: `npm run build`, `npm run preview`.

## Routes
`/` Home · `/products` Catalogue · `/products/:slug` Detail · `/about` About · `/contact` RFQ · 404.

## Catalogue data integrity
This initial implementation reserves 50 draft catalogue entries across six agreed categories (15 Marine Hardware, 9 Mooring & Anchoring, 10 Plumbing & Water Systems, 8 Maintenance & Accessories, 4 Rigging Hardware, 4 Yacht Interior) with 35 P1, 14 P2 and 1 HOLD priorities. Exact product names, SKU references, specifications, materials, certifications, images and validated prices are not currently present in the repository. Entries are visibly marked as draft placeholders; replace with verified source data before public launch. Public competitor retail benchmarks must not be represented as NAVORIX quotations.

The contact form currently uses a front-end preview only. Configure a verified business inbox or form endpoint before accepting enquiries.

## CI/CD

- GitHub Actions runs `npm install` and `npm run build` on every branch push and on pull requests targeting `main`.
- Vercel is connected to this GitHub repository. Pushes to non-production branches create Preview deployments; pushes to `main` create Production deployments.
- Production branch: `main`; Vite build output: `dist`.
- SPA route fallback is configured in `vercel.json` so direct navigation and refreshes on client-side routes resolve to the app.
