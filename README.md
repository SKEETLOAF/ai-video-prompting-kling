# Mastercraft — AI Video Prompt Direction
A filmmaking skill for AI video generators. It plans the shot, gives each fact the right carrier (reference image, frame, text, setting or edit), and writes a prompt in the form the chosen model expects. Model-neutral core, with adapters for HappyWan/Wan, Kling, Seedance, Gemini Omni/Veo, Runway, MiniMax, Luma and LTX, plus notes on hosts such as Higgsfield.

## Use
Install the whole `skills/mastercraft-video-prompts/` folder in any Agent Skills-compatible tool. Without skill support, give the assistant SKILL.md plus the adapter for your model. It loads craft files only when a job needs them. No account access or paid generation is implied.
- [Core skill](skills/mastercraft-video-prompts/SKILL.md)
- [Model adapters](skills/mastercraft-video-prompts/models/index.md)
- [Working with references](skills/mastercraft-video-prompts/references/reference-handling.md)
- [Copyable examples](skills/mastercraft-video-prompts/examples/ready-prompts.md)
- [Repair guide](skills/mastercraft-video-prompts/references/repair-guide.md)

Optional checks (Node.js, no installs, no network). From the skill directory:
```
node scripts/check-prompt.cjs prompt.txt --model higgsfield-happywan --images 2 --seconds 10
node scripts/check-plan.cjs examples/sequence-plan.json
node scripts/selftest.cjs && node scripts/selftest-prompt.cjs
```
`check-prompt` counts characters against the model's and site's limits, and checks reference handles, shot timings, speech length and leftover placeholders. `check-plan` validates a structured multi-clip plan.

## Prompt limit
Each generation prompt must stay within the smaller of the model's limit and the host's. Published limits per model are in `models/limits.json`; they range from 1,000 characters (Runway) to 52,000 (Kling 4.5 Preview, English). Higgsfield's prompt box was observed at **20,000 characters**, and the plan checker uses that as its ceiling when no verified limit is supplied.

A limit is a ceiling, not a target. For a tool whose limit is unknown, keep the prompt short (about 1,000 characters) until its box is confirmed to take more. Count the complete submitted text and keep production notes out of it. If the direction does not fit, split it into separate generations rather than drop required beats. The checkers count UTF-16 code units, which can differ from a vendor's own count.

## Status
v0.6.0. The skill is now model-neutral: adapters for each model and host, a reference-handling guide, rewritten craft references (cinematography, animation, editing, continuity, acting), a prompt checker and per-model limits. It was compared against v0.5.3 on test prompts.

Tested: the checkers' own logic (`selftest.cjs`, 30 checks; `selftest-prompt.cjs`, 22 tests). Not tested: the 35 footage benchmarks (T1–T35) are unrun, and the manual assistant regression cases in `evals/` are pending. Vendor features vary by exact version and host, so verify before a paid run. No footage or reference assets are bundled.

The owner-supplied Hotaru sequence and [reference-conditioned animation studies](skills/mastercraft-video-prompts/references/reference-conditioned-animation-studies.md) are case studies, not universal templates or independently verified footage benchmarks.

Earlier versions: v0.5.x added practical routing, a smaller core, paste-ready examples, targeted repair, the plan checker, reference-aware compilation, shot-state logs and the 20,000-character ceiling.

## v0.6.1 — visual direction knowledge patch
Advanced optics and camera choreography, lighting and grading, visual storytelling and production design. Specialist references, six practical example groups and ten proposed visual evaluations. See [update readiness](skills/mastercraft-video-prompts/research/visual-direction-update.md). The owner’s 20,000-character maximum is explicitly retained in the core/compiler; stricter model and host limits apply. Model adapters and validation code are unchanged in this patch. No new footage tests.

## v0.6.2 — expressive animation case-study patch
Five owner-reported prompt cases, expressive animation guidance, stateful choreography and flexible camera/cadence rules. See [casebook](skills/mastercraft-video-prompts/research/owner-animation-casebook.md) and [operational reference](skills/mastercraft-video-prompts/references/expressive-animation.md). No new footage benchmarks. The 20,000-character ceiling remains unchanged.

## v0.7.0 — Director, Storyboard and Animation Authenticity
Integrated directorial judgment, optional manga and cinematic boards, key-pose references, storyboard-to-video mapping, and drawn-motion diagnostics. Added a worked example and seven proposed generation comparisons (T46–T52). Current limit policy: use the lower applicable model/host/user limit; 20,000 applies to the owner-reported Higgsfield box, not universally. No paid generations or new footage benchmarks in this release.

## v0.8.0 — Hand-drawn animation at feature level, and a fact-check
- New `references/drawn-animation.md` (replaces `animation-authenticity.md`): what acclaimed drawn work decides at each production stage, acting registers, holds and snaps, drawn effects (smoke, fire, water, debris, explosions, ink), cel colour and shadow, painted backgrounds and cel-era compositing, decoding named styles into visible traits, a pre-handover checklist, a production pass (keys as stills, several takes, step-printing in post), grading and repair. Sourced; unsourced items are marked.
- New `examples/drawn-animation-showcase.md`: everyday acting, a drawn water effect, elastic comedy.
- Fact-check of v0.7.0 against vendor docs: HappyWan's official prompt guide (dialogue and vocal-cue symbols, 5 words/s ceiling, Prime 4K), Veo extend and negativePrompt, MiniMax H3 Max, Luma and LTX durations, and source attributions in the craft files.
- Tests: three hand-drawn briefs against v0.7.0. Checks 15/15 vs 14/15; a blind judge preferred v0.8 on two of three. The judge's critiques became the checklist and production pass. No footage generated.
