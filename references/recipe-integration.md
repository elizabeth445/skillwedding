# Use the local motion code

The modules in `assets/motion` are original implementation recipes distributed with this skill. Copy only the needed modules into the site's source and import them through the existing bundler. Use the project's compatible GSAP, Lenis and React versions and lockfile. Read instructions without installing anything. For demos and tests follow the [lab setup](lab.md). These modules implement mechanics. The scene still needs approved event-specific art, contact points and composition.

## Select by the visible result

| Need | Local implementation | Required scene work |
| --- | --- | --- |
| Gate, album cover, theater panels | `hingedReveal` in `opening.js` | Separate left and right raster parts, an aligned perspective container and light if useful. Curtains need independently posed fabric layers if folds change |
| Ticket tear, tag or invitation sleeve | `tearTicket` in `opening.js` | Body and stub aligned along the seam, separately authored torn edges and an opening composition |
| Construction pieces, controlled objects, foliage | `separatePieces` in `opening.js` | A few recognizable pieces with contact shadows. Change paths for assembly or a subject-specific mechanism |
| Paper flap and card | `liftLetter` in `opening.js` | Real flap hinge, pocket in front, letter behind. The card clears the pocket before its stacking order changes |
| Real wax closure and a letter | `openSealedLetter` in [material-scenes.js](../assets/motion/material-scenes.js) | Attach the seal inside the moving front face of the flap. Use backface visibility on each face and match the reverse lining. Calculate `clearance` and `lift` in CSS pixels for the actual card and pocket before playing |
| Photographic album | `turnAlbumCover` in `material-scenes.js` | Matched cover faces, a stable spine and the revealed spread. Use a Y-rotated back face |
| Fabric reveal | `drawCurtains` in `material-scenes.js` | A stable rail, independently posed fabric, and optional rear light. Fine-tune the shift to the actual folds |
| Sleeve and printed portrait | `slidePhotoSleeve` in `material-scenes.js` | Static sleeve and supported lip. Give `clearance` enough distance for the photo to clear before its stacking order changes |
| Suspended entrance object | `mountPropParallax` in `material-scenes.js` | Fine-pointer tilt on a separate outer carrier. Call its disposer at press, before skipping and when unmounting |
| Moving photographic environment or image reveal | `mountScrollDepth` in `scroll.js` | An overscanned background, optional foreground and image crop. Select the necessary tracks, keeping text on a stable sibling |
| Program or calendar entries settling into place | `mountProgram` in `scroll.js` | Actual DOM entries with readable times. Adapt staging and rotation to the concept |
| Smooth wheel scroll | `mountSmoothScroll` in `scroll.js` | One owner per page, started after opening. Native touch, anchors, reduced-motion handling and disposal |
| Dress-code outfit preview | `mountOutfitPicker` in `interaction.js` | Aligned approved images with the same people, pose and lighting, actual changed garments, text color names and a status element |
| Program details or practical questions | `mountDisclosure` in `interaction.js` | A button with `aria-controls`, a matching panel ID, natural content and stable layout |

Expand these mechanisms by changing the image, physical construction and choreography. Choose based on the guest journey. The [centered entrance guide](entrance-production.md) governs the closed composition and source material. Add `.centered-entrance` to the entrance shell, place one `.scene-stage` in it, and size the visible art to preserve the whole opening's motion envelope. The stage is a layout aid; use the actual screenshot to calibrate optical centering. Position supporting copy so it cannot push the object into a side column.

## Opening wiring

Render the essential invitation visibly in the initial HTML and keep the enhancement entrance `hidden` until initialized. Use an actual button for the contact point. Initialize after the essential scene images have loaded or decoded, with an asset error path that keeps content available. A broken image should never become the invitation object. Use the opening control's `.skip()` for Escape alternatives, loading recovery or a discreet optional continue control.

```jsx
import { useEffect, useRef } from 'react';
import { mountOpening, tearTicket } from './motion/opening.js';

function TicketEntrance() {
  const root = useRef(null);
  useEffect(() => {
    const node = root.current;
    const controller = mountOpening({
      entrance: node.querySelector('[data-entrance]'),
      content: node.querySelector('main'),
      trigger: node.querySelector('[data-open]'),
      focusTarget: node.querySelector('h1'),
      build: tearTicket({ ticket: node.querySelector('[data-ticket]'), stub: node.querySelector('[data-stub]') }),
      bypass: window.location.hash === '#rsvp',
    });
    return () => controller.destroy();
  }, []);
  // In the actual page supply aligned ticket art and site-specific styling.
  return <div ref={root}>
    <section data-entrance hidden className="invitation-entrance centered-entrance">
      <div className="scene-stage">
        <button type="button" data-open className="scene-trigger" aria-label="Відкрити запрошення">
          <span data-ticket className="scene-object">
            <img src="/art/ticket.webp" alt="" />
            <img data-stub className="scene-part" src="/art/ticket-stub.webp" alt="" />
          </span>
        </button>
      </div>
    </section>
    <main><h1 tabIndex={-1}>Імена пари</h1>{/* Complete event sections */}</main>
  </div>;
}
```

The example shows the integration shape. In production, place each ticket layer in its aligned layout, preload only critical art, add the complete event content and honor asset readiness before mounting. Initialize scroll effects once the revealed layout is visible. Use an idempotent owner for onOpen effects.

For a sealed letter, mount idle parallax only after the still has loaded. Pass a stable surface and independent carrier to `mountPropParallax`. Wrap `build` so it stops idle parallax before constructing the opening timeline. Stop it again in `onOpen` to cover Escape, direct-task bypass and reduced motion, and revert it on cleanup. Use the same visual prop before and after contact. Frame the fully open flap and the rising card at the shortest agreed desktop height.

## Scroll lifecycle

Mount section effects after images, fonts and the opening layout settle. Call `ScrollTrigger.refresh()` after actual layout changes. Each recipe returns its cleanup function. For asynchronous smooth-scroll mounting, account for React unmount during the import.

```js
let disposed = false;
let stopScroll;
mountSmoothScroll().then(stop => {
  if (disposed) stop();
  else stopScroll = stop;
});
// Use in the enclosing effect's cleanup:
const cleanup = () => { disposed = true; stopScroll?.(); };
```

Import Lenis' supplied CSS in the site when using it. Avoid another smooth-scrolling engine or another RAF loop. Keep anchors, keyboard, touch and nested form scrolling working. Disable smoothing for reduced motion. A host with an existing owner should integrate with it instead of mounting this adapter.

## Outfit and disclosure wiring

Outfit layers share a grid area inside `.outfit-stage`. Let the visible layer establish the container size and use consistently sized images. Buttons are actual `button` elements, supplied in the same order as the layers. Set `data-label` to the garment or color name, use `aria-pressed` as supplied by the recipe, and keep a visible instruction when the color samples are selectable. The status element uses `aria-live="polite"`. For purely informational fabric samples, use static swatches and no pointer affordance.

The picker changes to the latest selected layer even during an interrupted transition. Check the faces, hands, clothing and shared edges of all variants. A hue rotation of the whole portrait can alter skin and is unsuitable. Generate isolated garment variants or mask the clothing cleanly. A caption change alone fails a promised outfit interaction.

The disclosure button requires `aria-controls="panel-id"` and a panel with that ID. Keep at least the essential program time and title outside the collapsible panel. Use visible focus and real text. Test rapid reversal while the panel is moving and dynamic content height.

## Extend with verified references

Read the focused source component before importing it. Check its license, dependency versions, keyboard behavior, rendering cost and lifecycle. Bring in only the selected component and required resources. Record its upstream URL, revision and license in the project's existing license record. If the source is unavailable, use the local mechanism or report the specific missing reference. Keep referenced artwork and commercial site code out of the skill unless redistribution is authorized.

- [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) for scoped preference handling and teardown
- [Lenis](https://github.com/darkroomengineering/lenis) for the current GSAP ticker integration and CSS
- [Motion](https://github.com/motiondivision/motion) for state, layout and gesture implementations
- [React Bits](https://github.com/DavidHDev/react-bits) for selected image, typography and interaction techniques, with each component's current license checked before reuse
- [Codrops](https://tympanus.net/codrops/) for image composition, scene choreography and demos with their own code licenses
- [21st.dev](https://21st.dev/mcp) for available free component search and review. Use only capabilities available without paid credits, requested API keys or component publication

Reference examples that only show a video or a screenshot are visual studies. Local modules provide runnable code for ordinary mechanics. Open only the reference relevant to the missing effect, inspect it, then adapt to the specific invitation.
