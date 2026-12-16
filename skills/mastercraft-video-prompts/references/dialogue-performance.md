# Acting, dialogue, voice and lip sync

Read this when faces carry the scene or anyone speaks.

## Play the action, not the emotion
An emotion word gives a mask: "sad" gets a frown. Give the character something to want and something to do, and let the feeling show where it leaks.

- **Want and obstacle.** "He wants her to stay and won't say so" turns into: he keeps finding one more thing to hand her.
- **Business.** A small task under the line (folding, pouring, locking up). What happens to the task is the performance: it slows, stops, or gets done too carefully.
- **The change.** Find the moment it turns and give it a visible sign: the hand stops, the eyes come up, a breath goes out.
- **Eyes first.** People look, then turn the head, then the body. Looking away before answering reads as thought; not looking away reads as challenge.
- **Less for close-ups.** In a close-up a swallow is an event. Ask for one thing.
- **Listening is acting.** The cut to the listener is often the better shot.

| Instead of | Write |
|---|---|
| She is angry | She sets the cup down very gently |
| He is lying | He answers before she finishes asking |
| They are in love | He moves the lamp so the light is off her face and never mentions it |
| She is terrified | She keeps her voice level; her hand has closed on the rail |

## Writing a line so it lands on the right mouth
Name, delivery, exact words, then what the others do:

> Mira, barely above a whisper, in English: "You kept the wrong one." Ren listens, mouth closed, and looks at the compass.

- Keep the user's words exactly. If a line can't fit, offer more time or a shorter version as a choice; don't cut it yourself.
- One speaker visible per line is the safest shot. With two, separate them on screen and say who is silent.
- Off-screen speech: "Ren's voice, off screen". Otherwise the visible face may speak it.
- Put pauses in as action: "She waits until the train has passed. Then:".
- State the language. State an accent only if the story needs it.
- Spell unusual names the way they sound if they come out wrong.
- Markup for speech, sound and on-screen text differs by model. See the adapter.

**Timing.** Read it aloud with the pauses. As a first estimate, 2–3 English words per second with feeling, or 5–6 written Japanese characters per second (the checker allows 6). Add half a second on each side. Too many words is the usual cause of rushed or dropped lines.

## Voices
Keep timbre (who it sounds like) separate from delivery (how this line is said). A voice reference gives the first; the prompt still gives the second. Use voices the user has the right to use. The same voice reference goes with every clip that character speaks in.

## Three ways to get sync
1. **Native audio** – the model makes picture and voice together. Quickest, good for short lines.
2. **Audio first** – record or synthesise the line, then use a mode that drives the face from it. Best for exact delivery or a fixed voice actor.
3. **Cover and repair** – play the line over the listener, a back or a wide, or run a lip-sync pass on the good take.

Japanese lines need Japanese mouth timing. Have a fluent listener check language you cannot judge.

## Checking
Exact words · right mouth · right voice · listener's mouth still · mouth closes in pauses · face holds its shape on wide vowels. If the voice is right and the mouth is wrong, re-sync. If the mouth is right and the voice is wrong, replace the audio. Only regenerate when both are wrong.

## Subtitle delivery and project preferences
When a project sets a subtitle preference (for example an anime series with native Japanese dialogue and English subtitles), follow it, and don't add a generic no-subtitles line. Keep the Japanese spoken words and English translation separate, with speaker and cue windows. Prefer exact subtitle overlays in post when spelling, translation, readability or timing matter; native generated text is a draft option only if the selected model can render it reliably. Use a readable modest white sans-serif with thin dark outline, bottom-center within safe margins, at most two lines, timed to actual audible phrases; no duplicate Japanese/English voices. Avoid covering crucial hand/prop contact. Supply SRT or cue text when requested or useful; label predicted timing as provisional until audio is heard. Subtitle translation is not additional spoken dialogue. Without a project preference, burned-in generated text is usually unwanted, so the adapters' no-subtitles advice applies.
