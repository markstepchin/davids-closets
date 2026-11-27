# Cursor prompt

Paste this into Cursor after you clone the template and copy `site-brief.md` into the repo root. The brief is the source of truth for copy, tokens, and layout. Do not invent extra sections or marketing language.

---

You are editing a fresh clone of [alancuenca/small-business-starter-v2](https://github.com/alancuenca/small-business-starter-v2) (Astro 7, Tailwind CSS v4, pnpm). Read `site-brief.md` in the repo root first and follow it exactly. All visible copy, color hex values, font names, section order, and placeholders live there. Do not add sections, slogans, icon grids, "Learn more" links, star ratings, job-count badges, or a license number.

This is an unlisted work-in-progress site to share with David, not a public launch.

## 1. Install and confirm the template

- `pnpm install` and `pnpm dev`.
- Skim `README.md`, `src/data/siteData.ts`, `src/config/brand.ts`, `src/config/images.ts`, `src/styles/theme.css`, `astro.config.mjs`, `src/pages/index.astro`, and the components in `src/components/`.

## 2. Fonts

Use **Manrope** for headlines and **Inter** for body text. Update the font `name` in all three places so they stay in sync:

1. `src/config/brand.ts` → `fonts.display: 'Manrope'`, `fonts.body: 'Inter'`
2. `astro.config.mjs` → `fonts` array: Google provider, Manrope as `--font-display` (weights 600, 700), Inter as `--font-body` (weights 400, 500)
3. `src/styles/theme.css` → `@theme inline` fallback stacks: Manrope for `--font-heading`, Inter for `--font-body`

Remove Oswald. Headlines should use the heading font utility, with slightly tight letter-spacing (`-0.02em`).

## 3. Theme tokens

Replace the `@theme` colors and radii in `src/styles/theme.css` with the values in `site-brief.md`. In particular:

- Warm off-white page (`#F4F0EA`) and charcoal dark sections (`#1E1C1A`)
- Accent `#3C5A45` used **only** on buttons (and their focus ring / hover `#324A39`)
- Do not keep the template navy (`#1B3A6B`) or amber (`#B45309`)
- Tighter radii: 0.25 / 0.375 / 0.5rem. No pill-shaped buttons

Light sections and charcoal sections should alternate as specified in the brief. Text colors flip with the background. Keep the existing fluid type scale and `--spacing-section`.

## 4. Site data and brand copy

Fill `src/data/siteData.ts` and `src/config/brand.ts` from the brief, using the bracket placeholders as-is (`[BUSINESS NAME]`, `[PHONE]`, `[PHONE_TEL]`, `[EMAIL]`, `[YEARS]`, and so on).

- `license` is an empty string (hides the license slot in the header and footer).
- `nav` is only Home (`/`) and About (`/about`).
- Replace `services` with a `closetTypes` (or equivalent) array: Reach-in, Walk-in, Garage, Pantry, each with the one-line subhead, `From $X` price, and before/after image keys.
- Three reviews only, each with a visible `PLACEHOLDER` flag, the exact bracketed quote text from the brief, a `[Name]` attribution, and a type+city tag. No star ratings.
- `trustItems`: the three hero lines from the brief. No fake counts.
- `about.story`: the four About sentences from the brief. No team cards.
- Clear unused address, hours, emergency service, and empty social links so they do not render.
- Footer nav: About, Contact, plus quiet Privacy and Terms links. No Blog or Services.
- The meta description and tagline come from the brief.

## 5. Pages and components

**Home (`src/pages/index.astro`)** should be, in this order: Header, Hero, four closet-type sections, Reviews, Gallery, CTA, Footer. Remove the homepage `About` and `Services` and `TrustBar` blocks (trust belongs inside the hero).

**Header (`Header.astro`)**
- Logo/wordmark left. Phone and one "Get a quote" button right.
- Sticky at all breakpoints.
- Change every "Free Quote" / "Get a Free Quote" / "Get Your Free Quote" label on the site to **Get a quote**.
- Keep the existing accessible mobile drawer, but the drawer nav is only Home and About plus the phone and button.

**Mobile call bar (new small component)**
- `position: fixed; bottom: 0` below the `lg` breakpoint.
- Two actions: Call `[PHONE]` and Get a quote.
- Add bottom padding to the document so content is not hidden behind it.
- Hide the bar while the mobile nav drawer is open.
- Respect safe-area insets.

**Hero (`Hero.astro`)**
- One large finished-closet photo, the headline, subhead, single CTA, trust row (three text-only items), and the click-to-call line.
- Delete the secondary "Our Services" button.
- Use a local image via `astro:assets` `Image` with width, height, and `priority` so LCP stays in budget.

**Closet types (replace the `Services.astro` card grid)**
- Four full-width sections under `#closets`. Alternate off-white and charcoal. Alternate image side (left, right, left, right). On mobile, stack image above copy.
- Each section: before/after slider, H2 name, one-line subhead, `From $X`. No other copy, no links.

**Before/after slider (new component, no new npm dependencies)**
- Follow the accessibility and touch rules in `site-brief.md`.
- Native `input type="range"` (0–100) is preferred, visually styled as a divider with a circular handle (the only `rounded-full` control).
- Visible Before / After labels, `aria-label="Compare before and after"`, 44px hit area, keyboard operable, `prefers-reduced-motion` respected, shared 4:3 aspect ratio with reserved height (no CLS).
- Do not add Swiper, React, or any slider/carousel library.
- Until real photos exist, render labeled placeholders (`[REACH_IN_BEFORE]`, etc.) or the brief's concept stand-ins. Never imply stock photos are completed jobs.

**Reviews (`Reviews.astro`)**
- Three cards. Show the word PLACEHOLDER on each. Type + city under the name. No stars.

**Gallery (`Gallery.astro`)**
- Keep the existing lightbox (keyboard, backdrop click, swipe). Remove the "View All Services" CTA.
- 6 to 9 images, captions on the thumbnail and in the lightbox.
- If using the brief's temporary Pexels files, caption them "Design concept. Not a completed job." and show the concept disclaimer under the heading.

**CTA and Footer**
- Use the exact final-CTA and footer copy from the brief.
- Footer lists the service-area cities, phone, email, and About. No fake street address or hours.

**About (`src/pages/about.astro`)**
- Super short: heading "About David", `[DAVID_PHOTO]`, the four bio sentences, Get a quote, phone. No team grid, no Banner "Our Story" language, no benefits checklist.

**Contact (`src/pages/contact/index.astro`)**
- Keep Netlify Forms and the honeypot. Fields: name, phone, email, city (select with the cities from the brief plus Other), closet type (the four types), optional message.
- Helper line: they can text photos to `[PHONE]`.
- Sidebar: phone, email, service-area cities only.
- Submit label: Get a quote.
- Keep `/contact/success` and use the thank-you copy from the brief.

**Unlink, do not expand**
- Remove Services, Reviews, and Blog from header and footer. `/services` may redirect to `/#closets`. Do not spend time redesigning those pages.

## 6. Images

- Replace the template hero and Unsplash gallery leftovers on day one. Do not leave construction-site placeholders in the build David will see.
- Wire files through `src/config/images.ts`. Extend it for the four before/after pairs instead of stuffing them into the auto-discovered gallery.
- Use `astro:assets` `Image` everywhere (WebP/AVIF, srcset, explicit dimensions). Compress so the homepage stays under the template's 500 KB performance budget where possible. Lazy-load everything below the hero.
- A simple favicon and OG image can wait, but do not ship the default template branding if it is easy to swap a wordmark.

## 7. Quality bar

- `pnpm build` succeeds.
- Update Playwright tests in `tests/` so selectors and copy match the new UI, then `pnpm test` passes.
- Keep the performance budgets in `tests/performance.spec.ts`: LCP under 2500 ms, CLS under 0.1, FCP under 1800 ms, no render-blocking extras, homepage weight under 500 KB. The slider and the sticky bars must not introduce layout shift.
- Keyboard and screen-reader basics: skip target, focus states, form labels, slider, lightbox, mobile menu, call bar.
- No new dependencies unless something is already in `package.json`.
- Do not invent reviews, prices other than the four floors in the brief, years, photos, or a contractor license.

When you are done, list the files you changed and any placeholders still visible on the page.
