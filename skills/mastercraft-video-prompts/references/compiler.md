# From brief to prompt

Read this for Directed and Sequence jobs. It covers planning, choosing who controls what, wording, and fitting the limit. It holds for any model; the syntax comes from the adapter in `models/`.

## 1. Plan the shot
Answer privately:
1. What must the viewer see or hear for this to have worked?
2. What is on screen at the start?
3. What changes, in what order, and because of what?
4. Where should the eye be at each moment?
5. What is on screen at the end, and does the next shot begin there?

Sort the brief into **MUST** (story, identity, action, exact lines), **SHOULD** (preferred look and coverage) and **FLEX** (the model may invent). When something has to give, it gives from the bottom. Never quietly trade away a MUST.

## 2. Decide who controls what
| Fact | Best carried by |
|---|---|
| Face, costume, product, layout | Reference image |
| Exact opening or closing picture | First or last frame |
| A state at a given time | Keyframe, if the mode has it |
| Complex choreography or camera path | Motion or camera reference, or a rough animatic |
| Change, order, relations, performance, sound | Text |
| Duration, ratio, resolution, audio on/off | The tool's own settings |
| Frame-exact cuts, titles, music across clips | Editing |

A setting typed into the prompt usually does nothing. Put it in the settings line of your answer, unless the adapter says the model reads it from the text.

## 3. Write it
**Order.** For one shot: subject and place, action with its result, camera, look, sound. Lead with whatever the shot is about. For several shots: reference declarations, shared world, then shots in order, then closing constraints. Where the adapter gives the vendor's own order, use that.

**By starting point**
- *Text only:* spend words on design, because nothing else supplies it.
- *From an image:* spend words on movement. Describing what is already visible wastes the budget and can pull the picture away from itself.
- *First and last frame:* describe the cause that turns one into the other.
- *References:* declare roles, then write performance.
- *Edit:* name the thing, the change, and what must stay.
- *Extend:* start from the final state and give a new event. "Continue" alone gives drift.

**Sentences that work**
- Subject, verb, object, with names. "Ren catches the door with his left hand."
- Visible evidence in place of feelings. Not "she is nervous" but "she checks the door twice while he talks".
- One strong verb over a verb with adverbs: *slams, eases, drags, snatches*.
- Order words (then, as, before, while) only where order matters.
- Say what stays still. Unmentioned things are free to move.
- Finish on a held state, so the clip has somewhere to stop.

**Abstract to visible**
| Asked for | Write |
|---|---|
| Epic | Small figure, huge slow thing behind it, sound arriving late |
| Tense | A hand stops halfway; nobody speaks; the fan keeps turning |
| Powerful | Short approach, clean contact, the floor answers, silence |
| Elegant | One continuous line of movement, few objects, soft stop |
| Sad | A routine done for someone who is not there |
| Dreamlike | One rule of the world broken calmly, everything else ordinary |
| Alive world | Three background routines that don't involve the lead |

**Exclusions.** Say what you want first. Add a short exclusion only for a failure that is likely or has happened, and check the adapter: some vendors advise against negatives in the prompt, some offer a separate field, some take a closing line such as "No music, no subtitles".

**Structure.** Prose, labelled lines and JSON can all work. Labels help people edit long prompts. JSON keys are not controls, unless the model's documentation says so.

**Specifics the brief did not supply.** Choose them; that is the job. Prefer the particular to the expected: not "a mysterious stranger in a dark alley" but someone with a reason to be there and one object that raises a question. Mention big assumptions in a line outside the prompt.

## Visual direction translation (when required)
Choose the desired attention path, then express it as observable framing, staging and change. For optics describe camera distance and visible perspective/focus; for light specify source, direction, shadow, reach and any response; for aesthetics choose coherent value/palette/material/line and motion traits. Use an intentional visual motif or production detail only when it serves the story. Translate visual metaphors into concrete pictures rather than literal effects. Do not load or paste every discipline. See [advanced camera](advanced-camera.md), [lighting and grade](lighting-grade.md), [visual storytelling](visual-storytelling.md) and [worked examples](../examples/visual-direction-lab.md). Leave exact optical settings or final grading to supported controls/post.

## 4. Match the load to the time
Read the action aloud with a stopwatch in mind. Ordinary actions often take several seconds, while stylized action can be much faster; check the intended event density. A spoken English line runs about 2–3 words per second with feeling. If the list does not fit, models skip the middle or speed everything up.

What raises the risk of failure: two people touching, hands with small objects, exact speech during movement, more than two named faces, reflections, readable text, full-body turns, many cuts. With three or more of these in one shot, use a reference, simplify what is not a MUST, or split. A hard unbroken shot may be the whole point of the brief. In that case keep it, and warn once.

## 5. Fit the limit
Use the smallest applicable user, model and host limit. The owner reports a 20,000-character Higgsfield ceiling; other models may use higher or lower verified limits. A separate token limit must also be satisfied. See [models/index.md](../models/index.md). If neither is known, keep to the portable form's length given there until the user confirms the box takes more. Over-long prompts are sometimes rejected and sometimes cut off silently, which is worse, because the ending simply vanishes.

Count the exact final text, including handles and line breaks:
```
node scripts/check-prompt.cjs prompt.txt --model happywan --images 2 --seconds 15
```
Without a way to run it, stay well under and say the count is an estimate.

**The limit is not a target.** Vendors with very large limits still warn that detail gets ignored in long prompts. A simple shot often needs far fewer words than a dense scene. Long prompts are justified by necessary design, action, timing or continuity information, not by adjectives.

To shorten, in this order: planning notes; facts stated twice; looks already covered by a reference; decorative adjectives; optional effects. Keep exact dialogue, who does what, and the ending. If it still does not fit, make it two generations.

## 6. Read it as the model
Before delivering, read the prompt with no memory of the brief.
- Could any pronoun mean two people?
- Is each handle declared, used, and real?
- Does anything contradict a reference, or an earlier shot?
- Does the camera path contain conflicting instructions, rather than a coherent compound move?
- Do the seconds add up?
- What would this produce if every sentence were taken literally?

That last question finds metaphors. "Her anger explodes" can produce an explosion.

For high-style or dense timed animation, use [expressive animation](expressive-animation.md) to encode rendering, motion, character-specific objectives and stateful choreography; the [owner casebook](../research/owner-animation-casebook.md) gives examples. Rapid stylized actions may be shorter than ordinary-motion timing estimates. Inspect event density rather than enforce a fixed seconds-per-action rule. Treat a continuous scene as distinct from one unbroken shot.

When directing a scene consult [Director](director.md); for additional visual conditioning see [Storyboard engine](storyboard-engine.md). For hand-drawn rendering and motion quality consult [Animation authenticity](animation-authenticity.md). A storyboard establishes states; text still directs motion between them.
