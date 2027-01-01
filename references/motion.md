# Motion direction and implementation

For a full invitation, plan three levels of motion in a few lines: the opening, one moment inside the page and feedback on controls. Give each movement a trigger and a useful end state. For an existing site, use the section that matches the requested work.

## Choose an effect from the section

Walk the section map and make these choices yourself when the brief leaves the motion open. Use the examples below as prompts for inventing a scene that fits the current event.

1. Give each section a job from the guest's point of view. Decide what should be clear first, what can become a memorable detail and what should be instantly usable.
2. Look for an object, image, word or relationship already present in that section. Choose the idea the guest should see in motion: something unfolds in order, parts come together, a foreground object reveals a detail, or a control visibly changes state. Carry through a material or gesture from the opening where it fits.
3. Pick the trigger and technique for that idea. An accent coming into view can use a short, one-time reveal. Spatial relationships can use a small difference in layer depth. A sequence can follow reading order. A user action calls for immediate state feedback. Save sustained scroll-linked movement for a moment where following the progress adds something.
4. Sketch the strongest candidate with its initial view, what moves, what stays still and the final view. If it looks generic, try a different action grounded in the event's material. If it competes with the information or action, move the effect to an adjacent decorative layer or keep that section static. Use the strongest idea without asking for a separate creative decision for each block.

When reviewing the page, look for rhythm across sections. A prominent scene can be followed by calm reading space. Ask whether the effect could be dropped unchanged into an unrelated site. If it could, refine at least one of the subject, material, timing or way it hands off to useful content. For controls, judge whether feedback makes the current state easier to recognize.

## Opening

Storyboard three beats before implementing. Establish the first image and action, describe the physical or typographic change, and define the first readable view and its next action. Identify the foreground layers, their order and the part of the picture that must stay clear. Carry one material or gesture into a later section.

- **Curtains or doors.** Gather fabric along a track or swing doors from their outer hinges. Stage the shadows and silhouettes so the invitation appears between the moving pieces.
- **Construction or cars.** Join a small group of textured blocks around a date, or have an illustrated car roll in and tow the invitation into place. Give contact and settling a readable beat.
- **Paper or no fixed theme.** Let a letter clear the flap before it passes in front, or let a photo crop open to reveal the hosts' names. Base the composition on the available portrait, stationery material or the event's typography.

Use original or approved raster art, layered planes, CSS perspective and transforms. Match asset light and perspective, and keep separate the pieces that actually move. A short CSS sequence suits a small scene. Use a single GSAP timeline for tightly timed layers when it helps. Use a short image sequence when surface deformation defines the effect and a small number of planes cannot sell it. Keep optional scene assets out of the path to readable content. Consult the [material reference library](effect-library.md) for a relevant mechanism and keep 3D modeling tools and custom render pipelines out of a standard invitation.

Model the opening as ready, opening and open. Repeated activation during playback keeps one running sequence. An immediate skip and completed playback reach the same open state. Cancel pending motion and remove the departed overlay from pointer interaction and the tab order. After a guest-triggered open or skip, move focus to the revealed content. If assets or scripts fail or motion is reduced, provide immediate access to the readable invitation. A direct link to event details or RSVP should land at its target.

## Scroll moments

- Pick the section with the strongest connection to the event's visual idea. For a textile-led design, fabric swatches might fan into place beside dress guidance. For a stationery-led design, a print-like fold might organize a program. A road-trip theme might reuse the movement of the opening car to reveal a venue photograph. Keep functional information readable throughout.
- Design one such moment for a new full invitation. Add another only if it creates a different useful effect. For most sections, compose a strong static view. Avoid replay on every scroll pass or sending rows of content through the same generic fade.
- Prefer a one-time viewport entry for accent layers. Use a scroll-linked timeline when progress along a scene has a clear visual role, keeping ordinary scrolling and anchor navigation intact. Keep important text, links and controls visible while waiting for an observer, asset or timeline. Let deep links and keyboard focus reach the section immediately.

## Feedback on controls

- Give primary buttons and interactive controls immediate visible press, focus and selected feedback where applicable. Use a brief surface or opacity change or a small press transform. Around 120 to 200 ms is a starting point for short visual transitions. Keep focus styling immediate and visible. Start the real action on activation and show loading, success or error as the action changes state.
- For a dropdown or disclosure, update its semantic state and usability on activation. A short fade or shift may accompany the change. A quick second click must leave it in the latest requested state. Provide keyboard access and restore focus when closing a panel moves focus out of it. Use the same behavior on touch without depending on hover.
- Animate informational dress-code swatches as decoration. Keep button and selection behavior for choices the guest actually makes, such as attendance, a meal or an event session.

## Build and hand off

- Keep one animation owner per element and property. Coordinate overlapping layers in one timeline or split transforms across nested elements. Prefer named transitions and transform or opacity for motion. Keep stable space for images and text, and remove timelines, observers and event listeners on teardown.
- Respect `prefers-reduced-motion` for entrance, scroll and controls. Use settled views and non-motion state cues when enabled. Reuse the project's motion tools. If a layered GSAP scene needs specialist help, consult only the relevant chapter of the [GSAP docs](https://gsap.com/docs/v3/GSAP/) or an installed GSAP skill. For targeted timing or interruption review, consult [Emil Kowalski's motion skills](https://github.com/emilkowalski/skills) if helpful.
- Run the [Chrome motion checks](development-and-release.md#motion-checks-in-chrome) before the first showing and repeat affected checks after changes.
