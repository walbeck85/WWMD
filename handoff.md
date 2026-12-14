# Handoff — 2026-12-14 08:07 EST

# Goal
Run the Hallmark design skill on the WWMD site, test it, and ship it to production. Follow-ups: shrink the hero image, and disable Order Now until the order form exists.

# Current State
Shipped. Production (https://what-would-murphy-do.vercel.app) runs `5b47078`, which Vercel built from `main`. Work happened on branch `claude/hallmark-skill-production-09c65a` (a worktree) and was pushed straight to `main` as fast-forwards; no PR. The two biggest gaps are waiting on Will: the order form URL and a sweatshirt photo.

## Files in Flight
None — all changes committed. `backlog.md` and this file are committed on the branch but not pushed to `main`.

## Changed
Committed and pushed: 16 files changed, 351 insertions(+), 257 deletions(-) since `12b3d5a`
- `17f0d01`: Hallmark redesign (Sticker theme), covering `src/index.css`, `src/styles/{tokens,base,global}.css`, every component in `src/components/`, and `index.html` (fonts and title)
- `cb776ee`: hero image is now `src/assets/images/murphy-hedcut.webp` at 1280px, 486 KB; the 1.27 MB JPEG is deleted
- `5b47078`: Order Now is disabled and reads "Orders open soon" while `ORDER_FORM_URL` is empty

Not committed (intentionally): `.hallmark/` (Hallmark's before/after screenshots and build log) and `.claude/launch.json` (the dev server config).

## Failed attempts
- Hallmark's linter on `src` reports 8 errors that aren't real. It treats each component folder with its own CSS as a separate project, so it misses the header comment and focus rings in `src/index.css`. Workaround: flatten all the CSS and JSX into one folder in the scratchpad and lint that, which gives 0 errors.
- Recompressing the hero as a JPEG only got to about 930 KB at q70, because the engraving lines compress badly. WebP q75 got to 486 KB with no visible loss.
- The Vercel MCP connector returned 403 for this team. Use the `vercel` CLI (logged in as walbeck85) instead.

## Next steps
When Will has the Google Form, paste its URL into `ORDER_FORM_URL` at `src/components/OrderSection/OrderSection.jsx:4` and push to `main`. Until then, pick up the "Ready to pick up" items in `backlog.md`, starting with the favicon in `index.html:5`.

## Key decisions
- **Sticker theme:** the hedcut already reads as a die-cut sticker, and Murphy's pink tongue and tag fit its hot pink.
- **Full redesign that keeps the content:** no new sections, copy or claims. The page is still a hero, a sweatshirt section and the boop modal.
- **Empty sweatshirt slot:** left labelled rather than filled with a stock photo, since a stock sweatshirt would misrepresent the product.
- **Order Now:** disabled rather than hidden, so turning orders on later is one line.

## Linked work
- `backlog.md`: the full done and to-do list
- Vercel project `what-would-murphy-do` (`prj_vsKBcoD8XUGqDNjCsxGz8ll9dJVk`), production branch `main`
- `.hallmark/compare.html`: before and after screenshots of the redesign, side by side (local only)
