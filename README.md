# Marrina Lunas — Doula & Maternal Care

Static React + Vite + Tailwind CSS website built from the Stitch editorial design (`stitch_marrina_lunas_doula_website.zip`).

## Local Development

```bash
npm install
npm run dev
```

## Build Static Site

```bash
npm run build
npm run preview
```

The production static bundle is emitted to `dist/` with relative asset paths (`base: './'`) and hash-based routing (`HashRouter`), so it works from any static host or subpath.

## Images Note

- `public/images/headshot.jpeg` and `public/images/bottle.jpg` are wired into `src/data/siteContent.js`.
- The third image (`chamomileTable` on the Resources page) still points to the Stitch Google AIDA URL, which requires an authenticated Google session. Add a local photo in `public/images/` and update `IMAGES.chamomileTable.src` in `src/data/siteContent.js` before publishing live.

## GitHub Pages & Custom Domain (Wix DNS)

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`:
1. In your GitHub repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Any PR merged into `main` will automatically build and deploy `dist/` to GitHub Pages.
3. To connect your custom domain from Wix:
   - In GitHub **Settings → Pages → Custom domain**, enter your domain (e.g. `yourdomain.com` or `www.yourdomain.com`) and save.
   - In Wix **Domains → Manage DNS Records** (or at your domain registrar if it wasn't registered through Wix):
     - Add 4 root `A` records (blank host / `@`) pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.
     - Point the `www` `CNAME` record to `<your-github-username>.github.io`.
   - Once DNS propagates, enable **Enforce HTTPS** in GitHub Pages settings.
