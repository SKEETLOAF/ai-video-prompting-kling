# Model adapters

Read this whenever a job names a model or a site, then open the one adapter it points to.

The craft in `references/` works for any video model. The files here hold what differs: limits, how references are addressed, shot and dialogue formats, and quirks. Checked 2026-12-15. These models change monthly, so when a fact matters (a limit, a syntax), check the live tool or its docs, and prefer what the interface shows over this file.

## Which file
| User says | Read |
|---|---|
| HappyWan, Happy Wan, Wan, 万相 | [happywan.md](happywan.md) |
| Kling, 可灵, Kling Omni | [kling.md](kling.md) |
| Seedance, Dreamina, Jimeng, 即梦 | [seedance.md](seedance.md) |
| Veo, Gemini Omni, Flow, Google | [google.md](google.md) |
| Runway, Gen-4.5, Aleph | [runway.md](runway.md) |
| MiniMax, Hailuo, Luma, Ray, LTX | [others.md](others.md) |
| Sora | Discontinued: app ended 2026-04-26, API ended 2026-09-24. Offer a current model. |
| Something not listed, or unknown | Write the portable form below and say what to check |

## The host matters as much as the model
The same model on a different website can have a shorter prompt limit, fewer reference slots, other names for the tabs, and its own way of inserting a reference. When the user names a site, follow the site.

**Higgsfield** hosts many models (HappyWan, Wan, Seedance, Kling, Veo, MiniMax and its own Cinema Studio).
- Prompt limit: the owner saw **20,000 characters** on the site. Use that as Higgsfield's ceiling unless the box shows otherwise. Some of its own tools are far shorter; one Cinema Studio report says 512.
- References: add them in the References panel. Saved characters live under **Elements**. Type `@` in the prompt and pick the asset. Use the handle the picker inserts (`@image1` for HappyWan); its form can differ by model, so don't type one from memory.
- HappyWan there has four tabs: References, Frames, Edit, Extend.

## Portable form, for unknown models
- Plain prose in present tense. One paragraph per shot.
- Refer to assets in words ("the woman in the first reference image") and tell the user to swap in the tool's own handle.
- Speech in double quotes, preceded by who says it.
- Sound in its own sentence.
- Exclusions as one short closing line.
- Under about 1,000 characters unless the user knows the tool accepts more.

## Limits
Prompt limits are in [limits.json](limits.json), which `scripts/check-prompt.cjs` reads. Each adapter gives the source. Where a model says nothing about over-length text, assume it may be cut off silently.

With no verified limit, `scripts/check-plan.cjs` falls back to 20,000 characters as a hard ceiling. That is a backstop, not advice to write that much.

Policy clarification (v0.7.0): 20,000 is the owner-reported Higgsfield ceiling, not a universal limit. Other models/hosts may have higher or lower verified caps. A user-specified stricter cap still applies. Count the exact submitted input; token limits are separate.
