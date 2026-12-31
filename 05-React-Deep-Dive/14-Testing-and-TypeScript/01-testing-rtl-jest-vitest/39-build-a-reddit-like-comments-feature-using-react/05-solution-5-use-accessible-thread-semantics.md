### **Solution 5: Use accessible thread semantics**

Use semantic lists for comment collections:

```javascript
<ul aria-label="Comments">
  {comments.map((comment) => (
    <li key={comment.id}>
      <CommentItem comment={comment} />
    </li>
  ))}
</ul>
```

Use headings, author information, timestamps, and clearly named action buttons.

Avoid adding `role="tree"` or `role="treeitem"` just because comments are nested. Those roles imply a specific keyboard interaction model that ordinary threaded discussions do not necessarily implement.

**Senior-level consideration:** Accessibility is not just adding ARIA attributes. Test with keyboard-only navigation and screen readers, and ensure that visual hierarchy matches the accessible reading order.

# **9. Senior-level architecture summary**

| Feature              | Frontend technology   | Backend concept                |
| -------------------- | --------------------- | ------------------------------ |
| Infinite scrolling   | IntersectionObserver  | Cursor pagination              |
| Cross-tab votes      | BroadcastChannel      | Authoritative vote state       |
| Real-time comments   | WebSocket             | Pub/sub and event delivery     |
| Popular post scaling | Request deduplication | Redis, rate limiting, indexing |
| Optimistic editing   | useReducer            | Version control / concurrency  |
| Stable sorting       | Derived state         | Deterministic ranking          |
| Offline drafts       | IndexedDB             | Optional synchronization       |
| Accessible nesting   | Semantic HTML, ARIA   | Structured comment hierarchy   |

# **10. Additional senior interview questions**

Try these more challenging scenarios:

1. A WebSocket sends the same comment event three times. How do you guarantee exactly-once UI insertion?
2. A user votes offline and then reconnects. How do you reconcile their vote with a vote made from another device?
3. A user edits a comment while a moderator deletes it. Which operation wins?
4. Redis becomes unavailable during a popular post's traffic spike. How should the API behave?
5. A user scrolls to page 10, changes sorting from Newest to Top. How should pagination reset?
6. A user has 500 unread real-time comments. How would you avoid rendering all of them immediately?
7. How would you design comment search across millions of records?
8. How would you handle a WebSocket connection that reconnects repeatedly?

**The main senior-level principle:** Design the React UI around predictable state transitions, but rely on backend transactions, idempotency, authorization, and event consistency for correctness. React alone cannot solve distributed-system problems.

These are **advanced senior frontend / full-stack interview scenarios**. They go beyond React hooks and test distributed systems, event processing, conflict resolution, caching, database design, and UI performance.

For each scenario, focus on three things:

1. What can go wrong?
2. What is the correct architecture?
3. What happens when the normal flow fails?

# **1. WebSocket sends the same comment event three times. How do you guarantee exactly-once UI insertion?**

**Scenario:** The backend broadcasts the same `COMMENT_CREATED` event three times because of retries or reconnection.

Without protection:

```plaintext
Comment A
Comment A
Comment A
```

### **Solution: Event ID + comment ID deduplication**

The backend should provide a stable event ID and entity ID.

```javascript
{
  eventId: "event-101",
  type: "COMMENT_CREATED",
  payload: {
    commentId: "comment-500",
    text: "React is interesting"
  }
}
```

React reducer:

```javascript
function commentsReducer(state, action) {
  switch (action.type) {
    case "COMMENT_RECEIVED": {
      const comment = action.payload;

      if (state.byId[comment.id]) {
        return state;
      }

      return {
        ...state,
        byId: {
          ...state.byId,
          [comment.id]: comment,
        },
        ids: [...state.ids, comment.id],
      };
    }

    default:
      return state;
  }
}
```

### **Why both IDs?**

| ID          | Purpose                                         |
| ----------- | ----------------------------------------------- |
| `eventId`   | Deduplicate repeated delivery of the same event |
| `commentId` | Prevent inserting the same comment entity twice |

For example, two different events might describe the same comment:

* `COMMENT_CREATED`
* `COMMENT_UPDATED`

They have different event IDs but the same comment ID.

**Senior-level consideration:**

Exactly-once delivery across a distributed system is difficult to guarantee. A practical design uses at-least-once event delivery, idempotent event processing, and deduplication.

Also consider:

* Persisting processed event IDs when durable replay is required.
* Handling out-of-order events using entity versions.
* Reconciling optimistic comments using a client-generated ID or idempotency key.
* Updating an existing entity rather than blindly appending.

**Interview answer:** I would use at-least-once delivery with idempotent processing. The UI stores comments by stable ID, while event IDs and versions help handle duplicate and out-of-order events.

# **2. A user votes offline and reconnects. How do you reconcile their vote with a vote from another device?**

**Scenario:**

A user opens the same post on two devices.

```plaintext
Device A: Offline → Upvote
Device B: Online  → Downvote
```

When Device A reconnects, what happens?

### **First, define the voting model**

For a typical one-vote-per-user-per-comment system, the database stores the user's current vote:

```javascript
{
  userId: "user-1",
  commentId: "comment-1",
  value: -1,
  version: 8
}
```

A vote is a state-setting operation, not an increment/decrement command.

Prefer:

```http
PUT /comments/comment-1/vote
```

```json
{
  "value": 1,
  "expectedVersion": 7
}
```

Avoid blindly sending `increment score` or `decrement score` operations because retries can produce incorrect totals.

### **Recommended reconciliation strategy**

1. Save the offline vote as a pending operation.
2. When online, fetch or compare the authoritative server version.
3. Submit the user's intended vote using an idempotency key and version check.
4. If the version conflicts, fetch the latest vote.
5. Apply the defined conflict policy.
6. Update the UI with the server's authoritative result.

Example:

```javascript
async function syncPendingVote(operation) {
  const response = await api.setVote({
    commentId: operation.commentId,
    value: operation.value,
    idempotencyKey: operation.idempotencyKey,
    expectedVersion: operation.expectedVersion,
  });

  return response;
}
```

### **Conflict policy**

| Strategy                        | Behavior                                              |
| ------------------------------- | ----------------------------------------------------- |
| Last server-accepted write wins | Latest accepted operation becomes current vote        |
| Version conflict                | Ask client to fetch latest state and retry or resolve |
| Device priority                 | A designated device has priority                      |
| Manual conflict resolution      | User chooses the desired state                        |

For a voting application, I would generally use versioned server writes and a clearly defined last-accepted-write policy.

**Important:** Client timestamps alone should not decide which vote wins. Device clocks can be incorrect.

# **3. A user edits a comment while a moderator deletes it. Which operation wins?**

**Scenario:**

```plaintext
User A: Edit comment
Moderator: Delete same comment
```

Both requests reach the backend almost simultaneously.

This is a database concurrency problem.

### **Solution: Atomic state transition**

Represent comment lifecycle explicitly:

```javascript
{
  id: "comment-1",
  text: "Original text",
  status: "ACTIVE",
  version: 5
}
```

Possible statuses:

* `ACTIVE`
* `DELETED`
* `REMOVED_BY_MODERATOR`

### **Edit API**

```sql
UPDATE comments
SET text = ?, version = version + 1
WHERE id = ?
  AND version = ?
  AND status = 'ACTIVE';
```

### **Moderator delete API**

```sql
UPDATE comments
SET status = 'REMOVED_BY_MODERATOR',
    text = NULL,
    version = version + 1
WHERE id = ?
  AND status = 'ACTIVE';
```

The database serializes conflicting writes according to its transaction and isolation behavior.

If deletion commits first, the edit should fail.

If the edit commits first, deletion can subsequently remove it.

**My recommendation:** Moderator deletion should be authoritative. Once a comment is deleted, later edits must not restore it.

Return appropriate errors:

| Situation                    | HTTP status |
| ---------------------------- | ----------- |
| Comment successfully updated | 200         |
| Comment deleted before edit  | 409         |
| Comment doesn't exist        | 404         |
| User lacks edit permission   | 403         |

**Senior-level consideration:** Use transactions and conditional updates. Don't implement conflict resolution solely in React because two different clients may be modifying the same record.

# **4. Redis becomes unavailable during a popular post's traffic spike. How should the API behave?**

**Scenario:**

A popular post receives thousands of requests per second.

Redis becomes unavailable.

Your API normally uses Redis for:

* Comment caching.
* Rate limiting.
* Session or token data.
* WebSocket pub/sub.

### **First: identify Redis's responsibility**

Not every Redis failure should have the same fallback.

| Redis responsibility | Possible failure behavior                                         |
| -------------------- | ----------------------------------------------------------------- |
| Comment cache        | Read from database with protection                                |
| Rate limiting        | Use gateway/local fallback or fail closed for sensitive endpoints |
| Session lookup       | Reject requests if authentication cannot be verified              |
| WebSocket pub/sub    | Temporarily degrade live updates                                  |
| Temporary counters   | Rebuild or reconcile from authoritative data                      |

### **Architecture**

```plaintext
                API Gateway
                     |
                React Clients
                     |
                 Backend API
                     |
              Redis unavailable
                     |
          +----------+----------+
          |                     |
     Cache fallback       Sensitive auth
          |                     |
     Database             Fail closed
```

### **Recommended strategies**

**1. Circuit breaker**

Stop repeatedly calling an unavailable Redis instance.

**2. Controlled database fallback**

Read from the database only when appropriate. Avoid sending every request directly to the database.

**3. Request coalescing**

If 1,000 requests request the same uncached comment page, try to make one database request serve the group.

**4. Backpressure**

Reject or delay excess requests instead of allowing unlimited queues.

**5. Graceful degradation**

The comment page might still work while live updates are temporarily unavailable.

**6. Recovery**

When Redis returns, gradually restore cache traffic and rebuild important cache entries.

### **Important security distinction**

If Redis stores authentication or session state, don't assume an unavailable Redis means the user is authenticated. Security-sensitive operations should fail closed when authentication cannot be established.

**Interview answer:** I would classify Redis dependencies by criticality. Cache failure may allow controlled database fallback, but authentication failure must not bypass security checks. I'd use circuit breakers, backpressure, monitoring, and graceful degradation.

# **5. A user scrolls to page 10, then changes sorting from Newest to Top. How should pagination reset?**

**Scenario:**

The user is browsing:

```plaintext
Sort: Newest
Page: 10
```

They change sorting to:

```plaintext
Sort: Top
```

The existing cursor belongs to the Newest ordering. Reusing it for Top can skip comments or return duplicates.

### **Solution: Reset pagination whenever sort criteria change**

Maintain pagination state separately:

```javascript
const [sortMode, setSortMode] = useState("newest");
const [comments, setComments] = useState([]);
const [cursor, setCursor] = useState(null);
const [hasMore, setHasMore] = useState(true);
const [loading, setLoading] = useState(false);
```

Sorting handler:

```javascript
function handleSortChange(nextSort) {
  if (nextSort === sortMode) return;

  setSortMode(nextSort);
  setComments([]);
  setCursor(null);
  setHasMore(true);
}
```

Fetch data:

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchComments() {
    setLoading(true);

    try {
      const response = await fetch(
        `/api/posts/${postId}/comments?sort=${sortMode}&limit=20`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Unable to load comments");
      }

      const data = await response.json();

      if (!controller.signal.aborted) {
        setComments(data.comments);
        setCursor(data.nextCursor);
        setHasMore(data.hasMore);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  fetchComments();

  return () => controller.abort();
}, [postId, sortMode]);
```

This example handles the first page. Subsequent pages should use a separate pagination action and append deduplicated results.

### **Senior-level considerations**

* Reset the cursor when sorting changes.
* Cancel previous in-flight requests.
* Prevent stale responses from replacing newer results.
* Use separate cursors for different sorting modes if caching page data.
* Include deterministic tie-breakers in backend ordering.
* Consider preserving scroll position only when it makes sense for the UX.

A useful cache key:

```javascript
const queryKey = [
  "comments",
  postId,
  sortMode,
  cursor,
];
```

**Interview answer:** Pagination is tied to the sort order and query parameters. When sorting changes, I reset the cursor, invalidate the previous result set, cancel stale requests, and fetch the first page again.

# **6. A user has 500 unread real-time comments. How would you avoid rendering all of them immediately?**

**Scenario:**

A popular discussion receives 500 new comments while the user is reading an older section.

Immediately inserting all 500 comments can:

* Cause unnecessary React renders.
* Disrupt the user's scroll position.
* Increase DOM size.
* Make the discussion difficult to follow.

### **Solution: Separate incoming events from displayed comments**

Maintain two collections:

```javascript
const [comments, setComments] = useState([]);
const [pendingComments, setPendingComments] = useState([]);
```

When a WebSocket event arrives:

```javascript
function handleIncomingComment(comment) {
  setPendingComments((previous) => {
    if (previous.some((item) => item.id === comment.id)) {
      return previous;
    }

    return [...previous, comment];
  });
}
```

Display a notification:

```javascript
{pendingComments.length > 0 && (
  <button onClick={showNewComments}>
    {pendingComments.length} new comments
  </button>
)}
```

When the user chooses to display them:

```javascript
function showNewComments() {
  setComments((previous) => [
    ...pendingComments,
    ...previous,
  ]);

  setPendingComments([]);
}
```

### **Production improvements**

**1. Batch incoming events**

Instead of updating React state for every WebSocket event, collect events and flush them periodically or in controlled batches.

**2. Virtualize the comment list**

Render only visible comments plus a small overscan region.

**3. Preserve scroll position**

Don't force the reader to jump to the top when new comments arrive.

**4. Deduplicate events**

Use comment IDs and event IDs.

**5. Show unread count**

Allow the user to decide when to display new comments.

**6. Avoid unbounded buffering**

If the user receives thousands of events, use a bounded in-memory buffer and fetch the authoritative comment list from the server when needed.

**Senior-level consideration:** Real-time event processing and React rendering should be decoupled. Receiving an event does not mean the UI must immediately render it.

# **7. How would you design comment search across millions of records?**

**Scenario:** A Reddit-style application has millions of comments. Users need to search for keywords across comments.

A normal frontend filter is not suitable:

```javascript
comments.filter((comment) =>
  comment.text.includes(searchText)
);
```

This only searches comments already downloaded to the browser.

### **Recommended architecture**

**React Search Interface**

**Search API**

**Search Engine (Elasticsearch / OpenSearch)**

**Comment Database**

### **Example search API**

```http
GET /api/comments/search?q=react&postId=123&limit=20
```

Response:

```json
{
  "results": [
    {
      "id": "c101",
      "text": "React performance optimization",
      "author": "Alice"
    }
  ],
  "nextCursor": "search-cursor-20",
  "hasMore": true
}
```

### **React implementation**

```javascript
function CommentSearch({ postId }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/comments/search?q=${encodeURIComponent(query)}&postId=${postId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setResults(data.results);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, postId]);

  return (
    <section>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search comments..."
        aria-label="Search comments"
      />

      {loading && <p>Searching...</p>}

      {results.map((comment) => (
        <article key={comment.id}>
          {comment.text}
        </article>
      ))}
    </section>
  );
}
```

### **Senior-level backend considerations**

| Concern                  | Solution                               |
| ------------------------ | -------------------------------------- |
| Millions of records      | Search engine indexing                 |
| Slow queries             | Index optimization                     |
| Too many search requests | Debouncing and rate limiting           |
| Large result sets        | Cursor/search-after pagination         |
| Search relevance         | Full-text ranking                      |
| Deleted comments         | Index updates and deletion propagation |
| Unauthorized content     | Permission filtering                   |
| Index inconsistency      | Background indexing and reconciliation |

**Important:** Search indexes may be eventually consistent. A newly created comment might not appear in search immediately.

For a production system, use asynchronous indexing, monitor indexing lag, and define how deleted or restricted comments are removed from search results.

**Interview answer:** I would use a dedicated search service such as OpenSearch or Elasticsearch, with asynchronous indexing, cursor-based result pagination, access filtering, and debounced frontend requests.

# **8. How would you handle a WebSocket connection that reconnects repeatedly?**

**Scenario:**

The application connects to a WebSocket server, disconnects, reconnects, and disconnects again.

Possible reasons:

* Network instability.
* Server restart.
* Authentication expiration.
* Load balancer timeout.
* Excessive client connections.
* Incorrect connection cleanup.

### **Solution: Exponential backoff with jitter**

Instead of reconnecting immediately, increase the delay between attempts.

\\[ Delay = \min(BaseDelay \times 2^{attempt}, MaxDelay) \\]

Add random jitter so thousands of clients don't reconnect simultaneously.

Example:

```javascript
function getReconnectDelay(attempt) {
  const baseDelay = 1000;
  const maxDelay = 30000;

  const exponentialDelay = Math.min(
    baseDelay * 2 ** attempt,
    maxDelay
  );

  const jitter = Math.random() * 1000;

  return exponentialDelay + jitter;
}
```

### **Socket.IO example**

Socket.IO already supports reconnection and exponential backoff.

```javascript
import { io } from "socket.io-client";

const socket = io("/", {
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 30000,
  randomizationFactor: 0.5,
});
```

### **React lifecycle management**

```javascript
function usePostSocket(postId, dispatch) {
  useEffect(() => {
    const socket = io("/");

    socket.on("connect", () => {
      socket.emit("JOIN_POST", { postId });
    });

    socket.on("COMMENT_CREATED", (comment) => {
      dispatch({
        type: "COMMENT_RECEIVED",
        payload: comment,
      });
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);
    });

    socket.on("connect_error", (error) => {
      console.error("Socket connection failed:", error);
    });

    return () => {
      socket.disconnect();
    };
  }, [postId, dispatch]);
}
```

For a production application, consider sharing one socket connection across components rather than creating a new connection for every comment list.

### **Additional recovery strategy**

When reconnection succeeds:

```plaintext
Disconnected
    |
    v
Reconnect
    |
    v
Authenticate
    |
    v
Rejoin post room
    |
    v
Request missed events
    |
    v
Deduplicate events
    |
    v
Resume normal updates
```

Maintain a last-processed event sequence or cursor.

Example:

```javascript
{
  postId: "post-123",
  lastProcessedSequence: 1050
}
```

On reconnect:

```http
GET /api/posts/post-123/events?after=1050
```

The backend returns missed events if they are still available. Otherwise, return a fresh snapshot.

### **Senior-level considerations**

* Distinguish temporary network failures from authentication failures.
* Refresh expired credentials before reconnecting, using a safe authentication flow.
* Avoid unlimited reconnect attempts.
* Rejoin authorized rooms after reconnecting.
* Remove duplicate event listeners.
* Clean up sockets on unmount.
* Monitor reconnect frequency.
* Prevent reconnect storms using jitter and server-side connection limits.

**Interview answer:** I would use exponential backoff with jitter, controlled retry limits, authentication-aware reconnect handling, and event replay after reconnection. The client must reconcile missed events rather than assuming the connection never lost data.

# **9. Final senior-level interview revision**

| #   | Scenario                      | Main concept           | Key solution                          |
| --- | ----------------------------- | ---------------------- | ------------------------------------- |
| 1   | Duplicate WebSocket events    | Idempotency            | Event IDs + entity IDs                |
| 2   | Offline vote conflict         | Distributed state      | Versioned writes                      |
| 3   | Edit vs moderator delete      | Concurrency            | Atomic database updates               |
| 4   | Redis outage                  | Resilience             | Circuit breaker + fallback            |
| 5   | Sorting changes at page 10    | Pagination consistency | Reset cursor + cancel stale requests  |
| 6   | 500 unread comments           | Rendering performance  | Buffering + batching + virtualization |
| 7   | Search millions of comments   | Search architecture    | OpenSearch / Elasticsearch            |
| 8   | Repeated WebSocket reconnects | Connection resilience  | Backoff + jitter + event replay       |

## **10. What interviewers expect from a senior developer**

A senior answer should explain not only the implementation, but also the failure behavior.

| Junior-level answer    | Senior-level answer                                    |
| ---------------------- | ------------------------------------------------------ |
| Use WebSocket          | Handle duplicate, missed, and out-of-order events      |
| Use localStorage       | Consider IndexedDB, persistence, and account isolation |
| Use pagination         | Use stable cursor-based pagination                     |
| Use optimistic updates | Include rollback and conflict resolution               |
| Use Redis cache        | Define outage and fallback behavior                    |
| Use React.memo         | Measure renders and virtualize large lists             |
| Use API authorization  | Enforce permissions on every backend operation         |

**The most important principle:** React manages the user interface, but the backend owns data integrity, authorization, concurrency, and durable state. A senior engineer designs both sides to work correctly when requests fail, events repeat, networks disconnect, and multiple users act simultaneously.
