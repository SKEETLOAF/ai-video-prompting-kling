# Runway

## Gen-4.5 (`gen4.5`)
**Inputs and length.** Text, or one first-frame image; 2–10 s. No reference slots.

**Prompt limit.** **1,000 characters.** Keep it to the shot: there is no room for a reference map or several shots.

**Shape.**
- From text: `[camera] shot of [subject] [action] in [environment]. [Supporting detail.]`
- From an image: describe only the motion. `The camera [move] as the subject [action].` Don't re-describe the picture.

**Timing.** `[00:01] X happens. [00:03] Y happens.`

**Wording.** Phrase things positively; describe what you want to see. Native audio syntax was not documented.

## Aleph 2.0 (`aleph2`): editing
- Source video of 30 s or less; prompt limit 1,000 characters.
- Up to 5 timed keyframes, set by `seconds`, `at` or `range`.
- Structure (third-party): a transformation verb, then only what changes, then "keep everything else the same".

Runway also hosts other companies' models (Veo, Kling, MiniMax and others) with Runway's own limits. One example: 2,500 characters for Kling 3.0.

Sources: Runway API reference and model list (official); Runway Academy prompt guide (official); Runware Aleph guide (third-party). Runway's help centre blocked automated reading, so Runway's longer guides were not checked. Checked 2026-12-15.
