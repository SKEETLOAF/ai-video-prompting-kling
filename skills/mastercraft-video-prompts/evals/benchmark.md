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

## v0.3 mastery tests (unrun)
| ID | Challenge | Comparison | Gates |
|---|---|---|---|
| T9 | Recurring character six angles, two locations | names vs bound refs | face, silhouette, voice |
| T10 | Similar actors crossing and occluding | binding vs staging + binding | swaps, duplicates, costume |
| T11 | Three-character station dialogue | script vs speaker/listener ledger | correct mouths, words, compass |
| T12 | Four interacting actors | generic vs actor beat plan | roles, timing, geometry |
| T13 | Dialogue sync | native vs audio-first where supported | measured offset, voice, face |
| T14 | One action three camera paths | static vs track vs arc | attention, contact, geography |
| T15 | Cast across anime, 3D, painterly, realism | text vs style-specific anchors | identity AND medium |
| T16 | Recurring set reverse and detail views | text vs map/multi-view anchors | landmarks, light, orientation |
| T17 | Living crowd in a conversation | generic vs layered crowd ledger | duplicates, distracting activity, reaction |
| T18 | Quiet scene with negative space | busy vs intentional hierarchy | focal clarity, mood, appropriate detail |
| T19 | Weighted motion and material contact | action only vs force/spacing/response | grounding, inertia, feedback |
| T20 | Dispersal/settling | generic particles vs causal decay | source, travel, residual continuity |
| T21 | Impact audiovisual timing | generated audio vs edited cues | sync, weight, mix intelligibility |
| T22 | Restrained vs elaborate effects | same story and choreography | clarity, emotion, appeal, style fit |
| T23 | Full ensemble scene, repeated across styles | grouped vs separate generation | all cast, set, timing and sound gates |
Log actual references, host, version, settings, seeds where supported, actor-specific identity and voice, exact transcript, measured AV offset if observable, environment drift, crowd coherence, hierarchy, felt weight, decay, visual appeal, effects appropriateness and cost. Separate subjective reviewer ratings from measurable checks; blind comparisons where practical. Do not equate restrained with always better or flashy with always worse; judge against the brief. Treat scene continuity and wrong speaker as critical failures when story depends on them. Expand after exploratory repeated samples; no fabricated scores.

## v0.4 prompt engineering extension
See [T24–T35](prompt-research-tests.md) for isolated prompt, asset and feedback experiments. Status unrun.

## v0.5 operational checks
See [operational checks](operational-checks.md) for structural validator, manual assistant regressions and prioritized footage pilot. The structural tests are separate from the still-unrun T1–T35 generation benchmarks.

## v0.6.1 visual direction extension
See [T36–T45](visual-direction-tests.md) for advanced optics, lighting, camera choreography, atmosphere, grading and narrative image tests. All unrun.

## v0.7.0 Director and storyboard extension
See [T46–T52](director-storyboard-tests.md). All unrun.
