# Solution 1: Validate input types

### **Solution 1: Validate input types**

```typescript
import { z } from "zod";

const loginSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(8),
  })
  .strict();

const parsed = loginSchema.safeParse(req.body);

if (!parsed.success) {
  return res.status(400).json({
    message: "Invalid input",
  });
}
```

