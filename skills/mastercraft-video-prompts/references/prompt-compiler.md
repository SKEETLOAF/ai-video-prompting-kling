# Prompt compiler — from direction to conditioning
This is a proposed method to operationalize all craft references. It is not a universal prompt syntax. Load only relevant material. Model and host adapter outrank generic advice. Internal structure may be detailed; actual model input need not expose it.

## Phase 1: Extract a shot contract
For each required beat: intent, must-see visual evidence, starting state, actors/targets, cause, observable event, response, exit state, framing/path, timing, sound, preserved traits and critical errors. Separate MUST (story/identity/action), SHOULD (preferred coverage/feel), FLEX (model may invent), and production-only (exact frame cuts/settings). Do not quietly replace a user MUST with a preference. Priorities are planning labels, not magic model weights.

## Phase 2: Allocate control
Text: event, actor/target relations, timing, performance, camera, motion, changes, audio and essential invariants.
Identity/set/style reference: fixed visual facts, geometry, palette and design.
Start/end/intermediate frames: pose, composition or state milestones. Avoid incompatible frames; specify actual continuous action between milestones, not just a visual dissolve.
Motion reference/animatic: trajectory, rhythm, blocking or camera if supported. Specify source responsibility and what should NOT transfer. If precise choreography is central, consider a simple previz before text escalation.
UI/API: actual duration, resolution, aspect, mode, references, audio switch, shot controls. Never invent flags or model syntax. Kling 4 Omni native @ reference labeling is interface-specific; use actual exposed IDs, not illustrative labels.
Post: exact waveform alignment, typography, frame-accurate edit, grading, audio mix. Give separately.

## Phase 3: Serialize for generation
A. Simple T2V: subject + setting + visible style, starting action + evolution + result, camera and sound if relevant.
B. I2V: visible subject motion and order, local motion, camera, preserved visual features only when needed, exit pose. Fix source conflicts before prompt inflation.
C. Reference-driven: map assets to exact roles and scope; then shot instructions using real handles; avoid redundant or conflicting descriptors.
D. Multi-shot: shared cast/set/style, explicit shot numbers and durations where supported, one dominant beat each (not necessarily one action), each actor named, camera relation and audio local to the beat. Use a continuity ledger internally. No implicit cuts inside a shot unless desired.
E. Keyframes: approved start/target state, visible intervening actions and timing, no impossible intermediate geometry. In storyboard mode explicitly specify chronological panels and conversion to full-screen moving shots; use clean artwork and individual frames when the host lacks sheet support.
F. Dialogue: exact speaker and addressee, line, language, pace, visible mouth behavior and listener reactions; align actual audio in post when needed.
G. Repair/edit: source, localized change, interval or affected area, preservation conditions. Do not regenerate unaffected footage by default.

## Reference-conditioned compilation and modulation
When actual character and location images are supported, assign each its exclusive identity/set responsibility. Inspect the assets, identify vulnerable distinctions (e.g. collar, accessory ownership, color blocks), and describe only essential visual locks and new performance; do not force a redundant prose reconstruction. For text-only requests retain detailed visual construction. Reference fidelity applies to baseline and unchanged features, not explicitly authorized motion or damage. Separate source facts, mutable state, and unresolved offscreen geometry. Use alternate approved views when necessary.

Choose a scene-specific rhythm profile: sustained observation, rapid action coverage, or deliberate alternation. For each timed passage identify the dominant visible event, camera relation, motion and reaction, sound, and exit state. Optional local visible-cast counts prevent unintended actors in inserts or environment-only shots. Maintain a short range-based state log for location/facing, motion phase, ownership, costume/injury changes, set changes and sound tails. A cut inherits this state unless a visible event changes it. Distinguish a new event from alternate coverage of the same event. Do not let decorative transitions replace continuous cause and response.

For stylized extreme speed, choose what is drawn sharply, what is directionally smeared, what poses are omitted intentionally and what environmental feedback arrives later; for ordinary motion, preserve readable intermediate poses, support and secondary lag. Distinguish presentation fps from character/camera drawing cadence. Frame-exact holds and shot boundaries remain targets unless a supported control or post achieves them. Match pacing and Japanese or other language-specific speech to an actual read when available.

For long prompts, preserve the user's requested detail while consolidating redundant instructions. A full production JSON may retain reusable metadata, but a model-facing JSON should not contain multiple copies of the same directions. Natural-language and JSON alternatives should be semantically equivalent for a fair comparison. Do not represent custom JSON fields as native control knobs. See [owner-reported prompt studies](reference-conditioned-animation-studies.md).

## Phase 4: Phrase for observable events
| Abstract goal | Observable evidence |
|---|---|
| Heavy | support compresses, body weight shifts, momentum carries through contact, object settles after resistance |
| Fast | compact preparation, rapid displacement relative to fixed landmarks, short execution, distinct recovery |
| Graceful | continuous arcing path, controlled acceleration, soft braking, trailing cloth settles |
| Tension | held eye-line, pause before speech, asymmetric distance, still background, limited sound |
| Powerful | clear contact and response, grounded pose, environmental displacement; accent only where justified |
| Elegant | controlled composition, coherent silhouette/value groups, purposeful negative space and economical motion |
| Living set | identifiable extras with subordinate routines, layered ambient movement, persistent landmarks |
| Exact dialogue | named speaker, literal line, pacing and language, quiet listener mouth, clear voice |
| Clean art style | visible line/shadow/material traits and consistent motion cadence, approved reference |

Use strong actor-action-object clauses; avoid pronouns when two subjects could fit. Distinguish world-space direction and camera-relative direction. Use before/while/after/then only where timing matters. State what moves and what remains still. Specify visual consequences rather than invisible physics values. Do not force every phase or VFX element into every shot. Natural language is sufficient; lists/JSON are appropriate when useful for organization, not as a guaranteed semantic improvement.

## Phase 5: Budget and lint
Assess independent demands: cast attribution, complex contact, transformation, competing motion, camera path, exact dialogue, cut count, visual novelty, background continuity. This is qualitative risk, not a proven token formula. Preserve MUST constraints; simplify nonessential motion or coverage, not story. If multiple critical high-risk events compete, consider extra reference, smaller unit or model/mode change; do not arbitrarily force one action per clip. Check duration sums, action order, impossible paths, conflicting camera movement, inconsistent state, contradictory color/style, missing references, ambiguous voices, and unsupported controls. Ensure prompts are paste-ready and contain no unresolved placeholders masquerading as actual assets. For missing references give a separate asset plan and a text-only fallback if viable.

## Hard character budget
Every actual generation input must be at most 20,000 characters, or the lower applicable user/host limit. Count all text that will be submitted together, including shared anchors, shot blocks, dialogue, reference tokens, whitespace and literal JSON syntax when pasted. For an interface with multiple text fields, check its individual and aggregate limits; Mastercraft's ceiling applies to the aggregate generation prompt. For independently submitted clips, count each separately. UTF-16 code units are a conservative counting convention when the platform's definition is unknown. If a token limit also applies, satisfy it independently. Do not inflate a concise effective prompt toward the ceiling.

If over budget: (1) remove planning commentary and non-model metadata; (2) deduplicate global facts within the generation; (3) let actual approved references carry stable visual details; (4) replace verbose prose with unambiguous actor-action-target clauses and compact timing blocks; (5) remove optional competing embellishments, not required story or performance. Recheck must-see beats, exact dialogue, ownership, style, motion, camera and sound. Only if still necessary, partition into real independent generation units with continuity handoffs and self-contained anchors. Never silently truncate or replace required dialogue. Verify final count after formatting and handle insertion, or leave ample margin and disclose that exact counting was unavailable. Production notes and non-submitted registries are not part of the model prompt.

## Phase 6: Optimize with output
Score must-see criteria first. Inspect beginning/middle/end and transitions; review speed, lip sync, continuity and audio. Classify root cause: design, anchor, binding, mode, temporal complexity, wording, rendering or edit. Fix the smallest relevant variable. Retain baseline and actual settings; do not claim successful testing without results. A failed generation does not prove the language was wrong; a good generation does not prove every adjective helped.

## Delivery contract
For simple request: final prompt and essential settings only. For complex scene: a compact shot/asset plan plus actual per-clip prompts; separate editor notes. For prompt-only request: give only the usable model input unless material limitations require a short note. Never present the internal contract as if it is itself a tested generation input.
