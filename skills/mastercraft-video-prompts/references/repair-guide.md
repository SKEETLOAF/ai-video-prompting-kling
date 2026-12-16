# Repair

Read this when the user has a result that went wrong.

Look at the footage or frames if you can; otherwise say that you are working from their description. Ask for the prompt, model and settings if they matter and are missing. Keep what works.

## Find the layer before rewriting
Most failed retries are new adjectives on a problem that wasn't wording. Check in this order:
1. **Mode** – first frame used where a reference was meant, or multi-shot left on.
2. **Input** – the picture contradicts the request.
3. **Binding** – wrong slot, wrong handle, asset never mentioned.
4. **Length** – the end of the prompt was cut off. If everything late in the prompt is missing, suspect this first.
5. **Load** – too much action for the seconds.
6. **Wording** – ambiguous, abstract or contradictory.
7. **Model** – it simply can't do this well. Change the method.
8. **Post** – the picture is fine; fix it in the edit.

## Symptoms
| What you see | Check first | Change |
|---|---|---|
| Moves the wrong way | Does the pose already imply something else? | Fix the still, or work with its pose |
| Floaty, no weight | Preparation and settling missing | Add both ends of the movement; plant the feet |
| Feet slide | Travel speed against stride; moving camera | Lock the camera; "feet stay planted"; frame from the knees up |
| Contact passes through | Hidden contact, too many limbs | Side view, one clear touch, then the release |
| Middle of the action skipped | Too many beats for the time | Longer clip or fewer beats |
| Nothing happens, then a rush | Only the ending was described | Give the first second its own action |
| Faces or voices swapped | Binding, pronouns, people overlapping | Names everywhere; separate them on screen |
| Face drifts over time | Small face, long clip, full turn | Larger face, close-up reference, cut before the turn |
| Set changes after a cut | Reverse side never described | Describe it, or supply a reverse-angle image |
| Unwanted cuts | Multi-shot setting; time ranges read as cuts | Turn it off; "one continuous shot, no cuts"; remove time ranges |
| Wanted cuts missing | Shots not clearly separated | The model's own shot format; larger change of size |
| Camera wanders | No end framing | Give start and end framing, or lock it |
| Cluttered, effects everywhere | Several focal points | Keep one effect; darken or still the rest |
| Style slides to generic | References disagree; style named, not described | One style owner; line, shadow, palette, texture in words |
| Line dropped or rushed | Words against seconds | More time, or split the line across shots |
| Captions appear | Quote marks read as screen text | The model's speech markup; "no subtitles" |
| Music appears | Audio on, nothing said about it | Say which sounds exist; "no music" |
| Good picture, wrong sound | – | Replace the audio, keep the picture |
| Job rejected | Error text, file sizes, ratio, length, content rules | Fix the setting; says nothing about prompt quality |

## One change at a time
1. Separate what breaks the scene from what is only not to taste.
2. Name the likeliest layer, and say how sure you are.
3. Change that one thing. Keep the old prompt and settings for comparison.
4. Give back the full corrected prompt, ready to paste, with one line on what changed and what to look for.
5. If the same failure comes back twice, stop rewording. Change the method: a first frame, a reference, a shorter shot, another model, or an edit. Say so plainly, because each retry costs the user money.

One bad result may be luck. If the prompt is sound, one more run with the same text is a fair test before changing anything.

## Long-form pacing and performance drift
When the story and identity survive but acting is flat, compare intended and observed beat times. Early completion of a physical event can leave an unintended idle interval; do not automatically fix it by adding cuts. Give the remaining time a visible emotional or physical progression (breath recovery, gaze transfer, renewed intent, approaching offscreen sound). Contrast tired posture with committed movement; fatigue need not imply walking. Check framing of decisive body/object/destination relations. If a camera change crops the evidence, repair framing first. Use downsampled frame differences or scene detection as review aids, not proof of drawing cadence or lack of micro-expression. Inspect actual audio before rating dialogue or lip sync. Preserve strong identity/set anchors and test local movement/acting interventions before changing the entire prompt. See [Last Train footage review](last-train-footage-review.md).

For CGI-like motion in a drawn target, separate surface/rendering, pose, cadence, perspective, camera and effects. See [animation-authenticity.md](animation-authenticity.md). For page borders, unintended monochrome or panel slideshow, see [storyboard-engine.md](storyboard-engine.md).
