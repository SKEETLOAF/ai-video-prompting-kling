# Seedance (ByteDance)

**Versions.**
- Seedance 2.5 and 2.5 Flash; 2.0 is still served.
- Also sold as Dreamina or Jimeng (即梦) and via BytePlus. A newer release was rumoured for late December 2026; check.

**Modes.** Text, first frame, first+last frame, omni reference (audio-only allowed), edit, extend.

**Length.**
- 2.5: 4–30 s, up to 4K.
- Flash: 480p or 720p.
- 2.0: 4–15 s.

**Prompt length.** No hard limit is published. ByteDance advises **at most about 1,000 English words** (500 Chinese characters); past that, details get ignored.

**References.**
| Version | Images | Videos | Audio |
|---|---|---|---|
| 2.5 | 30 | 10 | 10 |
| Flash | 10 | 5 | 5 |
| 2.0 | 9 | 3 | 3 |

On 2.5, videos and audio each total 30 s or less. First/last frames can't be combined with omni references.

**Syntax.** Number by upload order and state each asset's purpose. Official examples use `Image 1`, `<Image 1>` and `@Image 1` interchangeably. On Higgsfield, type `@`.

## Prompt shape
ByteDance's order:
1. Subject, location, event, genre/style, camera.
2. Timed shots.
3. Recurring details.

Name every asset's purpose.

## Edit and extend use trigger words
- Edit: *add, remove, replace, change to*.
- Extend: *extend forward / extend backward / continue*. Example: "Extend @Video 1 by 5 seconds. A bee flies in and lands on the flower."
- An edit needs a 4–30 s source.

## Shots
- Accepted forms: `0-3 seconds: ...`, `[1s-4s] ...`, `Shot 1 | 0-2s ...`.
- Whole seconds, no gaps.
- Don't timestamp rapid repeated actions.

## Speech and sound
- Audio is on by default.
- ByteDance's two documents differ on dialogue: the API reference says double quotes; the prompt guide writes `Mira's line (quiet): {You kept the wrong one.}`. Use braces if captions appear.
- To silence the score: "No BGM; generate only environmental sounds and action sounds." If music persists, also list *score, instrumental, melody*, and repeat the line at the start and the end.

## Known problems and fixes (ByteDance's own list)
- **Unwanted subtitles:** use the line format above, and reference videos that have no subtitles.
- **Wrong character:** upload assets in the order the characters first appear.
- **Fingerprint-like texture:** downscale images to at most the output resolution.
- **Misspelt on-screen text:** spell it letter by letter, or supply it as an image.
- **Complex jobs:** split them into passes.

Sources: BytePlus ModelArk video API, Seedance 2.5 and its prompt guide (official); Higgsfield Seedance help (host). Checked 2026-12-15.
