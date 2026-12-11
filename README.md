# Mending Our Mistakes, Inc. — Donor Portal (`donors.mendingourmistakes.org`)

This static website replaces the shut-down Shopify storefront for **Mending Our Mistakes, Inc.** (501(c)(3), **EIN: 39-4100221**, **UEI: SG49L1MNZDD5**).

## What's Inside

- `index.html` — Direct & monthly giving overview, fund designations, interactive contribution pledge calculator, and nonprofit/EIN disclosures.
- `sponsorships.html` — Targeted sponsorships (supervised visits, transportation, Legal Binders, laptops/workforce kits, classes/stability plans, and future campus vision).
- `wish-list.html` — In-kind wish list and interactive sponsorship/wish-list pledge form.
- `enterprise-vision.html` — Clear separation between active services, social enterprises (*Arkansas Transitional Cleaning Services LLC*, *Hometown Heritage*), and future *Family Stability Campus* / *RED* vision.
- `assets/css/styles.css` — Accessible, responsive styling.
- `assets/js/app.js` — Client-side pledge handling and optional hosted checkout redirect (`DONATION_CHECKOUT_BASE_URL`).
- `CNAME` — Configured for `donors.mendingourmistakes.org`.
- `.github/workflows/pages.yml` — GitHub Actions workflow to publish to GitHub Pages.

## How to Upload & Publish on GitHub

1. Create a new repository on GitHub (for example, `mending-our-mistakes-donors`).
2. Extract the zip file and upload all files and folders (including `CNAME` and `.github`) to the repository root (typically the `main` branch).
3. In your GitHub repository, go to **Settings > Pages** and set the source to **GitHub Actions** (or deploy from branch `main` / `/ (root)`).
4. In your DNS provider for `mendingourmistakes.org`, remove any old Shopify records for `donors` and point `donors.mendingourmistakes.org` to GitHub Pages, then enable **Enforce HTTPS** in GitHub Pages settings once the certificate is issued.

## Connecting a Live Payment Link

Open `assets/js/app.js` and set `DONATION_CHECKOUT_BASE_URL` to your hosted nonprofit payment/checkout link when ready. Until then, forms prepare clear pledge summaries and `mailto:admin@mendingourmistakes.org` links without broken links or dead store pages.
