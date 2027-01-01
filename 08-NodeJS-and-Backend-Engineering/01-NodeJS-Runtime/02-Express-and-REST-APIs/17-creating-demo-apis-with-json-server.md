# Setup & Installation

**`json-server`** lets you spin up a full, zero-code fake REST API with persistent CRUD operations from a single JSON file in under a minute—ideal for frontend prototyping, mocking backend endpoints, and testing HTTP clients.

---

### 1. Setup & Installation

Create a project folder, install `json-server` (or run it directly via `npx`), and create a `db.json` file:

```bash
mkdir demo-api && cd demo-api
npm init -y
npm install -D json-server

```

Create **`db.json`** in the root directory. Each top-level key becomes a REST resource endpoint, and every item inside an array should have an `id` field:

```json
{
  "users": [
    { "id": "1", "name": "Aarav Sharma", "role": "admin", "active": true },
    { "id": "2", "name": "Diya Nair", "role": "editor", "active": true }
  ],
  "posts": [
    {
      "id": "101",
      "title": "Getting Started with json-server",
      "views": 120,
      "userId": "1"
    },
    { "id": "102", "title": "Mocking REST APIs", "views": 85, "userId": "2" }
  ],
  "settings": {
    "theme": "dark",
    "version": "1.0.0"
  }
}
```

Start the server (default port is `3000`):

```bash
npx json-server db.json

```

_(Tip: Add `"api": "json-server db.json --port 4000"` to `package.json` under `"scripts"` to customize the port.)_

---

### 2. Built-In REST Endpoints

`json-server` automatically generates standard REST routes and persists changes (`POST`, `PUT`, `PATCH`, `DELETE`) directly back to `db.json`:

| HTTP Method  | Endpoint     | Action                                                    |
| ------------ | ------------ | --------------------------------------------------------- |
| **`GET`**    | `/posts`     | Fetch all posts                                           |
| **`GET`**    | `/posts/101` | Fetch a single post by `id`                               |
| **`POST`**   | `/posts`     | Create a new post (auto-generates `id` if omitted)        |
| **`PUT`**    | `/posts/101` | Replace the entire post object                            |
| **`PATCH`**  | `/posts/101` | Partially update specific fields on the post              |
| **`DELETE`** | `/posts/101` | Delete the post                                           |
| **`GET`**    | `/settings`  | Fetch or update (`PUT`/`PATCH`) singular object resources |

---

### 3. Querying, Filtering, Sorting & Pagination

`json-server` (v1+) supports rich query parameters out of the box:

- **Filter by exact field:** `GET /posts?userId=1` or nested fields `GET /users?address.city=Mumbai`
- **Comparison operators (`_gt`, `_gte`, `_lt`, `_lte`, `_ne`):**

```http
GET /posts?views_gte=100

```

- **Pagination (`_page` and `_per_page`):**

```http
GET /posts?_page=1&_per_page=5

```

- **Sorting (`_sort` — prefix with `-` for descending):**

```http
GET /posts?_sort=-views,title

```

- **Relationships (`_embed`):** Include child records using foreign keys (`<parentSingular>Id`, e.g., `userId`):

```http
GET /users/1?_embed=posts

```

---

### 4. Practical Tips for Frontend Development

- **Simulate Network Latency:** Use browser DevTools throttling or wrap `fetch` calls with a small delay helper when testing loading spinners and skeletons.
- **Resetting Data Easily:** Keep a `db.seed.json` copy alongside `db.json` so you can restore clean test data anytime during automated tests or demos.
- **String IDs Recommended:** In `json-server` v1+, storing `"id": "1"` as strings avoids type-mismatch issues when querying `/posts/1` via URL parameters.

  Here is a complete guide covering all three areas: extending `json-server` with custom routes and auth middleware, comparing `json-server` with Mock Service Worker (MSW), and connecting a React app with clean `fetch` and error handling.

---

## 1. Custom Routes, Middleware, and Auth Headers in `json-server`

When you need custom URL paths (such as `/api/v1/*`), simulated network latency, or bearer-token authentication checks, configure `json-server` programmatically or via a `routes.json` file.

_(Note: In `json-server` v1+, the CLI moved away from `--middlewares` and `--routes` flags in favor of programmatic usage or Express/Polka wrappers. If using `json-server@0.17.4` or custom Express/Node wrappers, the pattern below gives you full control.)_

### A. Custom Route Rewrites (`routes.json`)

Create a `routes.json` file to map clean API prefixes or custom endpoints to your `db.json` resources:

```json
{
  "/api/v1/*": "/$1",
  "/posts/:id/comments": "/comments?postId=:id",
  "/articles?tag=:tag": "/posts?category=:tag"
}
```

### B. Programmatic Server with Auth Middleware & Artificial Delay (`server.js`)

Using `json-server@0.17.4` (the most widely used version for custom Express middleware), create a `server.js` file to intercept requests, enforce an `Authorization` header on mutating routes, and inject realistic latency:

```javascript
const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

// 1. Default middlewares (logger, static, cors, no-cache)
server.use(middlewares);
server.use(jsonServer.bodyParser);

// 2. Simulate realistic network delay (e.g., 400ms)
server.use((req, res, next) => {
  setTimeout(next, 400);
});

// 3. Custom Auth Middleware (protect POST, PUT, PATCH, DELETE)
server.use((req, res, next) => {
  const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(req.method);
  const authHeader = req.headers.authorization;

  if (isMutation && authHeader !== "Bearer demo-secret-token") {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Missing or invalid Bearer token.",
    });
  }

  // Automatically stamp createdAt on new records
  if (req.method === "POST") {
    req.body.createdAt = new Date().toISOString();
  }

  next();
});

// 4. Custom Login Endpoint
server.post("/api/v1/login", (req, res) => {
  const { email } = req.body ?? {};
  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }
  return res.json({ token: "demo-secret-token", user: { email } });
});

// 5. Apply custom route rewrites & mount router
server.use(
  jsonServer.rewriter({
    "/api/v1/*": "/$1",
  }),
);
server.use(router);

server.listen(4000, () => {
  console.log("Demo API running at http://localhost:4000/api/v1");
});
```

Run it with `node server.js`.

---

## 2. `json-server` vs. MSW (Mock Service Worker)

Both tools let you build against realistic HTTP endpoints before a backend exists, but they operate at different layers of the network stack.

| Feature               | `json-server`                                                            | Mock Service Worker (MSW)                                                                         |
| --------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| **Architecture**      | Standalone local Node HTTP server (`localhost:3000`).                    | Intercepts requests inside the browser (via Service Worker) or Node (via request interception).   |
| **Setup Effort**      | **Zero code** — requires only a `db.json` file.                          | Requires defining request handlers (`http.get(...)`) in JavaScript/TypeScript.                    |
| **Data Persistence**  | **Built-in** — `POST`/`PATCH`/`DELETE` write directly back to `db.json`. | **In-memory only** (resets on page reload unless wired to `localStorage` or `@mswjs/data`).       |
| **Automated Testing** | Requires spinning up an external server process during CI/tests.         | **First-class** — shares the exact same handlers across browser dev, Vitest/Jest, and Playwright. |
| **GraphQL Support**   | REST only.                                                               | Supports both **REST** and **GraphQL**.                                                           |
| **Custom Edge Cases** | Requires custom Node/Express middleware.                                 | Trivial per-request overrides (`server.use(...)` to test `500` errors or timeouts).               |

**When to choose which:**

- **Choose `json-server**` when you want instant persistent CRUD prototyping without writing handler boilerplate, or when multiple local clients (web + mobile emulator) need to share the same mock backend.
- **Choose MSW** when you want your mocks version-controlled alongside frontend code, zero extra terminal processes, and seamless reuse in unit/integration tests.

---

## 3. Connecting a React App to `json-server` with `fetch` and Error Handling

Remember that `fetch()` **does not reject on HTTP error statuses** (`401`, `404`, `500`)—it only rejects on network failures. Always check `response.ok` and support `AbortController` to cancel stale requests when components unmount.

```js
import { useState, useEffect } from "react";

const API_BASE = "http://localhost:4000/api/v1";
const AUTH_TOKEN = "Bearer demo-secret-token";

// Reusable fetch wrapper with HTTP status & JSON error handling
async function apiClient(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: AUTH_TOKEN,
      ...(options.headers ?? {}),
    },
  });

  // Parse body safely (204 No Content has an empty body)
  const data =
    response.status !== 204 ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    throw new Error(
      data?.message ?? `Request failed with status ${response.status}`,
    );
  }

  return data;
}

export default function PostsManager() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // 1. Fetch posts on mount with AbortController cleanup
  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        setLoading(true);
        setError(null);
        const data = await apiClient("/posts", { signal: controller.signal });
        setPosts(data ?? []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message ?? "Failed to load posts.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  // 2. Create a new post (POST)
  async function handleAddPost(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    try {
      setSubmitting(true);
      setError(null);
      const created = await apiClient("/posts", {
        method: "POST",
        body: JSON.stringify({ title: trimmed, views: 0 }),
      });
      setPosts((prev) => [...prev, created]);
      setTitle("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // 3. Delete a post (DELETE)
  async function handleDeletePost(id) {
    try {
      setError(null);
      await apiClient(`/posts/${id}`, { method: "DELETE" });
      setPosts((prev) => prev.filter((post) => post.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Loading posts...</p>;

  return (
    <div>
      <h2>Demo API Posts</h2>

      {error && (
        <p role="alert" style={{ color: "crimson" }}>
          Error: {error}
        </p>
      )}

      <form onSubmit={handleAddPost}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New post title..."
          disabled={submitting}
        />
        <button type="submit" disabled={submitting || !title.trim()}>
          {submitting ? "Saving..." : "Add Post"}
        </button>
      </form>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            {post.title} ({post.views ?? 0} views){" "}
            <button onClick={() => handleDeletePost(post.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

Here is a complete, end-to-end setup covering all three enhancements: seeding `json-server` with realistic relational data using Faker.js, extracting a reusable `useApi` hook with `AbortController` and retry support, and wiring up optimistic UI updates with automatic rollback.

---

## 1. Seed `json-server` with Dynamic Fake Data (`@faker-js/faker`)

Install `@faker-js/faker` as a dev dependency:

```bash
npm install -D @faker-js/faker

```

Create a **`seed.js`** script that generates relational `users`, `posts`, and `comments` with consistent foreign keys (`userId`, `postId`) and deterministic seeding (`faker.seed(42)`) so your test data stays predictable across resets:

```javascript
// seed.js
import { writeFileSync } from "node:fs";
import { faker } from "@faker-js/faker";

// Lock seed for reproducible datasets (remove for random data every run)
faker.seed(42);

function generateDatabase({
  userCount = 5,
  postsPerUser = 3,
  commentsPerPost = 2,
} = {}) {
  const users = Array.from({ length: userCount }, (_, i) => ({
    id: String(i + 1),
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    avatar: faker.image.avatar(),
    role: i === 0 ? "admin" : faker.helpers.arrayElement(["editor", "viewer"]),
  }));

  const posts = [];
  const comments = [];
  let postIdCounter = 101;
  let commentIdCounter = 1001;

  for (const user of users) {
    for (let p = 0; p < postsPerUser; p++) {
      const postId = String(postIdCounter++);
      posts.push({
        id: postId,
        userId: user.id,
        title: faker.hacker.phrase(),
        body: faker.lorem.paragraphs(2),
        views: faker.number.int({ min: 10, max: 5000 }),
        published: faker.datatype.boolean(0.8),
        createdAt: faker.date.recent({ days: 30 }).toISOString(),
      });

      for (let c = 0; c < commentsPerPost; c++) {
        const commenter = faker.helpers.arrayElement(users);
        comments.push({
          id: String(commentIdCounter++),
          postId,
          userId: commenter.id,
          text: faker.lorem.sentence(),
          createdAt: faker.date.recent({ days: 7 }).toISOString(),
        });
      }
    }
  }

  return { users, posts, comments };
}

const db = generateDatabase();
writeFileSync("db.json", JSON.stringify(db, null, 2));
console.log(
  `Seeded db.json: ${db.users.length} users, ${db.posts.length} posts, ${db.comments.length} comments.`,
);
```

Add convenient scripts to **`package.json`** so you can reset and launch in one command:

```json
{
  "scripts": {
    "seed": "node seed.js",
    "api": "json-server db.json --port 4000",
    "api:fresh": "npm run seed && npm run api"
  }
}
```

---

## 2. Reusable Custom React Hook (`useFetch.js`)

This hook encapsulates `loading`, `error`, `data`, automatic `AbortController` cleanup on unmount or dependency change, manual `refetch()` support, and a shared `apiRequest` helper for mutations (`POST`, `PATCH`, `DELETE`):

```javascript
// hooks/useFetch.js
import { useState, useEffect, useCallback, useRef } from "react";

const API_BASE = "http://localhost:4000";
const AUTH_TOKEN = "Bearer demo-secret-token";

// Standalone request helper for both GET hooks and imperative mutations
export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: AUTH_TOKEN,
      ...(options.headers ?? {}),
    },
  });

  const payload =
    response.status !== 204 ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    throw new Error(
      payload?.message ?? `HTTP ${response.status}: ${response.statusText}`,
    );
  }

  return payload;
}

export function useFetch(endpoint, { immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const execute = useCallback(async () => {
    // Cancel any in-flight request before starting a new one
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setLoading(true);
      setError(null);
      const result = await apiRequest(endpoint, { signal: controller.signal });
      setData(result);
      return result;
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message ?? "Unexpected network error");
      }
      return null;
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [endpoint]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
    return () => abortControllerRef.current?.abort();
  }, [execute, immediate]);

  return {
    data,
    setData, // Exposed so parent components can perform optimistic updates
    loading,
    error,
    refetch: execute,
  };
}
```

---

## 3. Optimistic UI Updates with Automatic Rollback

With **optimistic updates**, the UI reflects creates, toggles, and deletes **immediately** before the server responds. If `apiRequest` throws an error (e.g., `401 Unauthorized` or `500 Server Error`), the `catch` block restores the previous snapshot and surfaces an error banner.

```js
// components/OptimisticPostsBoard.jsx
import { useState } from "react";
import { useFetch, apiRequest } from "../hooks/useFetch";

export default function OptimisticPostsBoard() {
  const {
    data: postsData,
    setData: setPosts,
    loading,
    error: fetchError,
    refetch,
  } = useFetch("/posts?_sort=-createdAt");

  const [title, setTitle] = useState("");
  const [mutationError, setMutationError] = useState(null);

  const posts = postsData ?? [];

  // 1. Optimistic Create (temporary ID replaced by server ID on success)
  async function handleCreatePost(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const previousPosts = posts;
    const tempId = `temp-${Date.now()}`;
    const optimisticPost = {
      id: tempId,
      userId: "1",
      title: trimmed,
      views: 0,
      published: true,
      createdAt: new Date().toISOString(),
      _isOptimistic: true,
    };

    // Update UI immediately
    setPosts([optimisticPost, ...previousPosts]);
    setTitle("");
    setMutationError(null);

    try {
      const { _isOptimistic, id, ...payload } = optimisticPost;
      const savedPost = await apiRequest("/posts", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      // Swap temporary item with real persisted record from json-server
      setPosts((current) =>
        (current ?? []).map((item) => (item.id === tempId ? savedPost : item)),
      );
    } catch (err) {
      // Rollback to snapshot on failure
      setPosts(previousPosts);
      setTitle(trimmed);
      setMutationError(`Could not save post: ${err.message}`);
    }
  }

  // 2. Optimistic Toggle (PATCH)
  async function handleTogglePublish(post) {
    const previousPosts = posts;
    const nextPublished = !post.published;

    setPosts(
      previousPosts.map((item) =>
        item.id === post.id ? { ...item, published: nextPublished } : item,
      ),
    );
    setMutationError(null);

    try {
      await apiRequest(`/posts/${post.id}`, {
        method: "PATCH",
        body: JSON.stringify({ published: nextPublished }),
      });
    } catch (err) {
      // Rollback toggle on failure
      setPosts(previousPosts);
      setMutationError(`Failed to update status: ${err.message}`);
    }
  }

  // 3. Optimistic Delete (DELETE)
  async function handleDeletePost(postId) {
    const previousPosts = posts;

    // Remove item immediately
    setPosts(previousPosts.filter((item) => item.id !== postId));
    setMutationError(null);

    try {
      await apiRequest(`/posts/${postId}`, { method: "DELETE" });
    } catch (err) {
      // Restore deleted item on failure
      setPosts(previousPosts);
      setMutationError(`Failed to delete post: ${err.message}`);
    }
  }

  if (loading && !postsData) return <p>Loading seeded posts...</p>;

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h2>Posts Feed (Optimistic UI)</h2>

      {(fetchError || mutationError) && (
        <div
          role="alert"
          style={{
            padding: 12,
            background: "#ffe6e6",
            color: "#900",
            marginBottom: 12,
          }}
        >
          <span>{fetchError ?? mutationError}</span>
          {fetchError && (
            <button onClick={refetch} style={{ marginLeft: 8 }}>
              Retry
            </button>
          )}
        </div>
      )}

      <form
        onSubmit={handleCreatePost}
        style={{ display: "flex", gap: 8, marginBottom: 16 }}
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Write a new post title..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" disabled={!title.trim()}>
          Publish
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.map((post) => (
          <li
            key={post.id}
            style={{
              padding: 12,
              borderBottom: "1px solid #ddd",
              opacity: post._isOptimistic ? 0.6 : 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>{post.title}</strong>
              <div style={{ fontSize: 12, color: "#666" }}>
                {post.views} views • {post.published ? "Published" : "Draft"}
                {post._isOptimistic && " • Syncing..."}
              </div>
            </div>

            <div style={{ display: "flex", gap: 6 }}>
              <button
                onClick={() => handleTogglePublish(post)}
                disabled={post._isOptimistic}
              >
                {post.published ? "Unpublish" : "Publish"}
              </button>
              <button
                onClick={() => handleDeletePost(post.id)}
                disabled={post._isOptimistic}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Why This Pattern Works Cleanly

1. **Snapshot isolation (`const previousPosts = posts`):** Each mutation captures the exact array state before mutating, allowing a clean single-line rollback if the network request rejects.
2. **Temporary ID swap (`temp-${Date.now()}`):** Newly created items render immediately at `opacity: 0.6` with their buttons disabled until `json-server` returns the real database ID—preventing users from deleting or patching a record before its real ID exists.

Show how to add debounced search querying and pagination controls to the React posts feed against json-server.

To add **debounced search querying** and **pagination** against `json-server`, pair a small `useDebounce` hook (to avoid firing a network request on every keystroke) with URL query parameters (`_page`, `_per_page`, and search/filter parameters) passed dynamically to your `useFetch` hook.

_(Note: `json-server` v1+ uses `_page` and `_per_page` and returns a paginated envelope `{ data, pages, items, next, prev }`, whereas `json-server@0.17.x` uses `_page`, `_limit`, `q`, and the `X-Total-Count` response header. The implementation below supports **both** automatically.)_

---

### 1. Reusable `useDebounce` Hook (`hooks/useDebounce.js`)

Delays updating a rapidly changing value (such as a search input) until the user pauses typing for `delay` milliseconds:

```javascript
// hooks/useDebounce.js
import { useState, useEffect } from "react";

export function useDebounce(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
```

---

### 2. Upgrade `useFetch` to Expose Pagination Metadata (`hooks/useFetch.js`)

Update `apiRequest` and `useFetch` so they normalize both `json-server` v1's paginated JSON response (`{ data, items, pages }`) and v0.17's `X-Total-Count` header into a single consistent shape:

```javascript
// hooks/useFetch.js
import { useState, useEffect, useCallback, useRef } from "react";

const API_BASE = "http://localhost:4000";

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  const payload =
    response.status !== 204 ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    throw new Error(payload?.message ?? `HTTP ${response.status}`);
  }

  // Extract total count from X-Total-Count header (v0.17) if present
  const headerTotal = response.headers.get("X-Total-Count");
  return {
    payload,
    headerTotal: headerTotal !== null ? Number(headerTotal) : null,
  };
}

export function useFetch(endpoint) {
  const [data, setData] = useState(null);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const execute = useCallback(async () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setLoading(true);
      setError(null);

      const { payload, headerTotal } = await apiRequest(endpoint, {
        signal: controller.signal,
      });

      // Normalize json-server v1 paginated envelope vs v0.17 array response
      if (payload && !Array.isArray(payload) && Array.isArray(payload.data)) {
        setData(payload.data);
        setTotalItems(payload.items ?? payload.data.length);
      } else {
        const list = Array.isArray(payload) ? payload : [];
        setData(list);
        setTotalItems(headerTotal ?? list.length);
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message ?? "Failed to fetch data");
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [endpoint]);

  useEffect(() => {
    execute();
    return () => abortControllerRef.current?.abort();
  }, [execute]);

  return { data, totalItems, loading, error, refetch: execute };
}
```

---

### 3. Search & Paginated Posts Feed Component (`components/PaginatedPostsFeed.jsx`)

Key UX details included below:

- **Reset to Page 1 on Search:** Whenever `debouncedSearch` changes, reset `page` back to `1` so the user never gets stranded on an empty page (e.g., Page 4 of 1 when results shrink).
- **Clean Query Building (`URLSearchParams`):** Avoids brittle string concatenation and automatically encodes special characters.
- **Subtle Refetch Indicator:** Keeps previous results visible while fetching the next page or search term instead of flashing a jarring full-page spinner.

```js
// components/PaginatedPostsFeed.jsx
import { useState, useEffect, useMemo } from "react";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";

const PAGE_SIZE = 5;

export default function PaginatedPostsFeed() {
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [sortOrder, setSortOrder] = useState("-createdAt");

  // Wait 350ms after typing stops before updating the query
  const debouncedSearch = useDebounce(searchInput.trim(), 350);

  // Reset to page 1 whenever the search query or sort order changes
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sortOrder]);

  // Build query string dynamically (works with json-server v1+)
  const endpoint = useMemo(() => {
    const params = new URLSearchParams({
      _page: String(page),
      _per_page: String(PAGE_SIZE),
      _sort: sortOrder,
    });

    // Note: json-server v1 supports field-specific filtering (e.g., title);
    // for json-server@0.17.x full-text search, use `params.set("q", debouncedSearch)`
    if (debouncedSearch) {
      params.set("title", debouncedSearch);
    }

    return `/posts?${params.toString()}`;
  }, [page, sortOrder, debouncedSearch]);

  const {
    data: posts,
    totalItems,
    loading,
    error,
    refetch,
  } = useFetch(endpoint);

  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePosts = posts ?? [];

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h2>Search &amp; Paginated Posts</h2>

      {/* Search and Sort Controls */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search posts by exact title..."
          aria-label="Search posts"
          style={{ flex: 1, padding: 8 }}
        />

        {searchInput && (
          <button onClick={() => setSearchInput("")} type="button">
            Clear
          </button>
        )}

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          aria-label="Sort posts"
        >
          <option value="-createdAt">Newest First</option>
          <option value="createdAt">Oldest First</option>
          <option value="-views">Most Viewed</option>
        </select>
      </div>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          style={{
            padding: 12,
            background: "#ffe6e6",
            color: "#900",
            marginBottom: 12,
          }}
        >
          <span>Error: {error}</span>
          <button onClick={refetch} style={{ marginLeft: 8 }}>
            Retry
          </button>
        </div>
      )}

      {/* Results List (dims gently during background page/search transitions) */}
      <div
        style={{
          opacity: loading ? 0.55 : 1,
          transition: "opacity 150ms ease",
        }}
      >
        {!loading && safePosts.length === 0 ? (
          <p style={{ color: "#666", padding: "24px 0" }}>
            No posts matched{" "}
            {debouncedSearch ? `"${debouncedSearch}"` : "your query"}.
          </p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {safePosts.map((post) => (
              <li
                key={post.id}
                style={{ padding: "12px 0", borderBottom: "1px solid #e2e2e2" }}
              >
                <strong>{post.title}</strong>
                <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>
                  {post.views} views •{" "}
                  {new Date(post.createdAt).toLocaleDateString()}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Pagination Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 16,
        }}
      >
        <span style={{ fontSize: 14, color: "#555" }}>
          Page <strong>{page}</strong> of <strong>{totalPages}</strong> (
          {totalItems} total)
        </span>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1 || loading}
          >
            Previous
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages || loading}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
```

### `json-server` v1 vs. v0.17 Search Note

- **`json-server` v1+** removed the global `?q=` substring search parameter and matches exact field values (`?title=...`). If you want partial/substring search in v1+, either add a custom Express/Polka filter route or filter the fetched dataset client-side with `.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))`.
- **`json-server@0.17.4`** supports full-text substring search out of the box via `params.set("q", debouncedSearch)`.

Show how to replace Next/Previous pagination buttons with infinite scroll in React using IntersectionObserver and json-server.

To replace Next/Previous buttons with **infinite scroll**, accumulate fetched pages into a single array and attach an **`IntersectionObserver`** to a bottom sentinel element. When the sentinel enters the viewport (and more pages remain), increment `page` automatically.

---

### 1. Reusable `useIntersectionObserver` Hook (`hooks/useIntersectionObserver.js`)

Using a callback ref ensures the observer cleanly attaches and disconnects whenever the sentinel DOM node mounts or unmounts:

```javascript
// hooks/useIntersectionObserver.js
import { useEffect, useState } from "react";

export function useIntersectionObserver({
  threshold = 0,
  rootMargin = "200px", // Pre-fetch 200px before reaching the bottom
  enabled = true,
} = {}) {
  const [targetElement, setTargetElement] = useState(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (!enabled || !targetElement) {
      setIsIntersecting(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold, rootMargin },
    );

    observer.observe(targetElement);
    return () => observer.disconnect();
  }, [targetElement, threshold, rootMargin, enabled]);

  // Pass `sentinelRef` to the `ref` prop of your bottom loader element
  return { sentinelRef: setTargetElement, isIntersecting };
}
```

---

### 2. Infinite Scroll Posts Feed (`components/InfinitePostsFeed.jsx`)

Three critical safeguards prevent common infinite-scroll bugs:

1. **Resetting on Search/Sort Change:** When `debouncedSearch` or `sortOrder` changes, reset `page` to `1` and clear `accumulatedPosts` so stale results from a previous query never mix with new ones.
2. **Deduplication by `id`:** Merging pages with a `Map` guarantees that even if a new post is inserted on the backend while scrolling (shifting pagination offsets), duplicate items never trigger React key warnings.
3. **Guarding Against Rapid Fire:** Only increment `page` when `isIntersecting` is `true`, `!loading`, `!error`, and `hasMore` is `true`.

```js
// components/InfinitePostsFeed.jsx
import { useState, useEffect, useMemo } from "react";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const PAGE_SIZE = 8;

export default function InfinitePostsFeed() {
  const [searchInput, setSearchInput] = useState("");
  const [sortOrder, setSortOrder] = useState("-createdAt");
  const [page, setPage] = useState(1);
  const [accumulatedPosts, setAccumulatedPosts] = useState([]);

  const debouncedSearch = useDebounce(searchInput.trim(), 350);

  // 1. Reset pagination and accumulated list when search or sort changes
  useEffect(() => {
    setPage(1);
    setAccumulatedPosts([]);
  }, [debouncedSearch, sortOrder]);

  // 2. Build paginated endpoint for the current page
  const endpoint = useMemo(() => {
    const params = new URLSearchParams({
      _page: String(page),
      _per_page: String(PAGE_SIZE),
      _sort: sortOrder,
    });

    if (debouncedSearch) {
      params.set("title", debouncedSearch);
    }

    return `/posts?${params.toString()}`;
  }, [page, sortOrder, debouncedSearch]);

  const {
    data: pagePosts,
    totalItems,
    loading,
    error,
    refetch,
  } = useFetch(endpoint);

  // 3. Append newly fetched page items and deduplicate by ID
  useEffect(() => {
    if (!pagePosts) return;

    setAccumulatedPosts((prev) => {
      const base = page === 1 ? [] : prev;
      const merged = new Map(base.map((item) => [item.id, item]));
      for (const post of pagePosts) {
        merged.set(post.id, post);
      }
      return Array.from(merged.values());
    });
  }, [pagePosts, page]);

  const hasMore = accumulatedPosts.length < totalItems;

  // 4. Observe bottom sentinel to trigger loading the next page
  const { sentinelRef, isIntersecting } = useIntersectionObserver({
    rootMargin: "200px",
    enabled: hasMore && !loading && !error,
  });

  useEffect(() => {
    if (isIntersecting && hasMore && !loading && !error) {
      setPage((prev) => prev + 1);
    }
  }, [isIntersecting, hasMore, loading, error]);

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h2>Infinite Scroll Posts Feed</h2>

      {/* Search & Sort Controls */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search posts by exact title..."
          aria-label="Search posts"
          style={{ flex: 1, padding: 8 }}
        />

        {searchInput && (
          <button type="button" onClick={() => setSearchInput("")}>
            Clear
          </button>
        )}

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          aria-label="Sort posts"
        >
          <option value="-createdAt">Newest First</option>
          <option value="createdAt">Oldest First</option>
          <option value="-views">Most Viewed</option>
        </select>
      </div>

      {/* Empty Search Result */}
      {!loading && !error && accumulatedPosts.length === 0 && (
        <p style={{ color: "#666", padding: "24px 0" }}>
          No posts found{debouncedSearch ? ` for "${debouncedSearch}"` : ""}.
        </p>
      )}

      {/* Feed List */}
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {accumulatedPosts.map((post) => (
          <li
            key={post.id}
            style={{ padding: "14px 0", borderBottom: "1px solid #e2e2e2" }}
          >
            <strong>{post.title}</strong>
            <p style={{ margin: "6px 0", color: "#444", fontSize: 14 }}>
              {post.body}
            </p>
            <div style={{ fontSize: 12, color: "#777" }}>
              {post.views} views •{" "}
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
          </li>
        ))}
      </ul>

      {/* Error Recovery */}
      {error && (
        <div
          role="alert"
          style={{
            padding: 12,
            background: "#ffe6e6",
            color: "#900",
            marginTop: 16,
          }}
        >
          <span>Error loading posts: {error}</span>
          <button onClick={refetch} style={{ marginLeft: 8 }}>
            Retry
          </button>
        </div>
      )}

      {/* Sentinel Element & Footer Status */}
      <div
        ref={sentinelRef}
        style={{
          padding: "24px 0",
          textAlign: "center",
          color: "#666",
          fontSize: 14,
        }}
      >
        {loading && <span>Loading more posts...</span>}
        {!loading && !error && !hasMore && accumulatedPosts.length > 0 && (
          <span>You&apos;ve reached the end ({totalItems} posts).</span>
        )}
      </div>
    </div>
  );
}
```

### Why `rootMargin: "200px"` Matters

Setting `rootMargin: "200px"` triggers the fetch **200 pixels before** the user hits the bottom of the list. On typical network speeds (including `json-server`), the next batch arrives seamlessly before the user ever sees a loading spinner.
