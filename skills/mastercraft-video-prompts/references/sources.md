# Sources and evidence

Read this when the user asks where a claim comes from or how well it is supported. Sections are dated; model facts were last checked 2026-12-15 and live, with their sources, in each `models/*.md` file.

Provider documentation establishes advertised capability, not guaranteed quality. Third-party advice is hypothesis-level absent independent testing.

- K1 — Kling 4.0 API user manual: https://kling.ai/document-api/api/usage-guide/kling-4-0
- K2 — Kling 4.0 native user guide: https://kling.ai/quickstart/kling-4-model-user-guide
- K3 — Kling 3.0 user guide: https://kling.ai/quickstart/klingai-video-3-model-user-guide
- K4 — Kling 3.0 Omni user guide: https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide
- K5 — Kling I2V guide: https://kling.ai/quickstart/image-to-video-guide
- K6 — Kling API updates: https://kling.ai/document-api/updates/api
- K7 — Kling 3.0 Omni API: https://kling.ai/document-api/api/video/3-0-omni
- V1 — VEED Kling prompting guide: https://www.veed.io/learn/kling-ai-prompting-guide (see research/veed-review.md).
- U1 — Owner-provided Hotaru prompt, textual source only. Original footage and references absent.

Next research: community workflows with reproducible assets and settings, and budget-adjusted comparative benchmarks. Do not copy source prompt libraries wholesale; retain attribution and produce original working examples.

## v0.3 research (checked 2026-12-14)
- Kling Element Library: https://kling.ai/quickstart/klingai-element-library-3-user-guide
- Kling 3.0/Omni workflow comparison: https://kling.ai/blog/kling-v3-vs-o3-comparison-guide
- Kling multi-element workflow: https://kling.ai/blog/kling-video-3-omni-reference-workflows-multi-element
- Native lip sync and voice: https://kling.ai/blog/kling-video-3-omni-native-lip-sync-audio-guide
- Animation Mentor, principles: https://www.animationmentor.com/blog/tutorial-12-principles-of-animation/
- Animation Mentor, weight: https://www.animationmentor.com/blog/how-to-create-believable-weight-in-animation/
- Animation Mentor, spacing: https://www.animationmentor.com/blog/slow-in-and-slow-out-the-12-basic-principles-of-animation/
- Animation Mentor, overlap: https://www.animationmentor.com/blog/tutorial-animate-overlap-and-follow-through/
- Toon Boom, lip-sync and phrasing: https://learn.toonboom.com/modules/lip-sync-animation1/topic/phrasing-and-lip-syncing
- Toon Boom, audio-first visual breakdown: https://learn.toonboom.com/modules/lip-sync-animation1/topic/visual-breakdown
- Adobe, hierarchy and negative space: https://www.adobe.com/learn/illustrator/web/layout-basics
- Adobe, graphic design principles: https://helpx.adobe.com/in_hi/express/how-to/graphic-design-basics.html
- Pixar, production design and color scripts: https://www.pixar.com/monsters-inc
- Adobe, foley and sound cue sheets: https://www.adobe.com/creativecloud/video/discover/sfx-for-video
- Catherine Elwes, Sound chapter abstract (sync, absence, continuity): https://academic.oup.com/columbia-scholarship-online/book/18183/chapter-abstract/176132537 (abstract only).
Craft principles inform the proposed workflows; none establish empirical success in a particular video model. All new benchmarks remain unrun.

## v0.4 prompting evidence
See [prompt engineering research](../research/prompt-engineering.md) and [community casebook](../research/community-prompt-cases.md) for official guides, academic papers, source links, creator reception and evidence limits. Community examples are not validated Mastercraft results.

## v0.6 model-neutral rebuild (checked 2026-12-15)
The per-model facts are kept, with sources, in each `models/*.md` file, so that each fact is stated once. The main sources were:
- Alibaba Model Studio: HappyWan API reference, Wan 3.0 API reference and prompt guide.
- BytePlus ModelArk: Seedance 2.5, its prompt guide, and the video API.
- Kling: API docs for 3.0 Omni, 4.0 and 4.5 Preview, the 4.0 prompt guide, and the live Kling MCP model specification.
- Google: AI Studio Omni and video docs, Vertex AI Veo 3.1, the Veo 3.1 prompting guide.
- Runway: API reference and Academy prompt guide.
- MiniMax: platform docs. Luma: API docs and FAQ. LTX: docs and model card.
- OpenAI: the Sora discontinuation notice.
- Host and third-party guides: Higgsfield HappyWan guide and Seedance help, Runware, Segmind, OpenArt.

The craft files (cinematography, animation, editing, dialogue) draw on standard film and animation practice: the five shot decisions, the 180-degree axis, timing and spacing, overlap, and Walter Murch's ordering of cutting priorities (*In the Blink of an Eye*), paraphrased rather than quoted. These are working methods, not measured results in any video model.

Not verified at source:
- Alibaba's original HappyWan prompt document. It was relayed through third-party guides.
- Runway's longer help-centre guides. Automated reading was blocked.
- The 20,000-character Higgsfield limit. The owner saw it on the site; no Higgsfield page states it.
