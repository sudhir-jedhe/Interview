# **3. API Integration & Backend Collaboration**

## **3.1 How do you manage API failures, loading indicators, and error responses?**

I manage API states explicitly and keep the UI predictable.

A typical API request has four states:

- Idle
- Loading
- Success
- Error

For production applications, I also consider empty results, cancellation, retries and stale responses.

### **Example using a custom hook**

```javascript
import { useEffect, useState } from "react";

function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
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

    fetchUsers();

    return () => controller.abort();
  }, []);

  return { users, loading, error };
}
```

Usage:

```javascript
function UserList() {
  const { users, loading, error } = useUsers();

  if (loading) return <p>Loading users...</p>;

  if (error) {
    return <p role="alert">Unable to load users.</p>;
  }

  if (!users.length) {
    return <p>No users found.</p>;
  }

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

For applications with multiple API calls, caching and server-state synchronization, I would generally consider TanStack Query rather than implementing all request lifecycle management manually.

### **Production considerations**

| Scenario             | Handling                                        |
| -------------------- | ----------------------------------------------- |
| 400                  | Display validation feedback                     |
| 401                  | Refresh authentication or request login         |
| 403                  | Display authorization message                   |
| 404                  | Show not-found state                            |
| 409                  | Handle conflict or duplicate operation          |
| 429                  | Respect rate-limit information and retry policy |
| 500                  | Show generic server error                       |
| Network failure      | Show retry option                               |
| Request cancellation | Avoid treating it as an error                   |

Never expose internal stack traces or sensitive backend error details to the frontend.

## **3.2 How do you approach tasks involving backend dependencies?**

I start by clarifying the feature requirements and the API dependency before implementing the UI.

My approach:

1. Understand the business requirement.
2. Identify the required data and user interactions.
3. Discuss the API contract with the backend developer.
4. Agree on request/response structures.
5. Agree on validation and error responses.
6. Use mock data or a mock API if the backend is not ready.
7. Integrate with the real endpoint.
8. Test success, failure, empty and edge cases.
9. Validate the complete feature with QA.

### **Example: Portfolio dashboard**

Frontend requires:

```http
GET /api/portfolio/summary
```

Expected response:

```json
{
  "totalValue": 500000,
  "investedAmount": 400000,
  "profitLoss": 100000,
  "currency": "INR"
}
```

While the backend is being developed, I can create a mock implementation that follows the agreed contract.

```javascript
export async function getPortfolioSummary() {
  return {
    totalValue: 500000,
    investedAmount: 400000,
    profitLoss: 100000,
    currency: "INR",
  };
}
```

The component can be developed and tested without waiting for the backend.

When the actual endpoint is ready, replace the mock implementation in the service layer rather than changing every component.

## **3.3 How do you collaborate with backend developers to define and maintain API contracts?**

I prefer agreeing on the API contract before parallel frontend and backend implementation begins.

A contract should define:

- Endpoint and HTTP method.
- Request parameters and body.
- Response structure.
- Field types and nullability.
- Validation rules.
- Authentication and authorization.
- Error response format.
- Pagination and sorting.
- Idempotency requirements for relevant operations.
- Versioning and compatibility expectations.

### **Example API contract**

```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json
Idempotency-Key: order-request-123
```

Request:

```json
{
  "productId": "P101",
  "quantity": 2
}
```

Success response:

```json
{
  "orderId": "ORD101",
  "status": "PENDING",
  "totalAmount": 2000
}
```

Validation error:

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Invalid request",
  "fieldErrors": {
    "quantity": "Must be greater than zero"
  }
}
```

### **Tools and practices**

| Tool / practice     | Purpose                                |
| ------------------- | -------------------------------------- |
| OpenAPI / Swagger   | API documentation                      |
| Postman             | API testing and sharing                |
| TypeScript types    | Frontend type safety                   |
| Mock Service Worker | Mock API behavior                      |
| Contract tests      | Verify consumer/provider compatibility |
| Git pull requests   | Review contract changes                |

**Senior-level point:** A TypeScript interface alone does not validate a runtime API response. I validate untrusted API data when the consequences of incorrect data justify it, using a schema validator such as Zod.

