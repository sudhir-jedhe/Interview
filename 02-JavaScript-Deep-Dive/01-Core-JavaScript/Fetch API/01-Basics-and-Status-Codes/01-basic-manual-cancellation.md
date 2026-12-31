# Basic Manual Cancellation

Explain how to cancel fetch requests using AbortController and timeouts with code examples

In modern JavaScript, cancelling network requests is handled using the **`AbortController`** interface and its associated **`AbortSignal`**.

When you pass an `AbortSignal` to a `fetch()` call, calling `.abort()` on the controller immediately terminates the HTTP request, rejecting the fetch promise with an `AbortError`.

---

## 1. Basic Manual Cancellation

You create an instance of `AbortController`, pass its `.signal` property inside the options object of `fetch()`, and trigger `.abort()` whenever you need to cancel the request.

```javascript
// 1. Create an AbortController instance
const controller = new AbortController();
const { signal } = controller;

async function makeCancellableRequest() {
  try {
    console.log("Starting request...");
    
    // 2. Pass signal to fetch
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", { signal });
    const data = await response.json();
    console.log("Data received:", data);
  } catch (error) {
    // 3. Handle AbortError specifically
    if (error.name === "AbortError") {
      console.warn("Fetch request was successfully cancelled!");
    } else {
      console.error("Network or parsing error:", error.message);
    }
  }
}

makeCancellableRequest();

// Cancel the request after 100 milliseconds
setTimeout(() => {
  controller.abort();
}, 100);

```

---

## 2. Setting a Request Timeout (`AbortSignal.timeout()`)

Modern JavaScript engines (browsers and Node.js v18+) provide a built-in static method: **`AbortSignal.timeout(ms)`**. It automatically returns a signal that aborts after the specified duration, eliminating the need to write manual timer wrappers.

```javascript
async function fetchWithTimeout(url, timeoutMs = 3000) {
  try {
    // AbortSignal.timeout automatically aborts after timeoutMs milliseconds
    const response = await fetch(url, {
      signal: AbortSignal.timeout(timeoutMs)
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      console.error(`Request timed out after ${timeoutMs}ms`);
    } else {
      console.error("Fetch failed:", error.message);
    }
  }
}

// Will time out if response takes longer than 2 seconds
fetchWithTimeout("https://httpbin.org/delay/5", 2000);

```

---

## 3. Advanced: Combining Timeout with Manual User Cancellation (`AbortSignal.any()`)

If you want a request that **both** times out after 5 seconds **AND** allows a user to cancel it manually via a "Cancel" button, combine signals using **`AbortSignal.any()`** (supported in modern browsers and Node.js v20+).

```javascript
// Manual user controller (e.g. triggered by UI Cancel button)
const userController = new AbortController();

async function fetchWithTimeoutAndUserCancel(url, timeoutMs) {
  // Create a timeout signal
  const timeoutSignal = AbortSignal.timeout(timeoutMs);

  // Combine user signal and timeout signal: aborts if EITHER triggers
  const combinedSignal = AbortSignal.any([userController.signal, timeoutSignal]);

  try {
    const response = await fetch(url, { signal: combinedSignal });
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      if (userController.signal.aborted) {
        console.warn("Cancelled by user interaction.");
      } else {
        console.warn(`Request timed out after ${timeoutMs}ms.`);
      }
    } else {
      console.error("Other fetch error:", error);
    }
  }
}

// Trigger fetch call
fetchWithTimeoutAndUserCancel("https://httpbin.org/delay/10", 5000);

// Simulate user clicking "Cancel Button" after 1 second
setTimeout(() => {
  userController.abort();
}, 1000);

```

---

## 4. Real-World Use Case: Auto-Cancelling Search Autocomplete

When a user types rapidly into an search input, sending a fetch request on every keystroke can cause race conditions (where an earlier slow request overwrites a newer fast request). You should cancel the previous in-flight request before sending a new one:

```javascript
let currentSearchController = null;

async function handleSearchInput(query) {
  // 1. If an earlier search request is still running, cancel it!
  if (currentSearchController) {
    currentSearchController.abort();
  }

  // 2. Create a new controller for the current search
  currentSearchController = new AbortController();

  try {
    const response = await fetch(
      `https://api.example.com/search?q=${encodeURIComponent(query)}`,
      { signal: currentSearchController.signal }
    );
    
    const results = await response.json();
    console.log("Render Search Results:", results);
  } catch (error) {
    if (error.name === "AbortError") {
      console.log(`Stale search for "${query}" cancelled.`);
    } else {
      console.error("Search failed:", error);
    }
  }
}

```

---

## Summary Matrix

| Method            | Syntax                                    | Primary Use Case |
| ----------------- | ----------------------------------------- | ---------------- |
| **Manual Cancel** | `const ctrl = new AbortController();`<br> |

<br>`fetch(url, { signal: ctrl.signal });`<br>

<br>`ctrl.abort();` | User action events (e.g., clicking "Cancel", navigating away, typing in search bars). |
| **Automatic Timeout** | `fetch(url, { signal: AbortSignal.timeout(5000) });` | Network deadlines / preventing hanging requests. |
| **Combined Signals** | `signal: AbortSignal.any([ctrl.signal, AbortSignal.timeout(5000)])` | Requests that need *both* a deadline and a manual cancellation option. |

Explain how to implement fetch retries with exponential backoff and AbortController with code examples

Combining **fetch retries**, **exponential backoff**, and **`AbortController`** ensures your application handles temporary network glitches gracefully while remaining responsive to timeouts and manual cancellations.

---

## 1. What is Exponential Backoff with Jitter?

* **Exponential Backoff:** If a request fails, you wait before retrying. Each subsequent failure doubles the wait time (e.g., $1000\text{ms} \rightarrow 2000\text{ms} \rightarrow 4000\text{ms}$).
* **Jitter (Randomization):** Adding slight random noise to delay times prevents the **Thundering Herd Problem**—where thousands of client instances fail at the exact same moment and retry simultaneously, repeatedly overwhelming a recovering server.

---

## 2. Robust Implementation Example

Here is a production-ready, reusable `fetchWithRetry` function that handles:

1. Maximum retry limits.
2. Exponential delays with randomized jitter.
3. Selective retries (only retrying on network errors or server errors like $5\text{xx}$ or $429\text{ Too Many Requests}$, while failing fast on $4\text{xx}$ client errors).
4. Per-attempt timeouts and overall cancellation using `AbortController`.

```javascript
/**
 * Executes fetch with automatic retries, exponential backoff, and cancellation support.
 * 
 * @param {string} url - Target URL.
 * @param {Object} options - Standard fetch options + retry configuration.
 * @returns {Promise<Response>}
 */
async function fetchWithRetry(url, options = {}) {
  const {
    maxRetries = 3,
    initialDelayMs = 1000,
    backoffFactor = 2,
    timeoutPerAttemptMs = 3000,
    signal: externalSignal, // Optional external AbortSignal (e.g. from user cancel button)
    ...fetchOptions
  } = options;

  let attempt = 0;

  while (attempt <= maxRetries) {
    // Create an internal AbortController for per-attempt timeouts
    const attemptController = new AbortController();
    const timeoutId = setTimeout(() => attemptController.abort(), timeoutPerAttemptMs);

    // Combine external signal (if provided) with local attempt timeout signal
    const combinedSignal = externalSignal 
      ? AbortSignal.any([externalSignal, attemptController.signal])
      : attemptController.signal;

    try {
      console.log(`[Attempt ${attempt + 1}/${maxRetries + 1}] Fetching ${url}...`);

      const response = await fetch(url, {
        ...fetchOptions,
        signal: combinedSignal
      });

      // Clear the timeout timer immediately if fetch resolves
      clearTimeout(timeoutId);

      // Don't retry on successful responses or standard client errors (4xx except 429)
      if (response.ok || (response.status >= 400 && response.status < 500 && response.status !== 429)) {
        return response;
      }

      throw new Error(`Server returned status HTTP ${response.status}`);

    } catch (error) {
      clearTimeout(timeoutId);

      // STOP RETRYING if the request was cancelled explicitly by the caller/user
      if (externalSignal?.aborted) {
        throw new Error("Request cancelled by user.");
      }

      attempt++;

      // Re-throw if max retries exceeded
      if (attempt > maxRetries) {
        throw new Error(`Failed after ${maxRetries} retries. Final Error: ${error.message}`);
      }

      // Calculate Exponential Backoff Delay with Full Jitter:
      // Base delay = initialDelay * (backoffFactor ^ attempt)
      const rawDelay = initialDelayMs * Math.pow(backoffFactor, attempt - 1);
      // Randomize between 50% and 100% of rawDelay to prevent thundering herd
      const jitteredDelay = Math.floor(rawDelay * (0.5 + Math.random() * 0.5));

      console.warn(`[Attempt ${attempt}] Failed (${error.message}). Retrying in ${jitteredDelay}ms...`);

      // Pause before the next retry loop iteration
      await new Promise((resolve) => setTimeout(resolve, jitteredDelay));
    }
  }
}

```

---

## 3. Usage Examples

### A. Basic Fetch with Retry

```javascript
async function loadUserData() {
  try {
    const response = await fetchWithRetry("https://httpbin.org/status/503,200", {
      maxRetries: 3,
      initialDelayMs: 500,
      timeoutPerAttemptMs: 2000
    });

    const data = await response.json();
    console.log("Successfully retrieved data:", data);
  } catch (err) {
    console.error("All retries exhausted:", err.message);
  }
}

loadUserData();

```

---

### B. Fetch with Retry + User Cancel Button

If the user navigates away or clicks a "Cancel" button, the external `AbortSignal` immediately stops the retry loop without waiting for remaining retries:

```javascript
const userCancelController = new AbortController();

async function runCancellableOperation() {
  try {
    const response = await fetchWithRetry("https://httpbin.org/delay/5", {
      maxRetries: 4,
      timeoutPerAttemptMs: 2000, // Each attempt times out after 2s
      signal: userCancelController.signal // User signal
    });

    const data = await response.json();
    console.log("Data:", data);
  } catch (error) {
    console.log("Operation stopped:", error.message);
  }
}

// Start operation
runCancellableOperation();

// Simulate user clicking "Cancel" after 1.5 seconds
setTimeout(() => {
  console.log("\n[User Action] User clicked Cancel!");
  userCancelController.abort();
}, 1500);

```

---

## 4. Key Rules for HTTP Retries

| Scenario                                          | Should Retry? | Reason                                                     |
| ------------------------------------------------- | ------------- | ---------------------------------------------------------- |
| **Network Failure (Offline / DNS / CORS)**        | ✅ Yes         | Temporary network glitch.                                  |
| **HTTP $502, 503, 504$ (Server Error / Gateway)** | ✅ Yes         | Service may recover shortly.                               |
| **HTTP $429$ (Too Many Requests)**                | ✅ Yes         | Respect `Retry-After` headers if present.                  |
| **HTTP $400, 401, 403, 404$ (Client Errors)**     | ❌ No          | Retrying the exact same request will yield the same error. |
| **User Triggered Abort Signal**                   | ❌ No          | Stop immediately to respect user intent.                   |
