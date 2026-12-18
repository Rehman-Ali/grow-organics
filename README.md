# Grow Organics ERP — Modular Edition

A static, multi-file version of Grow Organics ERP. It is designed for direct GitHub Pages deployment with no build step, package installation, or server setup.

## Deploy on GitHub Pages

1. Create a GitHub repository.
2. Upload the **contents** of this project folder to the repository root (keep the folder structure).
3. Open **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. GitHub Pages will publish the site.

A GitHub Actions workflow is also included at `.github/workflows/pages.yml` if you prefer Actions deployment.

## Project structure

- `index.html` — small entry point only
- `assets/css/app.css` — all styles
- `assets/images/grow-organics-logo.png` — brand logo
- `assets/js/data.js` — initial application data seed
- `assets/js/core.js` — shared state, storage, migration, and helpers
- `assets/js/components/` — app shell, modals, sale form, invoice, notifications, and data tools
- `assets/js/pages/` — dashboard, sales, customers, products, expenses, bed records, inventory, suppliers, reports, and settings
- `data/initial-data.json` — original uploaded JSON backup in readable form

## Data behavior

The initial business data is based on the JSON backup supplied on 17 December 2026. The app saves changes in browser local storage. This means each browser/device has its own data; GitHub Pages does not provide a shared database and changes do not automatically sync between devices. For multiple users sharing one live business database, a backend such as Supabase or Firebase will be needed.

## Local use

Open `index.html` in a modern browser. For best compatibility, use a simple local static server such as VS Code Live Server.
