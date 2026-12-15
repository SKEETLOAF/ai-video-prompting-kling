# Prompt engineering research — 2026-12-14
Purpose: translate artistic intention into model-observable instructions. This is a research synthesis, not our own generation trial. See community-prompt-cases.md for real-world examples and source limitations.

## Evidence tiers
D = provider documentation (advertised behavior, not success rate). R = empirical paper (specific studied models/tasks). C = creator case, with self-report or public demonstration. H = Mastercraft hypothesis. P = our repeated, recorded experiment (none yet). Never treat popularity, provider examples or prompt aesthetics as P. Prefer footage paired with actual prompt, inputs and settings; note edits, cherry-picking and missing run counts.

## Findings
D: Kling's anime guide recommends visible stylistic traits, reference-driven identity and shot-level control. Its motion guide emphasizes explicit phases and interactions. The 4.0 guide advertises up to 8,000 tokens and timed keyframes; more capacity does not prove longer prompts work better. Runway's Gen-4.5 I2V guide advises checking conflicting implied motion in the initial image; T2V requires more appearance description. Gen-4 guidance favors positive wording. These are version/mode-dependent.
R: T2V-CompBench (CVPR 2025) identifies attribute binding, quantities, movement and spatial/temporal interactions as separate compositional problems. Its 1,400 prompts were informed by 1.67M real-user prompts. TC-Bench likewise finds temporal changes difficult in its tested models. Neither is a measured Kling 4.0 ceiling. VPO (ICCV 2025) reports improved alignment and quality by training prompt optimization with text and video feedback; it cautions against rewrites that distort intent. RAPO++ (preprint) proposes relation-aware enrichment and output-dependent optimization. WanPE (preprint, Sep 2026) studies cinematic prompt enhancement; reported results are not evidence of universal prompt wording or of Kling performance.
C: Community examples suggest several competing strategies succeed: timed multi-shot scripts, storyboard-conditioned videos, first/last-frame interpolation, motion-only instructions and previsualization. Some explicitly report failures. Do not turn any anecdotal phrase into a mandatory token.
H: The best prompt compiles a beat plan and reference roles into clear model-compatible instructions, with critical constraints prioritized and feedback-driven revision. Evaluate this against alternatives.

## Practical decisions
1. Preserve creator intent verbatim where exactness matters; optimize depiction, not premise.
2. Translate abstract adjectives into observable behavior, visual hierarchy, physical response, camera and audio. Avoid unobservable narration and contradictory style labels.
3. Allocate control by medium: references for fixed look/geometry, keyframes for state milestones, motion video for path/timing when supported, text for relations and changes, UI for settings, post for exact cuts/sync. Reference constraints vary.
4. For text-only, include enough visual identity and set geometry. For I2V, avoid restating visual detail unless vulnerable; resolve conflicting pose/motion cues in the source. For multishot, separate shared context from shot-local changes and actual shot controls. For long work, rebase times per clip.
5. Treat prompt rewriting as a closed loop: compare footage with acceptance criteria, isolate root cause, change one variable, keep outputs. More descriptive adjectives are not a repair strategy.
6. Positive desired-state framing first; short targeted prohibitions when failure is material and the selected model accepts them. Test both; no universal negative-prompt syntax. No unsupported resolution, FPS, lens or render-engine declarations as hard controls.

## Sources
- https://kling.ai/blog/kling-ai-anime-video-prompts
- https://kling.ai/blog/kling-ai-motion-prompts-guide
- https://kling.ai/quickstart/kling-4-model-user-guide
- https://kling.ai/blog/kling-4-multiple-keyframes-guide
- https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide
- https://help.runwayml.com/hc/en-us/articles/47313737321107-Text-to-Video-Prompting-Guide
- https://help.runwayml.com/hc/en-us/articles/39789879462419-Gen-4-Video-Prompting-Guide
- https://t2v-compbench-2025.github.io/
- https://arxiv.org/abs/2406.08656
- https://arxiv.org/abs/2503.20491
- https://arxiv.org/abs/2510.20206
- https://arxiv.org/abs/2609.30221
