# Creator prompt casebook — 2026-12-14
Purpose: learn from well-received prompts paired with footage or reported workflows, including quiet scenes and failed attempts. Engagement counts are snapshots from search results or third-party indexes; they measure interest, not generation adherence. No full source footage reviewed independently. X originals below were inaccessible directly; indexed counts/observations are secondary. Some Reddit posts promote hosts; selection bias and sponsorship possible. No source prompt copied wholesale. All candidate techniques need our own repeated tests.

| Case | Model / public reception | Technique to investigate | Caveat |
|---|---|---|---|
| C01 Rooftop anime brawl | Seedance 2.5, Reddit Oct 18, +536 votes | Distinct cast designs, stable landmarks, timed continuous exchanges and dynamic camera coverage | condensed prompt; reference files and retries unknown |
| C02 Anime one-minute sequence | Seedance 2, Reddit Jun 1, +222 | approved first/last states and explicit in-between action; stitch segments | creator's phrase claim untested; chained frames may drift |
| C03 Fried rice anime | Seedance 2.0, Reddit May 25, +329 | storyboard image plus chronological process, material motion, animated transitions | host promotional link; not a controlled comparison |
| C04 Kitchen continuity | Seedance, Reddit May 29, +99 | one storyboard sheet versus text multi-shot; panel resolution tradeoff | creator-reported failures; 12 panels not universal |
| C05 Game sprite animation | Kling, Reddit Oct 2026, votes not verified | correct source pose, leave travel room, specify wind-up/release/brake/recovery; fix visual defects with revised anchor | version and retries incompletely reported |
| C06 Cloud walk | Kling 3.0 Omni, Reddit Sep 2026, votes not verified | shared registered Element; five shot variants, mundane gestures in unusual setting, ambience without score | creator tip, not controlled |
| C07 Rain-washed anime opening | Seedance 2.5, X Sep 30, index reports 822 likes / 505 saves | music-led visual beat map, character anchor, planned editing and compositing | multi-tool edited output, not one prompt |
| C08 Fantasy duel cross-model | Kling 4.0 vs Seedance 2.5, X Oct 16, index reports 272 likes / 158 saves | matched prompt and 3 reference roles, timed cuts, shared geography, continuity | one run per model; audio reused; cannot rank generally |
| C09 Code-blocked anime previz | Seedance 2.5, X Nov 10, index reports 222 likes / 177 saves | cheap animated staging before expensive rendering | workflow example, full prompt/settings not verified |
| C10 Quiet period dialogue | Kling O3, X Oct 21, index reports 178 likes / 129 saves | first-frame composition plus timed small gestures and dialogue | secondary summary, mouth timing unmeasured |
| C11 Retro anime comedy / painterly hero / ensemble dance | Oraclip index Oct 27; dance reports 227 likes | fixed cast/style, story-specific shots, distinct media and comic payoff | commercial roundup; cannot infer that prompt length or negative terms caused quality |

## Transfer into Mastercraft
C01/C08: build spatially linked exchanges rather than unrelated action lists. Keep exact contact count only when narratively necessary; an overly prescriptive move list can exceed the model's capacity. Preserve global set and cast rules, then describe local changes.
C02/C04: keyframes and storyboards are different tools. An approved end pose and visible path can reduce morph-like transitions. A storyboard sheet may work as a reference on some models, but panel lines, numbers, collage rendering and tiny cells can leak into footage; test separately against individual keyframes.
C03: use material-specific actions beyond combat. Steam, oil, utensils and hands can each be directed by cause/effect and audible response.
C05: source pose may dominate a motion instruction. Fix a wrongly posed character and add composition room before escalating text. Specify a difference in durations (slow preparation, rapid execution, braked recovery) rather than generic speed. The author reports negative anatomy terms worsened defects; use corrected visuals first.
C06/C10: subtle gestures, pauses, listener reaction and environmental quiet can carry an entire clip. Use shot blocks and natural acting, not perpetual spectacle.
C07/C09: the impressive result may come from a pipeline. A music timeline, animatic or motion blockout is legitimate conditioning; do not attribute editing quality to the prompt alone.
C11: style can be defined with medium-specific materials and motion; test concise exclusions against positive-only wording.

## Source links
- C01 https://www.reddit.com/r/Seedance_AI/comments/1x97lk3/seedance_25_anime_fight_prompt_a_fourshot_rooftop/
- C02 https://www.reddit.com/r/Seedance_AI/comments/1ttj86j/built_a_1minute_anime_cut_with_twoframe_keyframes/
- C03 https://www.reddit.com/r/seedance2pro/comments/1tnot62/how_to_create_anime_cooking_videos_with_gpt_image/
- C04 https://www.reddit.com/r/Seedance_AI/comments/1tqpp6o/stopped_using_multishot_video_models_for_anime/
- C05 https://www.reddit.com/r/aigamedev/comments/1wx3o1z/animating_2d_illustrations_with_ai_klingai/
- C06 https://www.reddit.com/r/KlingAI_Community/comments/1w1z4pg/kling_omni_tip_cloud_walk_referencetovideo/
- C07/C08 indexed at https://varg.ai/how-to/prompts/viral ; original links https://x.com/potechiyo_14/status/2105312870800273839 and https://x.com/AibeginnerR8/status/2110935157503041672
- C09/C10 indexed at https://varg.ai/how-to/browse/skills/cinematic ; original links https://x.com/MiraMusic_AI/status/2120060174878867689 and https://x.com/FromSummerF/status/2112785503892496876
- C11 https://oraclip.com/blog/ai-animation-prompts
