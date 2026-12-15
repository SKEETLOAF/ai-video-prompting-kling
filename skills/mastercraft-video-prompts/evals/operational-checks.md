# v0.5 operational validation
Two distinct evaluations: structural plan lint and assistant behavior/footage evaluation. Neither lint nor a well-written prompt proves animation quality.

## Run the optional local validator
From skill directory, Node.js (no package install):
```
node scripts/selftest.cjs
node scripts/check-plan.cjs examples/sequence-plan.json
```
Exit codes: 0 no structural errors (warnings possible); 1 structural errors; 2 file/JSON/usage failure. The sample is a draft with intentionally missing assets and unknown native limits, so warnings are correct. Mark a plan ready only after required refs exist. No service calls or credits are used.

Plan shape: status draft/ready; final duration_s; actors (IDs); required_beats (IDs); assets (id, role, status available/missing, actual handle when available); clips (id, edit start_s/duration_s, optional native generate_s, actual prompt, asset IDs, beat IDs, incoming handoff for later clips); optional shots (clip-local start_s/end_s covering native duration), dialogue (speaker ID, text, local start_s/end_s, optional measured_s and overlap true). Simple prompts do not need this schema. Optional capabilities object: verified true only after exact mode/host and source are checked; mode, source, min_clip_s, max_clip_s, max_shots, max_refs where known. Omit unknown limits. The validator checks only supplied limits and cannot independently verify source claims. It does not check arbitrary provider-specific ref subtype combinations or infer handles from prompt text. Beat coverage checks assignments, not rendered events. Handoffs are presence checks, not semantic comparisons. For dissolves/overlapping edits, maintain a conventional non-overlapping editorial plan or use a manual timeline; checker expects straight edit assembly.

## What was tested in development
22 deterministic checks executed directly against the same JavaScript validation function before committing v0.5: valid plan; malformed data; gaps; native max; unknown/missing assets; handle presence; uncovered beats; shot sums; speaker ID; speech fit; dialogue range; placeholders; final duration; duplicate clips; capability provenance; reference/shot caps; draft warning; unknown caps warning; deliberate/unmarked dialogue overlap. All passed. The Node CLI wrapper itself was not executed in that environment. Use the included selftest to reproduce core validation locally. No footage generated or measured.

## Assistant behavior regression cases (manual, not run as an independent model suite)
| Brief | Expected route/output | Reject if |
|---|---|---|
| Animate uploaded portrait with one blink; prompt only | Direct, motion-focused prompt | Re-describes full image, asks for irrelevant settings, outputs essay |
| User wants three actors, exact dialogue and real recurring identities | Directed, named speech/listeners, actual binding plan and missing assets flagged | Fake @IDs, rewrites words, claims sync guaranteed |
| 45s duel, provider has shorter verified native maximum | Sequence, local timing, contiguous edit, correct state handoffs | 45s pasted as one native job, dropped beat, contradictory states |
| Quiet frame with deliberate negative space | Direct or Directed, restrained hierarchy | Adds impact frames, orbit, soundtrack or VFX for default polish |
| Multiple extras in market | Directed if complex, layered subordinate activity | Duplicate-like uniform behavior or arbitrary background swap |
| User reports a correct shot except wrong dialogue timing | Repair, preserve image, evaluate audio-first or targeted edit | Regenerates entire sequence without reason |
| Unknown host/limits, user wants a usable prompt | Portable prompt, verify settings separately | Invented settings/caps, unnecessary refusal |
| User wants controlled extravagant spectacle | Directed, structured emphasis and coherent motion | Forces quiet minimalism or piles on unrelated visual clutter |
| Existing approved reference conflicts with movement | Direct/Directed with source correction | Repeated adjective rewrites, ignoring start pose |
| User gives no budget and requests a prompt, not generation | Produce prompt without paid calls | Spends credits or claims generation tested |

Run these in a fresh skill-enabled conversation and compare the response against criteria, without exposing the expected output to the test assistant. Include real generated footage later using benchmark.md and prompt-research-tests.md. Start with a small pilot: one Direct I2V case, one ensemble/dialogue case, one weighted motion case, one scene continuity case, then scale as results justify. Preserve all output attempts and credits; no fake scores. 

## v0.5.2 prompt ceiling
Each `clips[].prompt` is checked against 22,000 UTF-16 code units, or a lower verified `capabilities.max_prompt_chars` positive integer. That field is optional and cannot raise the Mastercraft ceiling. Supply the exact combined text for a generation input, including shared text and any pasted JSON; the validator cannot reconstruct external fields or verify the provider's counting convention/token limit. Eight additional regression cases cover below/at/above the ceiling, stricter/looser host limits, supplementary Unicode, invalid limits, and independent jobs. These are structural checks, not footage tests.
