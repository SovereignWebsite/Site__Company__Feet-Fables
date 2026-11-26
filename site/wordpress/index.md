> A proof of concept by Sovereign Website, made from Feetfables’ public website. Not the official Feetfables site: visit feetfables.com.
> Page: https://feet-fables.company.sovereignweb.site/wordpress/

WordPress

# Keep what works in WordPress, own the rest

feetfables.com is a WordPress site with a WooCommerce shop. A Sovereign Website does not have to replace that on day one. Here is what their site runs on today, measured, and three ways to go from there.

## What feetfables.com runs on

Read from the public page source and response headers of their home page:

-
### WordPress

The content management system: their page source names WordPress 7.0.9.

-
### WooCommerce

The shop, cart and checkout: WooCommerce 11.0.0.

-
### Elementor

The page builder (4.2.2), with the Essential Addons and Happy Addons extensions, on the “minimal-blocks” theme.

-
### WPML

The Portuguese and English versions (WPML 4.5.14).

-
### Google tools

Site Kit by Google and a Google Tag Manager plugin.

-
### Hosting

A LiteSpeed server running PHP 8.3, with the LiteSpeed Cache plugin. Also WPForms Lite for the contact form and a side cart plugin.

_(Source: the page source and headers of [feetfables.com/en/](https://feetfables.com/en/), read 26 Nov 2026.)_

That is a capable, common setup: a shop, two languages, and pages anyone on the team can edit. It also means a PHP server, a database and around ten plugins to keep updated, and every visit is built by that server or its cache.

## Measured: one visit to each home page

A fresh load of each home page at 1440 pixels wide, measured by Sovereign Website with a headless browser on 26 Nov 2026.
Measurefeetfables.com/en/This proof of concept

Requests273
Data transferredabout 9.9 MB (images 5.8 MB, fonts 3.4 MB)about 8 KB
Other sites contacted4: cdn.thememattic.com, www.googletagmanager.com, www.google-analytics.com, pagead2.googlesyndication.comnone

Not like for like: their page carries real product photographs and this one carries none yet. With photographs added, this site would weigh more. What would not change: no scripts from other sites, no server code, no database and no plugins to patch.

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
