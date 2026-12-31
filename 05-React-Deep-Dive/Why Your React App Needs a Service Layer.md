# **Why Your React App Needs a Service Layer**

The main idea is **separation of concerns**.

A React component should primarily focus on rendering UI and handling user interactions. It shouldn't be responsible for every detail of HTTP communication, business rules, data transformation, authentication, retries and error processing.

A service layer helps separate these responsibilities.

## **1. Understand the architecture**

A typical React application can use this architecture:

**1. UI Component**

Rendering, events, user interactions

**2. Custom Hook**

React state, lifecycle, query and mutation orchestration

**3. Service Layer**

Business operations, data access and transformation

**4. API Client**

HTTP, headers, authentication, request handling

**5. Backend**

Authorization, business rules, database and external systems

Each layer has a clear responsibility. However, one important distinction: the service layer doesn't have to contain every business rule. Complex domain rules can live in dedicated domain modules, and authoritative business validation must remain on the backend.

## **2. Without a service layer**

Imagine a user management screen.

```typescript
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);

    fetch("/api/users")
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        return res.json();
      })
      .then(data => {
        setUsers(data.map(user => ({
          ...user,
          displayName: user.name.toUpperCase()
        })));
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.displayName}
        </li>
      ))}
    </ul>
  );
}
```

This is manageable for a small example, but imagine adding:

- Authentication headers.
- Request timeout and cancellation.
- Pagination.
- Search and filtering.
- Retry handling.
- Response transformation.
- Permission checks.
- Multiple API endpoints.
- Shared caching.

The component starts becoming difficult to maintain.

## **3. With a service layer**

Let's refactor the same functionality.

### **Step 1: Create an API client**

The API client handles common HTTP communication.

```typescript
// shared/api/apiClient.ts

const BASE_URL = "/api";

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
```

Responsibilities:

- Base URL.
- Common headers.
- HTTP communication.
- Response parsing.
- Consistent transport errors.

Production considerations include timeouts, structured error objects, token refresh coordination, request IDs and careful handling of empty or non-JSON responses.

### **Step 2: Create types**

```typescript
// features/users/types.ts

export interface User {
  id: number;
  name: string;
  email: string;
  displayName: string;
}
```

### **Step 3: Create the service layer**

```typescript
// features/users/userService.ts

import { apiRequest } from "@/shared/api/apiClient";

interface UserResponse {
  id: number;
  name: string;
  email: string;
}

export const userService = {
  async getUsers(): Promise<User[]> {
    const data = await apiRequest<UserResponse[]>("/users");

    return data.map((user) => ({
      ...user,
      displayName: user.name.toUpperCase(),
    }));
  },

  async getUserById(id: number): Promise<User> {
    const user = await apiRequest<UserResponse>(`/users/${id}`);

    return {
      ...user,
      displayName: user.name.toUpperCase(),
    };
  },
};
```

Now API operations and response transformation are outside the component.

### **Step 4: Create a custom hook**

Here we'll use TanStack Query to manage server state.

```typescript
// features/users/hooks/useUsers.ts

import { useQuery } from "@tanstack/react-query";
import { userService } from "../userService";

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: userService.getUsers,
    staleTime: 60_000,
  });
}
```

The hook handles:

- Loading state.
- Error state.
- Server-data subscription.
- Cache reuse.
- Refetching lifecycle.

The service doesn't need to know anything about React.

### **Step 5: Keep the component focused on UI**

```typescript
// features/users/components/UserList.tsx

import { useUsers } from "../hooks/useUsers";

export function UserList() {
  const {
    data: users = [],
    isPending,
    isError,
    error
  } = useUsers();

  if (isPending) {
    return <p>Loading users...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.displayName}
        </li>
      ))}
    </ul>
  );
}
```

Now the component doesn't know how the API works.

It only knows how to display users.

## **4. What happens when multiple components need the same API?**

Consider a financial application.

```plaintext
Dashboard ─────┐
Profile ───────┤
Orders ────────┼── useUsers()
Notifications ─┘       |
                       v
                 TanStack Query
                       |
                       v
                  userService
                       |
                       v
                   apiClient
                       |
                       v
                    Backend
```

All components can reuse the same service through the same query hook.

Important distinction:

- Service layer provides reusable API operations.
- TanStack Query provides shared caching and request deduplication.
- API client provides consistent HTTP communication.

**A service layer alone does not prevent duplicate API requests.** That requires a caching/deduplication strategy or another explicit request-sharing mechanism.

## **5. Recommended folder structure**

For a growing React + TypeScript application:

```plaintext
src/
│
├── app/
│   ├── providers/
│   │   └── QueryProvider.tsx
│   ├── router/
│   └── App.tsx
│
├── shared/
│   ├── api/
│   │   ├── apiClient.ts
│   │   └── apiError.ts
│   ├── components/
│   ├── hooks/
│   └── utils/
│
├── features/
│   ├── users/
│   │   ├── components/
│   │   │   └── UserList.tsx
│   │   ├── hooks/
│   │   │   └── useUsers.ts
│   │   ├── services/
│   │   │   └── userService.ts
│   │   ├── types.ts
│   │   └── index.ts
│   │
│   ├── orders/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types.ts
│   │
│   └── payments/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       └── types.ts
│
└── main.tsx
```

Don't create every folder in every feature immediately. Introduce structure as the feature grows.

## **6. Service layer vs custom hook vs API client**

This is an important senior-level distinction.

| Responsibility      | API client      | Service        | Custom hook           |
| ------------------- | --------------- | -------------- | --------------------- |
| HTTP request        | Yes             | Uses client    | No, usually           |
| Base URL            | Yes             | No             | No                    |
| Headers             | Yes             | No             | No                    |
| Business operations | No              | Yes            | Orchestrates          |
| Data transformation | Generic parsing | Domain mapping | UI-specific selection |
| React state         | No              | No             | Yes                   |
| Query caching       | No              | No             | Via Query library     |
| Component lifecycle | No              | No             | Yes                   |

A custom hook can call a service, but a service should generally not call React hooks.

For example:

```typescript
// Good
const users = useQuery({
  queryKey: ["users"],
  queryFn: userService.getUsers,
});
```

Avoid:

```typescript
// Bad architectural coupling
export const userService = () => {
  const [users, setUsers] = useState([]);

  // Service now depends on React
};
```

## **7. Senior-level production scenarios**

### **Scenario A: API changes**

Suppose the backend changes:

```plaintext
/api/users
```

to:

```plaintext
/api/v2/users
```

If the endpoint is centralized in the API/service implementation, fewer files need modification.

### **Scenario B: Different screens need different user data**

Dashboard needs basic user details, while Profile needs complete details.

Avoid fetching everything indiscriminately.

```typescript
export const userService = {
  getSummary: () => apiRequest("/users/summary"),

  getProfile: () => apiRequest("/users/profile"),
};
```

Use separate query keys because these are different resources:

```typescript
["user", "summary"][("user", "profile")];
```

### **Scenario C: Request cancellation**

A user searches for different users quickly.

The previous request should not overwrite the latest result.

Pass the query's `AbortSignal` through the service:

```typescript
export function useUserSearch(search: string) {
  return useQuery({
    queryKey: ["users", "search", search],

    queryFn: ({ signal }) => userService.searchUsers(search, signal),

    enabled: search.trim().length > 0,
  });
}
```

```typescript
searchUsers(search: string, signal?: AbortSignal) {
  return apiRequest<User[]>(
    `/users?search=${encodeURIComponent(search)}`,
    { signal }
  );
}
```

TanStack Query supplies the signal; the API client passes it to `fetch`. Consuming the signal allows the request to be aborted when the query is cancelled.

### **Scenario D: Payment processing**

A payment service might expose:

```typescript
paymentService.createPayment(payload);
paymentService.getPaymentStatus(paymentId);
paymentService.cancelPayment(paymentId);
```

But the frontend must never be the authority for confirming payment success.

The backend must handle:

- Payment verification.
- Authorization.
- Idempotency.
- Duplicate payment prevention.
- Transaction consistency.
- Payment-provider communication.

The service layer organizes frontend operations; it doesn't replace backend security or transaction guarantees.

## **8. Common architectural mistakes**

| Mistake                                            | Better approach                              |
| -------------------------------------------------- | -------------------------------------------- |
| Business rules inside large components             | Extract domain/service functions             |
| `fetch()` duplicated everywhere                    | Shared API client                            |
| React hooks inside service functions               | Keep hooks in hook modules                   |
| Service owns loading state                         | Let Query or a hook manage it                |
| Every service has its own HTTP implementation      | Reuse API client                             |
| One giant `commonService.ts`                       | Organize by feature/domain                   |
| API response types used everywhere without mapping | Use explicit domain/view models where needed |
| Duplicate cache in Redux and Query                 | Establish one owner for server data          |

One more nuance: don't move every calculation into a service. Simple presentation transformations can stay in the component. Extract logic when it represents reusable domain behavior, complex transformation, or an independently testable operation.

## **9. How to test each layer**

You can test each responsibility independently.

| Layer       | Testing strategy                                      |
| ----------- | ----------------------------------------------------- |
| API client  | Mock `fetch`, test headers and errors                 |
| Service     | Mock API client, test mapping and business operations |
| Custom hook | Test loading, success, error and cache behavior       |
| Component   | Test rendered UI and user interactions                |
| Integration | Test the complete request-to-UI flow                  |

Example service test:

```typescript
import { vi, expect, it } from "vitest";
import { apiRequest } from "@/shared/api/apiClient";
import { userService } from "./userService";

vi.mock("@/shared/api/apiClient", () => ({
  apiRequest: vi.fn(),
}));

it("transforms user data", async () => {
  vi.mocked(apiRequest).mockResolvedValue([
    {
      id: 1,
      name: "Alex",
      email: "alex@example.com",
    },
  ]);

  const users = await userService.getUsers();

  expect(users[0].displayName).toBe("ALEX");
});
```

This test doesn't need to render React or mount a component.

## **10. Senior React interview questions**

Try answering these without looking at the explanations.

**Test your understanding**

0/5 answered

**1. Should a service layer contain useState or useEffect?**

Yes, always

No, it should generally be independent of React

Only for GET requests

**2. Does a service layer automatically prevent duplicate API calls?**

Yes

No, caching or request deduplication is also needed

Only in production

**3. Where should authentication headers normally be added?**

Every UI component

Shared API client or transport layer

Inside JSX

**4. Where should complex user-domain data mapping live?**

Always in JSX

Usually in a service or dedicated mapper

Only in localStorage

**5. What is the main reason to separate service and API client?**

To create more files

To separate domain operations from HTTP transport

To eliminate backend validation

Submit answers

## **Interview-ready summary**

"A service layer separates domain operations and data access from React components. I generally use an API client for common HTTP functionality, services for feature-specific API operations and transformations, custom hooks for React lifecycle and server-state orchestration, and components for rendering. This separation improves reuse, testing, maintainability and consistency. For server-state caching and request deduplication, I use a dedicated solution such as TanStack Query rather than expecting the service layer to provide those capabilities."

**Remember this distinction:**

- Component = What should the user see?
- Custom Hook = How should React manage this feature?
- Service = What operation does the application need?
- API Client = How do we communicate over HTTP?
- Backend = What is authoritative and secure?
