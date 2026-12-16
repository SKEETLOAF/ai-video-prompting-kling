# Advanced light, atmosphere and finishing
Read when lighting is a storytelling device, the user wants a distinctive look, or multiple shots must match. Start from a source and the intended visible result. The generator does not necessarily simulate a physical lighting rig or calibrated colour pipeline.

## Light design: establish source, quality, contrast, colour, reach
Key = dominant shaping light; fill = light reducing contrast; negative fill = removal of ambient/reflected light, not a negative-valued lamp; rim/backlight = outline from behind; practical = visible light-producing object; bounce = light returned from a surface. Not every shot requires all five. Source apparent size controls softness, relative to subject. Distance, orientation, occlusion and material influence falloff and response; inverse-square falloff is an approximation for a point-like source, not a universal prompt formula.

| Need | Visible instruction |
|---|---|
| Soft directional daylight | Large overcast window on the character's left; broad gradual shadow transitions; darker far cheek |
| Hard directional sunlight | Low sun through narrow doorway; crisp rectangular shadow across floor and face |
| Low-key / chiaroscuro | Small pool of light from desk lamp, deep but readable shadow masses, no competing rim |
| High-key | Broad even illumination, lifted shadow detail and subdued contrast, retain contours |
| Negative fill appearance | Near cheek lit by window, opposite cheek falls into rich shadow; wall on shadow side stays dark |
| Mixed sources | Cool sky fills the room; amber lamp illuminates only the nearby table and hands |
| Silhouette | Bright background behind subject; face remains mostly unlit, outline clean |
| Moving source | Passing train windows sweep bands of light over fixed columns, then return to dusk |
| Interactive supernatural light | Warm pulse from the orb illuminates fingers and nearby wall, weakens with distance, then fades with orb |
| Graphic anime lighting | Two-tone cel shadow shapes remain consistent with the source; no photo-texture on skin |

Keep a location-level lighting map: source position relative to fixed architecture, colour, softness, reach, time, and intentional changes. When reversing camera, world-space sources stay put; screen-side appearance may reverse. If a source moves with an actor, describe how shadows and highlights move. Protect readable skin tones and character-local colours without flattening intentional darkness. Color temperature is a physical property and perceived warmth depends on balance; use visible relationships rather than fake Kelvin precision.

## Atmospheric lighting and volumetrics
Fog, haze, steam, dust, rain and smoke scatter and/or absorb light. A visible shaft requires both a source and scattering medium, often shaped by an occluder. More density reduces distant contrast; it does not automatically improve quality. Separate atmosphere depth from optical defocus.
- Thin haze: distant architecture lower contrast; near faces and hands remain clear.
- Window beam: sunlight passes through a high opening, visible in sparse suspended dust; beam stays anchored as camera moves.
- Ground fog: cool shallow layer hugging stones, drifting along ground; distant lower legs partly obscured.
- Steam: localized plume above hot liquid, rises and diffuses; surrounding room remains clear.
- Rain: backlit drops against a dark region, wet stone reflects source as broken streaks; no glowing rain everywhere.
- Smoke: define origin, airflow, rising/diffusing behavior and eventual visibility.
- Underwater: specify attenuation and scattered light, moving caustics only where motivated by water surface and illumination.
- Light through leaves: broken moving shadows on ground, caused by swaying foliage. Keep direction coherent.
Use only the effect the scene needs. Avoid universal fog, beam, bloom and particles. Atmosphere must not hide essential action or become an unrelated transition.

## Material and reflection
Matte surfaces spread light; polished surfaces produce directional highlights and reflections; roughness broadens specular highlights. Metals and glass have distinct optical behavior. In stylized work simplify into authored highlight shapes and shadow tones. Wetness is surface response, not an automatic gloss on every object. Mirrors/water reflections must match world-space positions and timing; use a reference when pivotal. Emissive surfaces illuminate nearby surfaces where appropriate, but a painted graphic glow need not be physically literal if the style says otherwise.

## Colour design versus grading
Production design selects colours of objects and locations. Lighting changes how they appear. Correction matches exposures, balance and continuity; creative grading gives the sequence an intentional tonal and chromatic treatment. Choose a base, one or more accents as warranted, and the trajectory across scenes. Preserve established local colours and readable skin, unless deliberate stylization changes them. Color is contextual; no universal emotion mapping.
- Deep blacks: specify which regions may lose detail; keep focal silhouettes.
- Lifted shadows: dark areas retain a visible grey/colour floor; don't add global fog to imitate it.
- Soft highlight roll-off: bright skin/window edges transition smoothly toward white; retain texture until deliberately clipped.
- Desaturated background with selective accent: limit the accent to the relevant prop or character, preserve its role across cuts.
- Monochrome: compose in value, texture and shape; avoid random coloured highlights.
- Restricted palette: specify object colours and illumination together, not an arbitrary filter applied to everything.
- Colour script: entry palette -> motivated or expressive shift -> exit palette; track scene-to-scene consistency.
Exact matching, transforms, LUTs, scopes and delivery colour space belong to post unless supported by actual tool controls. Don't claim log footage, HDR, film stock or calibrated LUT from prose. Match clips first, then apply the shared creative finish; avoid applying an input transform twice.

## Film-inspired finish (choose selectively)
Grain = evolving fine texture, not stationary dirt or heavy noise. Halation = subtle warm fringe near strong bright edges in an emulated film look, distinct from general optical diffusion/bloom. Highlight diffusion softens/spreads bright detail; lens flare comes from bright source entering optics; gate weave is slight frame instability, usually unnecessary. Print-like colour response and tonal curve are separate from texture. A vintage look can be clean and a modern look can be soft. For crisp anime use restrained or no grain, preserve contour stability; apply consistent grain in post when it matters. Do not stack every analog artifact.

Example: "Cool grey-blue dusk, warm practical light on hands and cup, shadow detail retained in the black coat. Bright window transitions softly toward white; restrained fine moving grain, no broad glow. Preserve the same tonal balance through the reverse shot."
If the reference already establishes a look, only describe authorized lighting or grading changes and critical invariants. If a precise grade is essential, supply an approved look reference and match in post rather than trusting exact numeric values.

Sources: Russell Sharman's cinematography chapter (LibreTexts) for key, fill, back light and low-key; Blender Volume Scatter/Volumes documentation (scattering and absorption); Adobe colour correction/grading guides; Color Finale film-emulation documentation (grain, halation). Negative fill, bounce, practicals and the inverse-square caveat are standard lighting practice, not from these pages. See sources.md. No model-specific outcome claims.

## Mood progression in drawn urban suspense
Plan a shot-level value and color script with persistent practical sources. Example: warm doorway is an inviting focal shape during urgency; its moving light disappears with the departing train; cool station pools and dark negative space dominate the moment of loss; a silhouette emerges from shadow into an established pool of light; hard-edged facial shadow and a small motivated highlight on steel carry the threat. This is a change in emotional emphasis through real source changes, framing, acting and exposure of existing geometry, not an arbitrary color grade switch. For OVA-style scenes use opaque ink-bounded shadow masses, colored reflected accents, painted broken wet-floor reflections and sparse rain backlighting. Avoid uniform ambient fill, airbrushed plastic gradients, global specular gloss, ray-traced-looking mirrors, excessive bloom and artificial rim lights on every figure. Let faces be dark where appropriate without losing complexion or key expressions. Check the image at small size and in grayscale for focal hierarchy. Do not make all dramatic scenes dark or apply the same palette universally.
