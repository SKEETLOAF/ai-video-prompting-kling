# Evaluation protocol
Status: unrun. Do not claim any score or observed performance until footage is reviewed.

## Tests
| ID | Test | Independent variable | Required checks |
| --- | --- | --- | --- |
| T1 | Simple T2V courier | concise vs rich description | identity, motion, camera, aesthetic |
| T2 | Portrait I2V | motion-only vs re-description | identity drift, motion fidelity |
| T3 | End state | explicit endpoint vs continuous movement | final pose, unwanted resets; log service failures separately |
| T4 | Two-object contact | generic vs precise spatial relation | contact, geometry, ownership |
| T5 | Hotaru transformation | text vs approved keyframes | face, armor, weapon state, timing |
| T6 | Multi-shot scene | equivalent JSON-like vs prose shot plan | cut order, beat adherence, continuity |
| T7 | Hotaru climax | group vs isolated shot | contact, grounded lunge, shatter, recovery, cost |
| T8 | Dialogue | named speaker vs unassigned lines | speaker, language, wording, synchronization |

Use the same actual model, endpoint, duration, resolution, audio setting and source assets within each comparison where possible. Log necessary mode differences as confounds. Pair seeds if supported; otherwise obtain at least three outputs per variant as an exploratory pilot, then expand when results are noisy. Blind reviewers to variant where practical. Retain failures; do not cherry-pick. Compare useful footage per credit and per attempt, not just the best clip.

## Rubric (0–4 each)
0 absent/unusable, 1 major failure, 2 partially usable, 3 meets brief with minor repair, 4 clean and intentional. Score identity, action, spatial/contact coherence, camera, style, temporal adherence, continuity, audio (if applicable), and usability. Mark N/A rather than zero for irrelevant dimensions. Critical fail gates: wrong identity, missing required beat, unsafe/unusable anatomy in focal action, wrong medium, or broken continuity that invalidates the edit. Keep gate failures separate from average scores.

## Repair taxonomy
ID drift -> verify assets and bindings; state bleed -> separate wardrobe/weapon anchors; wrong action -> specify causal beats and simplify; contact failure -> stage or keyframe; unwanted cut -> inspect multi-shot mode; camera drift -> specify one camera path; wrong timing -> rebase local timing and trim; speech mismatch -> separate speakers or dub; service failure -> log error and validate settings separately. A single result is a clue, not proof.

Promote a rule only after repeatable evidence within defined model/mode conditions. Record exceptions and update the versioned reference. Keep failed hypotheses for future testing.
