# Local production, review and release

## Project setup and resources

- Reuse the supplied project and its animation tools. When starting a new project, prefer the local starter if available and group features by meaningful sections. Keep event facts, feature switches and replaceable image paths in one editable place. Keep stills, media and fonts optimized, with real text and controls in the DOM.
- Use `~/.codex/bin/create-frontend` and `~/Developer/frontend-starter` when available for new independent projects. If the runtime is absent from PATH use `source ~/.codex/bin/frontend-env.sh`. Keep dependencies local. The design direction belongs to the current event. Copy selected local motion modules from the skill and follow their integration contracts.
- Mount Agentation from the first local run behind the framework's development-only gate. Reuse its setup if present. On an existing non-React site, use a supported local adapter or a separate development mount as needed. Keep feedback local. [Agentation setup](https://www.agentation.com/install)
- Use local test RSVP data. A local save must say where the response was stored. Keep live responses and integrations out of local review.

## Review in Google Chrome

Use actual Chrome locally from a clean tab or profile. Prefer available browser and Playwright tools over a different engine. At the first owner review, test desktop at a representative size such as 1440 × 900. Run the production build and available relevant checks. If Chrome or a required visual asset is blocked, explain what was tested and call the result provisional.

### Desktop acceptance pass before showing the site

1. **Entrance first.** Open the exact local URL you will share, with fresh client state. Confirm the prop sits on the desktop centerline and reads as intentional material in the closed still. Review its silhouettes and margins during motion. Check the press point and activate it as a guest. Watch the whole transition at 1×. Inspect ready, contact, intermediate and settled frames. Use [entrance production](entrance-production.md) to catch synthetic rendering and check the distinct composition after reveal.
2. **Full-page visual pass.** Review key blocks at normal viewport size on a full scroll, including the revealed hero, date/calendar with countdown when applicable, venue, dress code when supplied and RSVP. Also inspect a full-page overview for repeated layouts and unconvincing or repetitive art. Use the [design review](art-direction-and-motion.md#review-the-design) against the actual brief and chosen inspirations. Trigger each promised visual moment and guest interaction; verify visible changes other than small lines, hover colors or global fades. Diagnose and fix weak typography, stiff or barely legible motion, generic composition and thin content before sharing.
3. **Guest task pass.** Find the date and program, get directions and answer as a guest. Match visible date, calendar selection, countdown and calendar file. Test a finished countdown with a simulated clock where relevant. Check positive and negative RSVP paths, validation, conditional details, failure and retry, rapid submit, reload or edit where supported. Review real keyboard and browser behavior during actual animation.
4. **Evidence and handoff.** Inspect console and resource errors affecting experience. Create and remove a disposable Agentation annotation and verify that Agentation is absent from the production preview. Batch visible and behavioral fixes and repeat relevant checks. Report separately what passed visually and what passed functionally. If required art, a meaningful entrance, post-entry motion or an applicable guest section is missing or generic, mark the review provisional and state the remaining issue. Avoid claiming completion based on technical checks alone. Share a local link, guidance on the first action and short verification notes.

### Motion checks in Chrome

| Exercise | Pass when |
| --- | --- |
| Fresh main URL, explicit home anchor and direct RSVP link | The first two enter the designed closed state. A supported guest-task link goes to its target. Passage through the entrance is a guest choice, except a usable fallback if the scene cannot load |
| Normal-speed open and frame inspection | Obvious first action, immediate contact, coherent intermediate state, settled hero with a different composition. No visual doubling, hit-test overlay, clipped subject, impossible object overlap or abrupt flashing |
| Repeated start, skip before and during playback, Escape if implemented, keyboard and reduced motion | Only one sequence runs. A defined handoff works no matter where the interruption happens. Focus and scrolling recover. Reduced motion uses a static entry and immediate handoff |
| Complete scroll, quick reversals and actual guest interactions | Every promised motion occurs at the intended section with native scrolling intact. Essential information and controls are reachable before, during and after the visual effect |
| Slow load or essential asset failure | A useful closed entry or fallback appears. The guest can continue without being trapped behind a blank or unfinished scene |

Keep temporary captures and optional recordings in a task-specific directory. Inspect them and remove them at completion unless the owner wants to keep them.

### Responsive pass after desktop approval

After desktop approval and subject to explicit project instructions, check 320, 390, 768, 1024 and 1440 px. Verify touch playback and entry alternatives, long names, calendar and guidance readability, fixed overlays, keyboard and pointer alternatives, asset load and scroll behavior. Inspect screenshots at each width and keep honest notes about skipped checks.

## Prepare and release only with authorization

- Review working tree, staged changes, remote and branch for each authorized guest site push. Include source, lockfiles and legitimate tests or configurations. Exclude local environment values, credentials, caches, builds, temporary QA files and unrelated edits.
- Use the owner-approved repository, hosting and address. Follow current authorization for Git changes, repository creation, deployment and publication. Preserve branch history and ask separately before destructive operations.
- Integrate live RSVP delivery only under the approved scope. Keep service credentials server-side. Test with disposable data and show accurately whether a response reached storage or was delivered. Reopen the authorized production URL and verify the guest flow before providing it as live.
- For guest websites, connect Supabase and Telegram after the initial authorized commit and push when requested. Obtain the agreed site address before deployment. Follow the owner's explicit authorization for subsequent commit, push or deploy operations.

