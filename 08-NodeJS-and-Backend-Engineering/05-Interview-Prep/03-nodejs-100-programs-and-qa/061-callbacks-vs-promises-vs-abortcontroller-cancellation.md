# Callbacks vs Promises vs AbortController Cancellation

### 61. Callbacks vs Promises vs `AbortController` Cancellation

**Deep Dive:**
One historical advantage of callbacks/streams over early Promises was explicit cancellation (`req.abort()`). Modern Node unifies cancellation across `fetch`, `fs.readFile`, `timers/promises`, `events.once`, `stream.pipeline`, and `child_process` via standard **`AbortController` / `AbortSignal**` (`AbortSignal.timeout(ms)` and `AbortSignal.any([sig1, sig2])`).

```javascript
// abort-signal-any.mjs
import { setTimeout as sleep } from "node:timers/promises";

async function fetchWithUserAndTimeout(url, userSignal) {
  // Cancels if EITHER the user aborts OR 3 seconds elapse
  const combinedSignal = AbortSignal.any([
    userSignal,
    AbortSignal.timeout(3_000),
  ]);

  await sleep(50, null, { signal: combinedSignal });
  return `Fetched ${url}`;
}

const userAc = new AbortController();
console.log(await fetchWithUserAndTimeout("https://api.example.com", userAc.signal));

```

---

