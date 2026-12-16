# Motion, weight and effects

Read this when the job depends on how something moves: action, animation styles, transformations, creatures, VFX, impacts.

## Motion is a cause with a result
For the beat that matters, know the chain, then write the links the audience must see:

intention → preparation → launch → path → contact or turn → reaction → settling → what is now different

Animators call the preparation *anticipation*; the settling at the end is *follow-through and settle*. Generators tend to give you the path and skip both ends. The ends are where weight lives. If a movement feels floaty, look at preparation and settling before you touch the path.

## Timing and spacing
**Timing** is how long. **Spacing** is how far the thing travels between drawings. Two actions can take the same time and feel opposite.

| Feel | Spacing | Write |
|---|---|---|
| Heavy | Slow to start, hard to stop | "strains, then it shifts; it keeps going a step after she stops pushing" |
| Snappy | Long hold, one or two widely spaced in-betweens, arrival, hold | "holds low, then is simply there, arm extended" |
| Floating | Bunched close at the top of the arc | "hangs at the top of the jump before dropping" |
| Mechanical | Constant speed, abrupt stops | "turns at one speed and stops dead" |
| Elastic | Overshoots, returns, smaller each time | "swings past, back, and settles in two smaller sways" |
| Exhausted | Late starts, incomplete actions | "lifts the sword halfway, lets it drop" |

Slow is not the same as heavy. A huge object can move fast if its start costs effort and its stop damages something.

## Weight
Weight is visible in the support, not the object. Choose one or two:
- The body lowers before it lifts, and the hips move first.
- The free arm goes out to balance.
- Feet stay planted through the effort, then step to catch up.
- The surface answers: boards dip, sand pushes out, a car sinks on its springs.
- Contact ends in a settle: a second, smaller knock.

"Feet stay planted while she pushes" is also the best wording against foot sliding.

## Overlap and follow-through
Parts arrive at different times. Often the hips lead, the chest follows and the head comes last; hair, cloth and straps keep going after the body stops and settle after it. One line is enough: "She stops; the coat swings past her knees and falls still." Heavier material lags longer and swings fewer times.

## Drawn animation
Playback rate and drawing rate differ. A 24 fps clip with a new drawing every second frame is "on twos"; every third, "on threes". Anime mixes rates, often threes for acting and ones or twos for fast action. Limited drawing with strong poses gives it its snap; uniformly smooth in-betweening is a common reason AI anime reads as 3D.

- **Ask for the visible effect:** "held key poses with quick, sparse in-betweens; the camera glides smoothly while the character moves in steps". Models rarely obey an exact count, and post-production can reduce frames if it must be exact.
- **Smears:** for one or two drawings, a fast limb becomes a stretched shape or repeated edges along its path, then is crisp again. Use selectively at the fastest moments; do not force a fixed count.
- **Impact frames:** a few frames of stark inverted or high-contrast drawing at contact. A punctuation mark: reserve for selected beats, with frequency determined by the intended animation grammar; no universal quota.
- **Holds:** stillness before and after makes speed readable. Keep something alive in a hold: breath, hair, drifting ash.
- **Line and shadow:** state line weight, number of shadow tones and whether shadow edges are hard. That holds the look better than "anime style".
- **Background versus character:** painted, softer sets behind clean-lined figures. Say so, or the two merge into one rendering.

Other media have their own motion: stop-motion has slight jitter, handmade surfaces and stepped movement; puppets move from the joint; pixel art moves in whole pixels; CG film animation is smooth with strong arcs and squash. Match motion to medium, not only surface.

## Effects with a physical story
Give an effect a source, a direction, an action on the world and an end.
1. **Source** – where it starts, and what gathers first (air pulls in, dust lifts, light drains).
2. **Release** – its shape and direction. One dominant shape: a ring, a spear, a curtain. Not all three.
3. **World response** – it lights nearby surfaces, pushes cloth and hair away from the source, marks the ground.
4. **Decay** – in order of mass: flash gone at once, sparks fall and dim, smoke lingers and drifts, the scar stays.

Keep the silhouette of the person inside it readable. Choose a limited palette for the effect and keep that colour out of the rest of the frame, so the eye knows what is power and what is scenery. Different powers need different behaviour as well as different colours: wind bends things, lightning jumps between points, fire climbs.

**Build-up** (auras, charging, transformation): escalate in steps the viewer can count, such as still air, then pebbles trembling, then cloth lifting, then the burst. Continuous increase with no steps reads as noise.

**Impact:** approach fast, contact clear, brief near-stop, then release. The near-stop sells the force. Show the result on the thing struck: which way it goes, what breaks, what it hits next. If the hit is hidden behind a flash, it will read as a miss.

## Transformations
Fix both end states, then name the mechanism and the order: "plates close from the wrist to the shoulder, each locking with a click; the helmet last". Keep one thing constant on screen, usually the eyes or the outline, so the audience knows it is still the same person. Keep the camera simple. First and last frames help greatly; describe what happens between them, not a dissolve.

## Sound as part of motion
Sound tells weight faster than picture. For the key beat name: a lead-in (breath, cloth, hum), the contact (short and specific: "wooden knock", "wet slap", not "impact sound"), and the tail (ring, rubble, silence). One quiet moment before the loud one is worth more than extra loudness. If sync must be exact, fix it in the edit against the rendered frame.

## Checking the result
Watch once at speed for feel. Then step through the key moment:
- Do the feet hold?
- Is there preparation and settling?
- Is the contact visible?
- Do effects start from their source, and leave the mark they should?
- Do limbs retain intended proportions at key/resting poses, and recover from any authorized temporary deformation?

Fix pose and spacing first, reaction second, effects last.

## Repairing the cel-shaded 3D cutscene look
Separate rendering from motion. Flat color over rigid rotating volumes still reads as 3D. For hand-drawn anime direct changing silhouette and drawn perspective at meaningful poses, controlled contours and shape-based shadows, distinct anticipations/contacts/recoveries, selective holds on twos or threes and brief ones or drawn smears when needed. Redraw features as heads turn; avoid uniform mechanical interpolation, locked facial masks and rigid cloth. A multiplane track can preserve depth without a continuous synthetic orbit: foreground occluders travel faster than painted midground and distant layers; perspective redraws only as needed. Do not forbid smooth camera motion when the shot needs it, or mechanically drop frames to disguise poor poses. In review distinguish art surface, pose changes, spacing, camera and light; diagnose visual resemblance to 3D without claiming access to the model's actual renderer. The Last Train is a single observed draft, not proof of any particular cadence or model implementation.

For character-specific timing, deliberate off-model deformation, material-specific drawing grammar, and exceptions/return to model, see [expressive-animation.md](expressive-animation.md). The owner-reported examples span hand-drawn and stylized 3D; treat exact drawing/impact counts as targets, not verified frame control.

For a dedicated drawn-animation diagnostic and storyboard-assisted pose workflow see [animation-authenticity.md](animation-authenticity.md). Avoid reducing frame rate as a substitute for good poses and timing.
