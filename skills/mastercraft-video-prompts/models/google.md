# Google: Gemini Omni Flash and Veo

The Gemini API shut down Veo 3.1 Preview on 2026-10-22. New work there uses **Gemini Omni Flash**; Veo 3.1 remains on Vertex AI.

## Gemini Omni Flash (`gemini-omni-1.2-flash`)
**Tasks.** Text, image, reference, first/last frame, edit, extend.

**Length.** 3–15 s per generation; extensions take a clip to 30 s. DeepMind's guide says 40.

**Prompt length.** Very large (131,072 input tokens); no separate cap.

**References.**
- Up to 6 images (3 per character, 2 characters) and 1–3 videos of 3 s or less.
- Refer to them in words only: "the person shown in the reference image enters the scene".
- The old tags `<IMAGE_REF_0>` and `<FIRST_FRAME>` no longer work.

**Shots.**
- Timecodes like `[0-5s] ...`.
- "single continuous shot" prevents cuts.
- For edits, end with "Keep everything else the same."

**Speech and sound.**
- Speech as `The detective says: ...`.
- Describe sound in its own sentences.
- There is no negative field. Short exclusions ("No dialogue.") are recommended for Omni.

## Veo 3.1 (Vertex: `veo-3.1-generate-001`, `-fast-`, `-lite-`)
**Length.** 4, 6 or 8 s; reference mode is 8 s only. Extend (Vertex) takes a 1–30 s input and adds 7 s, up to 37 s in total.

**Prompt limit.** Google documented 1,024 tokens (about 4,000 English characters) for the Gemini API preview, which shut down on 2026-10-22. The Vertex pages state no limit; 1,024 tokens stays as a safe working ceiling.

**References.** Up to 3 images, named in words: "Using the provided images for the detective and the office...".

**Order Google recommends.** Cinematography, subject, action, context, style and ambience.

**Timing.** `[00:00-00:02] ...`.

**Speech and sound.**
- Speech: `A woman says, "We have to leave."`
- Prefixes `SFX:` and `Ambient noise:`.

**Exclusions.** Avoid "no" and "don't" in the prompt; Google's guide says to describe the scene positively. Vertex's Veo API has a `negativePrompt` field, and some hosts expose it; list the unwanted things there as nouns: "subtitles, watermark".

Sources: Google AI Studio video and Omni docs, Vertex AI Veo 3.1 docs, Google Cloud Veo 3.1 prompting guide, DeepMind Omni prompt guide (all official). Checked 2026-12-15.
