***Api call in react.md***

In React, you typically call an API to fetch or send data using the **`fetch`** API, **`axios`**, or other HTTP libraries. The most common approach is to make these API calls in **lifecycle methods** (class components) or **hooks** (functional components).

Here are the most common methods to call an API in React, along with the appropriate usage in both class-based and functional components:

### 1. **Using `fetch` in React**

The `fetch` API is a native JavaScript API to make HTTP requests.

#### Example in **Functional Component** with `useEffect` and `fetch`

```javascript
import React, { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch data when the component mounts
    fetch("https://api.example.com/data")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []); // Empty array ensures the API is called only once on mount

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>API Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default App;
```

#### Key points

- `useEffect` runs once on component mount (because of the empty dependency array `[]`).
- `fetch` returns a Promise, which is handled with `.then()` and `.catch()` for success and error handling.
- Use `useState` to manage the fetched data (`data`), loading state (`loading`), and any errors (`error`).

#### Example in **Class Component** with `componentDidMount`

```javascript
import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: null,
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    // Fetch data when the component mounts
    fetch("https://api.example.com/data")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ data, loading: false });
      })
      .catch((error) => {
        this.setState({ error, loading: false });
      });
  }

  render() {
    const { data, loading, error } = this.state;

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;

    return (
      <div>
        <h1>API Data</h1>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    );
  }
}

export default App;
```

#### Key points

- The `componentDidMount` lifecycle method is used to fetch data after the component is mounted.
- State is managed via `this.setState()` to update the data, loading state, and error state.

---

### 2. **Using `axios` in React**

`axios` is a popular promise-based HTTP client for the browser and Node.js. It simplifies handling requests and responses.

#### First, Install `axios`

```bash
npm install axios
```

#### Example in **Functional Component** with `useEffect` and `axios`

```javascript
import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch data with axios when the component mounts
    axios
      .get("https://api.example.com/data")
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>API Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default App;
```

#### Example in **Class Component** with `componentDidMount` and `axios`

```javascript
import React, { Component } from "react";
import axios from "axios";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: null,
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    // Fetch data with axios when the component mounts
    axios
      .get("https://api.example.com/data")
      .then((response) => {
        this.setState({ data: response.data, loading: false });
      })
      .catch((error) => {
        this.setState({ error, loading: false });
      });
  }

  render() {
    const { data, loading, error } = this.state;

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error.message}</p>;

    return (
      <div>
        <h1>API Data</h1>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    );
  }
}

export default App;
```

#### Key points

- `axios.get()` is used to send a GET request to the API.
- It handles the promise-based response with `.then()` for success and `.catch()` for errors.
- `axios` automatically parses the response data as JSON, so you don’t need to manually call `.json()` like with `fetch`.

---

### 3. **Handling POST Requests**

You can use both `fetch` and `axios` to make POST requests by passing the required body data. Here's how you can send data to an API.

#### Example with **`axios`** (POST Request)

```javascript
import React, { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://api.example.com/submit", { name });
      setResponse(res.data);
    } catch (error) {
      console.error("Error submitting form", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
}

export default App;
```

---

### 4. **Async/Await with `fetch` or `axios`**

You can also use `async/await` for cleaner code when dealing with promises.

#### Example with **`fetch` and async/await`**

```javascript
import React, { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://api.example.com/data");
        const data = await response.json();
        setData(data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>API Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default App;
```

---

### Conclusion

- **`fetch`** and **`axios`** are both commonly used to make API calls in React.
- **`axios`** is simpler and provides more features (like automatic JSON parsing and handling of timeouts), but **`fetch`** is built into JavaScript and has a simpler API.
- The **`useEffect`** hook in functional components and **`componentDidMount`** in class components are where API calls are typically made, ensuring they happen after the component is rendered.
- For **POST requests**, both `fetch` and `axios` support sending data in the request body.

Both methods work well, but `axios` is often preferred due to its simplicity, better error handling, and additional features.

Yes, absolutely! You can create separate files for API calls like `fetch` or `axios` to make your code more modular and reusable. This is a great practice for maintaining clean and maintainable code. You can either create a custom hook or an `axios` instance that can be imported into your components when needed.

Here are the steps for both approaches:

### 1. **Using `axios` with an Instance**

Instead of calling `axios` directly in your components, you can create a custom `axios` instance, set common configurations (like the base URL, headers, etc.), and then import that instance in your components.

#### Step 1: Create an `axios` instance

Create a new file `api.js` or `axiosInstance.js` for managing API calls using `axios`.

```javascript
// src/api/axiosInstance.js

import axios from "axios";

// Create an axios instance with common configurations
const axiosInstance = axios.create({
  baseURL: "https://api.example.com/", // Set the base URL for your API
  headers: {
    "Content-Type": "application/json",
    // Add any other headers like authorization token if required
  },
});

// You can also add request/response interceptors here if needed

export default axiosInstance;
```

#### Step 2: Use the `axios` instance in components

Now, in your React components, you can import the `axiosInstance` and use it to make API calls.

```javascript
// src/components/MyComponent.js

import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

function MyComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axiosInstance
      .get("data") // Relative URL since the base URL is already set
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>API Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default MyComponent;
```

#### Key benefits of this approach

- **Reusability**: The `axiosInstance` can be reused across multiple components without needing to repeat the configuration.
- **Centralized configuration**: Any changes (such as the base URL, headers, or authorization) can be easily managed in one place.

---

### 2. **Using a Custom Hook for API Calls**

Another approach is to create a **custom hook** to handle the API calls. This is especially useful for making API calls more declarative and reusable, especially when you need to handle logic such as loading states, errors, etc.

#### Step 1: Create a custom hook `useApi.js`

```javascript
// src/hooks/useApi.js

import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

const useApi = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(endpoint); // API call with the provided endpoint
        setData(response.data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint]);

  return { data, loading, error };
};

export default useApi;
```

#### Step 2: Use the custom hook in your components

Now, you can use this custom hook inside any functional component to fetch data.

```javascript
// src/components/MyComponent.js

import React from "react";
import useApi from "../hooks/useApi";

function MyComponent() {
  const { data, loading, error } = useApi("data"); // The endpoint you want to call

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>API Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default MyComponent;
```

#### Key benefits of this approach

- **Separation of concerns**: The hook abstracts the logic of making an API request and handling the state.
- **Reusability**: You can reuse the hook across multiple components without needing to rewrite the logic for fetching data.
- **Cleaner components**: The components focus solely on UI rendering, while the API logic is abstracted away.

---

### 3. **Using `fetch` with a Custom Hook**

If you prefer using `fetch` instead of `axios`, you can also create a custom hook for making API calls. Here's how you can do that:

#### Step 1: Create a custom hook `useFetch.js`

```javascript
// src/hooks/useFetch.js

import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        setData(data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
```

#### Step 2: Use the custom hook in your components

```javascript
// src/components/MyComponent.js

import React from "react";
import useFetch from "../hooks/useFetch";

function MyComponent() {
  const { data, loading, error } = useFetch("https://api.example.com/data");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>API Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default MyComponent;
```

---

### Conclusion

You can create a separate file for `axios` instances or custom hooks for API calls in React. This improves the reusability, maintainability, and separation of concerns in your application.

- **`axios` instance**: Best used when you want to set global configurations like base URL, authentication headers, or interceptors.
- **Custom Hook (`useApi` or `useFetch`)**: Best used when you want to abstract the logic for making API calls and keep your components clean and declarative.

Both approaches allow you to manage API requests in a centralized and reusable way.

************************

Your notes cover the basic API integration approaches in React. For a **Senior React Developer interview**, I would improve them in a few areas.

The biggest point: **Making an API call inside&#x20;**`useEffect`**&#x20;is not the complete production architecture.** You also need to handle cancellation, stale responses, HTTP errors, authentication, retries, caching and race conditions.

Let's build this step by step.

# **1. Important corrections to your existing notes**

| Your explanation                          | Correction                                                                                                                          |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `useEffect([])` calls API only once       | It runs after the initial commit, but development Strict Mode can run an additional setup/cleanup cycle                             |
| `fetch().catch()` handles API errors      | Fetch rejects on network errors, but HTTP 400/500 responses must be checked using `response.ok`                                     |
| Axios has better error handling           | Axios rejects non-2xx responses by default; both libraries need proper error handling                                               |
| `componentDidMount` is used for API calls | Correct for class components, but cancellation and cleanup are still necessary                                                      |
| Custom hook handles all API calls         | A custom hook is useful for reusable client-side logic, but server-state libraries often provide better caching and synchronization |
| API instance stores authorization         | Never assume a frontend token or header is a security boundary; backend authorization is mandatory                                  |

# **2. Recommended folder structure**

For a medium or large React application:

```plaintext
src/
│
├── api/
│   ├── axiosInstance.ts
│   ├── userApi.ts
│   ├── productApi.ts
│   └── authApi.ts
│
├── hooks/
│   ├── useUsers.ts
│   └── useProducts.ts
│
├── components/
│   ├── UserList.tsx
│   └── ProductList.tsx
│
├── types/
│   └── api.types.ts
│
└── App.tsx
```

Responsibilities:

- `api`: HTTP communication.
- `hooks`: reusable data-fetching and mutation logic.
- `components`: UI rendering.
- `types`: request and response contracts.

# **3. Create a centralized Axios instance**

**axiosInstance.ts**

```typescript
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
```

Why centralize this?

- Common base URL.
- Request and response interceptors.
- Timeout configuration.
- Consistent error handling.
- Authentication integration.

For authentication, prefer a secure server-managed session with an HttpOnly cookie where appropriate. The backend must still validate the session and authorize every protected operation.

# **4. Separate API service functions**

**userApi.ts**

```typescript
import axiosInstance from "./axiosInstance";

export interface User {
  id: number;
  name: string;
  email: string;
}

export async function getUsers(
  signal?: AbortSignal
): Promise<User[]> {
  const response = await axiosInstance.get<User[]>(
    "/users",
    { signal }
  );

  return response.data;
}
```

Now your API logic is independent of React components.

For example, the same `getUsers()` function can be used by multiple components or custom hooks.

# **5. Build a custom hook with cancellation**

This is a better version of your `useApi` example.

**useUsers.ts**

```typescript
import { useEffect, useState } from "react";
import { getUsers, User } from "../api/userApi";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError(null);

        const result = await getUsers(controller.signal);

        setUsers(result);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => {
      controller.abort();
    };
  }, []);

  return { users, loading, error };
}
```

Usage:

```typescript
function UserList() {
  const { users, loading, error } = useUsers();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Why is&#x20;**`AbortController`**&#x20;important?**

Imagine this scenario:

1. User opens the user list.
2. API request starts.
3. User navigates to another page.
4. The component unmounts.
5. The API request is cancelled through the cleanup function.

This avoids unnecessary work and prevents an obsolete request from updating the component's state.

# **6. Important senior-level scenario: Out-of-order API responses**

Suppose a search component sends these requests:

```plaintext
Request 1: React
Request 2: React Hooks
Request 3: React Hooks Interview
```

But the responses arrive in this order:

```plaintext
Response 3 → Response 1 → Response 2
```

If every response updates state, the oldest search result may overwrite the newest one.

A request sequence guard solves this:

```typescript
const requestId = useRef(0);

async function searchUsers(query: string) {
  const currentRequest = ++requestId.current;

  try {
    const response = await fetch(
      `/api/users?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const result = await response.json();

    if (currentRequest !== requestId.current) {
      return;
    }

    setUsers(result);
  } catch (error) {
    if (currentRequest === requestId.current) {
      setError("Unable to search users");
    }
  }
}
```

This ensures only the latest request updates the UI.

For production search, combine this approach with `AbortController` to cancel previous requests.

# **7. POST API calls: use event handlers**

An important interview distinction:

- Initial data fetching: often `useEffect` or a server-state library.
- User-triggered operations: event handlers or mutation functions.

Example:

```typescript
async function createUser(user: {
  name: string;
  email: string;
}) {
  const response = await axiosInstance.post(
    "/users",
    user
  );

  return response.data;
}
```

Component:

```typescript
function CreateUser() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await createUser({
        name: "John",
        email: "john@example.com",
      });

      alert("User created successfully");
    } catch {
      alert("Unable to create user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button disabled={loading} onClick={handleSubmit}>
      {loading ? "Saving..." : "Create User"}
    </button>
  );
}
```

Notice that the API is not called during rendering.

# **8. What about React Query (TanStack Query)?**

For a senior-level application, you should also understand TanStack Query.

It handles much of the repetitive server-state management:

- Caching.
- Loading and error states.
- Background refetching.
- Stale data.
- Request deduplication.
- Query invalidation.
- Pagination and infinite queries.

Example:

```typescript
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/userApi";

function UserList() {
  const {
    data: users = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: ({ signal }) => getUsers(signal),
  });

  if (isLoading) return <p>Loading...</p>;

  if (isError) return <p>{error.message}</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

The `signal` provided by TanStack Query can be passed to Axios, allowing query cancellation.

## **Which approach should you use?**

| Approach            | Best use case                                     |
| ------------------- | ------------------------------------------------- |
| Fetch + useEffect   | Simple API integration                            |
| Axios instance      | Centralized HTTP configuration                    |
| Custom hook         | Reusable component-level logic                    |
| TanStack Query      | Server-state caching and synchronization          |
| Redux Toolkit Query | Server-state management within Redux applications |

# **9. Senior React interview scenarios**

**Interview practice**

8/8 completed

**Q1. What happens if an API returns HTTP 500 using fetch?**

Fetch normally resolves with a Response object. Check response.ok and throw an error for unsuccessful HTTP status codes.

**Q2. How do you cancel an API request when a component unmounts?**

Create an AbortController, pass its signal to fetch or Axios, and call abort() in the effect cleanup.

**Q3. How do you prevent stale API responses?**

Use request cancellation and a request sequence ID or another latest-request guard.

**Q4. Why should POST requests generally not be placed in useEffect?**

A user-triggered POST belongs in an event handler or mutation. Effects are for synchronizing with external systems, not for responding to a particular user click.

**Q5. Does useEffect with [] guarantee one network request?**

No. Development Strict Mode can exercise effect setup and cleanup more than once. Effects must be safe to repeat, and mutations need appropriate idempotency.

**Q6. What happens if two components request the same data?**

Without shared caching, both may issue requests. A server-state library such as TanStack Query can deduplicate matching in-flight queries.

**Q7. How do you handle API rate limiting?**

Handle HTTP 429, respect Retry-After, use bounded retry with backoff, and avoid retrying non-retryable requests.

**Q8. Should API data be stored in Redux?**

Not necessarily. Use a server-state solution for remote data and Redux or another client-state store when shared client-side state requires it.

# **10. Final senior-level architecture**

**React component**

Displays data and handles user interaction

**Custom hook / TanStack Query**

Loading, caching, error and synchronization

**API service / Axios instance**

HTTP requests, headers and interceptors

**Backend API**

Authentication, authorization, validation and business logic

**Database / External services**

## **Interview-ready answer**

"I separate API communication from React components by creating centralized API services and reusable hooks. For simple fetching, I use useEffect with AbortController and proper loading and error handling. For larger applications, I prefer TanStack Query because it provides caching, request deduplication, background refetching and server-state synchronization. For user-triggered operations, I use mutation functions rather than triggering requests during rendering. I also handle stale responses, cancellation, HTTP errors, retries and backend authorization."

**Key senior-level takeaway:** Knowing how to call an API is a junior-level skill. Knowing how to manage API lifecycle, concurrency, caching, cancellation, failures and data consistency is what demonstrates senior-level React engineering.
