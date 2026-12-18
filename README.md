# Ophthalmology Pocketbook

A personal, workflow-first ophthalmology reference workspace.

## Stack

- Astro 5
- TypeScript
- Plain CSS (no runtime UI framework)
- Static deployment to GitHub Pages
- Browser-local favorites and recently viewed items

## Local development

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site and deploys the `dist/` directory to GitHub Pages.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Privacy and clinical safety

This repository and GitHub Pages site are not a secure private vault. A client-side password screen cannot protect static files or assets. Do not store patient-identifiable information, patient photographs, credentials, or confidential records here. The current dashboard is an educational index and links back to the original legacy notes; those notes have not been clinically reviewed as part of this rebuild.

For genuine access restriction, use an authenticated hosting layer (for example, Cloudflare Access) before treating the deployed site as private.

Clinical content must include sources, a review date, and clear local-practice limitations before being used as a point-of-care protocol.
