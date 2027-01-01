# Art direction and visual review

## Design the whole invitation

Find one detail peculiar to this couple, host or event. Derive the mechanism, materials and visual language from it. Compare two fundamentally different opening ideas before committing, even if only one is presented. Ask what the guest would see and do differently for each. A visual motif can recur as a scale, shape, crop or material rather than as the same decorative asset.

For wedding work, apply the [owner's thirteen reference studies](owner-wedding-references.md) to the composition and guest sequence. Design a centered still-life entrance first, with typography and action sharing its axis. Use event-specific material and photographic detail. Let the opened page alternate distinct reading surfaces and scale, with restrained continuity across sections. Develop the desktop first and make the responsive translation after owner approval.

Design at least three distinct visual compositions before implementation: the closed invitation, the hero after it opens and an important later section such as date, dress code or RSVP. Then diagram the order of the rest in a few words per section. Choose where the page changes scale or tone, where it slows down, and where it asks the guest to act. Include an obvious visual turn after the hero. One repeated text-and-image split across the page fails this check even with a new photo in each split.

Approaches worth exploring include a full-bleed authored scene, typography integrated with an image or substantial contrast between a photo spread and an intimate date composition. Use an intentional signature, recognizable image hierarchy and physically plausible materials. Borrow the principle from references, avoiding their exact crop, image, copy and composition. Skip vendor chrome, app or store navigation, decorative overlines and stock ornamental detail. Commission or generate cohesive floral, lace, foil, stitched or watercolor artwork when the chosen design calls for it. The names or occasion may be an identity. A vendor credit appears only if explicitly requested.

## Type and writing

- Choose display and reading roles around this event's voice, with a purposeful letter shape and scale. Do not reflexively reuse the previous site's headline family, contrasting italic suffix, left-copy layout or the same beige palette. Let the subject decide. Compose the chosen names, date and headings in the real typeface before coding the whole page.
- Use the [wedding type roles](wedding-design.md#type-and-materials) for stationery. For other briefs choose type by language, mood and hierarchy. Check licensed local WOFF2 and distinctive rhythm, weight, width and spacing, with text that sounds like the hosts.
- Verify actual Ukrainian glyphs, including Ґ, Є, І and Ї, line endings, long names and numerical widths. Use licensed fonts and load only needed weights and character subsets. Guard essential type against bad image contrast, collisions and clipping across the agreed review sizes. Keep compact utility copy readable.
- Give a wedding a personal welcome in the hosts' voice and a closing with substance. Build a story from supplied facts or explicitly fictional demo facts. Keep useful explanatory text, including attire, arrivals and when to reply. Remove placeholder prose, empty boilerplate and captions which repeat their titles. A large heading and a terse label alone cannot carry every section.

## Give every asset a job

- Plan a shot list before generating or sourcing. Separate entrance object or environment, revealed key image, supporting moments from different angles or distances, and details needed by later sections. For example, a full-body shot, a candid interaction and an object detail have different purposes. Repeated crops of the same pose are one shot. Choose orientation and safe space for text or movement at the intended crop.
- Prefer approved original assets. For missing portraits use requested temporary generated characters, keep identities consistent and disclose replacements at owner handoff. For an essential venue image use a verified photo with permission or choose a different visual device. Label concept material accurately and avoid presenting it as evidence of the real place.
- Review people, contact points, materials and lighting at final size. For a mechanical entrance verify pivots, shafts, seams and separate moving pieces. Reject artwork with cheap stock poses, deformed hands or equipment, fake lettering, inconsistent perspective, or the same texture stretched across unrelated surfaces. Rasterizing weak imagery does not improve it.
- Use semantic HTML for guest text and interactive controls. For realistic props, use authorized photographs, original photoreal layers or captured motion, with CSS handling position, depth and lighting support. A primary prop constructed only from colored CSS polygons does not qualify as a material asset. Review edges, paper thickness, visible fold faces, and lighting at the scale of the real first screen. Guest-facing SVG, flat vector-style artwork and emoji are excluded. If a purely informational color sample accompanies dress guidance, make it look like a sample rather than a button.
- Compose backgrounds as part of the scene. Use coherent photographic light, tactile material, intentional color or a layered environment when the concept needs it. Add subtle scroll-linked depth to a dedicated visual layer if it helps the experience. Keep text and controls stable. Avoid random concentric lines, generic gym diagrams, synthetic noise overlays or moving shapes without a role.
- When the brief supports interactive attire, show clearly posed outfit references and let named color controls change the garment visually. Use the local picker with aligned image variants and verify them in Chrome. Keep skin, faces and lighting consistent. A static palette is appropriate only when no changing outfit was promised.

## Review the design

Inspect full-size captures of the closed entrance, the revealed hero, the calendar or date, the dress code if applicable, RSVP, and a full-page overview. Watch the entered page at normal speed. Check each against the brief and the three compositions, then make corrections in the browser.

- **Entrance:** a guest instantly knows where to act. The first frame looks authored and the midpoint tells a story. The revealed frame clearly changes the experience.
- **Specificity:** the site would look wrong if the names, event type and portrait were swapped for different hosts. If the page still works unchanged, rethink the visual decisions before showing it.
- **Variety:** at least one high-contrast change in framing, tone or image scale after the hero and different treatment for key blocks. A stack of alternating photo/text splits, a token animated line and the recurring use of indistinct portraits are reasons to revise.
- **Completeness:** a fresh viewer can spot the date, countdown when applicable, location, dress guidance and the next action without reading the code or guessing. An .ics link does not make an on-page date design. The welcome and closing sound like people inviting guests.
- **Finish:** check crops, hierarchy, line breaks, negative space, visible focus, controls fitted to the design, and that imagery and words read at real size. Omit proof bars, vendor stamps and unnecessary technical labels.

The specificity and finish checks adapt ideas from [Hallmark](https://github.com/Nutlope/hallmark) (MIT) and Damir Sokolovsky's [Unslop](https://github.com/heydamir/unslop) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
