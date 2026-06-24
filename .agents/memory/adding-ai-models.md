---
name: Adding an AI model
description: All the places that must be updated when adding a new AI model option, or requests will be rejected.
---

# Adding a new AI model

A model selectable in the UI must also pass backend Zod validation, or its requests 400. To add a model end-to-end, update ALL of:
- `shared/schema.ts`: the `AIModel` type union AND every request schema's `model: z.enum([...])` (chat, instruction, rewrite, quiz, study-guide, student-test — 6 enums).
- `client/src/components/model-selector.tsx`: the selectable options.
- `server/services/ai-models.ts`: the dispatch switch / API call.
- `server/services/podcast-generator.ts`: if the model should be usable for podcasts.

**Why:** Grok ("Zhi 5") was added to selectors and services but omitted from the schema enums, so chat/rewrite/quiz/etc. requests using it were silently rejected by validation.
**How to apply:** After adding a model, grep for the old model list (e.g. `"perplexity"`) to find every enum/switch that needs the new value.
