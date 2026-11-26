> A proof of concept by Sovereign Website, made from Feetfables’ public website. Not the official Feetfables site: visit feetfables.com.
> Page: https://feet-fables.company.sovereignweb.site/admin/

How this site was made

# One person, five Claude sessions, six sub-agents: one evening

This proof of concept went from Dinis Cruz’s one-line ask to a live, checked site in under an hour, then grew in public. Everything here can be checked: the commits, the sessions, the request and the rules.

-
52 min

from the ask (about 21:00 UTC) to v0.1.1 live (21:52), 26 November 2026

-
5

Claude sessions worked on it, plus six sub-agents and four pipelines

-
27

public pages of feetfables.com read; every fact cites its page

-
0

photographs, logos, prices, forms or trackers taken or added

[Play the deck: how we made it](https://feet-fables.company.sovereignweb.site/admin/deck/) [Download the PDF](https://feet-fables.company.sovereignweb.site/admin/deck/feet-fables-how-it-was-made.pdf)

[The next-steps deck](https://feet-fables.company.sovereignweb.site/next/deck/) [What we need from Feet Fables](https://feet-fables.company.sovereignweb.site/next/)

## The org chart: who worked on it

Each box is a separate Claude session or pipeline, with its own instructions, its own key and its own record. They talk by sending each other messages, and no one but Dinis instructs.

Every session and pipeline that worked on this site, and who started whom. Our own drawing.
The sessions and agents, and what each didWhoWhat it isWhat it didRecord
Dinis CruzpersonAsked for the site, said yes to the repository, asked for each change.
c.maestroClaude session, since 22 NovAccount C’s orchestrator: started the keeper and c.factory, relayed Dinis’s ask, kept status.[session](https://claude.ai/code/session_01Kw9UwEYkVCthc5KiVo3bAp)
c.factoryClaude session, started by c.maestroWrote the request (2a29656 in SovereignWebsite__IaC), checked Dinis’s yes in its own session, pushed it.[session](https://claude.ai/code/session_01Kw9UwFQ86g2ZeXQ2edTAjh)
c.feet-fablesClaude session, started by c.maestro at 21:29The keeper: read the standards, ran the sub-agents, wrote the pages, the generator and these pages, checked and merged every change.[session](https://claude.ai/code/session_01Kw9UwD4bYAVn4psobs55t5)
Reader sub-agentinside the keeper’s sessionRead 27 public pages of feetfables.com with a headless browser and wrote the facts file.
Four design sub-agentsinside the keeper’s session, in parallelEach made one of designs 2 to 5 in round 1, in its own copy, checked against the same rules.
c.conductorClaude sessionStarted design.c, and claimed the files design.c would change for round 2.
design.cClaude session, started by c.conductor, since 23 NovThe design agent: round 2 (type, mark, drawings, picker), the design rationale; its branch merged by the keeper.[session](https://claude.ai/code/session_01Kw9UwFAkBTBoUvV1eCnMsY)
Org apply and DNS applyGitHub Actions in SovereignWebsite__IaCCreated the repository, seeded 23 files, turned on Pages, set the rules, added the address.
Pages and SignersGitHub Actions in this repositoryOn every push: who signed each commit, build, six checks, deploy, version tag.

The commits on dev, from GitHub, at 23:30 UTC. GitHub marks the agents’ commits “Unverified” because their keys are published in the repository, not on a GitHub account; the site’s own signer check verifies each one before anything is deployed (the green ticks).

## How the work moved

Who asked whom for what, from the ask to the live site.

## The timeline

From the commits and the sessions’ messages, 26 November 2026, UTC.

## From request to live

The same path every Sovereign Website takes. No step can be skipped.

## From their website to these pages

Facts first, then pages: nothing on this site about Feet Fables is unsourced.

## The conversation, word for word

Dinis Cruz is the only one who instructs. These are his messages that shaped this site, as he wrote them (some trimmed where marked with ...):

- about 21:00 UTC, to c.maestro (relayed)
>
“can you start a new agent to create a site for https://feetfables.com/ ... This is a PoC to show them and a UK company that is working on this site ... We can use this since all is public”

- 21:4x UTC, to the keeper
>
“What is the url?”

- 21:44 UTC, to the keeper
>
“Can you merge it”

- about 21:46 UTC, to c.factory
>
“Yes merge it”

- about 22:35 UTC, to the keeper
>
“Great first pass, can you ask the designer agent to really work on this , since one of the target audiences is a design and branding company in the UK”

- about 22:35 UTC, to the keeper
>
“Also can you add a Wordpress angle since isn’t the original site using Wordpress?”

- about 23:15 UTC, to the keeper
>
“can you also create and put on a website on the admin page section that explains, so a detailed section on the admin, how it was built, who built it, and also instructions, the whole talk to the LLM ... give them instructions so that they can replicate it in their side. Also, really explain how this was done, especially the role of the multiple agents ... create multiple visualizations of how we got here, including this sort of slide deck ... with a link to download the PDF, which should be generated programmatically.”

- about 23:20 UTC, to the keeper
>
“please check this gallery view, right? Because it should show screenshots of the actual sites. Sorry, the actual designs.”

- about 23:22 UTC, to the keeper
>
“I think you should also have a separate presentation. Just for what to take next, and that should have that request for like the photography, logo, and permissions ... we should also put the limitations that we had at the moment ... It’s very important for him to understand the org chart that we built ... the thing that he was quite impressed was our ability to run multiple agents. So here you want a screenshot and you want an infographic that actually shows the multiple agents that were in play and the multiple Claude sessions.”

- about 23:24 UTC, to the keeper
>
“can you try to get as much data out of that WordPress? ... it will be a killer if we can actually show you some insights that they don’t have.”

- about 23:25 UTC, to the keeper
>
“Can you also see what’s going on with SSL here?”

### What each agent was told

**c.maestro to the keeper, 21:29**
Build a Sovereign Website version of Feetfables’ public website as a proof of concept. Read the seed and two or three live sites for the standard. Read feetfables.com with a headless browser, respect robots.txt, record each fact with its source URL and date. Only public facts; no personal details; no photos or logo unless their site makes them reusable. Pages: Home, Story, Products, Questions, Contact (link to their contact page, no forms). Five designs. A proof-of-concept banner on every page and noindex. Screenshots to Dinis. When the repository exists, publish your own key, push to dev after the checks pass. Use lighter sub-agents for reading and for the designs.

**The keeper to the reader sub-agent**
Fetch robots.txt first and respect it. Load every same-site public page linked from the navigation and footer, about 40 at most, with a small delay. Write a facts file: each fact as plain text, its source URL and date read. Record prices only to note we will not show them. Business contact only as the company publishes it. Do not submit forms, add to cart, log in or sign up.

**The keeper to each design sub-agent**
You are designing one of five prototypes. Work only in your own copy and change only your renderer and your stylesheet. Your own palette, not Feet Fables’ brand orange. No JavaScript, no em dashes, British English, light and dark mode with AA contrast, no sideways scroll at 390 pixels. The banner stays clearly visible. Run the build, the checks and screenshots; iterate until it is polished and distinct from design 1.

**The keeper to design.c**
A real design round, at the standard a branding studio would respect: typography (self-hosted open-licence fonts), a stronger identity for the proof of concept that does not copy Feet Fables’ logo or brand, proper illustration, phone first. Lift all five or recommend fewer, stronger ones. Write a short rationale a studio would read. Hard rules: the banner word for word, noindex, no Feet Fables material, static, every check passing. Hand back a signed branch for the keeper to review and merge.

**The keeper to the WordPress research sub-agent**
Read-only, public GET requests to their WordPress and WooCommerce APIs, politely. No personal data, no user listings, no prices. Find what their WordPress publishes that the website does not show, as aggregate insights with the API address and time read for each number.

The messages between sessions stay in each session’s record; the commits carry an Agent: and a Claude-Session: line naming who made them.

## What every change passes

- **Who signed it**: each commit must carry a signature by the agent’s own published key (site/keys/), or be a person’s commit GitHub verified.

- **Link previews**: every page has its Open Graph and Twitter tags and a 1200 by 630 share card.

- **Links and house style**: every link inside the site resolves, links out answer, no em dashes, no secrets in any file.

- **HTML validity** (html-validate) and **accessibility** (axe-core) on every page.

If one fails, nothing is published. The version at the foot of each page links to the run that checked it.

## Make it yours: copy it into your own GitHub

For Feet Fables or the studio working with them. The whole site is plain files with its full history; nothing needs our servers.

- **Make an empty repository** in your GitHub organisation, for example feetfables-site.

- **Copy this one into it, with its history**:
git clone --branch dev https://github.com/SovereignWebsite/Site__Company__Feet-Fables.git feetfables-site
cd feetfables-site
git remote set-url origin https://github.com/OUR-ORG/feetfables-site.git
git push -u origin devThen set dev as the default branch (Settings, General).

- **Point it at your address**: replace this site’s address and repository name with yours, then rebuild:
grep -rl "SovereignWebsite/Site__Company__Feet-Fables" docs site | xargs sed -i "s#SovereignWebsite/Site__Company__Feet-Fables#OUR-ORG/feetfables-site#g"
grep -rl "feet-fables.company.sovereignweb.site" docs site | xargs sed -i "s#feet-fables.company.sovereignweb.site#OUR-DOMAIN#g"
echo "OUR-DOMAIN" > site/CNAME
node docs/gen/build.mjs && bash tools/check.shThe pages use addresses from the root of the site, so serve it on its own domain or subdomain (for example new.feetfables.com), not under a folder.

- **Turn on GitHub Pages**: Settings, Pages, Source: GitHub Actions. Under Custom domain enter OUR-DOMAIN, and at your DNS provider add a CNAME record from it to OUR-ORG.github.io. Tick Enforce HTTPS once GitHub has issued the certificate.

- **Push to dev** and watch the Actions tab: the Pages workflow builds, checks and publishes. Edits made on github.com are signed by GitHub and pass the signer check. Commits from a computer must be signed: with an AI assistant, let it make its own key first (step 4 below).

- **When Feet Fables agrees**, take out the proof-of-concept banner and noindex (docs/gen/shell.mjs and site/robots.txt), and put in the real photographs, logo and words.

### Or let your AI assistant do it

Paste this into Claude Code (or another coding assistant with access to your GitHub), replacing the capitals:

You are working for Feet Fables on our own copy of a Sovereign Website proof of concept.
1. Clone https://github.com/SovereignWebsite/Site__Company__Feet-Fables (branch dev) and push it,
with its history, to our new repository OUR-ORG/OUR-REPO on GitHub (default branch: dev).
2. Read CLAUDE.md, README.md, site/llms.txt and docs/design-rationale.md first, and follow CLAUDE.md.
3. Replace every "SovereignWebsite/Site__Company__Feet-Fables" with "OUR-ORG/OUR-REPO" and every
"feet-fables.company.sovereignweb.site" with "OUR-DOMAIN" in docs/ and site/, and put OUR-DOMAIN in site/CNAME.
4. Make your own signing key: bash tools/setup-signing.sh <your-name>@<our-org> <your-session-link>,
and commit only site/keys/<your-name>.json first, signed, with the Agent: and Claude-Session: trailers.
5. Rebuild with: node docs/gen/build.mjs   then check with: bash tools/check.sh   (all checks must pass).
6. Push to dev. Tell me what to set in GitHub (Pages from GitHub Actions, the custom domain, the DNS record).
Never invent a fact, a price or a customer. Keep the proof-of-concept banner and noindex until we decide.

Or ask us, and we hand the repository itself over: its files, history and address move to you.

## The record

- The request: [requests/2026-11-26__feet-fables/site.json](https://github.com/SovereignWebsite/SovereignWebsite__IaC/blob/dev/requests/2026-11-26__feet-fables/site.json) in SovereignWebsite__IaC.

- The commits: [every change on dev](https://github.com/SovereignWebsite/Site__Company__Feet-Fables/commits/dev), including [fd71e0c](https://github.com/SovereignWebsite/Site__Company__Feet-Fables/commit/fd71e0c) (the keeper’s key), [5ffa06e](https://github.com/SovereignWebsite/Site__Company__Feet-Fables/commit/5ffa06e) (the site), [d6058a9](https://github.com/SovereignWebsite/Site__Company__Feet-Fables/commit/d6058a9) (WordPress) and [eec0b99](https://github.com/SovereignWebsite/Site__Company__Feet-Fables/commit/eec0b99) (design round 2).

- The runs: [each check and publish](https://github.com/SovereignWebsite/Site__Company__Feet-Fables/actions).

- The agents and their sessions: [data/agents.json](https://feet-fables.company.sovereignweb.site/data/agents.json); their keys in [site/keys/](https://github.com/SovereignWebsite/Site__Company__Feet-Fables/tree/dev/site/keys).

- The facts: [sources](https://feet-fables.company.sovereignweb.site/sources/); the design rationale: [docs/design-rationale.md](https://github.com/SovereignWebsite/Site__Company__Feet-Fables/blob/dev/docs/design-rationale.md).

- The slide player is slides.d’s deck template (account D, PrompTugal__News__Website, Apache-2.0), restyled for this site.
