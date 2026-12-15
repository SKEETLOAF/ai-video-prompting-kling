# Execution playbook
Use only the sections needed. This is an operational companion, not a required form for every prompt.

## Pick a route and a reliable control path
| Situation | First approach | Escalation if necessary |
|---|---|---|
| A new look, low continuity risk | T2V; distinct visible design | Create a clean still for I2V |
| Approved image, one action | I2V; motion and camera | Fix pose/framing or add endpoint |
| Recurring character(s) or set | Approved identity/set refs and actual bindings | Composition anchor, alternate views, isolate difficult overlap |
| Precise transformation or contact | Compatible start/target states; visible intervening motion | Intermediate anchor, motion reference, isolated shot |
| Exact speech with visible mouths | Named speaker and approved voice, native audio when available | Measured speech stems, compatible audio-driven sync or targeted edit |
| Dynamic ensemble or long scene | Explicit choreography and shot blocks | Simple previz, separate clips, editorial assembly |
| Existing footage is mostly good | Local edit or post repair | Rerender affected shot only |
If model/version unknown, do not invent native caps or special syntax. Offer a portable prompt and note which settings must be confirmed. If known, consult its official adapter. Prefer the user's available tools rather than requiring a new service.

## Minimum viable shot
Answer these internally, not as a questionnaire:
1. What must the viewer see/hear?
2. What is on screen at the beginning? Who acts on whom or what?
3. What changes, in what order, and what remains stable?
4. Where is attention directed and how does the camera serve it?
5. What is the visible final state? Does it match the next shot?
6. Which facts require actual references, settings or post instead of text?
Add style, secondary movement, environmental response, sound and detailed timing only as warranted. A deliberate continuous movement can contain multiple beats. Keep action, camera and effects from competing for the same attention.

## Paste-ready patterns (choose, don't mechanically fill all fields)
**Single shot:** "Medium side view of [subject] in [setting]. [Starting action], then [specific change and response]. [Camera behavior]. [Visual style and relevant sound]. End with [visible state]."
**I2V:** "[Visible subject] [motion and timing]. [Secondary movement or reaction]. [Camera behavior]. Preserve [vulnerable traits]. End [state]."
**Ensemble:** "A [position/state] does [action] toward B. B [reaction/response]. While this happens, C [role]. [Contact and consequence]. [Camera and focus]."
**Dialogue:** "A looks at B and says in [language], '[exact line]', [delivery]. B listens without speaking and [reaction]. After [pause], B says '[line]'. A [listening behavior]. [Ambience if supported]."
**Keyframes:** "Begin in approved starting state. [Causal movement] changes [specific parts] into the approved ending state. [Timing/easing]. Preserve [identity, set or camera]."
**Custom multi-shot:** Shared visual and continuity anchors, followed by ordered local shots with shot-specific camera, action and audio. If interface uses separate shot fields, output each field individually. If using separate generations, repeat the minimum necessary continuity anchors rather than assuming prior prompt memory.
These are illustrative placeholders for internal construction; never deliver unfilled templates as ready prompts. Actual examples are in ../examples/ready-prompts.md.

## Sequence continuity card (compact, optional)
Keep one project-level card for canonical assets and rules, and a short change log per shot:
- Cast: ID, approved appearance/voice, current outfit, pose, facing, props.
- Set: approved layout, landmarks, light/time, current damage/objects, extras.
- Style: medium, palette, rendering and motion cadence.
- Shot: global edit interval, native generation duration, local beats, incoming state, outgoing state, assets and prompt.
- Audio: exact line/speaker, timed delivery if measured, contact cues, ambience bridge.
Do not duplicate the entire card in every model input. Include what the shot needs and bind actual refs. For consecutive shots, check object ownership, geography, light, wardrobe, movement direction and intentional changes. A shot ending in an awkward frame may need a separate clean bridge image. Use edit durations distinct from generation duration when trimming. Native timings are targets, not promises.

## Risk routing
- Low: one focal actor/action, compatible input, forgiving timing. Direct prompt; no special plan.
- Medium: interacting actors, new angle, a speaking face, contact or strict design. Directed prompt plus specific anchor/binding and acceptance checks.
- High: several simultaneous strict events, exact lines plus complex motion, transformation during contact, multi-angle ensemble or persistent set. Use a compact beat map, anchor the most vulnerable state, split only where it improves controllability, and preserve a coherent edit.
Risk is a judgment aid, not an empirically calibrated score. A complex continuous hero shot may be the creative requirement; do not split it automatically.

## Response contract
Prompt-only: the final prompt (or labeled shot prompts if multiple are required). Put no methodology in the paste text.
Normal: selected mode/essential settings, prompt, any genuinely necessary missing asset note.
Complex: concise asset map, clip list with actual generation and edit durations, paste-ready prompts, continuity handoffs and essential post instructions.
Critique/repair: diagnosis, one primary intervention, updated affected prompt, what to check. Avoid reprinting unaffected sequence unless asked.
Use the optional validator for structured plans when helpful. No JSON requirement; normal prose and shot tables are legitimate.

## Budget-aware execution (when generation is requested)
Use the user's budget and quality target. Establish canonical visuals before expensive motion if identity is pivotal; otherwise test the highest-risk beat first. Keep approved takes. A practical default is one baseline plus one targeted revision; after repeated same-cause failures, switch the control method or report the limitation instead of silently repeating paid calls. This is a decision checkpoint, not a fixed retry limit. Do not launch tests or billable generations simply to produce a prompt. Assess usable seconds per credit only from real usage.

## Prompt size gate
Final model-facing text per generation job must be at most 22,000 characters, or a stricter applicable limit. Count the complete submitted text, including whitespace, shared direction, shot blocks and bindings; satisfy token and field limits separately. Use a conservative UTF-16 count if the host's character convention is unknown. Shorter is preferred when equally effective. Compact repeated instructions before cutting artistic detail; preserve exact dialogue and required beats. Separate independent clips only when the production warrants it. Recount after every revision. Keep operator notes outside the pasted input.
