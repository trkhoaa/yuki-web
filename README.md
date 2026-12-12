# Yuki Web

Website/dashboard for Yuki, built with React and Vite.

## Routes

- Home: /
- Dashboard: /dash
- Account: /account

## Project structure

- index.html is the single root HTML entry point.
- src/components contains shared components used on all pages.
- src/pages/HomePage.jsx implements the Home page.
- src/pages/dash contains the Dashboard page.
- src/pages/account contains the Account page.
- src/styles contains global styles and theme variables.

The shared top bar and navigation drawer are implemented once in src/components and reused by all three routes.

## Theme

The website follows the device/browser light or dark preference through CSS prefers-color-scheme. There is no manual theme override or saved preference yet.

## Local development

1. Install Node.js 20.19+ or 22.12+.
2. Run npm install.
3. Run npm run dev.

## Cloudflare Pages

- Framework preset: Vite
- Build command: npm run build
- Build output directory: dist
- Root directory: leave blank

The production build is generated in dist/. Cloudflare Pages can serve the root index.html as the SPA fallback for /dash and /account as long as there is no top-level 404.html in the build output.