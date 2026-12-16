# HappyWan (Alibaba), and Wan 3.0

**Versions.** `happywan`, `happywan-prime` and `happywan-prime-us`. Only the Prime versions offer 4K (and HDR). Some sites call it "Wan 4.0"; Alibaba doesn't.

**Modes.** Text, first/last frame, reference, edit, extend.

**Length.** 2–45 s, or "auto" (the model chooses). Output 480p, 720p or 1080p; 4K on Prime only.

**Prompt limit.**
- Alibaba: 25,000 characters. **Anything past that is silently cut off.**
- Higgsfield: 20,000, as the owner observed.
- Segmind: 20,000; Runware: 25,000.
- Use the smallest limit that applies.

**References.**
- Up to 50 images, 10 videos and 10 audio clips. Videos must total 45 s or less, and audio likewise.
- Each type is numbered separately, in upload order: `Image 1`, `Video 1`, `Audio 1`.
- Higgsfield inserts `@image1`; `@Image1` also works.
- First/last frames can't be mixed with references in one job. Workaround: upload the frame as a reference and write "Use @Image1 as the first frame".

## Prompt shape
Alibaba's official prompt guide gives the formula "Overview + Reference mapping + Overall setup + Shots":
1. One-line overview of the clip.
2. Reference map: one line per asset, saying what it owns.
3. Overall setup: style, place, light, sound world.
4. Timed shots.
5. Closing exclusions (our addition, e.g. "no subtitles", which the guide itself uses).

Example map line, from Higgsfield's guide: `@image1: character reference; owns face, body and costume.`

## Shots and timing
- `Shot 1 (0–4s): ...`. Precision to 0.1 s works.
- Time ranges are read as cuts.
- HappyWan cuts on its own, even in an 8-second clip. For one take write **"One continuous shot, no cuts."** and leave out time ranges.

## Speech and sound
- Plain double quotes for speech work.
- Alibaba's official guide uses:
  - `" "` for dialogue
  - `"< >"` for vocal cues (sighs, laughs)
  - `{ }` for sound effects
  - subtitles: the text in `" "` with its position stated; write "no subtitles" to leave them out
- Name the speaker before each line, so speech isn't drawn as captions.
- The guide's ceiling is 5 English words (10 Chinese characters) per second. Natural delivery is closer to 2.5 words per second, so write to that and treat 5 as the hard limit.
- There is no negative-prompt field. Put exclusions in the last line: "No music, no subtitles."

## Known problems
- Small details fade in long clips.
- Changes made by the story (a torn sleeve) revert after a cut. Restate them in later shots.
- Hands and small props morph.
- References bleed: say what to ignore.
- Re-describing a referenced face distorts it.
- "8K, hyper-realistic" makes it look more artificial, not less.

## Example (Higgsfield, two references, 10 s)
```
@image1 is Kaito: his face, black undercut and long grey coat. @image2 is the rooftop: keep the water tower and the neon sign on the left.

Night rooftop in light rain, painted anime look with clean ink lines and two-tone shadows.

Shot 1 (0–4s): Wide from behind the water tower. Kaito stands at the ledge with his back to us, coat moving in the wind, the city below him out of focus.
Shot 2 (4–7s): Medium from the front, low angle. He turns his head toward the sound of a door and narrows his eyes. The neon sign stains his face pink.
Shot 3 (7–10s): Close on his hand closing around the ledge rail; rain beads jump off it.

Rain on concrete, distant traffic, the creak of the door. No music, no subtitles.
```

## Wan 3.0
- Versions: `wan3.0-video`, `wan3.0-video-prime`.
- 2–30 s. Prompt limit 20,000 characters; overflow is cut off.
- References: 10 images, 5 videos, 5 audio; reference video and audio are each capped at 15 s in total.
- Same `Image N` naming. Shots as `Shot 1 [0-3s]`.
- Speech: `she whispers: "..."`. "Generate single shot" prevents cuts; "No background music." silences the score.

Sources: Alibaba Model Studio HappyWan API reference and HappyWan prompt guide (https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide, updated 2026-12-11), Wan 3.0 API reference and prompt guide (official); Higgsfield HappyWan guide (host); Runware, Segmind and OpenArt guides (third-party, the authors' own tests). Checked 2026-12-15; symbols and speech rate re-checked against the official guide 2026-12-16. One third-party mirror reports a 26,000-character prompt being rejected rather than cut, so stay under the limit either way.
