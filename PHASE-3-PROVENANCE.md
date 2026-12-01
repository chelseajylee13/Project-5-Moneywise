# Moneywise Phase 3 File Provenance

Prepared November 30, 2026. This record distinguishes authentic committed baseline files, surviving Phase 3 evidence, reconstructed shared files, and excluded later work.

## OneDrive staging inventory

Every downloaded copy matched both the live project and verified backup byte-for-byte. “Suitable” below means the content could support reconstruction after removing documented later-phase behavior; it does not mean the file is an authenticated November 16 version.

| Repository path | Preserved modified date | SHA-256 | Decision |
| --- | --- | --- | --- |
| `plan.md` | 2026-11-28 22:01:17 -06:00 | `E724B27816C5BC589F625D3743DF029F3EF3FF75657B6BD40D38DC24A3172FD6` | Reconstruct; contains Phase 4 records. |
| `research.md` | 2026-11-28 21:59:45 -06:00 | `00500C210DA2A449B7805546DFFA0C3E1531500F20F111A100A5A580C93510F5` | Reconstruct; contains Phase 4 research. |
| `spec.md` | 2026-11-28 21:59:05 -06:00 | `9BC79283C0B958B50EA13E65699ED3C6D9D2F5E567F88E9472C86DDB7F400D8F` | Reconstruct; contains Phase 4 contracts. |
| `src/app/AppRouter.tsx` | 2026-11-16 16:47:29 -06:00 | `B84B3FB02E9D9314663DC60805B86261FDDD8093E2730C8E0BF4689CDF5D852B` | Reconstruct; contains six routes and completion provider. |
| `src/app/journey.test.tsx` | 2026-11-29 16:51:03 -06:00 | `DE9E58FB8559399880B366B03C2DAF2594B361A3669225C94E8C99CBEC8532F8` | Reconstruct; contains Phase 5 image assertions. |
| `src/app/RouteFocusManager.tsx` | 2026-11-28 21:56:05 -06:00 | `96BC459AEB82EEB099818A78B766C15628E9CD04DF51F060408F813DD8588998` | Retain behavior; provenance is reconstructed. |
| `src/app/routePaths.ts` | 2026-11-16 16:41:29 -06:00 | `3A3B39069C348BDB429C9A84224F9A3CAF2661245C218CFAFFAE57AFF3E79039` | Reconstruct to three lesson routes. |
| `src/components/academy/LessonCard.tsx` | 2026-11-28 21:57:25 -06:00 | `9F56EC8D70829665DDD6618384D1CF4F0617A635A64FABE208DF134330FC0AB3` | Reconstruct; remove completion indicator. |
| `src/components/academy/LessonLayout.tsx` | 2026-11-16 16:49:06 -06:00 | `E2961C002534CEAEB9806376E8E4F96E05E7A85ED70456C3156FFDCD5213E924` | Reconstruct; remove completion controls. |
| `src/content/academy/lessons.ts` | 2026-11-28 21:57:24 -06:00 | `9945CFA366718A5180FCDE77468B8ED8C27B03290093B01FB96715F35D3F02B5` | Reconstruct to exactly three records. |
| `src/content/assessment/assessmentData.test.ts` | 2026-11-28 21:51:12 -06:00 | `0C8FEA3721BDA288D11FF9A29D3C37DB7FFC914A6542ED80F242432D4791076A` | Reconstruct; remove Phase 4-only wording assertion. |
| `src/content/assessment/questions.ts` | 2026-11-16 16:41:30 -06:00 | `573B850E74F4A54FE1E68B4C48087EBF3BEDA01B33FB3BB80C699A76AB6ED682` | Retain 20-question content; Q20 wording remains uncertain. |
| `src/domain/academy/compoundGrowth.ts` | 2026-11-28 21:57:49 -06:00 | `175BEB8D5D82DFBDC2BA1A5471C90A4244C157047C27564F0F1D148B78F5379B` | Reconstruct; remove Phase 4 shared utility dependency. |
| `src/domain/academy/paycheck.ts` | 2026-11-28 22:02:08 -06:00 | `4D7012E588A2AB92F7A102D409FD6E0AD57304982970C7638E53E24420DD9E40` | Reconstruct; remove Phase 4 shared utility dependency. |
| `src/domain/recommendations/recommendLessons.test.ts` | 2026-11-28 21:51:40 -06:00 | `77747AABE7C7A33602FDA1B86C7AF0F5ADD6DFB207CEED6760F5A9F441A7273D` | Reconstruct for three lesson rules. |
| `src/domain/recommendations/recommendLessons.ts` | 2026-11-16 16:47:53 -06:00 | `52C22A5226B92D5F76B77EDE6F200D47E55C1CF9DC71A570C14591C4ADA963A1` | Reconstruct; remove new-lesson selection. |
| `src/screens/AcademyScreen.tsx` | 2026-11-16 16:42:57 -06:00 | `1343158151D7E48515E56A3434A7CF1608C1DFCDE97DDE0615118E784EDCC848` | Reconstruct; remove completion summary. |
| `src/screens/RecommendationsScreen.tsx` | 2026-11-16 16:47:53 -06:00 | `7ACA7396159447B6C9D2490C55E91F5FF33160012D965A47F08355B65AFFCDE6` | Reconstruct; remove completion indicators. |
| `src/screens/ResultsScreen.tsx` | 2026-11-29 16:51:01 -06:00 | `4E6B94470E9FFF904A6323FF5E1D58C1C4597CFB38DDECE318F2760131B8E965` | Reconstruct; remove character integration. |
| `src/styles/global.css` | 2026-11-29 16:51:02 -06:00 | `62AC94E59E2F5C95BF9D80CAFF26F60DF58028645F5F97BE703A0E792C4082D0` | Reconstruct; remove active character layout and later-only controls. |

## Provenance classes

### Unchanged authentic Phase 2 files

All files still identical to commit `095987a7f69c3880acaed7b8de34e900498bcb71`, including `pitch.md`, configuration, branding, personality records, Phase 1 and Phase 2 transcripts, and unaffected application files.

### Surviving Phase 3 source evidence

- Assessment context, controls, 20-question data, scoring/types/tests, trait scale, assessment screen, and schema-v2 assessment storage.
- First Paycheck content and refactored screen.
- Retirement Accounts content, screen, interaction, and tests.
- Compound Growth content, calculation evidence, screen, and tests.
- Route focus and shared application shell behavior.

These files survived only as uncommitted working files; they are not authenticated by a November 16 Git tree.

### Reconstructed Phase 3 files

- `plan.md`, `research.md`, and `spec.md`.
- Shared routes, router tests, journey test, lesson card/layout, catalog, Academy screen, Results, Recommendations, recommendation rules/tests, lesson screen tests, calculator rounding, and global styles.
- `PHASE-3-RECOVERY-NOTE.md` and this provenance record.

### Excluded later files

No Phase 4 lesson, Academy completion module, knowledge-check component, shared Phase 4 money utility, personality PNG, image mapping, Phase 4 checkpoint, or November 28 combined summary is present in this worktree.
