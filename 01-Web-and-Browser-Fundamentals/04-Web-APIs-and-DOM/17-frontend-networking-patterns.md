# Frontend Networking Patterns

Users keep typing, clicking and switching pages while your app waits for the network.

Responses can arrive out of order. A connection can drop halfway through a save. Your website has to decide what to show, what to keep and when it’s safe to retry.

1. Optimistic updates
   Update the like count as soon as someone taps the heart. If the server rejects the change, roll it back and let them know.

2. Stale-while-revalidate
   When someone reopens their inbox, show cached emails immediately. Fetch the latest messages in the background.

3. Race condition handling
   Give each search request a sequence number. Only update the results if the response belongs to the latest request.

4. Timeouts
   Set a limit on how long the UI waits for a response. When the time runs out, stop the spinner and offer a way to retry.

5. Exponential backoff with jitter
   For temporary failures, wait roughly 1s, 2s, then 4s between retries. Randomize each delay so clients don’t all retry at once.

6. Idempotency keys
   A timeout can happen after the server has already created a post. Reuse the same key on retries so the server can recognize the request and return the original post.

7. Local persistence
   Save drafts on the device as the user types. Restore them after a reload, even if the user is offline.

8. Offline queues
   If someone sends a message while offline, store it locally and send it when the connection returns.

9. Sync indicators
   Show "Waiting for connection" beside a queued message. Switch to “Sent” once the server acknowledges it.

10. Request cancellation
    When the user navigates away, use AbortController to cancel fetches the page no longer needs.

11. Request deduplication
    If the navigation bar and profile page both request the same user, let them share one in-flight request.

12. Request batching
    If a feed needs profiles for 20 different authors, send all 20 IDs to a batch endpoint in one request.

Here are production-ready, SSR-safe TypeScript & React 18/19 implementations for all **12 frontend networking patterns**, aligned with the architectural standards established for **`react-use-kit`** (clean teardown, `AbortController`, Strict Mode purity, and zero unnecessary external dependencies).

---

### **1. Optimistic Updates (with Rollback)**

Update the UI immediately on tap, then revert to the snapshot and notify the user if the server rejects.

```js
import { useState, useCallback } from 'react';

interface LikeState {
  liked: boolean;
  count: number;
}

export function useOptimisticLike(
  postId: string,
  initial: LikeState,
  onError?: (msg: string) => void
) {
  const [state, setState] = useState<LikeState>(initial);
  const [pending, setPending] = useState(false);

  const toggleLike = useCallback(async () => {
    if (pending) return;

    const snapshot = state;
    const nextState: LikeState = {
      liked: !state.liked,
      count: state.liked ? state.count - 1 : state.count + 1,
    };

    // 1. Optimistically update UI immediately
    setState(nextState);
    setPending(true);

    try {
      const res = await fetch(`/api/posts/${postId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ liked: nextState.liked }),
      });

      if (!res.ok) throw new Error(`Server returned ${res.status}`);
    } catch {
      // 2. Roll back on failure and surface feedback
      setState(snapshot);
      onError?.('Could not update like. Reverted to previous count.');
    } finally {
      setPending(false);
    }
  }, [postId, state, pending, onError]);

  return { ...state, pending, toggleLike };
}

```

---

### **2. Stale-While-Revalidate (SWR)**

Serve cached data immediately on mount/reopen while refreshing silently in the background.

```ts
import { useState, useEffect } from "react";

const swrCache = new Map<string, unknown>();

export function useSWR<T>(url: string | null) {
  const [data, setData] = useState<T | undefined>(() =>
    url && swrCache.has(url) ? (swrCache.get(url) as T) : undefined,
  );
  const [isRevalidating, setIsRevalidating] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    // 1. Show cached emails immediately if available
    if (swrCache.has(url)) {
      setData(swrCache.get(url) as T);
    }

    // 2. Fetch fresh data in the background
    setIsRevalidating(true);
    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
      .then((freshData) => {
        swrCache.set(url, freshData);
        setData(freshData);
        setError(null);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err : new Error("Revalidation failed"));
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsRevalidating(false);
      });

    return () => controller.abort();
  }, [url]);

  return {
    data,
    error,
    isLoading: data === undefined && isRevalidating,
    isRevalidating,
  };
}
```

---

### **3. Race Condition Handling (Sequence Numbers)**

Tag every search request with an incrementing sequence number so slow, older responses never overwrite newer results.

```ts
import { useState, useRef, useCallback } from "react";

export function useSequencedSearch<T>(
  searchFn: (query: string) => Promise<T[]>,
) {
  const [results, setResults] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const seqRef = useRef(0);

  const search = useCallback(
    async (query: string) => {
      const requestSeq = ++seqRef.current;
      setLoading(true);

      try {
        const data = await searchFn(query);
        // Only apply if this response belongs to the latest request
        if (requestSeq === seqRef.current) {
          setResults(data);
        }
      } finally {
        if (requestSeq === seqRef.current) {
          setLoading(false);
        }
      }
    },
    [searchFn],
  );

  return { results, loading, search };
}
```

---

### **4. Request Timeouts**

Abort fetches that exceed a time limit, stop the spinner, and expose a `retry()` trigger.

```ts
export async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 5000,
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  // Also abort if caller's signal aborts
  const onExternalAbort = () => controller.abort();
  options.signal?.addEventListener("abort", onExternalAbort, { once: true });

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error(`Request timed out after ${timeoutMs}ms`);
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
    options.signal?.removeEventListener("abort", onExternalAbort);
  }
}
```

```js
// Usage in a component with Retry UI:
function DataPanel({ url }: { url: string }) {
  const [status, setStatus] = useState<'loading' | 'success' | 'timeout'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setStatus('loading');
    fetchWithTimeout(url, {}, 4000)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP error');
        setStatus('success');
      })
      .catch(() => setStatus('timeout'));
  }, [url, attempt]);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'timeout') {
    return (
      <div>
        <p>Taking too long to respond.</p>
        <button onClick={() => setAttempt((n) => n + 1)}>Retry</button>
      </div>
    );
  }
  return <p>Loaded successfully.</p>;
}

```

---

### **5. Exponential Backoff with Jitter**

Wait roughly `1s → 2s → 4s` between retries on temporary failures, adding randomness (jitter) to prevent thundering herds.

```ts
const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function fetchWithBackoff(
  url: string,
  options: RequestInit = {},
  { maxRetries = 3, baseDelayMs = 1000 } = {},
): Promise<Response> {
  let attempt = 0;

  while (true) {
    try {
      const res = await fetch(url, options);
      // Only retry transient errors (429 Too Many Requests, 5xx)
      if (res.ok || (res.status < 500 && res.status !== 429)) {
        return res;
      }
      throw new Error(`Transient HTTP ${res.status}`);
    } catch (err) {
      if (attempt >= maxRetries) throw err;

      // Full jitter: random value between 0 and baseDelay * 2^attempt
      const ceiling = baseDelayMs * 2 ** attempt;
      const delayWithJitter = Math.round(Math.random() * ceiling);

      attempt += 1;
      await sleep(delayWithJitter);
    }
  }
}
```

---

### **6. Idempotency Keys**

Generate one key per logical submission and reuse it across retries so the server can return the original created post instead of creating duplicates.

```ts
export function createIdempotencyKey(): string {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export async function createPostWithIdempotency(
  payload: { title: string; body: string },
  idempotencyKey: string,
) {
  return fetchWithBackoff("/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Reused across every retry of this same submission
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(payload),
  });
}
```

---

### **7. Local Persistence (Offline Drafts)**

Save drafts to `localStorage` as the user types and restore them on reload, even offline.

```ts
import { useState, useEffect } from "react";

const isBrowser = typeof window !== "undefined";

export function useDraftPersistence(draftKey: string, initialValue = "") {
  const [draft, setDraft] = useState<string>(initialValue);

  // Restore saved draft after hydration (SSR-safe)
  useEffect(() => {
    if (!isBrowser) return;
    const saved = window.localStorage.getItem(draftKey);
    if (saved !== null) setDraft(saved);
  }, [draftKey]);

  // Persist changes locally
  useEffect(() => {
    if (!isBrowser) return;
    window.localStorage.setItem(draftKey, draft);
  }, [draftKey, draft]);

  const clearDraft = () => {
    setDraft("");
    if (isBrowser) window.localStorage.removeItem(draftKey);
  };

  return { draft, setDraft, clearDraft };
}
```

---

### **8 & 9. Offline Queues + Sync Indicators**

Store outgoing messages locally when offline, display `"Waiting for connection"`, automatically flush on `online`, and transition each item to `"Sent"` upon server acknowledgment.

```js
import { useState, useEffect, useCallback } from 'react';

export type MessageStatus = 'queued' | 'sending' | 'sent';

export interface OutgoingMessage {
  id: string;
  text: string;
  status: MessageStatus;
  createdAt: number;
}

const QUEUE_KEY = 'offline-message-queue';
const isBrowser = typeof window !== 'undefined';

export function useOfflineMessageQueue(endpoint = '/api/messages') {
  const [messages, setMessages] = useState<OutgoingMessage[]>(() => {
    if (!isBrowser) return [];
    try {
      return JSON.parse(window.localStorage.getItem(QUEUE_KEY) ?? '[]');
    } catch {
      return [];
    }
  });

  // Persist queue on every update
  useEffect(() => {
    if (isBrowser) {
      window.localStorage.setItem(QUEUE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const sendOne = useCallback(
    async (msg: OutgoingMessage) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, status: 'sending' } : m))
      );

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Idempotency-Key': msg.id,
          },
          body: JSON.stringify({ id: msg.id, text: msg.text }),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, status: 'sent' } : m))
        );
      } catch {
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, status: 'queued' } : m))
        );
      }
    },
    [endpoint]
  );

  const flushQueue = useCallback(() => {
    if (!isBrowser || !navigator.onLine) return;
    setMessages((prev) => {
      const pending = prev.filter((m) => m.status === 'queued');
      pending.forEach((msg) => void sendOne(msg));
      return prev;
    });
  }, [sendOne]);

  // Flush automatically when connectivity returns
  useEffect(() => {
    if (!isBrowser) return;
    window.addEventListener('online', flushQueue);
    return () => window.removeEventListener('online', flushQueue);
  }, [flushQueue]);

  const enqueue = useCallback(
    (text: string) => {
      const msg: OutgoingMessage = {
        id:
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now()),
        text,
        status: isBrowser && navigator.onLine ? 'sending' : 'queued',
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, msg]);
      if (isBrowser && navigator.onLine) {
        void sendOne(msg);
      }
    },
    [sendOne]
  );

  return { messages, enqueue, flushQueue };
}

```

```js
// Sync indicator rendering:
function MessageStatusBadge({ status }: { status: MessageStatus }) {
  if (status === 'queued') return <span className="text-amber-600">Waiting for connection</span>;
  if (status === 'sending') return <span className="text-gray-500">Sending...</span>;
  return <span className="text-emerald-600">Sent</span>;
}

```

---

### **10. Request Cancellation (`AbortController`)**

Cancel unnecessary requests automatically when the component unmounts or the user navigates away.

```js
import { useEffect, useState } from 'react';

export function useCancelableFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => res.json() as Promise<T>)
      .then(setData)
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        console.error(err);
      });

    // Cancels the open HTTP request on navigation / unmount
    return () => controller.abort();
  }, [url]);

  return data;
}

```

---

### **11. Request Deduplication (In-Flight Sharing)**

If the navbar and profile page both request `/api/users/me` simultaneously, share the same in-flight `Promise`.

```ts
const inFlightRequests = new Map<string, Promise<unknown>>();

export function dedupedFetchJson<T>(url: string): Promise<T> {
  const existing = inFlightRequests.get(url);
  if (existing) {
    return existing as Promise<T>;
  }

  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json() as Promise<T>;
    })
    .finally(() => {
      // Remove once settled so future refreshes make a fresh call
      inFlightRequests.delete(url);
    });

  inFlightRequests.set(url, promise);
  return promise;
}
```

---

### **12. Request Batching**

Collect individual author ID lookups occurring in the same tick and flush them together in a single batch HTTP call.

```ts
interface BatchEntry<T> {
  id: string;
  resolve: (value: T) => void;
  reject: (err: unknown) => void;
}

export function createBatchLoader<T extends { id: string }>(
  endpoint = "/api/authors/batch",
  windowMs = 15,
) {
  let queue: BatchEntry<T>[] = [];
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const flush = async () => {
    const batch = queue;
    queue = [];
    timerId = null;

    const uniqueIds = Array.from(new Set(batch.map((item) => item.id)));

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: uniqueIds }),
      });

      if (!res.ok) throw new Error(`Batch request failed (${res.status})`);
      const records = (await res.json()) as T[];
      const byId = new Map(records.map((r) => [r.id, r]));

      batch.forEach(({ id, resolve, reject }) => {
        const record = byId.get(id);
        if (record) resolve(record);
        else reject(new Error(`Item not found for id: ${id}`));
      });
    } catch (err) {
      batch.forEach(({ reject }) => reject(err));
    }
  };

  return (id: string): Promise<T> =>
    new Promise<T>((resolve, reject) => {
      queue.push({ id, resolve, reject });
      if (timerId === null) {
        timerId = setTimeout(flush, windowMs);
      }
    });
}

// Usage: 20 feed cards call loadAuthor(id) -> sends ONE POST /api/authors/batch
export const loadAuthor = createBatchLoader<{ id: string; name: string }>();
```
