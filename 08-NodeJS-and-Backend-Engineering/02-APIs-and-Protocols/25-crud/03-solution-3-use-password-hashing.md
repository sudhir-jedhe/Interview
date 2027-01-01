# Solution 3: Use password hashing

### **Solution 3: Use password hashing**

Never query users by plaintext password.

```typescript
import bcrypt from "bcrypt";

const user = await User.findOne({
  email: parsed.data.email,
});

if (!user) {
  throw new Error("Invalid credentials");
}

const validPassword = await bcrypt.compare(
  parsed.data.password,
  user.passwordHash,
);

if (!validPassword) {
  throw new Error("Invalid credentials");
}
```

