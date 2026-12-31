# fetch axios and http

> **Parent Folder:** [../README.md](../README.md)  
> **40** study notes · **38** with code examples (95%)

## Study Sequence

| # | File | Code | Lines | Topic |
| :-: | :--- | :---: | ---: | :--- |
| 1 | [01-what-is-axios-and-its-interceptor.md](01-what-is-axios-and-its-interceptor.md) | ✅ | 137 | Why Use Axios Over Native fetch()? |
| 2 | [02-what-is-mock-service-worker-why-we-want-to-use-it-pl...](02-what-is-mock-service-worker-why-we-want-to-use-it-please.md) | ✅ | 628 | Why Use MSW over Traditional Mocking? |
| 3 | [03-use1.md](03-use1.md) | ✅ | 81 | 1. Reference |
| 4 | [04-if-we-make-a-api-call-in-a-browser-and-we-get-a-cour...](04-if-we-make-a-api-call-in-a-browser-and-we-get-a-course.md) | ✅ | 58 | If we make a API call in a browser and we get a course error, what will happen? |
| 5 | [05-race-condition.md](05-race-condition.md) | — | 111 | race condition |
| 6 | [06-race-condition-in-react.md](06-race-condition-in-react.md) | — | 113 | race-condition-in-react |
| 7 | [07-how-do-i-decouple-api-network-dispatch-from-react-re...](07-how-do-i-decouple-api-network-dispatch-from-react-render.md) | ✅ | 162 | 1. The Core Anti-Pattern vs. The Decoupled Pattern |
| 8 | [08-how-do-you-handle-api-rate-limits-gracefully-on-the.md](08-how-do-you-handle-api-rate-limits-gracefully-on-the.md) | ✅ | 132 | 1. Proactive Prevention (Stop Flooding the API) |
| 9 | [09-handling-loading-and-error-states-in-api-calls.md](09-handling-loading-and-error-states-in-api-calls/README.md) | ✅ | 192 | Part 1: How to Handle Loading and Error States in React |
| 10 | [10-how-would-you-efficiently-handle-5000-records-from-a...](10-how-would-you-efficiently-handle-5000-records-from-an-api.md) | ✅ | 216 | 1. Lazy Loading / Infinite Scroll |
| 11 | [11-prefetch-vs-preflight.md](11-prefetch-vs-preflight.md) | ✅ | 117 | 1. Prefetch |
| 12 | [12-sequential-or-chained-api.md](12-sequential-or-chained-api/README.md) | ✅ | 205 | Scenario: The Dependent API Requirement |
| 13 | [13-how-do-you-use-the-native-scheduler-yield-api-and-ch...](13-how-do-you-use-the-native-scheduler-yield-api-and-chrome.md) | ✅ | 205 | 1. scheduler.yield(): Breaking Up Long Synchronous Tasks |
| 14 | [14-pok-mon-api.md](14-pok-mon-api.md) | ✅ | 260 | Implementation |
| 15 | [15-react-repeated-api-fetch-caching.md](15-react-repeated-api-fetch-caching.md) | ✅ | 208 | Cause 1: Missing or Misconfigured useEffect Dependency Array |
| 16 | [16-infinitescrolling-api-flood.md](16-infinitescrolling-api-flood.md) | ✅ | 229 | Solution Matrix |
| 17 | [17-how-would-you-handle-api-caching-retries-and-backgro...](17-how-would-you-handle-api-caching-retries-and-background.md) | ✅ | 202 | 1. API Caching Strategy |
| 18 | [18-fetchpriority-and-decoding-in-img-tag.md](18-fetchpriority-and-decoding-in-img-tag.md) | ✅ | 180 | Comparison & Core Purpose |
| 19 | [19-how-do-i-use-the-web-background-sync-api-with-a-serv...](19-how-do-i-use-the-web-background-sync-api-with-a-service.md) | ✅ | 274 | 1. IndexedDB Helper for Main Thread & Service Worker (idb-queue.js) |
| 20 | [20-centralized-api-layer-with-error-handling-and-auth.md](20-centralized-api-layer-with-error-handling-and-auth.md) | ✅ | 306 | Architecture Overview |
| 21 | [21-chrome-dev-tool-tips-find-code-which-trigger-api.md](21-chrome-dev-tool-tips-find-code-which-trigger-api.md) | ✅ | 243 | Steps to Find the Code Triggering an API Call |
| 22 | [22-batch-api-calls-in-sequence-in-react.md](22-batch-api-calls-in-sequence-in-react.md) | ✅ | 473 | // You are given an info-graphic component where you have to batch call APIs in seque |
| 23 | [23-a-user-clicks-a-button-and-nothing-happens-for-300ms...](23-a-user-clicks-a-button-and-nothing-happens-for-300ms-the.md) | ✅ | 399 | 1. Browser & Input Delays (0–300ms) |
| 24 | [24-why-your-react-app-needs-a-service-layer.md](24-why-your-react-app-needs-a-service-layer.md) | ✅ | 583 | Why Your React App Needs a Service Layer |
| 25 | [25-handling-api-failures-globally.md](25-handling-api-failures-globally.md) | ✅ | 465 | Architecture Overview |
| 26 | [26-abortcontroller.md](26-abortcontroller.md) | ✅ | 549 | Managing asynchronous network requests with AbortController prevents race conditions  |
| 27 | [27-a-request-works-in-postman-and-fails-in-the-browser-...](27-a-request-works-in-postman-and-fails-in-the-browser-the.md) | ✅ | 299 | 1. When Changing the API Is WRONG (Fix the Frontend / Environment) |
| 28 | [28-api-client.md](28-api-client.md) | ✅ | 792 | Build an API Client (Senior React / JavaScript Interview) |
| 29 | [29-api-lifecycle.md](29-api-lifecycle.md) | ✅ | 874 | API Lifecycle — From a React Click to a UI Update |
| 30 | [30-api-call-in-react.md](30-api-call-in-react.md) | ✅ | 964 | 1. Using fetch in React |
| 31 | [31-common-pitfalls-when-doing-data-fetching-in-react.md](31-common-pitfalls-when-doing-data-fetching-in-react.md) | ✅ | 918 | Common pitfalls when doing data fetching in React include not handling loading and er |
| 32 | [32-explain-middlewares-in-react-which-you-have-used.md](32-explain-middlewares-in-react-which-you-have-used.md) | ✅ | 1,062 | Middleware in React – Interview Explanation |
| 33 | [33-fetching-api-data-without-useeffect.md](33-fetching-api-data-without-useeffect.md) | ✅ | 696 | 1. Fetching API Data Without useEffect |
| 34 | [34-http-status-code.md](34-http-status-code.md) | ✅ | 1,351 | Complete REST API Development with Node.js |
| 35 | [35-web-apis.md](35-web-apis.md) | ✅ | 1,470 | Web APIs Cheat Sheet — Senior React Developer Guide |
| 36 | [36-how-a-browser-sends-an-http-request.md](36-how-a-browser-sends-an-http-request.md) | ✅ | 906 | 1. How a Browser Sends an HTTP Request |
| 37 | [37-consume-a-restful-json.md](37-consume-a-restful-json.md) | ✅ | 1,760 | 1. Install Axios (Optional) |
| 38 | [38-dependent-api-calls.md](38-dependent-api-calls.md) | ✅ | 2,570 | Dependent API Calls in React JS |
| 39 | [39-how-do-i-implement-an-offline-sync-queue-with-indexe...](39-how-do-i-implement-an-offline-sync-queue-with-indexeddb.md) | ✅ | 395 | 1. IndexedDB Queue Storage (utils/syncDb.ts) |
| 40 | [40-api-interview.md](40-api-interview.md) | ✅ | 522 | 1. HTTP Methods & Idempotency |
