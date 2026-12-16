# Storyboard and previsualization engine
Use for manga storyboards, visual development, shot boards, key poses and difficult animations that benefit from extra visual control. Storyboards are optional. They need not set the final rendering style.

## Evidence
Owner described using Astra-generated manga as an additional reference. Inspection of the supplied video contact sheet shows a phone recording of a laptop, labelled "6.3 Astra + Higgsfield Kling 4.5+" and "Manga -> Anime", with colored classroom action above changing monochrome manga panels. Across sampled frames the panels and footage correspond in broad action and composition, including classroom exchanges, close facial reactions and the quieter wide scene. The recording does not establish actual uploads, prompt, generation settings, number of passes or whether each panel was used as a keyframe. No causal comparison or original rendered export was available. Use this as a promising reference workflow, not proof that any model can interpret a manga page.

## Choose the board
- Manga narrative: expressive page layouts, panel hierarchy, asymmetry, negative space, gutters and reading flow. May include dialogue for human reading if wanted.
- Cinematic: clear shot-framed panels in intended video aspect, viewpoint, staging and ordered shot map.
- Key animation: anticipation, extremes, contact, response, overshoot, recovery, selected breakdown/smear drawings and intentional deformation. Multiple poses may be one shot.
- Hybrid: manga page for story and energy, clean cinematic crops and key poses for specific control.
- Character/set sheets: separate canonical identity and layout anchors; a rough drawing does not override them.

## Plan and generate
Use director.md. Fix the dramatic objective, shot order/durations, set geometry, identity, light and persistent changes. Assign panel IDs (P01 etc.) and map them to shot IDs, beat/role, camera, visible cast, pose, gaze, ownership, focal point and state. Define reading order explicitly (e.g., right-to-left). A gutter is not automatically a cut. Choose as many panels as necessary for comprehensibility, not a fixed grid. Keep pages legible; split at meaningful boundaries.

For each page or key drawing, produce an actual image prompt including reference roles, medium, line/shadow language, layout/reading order, panel-specific composition, poses, expressions, geography and state. For complex storyboards use consistent identity and set references and previously approved images when supported. If rendering is requested and a suitable image tool is available, render, inspect, and correct before using the image as a reference. Otherwise deliver paste-ready image prompts and panel map; never imply assets have been generated. User may use Astra or another capable image generator. Do not assume direct access to a named model.

## Two exports when useful
Human manga board may contain lettering, labels, arrows and expressive gutters. Clean conditioning version keeps the same visual content but removes speech bubbles, labels, arrows, watermarks and extra page elements that could appear in video. Individual clean panels should match the intended video crop; preserve an external ID/shot map. Do not depend on a model reading removed labels. A whole-sheet reference may be useful, but crowded pages can weaken readability.

## Bind to video
Check actual model and host. Use actual supported upload order and handles. State what the manga board owns: shot/pose sequence, camera, staging, expression, motion extremes and composition. State what it does not own: final rendering, monochrome palette, lettering, panel borders or manga speed lines unless intended. Character references own approved identity/costume; environment owns geography; style reference owns final appearance. If two sources conflict, set explicit priority. Do not submit a full page as literal first frame unless the scene intentionally animates the page. If whole sheets are unreliable or not supported, use cropped reference panels, compatible keyframes, first/last frames or individual clips. Check supported combinations and slot limits. No invented syntax.

Compile actual video prompt: shared design and motion grammar, asset map, ordered shots, panel-to-beat mappings, causal movement between states, material response, camera path, speech/sound and local state changes. A board conveys poses, not complete motion. Clarify when several panels belong to a single continuous take. Use the lower of applicable model/host/user limits; 20,000 is the current Higgsfield ceiling as owner-reported, not a universal cap on other models. Count final submitted text.

## QA
Before video: panel order, readable action, correct identity, composition, geography, prop ownership, light and pose progression. After: inspect correct sequence, contact, continuity, acting, medium and timing; reject panel collage/slideshow, borders, unwanted monochrome or unintended cut per panel. If the sheet leaks page layout, use individual clean frames or alternate controls. If key poses are ignored, simplify the board or anchor the pivotal beat with supported keyframes. Compare text-only vs board-conditioned, then whole sheet vs individual panels with matched settings where possible. No claim of benefit without actual outputs.
