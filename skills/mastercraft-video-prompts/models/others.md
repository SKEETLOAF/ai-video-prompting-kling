# MiniMax, Luma, LTX

## MiniMax H3 (the name replacing Hailuo)
- **Versions:** `MiniMax-H3`, `-Highspeed`, `-Lite`, `-Max`, `-Max-Turbo` and others.
- **Length:** 4–15 s (Max: 5–15).
- **Prompt limit:** 7,000 characters; 50,000 for `MiniMax-H3-Max`. Runway's hosted version lists 6,000.
- **Inputs:** first/last frame, *or* references (9 images, 3 videos, 3 audio, 12 files in all). Not both in one job.
- **Addressing:** by number in prose, e.g. "Image 1: the product", "following the motion in reference video 1".
- **Camera:** bracket commands are accepted: `[pan]`, `[zoom]`, `[static]`.
- **Shape:** duration and ratio first, then scene, tone, camera, then a line starting `Sound:`. MiniMax's own examples use this shape (its docs state no required structure); most other models ignore settings typed into the prompt.
- **Audio:** on by default.

## Luma Ray 3.2
- **Prompt:** 1–6,000 characters. Anything outside that range is rejected.
- **Length:** 5 or 10 s through the API. 20 s applies only to Modify Video (video to video).
- **Inputs:** start and end frames; up to 64 keyframes by index (the launch post says 16). The sources disagree, so `limits.json` sets no image cap for Luma.
- **Extend and edit:** edit takes a source of 18 s or less, with strength `adhere`, `flex` or `reimagine` at 1–3.
- **Not documented:** reference syntax, negative prompt and audio.
- **Wording:** Luma's only advice is to be specific about subject, motion, camera, light and pacing.

## LTX-2.5 (Lightricks, open weights)
- **Inputs:** text, image or audio; last frame optional.
- **Length:** 6–20 s on `ltx-2-5-fast` (720p/1080p, 24/25 fps); 6–10 s on `ltx-2-5-pro`. Native audio and multi-shot.
- **Prompt limit:** none published.
- **Shape:** one flowing paragraph of 4–8 sentences, in the present tense. Speech in quotes.
- **Cuts:** describe 2–4 cuts in chronological prose. Don't use a shot list.
- **Negative prompts:** the API has no field. Open-source pipelines apply a default negative prompt you can edit.
- LTX's docs warn against pasting prompts written for other models.

Sources: MiniMax platform docs; Luma API docs and launch post; LTX docs and the Hugging Face model card (all official). Checked 2026-12-15; MiniMax, Luma and LTX corrections 2026-12-16.
