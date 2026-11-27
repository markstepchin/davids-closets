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

`pnpm build` writes `css/styles.css` and copies the site into `dist/` for Netlify.

GitHub Pages serves this repo from a project path such as `/davids-closets/`. Page and asset links are relative, and `css/styles.css` is committed, so the published site can load its stylesheet without a build step. `.nojekyll` keeps Pages from running Jekyll on the CSS.

## Edit

- Pages live in `index.html`, `about/`, `contact/`, `privacy/`, and `terms/`.
- Colors, type, and spacing are the `@theme` block in `css/input.css`.
- Header, reviews, before/after sliders, and the gallery lightbox are in `js/site.js`.
- Photos are in `images/`.
