# Option 1: Synchronizer Token Pattern with csrf-sync (Stateful / Session-Based)

### Option 1: Synchronizer Token Pattern with `csrf-sync` (Stateful / Session-Based)

Use this pattern if your application uses `express-session` or `cookie-session` to store session state on the server. The server stores a secret in `req.session` and verifies the submitted CSRF token against it.

#### 1. Install Dependencies

```bash
npm install express express-session cookie-parser csrf-sync

```

#### 2. Server Setup (`app.js`)

```javascript
import express from "express";
import session from "express-session";
import cookieParser from "cookie-parser";
import { csrfSync } from "csrf-sync";

const app = express();

// 1. Essential Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser("cookie-secret-key"));

// 2. Session Middleware (Required for csrf-sync)
app.use(
  session({
    secret: "session-super-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use HTTPS in production
      sameSite: "lax",
    },
  }),
);

// 3. Initialize csrf-sync
const { csrfSynchronisedProtection, generateToken } = csrfSync({
  getTokenFromRequest: (req) => req.headers["x-csrf-token"] || req.body._csrf, // Look in header or body
});

// 4. Endpoint to fetch a new CSRF Token
app.get("/api/csrf-token", (req, res) => {
  const token = generateToken(req);
  res.json({ csrfToken: token });
});

// 5. Apply CSRF Protection to all routes below this middleware
app.use(csrfSynchronisedProtection);

// --- Protected Routes ---
app.post("/api/transfer", (req, res) => {
  res.json({ message: "Transfer processed safely!" });
});

// Error handling for invalid/missing CSRF tokens
app.use((err, req, res, next) => {
  if (err.code === "EBADCSRFTOKEN" || err.message?.includes("CSRF")) {
    return res.status(403).json({ error: "Invalid or missing CSRF token" });
  }
  next(err);
});

app.listen(3000, () => console.log("Server running on port 3000"));
```

---

