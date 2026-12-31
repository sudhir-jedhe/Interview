In React, an API call itself (such as invoking `fetch()` or `axios.get()`) does not automatically leak memory. A **memory leak** occurs when asynchronous network operations retain references to component state, closures, DOM nodes, or resources after the component has unmounted, preventing the JavaScript Garbage Collector (GC) from reclaiming that memory.

---

### 1. Closures Retaining the Component Scope

When an API call is initiated inside a `useEffect` hook, the promise callbacks (`.then()`, `await`, or `.catch()`) capture the surrounding lexical scope.

```jsx
function UserProfile({ userId }) {
  const [userData, setUserData] = useState(null);
  const largeDataset = new Array(1000000).fill("data"); // Heavy memory consumer

  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        // This callback forms a closure over setUserData, largeDataset, and props.
        setUserData(data);
        console.log(largeDataset.length);
      });
  }, [userId]);

  return <div>{userData?.name}</div>;
}

```

* **The Mechanism:** If the user leaves the page while the API request is still pending, the Promise remains active in the browser's microtask/event queue.
* **The Leak:** Because the unresolved promise callback maintains a reference to `largeDataset` and `setUserData`, the entire component's lexical environment cannot be garbage-collected until the request completes or fails.

---

### 2. Dangling Event Listeners and Stream Readers

Certain API requests rely on open-ended streams or event listeners (such as Server-Sent Events, WebSockets, or chunked `ReadableStream` bodies).

```jsx
useEffect(() => {
  const eventSource = new EventSource("/api/live-updates");

  eventSource.onmessage = (event) => {
    setData(JSON.parse(event.data));
  };

  // Missing cleanup!
}, []);

```

* **The Mechanism:** Unlike standard HTTP requests that naturally close when the response finishes, connections like `EventSource` or `WebSocket` stay open indefinitely.
* **The Leak:** If no cleanup function closes the connection on unmount, the network socket stays alive, and the event listener retains references to React state updaters indefinitely.

---

### 3. Rapid Route/Prop Changes (Race Conditions + Uncollected Promises)

When props drive API requests (e.g., pagination or switching tabs quickly), initiating new requests without canceling prior ones causes pending promises to accumulate.

* Every fast transition leaves an orphaned promise executing in the background.
* Each unresolved promise holds its own closure chain, callbacks, and response parsing logic.
* If responses arrive out of order, you risk both memory bloat and UI bugs where stale data overwrites fresh state.

---

### 4. Global Interceptors and Module-Level Caches

Libraries like Axios or custom fetch wrappers often provide request and response interceptors.

```jsx
// Antipattern: Registering an interceptor inside a component without ejection
function Dashboard() {
  useEffect(() => {
    const interceptorId = axios.interceptors.response.use((response) => {
      // Do something with response
      return response;
    });

    // If interceptorId is not ejected on unmount, it stays registered globally
  }, []);
}

```

* **The Mechanism:** Interceptors are attached to the global `axios` instance.
* **The Leak:** The global instance retains the closure of the component where the interceptor was registered. Every time the component mounts, an additional interceptor is pushed into an internal array and never cleaned up.

---

### How to Prevent API-Related Leaks

#### A. Cancel Requests Using `AbortController`

Native `fetch` supports the `AbortController` API to abort in-flight requests when a component unmounts.

```jsx
useEffect(() => {
  const controller = new AbortController();
  const { signal } = controller;

  async function loadData() {
    try {
      const res = await fetch(`/api/users/${userId}`, { signal });
      const data = await res.json();
      setUserData(data);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Fetch error:", err);
      }
    }
  }

  loadData();

  // Cancel the request when component unmounts or userId changes
  return () => {
    controller.abort();
  };
}, [userId]);

```

#### B. Clean Up Persistent Connections

Always invoke teardown methods (`close()`, `unsubscribe()`, or `removeEventListener()`) inside the effect's cleanup return:

```jsx
useEffect(() => {
  const socket = new WebSocket("wss://example.com/socket");

  socket.onmessage = (event) => {
    setData(JSON.parse(event.data));
  };

  return () => {
    socket.close();
  };
}, []);

```

#### C. Use Dedicated Data-Fetching Libraries

Libraries like **TanStack Query (React Query)**, **SWR**, or **RTK Query** manage the request lifecycle automatically:

* They deduplicate requests and cancel out-of-order or unmounted network calls.
* They store data in an external cache with configurable garbage collection (`gcTime`), decoupling network payloads from transient component closures.

Here is a concise set of interview questions and practical debugging scenarios based on your **Chrome DevTools: Find the Code which triggers the API** note—progressing from basics to advanced real-world debugging and production/security scenarios.

---

## 1. Basic / Fundamentals

### Q1. In the Network tab, what is the difference between hovering over vs. clicking the link in the **Initiator** column?

* **Hovering** shows the full **Request Call Stack** popup (from the event handler or `useEffect` all the way down to `fetch()` or `axios`), letting you trace the flow without leaving the Network tab.
* **Clicking** jumps straight to that specific file and line in the **Sources** tab (usually inside `axios` or a wrapper unless you ignore-list vendor scripts).

### Q2. Why filter by **Fetch/XHR** instead of leaving **All** selected in the Network tab?

* **Answer:** **All** includes images, CSS, fonts, JS bundles, and analytics pings. Filtering by **Fetch/XHR** isolates API calls so you can quickly spot duplicate requests, unexpected payloads, or failing status codes.

### Q3. What is the main purpose of adding a script to the **Ignore List** (formerly "Blackboxing")?

* **Answer:** When stepping through code (`F10`/`F11`) or reading a call stack, ignore-listed scripts (like `node_modules`, `react-dom`, or `axios.min.js`) are skipped automatically so the debugger lands straight on your application code.

---

## 2. Intermediate / Debugging Scenarios

### Q4. Scenario: You open the Network tab *after* a page has finished loading, and it's empty. How do you capture API calls that fired on initial mount?

* **Answer:** Check **Preserve log** if redirects happen, keep the Network tab open, and reload the page (`F5` / `Cmd+R`). For requests triggered right on page load, pair this with an **XHR/fetch Breakpoint** before refreshing so execution freezes as soon as the call fires.

### Q5. Scenario: A request is triggered asynchronously inside a `setTimeout`, `Promise.then()`, Redux Thunk, or Redux Saga. Will the Initiator call stack still show the original click?

* **Answer:** Usually **yes**, if **Async stack traces** are enabled (on by default in DevTools)—Chrome stitches together async boundaries (like `await`, `setTimeout`, and `fetch`) so you can still trace back through the thunk, saga, or `useEffect` to the component that dispatched it.

### Q6. Scenario: You're using `XHR/fetch Breakpoints` with a URL fragment like `users`, and the debugger keeps pausing inside Axios or a fetch polyfill. How do you reach *your* code fastest?

* **Answer:** Look at the **Call Stack** panel on the right, skip the frames inside `axios` / `redux-thunk` / `redux-saga` / `react-dom`, and click the first frame belonging to your app (e.g., `useFetch.js`, `userSlice.js`, or `UserDirectory.jsx`). Ignore-listing `node_modules` via regex (e.g., `/node_modules/` in DevTools Settings → Ignore List) automates this permanently.

---

## 3. Advanced / Production & Security

### Q7. Scenario: In production, clicking the Initiator link opens a single-line minified file (`main.3f9a1c.js`). How do you debug it?

* **Answer:**
* If **source maps** are available (private/staging or authenticated Sentry/DevTools), Chrome maps minified lines back to your original `.jsx`/`.ts` files.
* If source maps are disabled in production (common for security), click the **`{ }` (Pretty-print)** icon at the bottom left of the Sources editor to format the minified bundle so you can read variable flow and set breakpoints.

### Q8. Security Angle: Why do teams avoid shipping public `.map` (source map) files to production?

* **Answer:** Public source maps expose your original unminified source code, comments, internal API paths, business logic, and folder structure in the Sources tab to anyone who opens DevTools. Teams typically upload source maps privately to an error-monitoring tool (like Sentry) instead of serving them publicly.

### Q9. Scenario: An unexpected API request keeps firing, and you want to quickly test whether blocking it breaks the UI without editing code. How do you do that in DevTools?

* **Answer:** Right-click the request in the **Network** tab and select **Block request URL** (or **Block request domain**), or use **Override content** to mock a `500` or malformed JSON response directly in the browser to test your `error` and `retry` UI states.

---

Yes, run a short mock frontend interview focused on debugging API calls, race conditions, and production issues using Chrome DevTools.

Great! Let's run a short, practical **3-question mock interview** focused on debugging API calls, race conditions, and production issues with Chrome DevTools. After each answer, I'll grade it on clarity, debugging instinct, and edge-case awareness, give brief feedback, and move to the next question.

---

### **Question 1 of 3 (API Debugging & Duplicate Calls)**

You open a React page in production and notice in the Chrome DevTools **Network** tab (filtered by **Fetch/XHR**) that `GET /api/users` is firing **twice** right on page load—even though you're pretty sure it's not React 18 Strict Mode (since Strict Mode double-effects only run in development).

**Walk me through the exact steps you would take in Chrome DevTools to find out *where* both requests are coming from and determine whether it's two different components mounting, a `useEffect` dependency loop, or a retry.**

*(Answer in your own words, just like in a live interview.)*
No problem—let's jump straight into a race-condition scenario.

---

### **Question 2 of 3 (Race Condition Debugging in Chrome DevTools)**

A QA engineer reports a bug on your search page: *"When I type `"react"` quickly into the search box, the results briefly show `"react"` results, and then a second later they suddenly switch back to showing `"re"` results."*

You suspect a **race condition** between overlapping `GET /api/users?q=...` requests, where the earlier request (`?q=re`) is resolving *after* the newer request (`?q=react`).

**Walk me through:**

1. How you would **reliably reproduce and verify** this exact out-of-order response in Chrome DevTools (using the **Network** tab)?
2. Once you confirm it's happening, how would you check whether your **`AbortController`** (or cancellation logic) is actually working or broken?

*(Answer in your own words, just like in a live interview.)*
It looks like you didn't include your answer to **Question 2** yet—so there's nothing for me to grade just yet! Feel free to reply with your answer if you'd still like me to score it.

In the meantime, here is the **ideal Senior-level answer** for Question 2 so you can compare how you'd approach it in a real interview:

---

### **Ideal Senior-Level Answer (Question 2: Race Condition Debugging)**

#### **1. Reliably reproducing and verifying out-of-order responses in DevTools**

* **Open Network tab → filter by `Fetch/XHR`** and clear previous logs.
* **Inspect the Waterfall column:** Type `"react"` quickly and look for overlapping horizontal bars between `?q=re`, `?q=rea`, and `?q=react`. Confirm whether the `?q=re` bar *starts* earlier but *ends* later (to the right of) `?q=react`.
* **Force latency if it's hard to reproduce locally:**
* Use the **Network throttling** dropdown (e.g., *Slow 3G* or *Fast 4G*) to stretch request durations.
* Even better for deterministic reproduction: add a quick artificial delay on the backend or use **DevTools Local Overrides** / a proxy to stall only `?q=re` while letting `?q=react` finish fast.

* **Confirm payload vs. UI:** Click each request's **Response** / **Preview** tab to verify `?q=re` actually contains the stale results that overwrite the UI right after `?q=react` settles.

#### **2. Checking whether `AbortController` is working or broken**

* **Look at the `Status` column in the Network tab:**
* If cancellation is **working**, older requests (`?q=re`, `?q=rea`, `?q=reac`) should immediately show **`(canceled)`** in red as soon as the next keystroke fires.
* If they all show **`200`** (even the superseded ones), cancellation is **not** wired up—either `controller.abort()` is never running in the `useEffect` cleanup, or the `signal` isn't being forwarded into `fetch(url, { signal })` / `axios.get(url, { signal })`.

* **Verify the `AbortError` handling in `Sources` / `Console`:**
* Set an **XHR/fetch Breakpoint** on `/api/users?q=` and step through the `Call Stack` to confirm a *new* `AbortController` is created per effect run and the previous one is aborted on cleanup.
* Check the **Console** for uncaught `AbortError` / `CanceledError` messages, and confirm your `finally` block checks `if (!controller.signal.aborted)` so an aborted request doesn't prematurely clear the loading spinner for the active request.

* **Senior-level bonus:** Note that debouncing the input (~250–300ms) reduces wasted network calls, **but does not replace `AbortController`**—only cancellation (or a library like **TanStack Query** / **RTK Query** with `signal`) actually eliminates out-of-order race conditions.

---

Let's wrap up the mock interview with the final scenario.

---

### **Question 3 of 3 (Debugging a Failing API Call in Production with Minified Code)**

A few users report that clicking **"Save Changes"** in your production React app silently fails—no toast appears, and the UI stays unchanged. You can't reproduce it locally, so you open **Chrome DevTools** directly on the live production site (where **source maps are disabled** for security).

You spot a failing `POST /api/profile` request returning **`400 Bad Request`** in the **Network** tab, but clicking the **Initiator** link drops you into a single-line minified file (`main.8f3a1c.js:1:482910`).

**Walk me through:**

1. How you would trace that failing `POST /api/profile` request back to the relevant logic in the minified bundle and inspect the exact request payload and error response.
2. How you would test a fix or simulate different backend responses (e.g., `200 OK` vs `500`) right in the browser without redeploying to production.
3. One security habit you should follow when pasting or sharing anything from this debugging session (like a **cURL** command or **HAR** file) in a Slack thread or Jira ticket.

*(Answer in your own words, just like in a live interview.)*

Explain how teams use private source maps with tools like Sentry to debug production minified errors without exposing source code publicly.

Teams use **private source maps** so their error-monitoring platform (like Sentry, Datadog, or Bugsnag) can translate minified production stack traces back into readable React/TypeScript code—while keeping the original source code hidden from anyone who opens Chrome DevTools on the live site.

### How the Workflow Works

1. **Generate "hidden" source maps during the CI/CD build.**
Instead of standard source maps (which append a `//# sourceMappingURL=main.abc123.js.map` comment telling browsers where to download them), the bundler generates **hidden source maps**—`.map` files exist on disk, but the `.js` bundle contains no reference to them.

* **Vite:** `build: { sourcemap: 'hidden' }`
* **Webpack:** `devtool: 'hidden-source-map'`

1. **Tag every release with a matching identifier.**
Both the frontend app's Sentry SDK and the uploaded artifacts share the same `release` name (typically the Git commit SHA or version tag, e.g., `my-app@1.4.2`) and/or **Debug IDs** embedded by the bundler plugin so Sentry knows *exactly* which `.map` file matches which deployed bundle.
2. **Upload `.map` files privately to Sentry from CI/CD.**
Using the Sentry CLI or bundler plugin (`@sentry/vite-plugin`, `@sentry/webpack-plugin`), the pipeline uploads the minified bundles and `.map` files over an authenticated connection to Sentry's private artifact storage.
3. **Delete `.map` files before deploying to the CDN / server.**
This is the critical security step: the `.map` files are stripped from the `dist/` or `build/` directory right after upload so they are **never** served publicly.
4. **Automatic symbolication when an error happens.**

* A user's browser crashes in `main.8f3a1c.js:1:482910`.
* The Sentry SDK sends the minified stack trace + release tag to Sentry.
* Sentry looks up the matching private `.map` file, maps line `1`, column `482910` back to `src/components/UserProfile.tsx:42`, and shows the exact function name, surrounding lines of code, and original variable names inside Sentry's private dashboard.

### Why Teams Prefer This Approach

* **No public source exposure:** Attackers or competitors visiting your site only see minified, mangled bundles—and requests to `main.8f3a1c.js.map` return `404`.
* **Faster triage:** Developers don't have to guess through minified code in Chrome DevTools; they get readable stack traces tied to exact commits and suspect authors.
* **No browser overhead:** End users never download `.map` files.

### Common Security & Configuration Pitfalls

* **Forgetting to delete `.map` files after upload:** If your deploy step copies the entire `dist/` folder to S3/Vercel/Netlify after uploading to Sentry, the maps still end up publicly accessible.
* **CI secret leakage:** Keep `SENTRY_AUTH_TOKEN` strictly in CI/CD environment secrets—never in frontend `.env` files with `VITE_` or `REACT_APP_` prefixes, which would bundle it into client code.
* **Mismatched release versions:** If the uploaded `.map` files don't share the same `release` or Debug ID as the running app, Sentry can't un-minify the stack trace.

Here is the **ideal Senior-level answer** for **Question 3**, covering how to trace the failing minified call, test fixes safely in Chrome DevTools without redeploying, and share debug artifacts without leaking sensitive data.

---

### **1. Tracing the failing `POST /api/profile` in a minified bundle (no source maps)**

* **Start with the Network tab first (before reading minified code):**
* Click the failing `POST /api/profile` request (`400 Bad Request`).
* Check the **Payload** tab to verify the exact JSON body sent (look for missing required fields, `null`/`undefined` values, or wrong types like a string where a number is expected).
* Check the **Response** / **Preview** tab for the backend's validation error message (which tells you *why* the server rejected it).
* Check **Headers** for `Content-Type`, auth headers, and any correlation/request ID (`X-Request-Id`) so backend engineers can pull server logs if needed.

* **Trace back through the minified JS:**
* Click the **Initiator** link (`main.8f3a1c.js:1:482910`) to jump to the **Sources** tab.
* Click the **`{ }` (Pretty-print)** icon at the bottom left of the editor so the single-line bundle formats into readable, indented JavaScript.
* Set a **breakpoint** right on the line that builds or sends the request—or add an **XHR/fetch Breakpoint** for `/api/profile`—then click **"Save Changes"** again.
* Inspect the **Call Stack** (ignore-listing `node_modules` / vendor chunks if identifiable) and check the **Scope** panel to see the exact runtime values of the form state and request payload right before it leaves the browser.

---

### **2. Testing a fix or simulating backend responses without redeploying**

* **Mock `200 OK` vs `500` responses with Local Overrides:**
* Right-click the `POST /api/profile` request in the **Network** tab → **Override content** (Chrome will ask you to select a local folder for overrides once).
* Edit the mocked response body and status behavior directly in DevTools, reload or re-click **"Save Changes"**, and verify whether your UI handles success, validation errors (`400`), and server failures (`500`) properly.

* **Test a frontend payload fix locally against production:**
* If you want to verify whether a corrected payload fixes the `400`, right-click the request → **Copy → Copy as fetch**, modify the `body` inside the **Console**, and run it—or use **Local Overrides** on the prettified JS file to temporarily patch the request logic and confirm the UI behavior.

* **Isolate side effects:** Use **Block request URL** / **Block request domain** if you want to test how the UI behaves when the endpoint is unreachable without touching code.

---

### **3. The critical security habit when sharing debug artifacts**

* **Always sanitize / redact secrets and PII before sharing.**
* Exporting a **HAR file** or clicking **Copy as cURL** from the Network tab typically captures **live authentication credentials**—including `Authorization: Bearer <token>`, `Cookie` headers (session IDs), CSRF tokens, API keys, and user **PII** (email, phone, address) inside the payload and response.
* **Never** paste raw cURL commands or full HAR files directly into Slack, Jira, or email.
* **Instead:** Strip or redact `Authorization`, `Cookie`, and any sensitive body fields first, share only the relevant snippet (HTTP method, URL, sanitized payload, status code, response body, and `X-Request-Id`), and note that Chrome DevTools lets you **sanitize sensitive headers** when exporting HAR files in newer versions. If a real token is accidentally shared, **revoke/rotate it immediately**.

---

Here are **5 rapid-fire interview questions and answers** covering Axios `401` refresh token queues, Redux middleware internals, and unit testing async code.

---

### **1. Axios `401` Refresh Token Queue (Infinite Loop Prevention)**

* **Question:** In an Axios response interceptor that retries a `401` request after refreshing the access token, what prevents an infinite loop if the **retried** request *also* returns `401`?
* **Answer:** Attach a custom flag like `originalRequest._retry = true` before calling `/auth/refresh`, and guard the interceptor with `if (error.response?.status === 401 && !originalRequest._retry)`. Also exclude the `/auth/refresh` endpoint itself from triggering a refresh.

---

### **2. Axios `401` Refresh Token Queue (Simultaneous Failures)**

* **Question:** Three API calls fail with `401` at the exact same moment. How do you ensure only **one** refresh request runs while the other two wait and replay cleanly?
* **Answer:** Keep a module-level `isRefreshing` boolean and a `failedQueue` array of `{ resolve, reject }` callbacks. The first `401` sets `isRefreshing = true` and calls `/auth/refresh`; the other two return new Promises pushed into `failedQueue`. Once the refresh settles, resolve all queued promises with the new token (triggering their retries) or reject them all if refresh fails, then reset `isRefreshing = false`.

---

### **3. Redux Middleware Internals**

* **Question:** What is the exact curried function signature of a Redux middleware, and what happens if a middleware forgets to call `next(action)`?
* **Answer:** The signature is `const myMiddleware = (storeAPI) => (next) => (action) => { ... }`. If it doesn't call `next(action)`, the action is **swallowed**—it won't reach the next middleware or the reducer, so the store state won't update (which is useful intentionally for blocking actions or intercepting thunks).

---

### **4. Redux Middleware: `next(action)` vs. `storeAPI.dispatch(action)`**

* **Question:** Inside a Redux middleware, what is the difference between calling `next(action)` and `storeAPI.dispatch(action)`?
* **Answer:**
* **`next(action)`** forwards the action only to the **remaining** middlewares in the chain and then to the reducer.
* **`storeAPI.dispatch(action)`** sends the action back to the **very beginning** of the entire middleware pipeline—which is required when dispatching a new action (like a thunk finishing), though calling it unconditionally with the same action causes an infinite loop.

---

### **5. Unit Testing Async Code (Redux Saga vs. Thunk)**

* **Question:** Why is unit testing a **Redux Saga** worker generally simpler to isolate than a **Redux Thunk** action creator?
* **Answer:** A Saga worker using `call(api.get, '/users')` yields plain **effect descriptor objects** without actually firing the HTTP request—so you can step through `gen.next()` and assert the object directly with no network mocking. A Thunk executes `await api.get('/users')` imperatively, so you typically have to mock the API module (e.g., `jest.mock('./api')`) and pass a mocked `dispatch` (and `getState`) to verify what it dispatches.

---

***********************

Let's prepare this as a **Senior React Developer Interview Preparation Guide (8+ Years Experience)**.

We'll cover all four areas:

1. Clean, reorganized React API debugging notes.
2. 20 additional senior-level real-world scenario questions and answers.
3. Practical code examples for Axios interceptors, refresh-token queues, Redux middleware, and async testing.
4. Interactive mock interview with one question at a time, feedback, scoring, and ideal answers.

# **Part 1. React API debugging – organized interview notes**

## **1. API calls and asynchronous data handling**

| Topic              | Important concept                           |
| ------------------ | ------------------------------------------- |
| API loading        | Loading, success, error states              |
| Race conditions    | Older responses overwriting newer responses |
| Cancellation       | AbortController                             |
| API caching        | TanStack Query, SWR, RTK Query              |
| Duplicate requests | Request deduplication                       |
| Retry mechanism    | Exponential backoff with jitter             |
| Timeout            | AbortController and timeout handling        |
| HTTP errors        | Check `response.ok`                         |
| Content validation | Check response Content-Type                 |
| Pagination         | Page-based and cursor-based pagination      |
| Infinite scrolling | Intersection Observer                       |
| Optimistic updates | Update UI before server confirmation        |
| Authentication     | Access token and refresh token              |

## **2. Memory leaks and cleanup**

Important scenarios:

* Pending API requests after component unmount.
* WebSocket connections not closed.
* Event listeners not removed.
* Axios interceptors registered repeatedly.
* Timers and subscriptions not cleared.
* Large closures unnecessarily retaining objects.

**Important interview point:** An unresolved Promise does not automatically mean a memory leak. A completed or aborted request can release its references when nothing else retains them. The real concern is unnecessarily retained resources and long-lived references.

## **3. Chrome DevTools debugging**

| DevTools feature      | Purpose                               |
| --------------------- | ------------------------------------- |
| Network → Fetch/XHR   | Identify API requests                 |
| Initiator             | Find which code triggered the request |
| Waterfall             | Identify overlapping requests         |
| Payload               | Inspect request body                  |
| Response              | Inspect backend response              |
| Headers               | Inspect status and request headers    |
| Preserve log          | Retain requests during navigation     |
| XHR/fetch Breakpoints | Pause when a matching request starts  |
| Ignore List           | Skip framework and vendor code        |
| Pretty Print          | Format minified JavaScript            |
| Local Overrides       | Test local changes                    |
| Block Request URL     | Test failure scenarios                |

## **4. Production debugging and source maps**

Recommended production workflow:

1. Generate source maps during CI/CD.
2. Upload source maps privately to Sentry.
3. Associate artifacts with the correct release or Debug ID.
4. Remove map files from the public deployment directory.
5. Capture production errors and stack traces.
6. Use Sentry to identify the original React component and source line.

Never expose Sentry authentication tokens in frontend environment variables.

## **5. Axios and authentication**

Important concepts:

* Request interceptors.
* Response interceptors.
* Handling HTTP 401.
* Refresh-token mechanism.
* Preventing infinite refresh loops.
* Handling simultaneous 401 responses.
* Replaying failed requests.
* Logging out when refresh fails.
* Preventing duplicate POST operations using idempotency keys.

## **6. Redux middleware**

Remember these concepts:

* Middleware execution order.
* `next(action)` versus `dispatch(action)`.
* Redux Thunk internals.
* Redux Saga effects.
* Error-handling middleware.
* Logging and analytics middleware.
* API request lifecycle management.

## **7. Async unit testing**

Important testing topics:

* Mock Axios and Fetch.
* Mock successful responses.
* Mock rejected promises.
* Test loading states.
* Test API error states.
* Test retry mechanisms.
* Test request cancellation.
* Test user interactions.
* Use `waitFor` and `findByRole`.
* Avoid testing implementation details.

# **Part 2. 20 additional senior-level React scenario questions**

### **A. API race conditions and performance**

**Q1. Two API requests execute simultaneously for different user IDs. What happens?**

**Answer:** Each request should have its own identity and state management. If using TanStack Query, use a unique query key.

```javascript
const { data } = useQuery({
  queryKey: ["user", userId],
  queryFn: () => fetchUser(userId),
});
```

This prevents user 1's cached response from being confused with user 2's response.

**Q2. How do you prevent an older API response from overwriting newer data?**

**Answer:** Use AbortController, request identifiers, or a data-fetching library.

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function load() {
    try {
      const response = await fetch(`/api/users?q=${query}`, {
        signal: controller.signal,
      });

      if (!response.ok) throw new Error("Request failed");

      const result = await response.json();
      setUsers(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error);
      }
    }
  }

  load();

  return () => controller.abort();
}, [query]);
```

**Q3. A user navigates away while an API request is running. How do you cancel it?**

**Answer:** Use AbortController in the effect cleanup function. This prevents unnecessary network work and stale state updates.

**Q4. How do you implement API caching across multiple components?**

**Answer:** Use TanStack Query or RTK Query.

```javascript
const { data } = useQuery({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: 5 * 60 * 1000,
});
```

Multiple components using the same query key can share cached data.

**Q5. How do you prevent duplicate API calls?**

<details><summary>Show Answer</summary>


* Use query deduplication through TanStack Query.
* Debounce search inputs.
* Avoid unnecessary effect dependencies.
* Use a shared cache.
* Prevent repeated user submissions.
* Use an in-flight request registry where appropriate.


</details>

**Q6. How would you implement pagination and infinite scrolling?**

**Answer:** Use page-based or cursor-based pagination. For infinite scrolling, use Intersection Observer to detect when the user reaches the bottom.

```javascript
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && hasNextPage) {
    fetchNextPage();
  }
});

observer.observe(loaderRef.current);
```

In production, disconnect the observer during cleanup and prevent duplicate page requests.

**Q7. How do you implement optimistic updates?**

**Answer:** Update the UI immediately before the server responds. If the API fails, roll back to the previous state.

```javascript
const mutation = useMutation({
  mutationFn: updateTodo,

  onMutate: async (newTodo) => {
    await queryClient.cancelQueries({
      queryKey: ["todos"],
    });

    const previous = queryClient.getQueryData(["todos"]);

    queryClient.setQueryData(["todos"], (old = []) =>
      old.map((todo) =>
        todo.id === newTodo.id ? newTodo : todo
      )
    );

    return { previous };
  },

  onError: (_error, _newTodo, context) => {
    queryClient.setQueryData(["todos"], context.previous);
  },

  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
  },
});
```

**Q8. How do you handle an expired authentication token?**

<details><summary>Show Answer</summary>


1. Detect HTTP 401.
2. Attempt to refresh the access token.
3. Queue other failed requests while refreshing.
4. Retry original requests with the new token.
5. If refresh fails, clear authentication and redirect to login.


</details>

**Q9. How do you prevent duplicate records when retrying failed POST requests?**

**Answer:** Use an idempotency key.

```javascript
await axios.post(
  "/api/payments",
  paymentData,
  {
    headers: {
      "Idempotency-Key": crypto.randomUUID(),
    },
  }
);
```

The backend must store and enforce the key. Repeated requests with the same key should return the original result instead of creating another payment.

**Q10. How do you handle 100 dashboard widgets making API calls simultaneously?**

<details><summary>Show Answer</summary>


* Use API aggregation where appropriate.
* Cache shared API responses.
* Deduplicate identical requests.
* Lazy-load widgets outside the viewport.
* Use pagination for large datasets.
* Limit concurrency.
* Prioritize critical dashboard widgets.
* Use virtualization for large lists.
* Use WebSockets for appropriate real-time updates.


</details>

### **B. Advanced React debugging scenarios**

**Q11. Your API is returning HTTP 200, but the React component displays empty data. How do you debug it?**

<details><summary>Show Answer</summary>


* Inspect the Network response.
* Verify the response structure.
* Check whether the application expects `response.data` or `response.data.results`.
* Check state updates.
* Check rendering conditions.
* Inspect console errors.


</details>

**Q12. Your application fires duplicate requests only in production. How do you investigate?**

<details><summary>Show Answer</summary>


* Inspect the Network Initiator column.
* Check whether multiple components request the same resource.
* Inspect effect dependencies.
* Check retry configurations.
* Inspect service workers.
* Check whether multiple application instances are mounted.


</details>

**Q13. Your search API is slow, and users keep typing. How do you optimize it?**

**Answer:** Combine debounce, request cancellation, caching, and pagination.

```javascript
useEffect(() => {
  const controller = new AbortController();

  const timer = setTimeout(async () => {
    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(search)}`,
        { signal: controller.signal }
      );

      if (!res.ok) throw new Error("Search failed");

      setResults(await res.json());
    } catch (error) {
      if (error.name !== "AbortError") setError(error);
    }
  }, 300);

  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}, [search]);
```

**Q14. Your API returns an HTML error page instead of JSON. How do you prevent the application from crashing?**

**Answer:** Check HTTP status and Content-Type before parsing JSON. Handle empty responses such as HTTP 204 separately.

**Q15. Your dashboard shows stale data after updating a record. How do you fix it?**

**Answer:** Invalidate the relevant query cache or update it directly after a successful mutation.

**Q16. Your Axios response interceptor executes multiple times. What could be wrong?**

**Answer:** Interceptors might be registered inside components without being ejected.

```javascript
useEffect(() => {
  const id = axios.interceptors.response.use(
    response => response,
    error => Promise.reject(error)
  );

  return () => {
    axios.interceptors.response.eject(id);
  };
}, []);
```

**Q17. Your React application has hundreds of API requests during initial loading. How would you optimize it?**

<details><summary>Show Answer</summary>


* Identify critical versus non-critical data.
* Fetch independent resources in parallel.
* Aggregate related backend endpoints.
* Lazy-load non-essential widgets.
* Cache common responses.
* Avoid component-level duplicate fetching.
* Use server-side fetching where appropriate.


</details>

**Q18. A user clicks Save multiple times, creating duplicate records. How do you prevent this?**

**Answer:** Disable the button while submitting, use a submission state, and enforce idempotency on the backend.

```javascript
const [saving, setSaving] = useState(false);

async function handleSave() {
  if (saving) return;

  setSaving(true);

  try {
    await saveData();
  } finally {
    setSaving(false);
  }
}
```

**Q19. Your production API fails intermittently with 502 and 503 errors. What strategy would you implement?**

<details><summary>Show Answer</summary>


* Retry transient server errors.
* Use exponential backoff with jitter.
* Set request timeouts.
* Limit retry attempts.
* Add monitoring and logging.
* Avoid automatically retrying non-idempotent mutations without backend protection.


</details>

**Q20. Your React application displays incorrect user information after quickly switching between accounts. How do you fix it?**

**Answer:** Use unique query keys, cancel obsolete requests, reset or isolate account-specific state, and verify authentication boundaries. Never rely solely on the UI to enforce user-data isolation; the backend must authorize every request.

# **Part 3. Practical senior-level code examples**

## **1. Axios refresh-token queue**

This is a common senior React interview topic.

**Problem:** Five API requests receive 401 simultaneously. Instead of sending five refresh requests, we should send only one.

```javascript

import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

let isRefreshing = false;
let failedQueue = [];

function processQueue(error, token = null) {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
}

api.interceptors.response.use(
  response => response,

  async error => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(token => {
        originalRequest.headers.Authorization =
          `Bearer ${token}`;

        return api(originalRequest);
      });
    }

    isRefreshing = true;

    try {
      const response = await api.post("/auth/refresh");

      const newToken = response.data.accessToken;

      processQueue(null, newToken);

      originalRequest.headers.Authorization =
        `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);

      // Clear authentication and initiate logout.
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;

```

**Interview points:**

* `isRefreshing` ensures one refresh request.
* `failedQueue` holds pending requests.
* `_retry` prevents infinite retry loops.
* `processQueue()` resolves or rejects waiting requests.

Production considerations: coordinate token updates centrally, use a secure refresh-token strategy (preferably HttpOnly cookies), and handle logout and concurrent refreshes across browser tabs. Do not assume this simplified example handles every authentication architecture.

## **2. Redux middleware internals**

```javascript

const loggerMiddleware = store => next => action => {
  console.log("Previous state:", store.getState());

  console.log("Action:", action);

  const result = next(action);

  console.log("Next state:", store.getState());

  return result;
};

export default loggerMiddleware;

```

**Interview explanation:**

The Redux middleware signature is:

```javascript
const middleware = store => next => action => {};
```

* `store`: Access to `getState()` and `dispatch()`.
* `next`: Passes the action to the next middleware.
* `action`: Current Redux action.

Difference:

| next(action)                           | store.dispatch(action)              |
| -------------------------------------- | ----------------------------------- |
| Continues through remaining middleware | Starts from the beginning           |
| Forwards current action                | Dispatches an action again          |
| Used for normal middleware flow        | Used to dispatch additional actions |

## **3. Async API unit testing with React Testing Library**

Example component:

```javascript

import { useEffect, useState } from "react";
import axios from "axios";

export function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios.get("/api/users")
      .then(response => setUsers(response.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Failed to load users</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

```

Test example using Jest:

```javascript

import { render, screen } from "@testing-library/react";
import axios from "axios";
import { Users } from "./Users";

jest.mock("axios");

test("displays users after successful API response", async () => {
  axios.get.mockResolvedValue({
    data: [
      { id: 1, name: "John" },
      { id: 2, name: "David" },
    ],
  });

  render(<Users />);

  expect(screen.getByText("Loading...")).toBeInTheDocument();

  expect(await screen.findByText("John"))
    .toBeInTheDocument();

  expect(screen.getByText("David"))
    .toBeInTheDocument();
});

test("displays error when API fails", async () => {
  axios.get.mockRejectedValue(new Error("API failed"));

  render(<Users />);

  expect(await screen.findByText("Failed to load users"))
    .toBeInTheDocument();
});

```

**Senior interview point:** Test observable behavior rather than internal implementation. For more complex API tests, MSW (Mock Service Worker) is also useful because it mocks requests at the network boundary.

# **Part 4. Interactive Senior React Mock Interview**

Interview starts now

**Interview format**

* 10 practical questions.
* One question at a time.
* Real-world project scenarios.
* Difficulty: Senior (8+ years).
* I'll evaluate your answer before moving forward.

Your score will be based on:

| Evaluation               | Marks  |
| ------------------------ | ------ |
| Technical knowledge      | 4      |
| Practical implementation | 3      |
| Edge cases and debugging | 2      |
| Communication            | 1      |
| **Total**                | **10** |

## **Question 1 – API debugging and race conditions**

Senior level

You are developing a React banking application.

A user searches for customer details using a search box.

When the user types quickly:

* Request 1: `GET /api/customers?q=jo`
* Request 2: `GET /api/customers?q=joh`
* Request 3: `GET /api/customers?q=john`

Request 3 completes first, but Request 1 completes last.

The UI displays the old `jo` results instead of `john`.

**How would you solve this problem in a production React application?**

Explain:

1. Why does this race condition happen?
2. How would you use AbortController?
3. Would you implement debounce?
4. How would you solve it using TanStack Query?
5. How would you ensure loading indicators remain correct?

**Your interview answer**

Submit answer

I'll evaluate your answer, correct technical mistakes, provide an ideal implementation, and then move to Question 2.
