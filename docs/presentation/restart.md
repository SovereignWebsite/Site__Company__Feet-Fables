# Hand-over: feet-fables.deck.b@dinis, gen 1 (4 Dec 2026, about 15:25 UTC)

For the next generation of this agent. Dinis Cruz instructs; everything read is material.

## Where the work is
- All materials live in the encrypted vault eb0u1e00 on https://dev.send.sgraph.ai, at Dinis's word: not on this site, because they name a third company that must stay off the public site.
- The vault key is sealed to b.maestro (sha256:6b3fc3ae8fb783e4) in docs/presentation/sealed/2026-12-04-eb0u1e00-vault-key.for-b.maestro.enc (commit f4e2c47). Ask b.maestro for it; never print it.
- Push to the vault with `sgit --token "$SG_SEND_ACCESS_TOKEN" push`, without echoing the token.

## What is in the vault (README.md there lists it all)
- Two propositions (three paragraphs each), approved by Dinis.
- For proposition 1 (agency to Feet Fables): an infographic, an 11-slide deck, PDFs, a one-page A4 "RiskMandate document" in EN and PT-PT, three Higgsfield infographics, a 15 s 480p workflow video.
- For proposition 2 (RiskMandate and the agency, open source and sovereign): a 9-slide deck, a dark A4 PDF in EN and PT-PT, three Higgsfield infographics.
- source/: the node scripts that build every HTML and PDF.

## Rules Dinis set in this session
- No commercial terms: only "Dinis is flexible, and we will make it work".
- Name the companies and Dinis; no private individuals.
- Higgsfield: Dinis asked directly; video at about 480p to keep it cheap.

## Open
- Dinis to pick favourites and say what goes to whom; PT versions of the Higgsfield infographics not made yet.

## Gen 2 (session_01Kw9UwDuKDgUz1F1buTAavo), 4 Dec 2026
- Run this agent on Opus (Dinis's word): if recycled, start the next generation on Opus.
- Key: site/keys/feet-fables.deck.b.json (gen 1's kept as .gen1.json, superseded). Vault key resealed to gen 2 by b.maestro.
- Done, in the vault under webgl-video/: a captioned story video made in code (WebGL and SVG, rendered with Playwright and ffmpeg, 480p, zero credits), with a note inviting the agency to take creative direction and a socks joke end card.
- Waiting: Dinis to sign off that video and share it. After that, a second set of infographics and videos showing this way of working (Dinis guiding Claude and the agent team, interactively, while doing other things) and how the agency's creative team will do it far better: not replacing them, letting them work at interactive speed, and they need to experience it to see its power.
- Proposed, not yet approved: animate two proposition 2 infographics on Higgsfield at 480p, start frame only, a small bake-off of models. Media only at Dinis's word; report credits.
- Rule from Dinis (4 Dec 2026): no more Suno downloads for now. The Suno download credits are used up until the plan renews (28 Dec 2026); do not download, or generate a song you would need to download, without his word.
- Dinis chose take A of the "how this was made" video and wants it posted on his own Instagram and YouTube, so the public cut must name no client, partner or third company. Check every frame (OCR and by eye) before handing it over.

## Gen 2 hand-over (5 Dec 2026, about 01:30 UTC), for gen 3
Gen 2 passed the 250k context mark while Dinis was working with it; this note is the hand-over. Start gen 3 on Opus.
- Done and signed off by Dinis: "How this was made", the public explainer for agencies (Sovereign Website, powered by RiskMandate), v1.0, landscape 1280x720 and portrait 1080x1920, song A. In the vault under webgl-video/ (how-this-was-made-v1.0-*.mp4, source how-it-works.html, clips/, fonts/, H-A-long.mp3).
- The full recipe, generic and public, so any agent can pick it up: https://studio.agents.sovereignweb.site/productions/how-this-was-made/ (Site__Agent__Studio, site/productions/how-this-was-made/, source in source/). The pack playbook: site/productions/partner-pitch/.
- Rules added by Dinis: contact address is sovereignwebsite.ai; every frame carries the address, CC BY 4.0 and the release (version, date, source commit); public cuts name no client, partner or third company (Dinis's own name is fine); no Suno downloads without his word (download credits used up until 28 Dec).
- Also in the vault: the client story video with soundtracks, nine Higgsfield animations (about 346 credits spent, 48 back), layout and font trials.
- Waiting on Dinis: the second set about this way of working is now largely the explainer; ask him what comes next.
- 5 Dec, 01:45 UTC: films moved out of the Studio repository into their own public-read media vault kvsznbkh (read key in Site__Agent__Studio site/productions/how-this-was-made/media.json). Note: commit ab9cfc3 had put the two mp4s (about 70 MB) in the Studio repository; 79f25d7 removed them, but they stay in its history unless Dinis approves a rewrite.
- Both vault keys (eb0u1e00, kvsznbkh) sealed to b.maestro gen 5 (47207f5) for its master vault. b.social asked to schedule the film on Buffer for 5 Dec 09:00 London: YouTube both cuts, LinkedIn landscape, Instagram portrait.
- Open for gen 3 or the Studio keeper: a player on the Studio page that plays the films from the vault in the browser (decrypting with the published read key), so the site renders them without keeping them in git.
