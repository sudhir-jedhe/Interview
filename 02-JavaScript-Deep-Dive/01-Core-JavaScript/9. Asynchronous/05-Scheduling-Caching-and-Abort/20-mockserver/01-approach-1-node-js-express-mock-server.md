# Approach 1: Node.js Express Mock Server

## Approach 1: Node.js Express Mock Server

This approach runs a real HTTP server locally that introduces configurable random delays and simulated error status codes (e.g., `500 Server Error`, `503 Service Unavailable`, or `429 Rate Limited`).

### 1. The Middleware Engine (`mockChaosMiddleware.js`)

```javascript
/**
 * Express middleware to simulate network latency and random failures.
 * @param {Object} options Configuration options
 * @param {number} options.minDelay Minimum latency in ms
 * @param {number} options.maxDelay Maximum latency in ms
 * @param {number} options.failureRate Decimal probability of failure (0.2 = 20%)
 * @param {number[]} options.errorCodes Array of HTTP error status codes to randomly emit
 */
function createChaosMiddleware({
  minDelay = 200,
  maxDelay = 1500,
  failureRate = 0.2, // 20% failure probability
  errorCodes = [500, 502, 503, 504, 429],
} = {}) {
  return async (req, res, next) => {
    // 1. Calculate random delay between minDelay and maxDelay
    const delay =
      Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
    await new Promise((resolve) => setTimeout(resolve, delay));

    // 2. Roll dice for simulated failure
    const shouldFail = Math.random() < failureRate;

    if (shouldFail) {
      const randomErrorCode =
        errorCodes[Math.floor(Math.random() * errorCodes.length)];

      console.log(
        `[CHAOS] 💥 Simulated ${randomErrorCode} Error on ${req.method} ${req.url} (Delay: ${delay}ms)`,
      );

      return res.status(randomErrorCode).json({
        error: "Simulated Chaos Error",
        statusCode: randomErrorCode,
        message:
          "This error was artificially triggered by mock server chaos middleware.",
      });
    }

    console.log(
      `[CHAOS] ✅ Success on ${req.method} ${req.url} (Delay: ${delay}ms)`,
    );
    next();
  };
}

module.exports = { createChaosMiddleware };
```

---

### 2. The Mock Server (`server.js`)

```javascript
const express = require("express");
const cors = require("cors");
const { createChaosMiddleware } = require("./mockChaosMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

// Apply Chaos Middleware globally (or selectively per route)
app.use(
  createChaosMiddleware({
    minDelay: 300, // Minimum 300ms delay
    maxDelay: 2000, // Maximum 2000ms delay
    failureRate: 0.25, // 25% failure chance
    errorCodes: [500, 503],
  }),
);

// --- Mock Routes ---

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Alice Smith", role: "Developer" },
    { id: 2, name: "Bob Jones", role: "Designer" },
  ]);
});

app.post("/api/orders", (req, res) => {
  res.status(201).json({
    orderId: "ORD-" + Math.floor(Math.random() * 10000),
    status: "Created",
    total: 99.99,
  });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Mock Chaos Server running at http://localhost:${PORT}`);
});
```

---

