## **1. Problem Statement**

Implement a `validatePasswords(first, second)` function that:

1. Checks whether both passwords match.
2. Ensures the password meets the required format:
   - At least 8 characters.
   - At least one alphabetic character.
   - At least one digit.
   - At least one special character from `@$!%*#?&`.
   - Only allows letters, digits, and the specified special characters.

## **2. Input**

```javascript
validatePasswords("Hello@123", "Hello@123");
validatePasswords("Hello123", "Hello123");
validatePasswords("Hello@123", "Hello@456");
```

## **3. Output**

```javascript
true;
false;
false;
```

## **4. Your Solution**

Correct

```javascript
export const validatePasswords = (first, second) => {
  if (first !== second) {
    return false;
  }

  const passwordFormat =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

  return passwordFormat.test(first);
};
```

### **Explanation of the Regex**

Let's break it down:

| Regex                    | Meaning                                |
| ------------------------ | -------------------------------------- |
| `^`                      | Start of string                        |
| `(?=.*[A-Za-z])`         | At least one letter                    |
| `(?=.*\d)`               | At least one digit                     |
| `(?=.*[@$!%*#?&])`       | At least one allowed special character |
| `[A-Za-z\d@$!%*#?&]{8,}` | Only allowed characters, minimum 8     |
| `$`                      | End of string                          |

The three `(?=...)` expressions are called **positive lookaheads**. They check that required characters exist without consuming characters.

## **5. Alternative: Separate validation functions**

This approach can be easier to maintain when requirements change.

```javascript
export const validatePasswords = (first, second) => {
  if (first !== second) return false;

  const hasMinimumLength = first.length >= 8;
  const hasLetter = /[A-Za-z]/.test(first);
  const hasNumber = /\d/.test(first);
  const hasSpecialCharacter = /[@$!%*#?&]/.test(first);
  const hasOnlyAllowedCharacters = /^[A-Za-z\d@$!%*#?&]+$/.test(first);

  return (
    hasMinimumLength &&
    hasLetter &&
    hasNumber &&
    hasSpecialCharacter &&
    hasOnlyAllowedCharacters
  );
};
```

## **6. Edge Cases**

| Input (both passwords identical) | Result  | Reason                                                                                          |
| -------------------------------- | ------- | ----------------------------------------------------------------------------------------------- |
| `"Abc@1234"`                     | `true`  | Meets all rules                                                                                 |
| `"Abc@123"`                      | `false` | Only 7 characters                                                                               |
| `"Abcdef@gh"`                    | `false` | No digit                                                                                        |
| `"123456@78"`                    | `false` | No letter                                                                                       |
| `"Abc123456"`                    | `false` | No special character                                                                            |
| `"Abc@1234!"`                    | `false` | `!` is allowed, but all characters must be in the specified set; this example is actually valid |
| `"Abc@1234 "`                    | `false` | Contains a space                                                                                |
| `"Abc@1234"` and `"Abc@1235"`    | `false` | Passwords don't match                                                                           |

## **7. Interview Follow-up Questions**

1. What is a positive lookahead in JavaScript regex?
2. What is the difference between `^` and `$`?
3. How would you allow additional special characters?
4. How would you support Unicode letters?
5. Why should password validation also happen on the server?
6. What is the difference between password validation and password hashing?

**Complexity**

- Time: O(n), where n is the password length.
- Auxiliary space: O(1), excluding regex engine internals and returned values.

**Recommendation:** Your original solution is concise and efficient. Keep it if the allowed-character rules are fixed. Use the separate-validation approach if the rules are likely to change.

# **Password Validation – Interview Follow-up Questions**

## **1. What is a positive lookahead in JavaScript regex?**

A **positive lookahead** checks whether a pattern exists ahead in the string without consuming or matching those characters.

Syntax:

```javascript
(?=pattern)
```

Example:

```javascript
const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

console.log(regex.test("Hello123")); // true
console.log(regex.test("hello123")); // false
console.log(regex.test("HelloWorld")); // false
```

Explanation:

| Regex         | Meaning                          |
| ------------- | -------------------------------- |
| `(?=.*[A-Z])` | Must contain an uppercase letter |
| `(?=.*\d)`    | Must contain a digit             |
| `.{8,}`       | At least 8 characters            |
| `^`           | Start of input                   |
| `$`           | End of input                     |

**How it works:**

- `(?=.*[A-Z])` checks for an uppercase letter anywhere.
- `(?=.*\d)` checks for a digit anywhere.
- Neither lookahead consumes characters.
- The remaining pattern validates the entire string.

Interview point: Lookaheads are useful when multiple conditions must be satisfied independently.

## **2. What is the difference between&#x20;**`^`**&#x20;and&#x20;**`$`**?**

They are regex anchors.

| Symbol | Meaning        |
| ------ | -------------- |
| `^`    | Start of input |
| `$`    | End of input   |

Example:

```javascript
const regex = /^hello$/;

console.log(regex.test("hello")); // true
console.log(regex.test("hello world")); // false
console.log(regex.test("say hello")); // false
```

Without anchors:

```javascript
const regex = /hello/;

console.log(regex.test("hello world")); // true
console.log(regex.test("say hello")); // true
```

**Important:** In JavaScript, `$` can also match immediately before a final line terminator. If strict whole-input validation is required, account for this explicitly.

## **3. How would you allow additional special characters?**

Add the characters to the character class.

Original:

```javascript
/^[A-Za-z\d@$!%*#?&]+$/;
```

Updated to also allow `_`, `-`, and `.`:

```javascript
/^[A-Za-z\d@$!%*#?&_.-]+$/;
```

Complete example:

```javascript
function validatePassword(password) {
  const regex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&_.-])[A-Za-z\d@$!%*#?&_.-]{8,}$/;

  return regex.test(password);
}

console.log(validatePassword("Hello@123")); // true
console.log(validatePassword("Hello_123")); // true
console.log(validatePassword("Hello-123")); // true
console.log(validatePassword("Hello.123")); // true
```

**Interview point:** Inside a character class `[...]`, some characters have special meanings. For example, `-` can define a range, so place it at the end or escape it as `\-`.

## **4. How would you support Unicode letters?**

Use Unicode property escapes with the `u` flag.

- `\p{L}` matches Unicode letters.
- `\p{N}` matches Unicode numbers.
- `\p{M}` matches combining marks.

Example:

```javascript
function validatePassword(password) {
  const regex =
    /^(?=.*\p{L})(?=.*\p{N})(?=.*[@$!%*#?&])[\p{L}\p{N}@$!%*#?&]{8,}$/u;

  return regex.test(password);
}

console.log(validatePassword("Hello@123")); // true
console.log(validatePassword("Café@123")); // true
console.log(validatePassword("नमस्ते@123")); // false
```

The last example is false because Devanagari text can contain combining marks, which are not included in the character class.

A version that supports combining marks:

```javascript
function validatePassword(password) {
  const regex =
    /^(?=.*\p{L})(?=.*\p{N})(?=.*[@$!%*#?&])[\p{L}\p{M}\p{N}@$!%*#?&]{8,}$/u;

  return regex.test(password);
}
```

**Interview point:** JavaScript regex supports Unicode property escapes using `\p{...}` with the `u` flag (or the newer `v` flag).

## **5. Why should password validation also happen on the server?**

Frontend validation improves user experience, but it cannot be trusted for security.

**Frontend validation**

User enters password

React validation

Show validation messages

**Backend validation**

Receive API request

Validate password independently

Hash password securely and store hash

Reasons:

1. Users can bypass frontend validation.
2. API requests can be sent directly using tools such as Postman.
3. Client-side JavaScript can be modified.
4. Backend validation protects all clients, including mobile apps.
5. Backend can enforce consistent security policies.

Example:

```javascript
app.post("/register", async (req, res) => {
  const { password } = req.body;

  if (typeof password !== "string" || !validatePassword(password)) {
    return res.status(400).json({
      message: "Password does not meet requirements",
    });
  }

  // Hash and store password here.
});
```

**Important:** Never rely exclusively on frontend validation.

## **6. What is the difference between password validation and password hashing?**

These are two different security operations.

| Password validation                    | Password hashing                      |
| -------------------------------------- | ------------------------------------- |
| Checks password requirements           | Converts password into a one-way hash |
| Checks length and character rules      | Protects stored password credentials  |
| Happens before storing password        | Happens before storing password       |
| Uses conditions and regex              | Uses a password-hashing algorithm     |
| Determines whether input is acceptable | Produces a value for secure storage   |

### **Password validation example**

```javascript
function validatePassword(password) {
  return (
    password.length >= 8 &&
    /[A-Za-z]/.test(password) &&
    /\d/.test(password) &&
    /[@$!%*#?&]/.test(password)
  );
}
```

### **Password hashing example (Node.js)**

Use a dedicated password-hashing algorithm such as Argon2id or bcrypt.

```javascript
import bcrypt from "bcrypt";

const password = "Example@123";

// Hash
const hashedPassword = await bcrypt.hash(password, 12);

// Verify during login
const isValid = await bcrypt.compare("Example@123", hashedPassword);

console.log(isValid); // true
```

The salt is handled by bcrypt automatically.

**Important security concepts:**

- Never store plaintext passwords.
- Never use ordinary SHA-256 as a password-storage solution.
- Use Argon2id or bcrypt with appropriate parameters.
- Never decrypt a password hash; verify by hashing/comparing instead.
- Passwords should be transmitted over HTTPS.

## **Quick interview revision**

| Question              | Key concept              |
| --------------------- | ------------------------ |
| Positive lookahead    | `(?=...)`                |
| Start/end anchors     | `^` and `$`              |
| Additional characters | Character class `[...]`  |
| Unicode letters       | `\p{L}` with `u`         |
| Server validation     | Never trust client input |
| Password hashing      | Argon2id / bcrypt        |

## **Additional senior-level follow-up questions**

1. What is the difference between positive and negative lookahead?
2. What is a negative lookahead (`(?!...)`)?
3. How would you prevent regex ReDoS?
4. Why is bcrypt better suited for password storage than SHA-256?
5. What is salt, and why is it important?
6. How would you implement password confirmation validation in React without unnecessary re-renders?
7. How would you implement rate limiting for login attempts?
8. How would you handle password reset securely?

# **Password Security – Advanced Interview Questions**

These questions cover regex internals, backend security, React form performance, authentication, and password-reset architecture.

## **1. What is the difference between positive and negative lookahead?**

Both are regex assertions. They check a condition at the current position without consuming characters.

| Feature              | Positive lookahead | Negative lookahead     |
| -------------------- | ------------------ | ---------------------- |
| Syntax               | `(?=...)`          | `(?!...)`              |
| Meaning              | Pattern must exist | Pattern must not exist |
| Consumes characters? | No                 | No                     |

**Positive lookahead example:**

```javascript
const regex = /^(?=.*[A-Z]).{8,}$/;

console.log(regex.test("Hello123")); // true
console.log(regex.test("hello123")); // false
```

The password must contain an uppercase letter.

**Negative lookahead example:**

```javascript
const regex = /^(?!.*password).{8,}$/i;

console.log(regex.test("Hello123")); // true
console.log(regex.test("password123")); // false
```

The password must not contain the word `password`, regardless of case.

## **2. What is a negative lookahead (**`(?!...)`**)?**

A negative lookahead ensures that a specified pattern does not occur ahead of the current position.

Syntax:

```javascript
(?!pattern)
```

Example: Reject strings containing spaces.

```javascript
const regex = /^(?!.*\s)[A-Za-z\d@$!%*#?&]{8,}$/;

console.log(regex.test("Hello@123")); // true
console.log(regex.test("Hello @123")); // false
```

Breakdown:

- `^` — start of input.
- `(?!.*\s)` — reject if any whitespace exists.
- `[A-Za-z\d@$!%*#?&]{8,}` — allow specified characters, minimum 8.
- `$` — end of input.

**Interview use cases:**

- Rejecting prohibited words.
- Preventing whitespace.
- Excluding certain prefixes.
- Enforcing combinations of input rules.

## **3. How would you prevent regex ReDoS?**

**ReDoS (Regular Expression Denial of Service)** occurs when a regex takes an extremely long time to process specially crafted input.

This commonly happens with nested or overlapping quantifiers that cause catastrophic backtracking.

Problematic example:

```javascript
const regex = /^(a+)+$/;

console.log(regex.test("aaaaaaaaaaaaaaaaaaaa!"));
```

The regex engine may explore many possible ways to divide the repeated `a` characters before discovering the final mismatch.

### **Prevention techniques**

1. Avoid nested quantifiers such as `(a+)+`.
2. Avoid ambiguous overlapping alternatives.
3. Keep input length bounded.
4. Prefer simple character classes.
5. Use well-reviewed regex patterns.
6. Consider a linear-time regex engine for untrusted complex patterns.
7. Apply request timeouts and rate limits as additional protections.

Safer alternative for the example:

```javascript
const regex = /^a+$/;
```

This does not have the same nested-quantifier problem.

**Senior interview point:** Regex validation should be designed with worst-case input in mind, not just normal user input.

## **4. Why is bcrypt better suited for password storage than SHA-256?**

Both are one-way hashing algorithms, but they are designed for different purposes.

| Feature          | SHA-256                    | bcrypt                        |
| ---------------- | -------------------------- | ----------------------------- |
| Primary purpose  | General-purpose hashing    | Password hashing              |
| Speed            | Very fast                  | Intentionally slow            |
| Salt support     | Must be handled separately | Built in                      |
| Work factor      | No adjustable cost factor  | Adjustable cost factor        |
| Password storage | Not recommended alone      | Designed for password storage |

### **Why is bcrypt preferred?**

SHA-256 is extremely fast. An attacker with stolen password hashes can test many guesses quickly.

bcrypt deliberately makes each password verification computationally expensive. Its cost factor can be increased as hardware becomes faster.

Example:

```javascript
import bcrypt from "bcrypt";

const password = "Example@123";

// Hash password
const hash = await bcrypt.hash(password, 12);

// Verify password
const isValid = await bcrypt.compare(password, hash);

console.log(isValid); // true
```

**Important:** Argon2id is generally the preferred modern choice when available. bcrypt remains a widely used password-hashing option.

Interview answer:

> SHA-256 is a fast general-purpose hash, whereas bcrypt is intentionally slow, salted, and configurable. Password storage needs resistance to large-scale guessing, so a dedicated password-hashing algorithm is more appropriate.

## **5. What is salt, and why is it important?**

A **salt** is a randomly generated value added to a password before hashing.

It ensures that identical passwords do not produce identical stored hashes.

### **Example concept**

Suppose two users choose the same password:

```plaintext
User A: password123
User B: password123
```

Without salts, a deterministic hash produces the same result.

With different salts:

```plaintext
User A: password + randomSaltA → hashA
User B: password + randomSaltB → hashB
```

The resulting hashes are different.

### **Why is salt important?**

1. Prevents identical passwords from having identical stored hashes.
2. Makes precomputed rainbow-table attacks less useful.
3. Requires attackers to guess passwords separately for each salt.
4. Makes large-scale password-hash comparisons harder.

With bcrypt:

```javascript
const hash = await bcrypt.hash(password, 12);
```

bcrypt automatically generates and stores the salt information as part of its encoded hash.

**Interview point:** A salt is not a secret. It can be stored alongside the hash. A pepper, in contrast, is an additional secret stored separately.

## **6. How would you implement password confirmation validation in React without unnecessary re-renders?**

The important principle is to avoid storing derived values separately.

For example, `passwordsMatch` can be calculated from the two password values instead of maintaining another state variable.

### **React implementation**

```javascript
import { useState } from "react";

function PasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!passwordsMatch) {
      return;
    }

    console.log("Passwords match");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />

      <input
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        placeholder="Confirm password"
      />

      {confirmPassword.length > 0 && (
        <p>{passwordsMatch ? "Passwords match" : "Passwords do not match"}</p>
      )}

      <button type="submit" disabled={!passwordsMatch}>
        Submit
      </button>
    </form>
  );
}
```

### **How to avoid unnecessary re-renders**

- Keep form state local instead of putting it in global Context.
- Avoid duplicating derived state such as `passwordsMatch`.
- Split large forms into smaller components when appropriate.
- Avoid using `useMemo` for trivial string comparisons.
- Use uncontrolled inputs with refs when appropriate, such as for large forms where immediate controlled updates aren't needed.
- Use `React.memo` only when profiling shows that preventing child renders is worthwhile.

**Important interview distinction:** When a controlled input changes, its component normally re-renders. That is expected React behavior, not automatically a performance problem.

## **7. How would you implement rate limiting for login attempts?**

Rate limiting restricts how frequently a client can attempt authentication within a time window.

### **Example policy**

Suppose we allow:

- 5 failed login attempts within 15 minutes per account.
- Additional limits based on IP address.
- Successful login resets the relevant failed-attempt counter.

### **Architecture**

Login API request

Identify account and client IP

Check Redis rate-limit counters

**Limit exceeded**

Return HTTP 429

**Within limit**

Continue authentication

### **Example using Express**

For a basic implementation, `express-rate-limit` can provide request limiting:

```javascript
import express from "express";
import rateLimit from "express-rate-limit";

const app = express();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many login attempts. Try again later.",
  },
});

app.post("/login", loginLimiter, async (req, res) => {
  // Validate credentials here.
  res.json({ message: "Login endpoint" });
});
```

This example limits requests, not just failed passwords.

### **Production considerations**

For a distributed application:

- Use Redis as a shared rate-limit store rather than in-memory counters.
- Use atomic Redis operations or scripts to prevent race conditions.
- Track both account-based and IP-based limits.
- Consider progressive delays after repeated failures.
- Avoid permanent account lockouts that attackers could exploit to deny access.
- Return generic authentication errors to reduce account enumeration.

**Senior interview point:** Rate limiting should work across multiple application instances. An in-memory counter on one server does not protect the other servers.

## **8. How would you handle password reset securely?**

Password reset is a sensitive authentication workflow. It should use a short-lived, unpredictable, single-use reset token.

### **Password reset flow**

1\. User requests password reset

2\. Generate cryptographically secure random token

3\. Store token hash with expiry in database

4\. Send reset link to registered email

5\. User submits new password and token

6\. Verify token, expiry and single-use status

7\. Hash new password and invalidate reset token

### **Step 1: Generate a secure reset token**

Node.js provides the `crypto` module:

```javascript
import crypto from "node:crypto";

const resetToken = crypto.randomBytes(32).toString("hex");

const tokenHash = crypto.createHash("sha256").update(resetToken).digest("hex");
```

Store `tokenHash` in the database, not the original token.

Send the original token to the user's registered email in a reset link.

### **Step 2: Store reset information**

Example database record:

```javascript
{
  userId: "123",
  tokenHash: "...",
  expiresAt: "2027-01-02T01:00:00Z",
  used: false
}
```

The expiry should be short, for example 15–30 minutes.

### **Step 3: Verify the token**

When the user submits the reset form:

```javascript
const submittedHash = crypto
  .createHash("sha256")
  .update(submittedToken)
  .digest("hex");
```

Find a matching record and verify:

- Token hash matches.
- Token has not expired.
- Token has not already been used.

### **Step 4: Update the password**

```javascript
import bcrypt from "bcrypt";

const newPasswordHash = await bcrypt.hash(newPassword, 12);
```

Then update the password and invalidate the reset token.

These operations should happen in a database transaction so the token cannot be reused if concurrent requests arrive.

### **Important security practices**

| Security requirement                      | Reason                               |
| ----------------------------------------- | ------------------------------------ |
| Random token                              | Prevent guessing                     |
| Store only token hash                     | Protect against database exposure    |
| Short expiry                              | Limit token misuse                   |
| Single-use token                          | Prevent replay                       |
| Generic response                          | Prevent account enumeration          |
| HTTPS                                     | Protect data in transit              |
| Rate limiting                             | Prevent automated abuse              |
| Notify user after reset                   | Alert them to account changes        |
| Revoke existing sessions when appropriate | Protect against compromised sessions |
| Avoid logging reset tokens                | Prevent accidental exposure          |

**Additional detail:** Reset links should avoid leaking tokens through analytics, referrer headers, browser history, or application logs. A restrictive Referrer-Policy and careful URL handling help.

## **Final interview revision**

| Topic              | Key takeaway                               |
| ------------------ | ------------------------------------------ |
| Positive lookahead | Required pattern must exist                |
| Negative lookahead | Forbidden pattern must not exist           |
| ReDoS              | Avoid catastrophic regex backtracking      |
| bcrypt             | Slow, salted password hashing              |
| Salt               | Random value unique to each password hash  |
| React validation   | Avoid unnecessary duplicated state         |
| Rate limiting      | Redis-backed distributed limits            |
| Password reset     | Random, hashed, expiring, single-use token |

## **Senior-level scenario questions**

1. How would you prevent brute-force attacks across multiple backend servers?
2. What happens if two password-reset requests use the same token simultaneously?
3. How would you invalidate all active sessions after a password change?
4. How would you prevent email enumeration during password reset?
5. How would you handle a leaked refresh token after a password reset?
6. How would you implement account recovery if the registered email is inaccessible?

These scenarios are particularly useful for senior full-stack interviews because they test security, distributed systems, database consistency, and frontend architecture together.

# **Advanced Authentication & Security – Senior Interview Questions**

These questions focus on distributed systems, token security, concurrency, and account recovery.

## **1. How would you prevent brute-force attacks across multiple backend servers?**

**Problem:** Suppose an application has five backend servers. An attacker sends login attempts to different servers to bypass an individual server's rate limiter.

A rate limiter stored in server memory will not work reliably because each server maintains separate counters.

**Solution: Use centralized rate limiting with Redis.**

Login requests

Load balancer

Server 1

Server 2

Server 3

**Centralized Redis rate limiter**

Example using Redis with an atomic counter:

```javascript
async function checkLoginLimit(redis, key) {
  const count = await redis.incr(key);

  if (count === 1) {
    await redis.expire(key, 900);
  }

  return count <= 5;
}
```

Production considerations:

- Use an atomic Lua script to combine increment and expiry safely.
- Apply limits by account identifier and source IP.
- Use progressive delays and temporary challenges.
- Consider distributed IP networks and shared NAT addresses.
- Trust forwarded IP headers only from known proxies.
- Return generic authentication errors.

**Important:** This simple example uses a fixed window. A sliding-window or token-bucket strategy can provide smoother rate limiting.

**Complexity:** O(1) expected Redis operations per attempt.

## **2. What happens if two password-reset requests use the same token simultaneously?**

**Problem:** Two requests arrive at almost the same time with the same reset token.

Without atomic validation and consumption, both requests might validate the token before either invalidates it.

This creates a race condition.

**Solution: Atomic single-use token consumption.**

Store a hash of the reset token with:

```javascript
{
  userId: "user-123",
  tokenHash: "...",
  expiresAt: "...",
  usedAt: null
}
```

Use a database transaction:

```javascript
async function resetPassword(token, newPassword) {
  const tokenHash = hashToken(token);

  return db.transaction(async (tx) => {
    const reset = await tx.passwordReset.findOne({
      tokenHash,
      usedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!reset) {
      throw new Error("Invalid or expired token");
    }

    const consumed = await tx.passwordReset.updateMany(
      {
        id: reset.id,
        usedAt: null,
        expiresAt: { $gt: new Date() },
      },
      {
        usedAt: new Date(),
      },
    );

    if (consumed.count !== 1) {
      throw new Error("Token already used");
    }

    const passwordHash = await hashPassword(newPassword);

    await tx.user.update({
      id: reset.userId,
      passwordHash,
    });
  });
}
```

The database transaction and conditional update ensure only one request consumes the token.

**Interview points:**

- Use row locking or conditional updates.
- Enforce token uniqueness.
- Store token hashes rather than raw tokens.
- Ensure the password update and token consumption are in the same transaction.
- Return a failure to the losing concurrent request.

Expected result:

| Request   | Result   |
| --------- | -------- |
| Request A | Success  |
| Request B | Rejected |

## **3. How would you invalidate all active sessions after a password change?**

**Problem:** A user changes their password, but previously issued access and refresh tokens may remain valid.

**Solution: Use a token version or session version.**

Maintain a version on the user record:

```javascript
{
  id: "user-123",
  passwordHash: "...",
  tokenVersion: 1
}
```

When issuing a JWT:

```javascript
const token = jwt.sign(
  {
    sub: user.id,
    ver: user.tokenVersion,
  },
  JWT_SECRET,
  { expiresIn: "15m" },
);
```

After password change:

```javascript
await db.user.update({
  id: user.id,
  tokenVersion: user.tokenVersion + 1,
});
```

During authentication:

```javascript
if (decoded.ver !== user.tokenVersion) {
  throw new Error("Session expired");
}
```

All tokens with the old version become invalid.

**Alternative: Session registry**

Store active sessions in Redis or a database:

```javascript
{
  sessionId: "session-123",
  userId: "user-123",
  refreshTokenHash: "...",
  revokedAt: null
}
```

Revoke all sessions belonging to the user after the password change.

| Approach                  | Advantage                     |
| ------------------------- | ----------------------------- |
| Token version             | Simple global invalidation    |
| Session registry          | Individual session management |
| Short-lived access tokens | Limits exposure window        |

**Senior-level consideration:** JWT validation must check the current version against trusted server-side state. A purely offline JWT verification cannot immediately detect a version change.

## **4. How would you prevent email enumeration during password reset?**

**Problem:** An attacker submits different email addresses and discovers which accounts exist by observing different responses.

Bad example:

```javascript
if (!user) {
  return res.status(404).json({
    message: "Email does not exist",
  });
}
```

This reveals account existence.

**Solution: Return the same response for every validly formatted request.**

```javascript
app.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  const user = await findUserByEmail(email);

  if (user) {
    await createAndSendResetEmail(user);
  }

  return res.status(200).json({
    message: "If an account exists, password reset instructions will be sent.",
  });
});
```

Additional protections:

1. Use similar response timing for existing and nonexistent accounts.
2. Apply rate limiting.
3. Avoid account-specific error messages.
4. Do not expose account information in response metadata.
5. Monitor suspicious request patterns.

**Interview point:** A generic response alone is not enough if response timing or other observable behavior reveals account existence.

## **5. How would you handle a leaked refresh token after a password reset?**

**Problem:** An attacker has obtained a refresh token before the password reset.

Changing the password alone does not necessarily invalidate that token.

**Solution: Revoke refresh-token sessions and rotate tokens.**

Example:

```javascript
async function changePassword(userId, newPassword) {
  await db.transaction(async (tx) => {
    const passwordHash = await hashPassword(newPassword);

    await tx.user.update({
      id: userId,
      passwordHash,
      tokenVersion: { increment: 1 },
    });

    await tx.sessions.updateMany(
      {
        userId,
        revokedAt: null,
      },
      {
        revokedAt: new Date(),
      },
    );
  });
}
```

Additional protections:

- Revoke all refresh-token families for the account.
- Rotate refresh tokens after each successful refresh.
- Detect refresh-token reuse.
- Require fresh authentication before sensitive actions.
- Notify the account owner about the password change.
- Avoid automatically trusting previously issued refresh tokens.

**Refresh-token rotation concept:**

Refresh Token A

Successful refresh

Issue Refresh Token B

Revoke Refresh Token A

If an already-used token is presented again, treat it as a possible token theft signal and revoke the associated token family.

**Important:** Password reset should revoke existing sessions even if refresh-token rotation is already implemented.

## **6. How would you implement account recovery if the registered email is inaccessible?**

**Problem:** A legitimate user loses access to their registered email account.

Simply allowing them to enter a new email address is unsafe because an attacker could take over another person's account.

**Solution: Use a secure, risk-based account recovery process.**

Possible recovery methods:

1. Previously registered and verified phone number.
2. Previously configured authenticator or recovery codes.
3. Passkey or trusted authentication device.
4. Verified identity recovery through an appropriate support process.

A recovery workflow:

User requests account recovery

Verify available recovery factors

Risk and identity verification

Approve recovery

Register new email and revoke old sessions

Security requirements:

- Do not rely on publicly available personal information as proof of identity.
- Apply rate limits and recovery-attempt monitoring.
- Notify previously registered contact channels where possible.
- Add a delay or additional review for high-risk recovery.
- Revoke existing sessions and recovery tokens after successful recovery.
- Record recovery events in an audit log.
- Require fresh authentication before sensitive account changes.

**Important:** If no trusted recovery factor exists, use a carefully designed identity-verification or human-review process rather than automatically granting access.

## **Senior interview summary**

| Question                  | Key concept                             |
| ------------------------- | --------------------------------------- |
| Multi-server brute force  | Centralized Redis rate limiting         |
| Concurrent reset requests | Atomic token consumption                |
| Invalidate sessions       | Token version / session registry        |
| Email enumeration         | Generic responses and timing protection |
| Leaked refresh token      | Rotation and token-family revocation    |
| Inaccessible email        | Risk-based account recovery             |

## **Additional advanced interview questions**

1. How would you prevent a race condition between password change and refresh-token rotation?
2. How would you implement device-specific session revocation?
3. How would you design a secure authentication system across microservices?
4. How would you handle Redis failure without allowing unlimited login attempts?
5. How would you prevent replay attacks in a password-reset workflow?
6. How would you implement audit logging without exposing sensitive credentials?

**Senior-level takeaway:** Authentication security is not just about validating passwords. It requires consistent state management, atomic operations, distributed rate limiting, session lifecycle management, and secure recovery procedures.

# **Advanced Authentication – Senior-Level Interview Questions**

These six scenarios test concurrency control, distributed authentication, fault tolerance, token security, and auditability.

## **1. How would you prevent a race condition between password change and refresh-token rotation?**

**Problem:**

Consider this sequence:

1. User starts refreshing an access token.
2. Another request changes the user's password.
3. Password change revokes all sessions.
4. The refresh request completes and issues a new token.

The refresh request might accidentally create a valid session after password change.

**Solution: Use session versioning, atomic database operations, and consistent locking.**

Maintain a user-level authentication version:

```javascript
{
  id: "user-123",
  passwordHash: "...",
  authVersion: 5
}
```

Each refresh token contains the version:

```javascript
{
  sub: "user-123",
  sessionId: "session-123",
  authVersion: 5
}
```

Refresh operation:

```javascript
async function refreshSession(userId, sessionId) {
  return db.transaction(async (tx) => {
    const user = await tx.user.findForUpdate(userId);

    const session = await tx.session.findForUpdate(sessionId);

    if (!session || session.revokedAt) {
      throw new Error("Session revoked");
    }

    if (session.authVersion !== user.authVersion) {
      throw new Error("Authentication version mismatch");
    }

    // Rotate refresh token atomically.
    const newToken = generateRefreshToken();

    await tx.session.rotateRefreshToken(sessionId, hashToken(newToken));

    return newToken;
  });
}
```

Password-change operation:

```javascript
async function changePassword(userId, newPassword) {
  await db.transaction(async (tx) => {
    const passwordHash = await hashPassword(newPassword);

    await tx.user.update({
      id: userId,
      passwordHash,
      authVersion: { increment: 1 },
    });

    await tx.session.revokeAll(userId);
  });
}
```

**Important:** Both operations must use a consistent locking strategy. A transaction alone does not automatically prevent every race under every database isolation level.

If refresh completes first, the password-change transaction revokes the resulting session. If password change completes first, refresh detects the version mismatch.

**Interview takeaway:** Use transactional consistency, atomic token rotation, and session versioning.

## **2. How would you implement device-specific session revocation?**

**Problem:**

A user is logged in on multiple devices:

- Laptop
- Mobile phone
- Tablet

The user wants to log out only the tablet.

Revoking every session would unnecessarily log out all devices.

**Solution: Maintain a session registry.**

Example database structure:

```javascript
{
  id: "session-123",
  userId: "user-123",
  deviceName: "Tablet",
  refreshTokenHash: "...",
  createdAt: new Date(),
  lastUsedAt: new Date(),
  revokedAt: null
}
```

Each device receives a unique session ID.

### **Revoke a specific session**

```javascript
async function revokeSession(userId, sessionId) {
  await db.session.updateMany(
    {
      id: sessionId,
      userId,
      revokedAt: null,
    },
    {
      revokedAt: new Date(),
    },
  );
}
```

### **List active sessions**

```javascript
async function getActiveSessions(userId) {
  return db.session.findMany({
    userId,
    revokedAt: null,
  });
}
```

### **Authentication flow**

User logs in on three devices

**Laptop**

Active

**Mobile**

Active

**Tablet**

Active

Revoke tablet session

**Laptop**

Active

**Mobile**

Active

**Tablet**

Revoked

**Important security considerations:**

- Never trust a client-provided session ID without checking ownership.
- Store refresh-token hashes, not raw tokens.
- Revoke refresh tokens immediately.
- Check session status during refresh.
- Use short-lived access tokens or an online session check for immediate revocation.
- Do not rely solely on device names or user-agent strings as device identity.

**Interview takeaway:** A session registry enables logout from one device, all devices, or selected devices.

## **3. How would you design a secure authentication system across microservices?**

**Problem:**

Imagine an application with:

- User Service
- Authentication Service
- Payment Service
- Order Service
- Notification Service

How do all services securely identify users without independently implementing login?

**Solution: Centralized authentication with distributed authorization.**

**Frontend / React application**

**API Gateway**

**Authentication Service**

Login · MFA · Token issuance · Refresh

**Protected services**

User Service

Token validation + authorization

Payment Service

Token validation + authorization

Order Service

Token validation + authorization

Notification Service

Token validation + authorization

### **Architecture responsibilities**

| Component              | Responsibility                                |
| ---------------------- | --------------------------------------------- |
| Authentication Service | Login, MFA, token issuance                    |
| API Gateway            | Routing, coarse-grained checks, rate limiting |
| User Service           | User profile and account data                 |
| Payment Service        | Payment-specific authorization                |
| Other services         | Resource-level authorization                  |

### **JWT example**

Authentication service issues a signed access token:

```javascript
const accessToken = jwt.sign(
  {
    sub: user.id,
    roles: ["customer"],
    iss: "auth-service",
    aud: "application-api",
  },
  privateKey,
  {
    algorithm: "RS256",
    expiresIn: "10m",
  },
);
```

Other services validate using the trusted public key:

```javascript
const decoded = jwt.verify(accessToken, publicKey, {
  algorithms: ["RS256"],
  issuer: "auth-service",
  audience: "application-api",
});
```

### **Important security practices**

1. Use asymmetric signing so services can verify tokens without having the signing private key.
2. Validate issuer, audience, expiry, and allowed algorithm.
3. Use HTTPS between services.
4. Use service identities or mutual TLS for service-to-service authentication.
5. Apply authorization at the resource level, not just at the gateway.
6. Rotate signing keys using a key ID (`kid`) and trusted key distribution.
7. Avoid forwarding user tokens unnecessarily between services.
8. Use centralized session revocation or short-lived access tokens.

**Senior-level point:** Authentication answers _who are you?_ Authorization answers _what are you allowed to do?_

## **4. How would you handle Redis failure without allowing unlimited login attempts?**

**Problem:**

Your distributed rate limiter depends on Redis.

Redis becomes unavailable. If the application simply skips rate limiting, attackers can make unlimited login attempts.

**Solution: Fail closed or use a bounded fallback strategy.**

There are three possible strategies:

| Strategy       | Behavior                | Trade-off                   |
| -------------- | ----------------------- | --------------------------- |
| Fail open      | Allow login attempts    | Availability over security  |
| Fail closed    | Reject login attempts   | Security over availability  |
| Local fallback | Apply per-server limits | Imperfect global protection |

For sensitive authentication endpoints, use a conservative fallback.

Example:

```javascript
async function loginRateLimit(req, res, next) {
  try {
    const allowed = await checkRedisRateLimit(req);

    if (!allowed) {
      return res.status(429).json({
        message: "Too many attempts",
      });
    }

    next();
  } catch (error) {
    // Redis unavailable: bounded fallback.
    const allowed = await localFallbackLimit(req);

    if (!allowed) {
      return res.status(503).json({
        message: "Authentication temporarily unavailable",
      });
    }

    next();
  }
}
```

However, local fallback alone cannot guarantee a global limit across servers.

### **Production architecture**

- Use Redis high availability and monitoring.
- Set short connection timeouts.
- Use a local emergency limiter with conservative thresholds.
- Add upstream gateway or WAF rate limits.
- Monitor Redis errors and authentication traffic.
- Avoid resetting local counters during every request.
- Use a circuit breaker to avoid repeatedly waiting for an unavailable Redis instance.

**Interview takeaway:** Rate limiting should degrade safely. Never silently disable all protection when Redis fails.

## **5. How would you prevent replay attacks in a password-reset workflow?**

**Problem:**

A password-reset token is intercepted and reused multiple times.

If the token remains valid after the first successful reset, an attacker may reuse it.

**Solution: Use single-use, short-lived, cryptographically random tokens.**

### **Step 1: Generate a reset token**

```javascript
import crypto from "crypto";

const resetToken = crypto.randomBytes(32).toString("hex");

const tokenHash = crypto.createHash("sha256").update(resetToken).digest("hex");
```

Send the raw token through the reset link, but store only its hash.

### **Step 2: Store token metadata**

```javascript
{
  userId: "user-123",
  tokenHash: "...",
  expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  usedAt: null
}
```

### **Step 3: Validate and consume atomically**

```javascript
async function consumeResetToken(token) {
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  const result = await db.passwordReset.updateMany(
    {
      tokenHash,
      usedAt: null,
      expiresAt: { $gt: new Date() },
    },
    {
      usedAt: new Date(),
    },
  );

  return result.count === 1;
}
```

Use this operation inside the same database transaction as the password update.

### **Additional protections**

- Expire tokens quickly.
- Invalidate older reset tokens when issuing a new one.
- Invalidate all reset tokens after successful password change.
- Avoid logging reset tokens.
- Use HTTPS.
- Apply rate limits to reset requests and token verification.
- Avoid exposing tokens through third-party analytics or referrer headers.

**Interview takeaway:** A reset token must be random, time-limited, securely stored, and atomically single-use.

## **6. How would you implement audit logging without exposing sensitive credentials?**

**Problem:**

Authentication events must be recorded for security monitoring, but logs must never expose:

- Passwords
- Access tokens
- Refresh tokens
- Reset tokens
- Session secrets
- Authentication headers

**Solution: Structured audit events with allowlisted fields.**

Example:

```javascript
function createAuditEvent({ userId, action, status, ipAddress, sessionId }) {
  return {
    timestamp: new Date().toISOString(),
    userId,
    action,
    status,
    ipAddress,
    sessionId,
  };
}
```

Usage:

```javascript
const event = createAuditEvent({
  userId: "user-123",
  action: "PASSWORD_CHANGED",
  status: "SUCCESS",
  ipAddress: req.ip,
  sessionId: "session-123",
});

await auditLogger.info(event);
```

Example audit record:

```json
{
  "timestamp": "2027-01-02T01:00:00.000Z",
  "userId": "user-123",
  "action": "PASSWORD_CHANGED",
  "status": "SUCCESS",
  "ipAddress": "192.0.2.10",
  "sessionId": "session-123"
}
```

### **Important security practices**

1. Use an allowlist of permitted log fields.
2. Never log request bodies for authentication endpoints.
3. Redact authorization headers and cookies.
4. Avoid logging raw tokens, even during debugging.
5. Restrict access to audit logs.
6. Encrypt logs at rest and in transit.
7. Define retention policies.
8. Monitor unusual login and session-revocation patterns.
9. Protect audit records from unauthorized modification.
10. Separate operational logs from security audit logs.

**Senior-level point:** Prefer allowlisting safe fields rather than trying to blacklist every possible sensitive field.

## **Quick interview revision**

| Scenario                          | Recommended approach                         |
| --------------------------------- | -------------------------------------------- |
| Password change vs token rotation | Transaction + locking + versioning           |
| Device-specific logout            | Session registry                             |
| Microservices authentication      | Central auth + signed JWT + service identity |
| Redis failure                     | Conservative fallback + fail-safe controls   |
| Reset-token replay                | Atomic single-use token consumption          |
| Secure audit logging              | Structured allowlisted events                |

## **Additional senior-level challenges**

These are useful extensions for system-design interviews:

1. How would you design zero-downtime JWT signing-key rotation?
2. How would you handle simultaneous logins from different geographic regions?
3. How would you prevent privilege escalation through stale JWT role claims?
4. How would you implement step-up authentication for high-value transactions?
5. How would you design authentication for multi-tenant applications?
6. How would you detect refresh-token theft across multiple devices?

**Key senior-engineer principle:** Authentication is a distributed state-management problem as much as it is a cryptography problem. Correctness depends on atomic operations, consistent session state, secure token lifecycle management, and reliable failure handling.

# **Advanced Authentication – Senior System Design Questions**

These six scenarios cover JWT key management, suspicious login detection, authorization consistency, step-up authentication, multi-tenancy, and refresh-token security.

## **1. How would you design zero-downtime JWT signing-key rotation?**

**Problem:**

Your authentication service signs JWTs using a private key. Other services verify them using the corresponding public key.

You need to rotate the signing key without interrupting active users or rejecting valid tokens.

**Solution: Use asymmetric signing with&#x20;**`kid`**&#x20;(Key ID) and overlapping keys.**

### **Architecture**

**Authentication Service**

Signs tokens using private key B

**JWT contains&#x20;**`kid: key-B`

**JWKS endpoint**

Publishes public keys A and B

**API services**

Select public key using JWT kid

### **Rotation steps**

1. Generate a new key pair B.
2. Publish public key B alongside public key A.
3. Allow services to fetch and cache both keys.
4. Start signing new JWTs using private key B.
5. Continue accepting valid tokens signed with key A.
6. Wait until all tokens signed with A have expired, including clock-skew allowance.
7. Remove public key A from JWKS.

### **Example: JWT signing**

```javascript
const token = jwt.sign(
  {
    sub: user.id,
  },
  privateKeyB,
  {
    algorithm: "RS256",
    keyid: "key-B",
    expiresIn: "10m",
  },
);
```

### **Example: JWT verification**

```javascript
const decoded = jwt.verify(token, getPublicKey, {
  algorithms: ["RS256"],
  issuer: "auth-service",
  audience: "application-api",
});
```

`getPublicKey` resolves the public key using the JWT header's `kid` from a trusted JWKS cache.

**Important considerations:**

- Never trust an arbitrary `kid` as a URL or file path.
- Reject unknown keys instead of falling back to another key.
- Use a trusted JWKS endpoint.
- Support key-cache refresh when an unknown `kid` appears.
- Keep private keys in a KMS or HSM where possible.
- Have an emergency key-revocation process.

**Interview takeaway:** Publish new verification keys before using them for signing, and remove old keys only after their tokens can no longer be valid.

## **2. How would you handle simultaneous logins from different geographic regions?**

**Problem:**

A user logs in from Pune and shortly afterward another login occurs from a geographically distant region.

This could indicate:

- Legitimate travel.
- VPN usage.
- Shared accounts.
- Compromised credentials.

Geographic location alone is not proof of account compromise.

**Solution: Risk-based authentication.**

Evaluate several signals:

| Signal            | Example                     |
| ----------------- | --------------------------- |
| IP reputation     | Known suspicious IP         |
| Geographic change | Unusual location transition |
| Device            | Previously unseen device    |
| Login history     | Unusual time or pattern     |
| Authentication    | MFA completed or not        |
| Session behavior  | Unusual activity            |

### **Example risk scoring**

```javascript
function calculateRisk(signals) {
  let score = 0;

  if (signals.newDevice) score += 20;
  if (signals.suspiciousIp) score += 40;
  if (signals.unusualLocation) score += 30;
  if (signals.failedMfa) score += 40;

  return score;
}
```

```javascript
const risk = calculateRisk(signals);

if (risk >= 70) {
  return requireAdditionalVerification();
}

if (risk >= 40) {
  return requireStepUpAuthentication();
}

return allowLogin();
```

These thresholds are illustrative. A real system needs calibrated signals and must avoid treating any single signal as conclusive.

### **Possible responses**

- Low risk: Allow login.
- Medium risk: Require additional authentication.
- High risk: Temporarily block the suspicious attempt and notify the user.
- Confirmed compromise: Revoke affected sessions and initiate account recovery.

**Important:** Avoid automatically terminating every existing session when a new location appears. That can disrupt legitimate users and enable denial-of-service attacks.

**Interview takeaway:** Use risk-based authentication rather than simplistic location-based blocking.

## **3. How would you prevent privilege escalation through stale JWT role claims?**

**Problem:**

A JWT contains:

```json
{
  "sub": "user-123",
  "role": "customer"
}
```

An administrator later revokes the user's elevated permissions.

However, the previously issued JWT still contains the old role.

The user may retain elevated permissions until the token expires if services trust only the JWT claims.

**Solution: Do not rely exclusively on long-lived role claims.**

### **Approach 1: Short-lived access tokens**

Use short expiry periods to reduce the stale-authorization window.

### **Approach 2: Authorization lookup**

Check current permissions from a trusted authorization service or cache.

```javascript
async function authorize(userId, requiredPermission) {
  const permissions = await permissionService.getPermissions(userId);

  return permissions.includes(requiredPermission);
}
```

### **Approach 3: Authorization versioning**

Maintain an authorization version:

```javascript
{
  id: "user-123",
  role: "customer",
  authzVersion: 8
}
```

Include it in the JWT:

```javascript
{
  sub: "user-123",
  authzVersion: 8
}
```

When permissions change:

```javascript
await db.user.update({
  id: userId,
  role: "customer",
  authzVersion: { increment: 1 },
});
```

During authorization:

```javascript
if (decoded.authzVersion !== user.authzVersion) {
  throw new Error("Authorization context is stale");
}
```

**Senior-level consideration:**

Separate authentication versioning from authorization versioning.

- `authVersion`: invalidate sessions and credentials.
- `authzVersion`: invalidate stale permission information.

For high-value operations, check current authorization server-side rather than relying on cached claims.

**Interview takeaway:** JWT signatures guarantee token integrity, not that its authorization claims remain current.

## **4. How would you implement step-up authentication for high-value transactions?**

**Problem:**

A user is already logged in but attempts a sensitive operation, such as:

- Transferring a large amount.
- Changing account security settings.
- Adding a new payment beneficiary.

A normal login session should not automatically authorize every sensitive action.

**Solution: Require additional authentication for sensitive operations.**

### **Architecture**

User authenticated

Requests sensitive transaction

Check authentication assurance

**Sufficient**

Continue transaction

**Insufficient**

Require MFA

### **Example**

A normal access token:

```javascript
{
  sub: "user-123",
  scope: ["profile:read"],
  auth_time: 1800000000,
  acr: "password"
}
```

After successful step-up authentication:

```javascript
{
  sub: "user-123",
  scope: ["profile:read", "payment:approve"],
  auth_time: 1800000300,
  acr: "multi-factor"
}
```

The backend verifies the required assurance level and authentication freshness.

### **Context-locked transaction authorization**

For high-value operations, bind the approval to the actual transaction:

```javascript
{
  userId: "user-123",
  transactionId: "txn-123",
  amount: 50000,
  currency: "INR",
  beneficiaryId: "beneficiary-456",
  expiresAt: "...",
  usedAt: null
}
```

The server should verify that the approved transaction details match the transaction being executed.

Use an atomic single-use authorization record.

**Important security considerations:**

- Enforce MFA server-side.
- Require fresh authentication for sensitive changes.
- Bind authorization to transaction details.
- Prevent replay of approval tokens.
- Use appropriate authentication assurance levels.
- Do not trust a frontend flag such as `isMfaVerified`.

**Interview takeaway:** Authentication for accessing an application and authorization for approving a sensitive transaction are different security decisions.

## **5. How would you design authentication for multi-tenant applications?**

**Problem:**

A SaaS application supports multiple organizations.

Example:

- Tenant A: Banking company
- Tenant B: Insurance company
- Tenant C: E-learning company

A user may belong to more than one tenant, possibly with different roles.

The system must prevent cross-tenant data access.

**Solution: Tenant-aware identity, authorization, and data isolation.**

### **Example data model**

**Users**

```javascript
{
  id: "user-123",
  email: "user@example.com"
}
```

**Tenants**

```javascript
{
  id: "tenant-001",
  name: "Banking Company"
}
```

**Memberships**

```javascript
{
  userId: "user-123",
  tenantId: "tenant-001",
  role: "admin"
}
```

A user can have different roles in different tenants.

### **JWT example**

After selecting a tenant, issue a token containing the active tenant context:

```javascript
{
  sub: "user-123",
  tenantId: "tenant-001",
  roles: ["admin"],
  iss: "auth-service",
  aud: "application-api"
}
```

### **Middleware**

```javascript
async function tenantAuthorization(req, res, next) {
  const userId = req.auth.sub;
  const tenantId = req.auth.tenantId;

  const membership = await db.membership.findOne({
    userId,
    tenantId,
    status: "ACTIVE",
  });

  if (!membership) {
    return res.status(403).json({
      message: "Access denied",
    });
  }

  req.tenantId = tenantId;
  req.membership = membership;

  next();
}
```

### **Data access**

Always scope queries to the authenticated tenant:

```javascript
const invoices = await db.invoice.findMany({
  where: {
    tenantId: req.tenantId,
  },
});
```

Never trust a tenant ID supplied only through the request body or query string.

### **Multi-tenant architecture choices**

| Strategy          | Description                   | Trade-off                                       |
| ----------------- | ----------------------------- | ----------------------------------------------- |
| Shared database   | Same tables, tenant ID column | Lower cost, strict query isolation needed       |
| Separate schema   | Schema per tenant             | Better logical separation                       |
| Separate database | Database per tenant           | Stronger isolation, more operational complexity |

### **Senior-level security checklist**

- Validate tenant membership on every relevant request.
- Scope database queries by tenant.
- Enforce tenant isolation in background jobs.
- Include tenant context in cache keys.
- Scope file storage paths and object access.
- Avoid cross-tenant data leakage in logs.
- Use database row-level security where appropriate.
- Never assume a JWT tenant claim alone proves current membership.

**Interview takeaway:** Tenant isolation must exist at the API, authorization, database, cache, and background-job layers.

## **6. How would you detect refresh-token theft across multiple devices?**

**Problem:**

A refresh token is stolen and used by someone other than its legitimate owner.

The attacker may attempt to refresh the token from another device while the original user remains logged in.

**Solution: Refresh-token rotation, token-family tracking, and reuse detection.**

### **Session structure**

```javascript
{
  id: "session-123",
  userId: "user-123",
  deviceId: "device-001",
  tokenFamilyId: "family-001",
  refreshTokenHash: "...",
  status: "ACTIVE",
  createdAt: new Date(),
  lastUsedAt: new Date()
}
```

### **Rotation workflow**

**Refresh Token A**

Active

Successful refresh

**Refresh Token B**

Active

Token A presented again

**Possible token reuse detected**

Revoke associated token family

### **Example implementation**

```javascript
async function rotateRefreshToken(oldToken) {
  const tokenHash = hashToken(oldToken);

  return db.transaction(async (tx) => {
    const session = await tx.session.findByTokenHash(tokenHash);

    if (!session) {
      throw new Error("Invalid refresh token");
    }

    if (session.status !== "ACTIVE") {
      await tx.session.revokeTokenFamily(session.tokenFamilyId);

      throw new Error("Token reuse detected");
    }

    const newToken = generateRefreshToken();

    await tx.session.rotate({
      sessionId: session.id,
      oldTokenHash: tokenHash,
      newTokenHash: hashToken(newToken),
    });

    return newToken;
  });
}
```

The database operations must be atomic. In particular, token rotation should conditionally consume the old token so concurrent requests cannot both succeed.

### **Additional detection signals**

| Signal             | What to monitor                           |
| ------------------ | ----------------------------------------- |
| Token reuse        | Previously consumed token presented again |
| Device change      | Unexpected device or client               |
| IP change          | Unusual network transition                |
| Session activity   | Unexpected concurrent use                 |
| Geographic pattern | Unusual location changes                  |
| Rotation frequency | Abnormal refresh behavior                 |

**Important:** IP address and device fingerprints are signals, not reliable identity proof. Mobile networks, VPNs, and browser changes can produce legitimate differences.

Also, concurrent legitimate refresh requests can cause false reuse alerts. Coordinate refresh operations on the client and implement carefully designed server-side rotation semantics.

**Interview takeaway:** Token-family tracking lets you identify reuse and revoke related credentials instead of merely rejecting one request.

## **Final senior-level revision table**

| Topic                      | Main design principle                    |
| -------------------------- | ---------------------------------------- |
| JWT key rotation           | JWKS + `kid` + overlapping keys          |
| Geographic login detection | Risk-based authentication                |
| Stale JWT roles            | Authorization versioning                 |
| High-value transactions    | Step-up authentication                   |
| Multi-tenant security      | Tenant-aware authorization and isolation |
| Refresh-token theft        | Rotation + token-family reuse detection  |

## **Important connections between these concepts**

These topics work together in a production authentication architecture:

1. **Key rotation** protects the integrity of issued credentials.
2. **Risk-based authentication** detects suspicious access.
3. **Authorization versioning** prevents stale privileges.
4. **Step-up authentication** protects sensitive operations.
5. **Tenant isolation** prevents cross-organization access.
6. **Token-family tracking** detects compromised refresh credentials.

A senior engineer should be able to explain not just each mechanism, but also its failure modes, concurrency behavior, and operational trade-offs.
