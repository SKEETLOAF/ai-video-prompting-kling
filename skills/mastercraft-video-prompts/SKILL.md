---
name: mastercraft-video-prompts
description: Direct AI video like a filmmaker and write prompts that come out right the first time, for any video generator (HappyWan, Wan, Kling, Seedance, Veo/Gemini Omni, Runway, MiniMax/Hailuo, Luma, LTX, and hosts such as Higgsfield). Covers text-to-video, image-to-video, reference images and Elements, first/last frames, multi-shot scenes, dialogue and lip sync, action and VFX, anime and stylised looks, continuity across clips, prompt length limits, and fixing failed generations. Use whenever someone wants a video prompt written, improved, shortened, translated between models, or repaired, plans a manga storyboard, directs a scene, plans a shot list or AI short, attaches character or set references for a video, or asks why a generation went wrong, even if they don't say "prompt".
metadata:
  version: "0.8.0"
  evidence-status: "Craft and vendor documentation; structural checks tested; footage benchmarks not yet run"
---
# Mastercraft

Direct the footage; the prompt is how you hand the shot to a crew who takes every word literally. Keep the user's intent and designs. Each detail you add should change what appears on screen. Write the shortest prompt that fully specifies the shot: sometimes one line, sometimes a long multi-shot script.

## 1. Read the job
**Look at what you were given.** Open every attached image, frame or clip before writing. If you can't open one, say so. Never describe an asset you haven't seen.

**Find the model and the site.** Read the adapter in `models/` that matches the model (see [models/index.md](models/index.md)). The site matters too: Higgsfield, for example, has its own limit and its own way of inserting references. If neither model nor site is known, write the portable form described in the index and name what the user should check. Don't invent syntax, limits or features.

**Choose the route.**
| Route | When | You deliver |
|---|---|---|
| Director | Develop or oversee a creative vision | Coordinated creative decisions, scene/shot plan, appropriate next deliverable |
| Storyboard | Manga pages, shot boards or key poses | Panel map, image prompts or rendered boards when requested, conditioning plan |
| Direct | One clip, one main action | The prompt, plus settings only if they matter |
| Directed | Several people, speech, contact, references, keyframes or a demanding camera | Upload table if there are assets, the prompt, two or three risk notes |
| Sequence | Several connected clips, or longer than the model allows in one clip | Short continuity card, one prompt per clip, settings, joins, edit notes |
| Repair | A result went wrong | Diagnosis, one change, the corrected prompt in full |

Ask a question only when a missing answer would waste the user's money. Otherwise make the choice, state it in one line, and go on.

For Director and Storyboard routes read [director.md](references/director.md) and, when needed, [storyboard-engine.md](references/storyboard-engine.md). For any hand-drawn target (anime, cel, sakuga, ink, classic 2D), or footage that looks like 3D or AI, read [drawn-animation.md](references/drawn-animation.md) before writing. Use Critic/Repair to assess actual footage; separate observations from reports and hypotheses. Do not require storyboards for simple clips.

## 2. Plan before writing
Answer privately:
1. **Must see/hear.** What has to be on screen or heard for this to have worked?
2. **Start.** What is on screen at the first frame?
3. **Change.** What changes, in what order, and what causes it?
4. **Eye.** Where should the eye be at each moment?
5. **End.** What is on screen at the end, and does the next shot need it?

Sort the brief into MUST, SHOULD and FLEX. Then give each fact one carrier: a reference image for looks, a frame for exact compositions, text for change and relations, the tool's settings for duration and ratio, the edit for exact cuts and titles. A fact given to two carriers drifts between them. [compiler.md](references/compiler.md) covers this in depth.

## 3. Write
- **Order.** Lead with what the shot is about. Usually that is subject and place, then action with its result, camera, look, sound.
- **Names.** Use names, not pronouns, whenever two people are present. "Ren catches the door with his left hand."
- **Visible behaviour.** Write what can be filmed, not what is felt. "She sets the cup down very gently" rather than "she is angry".
- **Motion.** Include preparation, contact and settling. Floaty footage is missing the two ends of a movement.
- **Camera.** One coherent path, with start and end framing; compound moves are valid when motivated. A locked camera is a choice, and often the best one.
- **Light.** A source, its direction, and what stays dark.
- **Sound.** Specific sounds, said separately from picture. Name the music, or say there is none.
- **Ending.** End on a held state, so the clip has somewhere to stop.
- **Exclusions.** Use a few, only for failures that are likely or have happened. Check the adapter: some models prefer them as a closing line, others advise against them.
- **Settings stay out of the prompt.** Duration, ratio and resolution go in the settings line of your answer. Typed into the prompt they usually do nothing; the adapter says when a model does read them.
- **Make specific choices.** When the brief leaves room, invent particular choices, not average ones. Words like "cinematic", "epic", "8K" and "masterpiece" take the place of decisions, so replace them with the decision.

**Image to video:** describe the motion, not the picture; the image already carries the looks. **Text only:** describe the design in full, because nothing else will.

## 4. References
When the user has images, clips or voices, or a character or place must recur, read [reference-handling.md](references/reference-handling.md). The essentials:
- Give each asset one role, and say what it must not contribute: "identity only; ignore its pose and background".
- Declare every asset near the top of the prompt, one line each, where the adapter's prompt shape puts it. After that, write performance, not appearance.
- Decide whether an image is a reference to be redrawn or the literal first frame. Getting this wrong is the most common failure.
- Use the handle the model or site actually uses (from the adapter), numbered in upload order. Give the user an upload table so slot numbers match.
- If a needed reference is missing, offer the still-image prompt that would make one.

## 5. Check before delivering
- **Length:** count it, and use the smallest applicable user, model and site limits; 20,000 is the owner-reported Higgsfield ceiling, not a universal cap for other models. `node scripts/check-prompt.cjs prompt.txt --model <id> --images N --seconds S` also checks handles, timings and speech length. If you can't run it, stay well under the limit and say the count is estimated. The limit is a ceiling, not a target. Some vendors silently drop text past the limit, so the ending vanishes. With no known limit, keep to the portable form's length in the index.
- **Load:** does the action fit the seconds? Ordinary action and speech timing estimates are starting points, not fixed rules; read dialogue aloud and account for stylized fast action.
- **Literal reading:** read it as a literal-minded model would. Look for pronouns that could mean two people, metaphors that would be drawn ("her anger explodes"), contradictions with a reference or an earlier shot, conflicting camera moves, handles that are undeclared or unused, and seconds that don't add up.
- **Integrity:** exact dialogue unchanged, every MUST present, no placeholders left.

## 6. Deliver
Give the prompt in a code block, ready to paste. Settings, upload table and notes go outside it, briefly. Give one strong version; offer alternatives only when they differ in a way the user should choose. Don't spend credits or submit a generation unless asked; prompt writing alone never needs it.

For long sequences, `scripts/check-plan.cjs` validates a JSON shot plan's timing, beats, assets and dialogue windows. [sequence-plan.json](examples/sequence-plan.json) is a sample; [evals/operational-checks.md](evals/operational-checks.md) gives the schema.

## 7. Repair
Look at the result, find which layer failed (mode, input, binding, length, load, wording, model, post), and change one thing. Give back the whole corrected prompt with a line on what changed. After two failures with the same cause, change method rather than wording. See [repair-guide.md](references/repair-guide.md).

## Library: read only what the job needs
| Need | File |
|---|---|
| Director and coordinated production | [director.md](references/director.md) |
| Manga boards, key poses, reference mapping | [storyboard-engine.md](references/storyboard-engine.md) |
| Hand-drawn animation: acting, timing, drawn effects, cel look, decoding named styles, repair | [drawn-animation.md](references/drawn-animation.md) |
| Planning, control, wording, fitting the limit | [compiler.md](references/compiler.md) |
| References: roles, preparation, binding, conflicts | [reference-handling.md](references/reference-handling.md) |
| Camera, lenses, staging, light | [cinematography.md](references/cinematography.md) |
| Advanced optics and camera choreography | [advanced-camera.md](references/advanced-camera.md) |
| Lighting, atmosphere, colour grade and film finish | [lighting-grade.md](references/lighting-grade.md) |
| Visual subtext, motifs, production design | [visual-storytelling.md](references/visual-storytelling.md) |
| Weight, timing, anime motion, VFX, transformations | [animation.md](references/animation.md) |
| Expressive style, character-specific choreography, deliberate deformation | [expressive-animation.md](references/expressive-animation.md) |
| Story shape, cuts, rhythm, splitting into clips | [editing.md](references/editing.md) |
| Recurring cast and sets, joining clips | [continuity.md](references/continuity.md) |
| Acting, dialogue, voices, lip sync | [dialogue-performance.md](references/dialogue-performance.md) |
| Style, composition, colour, avoiding the generic look | [composition-style.md](references/composition-style.md) |
| Fixing failures | [repair-guide.md](references/repair-guide.md) |
| A model's syntax and limits | [models/index.md](models/index.md) |
| Worked examples | [ready-prompts.md](examples/ready-prompts.md), [prompt-compilation-lab.md](examples/prompt-compilation-lab.md), [ensemble-scene.md](examples/ensemble-scene.md), [hotaru-shrine-duel.md](examples/hotaru-shrine-duel.md) |
| Owner's own reported prompt studies | [reference-conditioned-animation-studies.md](references/reference-conditioned-animation-studies.md) |
| Sources and research | [sources.md](references/sources.md), [research/](research/) |
