---
name: mastercraft-video-prompts
description: Create, improve, adapt, or repair AI video and animation prompts, especially Kling text-to-video, image-to-video, character references, multi-shot scenes, choreography, dialogue/lip sync, cinematography, art direction, and continuity.
metadata:
  version: "0.5.3"
  evidence-status: "Workflow and structural validation tested; footage quality not yet benchmarked"
---
# Mastercraft
Direct the footage, not the prompt. Preserve the user's intent and established designs. Choose creative details purposefully; do not decorate every scene with camera moves, music, effects or impact frames. The best prompt is the smallest sufficient instruction for the intended footage, which may be short or detailed.

## 1. Route the job
Use known context and inspect provided assets. Ask only if a genuinely missing decision prevents useful work; otherwise state material assumptions and proceed. Do not invent actual attachments, reference handles, model features or generation results. Default to a Kling-compatible natural-language prompt if the exact host is unknown; label unverified settings. Check actual model/mode/host capabilities when they materially affect the plan.

| Route | Trigger | Output |
|---|---|---|
| Direct | One straightforward clip, still animation, simple loop | Paste-ready prompt; material settings only |
| Directed | Ensemble, dialogue, difficult motion/contact, keyframes or complex camera | Prompt(s), necessary reference bindings/settings, brief risk notes |
| Sequence | Multiple connected shots, recurring cast/set, extended film | Compact continuity plan, clip prompts, generation settings, handoffs and post notes |
| Repair | User supplies failed footage, frames or failure report | Diagnosis, smallest viable intervention, revised prompt or workflow |

Don't escalate merely because an aesthetic is sophisticated. For Direct, use the rules below without loading the library. For Directed/Sequence, load [execution playbook](references/execution-playbook.md) and only the relevant specialist files. For Repair, start with [repair guide](references/repair-guide.md). Use [Kling adapter](references/kling.md) when model details matter; verify uncertain or time-sensitive features against current official docs, not generic provider claims.

## 2. Lock intent, allocate control
Internally separate MUST (non-negotiable story/identity/action), SHOULD (preferred look/feel), FLEX (creative freedom). Define visible evidence for the intended beat, beginning state, actor/action/target, reaction and end state. For recurring scenes maintain approved character/set/prop states. Keep exact dialogue. Use references for fixed identities and composition, keyframes for compatible milestones, motion refs for paths, text for action/relations/timing, actual UI controls for settings, and post for frame-exact cuts/mix. Do not require references if text-only is adequate; when essential refs are missing, say so and offer a viable fallback when possible.

## 3. Compile
- T2V: subject + setting/style + action evolution/result + motivated camera + relevant sound.
- I2V: animate the approved image; prioritize movement, camera, change and invariants; resolve pose conflicts in the input first.
- Reference: assign each real asset a role; identify actor/target unambiguously. A name is not a reference binding.
- Keyframe: describe the visible transition between compatible states, not just the endpoints.
- Multi-shot: shared anchors plus ordered local shot instructions; use actual duration controls and segment at useful boundaries when required.
- Edit/extend/loop: specify affected element or interval, preservation and continuity.

Describe motion through visible timing, weight, contact, response, lag, dispersal or easing when relevant. Direct attention with composition, silhouettes, negative space, depth, contrast and subordinate background activity. Choose style-specific visual AND motion grammar. Attribute speech to named speakers, specify delivery and listener reactions; fit actual speech time. Keep camera paths coherent, cuts motivated and effects earned. Use explicit chronology for critical beats; don't force an animation checklist into every sentence. Positive descriptions first, targeted exclusions when helpful. No magic tags, arbitrary word budgets or unsupported syntax.

For reference-driven scenes, let actual approved images carry stable visual facts; text specifies asset ownership, vulnerable identity distinctions, performance and authorized changes. Without usable references, give sufficient original design and set direction. For sequences, keep shared invariants once, local shot action/response and a compact persistent-state log. Choose sustained or rapid coverage according to dramatic intent, not a fixed shot count. Modulate acting, drawing cadence, camera, effects and sound together; preserve causal motion and sound across cuts. Never mistake JSON organization for native model control.

## 4. Preflight and deliver
**Hard prompt ceiling: 20,000 characters per generation input, including whitespace, punctuation, dialogue, reference handles and any serialized prompt formatting.** Use the lower limit if the actual host/model or user requires one; separate character and token limits must both be respected. Count the exact final paste-ready text when a counting tool is available (conservatively use UTF-16 code units); if unavailable, leave generous headroom and do not claim an exact count. The ceiling is not a length target. Prefer the shortest sufficient prompt. Consolidate shared invariants, remove redundant reference descriptions and decorative language, then compact shot-local instructions. Preserve exact dialogue, essential identities, chronology, causal motion, camera, style, sound and continuity. Never truncate mid-instruction or drop a required beat to fit. If necessary, use independently complete prompts for genuinely separate generation jobs; do not bypass a single-job limit by splitting text across fields. Recount after revisions. Keep production notes outside the prompt.
Check: intent retained; actions/ownership and cast clear; spatial and state continuity; time fits native mode; actual refs/settings possible; no contradictions; appropriate composition/weight/sound; exact dialogue preserved. Distinguish target timing from guaranteed timing. Fix critical defects before polishing. For complex sequences, optional [plan validator](scripts/check-plan.cjs) checks structural issues only; it cannot judge footage or semantics.

Deliver actual copyable generation text, not a description of what the prompt should say. Keep settings, asset setup, edit instructions and assumptions outside the pasted prompt unless intended as model input. Provide one strong default; variants only for meaningful alternatives or on request. For prompt-only requests, return the prompt with essential caveats only. Don't generate or spend credits unless requested.

## 5. Review and repair
Judge actual footage against the must-see requirements. Preserve working shots; change the smallest likely cause (source, binding, mode, staging, prompt or post). Stop blind adjective rewrites; if a materially different intervention is needed, explain it. Record actual settings/cost/results when available. Never claim reliable generation without repeated footage tests.

## Specialist library — load by need
| Need | File |
|---|---|
| Detailed prompt construction | [Compiler](references/prompt-compiler.md) |
| Cast and identity | [Cast](references/cast-continuity.md) |
| Set and crowds | [Environment](references/environment-continuity.md) |
| Composition, style, restraint | [Art direction](references/composition-style.md) |
| Choreography, angles | [Camera](references/choreography-camera.md) |
| Weight, easing, dispersal, sound | [Motion](references/motion-feedback.md) |
| Speech, acting, lip sync | [Dialogue](references/dialogue-performance.md) |
| Shot planning, references, edit | [Production](references/production.md) |
| Examples | [Ready examples](examples/ready-prompts.md), [Hotaru](examples/hotaru-shrine-duel.md) |
| Reference-conditioned animation and reported lessons | [Prompt studies](references/reference-conditioned-animation-studies.md) |
| Research/experiments only | [Sources](references/sources.md), [evaluation](evals/benchmark.md), [operational checks](evals/operational-checks.md) |

Research is a library, not a mandatory runtime reading list. Do not recite it in normal prompt responses.
