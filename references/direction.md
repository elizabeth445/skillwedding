# Original direction and motion

## Choose the story first

Use the brief, host details, venue, age, supplied art and requested style. Sketch three genuinely different openings and page compositions internally. Pick the strongest fit and pitch it briefly before production. If style is explicitly undecided and the owner wants agreement, show two short options with colors, object, gesture and reveal and wait before generating art. Respect delegated choices.

Read the relevant event structure. Use boards to answer specific visual questions. Extract a principle such as how a fold connects photographs to a date. Invent the actual prop, silhouette, type hierarchy, image crops and transitions for this event. Never ship the boards, trace a layout or inherit their names, links or event facts. For other events use wedding boards only for relevant craft details.

Compare with the nearest board and recent designs available in context. Hide names and mentally remove color. Can the guest still identify this event? If the opening gesture, hero silhouette and sequence of compositions feel interchangeable, redesign at least two of those before coding. Preserve explicitly requested brand continuity. Compare final craft and readability against the board while checking these original choices survived.

## Complete sections

For every applicable section define the guest question, specific answer, visual focus and next action where useful. Test with real longest content. Use natural height, responsive crops and readable margins. Avoid clipped timelines, fixed-height text panels, empty screen padding and repeated title-plus-sentence blocks. A quiet note can be short. Never pad sparse facts with invented logistics.

- For a wedding connect welcome, calendar, countdown, complete program, venue and directions, dress guidance, practical details, reply and close using the [section guide](wedding-design.md#page-sequence).
- For a child's party show the child's interests through the setting and motion. Give parents drop-off, pickup, supervision and allergy details when supplied. For a reveal protect the surprise. For a company event prioritize the agenda, arrival and attendance instructions.
- Design depth with a dominant environment, a lit middle plane and an occasional foreground detail. Alternate rich scenes with calm reading surfaces. Try a soft light gradient across textured paper, moving reflections on glass or fabric shadow crossing a seam. Use translucent glass only over a meaningful scene, with an opaque fallback and legible text at every frame. Keep controls clear of moving artwork.

## Choose and wire the effect

Use the [integration guide](recipe-integration.md) and copy only relevant modules. Prefer the installed stack. Use GSAP timelines for staged mechanics, GSAP ScrollTrigger for scroll progress, Lenis for wheel smoothing and CSS for immediate press feedback. If a local technique is missing, check the linked upstream documentation and focused Codrops, Motion, React Bits or 21st.dev examples there. Verify license, lifecycle and dependencies. Avoid loading a second animation engine for an existing capability.

| Guest action | Implementation and visible result |
| --- | --- |
| First visit | Use mountOpening on a centered, credible prop. Choose sealed letter for correspondence, hingedReveal for a gate or drawCurtains for a stage. For a scroll, separate rollers, unwind the stock between them and reveal live type within the moving edges. One real press point, immediate response, no automatic timer. |
| Scroll into a setting | mountScrollDepth moves overscanned background and foreground at different rates or reveals the photograph. Keep faces, text and the route button stable. |
| Follow a story across sections | Use mountJourney below if the subject has a plausible path. Otherwise animate light or a material edge between scenes. |
| Reach a schedule | mountProgram for a short group. For long schedules use individual viewport triggers or highlight the current stop on a persistent axis. Leave every time readable during rapid reverse scroll. |
| Choose a dress shade | mountOutfitPicker swaps decoded, aligned outfit photos or detailed fabric samples in 300ms. Show named colors, formality and any restrictions. Keep the last rapid choice and announce it. Never recolor skin. |
| Press a control | Give press depth in 80–140ms and visible keyboard focus. Execute the action immediately. Use mountDisclosure for optional details and inline status for RSVP. |

Mount mountSmoothScroll once after entry, import lenis/dist/lenis.css and use the existing GSAP ticker. Preserve native touch momentum on phones and tablets, including hybrid devices. Keep anchors, nested scrolling, keyboard and form focus working. Use native scrolling on reduced motion or load failure. Refresh measurements after fonts, media, disclosure height changes and rotation. Dispose before remount.

## Moving subject recipe

Use a story section taller than the viewport. Give a sticky wrapper top 0 and height 100svh in a separate grid column alongside the story. Inside it position the lane absolutely with inset 0 and pointer-events none. Set the decorative carrier to position absolute, top 0, left 0, aria-hidden true. Reserve margin for rotation. Decode its image before mounting. Import mountJourney from the copied scroll.js.

~~~js
const stopJourney = mountJourney({
  section, lane, carrier,
  points: [
    { x: 0.1, y: 0.05 },
    { x: 0.7, y: 0.46, angle: 4 },
    { x: 0.35, y: 0.9 },
  ],
})
// Call stopJourney() during teardown.
~~~

Author points for the actual lane. A child's car can leave a garage, follow the itinerary and park beside the venue. Use a photographed model with clean edges, matching perspective, contact shadow and wheels synchronized with travel when visible. A painted angel can drift from the arch toward the next floral frame on a shallow arc. Keep an independent inner layer for wings or wheels. Never force a mascot onto an unrelated brief.

For narrow layouts move the lane into a safe illustrated strip or substitute a shorter local reveal. Under reduced motion place the object at a meaningful static anchor. Verify forward, reverse, interruption, end pose, no sideways overflow and no collision with text at each supported size. Review desktop first, then phone and tablet under the project's review order.
