A complete guide to setting up a zero-config, RESTful mock backend using **`json-server`** that supports CRUD operations, pagination, filtering, relationships, and artificial network delay.

---

### 1. Installation and Project Setup

Run the following commands in your project directory:

```bash
# Initialize project (if not already done)
npm init -y

# Install json-server
npm install -D json-server

```

---

### 2. Create the Database File (`db.json`)

Create a `db.json` file in your root folder. Each top-level key represents a REST endpoint.

```json
{
  "posts": [
    { "id": "1", "title": "First Post", "views": 100, "userId": "1" },
    { "id": "2", "title": "React Best Practices", "views": 250, "userId": "2" },
    { "id": "3", "title": "State Management Guide", "views": 80, "userId": "1" }
  ],
  "comments": [
    { "id": "1", "text": "Great article!", "postId": "1" },
    { "id": "2", "text": "Very informative.", "postId": "2" }
  ],
  "users": [
    { "id": "1", "name": "Alice Johnson", "email": "alice@example.com" },
    { "id": "2", "name": "Bob Smith", "email": "bob@example.com" }
  ]
}

```

---

### 3. Configure Scripts (`package.json`)

Add startup scripts to your `package.json` to configure the port and artificial network delay:

```json
{
  "scripts": {
    "server": "json-server db.json --port 5000 --delay 500"
  }
}

```

Start the mock server:

```bash
npm run server

```

The server will be live at `http://localhost:5000`.

---

### 4. Built-in Endpoints & Query Features

`json-server` provides complete CRUD functionality and advanced query capabilities out of the box:

**Standard CRUD Routes**

* `GET    /posts` — Fetch all posts
* `GET    /posts/1` — Fetch single post by ID
* `POST   /posts` — Create a post (auto-assigns new `id`)
* `PUT    /posts/1` — Replace post
* `PATCH  /posts/1` — Partially update post
* `DELETE /posts/1` — Delete post

**Filtering, Sorting & Pagination**

* **Filter by value:** `GET /posts?userId=1`
* **Full-text search:** `GET /posts?q=React`
* **Sort:** `GET /posts?_sort=views&_order=desc`
* **Pagination:** `GET /posts?_page=1&_limit=2` (includes `Link` and `X-Total-Count` headers)
* **Range queries:** `GET /posts?views_gte=100&views_lte=300`
* **Nested resources:** `GET /posts/1/comments`

---

### 5. Connecting from React

Example showing complete `GET` and `POST` operations against the mock server:

```jsx
import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/posts';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  // 1. Fetch Posts (GET)
  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}?_sort=id&_order=desc`)
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .finally(() => setLoading(false));
  }, []);

  // 2. Add New Post (POST)
  const handleAddPost = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        views: 0,
        userId: '1',
      }),
    });

    const newPost = await response.json();
    setPosts((prev) => [newPost, ...prev]);
    setTitle('');
  };

  // 3. Delete Post (DELETE)
  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div style={{ maxWidth: '480px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>Mock Backend Posts</h2>

      <form onSubmit={handleAddPost} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="New post title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flexGrow: 1, padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
      </form>

      {loading ? (
        <p>Loading from mock server...</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {posts.map((post) => (
            <li
              key={post.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid #ddd',
              }}
            >
              <span>{post.title} (👁 {post.views})</span>
              <button onClick={() => handleDelete(post.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

```

Your `json-server` guide is a good starting point for building a mock REST API for React development and interview practice. The setup, database structure, CRUD routes, and React integration are clear.

However, there are some important corrections and senior-level improvements worth adding.

# **1. Important corrections**

| Area          | Correction                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| Version       | Your commands assume a particular `json-server` CLI. Pin the version because v0.x and v1.x have differences. |
| Pagination    | `_page` and `_limit` are version-dependent. Newer versions may use different pagination syntax.              |
| Sorting       | `_sort` and `_order` are version-dependent too. Verify against the installed version.                        |
| Relationships | `/posts/1/comments` depends on relationship conventions and the installed version.                           |
| POST          | Check `response.ok` before parsing the response.                                                             |
| GET           | Handle network errors and HTTP errors.                                                                       |
| DELETE        | Check the response before removing the item from React state.                                                |
| Loading       | Separate initial loading, submission loading, and deletion loading.                                          |

**Important:** Your examples use the older `json-server` v0.x-style syntax. Pinning a compatible version avoids unexpected behavior when following this guide.

For example:

```bash
npm install -D json-server@0.17.4
```

Then your original script can be used:

```json
{
  "scripts": {
    "server": "json-server --watch db.json --port 5000 --delay 500"
  }
}
```

# **2. Improved React API handling**

Your original example has one important weakness: it doesn't check HTTP errors. Fetch does not automatically reject when the server returns HTTP 404 or 500.

Here is a more robust version:

```javascript

import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/posts";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // GET posts
  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}?_sort=id&_order=desc`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, []);

  // POST new post
  const handleAddPost = async (e) => {
    e.preventDefault();

    if (!title.trim() || submitting) return;

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          views: 0,
          userId: "1",
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const newPost = await response.json();

      setPosts((prev) => [newPost, ...prev]);
      setTitle("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE post
  const handleDelete = async (id) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      setPosts((prev) => prev.filter((post) => post.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Mock Backend Posts</h2>

      <form onSubmit={handleAddPost}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter post title"
        />

        <button disabled={submitting || !title.trim()}>
          {submitting ? "Adding..." : "Add"}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              {post.title}
              <button onClick={() => handleDelete(post.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

```

This is still a learning example. A production application would also need stronger request coordination, authentication, authorization, and backend validation.

# **3. Additional mock API capabilities**

These are useful when practicing real-world React scenarios.

| Feature       | Example                  |
| ------------- | ------------------------ |
| Get all users | `GET /users`             |
| Get one user  | `GET /users/1`           |
| Filter posts  | `GET /posts?userId=1`    |
| Search posts  | `GET /posts?q=React`     |
| Create post   | `POST /posts`            |
| Replace post  | `PUT /posts/1`           |
| Update post   | `PATCH /posts/1`         |
| Delete post   | `DELETE /posts/1`        |
| Get comments  | `GET /comments?postId=1` |

# **4. Senior React interview scenarios**

These questions help connect mock APIs with practical frontend architecture.

1. The mock API takes 3 seconds to respond. How do you implement loading and skeleton states?
2. The user searches for React, then quickly searches for JavaScript. How do you prevent an older response from overwriting the latest results?
3. The user clicks Add multiple times. How do you prevent duplicate submissions?
4. The POST request succeeds, but the response is lost. How do you prevent duplicate records?
5. The DELETE request fails. How do you restore the deleted item if you used optimistic updates?
6. The user changes pages while the previous page API request is still running. How do you handle stale responses?
7. How would you implement server-side pagination, filtering, and sorting?
8. How would you handle a 404 response differently from a network failure?
9. How would you implement API retries without accidentally duplicating POST requests?
10. How would you migrate from `json-server` to a real backend without rewriting all React components?

# **5. Recommended project architecture**

For a larger React application, avoid writing `fetch()` directly inside every component.

```plaintext
src/
 ├── api/
 │    └── postApi.js
 │
 ├── hooks/
 │    └── usePosts.js
 │
 ├── components/
 │    ├── PostList.jsx
 │    ├── PostForm.jsx
 │    └── PostItem.jsx
 │
 ├── pages/
 │    └── PostsPage.jsx
 │
 └── App.jsx

db.json
```

**Separation of responsibilities:**

* `postApi.js`: API calls and HTTP error handling.
* `usePosts.js`: loading, error, and data state.
* `PostList.jsx`: displays posts.
* `PostForm.jsx`: handles post creation.
* `PostsPage.jsx`: coordinates the page.

**Senior-level takeaway:** `json-server` is useful for frontend development, prototyping, and interview exercises. But it is not a production backend: it does not provide real authentication, authorization, business validation, or production-grade concurrency guarantees.

# **Senior React Interview: Mock API Scenarios (10)**

These scenarios test API handling, asynchronous JavaScript, React state management, race conditions, optimistic updates, and frontend architecture.

## **1. The mock API takes 3 seconds to respond. How do you implement loading and skeleton states?**

<details><summary>Show Answer</summary>


Use a loading state to track the API request. Display skeleton components while data is loading instead of showing a blank screen.

There are two common states:

* Initial loading: Show skeleton UI.
* Background refetching: Keep existing data visible and show a small loading indicator.

**Example:**

```javascript

import { useEffect, useState } from "react";

function PostSkeleton() {
  return (
    <div className="skeleton">
      <div className="skeleton-title" />
      <div className="skeleton-description" />
    </div>
  );
}

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        const response = await fetch(
          "http://localhost:5000/posts"
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <>
        <PostSkeleton />
        <PostSkeleton />
        <PostSkeleton />
      </>
    );
  }

  if (error) return <p role="alert">{error}</p>;

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}

```

**Senior-level considerations:**

* Use CSS animations for skeleton placeholders.
* Maintain consistent dimensions to reduce layout shifts.
* Avoid displaying skeletons for extremely fast requests if that causes flicker.
* Use separate `isLoading` and `isFetching` states when supporting background refetching.
* Consider TanStack Query for caching and request lifecycle management.


</details>

## **2. The user searches for React, then quickly searches for JavaScript. How do you prevent an older response from overwriting the latest results?**

**Problem: Race condition**

Imagine this sequence:

1. User searches for React.
2. React API request starts.
3. User searches for JavaScript.
4. JavaScript API request starts.
5. JavaScript response arrives first.
6. React response arrives later.

Without protection, the old React response could overwrite the JavaScript results.

**Solution: AbortController**

Cancel the previous request when the search term changes.

```javascript

import { useEffect, useState } from "react";

function SearchPosts() {
  const [search, setSearch] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (!search.trim()) {
      setPosts([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/posts?q=${encodeURIComponent(search)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();
        setPosts(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search posts"
      />

      {posts.map(post => (
        <p key={post.id}>{post.title}</p>
      ))}
    </>
  );
}

```

**Why does this work?**

* `AbortController` cancels the previous fetch when the effect cleans up.
* `clearTimeout` cancels an outdated scheduled search.
* The 300 ms debounce avoids unnecessary requests while typing.

**Alternative:** Use a request ID or sequence number to ignore stale responses. This is useful when the underlying operation cannot be cancelled.

**Interview takeaway:** Debouncing reduces API calls; cancellation or request sequencing prevents stale results. They solve different problems.

## **3. The user clicks Add multiple times. How do you prevent duplicate submissions?**

**Problem:**

A user clicks the Add button multiple times before the first POST request completes.

This could create multiple records.

<details><summary>Show Solution</summary>


Use three layers of protection:

1. Disable the button while submitting.
2. Use a synchronous `useRef` guard.
3. Use backend idempotency for real applications.

```javascript

import { useRef, useState } from "react";

function AddPost() {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const requestInProgress = useRef(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (requestInProgress.current || !title.trim()) {
      return;
    }

    requestInProgress.current = true;
    setSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost:5000/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title.trim(),
            views: 0,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to create post");
      }

      const data = await response.json();
      console.log("Created:", data);

      setTitle("");
    } catch (error) {
      console.error(error);
    } finally {
      requestInProgress.current = false;
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <button disabled={submitting}>
        {submitting ? "Adding..." : "Add"}
      </button>
    </form>
  );
}

```

**Why useRef instead of only useState?**

State updates are scheduled. Two rapid event invocations could occur before React commits a render with the updated state.

A ref changes synchronously and can act as an immediate request lock.

**Senior-level point:** Frontend protection is not sufficient. The backend must also enforce idempotency or an appropriate uniqueness constraint.


</details>

## **4. The POST request succeeds, but the response is lost. How do you prevent duplicate records?**

**Problem:**

Consider this situation:

* React sends a POST request.
* Backend creates the record successfully.
* Network connection fails before React receives the response.
* React cannot tell whether the operation succeeded.
* User clicks Add again.

A duplicate record may be created.

**Solution: Idempotency key**

Generate a unique key for the logical operation and reuse the same key when retrying that operation.

Example request:

```http
POST /payments
Idempotency-Key: order-123-attempt-1
Content-Type: application/json
```

Request body:

```json
{
  "amount": 500,
  "currency": "INR"
}
```

Backend behavior:

1. Receive the idempotency key.
2. Check whether the key has already been processed.
3. If processed, return the previously stored result.
4. Otherwise, process the request.
5. Store the result against the key.
6. Return the response.

**Important distinction:**

| Mechanism                     | Responsibility                                      |
| ----------------------------- | --------------------------------------------------- |
| Disabled button               | Prevent repeated UI interaction                     |
| useRef guard                  | Prevent rapid duplicate handler execution           |
| Idempotency key               | Identify retries of the same logical operation      |
| Backend uniqueness constraint | Prevent duplicate business records where applicable |

A mock `json-server` does not automatically provide production-grade idempotency handling. You would need custom middleware or a real backend.

**Senior interview takeaway:** Never assume that a failed HTTP response means the backend operation failed. For uncertain POST outcomes, check operation status or retry with the same idempotency key.

## **5. The DELETE request fails. How do you restore the deleted item if you used optimistic updates?**

**Problem:**

Optimistic UI immediately removes an item before the backend confirms deletion.

If the API fails, the UI and backend become inconsistent.

**Solution: Save the previous state and rollback.**

```javascript

import { useState } from "react";

function PostList({ initialPosts }) {
  const [posts, setPosts] = useState(initialPosts);
  const [error, setError] = useState("");

  const handleDelete = async (id) => {
    const previousPosts = posts;

    // Optimistic update
    setPosts(current =>
      current.filter(post => post.id !== id)
    );

    try {
      const response = await fetch(
        `http://localhost:5000/posts/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }
    } catch (err) {
      // Rollback
      setPosts(previousPosts);
      setError(err.message);
    }
  };

  return (
    <>
      {error && <p role="alert">{error}</p>}

      {posts.map(post => (
        <div key={post.id}>
          {post.title}
          <button onClick={() => handleDelete(post.id)}>
            Delete
          </button>
        </div>
      ))}
    </>
  );
}

```

**Important senior-level edge case:**

The `previousPosts` snapshot can become stale if multiple delete operations happen concurrently.

A safer approach for independent deletions is to restore only the failed item rather than replacing the entire list.

For example:

```javascript
catch (error) {
  setPosts(current => {
    if (current.some(post => post.id === deletedPost.id)) {
      return current;
    }

    return [...current, deletedPost];
  });
}
```

In a real paginated or sorted list, restore the item at its correct position or invalidate/refetch the affected query.

**Interview takeaway:** Optimistic updates require rollback logic. For complex concurrent mutations, use a query cache such as TanStack Query instead of maintaining manual snapshots.

## **6. The user changes pages while the previous page API request is still running. How do you handle stale responses?**

**Problem:**

* User opens page 1.
* Page 1 request starts.
* User quickly opens page 2.
* Page 2 request finishes first.
* Page 1 request finishes later.

The page 1 response must not overwrite page 2.

**Solution: AbortController with page dependency.**

```javascript

import { useEffect, useState } from "react";

function PaginatedPosts() {
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {
        const response = await fetch(
          `http://localhost:5000/posts?_page=${page}&_limit=5`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load page");
        }

        const data = await response.json();
        setPosts(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, [page]);

  return (
    <>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>

      <button
        disabled={page === 1}
        onClick={() => setPage(p => p - 1)}
      >
        Previous
      </button>

      <button onClick={() => setPage(p => p + 1)}>
        Next
      </button>
    </>
  );
}

```

**Alternative: Request sequencing**

Maintain a request counter using `useRef`. Only update state if the response belongs to the latest request.

This is useful when requests cannot be cancelled.

**Interview takeaway:** Every response should be associated with the request parameters that produced it. Never allow an outdated response to overwrite newer UI state.

## **7. How would you implement server-side pagination, filtering, and sorting?**

<details><summary>Show Answer</summary>


Instead of retrieving all records and filtering them in React, send query parameters to the backend.

Example:

```http
GET /posts?_page=1&_limit=10&userId=1&_sort=views&_order=desc
```

The backend handles:

* Pagination
* Filtering
* Sorting

React maintains the selected page, filter, and sort order.

**Example implementation:**

```javascript

import { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [userId, setUserId] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");

  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  const limit = 5;

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        setLoading(true);

        const params = new URLSearchParams({
          _page: String(page),
          _limit: String(limit),
          _sort: "views",
          _order: sortOrder,
        });

        if (userId) {
          params.set("userId", userId);
        }

        const response = await fetch(
          `http://localhost:5000/posts?${params}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load posts");
        }

        const data = await response.json();

        setPosts(data);

        // json-server v0.x pagination header
        const count = response.headers.get("X-Total-Count");
        setTotal(Number(count) || 0);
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

    loadPosts();

    return () => controller.abort();
  }, [page, userId, sortOrder]);

  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <select
        value={userId}
        onChange={e => {
          setUserId(e.target.value);
          setPage(1);
        }}
      >
        <option value="">All users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
      </select>

      <select
        value={sortOrder}
        onChange={e => {
          setSortOrder(e.target.value);
          setPage(1);
        }}
      >
        <option value="desc">Most views</option>
        <option value="asc">Fewest views</option>
      </select>

      {loading && <p>Loading...</p>}

      {posts.map(post => (
        <p key={post.id}>{post.title}</p>
      ))}

      <button
        disabled={page <= 1}
        onClick={() => setPage(p => p - 1)}
      >
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page >= totalPages}
        onClick={() => setPage(p => p + 1)}
      >
        Next
      </button>
    </>
  );
}

```

This example uses the `json-server` v0.x query and header conventions discussed earlier. Check the documentation for your installed version before using it.

**Senior-level considerations:**

* Reset the page to 1 when filters change.
* Debounce text-based search.
* Cancel stale requests.
* Handle empty results.
* Handle deletion of the last record on the last page.
* Use stable sorting with a secondary key when necessary.
* Use URL query parameters to preserve shareable filter and pagination state.
* Use backend-generated total counts rather than assuming the current page length represents the total.


</details>

## **8. How would you handle a 404 response differently from a network failure?**

<details><summary>Show Answer</summary>


A 404 is an HTTP response from the server. A network failure means the client did not receive a usable HTTP response.

| Scenario        | Meaning                                  | UI behavior                |
| --------------- | ---------------------------------------- | -------------------------- |
| 200             | Request successful                       | Display data               |
| 400             | Invalid request                          | Show validation message    |
| 401             | Unauthenticated                          | Handle authentication flow |
| 403             | Forbidden                                | Show access denied         |
| 404             | Resource not found                       | Show not-found state       |
| 500             | Server error                             | Show server error message  |
| Network failure | Server unreachable or connection problem | Show connection error      |
| AbortError      | Request cancelled                        | Usually no error message   |

**Example:**

```javascript

async function getPost(id) {
  try {
    const response = await fetch(
      `http://localhost:5000/posts/${id}`
    );

    if (response.status === 404) {
      return {
        status: "not-found",
        data: null,
      };
    }

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    return {
      status: "success",
      data: await response.json(),
    };
  } catch (error) {
    return {
      status: "network-error",
      message: error.message,
    };
  }
}

```

**Important:** A 500 response is not a network failure. Fetch resolves with a Response object for HTTP errors, so check `response.ok` or `response.status`.

Also, a CORS failure may appear as a network error in browser JavaScript, even though the server is reachable.


</details>

## **9. How would you implement API retries without accidentally duplicating POST requests?**

<details><summary>Show Answer</summary>


Retries should depend on the HTTP method and the type of failure.

| Request | Retry approach                                                    |
| ------- | ----------------------------------------------------------------- |
| GET     | Usually safe to retry transient failures                          |
| PUT     | Generally retryable if the operation is designed to be idempotent |
| DELETE  | Generally retryable if the API defines deletion as idempotent     |
| POST    | Use an idempotency key before retrying                            |
| PATCH   | Depends on the operation and API semantics                        |

**Example: Retry GET with exponential backoff**

```javascript

const sleep = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithRetry(url, maxRetries = 3) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url);

      if (response.ok) {
        return await response.json();
      }

      // Don't retry most client errors
      if (response.status < 500 && response.status !== 429) {
        throw new Error(`HTTP ${response.status}`);
      }

      if (attempt === maxRetries) {
        throw new Error(`HTTP ${response.status}`);
      }

      const delay = Math.min(
        1000 * 2 ** attempt,
        8000
      );

      await sleep(delay);
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      // Avoid retrying non-transient HTTP errors
      if (error.message.startsWith("HTTP 4")) {
        throw error;
      }

      const delay = Math.min(
        1000 * 2 ** attempt,
        8000
      );

      await sleep(delay);
    }
  }
}

```

This is a simplified GET retry example. A production retry utility should also support:

* Random jitter to prevent many clients retrying simultaneously.
* `Retry-After` for HTTP 429 and applicable 503 responses.
* Request cancellation during backoff.
* A maximum elapsed time.
* Clear classification of network and HTTP errors.

**What about POST?**

Never blindly retry a POST when the outcome is uncertain.

Use the same idempotency key for every retry of the same logical operation. The backend must persist and enforce that key.

Also, a mock backend may not implement idempotency or transaction guarantees.


</details>

## **10. How would you migrate from **`json-server`** to a real backend without rewriting all React components?**

<details><summary>Show Answer</summary>


Use an API abstraction layer.

React components should not know whether the data comes from `json-server`, Node.js, Java Spring Boot, or another backend.

**Recommended architecture:**

**React Components**

PostsPage, PostList, PostForm

**Custom Hooks / Query Layer**

usePosts, useCreatePost, useDeletePost

**API Service Layer**

postApi.js — consistent request and response contracts

**Mock API**

json-server

**Real API**

Production backend

**Step 1: Create an API service**

`src/api/postApi.js`

```javascript

const API_URL = import.meta.env.VITE_API_URL;

export async function getPosts(params = {}) {
  const query = new URLSearchParams(params);

  const response = await fetch(
    `${API_URL}/posts?${query}`
  );

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

export async function createPost(post) {
  const response = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

export async function deletePost(id) {
  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
}

```

**Step 2: Configure environment variables**

`.env.development`

```env
VITE_API_URL=http://localhost:5000
```

`.env.production`

```env
VITE_API_URL=https://api.example.com
```

**Step 3: Components use the service layer**

```javascript
import { getPosts } from "./api/postApi";

useEffect(() => {
  getPosts()
    .then(setPosts)
    .catch(console.error);
}, []);
```

When the backend changes, update the service layer instead of rewriting the components.

**Senior-level caveat:** Changing the URL alone is not always enough. The real backend may use different response shapes, pagination conventions, field names, authentication, and error formats.

Normalize those differences inside the API layer.


</details>

# **Final interview revision**

| Question                  | Main concept                                |
| ------------------------- | ------------------------------------------- |
| 1. Slow API               | Loading and skeleton UI                     |
| 2. Rapid search           | Debouncing and race-condition prevention    |
| 3. Multiple clicks        | `useRef` lock and disabled button           |
| 4. Lost POST response     | Idempotency key                             |
| 5. Failed DELETE          | Optimistic update rollback                  |
| 6. Page changes           | AbortController / request sequencing        |
| 7. Server pagination      | Query parameters and server-side processing |
| 8. 404 vs network failure | HTTP error handling                         |
| 9. API retries            | Exponential backoff and idempotency         |
| 10. Backend migration     | API abstraction and separation of concerns  |

## **Five concepts to master for a senior React interview**

1. **Race conditions:** Understand why asynchronous responses can arrive out of order.
2. **Idempotency:** Understand how to safely retry operations.
3. **Optimistic updates:** Understand rollback and concurrent mutation problems.
4. **Server state management:** Understand TanStack Query, caching, invalidation, and request deduplication.
5. **API architecture:** Separate UI components, hooks, API services, and backend contracts.

**A strong senior-level answer connects the React implementation to backend guarantees.** Disabling a button, cancelling a request, or updating local state improves the UI, but correctness for critical operations must ultimately be enforced by the backend.
