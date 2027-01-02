# Motion lab

From the skill directory use Node 24, Google Chrome and `npm ci`, then `npm run demo`. Open /examples/motion-lab/ on the printed local URL. Hash #1 through #85 selects a study. Click the stage to restart or drag the time control in either direction. Scroll studies respond to real document position. The ten briefs link a board and four candidate actions each. These are mechanical studies with shared scenery. Never copy the lab page into a guest project.

| IDs | Purpose | Integration |
|---|---|---|
| 1 to 20 | gate, sleeve, book, shutter and other openings | use one physical action with mountOpening |
| 21 to 40 | depth, route, timeline and framing | scrub a decorative wrapper within a real section |
| 41 to 55 | exposure, lens and moving light | one ambient change with a quiet hold |
| 56 to 75 | press feedback | separate the effect from the real immediate action |
| 76 to 85 | title entrances | short display text only |

Source of truth for names, target layers, destinations, time and easing is [catalog.js](../assets/motion/catalog.js). [Lab markup](../examples/motion-lab/lab.js) and [CSS](../examples/motion-lab/style.css) show layer positioning. Choose by event semantics. Test names in the installed language. Keep wrappers free of other transform owners. Copy the relevant recipe plus its imports. GSAP runs the timeline. Lenis is optional for wheel smoothing through mountSmoothScroll. Keep native touch and keyboard. Never double-drive a timeline.

```js
import { catalog, compose, bindEffect } from './catalog.js'
import { mountOpening } from './opening.js'

export function mountScene(ui) {
  const id = catalog.findIndex(effect => effect.name === 'Сургуч')
  const entrance = mountOpening({
    ...ui,
    build(master) {
      master.add(compose(id, ui.layers).paused(false), 0)
    }
  })
  const depth = bindEffect('Планы', ui.landscape, { section: ui.venue })
  const press = bindEffect('Нажим', { card: ui.mapLabel }, { trigger: ui.mapLink })
  return () => { press(); depth(); entrance.destroy() }
}
```

Supply entrance, content, trigger and focusTarget as DOM nodes. In layers supply seal inside flap, letter and pocket sharing an offset parent with the flap. Keep the flap above the pocket, the pocket above the letter. Provide vertical travel space. Rebuild geometry on resize or finish entry safely. In landscape provide bg and card. Use a real map href. For outfit selection use mountOutfitPicker from interaction.js. Use mountJourney in scroll.js for custom waypoint paths. Clean up all bindings on unmount.

If local code cannot represent the physical action, inspect an appropriate [study](studies.md), consult [GSAP](https://gsap.com/docs/v3/) or [scroll examples](https://scroll-driven-animations.style/), verify rights and prototype a dedicated scene. Record the observed behavior and test it locally before adding a recipe. A link alone supplies no motion.

Run `npm test` for Chrome checks and `npm run build` for a static build. Tests compare start and midpoint screenshots at 375 px and inspect timeline changes, geometry, navigation and interruption. Manually evaluate realism, pacing, typography and meaning.

Demo sources only. [Jacquard](https://polyhaven.com/a/quatrefoil_jacquard_fabric) and [marble](https://polyhaven.com/a/marble_01) from Poly Haven under [CC0](https://polyhaven.com/license). [Crab Nebula](https://images.nasa.gov/details/PIA17563) credited in the demo footer. Do not assume rights for reuse in a client campaign.
