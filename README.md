# kicky.in: Grove Planner website

Landing page plus privacy, terms, refund and contact pages, hosted on Cloudflare Pages.
Links have no `.html`: kicky.in/privacy, /terms, /refund, /contact.

## Edit
- Page text: `src/pages/*.html` (the shared header and footer live in `build.mjs`)
- Styles: `src/assets/site.css`. Images, film and fonts: `src/assets/`
- Icons: `src/icons/` (Streamline, Lucide Line set)

## Build and preview
    npm run build      # writes the site to public/
    npm run dev        # preview at http://localhost:8788

## Deploy to Cloudflare (first time)
    wrangler login
    wrangler pages project create kicky-landing --production-branch main
    npm run deploy

Then in the Cloudflare dashboard: Workers and Pages > kicky-landing > Custom domains >
add `kicky.in` (and `www.kicky.in` if you want it). Every later change is just `npm run deploy`.