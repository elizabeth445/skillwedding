# Local development, verification and release

## Project setup and Agentation

- Continue in the existing project when one is supplied. For a new, independent project, prefer `~/.codex/bin/create-frontend` and `~/Developer/frontend-starter` if available. Reuse the engineering setup, remove demonstrably unused demo pieces, and develop event-specific styles and content. If Node or npm is absent from PATH, use `source ~/.codex/bin/frontend-env.sh`. Keep dependencies and fonts project-local.
- Group components by meaningful sections or features. Keep editable dates, venue, links and copy in one obvious place and style tokens in the project's usual stylesheet. Name images by use. Avoid extra abstractions, placeholder folders, duplicate dependencies and a design document unless the project needs one to persist the chosen direction.
- Agentation is required from the first local run and stays ready for the owner's feedback. Reuse the existing setup or add `agentation` as a development dependency. Mount and load it only in development. Use the project's development gate, such as Vite's `import.meta.env.DEV` or a client-side development gate in Next.js. For a non-React site, use a supported local adapter or an isolated development mount if needed. Keep annotations local. If setup is blocked, report what prevents it and mark the review provisional. [Agentation setup](https://www.agentation.com/install)
- During local development build and test RSVP input, validation, submission and feedback if the event needs a form. Use local test state where useful. Do not collect or send real responses during local review. If temporary local saving is implemented, state it in brief functional copy and avoid suggesting that a response reached the organizer. Keep Supabase, Telegram and real credentials out of development before the first authorized push.

## Review in Google Chrome

- Open the running site in actual Google Chrome on an authorized browser surface. Use a clean browser profile. Use Playwright MCP for interaction and screenshots, Chrome DevTools MCP for console, network and measurements when available, and project Playwright tests for repeatable verification. When automation launches another browser by default, use the Chrome channel, local Google Chrome or Chrome through Computer Use. Use available alternatives for diagnostic progress if Google Chrome is unavailable and report the Chrome check as pending.
- Inspect major sections in the browser as they are built. Bring in a specialist tool or skill when it helps diagnose a specific issue.

### Desktop acceptance pass before showing the site

1. Load fresh in Chrome at a representative desktop size, ideally 1440 px wide. Run the [motion checks](#motion-checks-in-chrome). Inspect the settled opening and full scroll against the agreed direction, including actual crops, readability, the primary action, date, venue and applicable details. Use the [design review](art-direction-and-motion.md#review-the-design) on real screenshots. Check browser errors and missing files that affect the scene or guest flow.
2. Make a guest pass without relying on knowledge of the implementation. Find the date, program, applicable guest guidance, directions or joining instructions and response. Compare the calendar payload to displayed event facts and check where the route points. Where RSVP applies, exercise validation, attending, declining, pending, a forced local failure with retry, and the saved state using disposable local data. Check repeat submits and keyboard access. Exercise the online or prediction flow if present.
3. Place a disposable Agentation annotation on the local desktop page, confirm it appears on the intended element and remove it. Open the production preview and confirm the toolbar and its assets are absent.
4. Fix observed defects in a batch and repeat the affected checks. Before asking for owner feedback, resolve visible breakage, generic motifs that clash with the agreed direction, overlapping text and missing guest actions. Report a provisional result when relevant information or verification is still blocked. Give the local URL, summarize what passed and group remaining decisions or genuinely useful refinements into at most three focused items. Keep a complete account of any blocked core flow.

### Motion checks in Chrome

| Exercise | Pass when |
| --- | --- |
| Opening at the start, a key intermediate frame and the settled invitation | Capture the three states. The movement and material read clearly. Intended overlaps follow layer order. Unintended overlap, clipping and layout jumps leave no visual defects. The settled view has no overlay blocking the first guest action. |
| Rapid repeated open, skip before and during playback, and keyboard activation | The sequence runs once, skip works immediately and both paths land in the same readable state. Focus reaches revealed content and clicks work. Repeat the cycle if replay is offered. |
| Normal and fast scrolling, reverse scroll, and a direct link to a later section | The selected section animates as intended. Content stays readable without waiting. The page has no scroll trap, blank section, excess horizontal scroll or accidental restart. Links land with their targets visible. |
| Press and rapid toggle on actual buttons, disclosures and custom dropdowns | Visual and semantic states follow the latest input. Keyboard focus is visible and stays usable. Controls respond during transitions. Loading, error and success cues agree with the real result where applicable. |
| Reduced motion, a slow load and an unavailable decorative asset | The page reaches a readable state and guest actions remain available in each case. In reduced motion the opening and scroll effects settle without movement. Slow or missing art never traps the guest behind the opening. |

### Responsive pass after desktop approval

- Test widths 320, 390, 768, 1024 and 1440 px and review screenshots from every width. Repeat affected motion checks on touch and narrow layouts. Include layout reflow, font loading, form controls, landscape when relevant, keyboard and gesture alternatives. Check mobile asset payload and render cost for the opening and rich media. Use axe or Lighthouse when appropriate and cite only measurements actually run.
- Keep screenshots, logs and reports outside deliverables or ignored by Git. Verify lint, types, tests and production build when available. Report skipped checks and concrete blockers.

## Prepare and release only with authorization

- Review project hygiene before each authorized push. Inspect source, configuration, lockfile, `git status`, unstaged and staged diff, current branch and remote. Confirm the destination and keep unrelated changes out. Look for source, styles, `srcset` and dynamic references before removing unused assets. Keep genuine source, tests, intentional baselines, lockfiles, configuration and a sanitized `.env.example`. Exclude `node_modules`, `dist`, logs, caches, local environment files, temporary screenshots and reports as applicable. Check tracked files too. Check for secrets and report path and issue type without exposing values.
- After approval of desktop, tablet and mobile, suggest a short, readable repository slug and site URL options. Confirm which URL the owner wants and use the repository they provide. Creating a repository, committing, pushing, deploying and configuring automatic publication each require explicit authorization for that action. Preserve branch history and ask separately before destructive Git operations. An additional push after later edits requires a new instruction.
- Where requested, connect Supabase or Telegram only after the initial authorized commit and push. Keep service-role keys and bot tokens server-side and out of client bundles, Git and logs. Fit the integration to the agreed RSVP behavior and test it before handing off the final live URL. Keep real guest submissions out of tests. Treat subsequent commit, push and deploy steps according to their own authorization.
- After an authorized Vercel deploy, open the agreed production URL, verify the build and guest flow, and provide the working link with any relevant verification limit. If an address is unavailable, propose valid alternatives and await the owner's selection before changing it.
