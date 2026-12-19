# Deployment & Handover Guide — Zyptol Home

This project is built with **React + Vite + Tailwind CSS** and configured for free static hosting on **GitHub Pages** using **GitHub Actions**.

## 1. Vite Base Path
- `vite.config.js` currently uses `base: './'`, which emits relative asset paths (`./assets/...`, `./favicon.svg`).
- This works automatically on both project pages (`https://<username>.github.io/<repo-name>/`) and custom domains without code changes.
- If you later add client-side path routing, update `base` in `vite.config.js` to `'/<repo-name>/'` (or `'/'` for a custom domain).

## 2. Deploying with GitHub Actions
1. Push the repository to GitHub with `main` as the default branch.
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push any commit to `main` (or trigger **Deploy Zyptol Home to GitHub Pages** manually from the **Actions** tab).
5. The workflow (`.github/workflows/deploy.yml`) runs `npm ci`, `npm run build`, uploads `./dist`, and deploys it to GitHub Pages.

## 3. Updating Official Launch Details Before Go-Live
All editable brand, product, WhatsApp, and contact settings are centralized in `src/data/brand.js`:
- **Official WhatsApp number:** Set `brand.whatsapp.configured = true` and enter the official number in `brand.whatsapp.number` (digits only with country code, e.g., `'9198XXXXXXXX'`).
- **Contact details:** Update `brand.contact` once official email/address/hours are approved.
- **Social links:** Replace `#` placeholders in `brand.socials`.
- **Product imagery:** Replace illustrative mockups in `src/assets/` with final packaging photographs when available.

## 4. Handing Over Repository Ownership to Zyptol Home
1. Confirm the official GitHub account or organization for Zyptol Home.
2. In your repository, go to **Settings → General → Danger Zone → Transfer ownership**.
3. Enter the repository name and the destination Zyptol Home GitHub username/organization.
4. Once accepted, verify **Settings → Pages** is still set to **GitHub Actions**.
5. Run the **Deploy Zyptol Home to GitHub Pages** workflow once from the **Actions** tab to confirm deployment under the new owner's URL.
6. Remove any personal collaborator access once the handover is confirmed.
