# Case study 01 — Hotaru / Kurogane
Origin: owner supplied a 45-second theatrical 2D anime prompt, reported as having a solid output. No original video, reference assets, exact generator/version, settings or generation history were supplied. This is textual analysis and a proposed adaptation, not an independently verified reproduction. Do not make JSON the default based on this example.

## Why the blueprint works
It gives two distinct character silhouettes and named costume/weapon states, a persistent shrine location, clear cold-to-gold lighting progression, shot-by-shot pacing, motivated camera coverage, a physical climax, specific Japanese dialogue, sound punctuation and a quiet ending. The armor transformation and emotional arc are not just effects: a defeated apprentice becomes an active combatant. The global constraints protect core continuity. The nine contiguous shot windows sum correctly to 45 seconds.

## Ambiguities to resolve before generation
- The broken shaft becomes a full forged-steel naginata without an explicitly depicted transition. Proposal: the shaft is enveloped in white wind while the new weapon emerges; approve exact mechanism if lore-sensitive.
- A dry gale over wet stone is plausible after rain, but an unchanged residual-wet surface should be explicit if important.
- The attack begins in a blade lock, shatters the opponent's weapon, passes his shoulder, then his armor dissolves. No reason is supplied for the dissolution; propose a visible wind wake crossing the armor seam or preserve the mystery deliberately. Do not invent a bodily strike the brief doesn't specify.
- Shot rhythm is described as alternating scale every cut, but the actual list is more varied; treat the individual shot plan as authoritative.
- Audio silence at 30s conflicts with a thrust that still needs to occur in the 30–36s window. Align the silence to the actual contact in post; exact placement is a creative decision.
- A head-on blade lock is a demanding contact pose; establish a clean two-character contact reference and do not let VFX conceal the weapons.
- 45s and 24fps are final-edit targets, not guaranteed native settings.

## Suggested assets (none supplied)
H0: pre-transform Hotaru, face and full body; black chin-length hair, amber eyes, torn indigo clothing, white hakama, ash and cheek cut.
H1: same person, white/gold solid armor, red-white sash, intact slender naginata. Face unchanged.
K: masked demon-general, black armor, crimson coat, single violet slit and black nodachi.
W: shrine courtyard layout, broken torii, stones and cedar skyline. Add shot-specific compositions as needed.
P0: snapped cedar shaft; P1: intact naginata; P2: nodachi with recognizable silhouette.
B: clean two-fighter blade-contact staging; optional motion reference for the lunge, using choreography only.
Optional approved voices and style anchor. Use native asset handles, not the logical labels above.

## Editorial timeline and native partitions
| Global | Content | Local 3.0 Omni grouping |
|---|---|---|
| 0–5 | Wide approach, Kurogane speaks | A 0–5 |
| 5–10 | Hotaru close-up, resolve | A 5–10 |
| 10–15 | Rise and armor assembly | A 10–15 |
| 15–20 | Transformed reveal | B 0–5 |
| 20–25 | Sprint, cleave and lock | B 5–10 |
| 25–30 | Locked blades, battle cry | B 10–15 |
| 30–36 | Physical lunge, shatter, pass | C 0–6 |
| 36–41 | Skid, antagonist dissolves | C 6–11 |
| 41–45 | Quiet close-up | C 11–15 |

3.0/Omni: three 15s sequences as a starting plan; isolate the transformation (5s) and shattering (6s) if native groups lose precision. Full Kling 4.0: possible 20s + 25s partition at the reveal-to-action boundary, or keep the three groups for easier revisions. The 30s native maximum prevents a single 45s generation. Use approved anchors at boundaries and editorial cuts. Select 16:9 in the UI if available; conform to 24fps final delivery if necessary. Lengths and limits per Kling version are in [models/kling.md](../models/kling.md); check them before planning, since they change.

## Example compiled prompts
These are proposed production prompts, not exact API payloads. Apply shared anchors in each group; use the corresponding actual assets and shot-duration controls. If necessary, send each shot independently.

Shared: Theatrical hand-drawn 2D Japanese anime, clean cel shadows, painted shrine perspective, restrained grain. Same two fighters and courtyard throughout. Cold slate-blue night; Hotaru's white wind and pale-gold sparks later illuminate the foreground without changing the sky. Keep weapon ownership, faces and costume states consistent. Maintain action axis; Hotaru approaches from screen left toward Kurogane on screen right.

A (15s, three shots): 0–5: Wide beneath broken torii, slow push toward kneeling Hotaru holding snapped cedar shaft. Kurogane advances from across the courtyard, dragging black nodachi, violet sparks scraping wet stone. Kurogane, low raspy voice: 「その程度で、何を守れる。」 5–10: Cut to extreme close-up, near-static. Hotaru lifts amber eyes through windblown hair, breathes, quietly says 「……もう、誰にも奪わせない。」 Gold glint in her eyes. 10–15: Cut low, tilt upward as she plants her feet and rises. Ash and talismans spiral inward; white wind encloses her, solid white-and-gold armor plates seat over shoulders and chest. The broken shaft is enveloped in wind; finish with approved transformed weapon/state. Wind, bell, steel scrape; taiko and flute rise with transformation.

B (15s, three shots): 0–5: Frontal medium-wide reveal, slow push. White wind ring sweeps leaves outward; Hotaru wears approved white/gold armor and red-white sash, holding the intact naginata. She lowers its point toward Kurogane. 5–10: Low lateral track, Hotaru accelerates across stone; Kurogane commits to a downward nodachi swing. Their weapons meet visibly in a burst of gold and violet sparks; both feet remain grounded. End in the approved blade-lock pose. 10–15: Tight over-shoulder on Hotaru, both locked weapons still visible. She braces her back foot, teeth clenched, and cries 「断ち切れ！！」. Maintain the contact and spatial axis. Driving battle score and ringing steel.

C (15s, three shots): 0–6: High-angle rising crane, slow motion. Begin at the same blade lock. Hotaru drives forward through the contact, the black nodachi breaks into shards, and she passes Kurogane's shoulder in one grounded physical lunge. Tight white wind follows the weapon path; keep her body traveling through space. End with her moving away from the defeated general. 6–11: Cut wide low, normal speed, slow pullback. Hotaru skids to one knee, blade angled down; Kurogane's armor quietly disintegrates into grey ash and violet embers behind her. 11–15: Locked close-up. Her sash settles off-frame, sparks fade, quiet blue light returns. She exhales and holds a tired, calm gaze. No added dialogue.

## Post instructions
Unify the score across all three clips rather than trusting independent generations to match. Align iron shatter and the proposed 0.3s silence to the approved contact frame; at 24fps use a practical frame-aligned approximation. Keep Japanese lines exact and review performance. Restore ambient wind across cuts, match blue/gold grade and remove unintended text by editing if necessary. Check all nine shot boundaries, weapon state and the final 45s duration.

## Evaluation
Compare prose vs structured shot input with equivalent content/settings; compare 15s groups with isolated high-risk beats; test identity-only vs identity plus state/keyframe anchors where supported. Success means coherent identities, weapon ownership, physical movement rather than a beam, transformation timing, clear cinematic beats, accurate dialogue, and a consistent final edit. Do not infer which technique caused the reported original success without the source footage and generation log.
