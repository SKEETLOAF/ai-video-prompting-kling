# Continuity: cast, places, state

Read this for recurring characters or sets, several shots, or clips generated separately that must cut together. How to attach and bind images is in [reference handling](reference-handling.md); this file is about what must stay true.

## Permanent facts and changing state
Keep two lists, because they behave differently.

**Permanent:** who someone is, how the room is built. Written once, backed by references, never re-described in new words. Rewording a design is enough to change it.

**State:** what has changed so far. Short, updated after every shot, and carried into the next prompt only where it is visible.

A compact card is enough:

| After shot | Where / facing | Holding | Changed | Light, weather | Sound carrying over |
|---|---|---|---|---|---|
| 1 | Mira by the clock, facing right | nothing | compass given away | dusk, dry | train hum |
| 2 | Ren at the stair, facing left | compass | left sleeve torn | dusk, rain starts | rain |

Keep the card out of the pasted prompt. It is for you and the user.

## Cast
For each recurring character fix: name, height relative to the others, hair shape, one or two colour blocks, asymmetries and which side they are on, how they move, voice. "How they move" matters: a character who always stops before turning is recognisable from behind.

For each shot, know who is visible, who is merely nearby, and who speaks. A name in the prompt tends to appear on screen, so leave out people who should not be seen. "Only Ren is in frame" helps in inserts.

With three or more people, give each beat one lead action, one reaction, and something small for the rest. Otherwise the others freeze or copy the lead.

## Places
- **Landmarks fix geography.** Choose two or three and place them: "clock over the far door, stairs on the right, bench between". Use the same names every time.
- **A reverse angle is the other side of the room.** Say what is there. If nothing is said, models mirror the first view.
- **Light belongs to the place.** Note where the source is, then derive its screen side for each camera position.
- **Damage stays.** If a pillar cracks in shot 4, shots 5 onward say "the cracked pillar".
- **Weather leaves evidence.** Wet ground after the rain, breath in cold air.

## Background people
Say how many, what they are doing, and how much they notice: "a dozen commuters, each on their own errand, none looking at the pair". When something happens, near people react first and far people late or not at all. Keep them smaller, duller and slower than the subject when a face or contact must read.

## Joining separately generated clips
1. Same permanent wording and same references, pasted unchanged.
2. Open each prompt with the incoming state.
3. Match subject size and direction across the cut, or change both clearly.
4. Same light source and time. Small colour shifts can be graded; a moved sun cannot.
5. Overlap slightly: begin the second clip just before the point where the first ends.
6. Bridge with sound in the edit.

## Audit before delivery
Walk the sequence once per object and once per person. Who has the compass in each shot? Which sleeve is torn? Which way is each person going? Did the rain stop by itself? These checks take a minute and catch what reading shot by shot does not.

For long choreography, add range-based invariants (e.g. one weapon, a specific costume asymmetry, fixed position until a payoff) and named effect states to the private continuity card. Check the source and destination of every important state transition. Repeat vulnerable state locally after cuts without restating the whole scene. Distinguish world positions from shot-local screen sides and authorized deformation from drift. See the [rooftop example audit](../research/owner-animation-casebook.md).

When boards are used, map panel IDs to shot IDs and local states; multiple panels may describe one continuous shot. Track approved panel assets without treating every new drawing as new canon.
