***consume a RESTful JSON.md***

To consume a RESTful JSON API in a ReactJS application, you typically follow these steps:

### 1. **Install Axios (Optional)**

While `fetch` is built into the browser, many developers prefer using `Axios` because it provides more features and is simpler to use. If you want to use Axios, you can install it via npm:

```bash
npm install axios
```

If you prefer to use `fetch`, you can skip this step since it’s a built-in browser API.

---

### 2. **Using `useEffect` for API Calls**

In React, you typically make API calls inside the `useEffect` hook, which allows you to perform side effects like fetching data when the component mounts. Below are the two main approaches using `fetch` and `Axios`.

#### 2.1 **Using `fetch` API**

Here’s an example using the native `fetch` API to make a GET request:

```jsx
import React, { useState, useEffect } from "react";

function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch data when the component mounts
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((result) => {
        setData(result); // Set the fetched data
        setLoading(false); // Turn off the loading state
      })
      .catch((err) => {
        setError(err.message); // Handle any errors
        setLoading(false); // Turn off the loading state
      });
  }, []); // Empty dependency array makes this effect run only once on mount

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Data</h1>
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default DataFetcher;
```

### 2.2 **Using `Axios`**

Here’s how to perform the same task using the `Axios` library:

```jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Axios GET request
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        setData(response.data); // Set the fetched data
        setLoading(false); // Turn off the loading state
      })
      .catch((err) => {
        setError(err.message); // Handle errors
        setLoading(false); // Turn off the loading state
      });
  }, []); // Empty dependency array makes this effect run only once on mount

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Data</h1>
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default DataFetcher;
```

### 3. **POST Requests**

If you need to send data to the API (e.g., creating a new resource), you can use a `POST` request. Here’s an example using `Axios` and `fetch` for POST requests.

#### 3.1 **Using `fetch` (POST Request)**

```jsx
const postData = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: "foo",
      body: "bar",
      userId: 1,
    }),
  });
  const data = await response.json();
  console.log(data);
};
```

#### 3.2 **Using `Axios` (POST Request)**

```jsx
import axios from "axios";

const postData = () => {
  axios
    .post("https://jsonplaceholder.typicode.com/posts", {
      title: "foo",
      body: "bar",
      userId: 1,
    })
    .then((response) => {
      console.log(response.data);
    })
    .catch((error) => {
      console.error("Error posting data:", error);
    });
};
```

### 4. **Handling Loading, Error, and Data**

When consuming APIs, it's common to manage the loading state, handle errors, and update the component with the fetched data.

1. **Loading State**: Display a loading message or spinner while the request is being processed.
2. **Error Handling**: Display an error message if something goes wrong during the API call.
3. **Data Rendering**: Render the data once it is successfully fetched.

---

### 5. **Customizing Requests**

Both `fetch` and `Axios` allow you to customize requests with headers, authentication, query parameters, etc.

#### Example (Using Axios with Authorization Header)

```jsx
axios
  .get("https://jsonplaceholder.typicode.com/posts", {
    headers: {
      Authorization: "Bearer YOUR_ACCESS_TOKEN",
    },
  })
  .then((response) => {
    console.log(response.data);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });
```

---

### 6. **Cleanup (Canceling Requests)**

When making requests, it's important to cancel them if the component unmounts before the request completes, to prevent memory leaks or unnecessary updates.

#### Example (Using Axios Cancellation)

```jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const source = axios.CancelToken.source();

    axios
      .get("https://jsonplaceholder.typicode.com/posts", {
        cancelToken: source.token,
      })
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((err) => {
        if (axios.isCancel(err)) {
          console.log("Request canceled", err.message);
        } else {
          setError(err.message);
          setLoading(false);
        }
      });

    // Cleanup function to cancel request on unmount
    return () => {
      source.cancel("Operation canceled by the user.");
    };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return <div>{JSON.stringify(data)}</div>;
}

export default DataFetcher;
```

---

### Conclusion

- **Using `fetch`**: It's simple to use and built into the browser but requires more manual error handling and response parsing.
- **Using `Axios`**: A more feature-rich library that simplifies requests and provides features like request cancellation, automatic JSON parsing, and better error handling.

Both `fetch` and `Axios` allow you to consume a RESTful JSON API, handle loading and error states, and render the response data to your React components. Choose the one that fits your project needs and preferences.

Your notes cover the basic process of consuming REST APIs in React using `fetch` and Axios. The examples are good for beginners, but several important improvements are needed for production-level applications and Senior React interviews.

The biggest issues are:

1. `fetch()` does not automatically reject for HTTP errors such as 404 or 500.
2. The examples don't cancel requests when components unmount.
3. The empty dependency array does not guarantee exactly one request in React Strict Mode during development.
4. Axios `CancelToken` is deprecated; use `AbortController` instead.
5. API calls should handle race conditions, stale responses, and invalid response data.

# **1. Fetch API vs Axios**

| Feature                         | Fetch                                      | Axios                        |
| ------------------------------- | ------------------------------------------ | ---------------------------- |
| Installation                    | Built into browsers                        | Requires installation        |
| JSON parsing                    | Manual with `.json()`                      | Automatic for JSON responses |
| HTTP 404/500                    | Does not reject automatically              | Rejects by default           |
| Request cancellation            | AbortController                            | AbortController              |
| Interceptors                    | Not built in                               | Supported                    |
| Timeout                         | AbortSignal-based options                  | Built-in timeout option      |
| Query parameters                | Manual URL construction or URLSearchParams | `params` option              |
| Request/response transformation | Manual                                     | Built-in support             |

**Interview answer:** Fetch is a native browser API suitable for straightforward requests. Axios provides additional conveniences such as interceptors, automatic JSON transformation, and configurable request handling.

# **2. Correct Fetch implementation for production**

Let's improve your original example.

```javascript
import { useEffect, useState } from "react";

function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          {
            signal: controller.signal
          }
        );

        // Fetch does not reject for HTTP 404 or 500.
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const result = await response.json();

        if (!Array.isArray(result)) {
          throw new Error("Invalid API response");
        }

        setData(result);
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

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error}</p>;

  if (data.length === 0) return <p>No records found.</p>;

  return (
    <ul>
      {data.map(item => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}

export default DataFetcher;
```

### **What did we improve?**

- Added `AbortController`.
- Added HTTP status validation using `response.ok`.
- Added response structure validation.
- Added error handling.
- Added cleanup.
- Added empty-state rendering.

# **3. Correct Axios implementation**

Axios supports `AbortController`, so there is no need to use the older `CancelToken` API.

```javascript
import { useEffect, useState } from "react";
import axios from "axios";

function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
          {
            signal: controller.signal
          }
        );

        setData(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error}</p>;

  if (data.length === 0) return <p>No records found.</p>;

  return (
    <ul>
      {data.map(item => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}

export default DataFetcher;
```

# **4. Important senior-level API concepts**

## **A. Why do we check&#x20;**`response.ok`**&#x20;in Fetch?**

Consider:

```javascript
const response = await fetch("/api/users");

const data = await response.json();
```

Suppose the server returns HTTP 500.

Surprisingly, `fetch()` still resolves with a Response object.

It rejects automatically for certain network-level failures, but not ordinary HTTP error statuses.

Therefore:

```javascript
if (!response.ok) {
  throw new Error(`Request failed: ${response.status}`);
}
```

Axios behaves differently: by default, HTTP statuses outside its accepted success range reject the Promise.

## **B. Why do we cancel API requests?**

Imagine this scenario:

1. User opens the User Profile page.
2. React starts an API request.
3. User navigates to the Dashboard.
4. User Profile unmounts.
5. The original request is no longer needed.

Using `AbortController` cancels the request when the component unmounts.

This avoids unnecessary work and prevents obsolete results from being used.

**Important:** Cancellation is not the same as guaranteeing that the server never processed the request. The server may already have received it.

## **C. What is a race condition in API calls?**

This is a very important senior interview question.

Imagine a search component:

1. User searches for `React`.
2. Request A starts.
3. User quickly searches for `Angular`.
4. Request B starts.
5. Request B completes first.
6. Request A completes later.

Without protection, the older React response can overwrite the newer Angular results.

**Race condition example**

1. Search `React`

   Request A

   Starts first
2. Search `Angular`

   Request B

   Starts second
3. Angular response arrives first and updates the UI.
4. React response arrives later and incorrectly overwrites Angular results.

Solution

Cancel the previous request or ignore outdated responses.

Example using `AbortController`:

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function searchUsers() {
    try {
      const response = await fetch(
        `/api/users?search=${encodeURIComponent(search)}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const result = await response.json();

      setUsers(result);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  searchUsers();

  return () => controller.abort();
}, [search]);
```

When `search` changes, React runs the previous effect's cleanup before setting up the next effect.

## **D. Why does an API sometimes execute twice in React 18 development?**

This is a frequently asked interview question.

When using React Strict Mode in development, React performs an additional Effect setup and cleanup cycle to help identify unsafe side effects.

Conceptually:

```plaintext
Effect setup
    ↓
Effect cleanup
    ↓
Effect setup again
```

Therefore, you may observe two network requests in development.

This is intentional development behavior, not necessarily a production bug.

**Solution:**

- Implement proper cleanup.
- Make operations safe to repeat.
- Use request cancellation where appropriate.
- Use a data-fetching library when caching and deduplication are required.

Do not remove Strict Mode just to hide the duplicate request.

# **5. POST request: production-style example**

Your POST example is correct. Here is a version with error handling and loading state.

```javascript
async function createPost(post) {
  const response = await fetch("/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(post)
  });

  if (!response.ok) {
    throw new Error(`Failed: ${response.status}`);
  }

  return response.json();
}
```

Usage:

```javascript
async function handleSubmit() {
  try {
    setLoading(true);
    setError(null);

    const result = await createPost({
      title: "React",
      body: "Learning React API integration",
      userId: 1
    });

    console.log("Created:", result);
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
}
```

Remember:

- GET: Retrieve data.
- POST: Create a resource or trigger an operation.
- PUT: Replace a resource.
- PATCH: Partially update a resource.
- DELETE: Delete a resource.

# **6. Axios interceptors: important for senior interviews**

Interceptors allow you to execute common logic before requests or after responses.

For example, attaching an authorization header:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "/api"
});

api.interceptors.request.use(config => {
  config.headers.Authorization = `Bearer ${getAccessToken()}`;

  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Handle authentication expiration.
    }

    return Promise.reject(error);
  }
);

export default api;
```

Typical use cases:

- Attaching authentication headers.
- Centralized error handling.
- Logging requests.
- Handling authentication expiration.
- Normalizing API responses.

For authentication, avoid treating a client-side interceptor as a security boundary. The server must validate credentials and permissions.

# **7. How should a senior React developer structure API calls?**

For a larger application, avoid placing all API logic directly inside UI components.

A simple separation:

**ProductPage.jsx**

UI and user interactions

**useProducts.js**

Data-fetching state and lifecycle

**productService.js**

HTTP requests and API operations

**REST API / Backend**

Example folder structure:

```plaintext
src/
 ├── components/
 │    └── ProductList.jsx
 │
 ├── hooks/
 │    └── useProducts.js
 │
 ├── services/
 │    ├── api.js
 │    └── productService.js
 │
 └── pages/
      └── ProductPage.jsx
```

For larger applications, consider:

- **TanStack Query:** Server-state caching, background refetching, retries, and request lifecycle management.
- **RTK Query:** API data fetching and caching integrated with Redux Toolkit.
- **React Router data APIs or framework loaders:** Route-level data fetching.

These tools can reduce the amount of manual loading, error, caching, and synchronization logic.

# **8. Senior React interview questions**

Try these scenarios after reviewing the concepts above.

1. Why does Fetch not throw an error for HTTP 404 or 500?
2. What is the difference between network errors and HTTP errors?
3. Why should API requests be cancelled when a component unmounts?
4. How do you prevent race conditions when users search rapidly?
5. Why can `useEffect` execute twice in React Strict Mode?
6. How do you prevent duplicate POST requests when a user clicks Submit multiple times?
7. What is the difference between Axios interceptors and a custom API service?
8. How do you handle expired access tokens and refresh tokens?
9. How would you implement pagination and infinite scrolling?
10. How do you prevent stale API responses from overwriting newer data?
11. What happens if the API returns `null` instead of an array?
12. How would you implement retry logic without creating duplicate operations?
13. What is the difference between optimistic updates and normal API updates?
14. How do TanStack Query and `useEffect` differ?
15. How would you share cached API data across multiple components?

**My recommendation:** For a senior React interview, concentrate particularly on HTTP error handling, request cancellation, race conditions, Strict Mode, Axios interceptors, authentication, and server-state caching. These topics demonstrate practical API integration experience rather than just knowing how to call `fetch()`.

# **Senior React Interview – REST API Integration (15 Questions & Answers)**

These questions focus on real-world API integration scenarios, error handling, authentication, performance, and server-state management.

## **Q1. Why does Fetch not throw an error for HTTP 404 or 500?**

The Fetch API rejects its Promise for network-level failures, but it does not automatically reject for HTTP error status codes.

For example:

```javascript
const response = await fetch("/api/users");
console.log(response.status);
```

Even if the server returns HTTP 500, `fetch()` resolves with a `Response` object.

We need to check `response.ok`.

```javascript
async function getUsers() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}
```

`response.ok` returns:

- `true` for HTTP status codes 200–299.
- `false` for other HTTP status codes.

**Real-world scenario:** Your React application requests customer details. The backend returns 404 because the customer doesn't exist. Without checking `response.ok`, your application might incorrectly treat the response as successful.

**Interview takeaway:** Fetch handles transport-level failures, but developers must explicitly handle HTTP error statuses.

## **Q2. What is the difference between network errors and HTTP errors?**

| Network error                                                       | HTTP error                                            |
| ------------------------------------------------------------------- | ----------------------------------------------------- |
| Request cannot successfully complete at the transport/browser level | Server or intermediary returns an HTTP error response |
| No usable HTTP response is received                                 | HTTP response is received                             |
| Fetch Promise generally rejects                                     | Fetch Promise generally resolves                      |
| Examples: DNS failure, connection failure, network interruption     | Examples: 400, 401, 403, 404, 500                     |

Example:

```javascript
try {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();
  return data;

} catch (error) {
  console.error(error);
}
```

Notice that this `catch` can handle both the explicitly thrown HTTP error and network-level failures.

**Senior-level distinction:** CORS failures can also appear as generic Fetch network errors in browser JavaScript. The browser may deliberately hide the underlying response details.

## **Q3. Why should API requests be cancelled when a component unmounts?**

Imagine this scenario:

1. User opens the Customer Profile page.
2. React starts an API request.
3. User navigates to another page.
4. Customer Profile unmounts.
5. The old API request is no longer needed.

We can use `AbortController`.

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchUser() {
    try {
      const response = await fetch("/api/user", {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }

      const data = await response.json();

      setUser(data);

    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  fetchUser();

  return () => {
    controller.abort();
  };

}, []);
```

**Benefits:**

- Stops unnecessary network work where cancellation is supported.
- Prevents obsolete responses from updating the UI.
- Reduces resource consumption.
- Helps avoid stale results.

Important: Cancellation does not guarantee that the server never received or processed the request.

## **Q4. How do you prevent race conditions when users search rapidly?**

This is a common real-world scenario.

Suppose a user searches:

```plaintext
Request A: React
Request B: Angular
```

Request A starts first, but Request B finishes first.

Without protection, the older React response might overwrite the newer Angular results.

### **Solution: AbortController**

```javascript
function SearchUsers() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!search.trim()) {
      setUsers([]);
      return;
    }

    const controller = new AbortController();

    async function searchUsers() {
      try {
        const response = await fetch(
          `/api/users?q=${encodeURIComponent(search)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const result = await response.json();

        setUsers(result);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    searchUsers();

    return () => controller.abort();

  }, [search]);

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search users"
      />

      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}
```

Whenever the search value changes, the previous effect is cleaned up and its request is aborted.

**Senior-level improvement:** Combine debouncing with request cancellation for search interfaces that send requests on every keystroke.

## **Q5. Why can&#x20;**`useEffect`**&#x20;execute twice in React Strict Mode?**

In React 18 and later, Strict Mode performs an additional Effect setup and cleanup cycle in development to help detect unsafe side effects.

Conceptually:

**Effect setup**

**Effect cleanup**

**Effect setup again**

Example:

```javascript
useEffect(() => {
  console.log("Effect executed");

  return () => {
    console.log("Cleanup executed");
  };
}, []);
```

You may observe:

```plaintext
Effect executed
Cleanup executed
Effect executed
```

This happens in development Strict Mode, not as the normal production behavior.

**Why does React do this?**

React wants developers to identify effects that don't clean up properly or aren't safe to set up more than once.

**Interview takeaway:** Don't remove Strict Mode to hide duplicate requests. Write effects with correct cleanup and make operations safe to repeat.

## **Q6. How do you prevent duplicate POST requests when a user clicks Submit multiple times?**

Imagine a payment or order submission form.

A user clicks Submit several times because the UI appears unresponsive.

Without protection, multiple POST requests may create duplicate orders.

### **Approach 1: Disable the button**

```javascript
function OrderForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (loading) return;

    setLoading(true);

    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ productId: 101 })
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <button disabled={loading} onClick={handleSubmit}>
      {loading ? "Submitting..." : "Submit Order"}
    </button>
  );
}
```

This improves the UI, but it is not sufficient as a complete duplicate-submission safeguard. Multiple calls can occur before a state update is reflected.

### **Approach 2: Use a ref as a synchronous client-side guard**

```javascript
const submittingRef = useRef(false);

async function handleSubmit() {
  if (submittingRef.current) return;

  submittingRef.current = true;
  setLoading(true);

  try {
    await createOrder();
  } catch (error) {
    setError(error.message);
  } finally {
    submittingRef.current = false;
    setLoading(false);
  }
}
```

### **Approach 3: Backend idempotency key**

For important operations, the backend should support idempotency keys.

```javascript
const idempotencyKey = crypto.randomUUID();

await fetch("/api/orders", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": idempotencyKey
  },
  body: JSON.stringify(order)
});
```

The backend stores the key and ensures repeated requests with the same key don't create multiple orders.

**Senior-level takeaway:** Frontend guards improve UX; backend idempotency provides reliable duplicate-operation protection. Generate one key per logical operation and reuse it for retries.

## **Q7. What is the difference between Axios interceptors and a custom API service?**

Both help centralize API logic, but they have different responsibilities.

### **Axios interceptors**

Interceptors execute common logic before requests or after responses.

```javascript
api.interceptors.request.use(config => {
  config.headers.Authorization =
    `Bearer ${getAccessToken()}`;

  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Handle authentication expiration.
    }

    return Promise.reject(error);
  }
);
```

### **Custom API service**

A service organizes business-specific API operations.

```javascript
const userService = {
  getUsers() {
    return api.get("/users");
  },

  getUserById(id) {
    return api.get(`/users/${id}`);
  },

  createUser(user) {
    return api.post("/users", user);
  }
};
```

### **Comparison**

| Axios interceptors                   | API service                      |
| ------------------------------------ | -------------------------------- |
| Cross-cutting request/response logic | Business-specific API operations |
| Authentication headers               | User CRUD operations             |
| Centralized error processing         | Endpoint organization            |
| Logging and request transformation   | Reusable business API methods    |

**Senior-level takeaway:** Interceptors handle common HTTP behavior, while API services organize endpoint-specific operations. They work together.

## **Q8. How do you handle expired access tokens and refresh tokens?**

Consider an application using token-based authentication.

- Access token: Used to access protected APIs.
- Refresh token: Used to obtain a new access token when the old one expires.

### **Typical flow**

**React sends API request**

**Backend returns 401 Unauthorized**

**Refresh token flow**

**Receive new access token**

**Retry original API request**

### **Example Axios response interceptor**

Simplified illustration:

```javascript
let refreshPromise = null;

api.interceptors.response.use(
  response => response,

  async error => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          refreshPromise = refreshAccessToken()
            .finally(() => {
              refreshPromise = null;
            });
        }

        const newToken = await refreshPromise;

        originalRequest.headers.Authorization =
          `Bearer ${newToken}`;

        return api(originalRequest);

      } catch (refreshError) {
        // Clear authentication state and redirect to login.
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
```

The shared `refreshPromise` prevents simultaneous 401 responses from independently starting multiple refresh requests.

### **Senior-level security considerations**

- Use secure, HttpOnly, Secure cookies for refresh tokens where appropriate.
- Implement refresh-token rotation and server-side revocation.
- Protect cookie-based refresh endpoints against CSRF.
- Avoid storing sensitive long-lived tokens in localStorage.
- Avoid infinite refresh/retry loops.
- Coordinate refresh behavior across browser tabs where needed.

A 401 can have causes other than token expiry, so refresh only when the API's authentication contract indicates that refreshing is appropriate.

## **Q9. How would you implement pagination and infinite scrolling?**

These are two approaches to loading large datasets.

### **A. Pagination**

The user explicitly navigates between pages.

Example:

```javascript
function Users() {
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch(
          `/api/users?page=${page}&limit=10`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load users");
        }

        const result = await response.json();

        setUsers(result.items);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, [page]);

  return (
    <>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}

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

### **B. Infinite scrolling**

New data loads automatically when the user reaches the bottom of the list.

A common approach is `IntersectionObserver`.

```javascript
const observerRef = useRef(null);

const lastItemRef = useCallback(node => {
  if (observerRef.current) {
    observerRef.current.disconnect();
  }

  observerRef.current = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && hasNextPage && !isLoading) {
      fetchNextPage();
    }
  });

  if (node) {
    observerRef.current.observe(node);
  }
}, [hasNextPage, isLoading, fetchNextPage]);
```

Attach it to the last item:

```javascript
{users.map((user, index) => (
  <div
    key={user.id}
    ref={index === users.length - 1 ? lastItemRef : null}
  >
    {user.name}
  </div>
))}
```

In production, also clean up the observer and guard against concurrent page requests.

### **Comparison**

| Pagination                            | Infinite scrolling                 |
| ------------------------------------- | ---------------------------------- |
| User controls page navigation         | Data loads automatically           |
| Easier to navigate to a specific page | Good for continuous browsing       |
| Easier to preserve page URLs          | Requires careful scroll management |
| Suitable for admin tables             | Suitable for feeds and timelines   |

**Senior-level takeaway:** Use pagination for data-heavy administrative screens and infinite scrolling for continuous content feeds. Consider virtualization when the accumulated list becomes large.

## **Q10. How do you prevent stale API responses from overwriting newer data?**

This is closely related to race conditions.

One solution is request cancellation. Another is a request ID.

### **Request ID approach**

```javascript
const requestIdRef = useRef(0);

async function fetchUsers(search) {
  const requestId = ++requestIdRef.current;

  try {
    const response = await fetch(
      `/api/users?q=${encodeURIComponent(search)}`
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const result = await response.json();

    if (requestId !== requestIdRef.current) {
      return;
    }

    setUsers(result);

  } catch (error) {
    if (requestId === requestIdRef.current) {
      setError(error.message);
    }
  }
}
```

Explanation:

1. Every request receives a unique increasing ID.
2. A newer request increments the ID.
3. When an older request finishes, its ID no longer matches.
4. Its response is ignored.

**Important:** This protects client-side state from stale results. It does not cancel the network request itself.

## **Q11. What happens if the API returns&#x20;**`null`**&#x20;instead of an array?**

Consider:

```javascript
const [users, setUsers] = useState([]);

users.map(user => <p>{user.name}</p>);
```

If the API returns `null` and we directly execute:

```javascript
setUsers(null);
```

The component crashes when calling `.map()`.

### **Solution: Validate the response**

```javascript
const response = await fetch("/api/users");

if (!response.ok) {
  throw new Error("API failed");
}

const result = await response.json();

if (!Array.isArray(result)) {
  throw new Error("Invalid users response");
}

setUsers(result);
```

If the API contract explicitly defines `null` as an empty collection, normalize it:

```javascript
setUsers(Array.isArray(result) ? result : []);
```

Don't silently convert every unexpected response into an empty array. That can hide backend contract violations.

**Senior-level takeaway:** Validate and normalize API responses at the service boundary, not repeatedly inside every component.

## **Q12. How would you implement retry logic without creating duplicate operations?**

Retrying a failed request depends on the HTTP method and the reason for failure.

For example:

| Request | Retry considerations                                              |
| ------- | ----------------------------------------------------------------- |
| GET     | Usually safe to retry                                             |
| PUT     | Idempotent by HTTP semantics, assuming correct API implementation |
| DELETE  | Idempotent by HTTP semantics, assuming correct API implementation |
| POST    | May create duplicates unless protected                            |
| PATCH   | Depends on the operation and API contract                         |

### **Example GET retry**

```javascript
async function fetchWithRetry(url, retries = 3) {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return await response.json();

    } catch (error) {
      if (attempt === retries - 1) {
        throw error;
      }

      await new Promise(resolve =>
        setTimeout(resolve, 1000 * (attempt + 1))
      );
    }
  }
}
```

This is a simplified example. A production retry policy should distinguish retryable errors from permanent failures.

**Best practices:**

- Retry transient network errors and appropriate server errors.
- Avoid automatically retrying ordinary 4xx errors.
- Use exponential backoff and jitter.
- Respect server `Retry-After` headers.
- Use idempotency keys for operations such as creating orders.
- Avoid unbounded retries.

**Real-world scenario:** If an order POST request times out, the client may not know whether the backend processed it. Repeating the request without an idempotency mechanism could create duplicate orders.

## **Q13. What is the difference between optimistic updates and normal API updates?**

### **Normal API update**

The UI waits for the server response before displaying the updated data.

```javascript
async function updateUser(user) {
  const response = await fetch(`/api/users/${user.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  });

  if (!response.ok) {
    throw new Error("Update failed");
  }

  const updatedUser = await response.json();

  setUsers(prev =>
    prev.map(item =>
      item.id === updatedUser.id ? updatedUser : item
    )
  );
}
```

### **Optimistic update**

The UI updates immediately before the server confirms success.

```javascript
async function updateUser(updatedUser) {
  const previousUsers = users;

  setUsers(prev =>
    prev.map(user =>
      user.id === updatedUser.id
        ? updatedUser
        : user
    )
  );

  try {
    const response = await fetch(
      `/api/users/${updatedUser.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedUser)
      }
    );

    if (!response.ok) {
      throw new Error("Update failed");
    }

    const savedUser = await response.json();

    setUsers(prev =>
      prev.map(user =>
        user.id === savedUser.id ? savedUser : user
      )
    );

  } catch (error) {
    setUsers(previousUsers);
    setError(error.message);
  }
}
```

This example illustrates the idea; in production, rollback should account for overlapping updates so an older failure doesn't overwrite newer successful changes.

### **Comparison**

| Normal update                 | Optimistic update                         |
| ----------------------------- | ----------------------------------------- |
| Waits for API response        | Updates UI immediately                    |
| Slower perceived response     | Faster perceived response                 |
| Simpler error handling        | Requires rollback or reconciliation       |
| Useful for critical workflows | Useful for likes, votes, and simple edits |

**Senior-level takeaway:** Optimistic updates improve perceived performance, but the backend remains the source of truth.

## **Q14. How do TanStack Query and&#x20;**`useEffect`**&#x20;differ?**

`useEffect` is a React Hook for synchronizing components with external systems.

TanStack Query is a server-state management library that provides data fetching, caching, synchronization, and mutation management.

### **Using useEffect**

```javascript
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function fetchUsers() {
      try {
        const response = await fetch("/api/users");

        if (!response.ok) {
          throw new Error("Failed to load users");
        }

        const data = await response.json();

        if (active) {
          setUsers(data);
        }

      } catch (error) {
        if (active) {
          setError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return users.map(user => (
    <p key={user.id}>{user.name}</p>
  ));
}
```

### **Using TanStack Query**

```javascript
import { useQuery } from "@tanstack/react-query";

function Users() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["users"],
    queryFn: async ({ signal }) => {
      const response = await fetch("/api/users", { signal });

      if (!response.ok) {
        throw new Error("Failed to load users");
      }

      return response.json();
    }
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>{error.message}</p>;

  return data.map(user => (
    <p key={user.id}>{user.name}</p>
  ));
}
```

### **Comparison**

| useEffect                        | TanStack Query            |
| -------------------------------- | ------------------------- |
| React built-in Hook              | External library          |
| Manual loading/error state       | Built-in query state      |
| Manual caching implementation    | Query caching             |
| Manual retry logic               | Configurable retries      |
| Manual refetch management        | Background refetching     |
| No automatic shared server cache | Shared cache by query key |

**Senior-level takeaway:** Use `useEffect` for general side effects. Use TanStack Query when managing server state becomes complex.

## **Q15. How would you share cached API data across multiple components?**

Imagine an application with:

- Header showing customer information.
- Dashboard showing customer details.
- Profile page showing customer details.
- Sidebar showing customer information.

Without caching, each component might independently request the same API.

### **Approach 1: React Context**

You can fetch data in a common parent and distribute it through Context.

```javascript
const UserContext = createContext(null);

function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/user")
      .then(response => response.json())
      .then(setUser);
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
```

Components can access the shared value:

```javascript
function Header() {
  const { user } = useContext(UserContext);

  return <h2>{user?.name}</h2>;
}
```

Context distributes data, but you must still implement caching, refetching, and synchronization yourself.

### **Approach 2: TanStack Query**

```javascript
const { data: user } = useQuery({
  queryKey: ["user"],
  queryFn: fetchUser
});
```

Another component can use the same query:

```javascript
function Header() {
  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser
  });

  return <h2>{user?.name}</h2>;
}
```

With the same QueryClient and query key, TanStack Query shares cached server data between components.

### **Comparison**

| Context                           | TanStack Query                                    |
| --------------------------------- | ------------------------------------------------- |
| General application state sharing | Server-state management                           |
| You manage API caching            | Built-in query cache                              |
| Manual refetching                 | Automatic refetching options                      |
| Useful for theme/auth preferences | Useful for API data                               |
| No built-in request deduplication | Deduplicates concurrent queries with the same key |

**Senior-level takeaway:** Context is useful for sharing client-side state. TanStack Query is more suitable for shared server-state caching.

# **Final senior interview revision table**

| No. | Topic                  | Most important concept               |
| --- | ---------------------- | ------------------------------------ |
| 1   | Fetch HTTP errors      | `response.ok`                        |
| 2   | Network vs HTTP errors | Transport failure vs HTTP response   |
| 3   | Request cancellation   | `AbortController`                    |
| 4   | Race conditions        | Cancel obsolete requests             |
| 5   | Strict Mode            | Additional development setup/cleanup |
| 6   | Duplicate POST         | Ref guard + backend idempotency      |
| 7   | Axios interceptors     | Cross-cutting HTTP logic             |
| 8   | Token refresh          | Refresh flow + concurrency control   |
| 9   | Pagination             | Page-based vs infinite scrolling     |
| 10  | Stale responses        | Request IDs or cancellation          |
| 11  | Null API response      | Validation and normalization         |
| 12  | Retry logic            | Backoff + idempotency                |
| 13  | Optimistic updates     | Immediate UI update + rollback       |
| 14  | TanStack Query         | Server-state management              |
| 15  | Shared cache           | Query keys and shared QueryClient    |

## **Five particularly important senior-level scenarios**

1. **Search race condition:** A user types quickly, and responses arrive out of order. How do you ensure the latest search wins?
2. **Duplicate order creation:** A user clicks Submit multiple times or the request times out. How do you guarantee only one order is created?
3. **Concurrent token refresh:** Five API requests return 401 simultaneously. How do you avoid five refresh requests?
4. **Stale cache:** One component updates a customer, but other components still show old customer details. How do you synchronize the cache?
5. **Optimistic update failure:** A user updates a record while another user modifies it on the server. How do you handle conflicts and rollback?

These five scenarios are particularly valuable because they test architecture, asynchronous JavaScript, API reliability, and real-world React experience—not just Hook syntax.
