# Devote Radio site head

Styles and scripts for devote.radio. Aiir holds a short head block that loads `dist/site.css` and `dist/site.js` from this repo through jsDelivr.

## First-time setup

1. Create a **public** GitHub repo and set its name as `repo` in `config.json`.
2. Run `node build.mjs` (needs Node, nothing to install).
3. Commit everything, including `dist/`, then tag and push. The build prints the commands.
4. Open both jsDelivr links it prints. Each should show code, not an error.
5. Paste `dist/head.html` over the whole Head HTML box in Aiir.

## Making a change

1. Edit the file in `css/` or `js/`.
2. Run `node build.mjs v1.0.1`, using the next version number.
3. Commit, tag and push, then check both links open.
4. In Aiir, change the version number in **both** lines, or paste the new `dist/head.html`.

Never move or reuse a tag: jsDelivr may keep serving the old file.

To roll back, change the version numbers in Aiir to the previous one.

If jsDelivr is down, paste `fallback/head-inline.html` into Aiir. It holds everything inline as of v1.0.0, so it does not include later changes.

## Files

| File | Used on |
|---|---|
| `html/` | Pasted into Aiir: consent, AdSense, site verification |
| `css/global.css`, `css/sidebar.css` | Every page |
| `css/playlist.css`, `js/playlist.js` | `/radio/played` |
| `css/article.css`, `js/article-layout.js`, `js/article-sidebar.js` | News articles |
| `css/news-home-guard.css`, `js/news-home-guard.js` | `/news/` |
| `js/sidebar.js` | Pages listed inside it |

## Rules

- Consent and AdSense stay in Aiir, in the order given in `html/consent-and-ads.html`.
- Do not add `async` or `defer` to the two jsDelivr lines.
- Anyone who can push here can change code on the live site. Keep write access small and require two-factor sign-in.
- This repo is public. Never commit passwords, keys or private notes.

## After changing anything to do with consent

In a new private window, before choosing, the consent message should appear and no ads should load.
Ads should start after either choice.
