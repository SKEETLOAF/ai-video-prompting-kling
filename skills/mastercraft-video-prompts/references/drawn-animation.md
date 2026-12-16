# Hand-drawn animation at its best

Read this whenever the target is hand-drawn: anime, cel, sakuga, manga-to-anime, classic 2D features, painted or ink styles, or when a user says their "anime" looks like 3D, AI or "slop". For the general motion and effects craft, start with [animation.md](animation.md). For character-specific exaggeration and long stateful fights see [expressive-animation.md](expressive-animation.md); for key-pose boards see [storyboard-engine.md](storyboard-engine.md). Three worked prompts (everyday acting, a drawn water effect, elastic comedy) are in [the showcase](../examples/drawn-animation-showcase.md).

## What the great films actually do
Acclaimed drawn animation is not "more detail" or "smoother". It is a chain of decisions, each visible on screen. A generator left alone averages every one of them. The prompt has to make those decisions in words.

| Production stage | What the best work decides | What the average AI clip does instead |
|---|---|---|
| Layout | Where the camera is, drawn perspective, what overlaps what, where the eye starts | Centred subject, generic three-quarter angle |
| Key animation (genga) | Few, strong, readable silhouettes; the pose tells the story with the sound off | Many soft in-between states, no pose ever "lands" |
| Timing | Holds before the action, then compressed, fast spacing into it; stillness and bursts | Every movement at one even speed |
| In-betweens (douga) and cadence | Drawings held on twos or threes, ones only where the motion needs them | Continuous smooth interpolation, like a 3D rig |
| Acting | Specific physical business that reveals the person | Generic gestures, faces that move as a mask |
| Effects | Designed drawn shapes for smoke, fire, water, debris, with their own timing | Simulated particles and soft glow |
| Colour and shadow | One or two hard-edged shadow tones per character, a separate palette for each lighting situation | Soft gradient shading, the same colours in every light |
| Backgrounds | Hand-painted sets with brush texture, quieter than the characters | One uniform rendering for figures and world |
| Photography (compositing) | Glows and light added as a deliberate layer, slight diffusion, camera moves as slides and push-ins over flat layers | Bloom everywhere, a 3D camera orbiting a 3D scene |

So a strong drawn prompt makes six decisions the model won't: the key poses, where the holds fall, the one moment that gets full animation, what the effects are shaped like, how the shadow and colour are drawn, and how the background differs from the figures.

## Layout and drawing
- **Draw, don't rotate.** In drawn animation a head turn is a few redrawn views, not a smooth 3D spin. Write "the head turns in three or four drawings, front to profile" or "his face is redrawn at each angle", and prefer cuts and slides to orbits. The exception is background animation: for one short action shot the whole set can be redrawn frame by frame as the view swings round. Ask for it as "the background is redrawn in rough perspective as the view swings", once, not as a camera orbit.
- **Perspective is drawn and pushed.** Foreshortening is exaggerated on purpose: a fist or sword tip thrust at the lens grows huge. Ask for it on the key pose only.
- **Silhouettes read alone.** Every key pose should be readable as a black shape. Write the pose so its silhouette is clear: "arm fully extended away from the body, sword level with the eyes".
- **Lines carry information.** Say how heavy the line is, whether it tapers, and its colour. Some productions colour selected lines (a darker skin tone for lines inside lit skin, coloured lines on effects) instead of black everywhere.
- **Human, not melting.** An animation director corrects drawings to keep the character on model, yet small differences remain between shots and animators. That controlled variation reads as human; warping between frames reads as AI. Ask for a stable design, and scope any deformation to a named moment with its return (see [expressive-animation.md](expressive-animation.md)).

## Key poses and acting
Write the poses, not only the action. For the important beat, list them in order: **anticipation → extreme → contact or turn → follow-through → settle.** Then say what holds. Big limb moves break at the joints in sequence, like a whip: shoulder, then elbow, then wrist, the hand snapping last.

Acting is where acclaimed work separates itself. Choose a register and keep it:

| Register | Visible traits | Write like |
|---|---|---|
| Everyday realism | Ordinary tasks with true weight and order; hands doing specific work; pauses for thought; small body adjustments | "She ties her hair with the band in her teeth, then shakes her head once to check it" |
| Micro-acting | Eyes dart and settle, breath shows in shoulders, fingers fidget, mouth shapes before speech | "His eyes go to the door, back to her, down; his thumb rubs the cup handle" |
| Full realist motion | Every action mechanically true: weight shifts before steps, cloth and hair obey physics, few holds | "He kicks the stand up, swings a leg over, the bike dips under his weight" |
| Exaggerated and elastic | Poses pushed past anatomy, squash and stretch, sharp angular extremes, fast snaps between holds | "Her whole body coils into a ball, then springs out flat as a plank" |
| Stoic presence | Near-still face; posture, gaze and framing carry the threat; one sudden action | "He doesn't blink. Only the rain moves. Then he is past her, blade already sheathed" |

Give each character their own rhythm when two share a scene. Contrast is acting: the calm one barely moves while the frantic one flails.

**Hands, eyes and breath** are where viewers feel care. A well-written clip names at least one specific hand action and one look. "Mends the net" is generic; "pulls the shuttle through, loops the twine round two fingers and tightens the knot with a tug of his teeth" is a person.

## Timing: holds, snaps and cadence
"Sakuga" only means animation; fans use it for the standout cuts. The snap they usually mean is a held build-up (*tame*), then a release with very wide spacing: the body is in one pose, then almost at once in the next. Kanada-style timing goes further and switches unevenly between drawing rates inside one move.
- Write a **hold before** every important action: "holds low for a beat" or "freezes, coiled".
- Write the action itself as **fast and compressed**: "is simply there", "snaps across in an instant", not "swiftly moves".
- Write a **hold after**: the follow-through settles, then stillness.
- Mix cadences: acting on twos or threes (24 fps on threes is eight drawings a second), the fastest or most fluid moments on ones, camera moves smooth on every frame. "Held drawings with sparse in-betweens; the fastest moment is fully animated; the camera glides smoothly over the held drawings." A low drawing rate is not cheapness when every drawing is a strong one: some celebrated action is drawn entirely as key drawings on twos and threes. Models do not follow frame counts. Ask for the visible effect, and set the real drawing rate in post (see the production pass below).
- **Spend animation in one place.** Productions put their best drawings into a few showcase cuts and keep the rest economical. Pick the one beat per clip that gets full animation and describe it in the most detail. Everything else gets holds and simple moves. Generators also do better with one dense beat than with many.

## Effects drawn, not simulated
Hand-drawn effects are designed shapes with their own timing. Name the shape vocabulary and the timing:
- **Smoke and dust:** clustered rounded masses with a hard-edged shadow side and a lit side, expanding then thinning; held drawings as it drifts.
- **Fire:** tongues that rise, curl and break off as separate shapes; a flat bright core; flickers on twos.
- **Water:** flat planes of colour with drawn ripple and foam shapes; splashes as crowns or droplet shapes that hold a moment before falling.
- **Debris and sparks:** sharp angular shards that spin and tumble on separate arcs, fast out and decelerating; a few big pieces and many small ones.
- **Light and energy:** flat graphic shapes (lightning as angular zigzag polygons with irregular timing, beams as solid bands with hard edges, a cross-shaped glint on metal), with any glow added sparingly as a layer around them.
- **Missile and projectile swarms:** many smoke trails, each curling on its own path and crossing the others, while the view travels with the target they chase.
- **Explosions:** a brief flash frame, then an expanding shell of shapes, then rising columns of shaded smoke that linger far longer than the flash. Give each blast its own shape, swelling as if new blasts grow inside it, with colour cooling from bright yellow through orange and red to dark brown smoke. In layered blasts, the nearest can move on ones while distant ones move on twos.
- **Ink, paint or paper effects:** brushstroke shapes that bleed, pool, splatter and dry; they leave marks on the world.

Design effects from the forces behind them (what pushes, what resists), not as the output of a simulation. Every effect still needs a source, release, world response and decay (see [animation.md](animation.md)). When the user wants ink or paint rather than light, write "drawn as flat, opaque shapes"; add "no glow" only where the model's adapter says exclusions go.

## Colour, shadow and light on cels
- **Shadow:** one shadow tone (sometimes a second, darker one) with hard edges, its shape designed around the form and the light source. Say where the light comes from so the shadow shapes agree.
- **Highlight:** small hard-edged highlight shapes on hair, eyes and metal; not specular gloss.
- **Colour per scene:** colour designers give each character a separate palette for each lighting situation (day, dusk, night, firelight). Write "at dusk her white shirt reads pale lilac; the shadow tone is deep violet".
- **Line against light:** at a strong backlight, lines can soften or take colour, and a thin rim of light colour can sit inside the edge.

## Backgrounds and the composite
- **Hand-painted backgrounds:** poster-colour or gouache texture, visible brushwork, detailed but generally quieter in contrast than the figures. The figures stay clean-lined and flat-shaded on top. Say both, or the model merges them into one rendering.
- **Foreground layers:** grass, branches or rails painted on a layer in front of the characters, sliding faster than the background when the camera moves (multiplane depth).
- **Camera as layer slides:** pans slide painted layers at different speeds; a push-in enlarges flat artwork without changing its perspective. This gives depth without the orbit that makes drawn work read as 3D.
- **Light added in photography:** in cel-era work, glows were a second exposure of light shone from under the artwork through a matte, often with a coloured filter and some diffusion. On film this gives a dense white centre whose light changes colour as it fades outward. An even digital blur looks flat beside it. Write "white-hot centre, the halo turning to colour as it fades" rather than "glowing". Light trails behind moving lights are drawn streaks.
- **Painted freeze:** a moment can freeze on a fully painted, textured illustration of the same frame, an old technique for closing a dramatic beat. Use it once, for the beat that matters.
- **Finish:** an era-appropriate finish completes the look: slight film grain, soft focus and faint gate weave for cel-era work; clean lines with digital gradients and light diffusion for modern TV anime. Pick one.

## Turning a named reference into traits
Users often name a film, studio or animator. Keep the name out of the prompt: it gives an average of that name at best and risks copying protected designs. Decode it into visible traits, say so in one line, and design original characters. Some starting decodings:

| When they say | Write traits like |
|---|---|
| A beloved family-film studio feel | Everyday tasks given time (cooking, eating, first bites), wind rippling individual grass blades and hair, hands drawn with care, soft clear lines, natural slightly muted colours, painted skies with big clouds |
| 1980s cel-era cyberpunk | Dense hand-painted city at night, solid bodies with shadows shaped by the actual light sources, fluid motion with mechanical weight, glows with a white-hot centre and a coloured halo, light trails drawn as streaks, film grain and halation |
| Modern TV sakuga action | Clean thin lines, two-tone shading, held poses broken by very fast wide-spaced motion, heavy hits stacked one after another, fast objects bending and stretching, camera shake on impact, debris and dust as shaped clusters, impact frames kept for the biggest hits |
| Late-1970s and 1980s Kanada-style action | Strong angular key poses; hold, then a jump to the next pose; limbs stretching out and pulling back; drawn lightning and light flares; thick black afterimage lines on a hit; extreme perspective; irregular timing |
| Pushed elastic style | Rubbery bodies, extreme squash and stretch, angular snap poses, flat colour, simple backgrounds, timing that jumps between holds |
| Delicate modern drama | Thin lines, shadows softened by gradients and diffusion, detailed eyes and hands, micro-acting, shallow-focus painted backgrounds, soft light flares |
| Inked manga brought to life | Heavy black spotting, brush-weight lines, mostly limited palette with one accent, speed and impact rendered as ink shapes, stillness held long |
| Classic Western feature | Squash and stretch, strong arcs, successive breaking of joints, overlapping action, rich painted backgrounds, backlit sparkle and dust, full animation on ones and twos |
| Stepped 3D-2D hybrid | 3D characters posed mostly on twos, no motion blur, halftone and print-texture shading, drawn lines and effects over 3D forms |
| Painterly folk-art 2D | Visible pencil or ink construction lines, flat patterned shapes, textured paper, stylised geometric backgrounds |

Use these as a starting point and add what the user actually loves about the reference. If they share images or clips, decode those instead.

## The model's reality
Generators are trained mostly on smooth footage. To pull them toward drawn work:
- **Give them a drawn still.** A first frame or style reference painted in the target look is the single strongest control. If the user's reference is a photo or a 3D render, repaint it first (see [reference-handling.md](reference-handling.md)).
- **Key poses as images** for the showcase beat, when the model accepts several references or keyframes ([storyboard-engine.md](storyboard-engine.md)).
- **Short shots, cuts and slides** over long orbiting takes. A long continuous 3D-style camera move is the fastest way to lose the drawn look.
- **Name the rendering once, the motion grammar once, then spend the words on poses and timing.** Ten style adjectives do less than one well-written key pose.

## Before you hand it over
Read the prompt once as a layout artist would. These are the mistakes that most often spoil an otherwise strong drawn prompt:
- **The hero prop or gesture must read.** Whatever carries the scene (the jacket, the blade, the letter) gets the accent colour and value contrast in that light. A navy jacket at dusk vanishes; an ochre one under a lantern does not.
- **Light logic holds.** One main source per scene, with a direction that every line agrees with: if the sun is behind the camera, faces are lit from the front; if it has set, the light comes from somewhere else (sky glow, a lantern, a window). Shadow shapes follow it.
- **Frame size matches the acting.** Eye darts and finger business need a close or medium shot. In a wide shot they are a few pixels and will not read; cut in, or move the beat to the body.
- **The payoff gets time.** The beat the scene exists for, and the hold after it, need room: two seconds is often too short for a reaction to land. Take time from the setup, not the ending.
- **No overloaded shot.** Count the actions per shot. At more than about one a second the model tends to drop some or rush all.
- **Changes survive cuts, or avoid the cut.** A state that changes mid-scene (a jacket handed over, a sword drawn) can reset at a cut. For a single quiet beat, one continuous take is often safer; if you cut, restate the new state in the next shot.
- **Each shot box carries its style.** When a model takes shots in separate boxes, put a one-line version of the look in each box; "same style" means nothing to a box that never saw the first.

## Getting all the way there: the production pass
Prompts alone rarely reach the top tier. The users who get closest work like a small studio:
1. **Draw the keys first.** Make painted stills of the opening pose (and the closing pose, where the model takes a last frame) for each shot in the target look, from character and set sheets. Approve them before any video.
2. **Shoot each shot separately and several times.** Generate two to four takes per shot, keep the best of each, and assemble in an edit. One long all-in-one generation rarely has every beat right.
3. **Plan timing in frames, enforce it in the edit.** Keep a private timing sheet (for example: anticipation held 8 frames, strike 2, impact frame 1, hold 36; the numbers are yours to judge) and use it to cut and retime, not as prompt text.
4. **Set the drawing rate in post.** Generators output a new image every frame. For true holds and stepped motion, step-print in the editor or with ffmpeg. For a 24 fps clip, `ffmpeg -i shot.mp4 -vf "fps=12,fps=24" -c:a copy shot_twos.mp4` puts the whole shot on twos (`fps=8,fps=24` for threes). For a 30 fps clip use `fps=15,fps=30`; going from 30 to 12 samples unevenly and stutters. This also steps any camera move, so it suits locked shots best. Freeze frames by hand for held drawings, and cut the showcase beat out first to leave it at full rate. Stepping makes good poses look drawn. It cannot turn mushy in-betweens into key poses, so fix the poses first.
5. **Finish in the edit.** Frame-exact impact frames, exact silence, sound effects and one grain across all shots belong there.

Offer this pass when the user wants the very best result and has the time. For a quick test, the prompt alone is fine.

## Grading a drawn clip
Watch at speed, then frame by frame on the showcase beat. Score each from weak to excellent:
1. **Poses:** does each key pose read as a silhouette, and does it land and hold?
2. **Timing:** are there holds before and after, and compressed spacing in the action? Or one even speed?
3. **Drawing:** do turns look redrawn, or rotated? Do forms keep their design?
4. **Acting:** is there specific business with hands, eyes or breath?
5. **Effects:** shaped and timed, or particle mush?
6. **Surface:** hard-edged shadows and clean lines on figures; painted backgrounds behind them?
7. **Camera:** layers, cuts and redrawn backgrounds, or a smooth 3D orbit?

Fix in this order: poses and timing, then drawing, then effects, then surface. A beautiful surface on floaty motion still reads as AI.

## Repair
| Symptom | Likely cause | One change |
|---|---|---|
| Looks like cel-shaded 3D | Smooth rotation and interpolation; orbiting camera | Ask for redrawn views and held drawings; replace the orbit with cuts or a layer slide; add a drawn first frame |
| Floaty, weightless | No holds, no anticipation, even spacing | Write the hold before and the compressed snap; name the contact and settle |
| Faces frozen like masks | Acting not specified | Add eye and mouth business; let the face redraw on the key pose |
| Effects look like CG particles | Effects described by name only | Describe the drawn shapes and their timing; say "flat, opaque shapes" where needed |
| Background and figures merge | One rendering for both | State painted background and clean-lined, flat-shaded figures separately |
| Everything wobbles or boils | Too much "rough line" or "sketchy" | Ask for stable, clean lines, or keep the rough texture only on effects |
| Pretty but dull | Effort spread evenly | Pick one showcase beat; hold and simplify the rest |

Lowering the frame rate or writing "no CGI" does not fix any of these on its own. Diagnose from the actual footage; if you have only a description, say the diagnosis is a hypothesis.

## Sources
Production terms and the key/in-between split: Clip Studio tips (https://tips.clip-studio.com/en-us/articles/954). Smears, from one frame to a few: canmom (https://canmom.art/animation/smears). Impact frames: Sakugabooru glossary (https://blog.sakugabooru.com/glossary/impact-frames/). Kanada style, realism school and current action trends: Animetudes (https://animetudes.com/2021/03/06/the-kanada-style-in-context/, https://animetudes.com/2021/05/28/the-rise-of-realism/). Backlit glow, multiple exposure and colour shift on film: Animation Obsessive (https://animationobsessive.substack.com/p/dangerous-light); colour design: Animation Obsessive and Sakugabooru blog. Explosions (colour cooling, ones near and twos far): Full Frontal on Takashi Hashimoto (https://fullfrontal.moe/?p=2335). Effects from forces: Joseph Gilland via AWN. Successive breaking of joints: Richard Williams, The Animator's Survival Kit. Kyoto Animation acting: Anime News Network feature (2015). Stepped hybrid: AWN on Spider-Verse. Drawing rates: ANN lexicon. Researched 2026-12-16; the smear, glow, explosion and Kanada entries were re-read against their pages that day. Not sourced, from general craft knowledge: all-key-drawing action on twos and threes, missile swarms, the painted freeze, background animation, colour palettes per lighting, and the decoding table beyond its Kanada row. "Tame" is used loosely by fans and animators; we found no authoritative English definition, so the guide describes the effect, not the term. Hold lengths and impact-frame counts have no reliable source and are left to judgement.
