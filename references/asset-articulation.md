# asset articulation

Plan the rig before requesting imagery. For each moving part specify its pivot in normalized source coordinates, resting scale, depth, maximum travel, hidden overlap, cast shadow and static fallback. Request aligned transparent layers on one canvas with a clean plate behind every moving part. Inspect at both extremes over light and dark backgrounds. Reject a second baked-in copy under the moving part.

| Object | Separate layers | Alignment test |
| --- | --- | --- |
| Carriage | chassis, axles, wheels, cradle, flowers, shadow | hubs track axles, rims touch ground |
| Balloon | envelope, rigging, basket | taut lines meet basket at peak |
| Flowers | stem, rear, middle, near clusters | stems stay attached |
| Bow | knot, loops, tails | knot holds until released |
| Envelope | back, letter, pocket, flap, seal | flap turns on fold and paper stays inside pocket |
| Candle | wax, wick, flame, spill | flame base stays on wick |
| Party balloons | each balloon, cord, anchor | cord length limits drift |
| Clothes | rail, hooks, hangers, cloth, shadows | hooks remain on rail |
| Blocks | individual cubes, contact shadows | baseline and occlusion survive stagger |
| Jewelry | cut geometry, metal, environment, light | reflections respond to normals |

With flattened art isolate only genuinely separable regions. Keep fused details together or obtain new layers. Use reversible masks and compare the resting composite to the source.
