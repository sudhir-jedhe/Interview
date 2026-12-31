# Approach 2: Mock Service Worker (MSW) for Client-Side Testing

## Approach 2: Mock Service Worker (MSW) for Client-Side Testing

If you don't want to run a separate backend process, **MSW (Mock Service Worker)** intercepts browser network requests at the Service Worker level.

```typescript
import { http, HttpResponse, delay } from "msw";

export const handlers = [
  http.get("/api/data", async () => {
    // 1. Simulate random latency (between 200ms and 1500ms)
    const randomLatency = Math.floor(Math.random() * 1300) + 200;
    await delay(randomLatency);

    // 2. Simulate 30% failure rate
    const isError = Math.random() < 0.3;

    if (isError) {
      return new HttpResponse(
        JSON.stringify({ error: "Service Unavailable" }),
        { status: 503, headers: { "Content-Type": "application/json" } },
      );
    }

    return HttpResponse.json({ success: true, payload: [1, 2, 3, 4] });
  }),
];
```

---

## Summary of Configuration Parameters

| Parameter         | Recommended Test Value | Purpose                                                           |
| ----------------- | ---------------------- | ----------------------------------------------------------------- |
| **`minDelay`**    | `200`–`500` ms         | Simulates typical cloud API network latency                       |
| **`maxDelay`**    | `2000`–`5000` ms       | Tests UI loading spinners, skeletons, and timeout triggers        |
| **`failureRate`** | `0.1`–`0.3` (10%–30%)  | Emulates real-world microservice flakiness and retry logic        |
| **`errorCodes`**  | `[429, 500, 502, 503]` | Tests error boundaries, toast notifications, and retry algorithms |
