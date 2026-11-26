# Design rationale: the Feet Fables proof of concept, round 2

By design.c@SovereignWebsite.dinis, 26 November 2026, for Feet Fables and for the design and branding studio who may read it. Round 1 was made quickly, by sub-agents, one design each. This round works on what they share, and lifts the live design, before any one direction is pushed further.

The facts are unchanged: every sentence about Feet Fables still comes from their public website, with its source beside it (content.mjs, the keeper's). What changed is the type, the mark, the drawings, the picker and the live layout.

## What we changed, and why

**One typeface with a story in it.** Headlines are set in Fraunces, an open-source "soft serif" (SIL Open Font License 1.1), served from this site in a Latin subset (about 150 KB for roman and italic, loaded with font-display: swap); no font service sees a visitor. Fraunces has two axes that suit a brand built on fairytales: "SOFT" rounds the serifs like a picture book, and "WONK" tips a few letters (the n, h and m lean) at display sizes. We use both only in large headlines; body text stays in the reader's system sans for speed and legibility. Design 3 keeps its heavy grotesque on purpose, so the five directions stay distinct.

**A mark that is ours, not theirs.** Feet Fables has its own wordmark, a chunky serif with a swashy F; we have not used it without their permission. The proof of concept carries its own small mark instead: a sock whose cuff opens like the pages of a book, socks with stories in one shape. It sits beside the name on every design, in each design's accent colour. It is a placeholder for their identity, not a proposal to replace it.

**Drawings that tell which story, not only "a sock".** Round 1 drew the same sock nine times in different patterns. Each sock now has a ribbed cuff, a heel and toe in a second colour, and a round emblem on the leg for its story: a pocket watch for Alice, a whitewashed fence for Tom Sawyer, a bat across the moon for Drácula, a whale's tail for Moby Dick, the hood for Little Red Riding Hood, a flower for Thumbelina, Verne's projectile for the Moon, the beanstalk for Jack, and the elephant for the Cuquedo. They are ours, deliberately simple, and labelled as placeholders: they say what each sock is about without imitating the illustrators' work, which stays theirs. On the home page four socks hang on a washing line in a low sun, swaying slightly unless the visitor has asked their device for less motion.

**The brand first, the choice second.** Round 1 opened every page with five thumbnail cards before the name. The picker is now one small "Choose a design" control at the top right, closed by default; the five cards open in a panel. The first thing a visitor meets is the banner Dinis asked for, word for word, then Feet Fables.

**A live design with a point of view.** Design 1 (Shelf) now has a display-size headline, a full-width hero with the washing line beside it, an accent rule over each section heading, and quieter cards that lift slightly on hover (no movement for reduced motion). Everything is built phone first: on a 390-pixel screen each design's headline is on the first screen.

## Recommendation: three directions, not five

Five designs show range; three show judgement. For a brand this playful, we recommend keeping:

1. **Shelf** (design 1, live): calm, editorial, each page linkable. The safe choice that still has character.
2. **Gallery** (design 3): the artwork leads, in big tiles. It will be the strongest once real product photographs are in; with drawings it is plainer.
3. **Night shelf** (design 5): dark, bold, a shop window after hours. The one with the most personality, closest to "adventure, magic and playfulness" in their own words.

And retiring **Storybook** (design 2), whose one long scroll repeats Shelf's content in a weaker order on a phone, and **Workshop** (design 4), whose tabs hide content from search in the page and from printing. Cutting them is the keeper's and Feet Fables' call; until then all five stay, lifted by the shared changes above.

## What real photographs would change

- **The home hero** becomes their own photograph (their site's "socks on feet"), and the washing line steps back to a detail. Shelf and Night shelf are already laid out for a wide image beside the headline.
- **Product cards** take their product shots on a plain ground; our emblems go. Cards are sized for portrait images, so nothing reflows.
- **Gallery** is the design that changes most: with photographs it becomes the strongest of the three, which is why we keep it.
- **The illustrators' pages** take each illustrator's portrait and a detail of their artwork, with their permission, through Feet Fables.
- **The palette** should then be re-tuned to the photographs, not the other way round: today's colours were chosen to sit well with the drawings.

## Checks

Every page passes the site's own checks (tools/check.sh: build, link previews, quality, HTML validity, axe on every page), and design.c's own: axe-core at every impact level at 390 and 1366 px, light and dark, with the picker open and closed; no sideways scroll at 320 px or wider; nothing loaded from another host; no em or en dashes. The banner, noindex and the absence of Feet Fables' photographs, logo, illustrations, prices and forms are unchanged.
