# Question 48: When should you use Promise.all(), Promise.allSettled(), Promise.any(), or Pr

### Question 48: When should you use `Promise.all()`, `Promise.allSettled()`, `Promise.any()`, or `Promise.race()`?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Use `all()` when every Promise must succeed, `allSettled()` when you need every outcome regardless of failure, `any()` for the first fulfillment, and `race()` for the very first settlement (fulfillment or rejection).
- **Detailed Explanation:**
- **`Promise.all(iter)`:** Fulfills with an array of values in input order; rejects immediately on the first rejection (fail-fast).
- **`Promise.allSettled(iter)`:** Never rejects; fulfills with `[{ status: 'fulfilled', value }, { status: 'rejected', reason }]` after all settle.
- **`Promise.any(iter)`:** Fulfills with the first fulfilled value; rejects with `AggregateError` only if _all_ inputs reject.
- **`Promise.race(iter)`:** Settles with the exact value or error of whichever Promise settles first (useful for timeouts).

- **Example:**

```javascript
const p1 = Promise.reject("Err");
const p2 = Promise.resolve("OK");

await Promise.any([p1, p2]); // "OK" (ignores p1 rejection)
await Promise.allSettled([p1, p2]); // [{status: "rejected", ...}, {status: "fulfilled", value: "OK"}]
```

- **Cancellation Nuance:** Fail-fast combinators like `Promise.all` do not automatically cancel remaining in-flight network requests—pair them with `AbortController` if cancellation is needed.

---

