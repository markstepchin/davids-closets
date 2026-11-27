# David's Custom Closets

A static site: HTML pages, one CSS entry file, and Tailwind CSS v4.

## Scripts

```bash
pnpm install
pnpm dev
```

`pnpm dev` compiles `css/input.css` to `css/styles.css` and serves the site at http://localhost:4321.

```bash
pnpm build
pnpm preview
```

`pnpm build` writes a minified stylesheet and copies the site into `dist/` for Netlify.

## Edit

- Pages live in `index.html`, `about/`, `contact/`, `privacy/`, and `terms/`.
- Colors, type, and spacing are the `@theme` block in `css/input.css`.
- Header, reviews, before/after sliders, and the gallery lightbox are in `js/site.js`.
- Photos are in `images/`.
