# How do you manage secrets and configuration in a production Node.js application?

### 49. How do you manage secrets and configuration in a production Node.js application?

Never store secrets in source control. Follow **12-Factor App** guidelines:

* Load environment variables via container orchestration (Docker secrets, Kubernetes ConfigMaps/Secrets).
* Use cloud secret vaults (AWS Secrets Manager, HashiCorp Vault).
* Validate loaded configs on startup using schema validators like **Zod** or **Joi**.

```javascript
const { z } = require('zod');

const envSchema = z.object({
  PORT: z.string().default('3000').transform(Number),
  DB_URL: z.string().url(),
  JWT_SECRET: z.string().min(32)
});

const env = envSchema.parse(process.env);
module.exports = env;

```

---

