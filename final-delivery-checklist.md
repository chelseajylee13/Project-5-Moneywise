# Moneywise final delivery checklist — preparation record

**December 7 update:** The Developer reports that the professor explicitly confirmed `debrief.md` is not required for Project 5. Skip that deliverable. The eight-page PDF now exists at `breakdown/breakdown.pdf`. Chelsea confirmed she created the landing group illustration with ChatGPT, and page 8 credits it accordingly. The final local verification passed 322 tests, TypeScript validation, and the production build. The public site and repository both returned HTTP 200, and the latest successful manual Pages run deployed application commit `26465ba61818d8ba88785233796bcca642e6c21c`. The remaining rows below preserve the original December 6 preparation record and must be read with this update.

**Prepared December 6, 2026.** This file records evidence and pending checks; it is not proof of a public release. Project 5 is due December 7, 2026. `pitch.md` and the separate Phase 3 reconstruction worktree must stay untouched.

## Evidence already obtained

| Check | Result | Evidence |
| --- | --- | --- |
| Full automated suite | Pass | `npm.cmd test`: 27 files, 280 tests, December 6 preparation audit. |
| TypeScript | Pass | `npx.cmd tsc -b --pretty false`: exit 0. |
| Production build | Pass | `npm.cmd run build`: exit 0; 101 modules transformed. |
| Static artwork in build | Pass as build inventory | `dist/assets/` contains logo, landing art, all 16 personality PNGs, and all six lesson PNGs. Individual browser rendering is pending. |
| Lint | Not configured | No `lint` script in `package.json`; do not report a lint pass. |
| GitHub Pages settings and live URL | Unverified | Remote GitHub connection failed during the December 6 audit; no public URL is configured in the local project. |

## Manual browser and content checks — pending

Record the browser, viewport, date, pass/fail, and a screenshot or exact issue for each check. Do not mark a row passed until performed.

- [ ] **Landing, 1440×900, 1280×800, 390×844:** logo, wordmark, headline, CTA, group art, no horizontal overflow; open Assessment and Academy links.
- [ ] **Assessment:** traverse all 20 questions, including Q1 and Q9 introductions and a longer scenario; select and revise answers, use Back/Next by mouse and keyboard, verify progress and incomplete-answer recovery at desktop and mobile widths.
- [ ] **Results:** finish a known answer fixture, verify current name/code/character, four strengths/blind spots/stretch items, dimension bars and both pole descriptions; check exact-zero wording against anchor-selected code.
- [ ] **Returning User:** refresh mid-assessment and after completion; reopen Results and Recommendations from their hashes; verify saved answers recover only in the same browser and no sensitive data is sent.
- [ ] **Retake:** Cancel preserves answers; Start New Assessment clears assessment state after confirmation and leaves Academy progress intact.
- [ ] **Academy:** open all six lessons and check their matching illustrations, step navigation, flashcards/slides where present, calculator updates, knowledge checks, completion/reversal, catalog progress, and reset.
- [ ] **Share card:** open preview and Escape/Close; download the PNG, open that actual file, confirm 1080×1350 dimensions, fonts, logo, full character, title, description, and no clipping for long profile names. Check share fallback and Copy Link disabled state until a public URL exists.
- [ ] **Accessibility:** keyboard-only path, visible focus, modal focus return, zoom/enlarged text, contrast, reduced motion, and a screen-reader pass for headings, labels, progress, errors, and the Results explanations.
- [ ] **Production browser:** serve `dist` locally or inspect the deployed build; check browser console, image/network failures, direct `#/academy/...` refresh, Back/Forward, and mobile layout. A successful build alone does not pass this row.
- [ ] **Public deployment:** after separate approval, confirm Pages source and workflow run, the actual HTTPS URL, landing route, deep links, image loads, and saved-state behavior. Set `VITE_PUBLIC_APP_URL` only to that verified URL; verify Copy Link contains no answers or localhost address.

## Deployment preparation and approval boundary

`vite.config.ts` uses `base: "./"`, which emits relative asset paths, and `AppRouter` uses `HashRouter`. The December 6 build includes every imported image. GitHub Pages settings cannot be inspected from this workspace while GitHub is unreachable. The local `.github/workflows/deploy-pages.yml` uses **manual `workflow_dispatch` only**. A normal commit or push of this file does not trigger it. The workflow installs locked dependencies, runs tests, builds `dist`, and uploads that directory to Pages.

Before any deployment, the Developer should inspect the repository's **Settings → Pages → Build and deployment** and choose **GitHub Actions** if using this workflow. Then review the final commit and explicitly approve running the manual workflow. The first successful run establishes the actual Pages URL. Only after checking that URL should the Developer set the repository Actions variable `VITE_PUBLIC_APP_URL` to the verified public HTTPS landing URL and authorize a second manual run to enable Copy Link. No URL is guessed here. If another hosting arrangement or auto-deploy workflow already exists, inspect it before using this one.

References for this preparation: [Vite relative base paths](https://vite.dev/guide/build), [Vite GitHub Pages build guidance](https://vite.dev/guide/static-deploy), and [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Documentation and submission gates — pending

- [ ] Developer reviews and approves the current `research.md`, `spec.md`, and `plan.md` addenda without altering dated history or `pitch.md`.
- [ ] Developer confirms final usage/credit terms for the PNG artwork and the landing illustration's creation method. The Developer has confirmed ChatGPT image generation for the logo, 16 personality characters, and six Academy illustrations.
- [x] `debrief.md` excluded from the Project 5 submission per the Developer's report of the professor's explicit confirmation.
- [ ] Developer reviews and approves `breakdown/breakdown-draft.md` as a whole. The Reflection, Peer Feedback and Final Iterations, and AI Tools and Creative Process sections now contain the Developer's supplied text.
- [ ] Capture the six screenshots named in the draft's PDF notes. Save selected images in `breakdown/`, add captions, export `breakdown/breakdown.pdf`, and inspect every page before calling it complete.
- [ ] Run final `npm.cmd test`, `npx.cmd tsc -b --pretty false`, and `npm.cmd run build`; record results after all final edits.
- [ ] Review `git status`, untracked assets, and `git diff`; ensure `pitch.md` has no diff and no secrets or unintended files will be committed. Confirm the Phase 3 reconstruction worktree is unchanged.
- [x] Developer approved the final commit and push in the final-submission request. Commit the reviewed app, assets, documentation, and PDF; push the intended branch.
- [ ] Export the real Git history to `commit-log.txt` with full commit IDs, ISO dates, and complete messages. Commit and push the updated log. The log-writing commit cannot list its own ID within that same version of the file; note that boundary accurately.
- [ ] On GitHub, select the pushed branch, choose **Code → Download ZIP**, inspect the archive for app sources, image assets, `breakdown/breakdown.pdf`, transcripts, and `commit-log.txt`, then submit it. Prior weekly ZIP submissions must be confirmed from course records, not inferred from Git history.

No commit, push, workflow dispatch, Pages settings change, or deployment occurred during this preparation pass.
