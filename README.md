# Yuki Web

Website/dashboard for Yuki, built with React and Vite.

## Root structure

- \`index.html\` — Home page at \`/\`.
- \`dash/\` — Dashboard page at \`/dash/\`.
- \`account/\` — Account page at \`/account/\`.
- \`src/components/\` — shared header, navigation drawer, and application shell.
- \`src/styles/\` — shared theme variables and global styles.
- \`src/pages/HomePage.jsx\` — Home page content.

The same shared components are imported by all three page entry points. They are not copied into each page.

## Theme

The site follows the device/browser appearance preference using CSS \`prefers-color-scheme\`.

## Local development

1. Install Node.js 20.19+ or 22.12+.
2. Run \`npm install\`.
3. Run \`npm run dev\`.

## Cloudflare Pages

- Framework preset: Vite
- Build command: \`npm run build\`
- Build output directory: \`dist\`
- Root directory: leave blank

Vite builds three HTML entry points into the same output:
- \`dist/index.html\`
- \`dist/dash/index.html\`
- \`dist/account/index.html\`

The \`public/_redirects\` file redirects the short paths \`/dash\` and \`/account\` to their directory URLs with trailing slashes.