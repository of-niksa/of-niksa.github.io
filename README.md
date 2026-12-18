# Ophthalmology Handbook — v2 foundation

A clean, static clinical reference application for GitHub Pages.

## Structure
- `index.html`, `app.css`, `app.js`: independent application (does not use the legacy site's JavaScript or CSS).
- `templates/`: preserved source notes and images from the original handbook.
- `.github/workflows/deploy.yml`: publishes the new application and preserved source assets.

## Adding content
The specialty/topic tree is defined at the top of `app.js` in the `specialties` array. Add a topic object with a unique `id`, display `name`, short `description`, and optional `files` and `images` arrays. Text files belong in `templates/`; images belong in `templates/images/`. The app loads source text as text (not HTML), so imported notes are safely displayed without changing their contents.

Workup, Treatment and Follow-up panels are deliberately separate placeholders in this first foundation. Populate them with structured, clinically reviewed content in later iterations rather than automatically presenting old mixed notes as validated protocols.

## Security
The existing SHA-256 password gate is retained for continuity. Because this is a static GitHub Pages site, the password check is client-side and is not real access control. Do not store patient-identifiable information or confidential clinical records here.
