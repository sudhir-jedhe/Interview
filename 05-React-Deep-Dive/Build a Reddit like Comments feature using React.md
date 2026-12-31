I will now generate the Reddit-style threaded comments section application as a self-contained, fully interactive React component.

Here is what is included:

* **Recursive Multi-Level Nesting:** Unlimited depth nesting with interactive left guideline thread bars that highlight on hover and collapse/expand entire child subtrees on click.
* **Vote Engine:** Functional upvote and downvote system with classic Reddit score calculations, optimistic updates, and authentic styling (Reddit Orange `#FF4500` for upvotes, Reddit Periwinkle `#7193FF` for downvotes).
* **Sorting Modes:** Instant sorting across Top (highest score), Newest (timestamp), Oldest, and Most Controversial (high volume with balanced up/down ratios).
* **Inline Editing & Replies:** Contextual reply form at any depth level, inline comment editor with auto-focus, and comment deletion (showing `[deleted]` preserving thread continuity if replies exist).
* **Author Badges & Flair:** Support for `OP` (Original Poster), `MOD` (Moderator), and custom flair badges.
* **Theme & Extras:** Integrated Reddit Dark & Light themes, mock post header for context, keyboard shortcuts, markdown formatting helper preview, and rich interactions.

### Key Highlights of the Implementation

1. **Interactive Collapsible Indentation Guidelines:**

* Left-hand vertical lines indicate thread depth. Hovering highlights the current line in vibrant Reddit Orange (`#ff4500`).
* Clicking either the avatar or the guideline cleanly collapses the comment and all its recursive sub-replies into an expandable summary pill indicating how many comments were minimized.

1. **Reddit Vote Engine:**

* Score updates optimistically based on user state toggles (`up`, `down`, or neutral).
* Authentic Reddit branding: **Orange-red** upvotes and **Periwinkle blue** downvotes.

1. **Flexible Sorting:**

* **Top:** Highest net upvote score.
* **Newest:** Sorted chronologically.
* **Controversial:** Computes a controversy balance ratio based on dense vote activity with balanced up/down distributions.

1. **Author Badges & Formatting:**

* Dynamic badges for **OP** (Original Poster), **MOD** (Moderator), and current logged-in user (`you`).
* Relative timestamps with formatting (`2h ago`, `just now`, etc.).
* Support for soft deletes: deleting a comment with replies converts it into `[comment deleted by user]` to keep the child discussion thread intact.

This is a good senior-level React machine-coding project. It tests much more than recursive rendering: state management, tree traversal, optimistic updates, sorting, accessibility, and component architecture.

However, you've described the requirements and features, but haven't included the actual React implementation yet.

Before implementing it, I'd establish the following architecture.

## **1. Suggested component architecture**

```plaintext
RedditCommentsApp
│
├── PostHeader
├── CommentToolbar
│   ├── SortSelector
│   └── ThemeToggle
│
├── CommentList
│   └── CommentItem (recursive)
│       ├── CommentAvatar
│       ├── AuthorBadges
│       ├── CommentContent
│       ├── VoteControls
│       ├── CommentActions
│       │   ├── ReplyButton
│       │   ├── EditButton
│       │   └── DeleteButton
│       ├── ReplyForm
│       └── CommentList
│
└── MarkdownPreview
```

## **2. Recommended data structure**

Use a normalized comment structure rather than deeply nested React state.

```javascript
const initialComments = {
  c1: {
    id: "c1",
    parentId: null,
    author: "Alice",
    text: "What is your opinion on React Server Components?",
    createdAt: Date.now() - 3600000,
    score: 12,
    userVote: 0,
    children: ["c2", "c3"],
    isDeleted: false,
  },

  c2: {
    id: "c2",
    parentId: "c1",
    author: "Bob",
    text: "They help separate server and client responsibilities.",
    createdAt: Date.now() - 1800000,
    score: 8,
    userVote: 0,
    children: ["c4"],
    isDeleted: false,
  },

  c3: {
    id: "c3",
    parentId: "c1",
    author: "Charlie",
    text: "There are some trade-offs too.",
    createdAt: Date.now() - 900000,
    score: -2,
    userVote: 0,
    children: [],
    isDeleted: false,
  },

  c4: {
    id: "c4",
    parentId: "c2",
    author: "David",
    text: "Agreed. Data fetching is another important consideration.",
    createdAt: Date.now() - 300000,
    score: 4,
    userVote: 0,
    children: [],
    isDeleted: false,
  },
};

const rootCommentIds = ["c1"];
```

Why normalize?

* Updating one comment doesn't require rebuilding the entire nested tree manually.
* Finding a comment by ID is O(1) average lookup with an object or Map.
* Deletion and editing are easier to implement.
* Recursive rendering remains straightforward.

## **3. Important implementation decisions**

| Feature             | Recommended approach                     |
| ------------------- | ---------------------------------------- |
| Recursive comments  | Recursive `CommentItem`                  |
| Comment state       | `useReducer`                             |
| Voting              | Reducer with vote transition logic       |
| Sorting             | Derived data using `useMemo`             |
| Collapse            | `Set` of collapsed comment IDs           |
| Reply/edit forms    | Local component state                    |
| Theme               | Context or CSS variables                 |
| Keyboard navigation | Semantic buttons and accessible controls |
| Optimistic updates  | Local reducer + API reconciliation       |
| Deletion            | Soft delete when replies exist           |

### **Vote transition logic**

Represent votes as:

* `1` = upvote
* `-1` = downvote
* `0` = no vote

```javascript
function calculateVote(score, currentVote, nextVote) {
  return score - currentVote + nextVote;
}
```

For example:

| Current vote | New action | Score change |
| ------------ | ---------- | ------------ |
| 0            | Upvote     | +1           |
| 1            | Upvote     | -1           |
| 0            | Downvote   | -1           |
| -1           | Downvote   | +1           |
| 1            | Downvote   | -2           |
| -1           | Upvote     | +2           |

## **4. Senior-level edge cases**

These are particularly important in an interview:

1. Two vote requests finish out of order. How do you prevent stale responses overwriting newer state?
2. A user deletes a comment while another user is replying to it. What happens?
3. A comment has 10,000 descendants. How do you avoid excessive recursive rendering?
4. The user collapses a parent comment. Should child component state be preserved?
5. A user submits a reply twice because the network is slow. How do you prevent duplicates?
6. The API succeeds, but the response never reaches the browser. How do you reconcile the optimistic update?
7. How do you calculate controversial sorting without confusing it with ordinary score sorting?
8. How do you enforce moderator permissions on the backend?

**Important production distinction:** Optimistic UI is not a substitute for server-side authorization, vote validation, idempotency, or concurrency control.

## **5. Suggested implementation order**

1. Render recursive comments.
2. Add voting and score calculations.
3. Add sorting.
4. Add reply, edit, and delete.
5. Add collapse/expand.
6. Add author badges and timestamps.
7. Add themes and accessibility.
8. Add API integration, optimistic updates, and error recovery.

**One important question before proceeding:** Do you want the complete runnable React application (JSX, CSS, and mock data), or are you asking me to review an implementation you've already written?

Let's work through the **8 senior-level edge cases** as interview questions with practical solutions, architecture decisions, and code examples.

# **1. Two vote requests finish out of order**

**Scenario:** A user upvotes a comment and immediately changes it to a downvote. The downvote request reaches the server first, but the earlier upvote response arrives later.

**Problem:** The UI may display an outdated vote.

**Solution:**

* Assign a monotonically increasing request version to each comment.
* Update the UI optimistically.
* Ignore responses belonging to older versions.
* Prefer server-side versioning or serialized writes for authoritative consistency.

```javascript
const voteVersions = new Map();

async function updateVote(commentId, vote) {
  const version = (voteVersions.get(commentId) || 0) + 1;
  voteVersions.set(commentId, version);

  dispatch({
    type: "VOTE_OPTIMISTIC",
    payload: { commentId, vote },
  });

  try {
    const response = await api.updateVote(commentId, vote);

    if (voteVersions.get(commentId) !== version) {
      return; // Ignore stale response
    }

    dispatch({
      type: "VOTE_SUCCESS",
      payload: response,
    });
  } catch (error) {
    if (voteVersions.get(commentId) === version) {
      dispatch({
        type: "VOTE_FAILURE",
        payload: { commentId, version },
      });
    }
  }
}
```

**Senior-level consideration:** This prevents stale responses from updating the UI, but doesn't guarantee the server processes writes in the intended order. For production, use a server-side vote record with a transaction, version, or other concurrency-control strategy.

# **2. User deletes a comment while another user replies**

**Scenario:**

```plaintext
Parent comment
 ├── Reply A
 └── Reply B
```

The parent is deleted while another user submits Reply C.

**Solution:** Use soft deletion when descendants exist.

```javascript
{
  id: "c1",
  text: null,
  isDeleted: true,
  children: ["c2", "c3"],
}
```

Render:

```javascript
{comment.isDeleted ? (
  <p>[comment deleted by user]</p>
) : (
  <p>{comment.text}</p>
)}
```

Backend responsibilities:

* Preserve the parent ID for existing replies.
* Define whether new replies to deleted comments are allowed.
* Validate the parent still exists.
* Handle concurrent deletion and reply creation transactionally.

**Interview answer:** I would preserve the comment's structural record and soft-delete its content when replies exist, so the conversation hierarchy remains intact.

# **3. A comment has 10,000 descendants**

**Problem:** Recursive rendering can create thousands of React elements and DOM nodes, consuming memory and slowing rendering.

**Solutions:**

1. Paginate replies.
2. Load child comments on demand.
3. Virtualize large comment lists.
4. Collapse inactive branches.
5. Avoid rendering the entire subtree unnecessarily.

Example:

```javascript
function CommentReplies({ commentId, children }) {
  const [visibleCount, setVisibleCount] = useState(20);

  const visibleChildren = children.slice(0, visibleCount);

  return (
    <>
      {visibleChildren.map((child) => (
        <CommentItem key={child.id} comment={child} />
      ))}

      {visibleCount < children.length && (
        <button onClick={() => setVisibleCount((count) => count + 20)}>
          Load more replies
        </button>
      )}
    </>
  );
}
```

For a real application, fetch additional replies from the backend rather than downloading all 10,000 records initially.

**Senior-level consideration:** Deep nesting also risks JavaScript call-stack limits. An iterative traversal or depth limit can help with data processing, but virtualization and pagination are the more important UI solutions.

# **4. Parent comment collapses. Should child state be preserved?**

Consider:

```plaintext
Parent
 ├── Child A (editing)
 └── Child B
```

The user collapses the parent while Child A is being edited.

There are two approaches:

| Approach              | Behavior                                          |
| --------------------- | ------------------------------------------------- |
| Conditional rendering | Children unmount; local state is lost             |
| CSS hiding            | Children remain mounted; local state is preserved |

Example of conditional rendering:

```javascript
{!isCollapsed && (
  <CommentReplies comments={comment.children} />
)}
```

If preserving state is important, store editing state higher in the component tree or in a shared reducer.

**My recommendation:** For a Reddit-style interface, unmounting collapsed descendants is generally reasonable for performance. Preserve important drafts in parent-managed state or a draft store if the product requires it.

# **5. User submits a reply twice**

**Scenario:** The user clicks Submit twice because the network is slow.

**Problem:** Two identical comments might be created.

**Frontend solution:**

```javascript
const [isSubmitting, setIsSubmitting] = useState(false);

async function handleReplySubmit(text) {
  if (isSubmitting || !text.trim()) return;

  setIsSubmitting(true);

  try {
    await api.createReply({
      parentId,
      text: text.trim(),
    });
  } finally {
    setIsSubmitting(false);
  }
}
```

Disable the button:

```javascript
<button disabled={isSubmitting}>
  {isSubmitting ? "Submitting..." : "Reply"}
</button>
```

**Backend solution:** Use an idempotency key.

```http
POST /comments
Idempotency-Key: 9d8f7a12-unique-request-id
```

The backend stores the key and returns the original result if the same operation is retried.

Frontend disabling alone is not sufficient because duplicate requests can originate from retries, multiple tabs, or other clients.

# **6. API succeeds, but browser never receives the response**

This is a particularly important distributed-systems scenario.

**Example:**

1. User submits a comment.
2. Backend saves it successfully.
3. Network connection drops.
4. Browser never receives the response.
5. User retries.
6. Duplicate comment may be created.

**Solution: Idempotency + reconciliation**

```plaintext
Client
  |
  | POST comment + idempotency key
  |
Backend
  |
  | Save comment and idempotency result
  |
Database
  |
  X Response lost
  |
Client retries using same key
  |
Backend returns original result
```

The frontend should:

* Keep the same idempotency key when retrying the same logical operation.
* Mark the optimistic comment as pending or uncertain.
* Retry safely.
* Reconcile using the authoritative server response.

For more complex applications, provide a way to query operation status.

**Senior-level answer:** A timeout does not mean the server operation failed. I treat the outcome as uncertain and use idempotency and reconciliation rather than blindly creating another comment.

# **7. How do you calculate controversial sorting?**

Controversial sorting should consider both vote volume and disagreement.

For example:

| Comment | Upvotes | Downvotes | Score |
| ------- | ------- | --------- | ----- |
| A       | 100     | 2         | 98    |
| B       | 50      | 48        | 2     |
| C       | 10      | 0         | 10    |
| D       | 20      | 20        | 0     |

Comment B is more controversial than A because the votes are much more balanced.

A simple illustrative score:

\\[ C = (U+D)\times\left(1-\frac{|U-D|}{U+D}\right) \\]

Where:

* \\(U\\) = upvotes
* \\(D\\) = downvotes
* \\(C\\) = controversy score

```javascript
function getControversyScore(upvotes, downvotes) {
  const total = upvotes + downvotes;

  if (total === 0) return 0;

  return total * (1 - Math.abs(upvotes - downvotes) / total);
}
```

This simplifies to:

\\[ C = 2 \times \min(U,D) \\]

This is an illustrative sorting metric, not a claim about Reddit's proprietary ranking algorithm.

**Important:** Keep total vote counts separately from the net score. Net score alone cannot identify controversial comments.

# **8. How do you enforce moderator permissions?**

**Scenario:** A normal user modifies a request to delete another user's comment.

Hiding the delete button in React is not security.

**Frontend:**

```javascript
{currentUser.role === "MOD" && (
  <button onClick={handleDelete}>
    Delete comment
  </button>
)}
```

**Backend:**

```javascript
async function deleteComment(req, res) {
  const user = req.user;
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    return res.status(404).json({
      message: "Comment not found",
    });
  }

  const isOwner = comment.authorId.equals(user.id);
  const isModerator = await permissionService.canModerate(
    user.id,
    comment.postId
  );

  if (!isOwner && !isModerator) {
    return res.status(403).json({
      message: "Permission denied",
    });
  }

  await Comment.updateOne(
    { _id: comment.id },
    { $set: { isDeleted: true, text: null } }
  );

  return res.json({ success: true });
}
```

**Production considerations:**

* Authenticate every protected request.
* Check permissions on the server.
* Scope moderator permissions to the relevant community or post.
* Use database transactions where concurrent operations matter.
* Record moderation actions in an audit log.
* Never trust roles or permissions supplied by the browser.

# **9. Senior interview summary**

| Scenario                   | Key engineering concept                          |
| -------------------------- | ------------------------------------------------ |
| Out-of-order votes         | Race conditions and concurrency control          |
| Delete parent with replies | Soft deletion and referential integrity          |
| 10,000 descendants         | Virtualization and pagination                    |
| Collapse parent            | React component lifecycle and state preservation |
| Duplicate reply            | Idempotency                                      |
| Lost API response          | Distributed-system reconciliation                |
| Controversial sorting      | Ranking algorithms                               |
| Moderator permissions      | Server-side authorization                        |

## **10. Additional senior-level challenges**

Try these next:

1. How would you implement infinite scrolling without duplicate comments?
2. How would you synchronize votes across two browser tabs?
3. How would you handle real-time comments using WebSockets?
4. How would you prevent a popular post from overwhelming the comments API?
5. How would you implement optimistic comment editing with rollback?
6. How would you maintain stable sorting when scores change while the user is reading?
7. How would you support offline comment drafts?
8. How would you prevent deeply nested comments from becoming inaccessible to keyboard and screen-reader users?

**Key takeaway:** A senior React developer must think beyond rendering components. This application involves concurrency, data integrity, distributed systems, authorization, accessibility, and performance—not just React hooks.

These 8 scenarios are excellent for a **Senior React Developer interview** because they test frontend architecture, API design, concurrency, browser capabilities, accessibility, and distributed systems.

Let's go through each with a real-world example, implementation, and senior-level considerations.

# **1. How would you implement infinite scrolling without duplicate comments?**

**Scenario:** A Reddit post has 10,000 comments. Instead of loading everything, the application loads 20 comments at a time.

### **Architecture**

```plaintext
Initial request
    |
    v
GET /posts/123/comments?limit=20
    |
    v
Return comments + nextCursor
    |
    v
User reaches bottom
    |
    v
GET /posts/123/comments?cursor=abc&limit=20
    |
    v
Merge comments without duplicates
```

### **Recommended solution: Cursor-based pagination**

Use cursor pagination instead of offset pagination.

```javascript
{
  comments: [...],
  nextCursor: "comment_120",
  hasMore: true
}
```

React implementation:

```javascript
import { useCallback, useRef, useState } from "react";

function useInfiniteComments(postId) {
  const [comments, setComments] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const loadingRef = useRef(false);
  const seenIds = useRef(new Set());

  const loadComments = useCallback(async () => {
    if (loadingRef.current || !hasMore) return;

    loadingRef.current = true;
    setLoading(true);

    try {
      const response = await fetch(
        `/api/posts/${postId}/comments?limit=20&cursor=${nextCursor ?? ""}`
      );

      if (!response.ok) throw new Error("Failed to load comments");

      const data = await response.json();

      const uniqueComments = data.comments.filter((comment) => {
        if (seenIds.current.has(comment.id)) return false;

        seenIds.current.add(comment.id);
        return true;
      });

      setComments((previous) => [...previous, ...uniqueComments]);
      setNextCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch (error) {
      console.error(error);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [postId, nextCursor, hasMore]);

  return { comments, loading, hasMore, loadComments };
}
```

Trigger loading with `IntersectionObserver`:

```javascript
useEffect(() => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      loadComments();
    }
  });

  const element = loaderRef.current;

  if (element) observer.observe(element);

  return () => observer.disconnect();
}, [loadComments]);
```

### **Important senior-level considerations**

* Use stable comment IDs, not array indexes.
* Deduplicate comments by ID.
* Prevent concurrent pagination requests.
* Reset cursor and deduplication state when `postId` changes.
* Use cursor pagination with deterministic ordering, such as `(createdAt, id)`.
* Handle failed requests so users can retry.
* Consider virtualization for thousands of loaded comments.

**Interview answer:** I prefer cursor-based pagination with a stable ordering key, an in-flight request guard, and ID-based deduplication. This prevents duplicate comments when pages overlap or multiple scroll events occur.

# **2. How would you synchronize votes across two browser tabs?**

**Scenario:**

A user opens the same Reddit post in two tabs.

* Tab A upvotes a comment.
* Tab B should reflect the updated vote without requiring a refresh.

### **Solution: BroadcastChannel API**

The browser provides `BroadcastChannel` for communication between same-origin tabs.

[Handling duplicate tabs in browser: Ensuring single session activity with BroadcastChannel | by Parth Maheshwari | Medium](https://images.openai.com/static-rsc-4/iUOKimFmLlp0_ebnMDLvO-dRxrGZdTOE3CP3uYds-FNvyPGqtxkRpgmNlXADwIXnrDfPHdA7g-4Nw61qpXFiH1zkBWeZMUgBxTcwo967dkykwYcWVu_lBLK0zlFsE2OOVwCxMmLdswU9jrgk2Widp3RLzjey4dlhUm7yxAt9eeo?purpose=inline)

[medium.com](https://medium.com/%40parthmaheshwari/handling-duplicate-tabs-in-browser-ensuring-single-session-activity-with-broadcastchannel-635cf48877f4?utm_source=chatgpt.com)

Tab A:

```javascript
const channel = new BroadcastChannel("comment-votes");

function broadcastVote(commentId, vote, version) {
  channel.postMessage({
    type: "VOTE_UPDATED",
    commentId,
    vote,
    version,
  });
}
```

Tab B:

```javascript
const channel = new BroadcastChannel("comment-votes");

channel.onmessage = (event) => {
  const message = event.data;

  if (message.type === "VOTE_UPDATED") {
    dispatch({
      type: "SYNC_VOTE",
      payload: message,
    });
  }
};
```

Cleanup:

```javascript
useEffect(() => {
  const channel = new BroadcastChannel("comment-votes");

  channel.onmessage = (event) => {
    dispatch({
      type: "SYNC_VOTE",
      payload: event.data,
    });
  };

  return () => channel.close();
}, []);
```

### **Other approaches**

| Technology                   | Use case                                           |
| ---------------------------- | -------------------------------------------------- |
| BroadcastChannel             | Same-origin tabs                                   |
| localStorage + storage event | Simple cross-tab notifications                     |
| SharedWorker                 | Shared processing across tabs                      |
| WebSocket                    | Synchronization across different users and devices |

**Important:** BroadcastChannel is not the source of truth. It only communicates between tabs.

The backend must persist votes and resolve concurrent updates. A tab should reconcile with the server rather than blindly trusting another tab's message.

**Senior interview answer:** I would use BroadcastChannel for immediate cross-tab synchronization, backed by the server as the authoritative source of vote state.

# **3. How would you handle real-time comments using WebSockets?**

**Scenario:** User A posts a comment. User B is viewing the same post and should see it immediately without refreshing.

### **Architecture**

[Designing a Real-time Chat App (WhatsApp, Slack) | by Arvind Kumar | Medium](https://images.openai.com/static-rsc-4/Emu6pRxFnHNoclQXJ-8CRboXFz-_2V1hLSM60k5Q6bcptlmjYoE-CjVjGnGV_sx5gIqpm7T8gWI661o10degD9MZ25pFwG4j_7c4kxG5mlPuF7gRJK_3iPgUNkzf76AU4NKBrU-NiNLMQjuSl3GJRjs7ohCjMJBAINMLDU3iaUA?purpose=inline)

[codefarm0.medium.com](https://codefarm0.medium.com/designing-a-real-time-chat-app-whatsapp-slack-bf17912356d7?utm_source=chatgpt.com)

```plaintext
React Client A
      |
      | POST comment
      v
Backend API
      |
      v
Database
      |
      v
WebSocket Server
      |
      | COMMENT_CREATED
      v
React Client B
```

### **Backend event example**

```javascript
io.to(`post:${postId}`).emit("COMMENT_CREATED", {
  id: comment.id,
  postId,
  author: comment.author,
  text: comment.text,
  createdAt: comment.createdAt,
});
```

### **React implementation**

```javascript
import { useEffect } from "react";
import { io } from "socket.io-client";

function useCommentSocket(postId, dispatch) {
  useEffect(() => {
    const socket = io("/");

    socket.emit("JOIN_POST", { postId });

    socket.on("COMMENT_CREATED", (comment) => {
      dispatch({
        type: "COMMENT_RECEIVED",
        payload: comment,
      });
    });

    socket.on("COMMENT_DELETED", ({ commentId }) => {
      dispatch({
        type: "COMMENT_DELETED",
        payload: { commentId },
      });
    });

    return () => {
      socket.emit("LEAVE_POST", { postId });
      socket.disconnect();
    };
  }, [postId, dispatch]);
}
```

### **Important production considerations**

1. Authenticate WebSocket connections.
2. Authorize users before joining post rooms.
3. Validate all incoming events.
4. Deduplicate events using event IDs.
5. Reconnect automatically after connection loss.
6. Handle events arriving out of order.
7. Use database persistence before broadcasting.
8. Support multiple WebSocket servers using a shared pub/sub adapter.

**Important senior-level issue:**

What happens when a user disconnects for 30 seconds?

They may miss comments.

Solution:

* Maintain event IDs or sequence numbers.
* On reconnection, request missed events.
* Fetch a fresh snapshot if the event history is unavailable.
* Deduplicate events already received.

WebSockets provide transport, not guaranteed durable message delivery.

# **4. How would you prevent a popular post from overwhelming the comments API?**

**Scenario:** A popular post receives 100,000 simultaneous visitors.

If every visitor continuously requests comments, the backend may become overloaded.

### **Solution: Multiple layers of optimization**

**React clients**

**CDN / API Gateway / Rate Limiting**

**Cache (Redis)**

**Backend + Database**

### **Optimization strategies**

| Strategy              | Benefit                                       |
| --------------------- | --------------------------------------------- |
| Cursor pagination     | Avoid fetching all comments                   |
| Redis caching         | Reduce database reads                         |
| CDN caching           | Reduce origin traffic for cacheable responses |
| Rate limiting         | Prevent excessive requests                    |
| Request deduplication | Avoid duplicate concurrent requests           |
| WebSocket events      | Reduce frequent polling                       |
| Virtualization        | Reduce browser rendering work                 |
| Database indexes      | Speed up comment retrieval                    |

Example Redis caching:

```javascript
async function getComments(postId, cursor) {
  const cacheKey = `comments:${postId}:${cursor ?? "first"}`;

  const cached = await redis.get(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  const comments = await Comment.find({
    postId,
  })
    .sort({ createdAt: -1, _id: -1 })
    .limit(20);

  await redis.set(cacheKey, JSON.stringify(comments), {
    EX: 30,
  });

  return comments;
}
```

This is illustrative: production cursor filtering must use the cursor's ordering values, and cache invalidation must account for newly created, edited, deleted, or reordered comments.

**Senior-level considerations:**

* Cache only appropriate data.
* Avoid caching personalized vote state as if it were shared public data.
* Use cache invalidation or short TTLs.
* Protect against cache stampedes.
* Monitor p95/p99 latency, database connections, cache hit ratio, and error rate.
* Apply backpressure when the system is overloaded.

**Interview answer:** I would combine cursor pagination, caching, rate limiting, request deduplication, database indexing, and controlled real-time delivery.

# **5. How would you implement optimistic comment editing with rollback?**

**Scenario:**

A user edits a comment.

The UI should update immediately without waiting for the API.

If the API fails, restore the original content.

### **Flow**

```plaintext
Original comment
      |
      v
Save original snapshot
      |
      v
Update UI immediately
      |
      v
Send API request
      |
      ├── Success → Confirm server response
      |
      └── Failure → Restore previous state
```

### **React implementation**

```javascript
async function editComment(commentId, newText) {
  const originalComment = comments.find(
    (comment) => comment.id === commentId
  );

  if (!originalComment) return;

  dispatch({
    type: "UPDATE_OPTIMISTIC",
    payload: { commentId, text: newText },
  });

  try {
    const response = await api.updateComment(commentId, newText);

    dispatch({
      type: "UPDATE_SUCCESS",
      payload: response,
    });
  } catch (error) {
    dispatch({
      type: "UPDATE_ROLLBACK",
      payload: {
        commentId,
        originalComment,
      },
    });
  }
}
```

### **Senior-level problem: Concurrent editing**

Suppose:

* Tab A edits comment to "Hello".
* Tab B edits the same comment to "Hi".
* Tab A's response arrives after Tab B's.

Blind rollback can overwrite newer data.

Use optimistic concurrency control.

Example API payload:

```json
{
  "text": "Updated comment",
  "version": 5
}
```

Backend updates only if the stored version matches.

```sql
UPDATE comments
SET text = ?, version = version + 1
WHERE id = ? AND version = ?;
```

If zero rows are updated, return a conflict response such as HTTP 409.

**Interview answer:** I use optimistic updates with a previous-state snapshot, but for concurrent editing I also use server-side version checks to prevent lost updates.

# **6. How would you maintain stable sorting when scores change while the user is reading?**

**Scenario:**

The user selects Top comments.

Initially:

```plaintext
Comment A: 100 votes
Comment B: 80 votes
Comment C: 50 votes
```

A new vote changes Comment C to 120.

Should C immediately jump above A while the user is reading?

That can be disruptive.

### **Solution: Separate displayed order from live score**

Maintain:

* Current comment data.
* Displayed ordering.
* Pending reorder indicator.

```javascript
const [sortMode, setSortMode] = useState("top");
const [hasNewRanking, setHasNewRanking] = useState(false);
const [displayedIds, setDisplayedIds] = useState([]);
```

When a vote arrives:

```javascript
function handleVoteUpdate(comment) {
  dispatch({
    type: "UPDATE_SCORE",
    payload: comment,
  });

  setHasNewRanking(true);
}
```

When the user chooses to refresh ordering:

```javascript
function refreshRanking() {
  const sorted = [...comments].sort(
    (a, b) => b.score - a.score
  );

  setDisplayedIds(sorted.map((comment) => comment.id));
  setHasNewRanking(false);
}
```

Show a notification:

```javascript
{hasNewRanking && (
  <button onClick={refreshRanking}>
    New comment rankings available
  </button>
)}
```

### **Important sorting details**

Use deterministic tie-breakers:

```javascript
function compareTop(a, b) {
  return (
    b.score - a.score ||
    b.createdAt - a.createdAt ||
    a.id.localeCompare(b.id)
  );
}
```

This prevents unstable ordering when scores are equal.

For very large comment lists, avoid sorting the complete dataset after every vote. Consider server-side ranking, incremental updates, and pagination.

**Interview answer:** I separate live comment data from the displayed ordering. This prevents comments from jumping around while the user is reading, while still allowing them to refresh the ranking.

# **7. How would you support offline comment drafts?**

**Scenario:**

A user writes a long reply, but the internet connection disappears before submission.

The application should preserve the draft.

### **Architecture**

```plaintext
User types comment
       |
       v
React state
       |
       v
IndexedDB
       |
       v
Internet unavailable
       |
       v
Draft remains saved
       |
       v
Connection restored
       |
       v
User reviews and submits
```

### **Why IndexedDB?**

| Storage        | Suitable use                     |
| -------------- | -------------------------------- |
| React state    | Current editing session          |
| localStorage   | Small, simple preferences        |
| sessionStorage | Temporary tab-specific data      |
| IndexedDB      | Larger structured offline drafts |

Example:

```javascript
async function saveDraft(draft) {
  const db = await openDraftDatabase();

  return db.put("drafts", {
    ...draft,
    updatedAt: Date.now(),
  });
}

async function getDrafts() {
  const db = await openDraftDatabase();

  return db.getAll("drafts");
}
```

Here, `openDraftDatabase()` represents an IndexedDB wrapper, for example using the `idb` library.

### **React integration**

```javascript
function ReplyEditor({ postId, parentId }) {
  const [text, setText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      saveDraft({
        id: `${postId}:${parentId ?? "root"}`,
        postId,
        parentId,
        text,
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [text, postId, parentId]);

  return (
    <textarea
      value={text}
      onChange={(event) => setText(event.target.value)}
      placeholder="Write a comment..."
    />
  );
}
```

### **Senior-level considerations**

* Debounce draft persistence.
* Handle IndexedDB errors and storage limitations.
* Support multiple drafts.
* Associate drafts with the correct account.
* Clear drafts after successful submission.
* Handle logout and account switching.
* Don't automatically publish drafts when the user reconnects.
* Consider encryption and data sensitivity on shared devices.

**Important:** Offline draft storage and automatic offline submission are different features. Start with preserving drafts; add an outbox and retry policy only if the product explicitly requires it.

# **8. How would you prevent deeply nested comments from becoming inaccessible?**

**Scenario:**

```plaintext
Comment 1
 └── Comment 2
      └── Comment 3
           └── Comment 4
                └── Comment 5
```

Deep indentation can make the interface difficult to navigate, particularly for keyboard and screen-reader users.

### **Solution 1: Limit visual indentation**

Instead of adding another 24px for every depth:

```javascript
const indentation = Math.min(depth * 20, 80);
```

```javascript
<div style={{ paddingLeft: indentation }}>
  {children}
</div>
```

This avoids consuming the entire horizontal viewport.

### **Solution 2: Semantic HTML**

Use semantic buttons and appropriate labels.

```javascript
<button
  type="button"
  aria-expanded={!isCollapsed}
  aria-controls={`replies-${comment.id}`}
  onClick={toggleCollapse}
>
  {isCollapsed ? "Expand replies" : "Collapse replies"}
</button>
```

For vote controls:

```javascript
<button
  type="button"
  aria-label={`Upvote comment by ${comment.author}`}
  aria-pressed={comment.userVote === 1}
  onClick={handleUpvote}
>
  Upvote
</button>
```

### **Solution 3: Keyboard accessibility**

Support:

* Tab and Shift+Tab to move between controls.
* Enter and Space to activate buttons.
* Escape to close reply/edit interfaces when appropriate.
* Predictable focus after collapsing or deleting comments.
* Visible focus indicators.

### **Solution 4: Manage focus after collapse**

If a user collapses a parent containing the currently focused reply button, move focus to the collapse control. Don't leave focus inside content that has become hidden or unmounted.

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
