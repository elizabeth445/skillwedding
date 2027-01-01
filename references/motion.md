# Entrance, visual pacing and guest interaction

## Opening contract

The root or main welcome address, including a home anchor, displays a complete closed entrance on a fresh visit. Ready, playing and open are distinct states. Use one generous semantic button positioned over the recognizable pressable object, with an accessible name and Enter or Space support. A circle added somewhere on the screen must not become an unexplained trigger. Include visible action copy only when it resolves uncertainty, and style it as part of the composition. Keep date, city, long introductions and conspicuous skip instructions out of this closed scene. Offer Escape, reduced-motion entry and an unobtrusive fallback to essential content. A direct guest-task link such as RSVP can bypass entry.

Center the visual silhouette and give the full motion safe space in the viewport. Read [entrance production](entrance-production.md) for material and centering requirements, and the [local recipe options](recipe-integration.md) before building the timeline. When adding fine-pointer parallax to a suspended prop, animate an outer stage layer independently from the contact animation. Stop its pointer owner as soon as guest playback begins and return to neutral for reduced motion.

Storyboard the following beats using the event's actual subject and material. Plan the first and last frames as different compositions.

1. **Ready.** Build a still that reads as a complete invitation object or stage. Use convincing weight, depth, light, foreground and a cue for where to press. Keep the open page out of the initial view and tab order. Match the subject, object scale and camera across the layers that must interact.
2. **Contact and anticipation.** Respond on activation. A latch takes weight, a fold lifts, or tension builds at the actual press point. Make the cause visible close to the action. Use a brief beat for contact, then let the main movement take its time.
3. **Change and handoff.** Move parts from their real pivots or through an authored sequence with clear layer order. Compose one recognizable midpoint before the reveal. Carry a shape, framing edge, light or camera movement into the hero when it fits. Hold the hero long enough to read it and focus its meaningful entry point. Avoid double headlines, an unexplained cut and a generic overlay fade as the main action.

For a cinematic entrance, try roughly 2 to 4 seconds from activation to the settled view, then tune the pacing by watching playback. This is a starting range. Cut idle time and keep the skip immediate. If a scene needs depth, use a well-framed push-in, changing foreground scale or occlusion as deliberate parts of the reveal. Keep camera motion restrained around real text.

## Motion through the page

Build clear moments along the guest journey. For a full feature-rich invitation, plan two visibly different motions past entry, placed in meaningful sections, plus one optional guest-driven interaction that adds value. RSVP feedback and ordinary hover belong to basic UI polish. A thin accent line or a repeated fade on blocks cannot carry the motion plan. A brief explicitly requesting quiet motion can use lighter takes with the same coherent design.

| Guest's moment | Starting point | Keep easy to use |
| --- | --- | --- |
| Find and remember the date | Print or assemble the visible calendar, reveal the marked day as the composition settles, or bring a large date into alignment with its month grid | Date, start time and zone are readable immediately. Keep the countdown stable and use a separate download action |
| Learn who is inviting them | Change between genuine shots, use a measured crop or reveal a supplied story in photo spreads | Text and captions stay readable. Keyboard and touch can operate gallery controls |
| See the program or learn where to go | Let a thematic physical object unfold the program or open a useful wayfinding view | Native scroll, visible program times, address and route link |
| Understand dress code or reply | Use staggered garment detail crops, or let a saved RSVP settle into a tasteful confirmation composition | Keep guidance in text, samples noninteractive unless they do something, and confirmation conditional on actual success |

Plan smooth wheel scrolling for a rich desktop invitation, using the local Lenis adapter when compatible. Keep touch scrolling native, and use native scrolling for reduced motion or an already suitable project scroller. Start the scroller after opening. Maintain one animation frame owner and account for anchors, focus and scroll restoration. A guest who scrolls quickly, reverses direction or jumps to a section should see a coherent page. Alternate activity and stillness, and give presses immediate feedback. Use the local scroll recipes for background depth, photo progression or a thematic foreground. Essential content remains in normal flow.

## Implementation and failure paths

Give each animated property a single owner. Start with CSS and layered original or approved raster images. Use a timeline for synchronized parts or a short original image sequence for necessary deformation. Keep Blender, 3D figurine construction and heavy renderers outside ordinary invitation production. Use real DOM controls and copy around rich media. Scope preloads to the opening and first useful view, load later art as needed and keep the fallback readable. The recipe modules contain working mechanics; adapt their visual art, timing and composition for every project.

Allow one opening sequence at a time. Ignore duplicate starts during playback. Complete, skip, interrupted playback and missed end events reach the same usable open state. Cancel active work, remove the foreground from hit testing and focus order, and release scroll locks. For reduced motion, show a distinct static closed entrance with an immediate guest-controlled handoff. If essential scene artwork or JavaScript fails, leave a usable entry and accessible essential details without a blocking overlay. Restore focus deliberately. Respect direct task links. Avoid autoplay sound. Where sound is explicitly requested, use approved material with an obvious mute or play control.

Verify the choreography and recovery with the [Chrome motion checks](development-and-release.md#motion-checks-in-chrome).

