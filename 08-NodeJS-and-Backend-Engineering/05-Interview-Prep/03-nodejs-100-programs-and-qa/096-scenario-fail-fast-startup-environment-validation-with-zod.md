# Scenario: Fail-Fast Startup Environment Validation with Zod Transforms

### 96. Scenario: Fail-Fast Startup Environment Validation with Zod Transforms

**Architecture Breakdown:**
Validate and coerce `process.env` at module boot before opening network listeners or database pools. Note a subtle JavaScript coercion trap: `Boolean("false")` evaluates to `true`! Always transform boolean environment strings explicitly (`z.enum(["true", "false"]).transform((v) => v === "true")`).

```javascript
// strict-env-schema.mjs
import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  ENABLE_SWAGGER: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
  CORS_ORIGINS: z
    .string()
    .transform((raw) => raw.split(",").map((s) => s.trim()).filter(Boolean)),
});

export function parseEnv(rawEnv = process.env) {
  const result = EnvSchema.safeParse(rawEnv);
  if (!result.success) {
    console.error("Fatal environment configuration errors:", result.error.flatten().fieldErrors);
    process.exit(1);
  }
  return Object.freeze(result.data);
}

```

---

