# Mastercraft — AI Video Prompt Direction
A Kling-first, model-aware Agent Skill for video and animation direction. Produce usable prompts, coherent footage and efficient repairs without forcing a production manual onto every request.

## Use
Load or install the complete `skills/mastercraft-video-prompts/` directory in an Agent Skills-compatible environment. On an assistant without skill loading, provide SKILL.md and the relevant references as context. The core routes simple clips, directed shots, sequences and repairs; it loads specialist guidance only when needed. JSON and scripts are optional. No account access or paid generation is implied.
- [Core skill](skills/mastercraft-video-prompts/SKILL.md)
- [Execution playbook](skills/mastercraft-video-prompts/references/execution-playbook.md)
- [Copyable examples](skills/mastercraft-video-prompts/examples/ready-prompts.md)
- [Repair guide](skills/mastercraft-video-prompts/references/repair-guide.md)

For long structured plans, optional Node.js validation checks duration, shot coverage, required beat assignments, reference status and dialogue windows without any generation. From the skill directory:
```
node scripts/selftest.cjs
node scripts/check-plan.cjs examples/sequence-plan.json
```
See [operational checks](skills/mastercraft-video-prompts/evals/operational-checks.md) for format and limits.

## Prompt limit
Every model-facing generation prompt must be at most **20,000 characters** (or a lower applicable host/user limit). This is a ceiling, not a target. Count the complete submitted text; keep non-submitted production notes separate. Preserve all necessary creative direction and use independent generation jobs if genuinely required. The optional validator checks the conservative UTF-16 count.

## Status
v0.5.1 — practical routing, smaller runtime core, paste-ready examples, targeted repair and optional structural lint. 22 validation checks passed against the core JavaScript function; CLI wrapper not separately executed. Manual assistant regression suite and all 35 footage benchmarks are pending. The artistic, model and community research remains available in the specialist library. Provider features vary by exact version and host; verify before generation. No footage or external reference assets are bundled.
The owner-supplied Hotaru sequence and [reference-conditioned animation studies](skills/mastercraft-video-prompts/references/reference-conditioned-animation-studies.md) are case studies, not universal templates or independently verified footage benchmarks. v0.5.1 adds reference-aware compilation, shot-state logs and scene-specific rhythm/modulation; no new footage or structural test run is claimed.

 v0.5.3 adds the hard prompt ceiling and eight additional structural regression cases; no change to the existing artistic framework or claim of footage validation.
