# Backlog: What Would Murphy Do?

Live at https://what-would-murphy-do.vercel.app. Vercel builds production from `main` on every push.

## To do

### Blocked on Will (material only Will can supply)

- [ ] **Order form URL.** Set `ORDER_FORM_URL` at the top of `src/components/OrderSection/OrderSection.jsx`. The button switches from "Orders open soon" (disabled) to "Order Now" (opens the form in a new tab) once it's set.
- [ ] **Sweatshirt photo.** Add the photo to `src/assets/images/`, import it in `OrderSection.jsx`, and put an `<img>` inside the `data-slot="sweatshirt"` div. The slot hides its "Sweatshirt Image Goes Here" label once it holds an image. Aim for 4:5, at least 920px wide. Don't use a stock stand-in.

### Ready to pick up

- [ ] **Unused lint packages.** `eslint-plugin-react` and `eslint-config-prettier` were only used by the deleted `.eslintrc.cjs`. Either remove them from `package.json` or add them to `eslint.config.js`.
- [ ] **No-JS fallback.** This is a client-only React app, so a visitor without JavaScript sees a blank page. A `<noscript>` line in `index.html` would cover it.

### Ideas (not committed to)

- [ ] Remember the last answer so two boops in a row don't repeat it (`App.jsx`, `getRandomResponse`).
- [ ] Trap focus inside the boop modal. Right now focus starts on Close and Escape closes the modal, but Tab can leave it.

## Done

### 2026-12-14
- [x] **Hallmark redesign, full depth, Sticker theme** (`17f0d01`). Kept every word, heading and handler.
  - Fixed the half-width layout left by Vite's default `body` styles, and sideways scrolling at 320 to 375px.
  - Hero: headline, tagline, a visible Boop pill, and Murphy's portrait as a die-cut sticker. Clicking the portrait boops too; before, its button had no handler.
  - Modal: the answer sits on a pink card. Focus lands on Close, and Escape or clicking the backdrop closes it.
  - Order section: a labelled sweatshirt slot and a lime charity tag.
  - Tokens and base CSS (`src/styles/tokens.css`, `src/styles/base.css`), focus rings on every control, and reduced-motion fallbacks.
  - Page title set to "What Would Murphy Do?".
  - Hallmark linter: 49 errors before, 0 after (linting the page as one unit; see Notes). Finish review found 5 issues; all 5 fixed.
- [x] **Hero image as a 1280px WebP** (`cb776ee`): 1.27 MB down to 486 KB, with no visible difference at 1:1.
- [x] **Disabled Order Now until the form exists** (`5b47078`). It used to open a blank tab.
- [x] **Favicon from Murphy's hedcut.** `public/favicon-32.png` (round crop of his head) and `public/apple-touch-icon.png` (180px). Removed Vite's `vite.svg`.
- [x] **README.** Replaced the Vite template with what the site is, how to run and deploy it, where things live, and how to turn on orders.
- [x] **ESLint config.** Moved the ignores into `eslint.config.js` and deleted `.eslintignore` and `.eslintrc.cjs`, which ESLint 9 doesn't read. Lint now runs without the warning.
- [x] **Social preview.** Meta description, canonical, Open Graph and Twitter tags in `index.html`. Share card `public/og-image.jpg` (1200x630) is rendered from the site's own tokens: the title, tagline and portrait sticker. The URLs are absolute to `what-would-murphy-do.vercel.app`, so update them if the domain changes.

## Notes

- Hallmark's header comment and design decisions are at the top of `src/index.css`. Keep new colours and fonts going through the tokens in `src/styles/tokens.css`.
- `.hallmark/` holds Hallmark's local before/after screenshots and its build log. It isn't committed; `.hallmark/compare.html` shows before and after side by side.
- Hallmark's linter checks each component folder separately when the folder has its own CSS. Run on `src`, it reports the header-comment and focus-ring rules missing in each component folder, even though both live in `src/index.css`. To get a true result, lint the page as one unit.
