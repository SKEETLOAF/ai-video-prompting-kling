# Kling adapter
Checked 2026-12-14. Sources K1–K7 in sources.md. The provider's native documentation takes precedence over third-party host descriptions. Check the selected interface and endpoint at execution time.

## Mode selection
| Goal | Preferred workflow |
| --- | --- |
| Explore a new visual concept | T2V, or design a still first when identity matters |
| Animate an approved composition | I2V with motion-centered prompt |
| Maintain characters across angles or outfit states | Omni references/Elements where supported |
| Specify a transformation or precise visual milestone | Start/end or intermediate keyframes if supported |
| Plan a short scene with deliberate coverage | Native custom multi-shot when available; separate clips when cut precision matters |
| Reproduce choreography/camera timing | Reference video in an appropriate reference or motion mode; explicitly separate borrowed motion from identity |
| Revise approved footage | Video edit mode, narrowly scoped |

## Kling 4.0
Official full model supports native 3–30s generation and up to ten keyframe images. The Omni path accepts multiple asset types, with a combined cap of 15 references and individual limits. Keyframes-only entry does not accept additional reference assets; use compatible Omni mode if both are needed. Official docs also describe smart shot splitting and native audiovisual generation. Flash has different limits (3–20s in the API manual, no keyframes in its capability table). Do not assume host access, resolution, pricing or audio options match the native product.

For multi-shot work, start with shared scene/identity context, reference role mapping, a compact ordered shot list and preservation constraints. Decide whether the model can choose cuts or the editor needs exact cuts. For multiple keyframes, label each planned visual state and specify what changes between them; attach actual images and set supported timing controls in the interface. Do not confuse reference images with timed frames.

## Kling 3.0 / 3.0 Omni
Native duration reaches 15s; Multi-Shot and Custom Multi-Shot are documented. Custom coverage specifies individual shot durations, composition and action; the documented API supports up to six shots for applicable paths. Omni supports identity assets, multimodal inputs and voice binding. Check whether the host exposes these capabilities and combinations. In native custom mode, put shot durations in actual shot controls when offered. In single-shot mode, ask for continuous coverage and disable multi-shot if available. Dialogue can be associated with named speakers; preserve exact words and separate speech from action or ambience. Japanese delivery should be reviewed by a competent listener.

## Legacy 2.6, 2.5 Turbo Pro, 1.6 and O1
VEED offers mode-specific length and complexity advice for these generations; use as heuristics, not limits. O1 supports editing/reference workflows; check the exact feature combination. Do not inherit 1.6 motion brush, older camera controls, or O1 restrictions into newer models automatically. Prefer current official manuals to stale interface screenshots.

## Prompt patterns (original examples)
T2V: A rain-soaked courier in a mustard coat waits under a concrete awning. Medium profile shot, static camera. A bus passes between her and the streetlight; she turns toward the receding sound, then holds her gaze. Blue-grey rain and warm reflected light.
I2V: She turns her head toward the window, blinks once, then settles. Rain tracks down the glass; the room and framing remain unchanged.
Omni (logical labels, not literal syntax): ID reference = courier's face and coat; location reference = station layout; motion reference = walking cadence only. Medium tracking shot as the courier crosses the platform. Preserve the specified design and layout, not the motion video's actor.
Edit: Replace the red umbrella with a transparent umbrella of the same size; retain the hand grip, original timing, camera, rain and lighting.
Multi-shot: Shared continuity first; then Shot 1 (3s) establishing; Shot 2 (4s) reaction; Shot 3 (3s) consequence. Use the actual per-shot controls when available.

## Constraints
Never paste planning metadata as if it sets FPS, duration or aspect ratio. Verify actual UI controls and final file properties. Use exact reference handles supplied by the interface, not invented @names. Do not rely on text to guarantee watermarks, anatomy, frame-exact cuts or speech alignment. Use post-production for hard synchronization, clean typography, music continuity and precise editorial timing.

## v0.3 ensemble and voice notes
Kling 3.0/Omni guides document multi-image Elements (2–4 images) and character voice association; 3.0 Omni documents voice recordings of at least 3s in its multi-image element workflow. Native audio and lip-sync support vary by mode and host. Use actual provider bindings, not merely typed names. Character, set, prop, style and motion refs have separate responsibilities; check available slots and compatible combinations before compiling. A voice reference does not automatically specify timed dialogue. See cast-continuity.md, dialogue-performance.md and environment-continuity.md. Advertised capabilities are not guaranteed adherence.
