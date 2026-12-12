# Thiyagu.dev

A responsive React and Tailwind CSS portfolio for Thiyagarajan A., with project showcases, resume and certificate gallery, a browser-local DSA practice tracker, and a live GitHub profile/repository panel.

## Run locally

```bash
npm ci
npm run dev
```

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This repository is configured to deploy through GitHub Actions. The workflow builds the Vite app with the `/Thiyagu.dev/` repository base path and publishes the generated `dist/` directory when a commit is pushed to `main`.

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish.

The public site URL will be `https://a-thiyagarajan.github.io/Thiyagu.dev/`. Subsequent pushes to `main` deploy automatically. You can also start a deployment from **Actions → Deploy to GitHub Pages → Run workflow**.

## DSA tracker

Problem records are stored in this browser's `localStorage` under `thiyagu-dsa-v1`. They are not synced across browsers or devices. The dashboard's practice statistics are calculated from these records. The GitHub section reads the public profile and recent repositories from GitHub's unauthenticated public API. Contribution totals and third-party coding stats are not fabricated or displayed.

## Portfolio assets

Original supplied images are retained in `Certificates/` and `Project websites frontent pages/`. Build-ready copies are in `public/certificates/` and `public/projects/`; the resume download uses `public/resume.pdf`.
