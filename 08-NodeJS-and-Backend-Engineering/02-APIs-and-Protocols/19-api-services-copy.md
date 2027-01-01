# Project Structure

Here is the complete, self-contained implementation of the **Enterprise React API Service Architecture** reconstructed from scratch. It integrates:

- **Centralized Axios API Client** with request/response interceptors.
- **Silent JWT Refresh Mechanism** using an interceptor request queue to prevent race conditions.
- **Stateful Tri-State Circuit Breaker** (`CLOSED` $\rightarrow$ `OPEN` $\rightarrow$ `HALF-OPEN`).
- **Configurable Exponential Backoff Retry** utility.
- **Service Layer** with DTO response mapping and `AbortController` cancellation signals.
- **TanStack React Query Integration** with mutation workflows.
- **Full Unit Test Suite** using Jest.

---

### Project Structure

```text
src/
├── api/
│   ├── apiClient.js
│   ├── retry.js
│   └── circuitBreaker.js
├── services/
│   └── userService.js
├── hooks/
│   └── useUsers.js
├── components/
│   └── UsersPage.jsx
└── tests/
    └── userService.test.js

```

---

### 1. Resilience Helpers

#### `src/api/retry.js`

```javascript
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function retryWithBackoff(fn, retries = 3, baseDelayMs = 1000) {
  let attempt = 0;

  while (attempt < retries) {
    try {
      return await fn();
    } catch (error) {
      attempt++;

      // Do not retry 4xx client errors (except 429 Rate Limit)
      const status = error.response?.status;
      const isClientError = status >= 400 && status < 500 && status !== 429;

      if (attempt >= retries || isClientError) {
        throw error;
      }

      const delay = baseDelayMs * Math.pow(2, attempt - 1);
      await wait(delay);
    }
  }
}
```

#### `src/api/circuitBreaker.js`

```javascript
export class CircuitBreaker {
  constructor(fn, failureThreshold = 3, resetTimeoutMs = 10000) {
    this.fn = fn;
    this.failureThreshold = failureThreshold;
    this.resetTimeoutMs = resetTimeoutMs;

    this.failureCount = 0;
    this.state = "CLOSED"; // "CLOSED" | "OPEN" | "HALF-OPEN"
    this.nextAttempt = Date.now();
  }

  async execute(...args) {
    if (this.state === "OPEN") {
      if (Date.now() > this.nextAttempt) {
        this.state = "HALF-OPEN";
      } else {
        throw new Error("Circuit is OPEN: Service temporarily unavailable.");
      }
    }

    try {
      const result = await this.fn(...args);

      if (this.state === "HALF-OPEN") {
        this.state = "CLOSED";
        this.failureCount = 0;
      }

      return result;
    } catch (error) {
      this.failureCount++;

      if (this.failureCount >= this.failureThreshold) {
        this.state = "OPEN";
        this.nextAttempt = Date.now() + this.resetTimeoutMs;
      }

      throw error;
    }
  }
}
```

---

### 2. Centralized Axios API Client

#### `src/api/apiClient.js`

```javascript
import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "https://api.company.com/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });
  failedQueue = [];
};

// 1. Request Interceptor: Attach Access Token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// 2. Response Interceptor: Silent Refresh Queue & Error Handling
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) {
          throw new Error("No refresh token available");
        }

        const { data } = await axios.post(
          `${apiClient.defaults.baseURL}/auth/refresh`,
          { refreshToken },
        );

        const newAccessToken = data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);
        apiClient.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;

        processQueue(null, newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
```

---

### 3. Service Layer

#### `src/services/userService.js`

```javascript
import apiClient from "../api/apiClient";
import { retryWithBackoff } from "../api/retry";
import { CircuitBreaker } from "../api/circuitBreaker";

const userBreaker = new CircuitBreaker((fn) => fn());

// Data Transfer Object (DTO) Transformer
function transformUser(raw) {
  return {
    id: raw.id,
    fullName: raw.name || `${raw.firstName} ${raw.lastName}`,
    email: raw.email.toLowerCase(),
    isActive: Boolean(raw.active),
  };
}

export const UserService = {
  async getUsers(signal) {
    const response = await userBreaker.execute(() =>
      retryWithBackoff(() => apiClient.get("/users", { signal })),
    );

    return response.data.map(transformUser);
  },

  async getUserById(id, signal) {
    const response = await userBreaker.execute(() =>
      retryWithBackoff(() => apiClient.get(`/users/${id}`, { signal })),
    );

    return transformUser(response.data);
  },

  async createUser(userData) {
    const response = await apiClient.post("/users", userData);
    return transformUser(response.data);
  },

  async updateUser(id, userData) {
    const response = await apiClient.put(`/users/${id}`, userData);
    return transformUser(response.data);
  },

  async deleteUser(id) {
    const response = await apiClient.delete(`/users/${id}`);
    return response.status === 204;
  },
};
```

---

### 4. Custom React Hook (TanStack React Query)

#### `src/hooks/useUsers.js`

```javascript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UserService } from "../services/userService";

export const USER_KEYS = {
  all: ["users"],
  detail: (id) => ["users", id],
};

export function useUsers() {
  return useQuery({
    queryKey: USER_KEYS.all,
    queryFn: ({ signal }) => UserService.getUsers(signal),
    staleTime: 5 * 60 * 1000, // 5 minutes cache validity
    gcTime: 10 * 60 * 1000, // 10 minutes memory retention
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newUser) => UserService.createUser(newUser),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USER_KEYS.all });
    },
  });
}
```

---

### 5. UI Component

#### `src/components/UsersPage.jsx`

```js
import React, { useState } from "react";
import { useUsers, useCreateUser } from "../hooks/useUsers";

export default function UsersPage() {
  const { data: users, isLoading, isError, error, refetch } = useUsers();
  const createUserMutation = useCreateUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    createUserMutation.mutate(
      { name, email },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
        },
      },
    );
  };

  if (isLoading) {
    return <div aria-busy="true">Loading users...</div>;
  }

  if (isError) {
    return (
      <div role="alert">
        <p>Failed to load users: {error.message}</p>
        <button onClick={() => refetch()}>Try Again</button>
      </div>
    );
  }

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Enterprise User Management</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "24px" }}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={createUserMutation.isPending}>
          {createUserMutation.isPending ? "Adding..." : "Add User"}
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {users?.map((user) => (
          <li
            key={user.id}
            style={{
              padding: "12px",
              borderBottom: "1px solid #e0e0e0",
            }}
          >
            <strong>{user.fullName}</strong> — <span>{user.email}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

---

### 6. Unit Testing Suite

#### `src/tests/userService.test.js`

```javascript
import apiClient from "../api/apiClient";
import { UserService } from "../services/userService";

jest.mock("../api/apiClient");

describe("UserService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("fetches and correctly maps user DTOs on 200 OK", async () => {
    const rawApiPayload = [
      { id: 1, name: "Ada Lovelace", email: "ADA@EXAMPLE.COM", active: 1 },
    ];

    apiClient.get.mockResolvedValueOnce({ data: rawApiPayload });

    const result = await UserService.getUsers();

    expect(apiClient.get).toHaveBeenCalledWith("/users", { signal: undefined });
    expect(result).toEqual([
      {
        id: 1,
        fullName: "Ada Lovelace",
        email: "ada@example.com",
        isActive: true,
      },
    ]);
  });

  test("propagates 404 Not Found error properly", async () => {
    apiClient.get.mockRejectedValueOnce({
      response: { status: 404, statusText: "Not Found" },
    });

    await expect(UserService.getUserById(999)).rejects.toMatchObject({
      response: { status: 404 },
    });
  });

  test("handles 204 No Content for delete requests", async () => {
    apiClient.delete.mockResolvedValueOnce({ status: 204 });

    const isDeleted = await UserService.deleteUser(1);

    expect(apiClient.delete).toHaveBeenCalledWith("/users/1");
    expect(isDeleted).toBe(true);
  });
});
```

---

### Architectural Validation Matrix

| Concern                | Implementation Detail                                                      | Enterprise Edge-Case Resolved                                                                  |
| ---------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Race Conditions**    | Request queueing via `failedQueue` array in response interceptor           | Prevents multiple parallel requests from firing duplicate refresh token requests on page load. |
| **Cascading Failures** | `CircuitBreaker` (`CLOSED` $\rightarrow$ `OPEN` $\rightarrow$ `HALF-OPEN`) | Avoids DDoS-ing degraded upstream services by failing fast when errors pass the threshold.     |
| **Stale Async State**  | React Query `staleTime` and `gcTime` caching                               | Eliminates redundant network calls on rapid screen/tab navigations.                            |
| **Memory Leaks**       | `AbortController.signal` pass-through                                      | Cancels active HTTP connections when components unmount or queries change.                     |
