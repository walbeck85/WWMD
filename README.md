# What Would Murphy Do?

A one-page site for Murphy, a black Labrador. Boop his nose and he answers with a piece of dog wisdom. Further down, there's the Murphy sweatshirt, and a portion of the proceeds goes to local animal shelters.

Live: https://what-would-murphy-do.vercel.app

## Run it

```bash
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run lint` | ESLint over `src/` (config: `eslint.config.js`) |
| `npm run lint:fix` | ESLint with autofix |
| `npm run format` | Prettier over `src/` |

React 19 and Vite 7, with no backend and no environment variables.

## Deploy

Vercel builds production from `main` on every push (project `what-would-murphy-do`). `vercel.json` rewrites every path to `/`, so the app handles routing. Files in `public/` are still served as they are.

## Where things live

- `src/App.jsx`: picks a random answer and opens the modal
- `src/data/murphy-responses.json`: Murphy's answers. Add one by adding an entry with the next `id`
- `src/components/Hero/`: the headline, the Boop button and Murphy's portrait (clicking the portrait boops too)
- `src/components/MagicModal/`: the "Murphy Says…" dialog
- `src/components/OrderSection/`: the sweatshirt section
- `src/index.css`: the design notes at the top, plus the shared button styles
- `src/styles/tokens.css`: every colour, font, size and spacing value. Add new ones here rather than writing them inline
- `public/`: the favicon and the apple touch icon

## Turning on orders

Order Now stays disabled, reading "Orders open soon", until there's a form to send people to. Set the Google Form URL here:

```js
// src/components/OrderSection/OrderSection.jsx
const ORDER_FORM_URL = 'https://forms.gle/…';
```

To add the sweatshirt photo, put an `<img>` inside the `data-slot="sweatshirt"` div in the same file. The placeholder label hides itself once the slot holds an image.

## Design

The page was redesigned with the Hallmark design skill, using its Sticker theme. Murphy's portrait is a die-cut sticker, the fonts are Bowlby One SC and Sofia Sans, and pink and lime are used as fills. The full decisions are in the header comment at the top of `src/index.css`.

## Project notes

- `backlog.md`: what's done and what's next
- `handoff.md`: where the last working session left off
