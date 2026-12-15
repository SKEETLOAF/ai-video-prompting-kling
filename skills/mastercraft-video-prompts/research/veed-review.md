# VEED Kling prompting guide: review
Source: https://www.veed.io/learn/kling-ai-prompting-guide (accessed 2026-12-14).
Third-party tutorial; not a native API spec or controlled evaluation.

## Adopt
Use a clear subject, observable action, sufficient setting and purposeful visual treatment. Distinguish image animation from scene generation. Favor economical descriptions of incidental background, establish what stays fixed, and clarify endpoints and object interactions. For edits, specify both intended change and preservation.

## Qualify
VEED's model-specific suggested word ranges and limits on enumerated objects are useful starting hypotheses for older generations, not universal budgets. A more capable reference-driven or multi-shot model can benefit from richer structured direction. Relative motion, contact and clear grip help express intent but cannot guarantee anatomical correctness. Sometimes hands need clear coverage rather than being hidden, especially in a hero action shot.

## Do not adopt as established fact
The explanation that open-ended motion causes a task to remain at 99% is not supported by the source with controlled evidence. A defined ending may improve creative control; processing stalls require separate troubleshooting (service, input validation, queue, etc.). Claims that prompt length causes processing failure or directly changes runtime also need controlled testing. Do not conflate a provider failure with a visual failure.

## Research implications
Test short vs detailed prompts separately for T2V and I2V. Compare an explicit endpoint with open continuous motion using identical settings. Compare interaction prompts with generic actions and check contact visually. Compare a structured film plan against equivalent prose, keeping references and mode identical. Use repeated outputs, not just a successful showcase.
