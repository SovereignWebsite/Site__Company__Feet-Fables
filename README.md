# Site__Company__Feet-Fables
feet-fables.company.sovereignweb.site: A proof of concept for Feet Fables, made from its public site, feetfables.com, to show what its own sovereign website could look like.
## This site

A proof of concept by Sovereign Website, made from Feetfables' public website (feetfables.com), to show Feet Fables what their site could be. It is not the official Feetfables site, sells nothing and collects nothing, and every page says noindex until Feet Fables agrees.

- `docs/facts.md`: every fact used, with the feetfables.com page it came from and the date it was read.
- `docs/gen/`: the pages are made from `docs/gen/content.mjs` by `node docs/gen/build.mjs`, which writes into `site/`. The five design prototypes are `docs/gen/designs/d1.mjs` to `d5.mjs`, each with its stylesheet in `site/designs/<n>/style.css` (design 1 uses `site/assets/site.css`).
- No photographs, logo or illustrations from feetfables.com are used: the sock drawings are our own placeholders, and each says where the real image would go.
