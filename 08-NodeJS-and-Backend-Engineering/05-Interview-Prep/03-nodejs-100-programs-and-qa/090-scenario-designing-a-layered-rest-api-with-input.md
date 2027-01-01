# Scenario: Designing a Layered REST API with Input Validation & Clean Architecture

### 90. Scenario: Designing a Layered REST API with Input Validation & Clean Architecture

**Architecture Breakdown:**
Structure the service into four strict unidirectional layers (`Routes -> Controllers -> Services -> Repositories`) so business logic has zero HTTP coupling and can be unit-tested or invoked from CLI/worker jobs:

1. **Transport / Validation Layer:** Validates `params`, `query`, and `body` via JSON Schema / Zod before invoking handlers.
2. **Service Layer:** Enforces domain rules, caching, and throws typed `AppError` instances.
3. **Repository Layer:** Executes parameterized SQL queries and maps snake_case database rows to camelCase domain DTOs.

```javascript
// layered-topic-controller.mjs
import { z } from "zod";

const SlugParamSchema = z.object({
  slug: z.string().min(1).max(120).regex(/^[a-z0-9-]+$/),
});

export function createTopicController(topicService) {
  return {
    async getTopicBySlug(req, res, next) {
      try {
        const parsed = SlugParamSchema.safeParse(req.params);
        if (!parsed.success) {
          return res.status(400).json({
            error: { code: "VALIDATION_ERROR", details: parsed.error.flatten() },
          });
        }

        const topic = await topicService.getPublishedTopic(parsed.data.slug);
        if (!topic) {
          return res.status(404).json({ error: { code: "TOPIC_NOT_FOUND" } });
        }

        res.setHeader("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
        return res.status(200).json({ data: topic });
      } catch (err) {
        next(err);
      }
    },
  };
}

```

---

