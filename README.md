# products.henokakriso.com

Independent static product catalog for Henok Arega Akriso / SERGIO.

Plain HTML, CSS, vanilla JavaScript and JSON. No build step. Deployable as its own GitHub Pages repository.

## Current status

The independent product catalog is intentionally empty. The four principal projects shown on the homepage are portfolio work hosted on `henokakriso.com`; they are not presented as catalog products or releases.

The product page template is a noindex preview. It is not a real product and does not claim a release.

## Structure

```text
products.henokakriso.com/
├── index.html
├── template.html
├── CNAME
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/products.css
│   ├── js/products.js
│   ├── icons/
│   └── images/projects/
└── data/
    ├── products.json
    ├── releases.json
    ├── categories.json
    └── projects.json
```

## Add a product

1. Add a record to `data/products.json` only when a verified product exists.
2. Use one status: Concept, In Development, Beta, Released, Maintained or Archived.
3. Add a release to `data/releases.json` only with a real version, date, notes and destination.
4. Create a product page using `template.html` as the structural reference.
5. Remove the template banner and `noindex` only when the page contains verified information.
6. Add the product page to `sitemap.xml`.
7. Update the category counts in `data/categories.json`.

Do not invent product names, release dates, download links, benchmarks or availability.

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/`.

## Deployment

1. Create or use a GitHub repository for this subdomain.
2. Push this folder as the repository root.
3. Enable GitHub Pages for the deployment branch.
4. Set the custom domain to `products.henokakriso.com`.
5. Confirm `CNAME` contains exactly `products.henokakriso.com`.
6. Add a DNS `CNAME` record for `products` pointing to the GitHub Pages host, for example `<username>.github.io`.
7. Wait for DNS verification and enable HTTPS after certificate provisioning.
8. Verify the homepage, catalog empty state, principal project links, template page and `Back to Portfolio`.

Do not claim the subdomain is live until DNS and GitHub Pages certificate provisioning are verified.
