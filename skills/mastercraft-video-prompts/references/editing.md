# Structure, cutting and rhythm

Read this for anything with more than one shot, or a single shot that has to carry a small story.

## Give it a shape
A clip that only shows a state ("a warrior stands in the rain") ends where it began. Find the change: someone learns, decides, loses, arrives, gives up. Even five seconds can hold one.

- **5 s:** one action with a result. Start late, as it begins; finish on what it changed.
- **10 s:** setup and turn. The second half makes us reread the first.
- **15 s:** setup, pressure, turn, and a short look at the cost.
- **30 s and longer:** small scenes, each with its own change. Vary their length. If each one is bigger than the last with no drop between, the climax has nothing to stand above.

Useful small shapes: want → obstacle → choice; calm → wrong detail → we were right to worry; question in picture one, answer in picture three; the same action twice, meaning something different the second time.

Put the strongest image where it can be seen: after a quiet beat, with nothing else happening.

## Does this need a cut?
Cut when the next view gives new information, a new feeling, or a needed jump in time. Stay when the performance or the continuous effort is the point. A cut that repeats the same information from another angle spends time and risks continuity.

Every cut is also a technical cost: the model must rebuild faces, set and light. In practice, removing a cut or two often helps a generated scene more than rewording.

## Order of priorities
A cut serves six things, most important first: emotion, story, rhythm, where the eye is looking, the two-dimensional plane of the screen (screen direction), three-dimensional space (where people are in the room). When it can't serve all six, give up from the end of the list. This is the editor Walter Murch's ordering, paraphrased. A small prop mismatch survives a cut that lands emotionally.

## Cuts worth asking for
| Cut | How to write it | Use |
|---|---|---|
| On action (match on action) | Shot 1 ends mid-gesture; shot 2 picks up the same gesture from the new angle | Hides the join |
| On a look | She looks off right. Cut to what she sees, from her height | Puts us in her head |
| Reaction | Skip the event; show the face that saw it | Horror, comedy, and cheaper than the event |
| Shape match (match cut) | Round clock face to round moon, same size and position | Links two ideas or jumps time |
| Sound lead (J-cut) | We hear the next place before we see it | Pulls the scene forward |
| Sound tail (L-cut) | The last scene's sound runs over the new image | Memory, regret |
| Smash cut | Loud to silent, or the reverse | Shock, joke |
| Time jump | Same framing, changed light or clothes | Waiting, decay |

Change the shot size or angle clearly between neighbours (wide to close, or at least 30 degrees around). Nearly identical framings read as a jump cut, which looks like a glitch unless it is meant.

## Rhythm
Rhythm is contrast. Four shots of two seconds each is a metronome. Try long, short, short, long. Hold longer on faces and consequences than on motion; the eye needs time to read a face, and fast action reads quickly.

Plan seconds from what must be read:
- Detail insert: about 1–1.5 s
- Simple action: 2–3 s
- Wide with new geography: 3–4 s
- Line of dialogue: the spoken time plus a breath on each side

Very short shots (around a second or less) are often dropped or merged by generators; this is field experience, not a documented limit. For faster cutting, generate longer and trim.

## Writing the shot list for a model
Put shared facts once (cast, place, light, style), then one block per shot:

```
Shot 2 (3 s): Close on Ren's hands, low angle. He closes his fingers over the compass. Only his hands and sleeve are visible. A small metal tap.
```
Each block holds framing, one main event, whose it is, and sound. State the incoming condition if it matters ("the compass is now in his hand"), because the model may treat each shot as a fresh start. Make the seconds add up to the clip. Use the model's own shot controls or timestamps where it has them; the adapters give the format.

## Splitting into separate generations
Split when the model's limit forces it, when one hard moment would otherwise cause everything to be regenerated, or when the shots share nothing. Keep together what depends on continuous performance.

For each join, record: position and facing, what each person holds, damage, light and time, direction of travel, sound carrying over. Generate a little more than you need at each end so there is room to trim. Do the riskiest shot first if the others depend on how it turns out.

## Leave to the edit
Exact cut frames, titles, captions, logos, music across clips, loudness, colour matching, speed ramps that must hit a beat. Say so in a line outside the prompt. Asking the generator for them uses up instruction and usually fails.
