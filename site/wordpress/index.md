> A proof of concept by Sovereign Website, made from Feetfables’ public website. Not the official Feetfables site: visit feetfables.com.
> Page: https://feet-fables.company.sovereignweb.site/wordpress/

WordPress

# Keep what works in WordPress, own the rest

feetfables.com is a WordPress site with a WooCommerce shop. A Sovereign Website does not have to replace that on day one. Here is what their site runs on today, measured, and three ways to go from there.

## What feetfables.com runs on

Read from the public page source and response headers of their home page. We name the parts, not their version numbers: versions are for their team, not for a public page.

-
### WordPress

The content management system.

-
### WooCommerce

The shop, cart and checkout.

-
### Elementor

The page builder, with two add-on packs, on a ready-made theme.

-
### WPML

The Portuguese and English versions.

-
### Google tools

Site Kit by Google and a Google Tag Manager plugin.

-
### Hosting

A LiteSpeed server running PHP, with a cache plugin, a forms plugin for the contact form and a side cart plugin.

_(Source: the page source and headers of [feetfables.com/en/](https://feetfables.com/en/), read 26 Nov 2026.)_

That is a capable, common setup: a shop, two languages, and pages anyone on the team can edit. It also means a PHP server, a database and around ten plugins to keep updated, and every visit is built by that server or its cache.

## Measured: one visit to each home page

A fresh load of each home page at 1440 pixels wide, measured by Sovereign Website with a headless browser on 26 Nov 2026.
Measurefeetfables.com/en/This proof of concept

Requests273
Data transferredabout 9.9 MB (images 5.8 MB, fonts 3.4 MB)about 8 KB
Other sites contacted4: cdn.thememattic.com, www.googletagmanager.com, www.google-analytics.com, pagead2.googlesyndication.comnone

Not like for like: their page carries real product photographs and this one carries none yet. With photographs added, this site would weigh more. What would not change: no scripts from other sites, no server code, no database and no plugins to patch.

## What their WordPress already knows

A WordPress shop publishes its catalogue as data, through public interfaces any browser can read. We read only those, politely, with no logins and no personal data (41 requests, 26 Nov 2026, 23:25 to 23:28 UTC). Some of what we found is not visible anywhere on their website:

-
40

products in the shop: 28 Feet Casual (woman 11, kids 10, man 7) and 12 socks with stories

-
553

size and colour combinations across those 40 products; one product alone has 51

-
29

colours and 22 sizes. Black is offered on 26 products, navy on 22, dark grey on 16

-
0

reviews or ratings on any product, though the shop could show them

Feet Casual, woman11

Feet Casual, kids10

Feet Casual, man7

Stories: Paulo Galindro6

Stories: Catarina Gomes2

Stories: Ana Luísa Oliveira2

Stories: Catarina Sobral2

_(Source: [the WooCommerce Store API of feetfables.com](https://feetfables.com/wp-json/wc/store/v1/products?per_page=100) (and its attributes and categories), read 26 Nov 2026.)_

### Quick wins the data points to

-
### Describe the images

116 of the 117 product images have no alternative text, so screen readers and image search get nothing. A sentence each fixes it.
_(Source: the Store API product images, read 26 Nov 2026.)_

-
### Write the search snippets

None of the 36 pages (19 Portuguese, 17 English) and 1 of the 40 products has a meta description, so search engines pick their own text.
_(Source: the SEO data in [wp/v2/pages](https://feetfables.com/wp-json/wp/v2/pages) and wp/v2/product, read 26 Nov 2026.)_

-
### Finish the English

14 English product pages give the composition in other languages, and the English pages were last edited in May 2022 while some Portuguese ones were edited in 2025 and 2026.
_(Source: the [English Store API](https://feetfables.com/en/wp-json/wc/store/v1/products?per_page=100) and the modified dates in wp/v2, read 26 Nov 2026.)_

-
### Tell the stories in the data

Product descriptions are one composition line (65 characters in the middle), so the stories behind the story socks live only on the illustrator pages. Moving them into the products helps search and sharing.
_(Source: the Store API descriptions, read 26 Nov 2026.)_

We also noted a handful of small catalogue slips (spellings, two products sharing one English name, an empty category). We have not listed them here: Feet Fables can have the list. A Sovereign Website could rebuild pages like these from their WordPress every day, and show their team where it could improve.

## We have done this before

- [wordpress.tool.sovereignweb.site](https://wordpress.tool.sovereignweb.site/): what any WordPress site can give you, as data you can use.

- [wordpress-section.demo.sovereignweb.site](https://wordpress-section.demo.sovereignweb.site/): a demo for web agencies, a static section built from a WordPress site’s public data, so the agency keeps its WordPress.

## Three ways forward

-
### 1. Keep WordPress, publish from it

The team keeps editing in WordPress, and WooCommerce keeps the shop. The public pages are published from WordPress as static files into a repository Feet Fables owns. WordPress already offers its content through its public API: their pages are listed at [feetfables.com/en/wp-json/wp/v2/pages](https://feetfables.com/en/wp-json/wp/v2/pages).

**Keeps**: the editing the team knows, and the shop. **Adds**: fast, owned, versioned pages.

-
### 2. Static site, WooCommerce for the shop only

The story, illustrators, catalogue and questions become a Sovereign Website like this one. “Buy” buttons go to WooCommerce, which then only has to run the cart and checkout.

**Keeps**: the shop and its orders. **Adds**: a much smaller WordPress to look after.

-
### 3. Move fully

Everything becomes static files in a repository, edited through GitHub or with an AI assistant, and the shop moves to a checkout service of Feet Fables’ choice. A WordPress export is kept as an archive.

**Keeps**: every word and image, in plain files. **Adds**: no server to run at all.

## What a Sovereign Website adds, whichever way

- The files, their history and the address in a repository the owner controls, and can move anywhere.

- Every change signed and checked before it is published: links, accessibility, valid pages, no secrets.

- No cookies or tracking unless the owner decides to add them.

- Written for people and for AI assistants: plain markdown versions of every page and an llms.txt.

Proposal: nothing here is agreed with Feet Fables or built for them. A next step could be a demonstration of the first way: this site rebuilt automatically from their public WordPress content, with their permission.
