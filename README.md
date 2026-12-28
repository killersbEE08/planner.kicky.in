# planner.kicky.in: Grove Planner website

Landing page plus privacy, terms, refund and contact pages, hosted on Cloudflare Pages.
Links have no `.html`: planner.kicky.in/privacy, /terms, /refund, /contact.

## Edit
- Page text: `src/pages/*.html` (the shared header and footer live in `build.mjs`)
- Styles: `src/assets/site.css`. Images, film and fonts: `src/assets/`
- Icons: `src/icons/` (Streamline, Lucide Line set)

## Build and preview
    npm run build      # writes the site to public/
    npm run dev        # preview at http://localhost:8788

## Deploy to Cloudflare
The site is a Cloudflare Worker that serves the files in public/ (settings in `wrangler.toml`).
Cloudflare is connected to the GitHub repo: every push to `main` builds and publishes the site.
To deploy by hand instead: `wrangler login` once, then `npm run deploy`.