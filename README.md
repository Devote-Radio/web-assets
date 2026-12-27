# Devote Radio site head

Styles and scripts for devote.radio. Aiir holds a short head block that loads `dist/site.css` and `dist/site.js` from this repo through jsDelivr.

## First-time setup

1. Push this folder to the `main` branch of a **public** GitHub repo.
2. In the repo's **Actions** tab, wait for the Release run to finish and open it.
3. Its summary shows two jsDelivr links. Check that both show code, not an error.
4. Paste the block from the summary over the whole Head HTML box in Aiir.

## Making a change

1. Edit a file in `css/` or `js/` and push it to `main` (editing on github.com works too).
2. GitHub builds it, raises the version and tags it. The run summary shows the new version.
3. Check both links open, then change the version number in **both** lines in Aiir.

Nothing changes on the live site until step 3. If you change `html/`, paste the whole block instead.

Do not edit `dist/` or `config.json` by hand: each release overwrites them.

Never move or reuse a tag: jsDelivr may keep serving the old file.

To roll back, change the version numbers in Aiir to the previous one.

To build on your own computer instead, set `repo` in `config.json` and run `node build.mjs`.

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
| `css/listen-panel.css` | "Listen to Devote" panel, homepage and secondary pages |
| `css/secondary-recruitment.css` | "Join Our Team" panel on secondary pages |
| `css/pages/homepage/` | Homepage only |
| `aiir-blocks/` | Copy of the HTML that stays in Aiir's custom blocks. Not loaded by the site |
| `pages.json` | Which page loads which files in `css/pages/`, in order |

## Page-specific CSS

Files in `css/pages/NAME/` are joined into `dist/pages/NAME.css`. `site.js` loads that file only on the matching page, at the same version as itself, so there is still only one version number to change in Aiir.

To add a file, put it in the folder and add its name to `css` in `pages.json`. Later files win over earlier ones.

When moving a block out of Aiir, release and go live first, check the page, and only then delete the block from Aiir.

## Rules

- Consent and AdSense stay in Aiir, in the order given in `html/consent-and-ads.html`.
- Do not add `async` or `defer` to the two jsDelivr lines.
- Anyone who can push here can change code on the live site. Keep write access small and require two-factor sign-in.
- This repo is public. Never commit passwords, keys or private notes.

## After changing anything to do with consent

In a new private window, before choosing, the consent message should appear and no ads should load.
Ads should start after either choice.
