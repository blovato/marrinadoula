# Marrina Lunas — Doula & Maternal Care

**Live site:** [blovato.github.io/marrinadoula](https://blovato.github.io/marrinadoula/)

Static multi-page HTML website built with Vite and Tailwind CSS from the Stitch editorial design (`stitch_marrina_lunas_doula_website.zip`). Each page is a separate HTML document with its own title, description, and canonical URL.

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

The production static bundle is emitted to `dist/` with relative asset paths (`base: './'`). It contains `index.html`, `offerings.html`, `testimonials.html`, and `connect.html`, so each page can be crawled and opened directly on static hosts such as GitHub Pages.

## Contact Form

The contact form sends inquiries through Web3Forms using the access key included in `connect.html`. Web3Forms access keys are designed to be used in client-side forms.

## Images

- Images are stored in `public/images/` and included in the static build.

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
