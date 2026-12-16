# Working with references

Read this whenever the user has images, clips or audio to attach, or when the job needs a character, place or product to stay the same.

Contents: what a reference is for · roles · reading what you were given · preparing and making references · binding in the prompt · conflicts · several characters · when there are too many · chaining shots · no references · failures · worked example

## What a reference is for
An image carries what words carry badly: a particular face, the cut of a coat, the layout of a room, a palette. Words carry what an image carries badly: change, order, who does what to whom, speed, sound. Give every fact one owner. When the picture and the prompt both describe the coat, small differences between them become drift.

So a referenced prompt is usually shorter on appearance and richer on performance than a text-only prompt.

## Roles
Give each asset one job and say what it must not contribute. Most reference failures are a picture doing a second job nobody asked for: its pose, its lighting or its background leaking into the shot.

| Role | Supplies | Tends to leak | Wording pattern |
|---|---|---|---|
| Identity | Face, hair, build | Pose, expression, backdrop, light | "[handle] is Mira. Take her face, hair and build from it; ignore its pose and background." |
| Wardrobe or state | Clothing, damage, armour | The model's face | "Mira wears the coat shown in [handle]." |
| Prop or product | Shape, material, markings, scale cues | Studio backdrop, hard product light | "The compass is the one in [handle], palm-sized." |
| Set | Layout, architecture, landmarks | Time of day, the original camera angle, passers-by | "The scene takes place in the station from [handle]; keep its columns and clock, seen from the far platform." |
| Style | Line, rendering, palette, texture | Its characters and objects | "Match the ink line and flat cel shading of [handle]; none of its characters appear." |
| First frame | The exact opening composition | Nothing: it is the shot | Describe what happens next, not what is visible |
| Last frame | The exact closing composition | Nothing | Describe the cause that gets there |
| Keyframe | A state at a moment | Nothing | Describe the motion between states, in order |
| Motion (video) | Movement path, rhythm, timing | The performer's body, clothes, location | "Mira performs the step sequence in [handle]; only the movement is borrowed." |
| Camera (video) | Camera path, speed, cut pattern | Subject and setting | "The camera moves as in [handle]." |
| Voice or audio | Timbre, sometimes rhythm | Its words | "Mira speaks with the voice in [handle]." then the exact line |
| Storyboard sheet | Order and framing of shots | Panel borders, arrows, captions | "Follow the panels of [handle] in reading order as full-screen shots; no borders or captions appear." |

`[handle]` stands for whatever the chosen model uses. The exact form is in the model's adapter under `models/`.

**First frame or reference?** This is the choice people get wrong most often. A first frame is literally frame one: same crop, same pose, same light. A reference is information the model redraws from. If the user wants their character doing something new somewhere new, it is a reference. If they want this picture to come alive, it is a first frame. Some modes do not allow both in one job; check the adapter.

## Read what you were given
Open every asset you can. For each one note:
- What it really shows, including what nobody mentioned: text, a watermark, a cropped hand, a second person, strong rim light.
- What it cannot tell you: the back of the jacket, the other side of the room, height next to the other lead.
- Which traits are at risk. These are the ones that distinguish this character from someone else in the scene, sit at the edge of the crop, or are asymmetrical (a scar, a single earring, a parting).

If you cannot open a file, say so, work from the user's description, and mark those traits as unseen. Do not describe an image you have not looked at.

## Prepare or make references
A clean reference saves more retries than any wording.

- **Character:** one person per image, plain background, even light, neutral expression, nothing covering the face. The most useful pair is a sharp face close-up and a full-body view. Add three-quarter and profile if the shot turns, and the back if we see it.
- **Costume states:** one image per state. Torn and intact versions of a coat in one set average into a slightly torn coat.
- **Set:** one wide view with the landmarks visible, ideally empty. Add the reverse angle if any shot looks back.
- **Prop:** three-quarter view on a plain ground. Show it in a hand if scale matters.
- **Style:** an image whose subject is unlike your scene, so only the treatment carries over.
- **All of them:** the same rendering style as each other and as the target. A photo face plus a cel-shaded coat asks the model to choose.
- **First frames:** same aspect ratio as the output, limbs inside the frame, and a pose the action can start from. Someone already mid-stride cannot begin by standing up.

**When a needed reference is missing, offer the still-image prompt that would make it.** That is more useful than a warning. Patterns:

```
Character reference sheet of one person: [design]. Left, head-and-shoulders close-up; right, full body, standing, arms slightly away from the sides. Neutral expression, even soft light, plain light-grey background, [rendering style]. No text.
```
```
Empty [place], wide eye-level view showing [two or three landmarks and where they sit]. [Time, light]. [Rendering style]. No people, no text.
```
A sheet with several views in one picture works on some models; on others the model draws the sheet. If unsure, export the views as separate images.

## Bind them in the prompt
1. **Declare early.** Give each asset one short line: handle, name, what it controls. Put these lines first, unless the adapter's prompt shape opens with an overview. After that, use the name and the handle the same way throughout.
2. **Match the upload order.** Most tools number assets by upload position. Give the user an upload table (slot, file, role) so that the second image really is the one the prompt calls second.
3. **Name the action's owner every time.** "Mira hands Ren the compass," not "she hands it to him."
4. **Repeat only traits at risk.** "Mira, red scarf; Ren, no scarf" is worth its words when both are in frame. The full outfit is not.
5. **State the angle you need.** If the reference is a front view and the shot is from behind, describe the back.
6. **Never invent a handle.** If the interface inserts a tag when you pick an asset, tell the user where to insert it. Typed text that only looks like a tag may be read as ordinary words.

## Settle conflicts in writing
When an asset and the shot disagree, say which wins and on what.
- Day photo, night scene: "Keep the layout of the station from [handle], relit as night: sodium lamps, wet platform."
- Static pose, running shot: "Identity only from [handle]; she is mid-sprint here."
- Pristine set, scene that destroys it: "The deck starts as in [handle]. From the impact onward, the left barrier stays broken."
- Clashing styles: choose one image as the style owner and say the others give design only.

Permanent facts come from the asset; changes come from events on screen. "Keep the coat exactly as shown" and "the coat tears in shot 3" contradict each other unless you write "until shot 3".

## Several characters
Faces merge and swap when people overlap, look alike, or are introduced together at small size.
- One identity per image. A group photo is a weak identity reference for anyone in it.
- Make silhouettes differ: height, hair mass, dominant colour. If the user's designs are near twins, use position and one loud accessory.
- Open with them apart and readable, then bring them together. Give each a screen side and say when they change sides.
- Keep close-ups to one identity. "Only Ren is visible" is a fair instruction for an insert.
- Assign voices to names, and say who stays silent.

## When there are more assets than slots
Spend slots where words fail worst: lead's face, second lead's face, a hero product or prop, the set, costume states, then style. Style usually survives being written out. A set seen only as blur does not need a slot. Combining a character's face and full body into one clean sheet can free a slot if the model reads sheets. More references is not automatically better: every extra one is another chance to leak.

## Chaining shots
- Return to the original references for each new clip. Using clip 3's output as clip 4's identity reference copies its errors forward, and by clip 6 it is another person.
- Use the previous clip's last frame only for what it is good at: an unbroken continuation. Pick a sharp frame. If the last frame is blurred, go back a few frames or make a clean bridge still.
- Best when the mode allows it: last frame for position, original sheet for identity.
- Record what changed (torn sleeve, the compass now with Ren) and state it in the next prompt.

## No references
Text alone holds a character within one clip, not across clips. Say that once, then help:
- Write a fixed identity line of five to seven concrete, drawable traits and paste it unchanged into each clip. "Short dark curls, gap in front teeth, oversized teal coat with one brass button" holds better than "beautiful young woman".
- Put colour on big shapes. It survives distance and motion.
- Cover clips from angles that don't need a perfect face match: behind, silhouette, hands, wide.
- Or generate the stills first and switch to references.

## When it goes wrong
| What you see | Likely cause | Try first |
|---|---|---|
| Character holds the reference's pose | Identity image treated as a first frame | Change the slot or mode, then "identity only" |
| Reference's background appears | Busy backdrop | Cut out the subject; declare the set separately |
| Face right at first, then drifts | Small face, fast turn, or only a front view | Add three-quarter and close-up; keep the face larger; shorten the clip |
| Two leads share one face | Group image, or introduced overlapping | One image each; open them apart |
| Costume crosses between characters | Same slot type, undeclared owner | Declare ownership; repeat the contrasting trait |
| Asset ignored | Handle wrong, or declared and never used | Check slot number and syntax; use it inside the shot text |
| Output looks like a collage | Sheet or storyboard read literally | Separate images; "full-screen shots, no panels" |
| Style slides to generic 3D or photo | References disagree on rendering | Restyle the outlier, or name one style owner |
| Motion clip's actor appears | Motion reference given no limits | "Only the movement is borrowed"; re-declare identity |

## Worked example
User has: `mira_front.png` (photo-style portrait in a café), `station_day.jpg`, `walk.mp4`. Wants Mira walking through the station at night, in a painted anime look.

What the assets say: the portrait is photographic, so it fights the anime look; the café would leak; the station is daylight; the walk clip has a man in a suit.

Advice to the user: restyle the portrait first as a painted anime sheet on plain grey (still prompt supplied), because identity and style currently disagree.

| Slot | File | Job |
|---|---|---|
| Image 1 | mira_sheet.png (new) | Mira's identity and the painted style |
| Image 2 | station_day.jpg | Station layout only |
| Video 1 | walk.mp4 | Walking rhythm only |

```
[Image 1] is Mira: her face, short dark curls and teal coat, and the painted anime look of the whole clip. [Image 2] is the station: keep its iron columns and hanging clock, relit as night and painted in the same style. [Video 1] gives only the rhythm of her walk; its performer and street do not appear.

Night, after rain. Wide shot from the far platform, camera still. Mira enters from the left between the columns, hands in her coat pockets, walking at the pace of [Video 1]. Her reflection breaks in each puddle as she steps through it. Under the clock she slows, looks up, and stops; the coat swings forward once and settles. The clock's lit face is the brightest thing in the frame. Footsteps on wet stone, a distant train, no music.
```
Replace the bracketed labels with the model's real handles before delivering.

A manga storyboard is an optional sequence/composition/pose reference, not automatically the final style or literal first frame. Declare its limited role and actual binding; use clean crops or compatible keyframes if page layout leaks. See [storyboard-engine.md](storyboard-engine.md).
