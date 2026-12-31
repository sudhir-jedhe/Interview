When streaming data in React 19 (via Server Components, the Flight protocol, or `use(promise)`), **`<Suspense>` handles the loading phase, while `<ErrorBoundary>` catches stream rejections and runtime failures.**

If a streamed Promise rejects after the initial HTML shell has already been sent to the browser, React captures the failure at the nearest enclosing Error Boundary without crashing the rest of the application.

---

### The Dual Boundary Architecture

To handle both in-flight loading and error states for a streamed segment, place the `<ErrorBoundary>` **outside** the `<Suspense>` boundary:

```
┌─────────────────────────────────────────────────────────────┐
│ <ErrorBoundary fallback={<StreamErrorFallback />}>          │
│   ┌───────────────────────────────────────────────────────┐ │
│   │ <Suspense fallback={<StreamSkeleton />}>              │ │
│   │   <StreamedContent dataPromise={dataPromise} />       │ │
│   │ </Suspense>                                           │ │
│   └───────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

```

* **While streaming (Pending):** `<Suspense>` renders `StreamSkeleton`.
* **When stream fulfills (Success):** `<StreamedContent>` paints in-place.
* **When stream rejects (Error):** The error bubbles past `<Suspense>` and is caught by `<ErrorBoundary>`, swapping the skeleton or component for `StreamErrorFallback`.

---

### Step-by-Step Implementation

#### 1. The Consuming Component (`use()`)

The consumer component unwraps the streamed promise using `use()`. If the promise rejects, `use()` throws the rejected error up the Fiber tree:

```tsx
// app/components/RevenueChart.tsx
'use client';

import { use } from 'react';

export interface RevenueData {
  monthlyTotal: number;
  breakdown: Array<{ month: string; amount: number }>;
}

export function RevenueChart({
  revenuePromise,
}: {
  revenuePromise: Promise<RevenueData>;
}) {
  // Unwraps the streamed promise; throws to ErrorBoundary if rejected
  const data = use(revenuePromise);

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <h3 className="text-lg font-bold text-gray-900">Revenue Overview</h3>
      <p className="text-2xl font-semibold text-emerald-600 mt-1">
        ${data.monthlyTotal.toLocaleString()}
      </p>
      <ul className="mt-3 divide-y text-sm">
        {data.breakdown.map((item) => (
          <li key={item.month} className="py-1.5 flex justify-between">
            <span>{item.month}</span>
            <span className="font-mono">${item.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

```

---

#### 2. The Stream Error Fallback Component

Provide an isolated error UI with a retry trigger:

```tsx
// app/components/StreamErrorFallback.tsx
'use client';

interface StreamErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
  isRetrying?: boolean;
}

export function StreamErrorFallback({
  error,
  resetErrorBoundary,
  isRetrying,
}: StreamErrorFallbackProps) {
  return (
    <div className="p-4 border border-red-200 bg-red-50 rounded-lg text-red-900 space-y-3">
      <div>
        <h4 className="font-semibold text-sm">Failed to stream data</h4>
        <p className="text-xs text-red-700 mt-0.5">
          {error.message || 'A network error occurred while loading this section.'}
        </p>
      </div>

      <button
        onClick={resetErrorBoundary}
        disabled={isRetrying}
        className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-medium transition disabled:opacity-50"
      >
        {isRetrying ? 'Retrying...' : 'Retry Stream'}
      </button>
    </div>
  );
}

```

---

#### 3. The Stream Orchestrator with Transition-Based Retry

To allow retrying the stream without reloading the entire page, coordinate `resetBoundary()` with a fresh promise wrapped inside **`startTransition`**:

```tsx
// app/components/RevenueSection.tsx
'use client';

import { useState, useTransition, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { RevenueChart, type RevenueData } from './RevenueChart';
import { StreamErrorFallback } from './StreamErrorFallback';
import { fetchRevenueData } from '@/lib/api';

export function RevenueSection({
  initialPromise,
}: {
  initialPromise: Promise<RevenueData>;
}) {
  const [streamPromise, setStreamPromise] = useState(initialPromise);
  const [isPending, startTransition] = useTransition();

  const handleRetry = (resetBoundary: () => void) => {
    startTransition(() => {
      // 1. Clear the Error Boundary state
      resetBoundary();
      // 2. Assign a fresh promise to replace the rejected one
      setStreamPromise(fetchRevenueData());
    });
  };

  return (
    <ErrorBoundary
      fallbackRender={({ error, resetErrorBoundary }) => (
        <StreamErrorFallback
          error={error}
          resetErrorBoundary={() => handleRetry(resetErrorBoundary)}
          isRetrying={isPending}
        />
      )}
    >
      <Suspense fallback={<ChartSkeleton />}>
        <RevenueChart revenuePromise={streamPromise} />
      </Suspense>
    </ErrorBoundary>
  );
}

function ChartSkeleton() {
  return (
    <div className="p-4 border rounded-lg bg-gray-50 animate-pulse space-y-3">
      <div className="h-5 bg-gray-200 rounded w-1/3" />
      <div className="h-8 bg-gray-200 rounded w-1/2" />
      <div className="h-20 bg-gray-200 rounded w-full" />
    </div>
  );
}

```

---

#### 4. The Server Component (RSC Page)

Initiate the async data stream on the server and pass the raw Promise down:

```tsx
// app/dashboard/page.tsx (Server Component)
import { RevenueSection } from '@/app/components/RevenueSection';
import { fetchRevenueData } from '@/lib/api';

export default function DashboardPage() {
  // Fire the promise on the server without awaiting
  const revenuePromise = fetchRevenueData();

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Financial Analytics</h1>
      
      {/* Streamed section operates in complete isolation */}
      <RevenueSection initialPromise={revenuePromise} />
    </main>
  );
}

```

---

### What Happens When a Stream Fails

| Scenario                                      | Server Behavior                                                    | Client Behavior                                                                                                                                                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Error before initial HTML flush**           | Server catches the error during the initial render pass.           | Full-page error boundary (`error.tsx`) catches it before anything streams.                                                                                                                                           |
| **Error during chunk streaming (post-flush)** | Server writes an error chunk into the Flight HTTP response stream. | The browser receives the chunk; `use(promise)` rejects; the nearest `<ErrorBoundary>` catches it and swaps the `<Suspense>` fallback for the error UI. Other independent streams on the page continue uninterrupted. |
| **User clicks "Retry"**                       | Server action / fetch generates a fresh promise.                   | `startTransition` keeps the error view interactive until the retry resolves, avoiding screen flashing.                                                                                                               |

---

### Production Best Practices

* **Always Nest `<Suspense>` Inside `<ErrorBoundary>`:** If `<Suspense>` is placed outside `<ErrorBoundary>`, a rejected stream will bubble past the local boundary and trigger a higher-level or root error screen.
* **Isolate Unrelated Streams:** Give independent UI widgets their own separate `<ErrorBoundary>` + `<Suspense>` pairs so a failure in a non-critical widget (e.g., recommended items) doesn't break critical modules (e.g., checkout details).
* **Sanitize Production Error Messages:** Next.js and the React Flight protocol redact sensitive error details in production builds. Ensure expected errors are transformed into descriptive user-facing strings before returning them to the client.

This is a strong React 19 streaming architecture example. The central concept is correct:

* `Suspense`**&#x20;handles pending work.**
* **Error Boundaries handle rendering errors, including rejected promises read through&#x20;**`use()`**.**
* **Independent boundaries isolate failures between dashboard sections.**

However, there are some important technical corrections for a senior-level interview.

## **1. Understand the rendering lifecycle**

## **Streaming lifecycle**

1. **Server starts data fetching**

   `const revenuePromise = fetchRevenueData()`
2. **Initial HTML shell is sent**

   Dashboard heading and available UI render.
3. **Suspense handles pending data**

   `RevenueChart` suspends while `use(revenuePromise)` is pending.
4. **Promise settles**

   Resolved

   Chart renders.

   Rejected

   Error Boundary handles the rendering error.

## **2. Important corrections to your implementation**

### **A. Error Boundaries do not catch every server error**

Your explanation says Error Boundaries catch stream rejections and runtime failures.

More precisely:

| Error type                              | Handling                                                 |
| --------------------------------------- | -------------------------------------------------------- |
| Rejected Promise read using `use()`     | Error Boundary                                           |
| Error during component rendering        | Error Boundary                                           |
| Error in event handler                  | Not caught by Error Boundary                             |
| Error in ordinary asynchronous callback | Not caught by Error Boundary                             |
| Error in Server Action                  | Handle the returned/rejected action result appropriately |
| Error in server rendering               | Framework-specific handling and streaming behavior       |

An Error Boundary is not a universal network-error handler.

### **B. Retry must create a new Promise**

This is one of the most important details in your example.

A rejected Promise remains rejected. Resetting an Error Boundary alone does not retry it.

Your implementation correctly introduces a new Promise:

```javascript
setStreamPromise(fetchRevenueData());
```

The sequence is:

1. Reset the Error Boundary.
2. Create a new request.
3. Store its Promise.
4. Render the component again.
5. `use()` reads the new Promise.

One refinement: avoid creating the request before the retry transition if you need to control exactly when it starts. Also consider how request cancellation and overlapping retries are handled.

### **C. Avoid leaking internal error messages**

This is risky:

```javascript
<p>{error.message}</p>
```

Production errors can contain internal implementation details.

Prefer a safe user-facing message and log the technical error on the server with a correlation ID.

### **D. Important Next.js distinction**

Your example uses a Server Component to create a Promise and pass it to a Client Component.

This is a supported React Server Components pattern when the framework supports Promise serialization through the Flight protocol.

However, the Server Component should not expose sensitive server-only data through the Promise. The resolved data becomes available to the client.

Also, `error.tsx` in Next.js is a framework-level route-segment error boundary; it is not interchangeable with every local React Error Boundary.

## **3. Senior interview question: What happens with concurrent retries?**

Consider this production scenario:

A banking dashboard contains three independent widgets:

* Account Balance
* Transaction History
* Revenue Analytics

All three use streamed Promises.

Now imagine:

1. Revenue Analytics Promise rejects.
2. Its Error Boundary displays Retry.
3. The user clicks Retry three times rapidly.
4. The first request is still pending.
5. The second request succeeds.
6. The first request rejects later.
7. A stale response arrives after the latest successful response.

**How would you prevent an older request from replacing newer data or changing the UI back to an error state?**

Think about:

* Request IDs / generation numbers.
* Promise identity.
* AbortController.
* Retry deduplication.
* React transitions.
* Error Boundary reset behavior.

## **4. One key principle to remember**

**Suspense controls rendering while asynchronous work is pending; Error Boundaries control recovery when rendering fails. Neither one provides request deduplication, cancellation, or stale-response protection automatically.**

That distinction is particularly important in senior React interviews.

The senior-level solution is to implement **latest-request-wins semantics with request generations, retry deduplication, cancellation, and isolated Error Boundaries.**

The most important rule:

> A request is allowed to update the UI only if it still belongs to the latest active request generation.

Let's design it step by step.

## **1. Understand the race condition**

Suppose the user clicks Retry three times.

**Request timeline**

1. **Request R1 starts**

   Generation = 1

   Pending
2. **Request R2 starts**

   Generation = 2

   Pending
3. **Request R3 starts**

   Generation = 3

   Latest request
4. **R3 succeeds**

   Generation 3 is still current. Accept its result.
5. **R1 rejects late**

   Generation 1 is stale. Ignore its result.

**Final UI**

R3 data remains visible

Without request versioning, an older response might overwrite newer state.

## **2. Architecture**

I would use the following design:

```plaintext
Revenue Widget
     |
     v
Retry Controller
     |
     +---- Request Generation
     |
     +---- AbortController
     |
     +---- Active Promise
     |
     v
Revenue API
     |
     v
Generation Validation
     |
     +---- Current generation --> Accept
     |
     +---- Older generation  --> Ignore
     |
     v
React UI
     |
     +---- Suspense
     |
     +---- Error Boundary
```

Each widget should have its own request controller. A Revenue Analytics failure should not cancel Account Balance or Transaction History.

## **3. Implementation using React 19**

Here is a simplified implementation using a request-generation counter.

**Revenue request controller**

```typescript
import {
  useCallback,
  useRef,
  useState,
  useTransition,
} from "react";

type RevenueData = {
  monthlyTotal: number;
};

type RequestState = {
  generation: number;
  promise: Promise<RevenueData>;
};

function fetchRevenueData(
  signal: AbortSignal
): Promise<RevenueData> {
  return fetch("/api/revenue", { signal }).then(response => {
    if (!response.ok) {
      throw new Error("Revenue request failed");
    }

    return response.json();
  });
}

export function useRevenueRequest(
  initialPromise: Promise<RevenueData>
) {
  const generationRef = useRef(0);
  const controllerRef = useRef<AbortController | null>(null);

  const [request, setRequest] = useState<RequestState>({
    generation: 0,
    promise: initialPromise,
  });

  const [isPending, startTransition] = useTransition();

  const retry = useCallback(() => {
    // Deduplicate rapid clicks while a retry is running.
    if (controllerRef.current) return;

    const generation = ++generationRef.current;

    // Cancel the previous request.
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    const promise = fetchRevenueData(controller.signal)
      .finally(() => {
        if (generationRef.current === generation) {
          controllerRef.current = null;
        }
      });

    startTransition(() => {
      setRequest({
        generation,
        promise,
      });
    });
  }, []);

  return {
    request,
    retry,
    isPending,
  };
}
```

This example demonstrates the basic pattern, but there is an important distinction: the controller above deduplicates retries while one request is active. It does not permit three independent concurrent retries. If the requirement is latest-request-wins for every click, remove the active-request guard and abort the previous request before starting the next one.

## **4. Protect the rendering boundary**

The consuming component reads the current Promise:

```typescript
import { use } from "react";

function RevenueChart({
  promise,
}: {
  promise: Promise<RevenueData>;
}) {
  const data = use(promise);

  return (
    <div>
      Revenue: {data.monthlyTotal}
    </div>
  );
}
```

The Error Boundary must be reset when a new request is installed.

```typescript
<ErrorBoundary
  key={request.generation}
  fallbackRender={({ resetErrorBoundary }) => (
    <button onClick={() => {
      retry();
      resetErrorBoundary();
    }}>
      Retry
    </button>
  )}
>
  <Suspense fallback={<ChartSkeleton />}>
    <RevenueChart promise={request.promise} />
  </Suspense>
</ErrorBoundary>
```

Changing the key also remounts the boundary, resetting its error state.

In a production implementation, coordinate this with the retry state so the boundary is reset only when the replacement Promise is installed.

## **5. Five mechanisms and their responsibilities**

| Mechanism            | Responsibility                                     |
| -------------------- | -------------------------------------------------- |
| Request ID           | Identify the newest request                        |
| Promise identity     | Ensure the UI consumes the intended Promise        |
| AbortController      | Stop unnecessary network work                      |
| Retry deduplication  | Prevent excessive duplicate requests               |
| Error Boundary reset | Allow a failed rendering subtree to try again      |
| `startTransition`    | Schedule the replacement UI update as a transition |

**Important:** AbortController alone does not guarantee correctness. A request may already have completed, the server may still process it, or a transport may not support cancellation. Generation checks remain necessary.

Also, `use()` does not provide a built-in mechanism for ignoring stale Promises. Your request controller must ensure that the component receives only the current Promise.

## **6. Production-level improvements**

For a banking dashboard, I would consider using TanStack Query or RTK Query rather than building all request lifecycle management manually.

They provide:

* Request deduplication.
* Query caching.
* Retry policies.
* Cancellation integration.
* Stale-data management.
* Background refetching.
* Independent widget loading and error states.

For example, with TanStack Query:

```typescript
const revenueQuery = useQuery({
  queryKey: ["revenue", accountId],
  queryFn: ({ signal }) => fetchRevenue(accountId, signal),
  retry: 2,
});
```

Each widget gets an independent query key and lifecycle.

## **7. Interview-ready answer**

A strong senior-level answer would be:

"I would implement latest-request-wins semantics using monotonically increasing request generations. Every retry gets a new generation and AbortController. Before accepting a result or error, I verify that its generation still matches the active generation. Older responses are ignored, even if cancellation fails. I would also deduplicate rapid retries, replace the Promise consumed by `use()`, and reset the corresponding Error Boundary when a new request is installed. Each dashboard widget would have independent loading and error boundaries. For production, I would generally use TanStack Query or RTK Query to manage caching, retries, cancellation and request deduplication."

## **8. Next senior-level challenge**

Now make the scenario harder:

**Revenue Analytics succeeds on the frontend, but the backend has processed a stale snapshot.**

* Request R1 returns database version 12.
* Request R2 returns database version 15.
* R2 finishes first.
* R1 finishes later.
* Both requests have valid HTTP 200 responses.
* The request-generation logic is accidentally reset because the widget remounts.

How would you prevent version 12 from replacing version 15 even when request-generation tracking is lost?

Think about **server-issued versions, monotonic version checks, cache consistency, and React component lifecycle**.
