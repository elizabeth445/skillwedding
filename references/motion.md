# Entrance, visual pacing and guest interaction

## Opening contract

The root or main welcome address, including a home anchor, displays a complete closed entrance on a fresh visit. Ready, playing and open are distinct states. CTA and object belong to one composition. Make the tappable area generous, use a visible plain-language action label and support Enter or Space. If the object and label both act as the trigger, expose one accessible control. A quiet skip affordance stays available. A link explicitly targeting a guest task such as RSVP can bypass entry. Keep that choice separate from links guests normally receive.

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

Use normal scroll, and keep scrolled content and links available without waiting. A guest who scrolls quickly, reverses direction or jumps to a section should see a coherent page. Build pacing with alternating moments of activity and stillness. Use short and immediate state feedback on interactive controls. Omit novelty interactions without a role in the guest experience.

## Implementation and failure paths

Give each animated property a single owner. Start with CSS and layered original or approved raster images when they can sell the action. Use a timeline for synchronized parts, a short image sequence or original video for deformation that needs it, or 3D only when the shot actually depends on geometry and the project can support it. Use real DOM controls and copy around rich media. Scope preloads to the opening and first useful view, load later art as needed and keep the fallback readable.

Allow one opening sequence at a time. Ignore duplicate starts during playback. Complete, skip, interrupted playback and missed end events reach the same usable open state. Cancel active work, remove the foreground from hit testing and focus order, and release scroll locks. For reduced motion, show a distinct static closed entrance with an immediate guest-controlled handoff. If essential scene artwork or JavaScript fails, leave a usable entry and accessible essential details without a blocking overlay. Restore focus deliberately. Respect direct task links. Avoid autoplay sound. Where sound is explicitly requested, use approved material with an obvious mute or play control.

Verify the choreography and recovery with the [Chrome motion checks](development-and-release.md#motion-checks-in-chrome).
