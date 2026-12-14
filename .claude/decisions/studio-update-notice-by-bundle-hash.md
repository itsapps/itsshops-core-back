# Studio update notice compares the entry bundle hash; environment comes from an env var

Status: accepted
Date: 2026-12-14

## Context

The Studio is a SPA hosted on Netlify (`sanity build`, registered with `sanity deploy --external`).
An open tab keeps the code it loaded with, so editors don't see a new deploy until they reload.
Sanity's own "new version" notices only cover auto-updating Studios that Sanity hosts (the
`sanity` package version), not a self-hosted deploy of our code. Separately, editors couldn't
tell a staging Studio from the live one.

## Decision

- **Update notice:** the tab compares its entry bundle `/static/sanity-<hash>.js` (content-hashed
  by `sanity build`) with the one in the live `index.html`, fetched with `cache: 'no-store'`, when
  the tab becomes visible or the window is focused again (switching apps fires no `visibilitychange`)
  and every 5 minutes. On a difference it shows a lasting toast with a reload button. Rejected: a
  build id baked in via `SANITY_STUDIO_*` plus a `version.json` written by the build command — it
  needs a change in every shop's `netlify.toml` and a no-cache header; the bundle hash needs nothing.
  Rejected: automatic reload (an editor may be in a dialog).
- **Environment banner:** from `SANITY_STUDIO_ENV`, set per Studio site, not derived from the
  dataset — a staging Studio may run on any dataset (also the production one). Unset = no banner,
  so production needs nothing; `localhost` counts as development.

## Consequences

- A deploy that doesn't change the code (comment-only change, plain redeploy) keeps the hash and
  shows no notice — correct, nothing changed for editors.
- If a Sanity release renames the entry bundle, the check finds no match and silently switches
  off (nothing breaks); `tests/studioChrome.test.ts` pins the expected pattern.
- Tab/workspace titles stay on `SANITY_STUDIO_WORKSPACE_NAME`; no automatic suffix.
