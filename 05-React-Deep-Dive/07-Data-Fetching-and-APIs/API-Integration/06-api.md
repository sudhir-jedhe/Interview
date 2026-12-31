# **Senior React Developer Interview – Questions 31–60: Detailed Answers**

These 30 scenarios cover enterprise React development, Fetch/Axios architecture, authentication, API security, performance, and production debugging.

For each question, we'll cover:

1. Real-world scenario.
2. Recommended architecture.
3. Practical JavaScript/React implementation.
4. Senior-level interview explanation.
5. Important edge cases.

# **Level 4 – Advanced Fetch and Axios scenarios**

## **31. Your React application makes 20 API requests when the dashboard loads. How would you prioritize critical API requests and load non-critical data in the background?**

**Real-world scenario:**

A banking dashboard contains:

- Customer profile.
- Account balance.
- Recent transactions.
- Investment portfolio.
- Notifications.
- Marketing offers.
- Financial reports.

The user should see the account balance immediately rather than wait for all 20 APIs.

**Solution: Separate critical and non-critical APIs.**

```javascript
import { useEffect, useState } from "react";

function Dashboard() {
  const [criticalData, setCriticalData] = useState(null);
  const [secondaryData, setSecondaryData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDashboard() {
      try {
        // Critical APIs
        const [profile, balance] = await Promise.all([
          fetch("/api/profile", {
            signal: controller.signal
          }),
          fetch("/api/balance", {
            signal: controller.signal
          })
        ]);

        if (!profile.ok || !balance.ok) {
          throw new Error("Critical API failed");
        }

        const critical = await Promise.all([
          profile.json(),
          balance.json()
        ]);

        setCriticalData({
          profile: critical[0],
          balance: critical[1]
        });

        setLoading(false);

        // Non-critical APIs
        const [transactions, notifications] =
          await Promise.allSettled([
            fetch("/api/transactions", {
              signal: controller.signal
            }).then(r => {
              if (!r.ok) throw new Error("Transactions failed");
              return r.json();
            }),

            fetch("/api/notifications", {
              signal: controller.signal
            }).then(r => {
              if (!r.ok) throw new Error("Notifications failed");
              return r.json();
            })
          ]);

        setSecondaryData({
          transactions:
            transactions.status === "fulfilled"
              ? transactions.value
              : [],

          notifications:
            notifications.status === "fulfilled"
              ? notifications.value
              : []
        });

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchDashboard();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading account information...</p>;

  return (
    <>
      <h2>{criticalData?.profile?.name}</h2>

      <h3>Balance: {criticalData?.balance?.amount}</h3>

      <h3>Transactions</h3>
      {secondaryData?.transactions?.map(item => (
        <p key={item.id}>{item.description}</p>
      ))}
    </>
  );
}
```

**Senior-level considerations:**

- Prioritize APIs according to business importance.
- Load independent requests in parallel.
- Use `Promise.allSettled()` for independent optional sections.
- Use lazy loading for less frequently viewed sections.
- Apply caching for frequently accessed information.
- Consider a backend aggregation endpoint if network latency is a major bottleneck.
- Avoid making too many concurrent requests; use a concurrency limit where necessary.

**Interview answer:** I would implement a critical-data-first strategy, so the user sees essential information immediately while secondary dashboard sections load independently.

## **32. Your API returns HTTP 429 (Too Many Requests). How would you handle rate limiting and respect the Retry-After header?**

**Scenario:**

The backend allows 100 requests per minute.

Your React application exceeds this limit and receives HTTP 429.

**Solution: Read Retry-After and implement controlled retries.**

```javascript
function getRetryDelay(response, attempt) {
  const retryAfter = response.headers.get("Retry-After");

  if (retryAfter) {
    const seconds = Number(retryAfter);

    if (Number.isFinite(seconds)) {
      return seconds * 1000;
    }

    const retryDate = Date.parse(retryAfter);

    if (!Number.isNaN(retryDate)) {
      return Math.max(0, retryDate - Date.now());
    }
  }

  return Math.min(1000 * 2 ** attempt, 30000);
}

async function fetchWithRateLimit(url, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const response = await fetch(url);

    if (response.status !== 429) {
      return response;
    }

    if (attempt === retries) {
      throw new Error("Rate limit exceeded");
    }

    const delay = getRetryDelay(response, attempt);

    await new Promise(resolve =>
      setTimeout(resolve, delay)
    );
  }
}
```

**Production improvements:**

- Add jitter when using calculated backoff.
- Respect server-provided retry timing.
- Avoid retrying indefinitely.
- Implement request throttling.
- Cache GET responses.
- Reduce unnecessary component-triggered requests.

**Senior-level point:** Rate limiting should ideally be handled centrally in the API client, not separately inside every component.

## **33. Two components update the same customer profile simultaneously. How would you prevent one component from overwriting the other's changes?**

**Scenario:**

Two components edit customer information.

- Component A changes the customer name.
- Component B changes the customer's phone number.

Both send updates using the same old customer data.

One update might overwrite the other.

This is called a lost update problem.

**Solution: Optimistic concurrency control.**

The backend returns a version or ETag.

Example:

```json
{
  "id": 101,
  "name": "Sudhir",
  "phone": "9999999999",
  "version": 5
}
```

The client sends the version when updating.

```javascript
async function updateCustomer(customer, changes) {
  const response = await fetch(
    `/api/customers/${customer.id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "If-Match": customer.etag
      },
      body: JSON.stringify(changes)
    }
  );

  if (response.status === 412) {
    throw new Error(
      "Customer data changed. Refresh before updating."
    );
  }

  if (!response.ok) {
    throw new Error("Update failed");
  }

  return response.json();
}
```

**How it works:**

1. Client reads customer version 5.
2. Component A updates the name.
3. Backend creates version 6.
4. Component B attempts to update using version 5.
5. Backend rejects the stale update.
6. Client fetches the latest data and resolves the conflict.

**Senior-level point:** Use server-side optimistic locking with ETags or version numbers. Frontend state management alone cannot guarantee data consistency across concurrent users.

## **34. Your API response takes 5 seconds, but the user navigates to another page before it completes. How would you prevent unnecessary state updates and resource consumption?**

**Solution: AbortController with effect cleanup.**

```javascript
import { useEffect, useState } from "react";

function CustomerDetails({ customerId }) {
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCustomer() {
      try {
        const response = await fetch(
          `/api/customers/${customerId}`,
          {
            signal: controller.signal
          }
        );

        if (!response.ok) {
          throw new Error("API failed");
        }

        const data = await response.json();

        setCustomer(data);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    loadCustomer();

    return () => controller.abort();
  }, [customerId]);

  return <pre>{JSON.stringify(customer, null, 2)}</pre>;
}
```

**Important considerations:**

- Cancel requests when their results are no longer needed.
- Prevent stale responses from updating the UI.
- Avoid treating cancellation as an application error.
- Preserve shared requests if other components still need them.

**Interview answer:** I would connect request cancellation to the component's effect lifecycle, while considering whether the request is shared with other consumers.

## **35. Your application needs to upload a 500 MB document. How would you implement upload progress, cancellation, and retry?**

**Scenario:**

A user uploads a large financial document.

The application must support:

- Upload progress.
- Cancellation.
- Retry after failure.
- Resuming interrupted uploads.

**Important technical point:** Fetch does not provide a standard browser upload-progress callback. XMLHttpRequest or an appropriate upload SDK can be used for progress reporting.

For large uploads, I would use multipart or resumable uploads.

**Basic progress implementation using Axios:**

```javascript
import axios from "axios";

async function uploadDocument(file, onProgress) {
  const formData = new FormData();

  formData.append("file", file);

  return axios.post("/api/documents/upload", formData, {
    onUploadProgress: event => {
      if (!event.total) return;

      const percentage = Math.round(
        (event.loaded * 100) / event.total
      );

      onProgress(percentage);
    }
  });
}
```

**React implementation:**

```javascript
import { useState } from "react";

function DocumentUpload() {
  const [progress, setProgress] = useState(0);

  async function handleUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      await uploadDocument(file, setProgress);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <input type="file" onChange={handleUpload} />

      <progress value={progress} max="100" />

      <p>{progress}% uploaded</p>
    </>
  );
}
```

**Senior-level architecture:**

For a 500 MB file, avoid uploading the entire file as one request.

Use:

1. Request an upload session from the backend.
2. Divide the file into chunks.
3. Upload chunks with individual identifiers.
4. Track completed chunks.
5. Retry failed chunks.
6. Resume using the upload session after interruption.
7. Ask the backend to assemble and verify the file.
8. Validate file size, type, authorization, and content on the server.

## **36. Your API returns different response formats across multiple backend services. How would you normalize the responses centrally?**

**Scenario:**

Your backend services return different formats.

Service A:

```json
{
  "data": [],
  "status": "success"
}
```

Service B:

```json
{
  "result": [],
  "code": 200
}
```

Service C:

```json
{
  "response": {
    "items": []
  }
}
```

Your React components should not need to understand all these formats.

**Solution: Create response adapters.**

```javascript
function normalizeResponse(service, response) {
  switch (service) {
    case "serviceA":
      return response.data;

    case "serviceB":
      return response.result;

    case "serviceC":
      return response.response.items;

    default:
      throw new Error("Unknown service");
  }
}
```

Use it in the API layer:

```javascript
async function apiRequest(url, service) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("API request failed");
  }

  const data = await response.json();

  return normalizeResponse(service, data);
}
```

**Senior-level point:** Use adapters or an anti-corruption layer to isolate backend differences. Normalize API contracts at the boundary instead of adding service-specific conditions throughout React components.

## **37. Your React application needs to support offline mode. How would you cache API responses and synchronize changes when connectivity returns?**

**Scenario:**

A customer loses internet connectivity while using the application.

They should still be able to view previously downloaded, non-sensitive information and prepare certain changes offline.

**Solution: Service Worker + IndexedDB + synchronization queue.**

Architecture:

**React UI**

**Service Worker**

Network / cache strategy

**IndexedDB**

Cached data

**Sync queue**

Pending operations

**Backend API**

Synchronize when online

Example:

```javascript
window.addEventListener("online", async () => {
  console.log("Connection restored");

  await synchronizePendingChanges();
});

window.addEventListener("offline", () => {
  console.log("Application is offline");
});
```

**Production considerations:**

- Cache only data approved for offline access.
- Avoid storing highly sensitive financial information unnecessarily.
- Store pending mutations in IndexedDB.
- Give every mutation a stable idempotency key.
- Resolve conflicts using versions or business rules.
- Never assume an offline mutation succeeded until the backend confirms it.
- Provide a visible synchronization status.

**Senior-level point:** Offline-first architecture requires conflict resolution and durable mutation handling, not simply caching API responses.

## **38. A user submits a form, but the network disconnects before the server response arrives. How would you determine whether the operation succeeded?**

**Scenario:**

The user submits a payment.

The server processes it successfully, but the network disconnects before the browser receives the response.

The UI shows a network error.

However, the payment might already have succeeded.

**Solution: Idempotency + transaction-status reconciliation.**

```javascript
async function submitPayment(payload, idempotencyKey) {
  try {
    const response = await fetch("/api/payments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error("Payment request failed");
    }

    return await response.json();

  } catch (error) {
    // Do not assume the payment failed.
    return {
      status: "UNKNOWN",
      idempotencyKey
    };
  }
}
```

The client then queries the backend using the payment attempt identifier or idempotency key:

```javascript
async function checkPaymentStatus(paymentId) {
  const response = await fetch(
    `/api/payments/${paymentId}`
  );

  if (!response.ok) {
    throw new Error("Unable to check payment status");
  }

  return response.json();
}
```

**Possible states:**

| Status     | Meaning                          |
| ---------- | -------------------------------- |
| PROCESSING | Payment is being processed       |
| SUCCESS    | Payment completed                |
| FAILED     | Payment failed                   |
| UNKNOWN    | Status cannot yet be established |

**Senior-level point:** A network error means the client does not know the outcome. It does not mean the server did not process the operation.

## **39. Your API returns duplicate records across different pagination requests. How would you prevent duplicate records in React state?**

**Scenario:**

Page 1 returns customer IDs:

`101, 102, 103`

Page 2 returns:

`103, 104, 105`

Record 103 appears twice.

**Solution: Deduplicate using a stable identifier.**

```javascript
function mergeUniqueRecords(previous, incoming) {
  const records = new Map();

  previous.forEach(item => {
    records.set(item.id, item);
  });

  incoming.forEach(item => {
    records.set(item.id, item);
  });

  return Array.from(records.values());
}
```

React implementation:

```javascript
setCustomers(previous =>
  mergeUniqueRecords(previous, response.data)
);
```

**Why Map?**

- Provides efficient key-based lookup.
- Prevents duplicate IDs.
- Allows updated records to replace older records.
- Preserves insertion order.

**Senior-level point:** Deduplication solves duplicate rendering, but the backend should also provide stable pagination using cursors and deterministic ordering.

## **40. Your application makes multiple dependent API requests. How would you execute them efficiently while handling failures?**

**Scenario:**

You need:

1. Customer ID.
2. Account information using customer ID.
3. Transactions using account ID.

These requests depend on one another.

**Solution: Sequential requests for dependent operations, parallel requests for independent operations.**

```javascript
async function loadCustomerDashboard() {
  // First request
  const customerResponse = await fetch("/api/customer");

  if (!customerResponse.ok) {
    throw new Error("Customer API failed");
  }

  const customer = await customerResponse.json();

  // Independent requests after obtaining customer ID
  const [accountResponse, profileResponse] =
    await Promise.all([
      fetch(`/api/accounts/${customer.accountId}`),
      fetch(`/api/customer/${customer.id}/profile`)
    ]);

  if (!accountResponse.ok || !profileResponse.ok) {
    throw new Error("Dashboard API failed");
  }

  const [account, profile] = await Promise.all([
    accountResponse.json(),
    profileResponse.json()
  ]);

  return {
    customer,
    account,
    profile
  };
}
```

**Senior-level point:**

- Sequential execution for dependent requests.
- Parallel execution for independent requests.
- `Promise.allSettled()` when independent failures should not cancel the entire workflow.
- Backend aggregation when excessive network round trips become a bottleneck.

# **Level 5 – Authentication and API security**

## **41. Your access token expires while multiple API requests are executing. How would you refresh it without interrupting the user?**

**Scenario:**

A dashboard executes 10 requests.

The access token expires during execution.

All requests receive 401.

**Solution: Single-flight refresh mechanism.**

```javascript
let refreshPromise = null;

async function refreshToken() {
  if (!refreshPromise) {
    refreshPromise = fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include"
    })
      .then(async response => {
        if (!response.ok) {
          throw new Error("Refresh failed");
        }

        return response.json();
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

**Centralized API request:**

```javascript
async function apiFetch(url, options = {}) {
  let response = await fetch(url, {
    ...options,
    credentials: "include"
  });

  if (response.status === 401) {
    await refreshToken();

    response = await fetch(url, {
      ...options,
      credentials: "include"
    });
  }

  return response;
}
```

**Production considerations:**

- Retry each request only once.
- Avoid refreshing for public endpoints.
- Do not refresh when the refresh endpoint itself returns 401.
- Coordinate refresh-token rotation.
- Handle multiple browser tabs.
- Cancel pending requests when the session expires.

## **42. Your application uses HttpOnly cookies. How would you implement authentication without accessing tokens through JavaScript?**

<details><summary>Show Answer</summary>


HttpOnly cookies are inaccessible through `document.cookie` and JavaScript.

The browser automatically sends eligible cookies with requests.

Example server response:

```http
Set-Cookie: session=secure-session-id;
HttpOnly;
Secure;
SameSite=Lax;
Path=/
```

Frontend:

```javascript
async function getProfile() {
  const response = await fetch("/api/profile", {
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error("Authentication failed");
  }

  return response.json();
}
```

Authentication flow:

1. User submits login credentials over HTTPS.
2. Backend validates credentials.
3. Backend creates a session.
4. Backend sends a secure HttpOnly cookie.
5. Browser stores the cookie.
6. Browser sends it with eligible requests.
7. Backend validates the session.

**Senior-level point:** The frontend does not need to access the authentication token. It can obtain authentication status through a protected session/profile endpoint.

Remember to implement CSRF protection because cookies are automatically attached to eligible requests.


</details>

## **43. A user logs out while API requests are still running. How would you prevent old responses from updating the new user's session?**

**Scenario:**

User A logs out.

User B logs in using the same browser.

An old API request from User A completes after User B logs in.

The old response must not populate User B's interface.

**Solution: Session generation tracking.**

```javascript
let sessionVersion = 0;

function invalidateSession() {
  sessionVersion++;
}

async function fetchUserData() {
  const currentVersion = sessionVersion;

  const response = await fetch("/api/profile");

  if (!response.ok) {
    throw new Error("Request failed");
  }

  const data = await response.json();

  if (currentVersion !== sessionVersion) {
    return null;
  }

  return data;
}
```

When logout occurs:

```javascript
async function logout() {
  invalidateSession();

  await fetch("/api/logout", {
    method: "POST",
    credentials: "include"
  });
}
```

**Production improvements:**

- Abort outstanding requests on logout.
- Clear user-specific query caches.
- Reset Redux state.
- Clear sensitive application data.
- Associate requests with a session identity.
- Ensure the backend invalidates the session.
- Never rely on frontend cancellation as the security boundary.

**Senior-level point:** Session isolation is essential in applications with multiple users sharing the same browser.

## **44. How would you protect sensitive API responses from being cached in the browser?**

<details><summary>Show Answer</summary>


For sensitive API responses, caching policy should be enforced primarily by the server.

Example:

```http
Cache-Control: no-store
Pragma: no-cache
```

Backend:

```javascript
res.setHeader("Cache-Control", "no-store");
res.setHeader("Pragma", "no-cache");

res.json(customerData);
```

Frontend:

```javascript
const response = await fetch("/api/account/balance", {
  cache: "no-store",
  credentials: "include"
});
```

**Additional precautions:**

- Avoid storing sensitive information in localStorage.
- Avoid putting sensitive data in URLs.
- Do not cache confidential responses in a Service Worker.
- Clear sensitive in-memory state on logout.
- Apply appropriate authorization checks on every request.

**Senior-level point:** Browser cache settings, Service Worker caching, application caches, and server cache headers must be considered together.


</details>

## **45. Your application supports multiple browser tabs. How would you synchronize logout and authentication state across tabs?**

**Scenario:**

A user opens the banking application in three tabs.

The user logs out from Tab 1.

Tabs 2 and 3 should also reflect the logout.

**Solution: BroadcastChannel API.**

Tab 1:

```javascript
const authChannel = new BroadcastChannel("auth");

function logout() {
  authChannel.postMessage({
    type: "LOGOUT"
  });
}
```

All tabs:

```javascript
const authChannel = new BroadcastChannel("auth");

authChannel.onmessage = event => {
  if (event.data.type === "LOGOUT") {
    clearUserData();
    window.location.href = "/login";
  }
};
```

**Important:**

BroadcastChannel only communicates between compatible browsing contexts. It is not a server-side security mechanism.

The backend must invalidate the session as well.

**Senior-level point:** For robust authentication synchronization, combine cross-tab messaging with server-side session validation and safe cookie/session management.

## **46. How would you prevent API requests from being executed after a user's permissions are revoked?**

**Scenario:**

An administrator revokes a user's permission to view account details.

The user still has the application open.

The browser may have cached data and an active session.

<details><summary>Show Solution</summary>


Use server-side authorization as the ultimate security boundary.

For immediate UI updates, use:

- WebSockets.
- Server-Sent Events.
- Short-lived authorization claims.
- Request-time permission validation.
- Cache invalidation.

Example event:

```javascript
const eventSource = new EventSource(
  "/api/authorization/events",
  { withCredentials: true }
);

eventSource.onmessage = event => {
  const notification = JSON.parse(event.data);

  if (notification.type === "PERMISSION_REVOKED") {
    clearSensitiveData();
    queryClient.removeQueries({
      queryKey: ["account"]
    });
  }
};
```

For a cross-origin EventSource, browser credential and CORS configuration must also be correct.

**Senior-level point:**

The UI notification is not enough.

Every protected backend request must independently validate the user's current permissions. Also account for missed notifications and reconnect by revalidating authorization.


</details>

## **47. Your API returns HTTP 403 for some endpoints and HTTP 401 for others. How would you handle these responses differently?**

<details><summary>Show Answer</summary>


These statuses represent different authentication and authorization conditions.

| HTTP status | Meaning                           | Frontend action                   |
| ----------- | --------------------------------- | --------------------------------- |
| 401         | Missing or invalid authentication | Attempt refresh or request login  |
| 403         | Authenticated but not authorized  | Show access-denied message        |
| 404         | Resource not found                | Show not-found state              |
| 429         | Too many requests                 | Apply rate-limit handling         |
| 500         | Internal server error             | Show generic error and log safely |

Example:

```javascript
async function handleResponse(response) {
  if (response.status === 401) {
    throw new Error("Authentication required");
  }

  if (response.status === 403) {
    throw new Error("You don't have permission");
  }

  if (!response.ok) {
    throw new Error("Something went wrong");
  }

  return response.status === 204
    ? null
    : response.json();
}
```

**Senior-level point:** Never treat every 401 or 403 as a reason to redirect to login. A 403 normally requires an access-denied experience, not a token refresh.


</details>

## **48. How would you protect a React application against XSS attacks that could expose API data?**

**Scenario:**

An attacker injects malicious JavaScript into a customer comment field.

If executed, it might access sensitive information available to the application.

<details><summary>Show Answer</summary>


Implement multiple layers of XSS protection.


</details>

**1. Avoid unsafe HTML rendering**

Avoid:

```javascript
<div dangerouslySetInnerHTML={{ __html: userInput }} />
```

Prefer:

```javascript
<div>{userInput}</div>
```

React escapes text content by default.

**2. Sanitize HTML when HTML rendering is genuinely required.**

Use a maintained HTML sanitizer such as DOMPurify.

```javascript
import DOMPurify from "dompurify";

const cleanHTML = DOMPurify.sanitize(userProvidedHTML);
```

**3. Use Content Security Policy (CSP).**

Configure CSP through HTTP response headers to restrict script sources.

**4. Protect authentication credentials.**

Use HttpOnly, Secure cookies where appropriate.

**5. Validate input on the backend.**

Frontend validation alone is not sufficient.

**Senior-level point:** XSS is not solved by React escaping alone. Review third-party libraries, rich-text rendering, URL handling, CSP, and authentication storage.

## **49. Your application uses role-based access control. How would you implement permission-based API and UI handling?**

**Scenario:**

Your banking application supports:

- Admin.
- Manager.
- Customer.
- Read-only user.

Each role has different permissions.

**Solution: Centralized permission configuration.**

```javascript
const rolePermissions = {
  ADMIN: [
    "VIEW_ACCOUNT",
    "EDIT_ACCOUNT",
    "DELETE_ACCOUNT"
  ],

  MANAGER: [
    "VIEW_ACCOUNT",
    "EDIT_ACCOUNT"
  ],

  CUSTOMER: [
    "VIEW_ACCOUNT"
  ],

  READ_ONLY: [
    "VIEW_ACCOUNT"
  ]
};
```

Permission utility:

```javascript
function hasPermission(role, permission) {
  return rolePermissions[role]?.includes(permission) ?? false;
}
```

React component:

```javascript
function AccountActions({ role }) {
  return (
    <>
      {hasPermission(role, "VIEW_ACCOUNT") && (
        <button>View Account</button>
      )}

      {hasPermission(role, "EDIT_ACCOUNT") && (
        <button>Edit Account</button>
      )}

      {hasPermission(role, "DELETE_ACCOUNT") && (
        <button>Delete Account</button>
      )}
    </>
  );
}
```

**Important production consideration:**

The frontend permissions improve user experience but are not security controls.

The backend must independently verify authorization for every operation, including the requested resource and its ownership.

**Senior-level point:** Prefer fine-grained permissions over relying only on role names. A user can have different permissions for different accounts or resources.

## **50. How would you implement secure file downloads containing confidential customer information?**

**Scenario:**

A user downloads a confidential bank statement.

You need to ensure that only an authorized user can access the document.

**Solution: Backend authorization + protected download.**

```javascript
async function downloadStatement(statementId) {
  const response = await fetch(
    `/api/statements/${statementId}/download`,
    {
      credentials: "include"
    }
  );

  if (!response.ok) {
    throw new Error("Download failed");
  }

  const blob = await response.blob();

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "bank-statement.pdf";

  document.body.appendChild(link);
  link.click();

  link.remove();

  URL.revokeObjectURL(url);
}
```

**Security considerations:**

- Check authorization on every download.
- Verify document ownership.
- Use short-lived signed URLs when appropriate.
- Set appropriate Content-Disposition headers.
- Prevent public access to private storage.
- Log download events without logging sensitive document contents.
- Revoke object URLs after use.

**Senior-level point:** Never rely on hiding a download button in React as an access-control mechanism.

# **Level 6 – Enterprise API architecture and performance**

## **51. Your dashboard has 50 components sharing customer data. How would you design a scalable API data-management architecture?**

**Scenario:**

Fifty components need customer information.

If every component independently calls the customer API, unnecessary network traffic and inconsistent data can occur.

**Solution: Centralized server-state management.**

Recommended architecture:

**React components**

Header · Profile · Account · Transactions

**Custom hooks**

useCustomer · useAccount · useTransactions

**TanStack Query / RTK Query**

Caching · Deduplication · Refetching · Invalidation

**Centralized API layer**

Fetch / Axios · Authentication · Error handling

**Backend APIs**

Example custom hook:

```javascript
import { useQuery } from "@tanstack/react-query";

function useCustomer(customerId) {
  return useQuery({
    queryKey: ["customer", customerId],

    queryFn: async () => {
      const response = await fetch(
        `/api/customers/${customerId}`
      );

      if (!response.ok) {
        throw new Error("Customer API failed");
      }

      return response.json();
    }
  });
}
```

Any component can reuse:

```javascript
const { data, isLoading } = useCustomer(101);
```

**Senior-level point:** Separate server state from local UI state. A centralized query cache provides consistent data across components without requiring every component to manage its own API lifecycle.

## **52. Your application experiences excessive API calls when navigating between routes. How would you identify and eliminate unnecessary requests?**

**Scenario:**

The user navigates:

Dashboard → Profile → Dashboard.

The dashboard requests the same customer data again.

<details><summary>Show Solution</summary>


Use:

1. Browser Network tab.
2. React Developer Tools.
3. React Profiler.
4. API request logging.
5. Query caching.

With TanStack Query:

```javascript
const query = useQuery({
  queryKey: ["customer", 101],
  queryFn: fetchCustomer,
  staleTime: 5 * 60 * 1000
});
```

For five minutes, the cached result is considered fresh, so revisiting the route generally does not require a new fetch.

**Additional considerations:**

- Avoid unnecessary effect dependencies.
- Avoid defining unstable query keys.
- Use route-level loaders when appropriate.
- Prevent duplicate component subscriptions.
- Invalidate data after mutations.
- Avoid excessive refetching on focus or reconnect.

**Senior-level point:** Diagnose the cause before optimizing. Not every repeated API request is unnecessary; sometimes the data genuinely needs revalidation.


</details>

## **53. Your backend introduces API version 2 while some modules still depend on version 1. How would you manage backward compatibility?**

**Scenario:**

The backend introduces:

```plaintext
/api/v2/customers
```

But older modules still use:

```plaintext
/api/v1/customers
```

**Solution: API version adapters.**

```javascript
async function getCustomer(id, version = "v2") {
  const response = await fetch(
    `/api/${version}/customers/${id}`
  );

  if (!response.ok) {
    throw new Error("Customer API failed");
  }

  const data = await response.json();

  if (version === "v1") {
    return {
      id: data.customerId,
      name: data.fullName
    };
  }

  return {
    id: data.id,
    name: data.name
  };
}
```

**Migration strategy:**

1. Introduce version 2.
2. Maintain version 1 temporarily.
3. Add response adapters.
4. Migrate modules gradually.
5. Test both versions.
6. Monitor usage of version 1.
7. Communicate deprecation.
8. Remove version 1 after migration.

**Senior-level point:** Keep API version differences out of React components. Use a stable frontend domain model and adapters at the API boundary.

## **54. Your application needs real-time account balance updates. Would you use polling, Server-Sent Events, or WebSockets?**

**Scenario:**

A banking dashboard needs to display account balance changes whenever new transactions occur.

There are three common approaches.

[Polling, Pushing, and Streaming. Technology moves fast, and one area… | by Ruwanthi Lakshika | Medium](https://images.openai.com/static-rsc-4/MH-A5ppaz8VVxjpkEveK3Cia_6xQ9nivpdVd00w20Y5Auk7MBvEnRkHjGyJ4O0X8jWH1LPXi8aI0zEw_ZT6cUDA2ez8VlFujwgPGtZ-nhLVy00m3IhXxT_ZSFcHCw_DupSldiv4lcAFql_5Y5ldlQfA1rAGMEB0bxHOUX8MeTh4?purpose=inline)

**1. Polling**

Browser periodically requests updated information.

Best for simple dashboards where a short update delay is acceptable.

[API Protocols 101: A Guide to Choose the Right One](https://images.openai.com/static-rsc-4/2rhO5d1riCQoxuELROHiIiIwBt4VP6NCA9J-i2v0o_XV4j205Oh-TOsTx1z9QgmKijfR5XgU79ucpspyQ1WpEa7P4FE1BMsb0K06qa6sUODZ_r8Ote0yv_USwea_ns-Uq_-R6PdVRgk_7hF_5RR0oDuZuwR6BVhSjVcX05CXI5g?purpose=inline)

**2. Server-Sent Events**

Server pushes updates to browser over a persistent HTTP connection.

Best for one-way server-to-client updates.

[Live Data and Websockets - Pocketful](https://images.openai.com/static-rsc-4/kDcFQ2pL3TltgQaywet_qFAszXVqnc0mDqqRdvNQ_7PhoLdehEqD9g8oa-NMw53zUV_zPmZCe3oeKCEt6KICJXP-jZGcQ98InOQidFmXYW41PTeB43_JD-jsNt1JSeovQPcnR7fGb27ftJOi5w6Mk43cyz7eKyazlVyuYKYCN1A?purpose=inline)

**3. WebSockets**

Provides bidirectional communication.

Best for interactive real-time applications.

**SSE example:**

```javascript
useEffect(() => {
  const source = new EventSource(
    "/api/account/events",
    { withCredentials: true }
  );

  source.onmessage = event => {
    const update = JSON.parse(event.data);

    setBalance(update.balance);
  };

  source.onerror = error => {
    console.error("SSE connection error", error);
  };

  return () => source.close();
}, []);
```

**My decision:**

For a dashboard that primarily receives server-side balance updates, I would consider SSE.

For two-way communication with frequent client and server messages, I would consider WebSockets.

For less time-sensitive updates, polling may be simpler.

**Senior-level point:** Real-time updates need event ordering, duplicate detection, reconnection handling, and periodic reconciliation against authoritative REST API data.

## **55. Your API response contains 10,000 records. How would you optimize rendering and memory consumption?**

**Scenario:**

An API returns 10,000 customer transactions.

Rendering all records simultaneously can negatively affect browser performance.

**Solution: Server-side pagination + virtualization.**

Example using `react-window`:

```bash
npm install react-window
```

Example using the `FixedSizeList` API from react-window v1:

```javascript
import { FixedSizeList } from "react-window";

function TransactionList({ transactions }) {
  return (
    <FixedSizeList
      height={500}
      width="100%"
      itemCount={transactions.length}
      itemSize={50}
    >
      {({ index, style }) => (
        <div style={style}>
          {transactions[index].description}
        </div>
      )}
    </FixedSizeList>
  );
}
```

**Additional optimizations:**

- Server-side pagination.
- Infinite scrolling.
- Virtualized lists.
- Memoized expensive calculations.
- Avoid unnecessary object creation.
- Fetch only required fields.
- Release obsolete data from memory.

**Senior-level point:** Virtualization reduces the number of rendered DOM elements, but it does not reduce the amount of data downloaded. Combine it with server-side pagination for large datasets.

## **56. Your application has multiple micro-frontends, each using the same customer API. How would you share API infrastructure and avoid duplicate requests?**

**Scenario:**

Your enterprise application has:

- Customer micro-frontend.
- Account micro-frontend.
- Transaction micro-frontend.
- Investment micro-frontend.

All need customer data.

**Solution: Shared API package and carefully designed shared cache.**

Recommended structure:

```plaintext
enterprise-app/
│
├── shared/
│   ├── api-client/
│   ├── authentication/
│   ├── query-client/
│   └── types/
│
├── customer/
├── account/
├── transactions/
└── investments/
```

Shared API:

```javascript
export async function getCustomer(id) {
  const response = await fetch(`/api/customers/${id}`);

  if (!response.ok) {
    throw new Error("Customer API failed");
  }

  return response.json();
}
```

Shared query hook:

```javascript
export function useCustomer(id) {
  return useQuery({
    queryKey: ["customer", id],
    queryFn: () => getCustomer(id)
  });
}
```

**Important considerations:**

- Share package versions.
- Define clear API contracts.
- Share a QueryClient only when micro-frontends genuinely run within the same JavaScript application context and can safely share its lifecycle.
- Use event-based communication when micro-frontends are independently deployed.
- Avoid global mutable state without ownership rules.
- Handle authentication consistently.

**Senior-level point:** Sharing source code does not automatically mean sharing runtime caches. Independent micro-frontends may need a host-level data service or explicit cross-application synchronization.

## **57. Your application must support multiple languages and regional date/currency formats. How would you handle API localization?**

**Scenario:**

Your application supports:

- India.
- United States.
- United Kingdom.

The same currency and date values need different display formats.

**Solution: Store canonical values and format at the presentation layer.**

Example API response:

```json
{
  "amount": 5000,
  "currency": "INR",
  "createdAt": "2026-12-27T10:00:00Z"
}
```

React:

```javascript
const amount = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR"
}).format(5000);

const date = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata"
}).format(new Date("2026-12-27T10:00:00Z"));
```

**Additional considerations:**

- Send locale information using an appropriate request header when the backend needs localized content.
- Store timestamps in UTC.
- Store currency codes explicitly.
- Do not use formatted strings as financial calculation values.
- Use proper decimal precision for monetary calculations.
- Keep timezone conversion separate from date storage.

**Senior-level point:** Localization should not change the underlying business value. Format canonical data according to user locale at the presentation boundary.

## **58. Your backend occasionally returns incorrect cached data. How would you implement cache invalidation and consistency?**

**Scenario:**

A customer updates their account details.

The backend successfully updates the database, but the React application continues showing the old cached data.

**Solution: Query invalidation.**

TanStack Query:

```javascript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: updateCustomer,

  onSuccess: (_, variables) => {
    queryClient.invalidateQueries({
      queryKey: ["customer", variables.id]
    });
  }
});
```

**Additional strategies:**

- Use appropriate cache TTL.
- Invalidate related query keys.
- Update cached data directly after successful mutations when the response is authoritative.
- Use ETags and conditional requests.
- Consider cache versioning.
- Ensure CDN and backend cache policies are correct.
- Use event notifications for cross-client updates.

**Senior-level point:** Cache invalidation must happen across all relevant layers: React query cache, browser cache, CDN, backend cache, and database-derived caches.

## **59. Your application must maintain API request observability. How would you implement centralized logging, correlation IDs, and performance monitoring?**

**Scenario:**

A customer reports that an account API sometimes takes 8 seconds.

You need to identify whether the problem is:

- Browser network latency.
- Backend processing.
- Database query.
- Third-party service.
- Authentication middleware.

**Solution: Request correlation ID + performance measurement.**

```javascript
async function apiClient(url, options = {}) {
  const requestId = crypto.randomUUID();

  const startTime = performance.now();

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        "X-Correlation-ID": requestId
      }
    });

    const duration = performance.now() - startTime;

    console.info({
      requestId,
      url,
      status: response.status,
      duration
    });

    return response;

  } catch (error) {
    console.error({
      requestId,
      url,
      message: error.message
    });

    throw error;
  }
}
```

**Production observability architecture:**

**React application**

Request ID + browser timing

**API Gateway**

Correlation ID propagation

**Backend logs**

**Distributed traces**

**Monitoring dashboard**

Errors · Latency · Throughput

**Tools to know:**

- OpenTelemetry.
- Sentry.
- Datadog.
- Grafana.
- Prometheus.
- Browser Performance API.

**Senior-level point:** Use correlation IDs to trace a request across frontend, gateway, and backend services. Avoid logging authentication credentials or confidential payloads.

## **60. Your React application is experiencing production API failures that cannot be reproduced locally. How would you investigate and resolve them?**

**Scenario:**

Your application works perfectly in development.

In production, customers report:

- Random API failures.
- Intermittent 401 responses.
- Slow API calls.
- Data inconsistencies.
- Occasional blank dashboard sections.

**Answer: I would follow a systematic debugging process.**

**Step 1: Collect evidence**

Check:

- Browser Network tab.
- HTTP status codes.
- Request and response timing.
- API endpoint.
- Correlation ID.
- Browser version.
- Environment configuration.

**Step 2: Identify the failure category**

| Problem            | Possible cause                            |
| ------------------ | ----------------------------------------- |
| 401                | Expired token, session issue              |
| 403                | Permission issue                          |
| 429                | Rate limiting                             |
| 500                | Backend exception                         |
| CORS error         | Incorrect server configuration            |
| Timeout            | Slow backend or network                   |
| Stale data         | Cache invalidation issue                  |
| Duplicate requests | Component lifecycle or shared-cache issue |

**Step 3: Compare environments**

Check:

- Development vs production API URLs.
- Environment variables.
- CORS configuration.
- Cookie settings.
- HTTPS configuration.
- CDN caching.
- API gateway configuration.
- Browser-specific behavior.

**Step 4: Reproduce the issue**

Use:

- Production-like test environment.
- Browser network throttling.
- Expired sessions.
- Concurrent requests.
- Simulated offline mode.
- Large API responses.

**Step 5: Implement a fix**

For example, if intermittent 401 errors are caused by concurrent token refreshes, implement single-flight refresh logic.

If stale data is caused by cache invalidation, fix the query invalidation strategy.

**Step 6: Monitor after deployment**

Measure:

- Error rate.
- API latency.
- Failed requests.
- Retry frequency.
- User-facing failures.

**Senior-level point:** Don't immediately change frontend code when an API fails. First establish whether the root cause is frontend, backend, infrastructure, authentication, network, or data consistency.

# **Final interview revision: Questions 31–60**

These are the most important technical concepts to revise.

| Question | Core concept                   |
| -------- | ------------------------------ |
| 31       | Critical API prioritization    |
| 32       | HTTP 429 and Retry-After       |
| 33       | Optimistic concurrency         |
| 34       | Request cancellation           |
| 35       | Resumable file uploads         |
| 36       | Response normalization         |
| 37       | Offline-first architecture     |
| 38       | Unknown mutation outcome       |
| 39       | Pagination deduplication       |
| 40       | Dependent API orchestration    |
| 41       | Single-flight token refresh    |
| 42       | HttpOnly cookie authentication |
| 43       | Session isolation              |
| 44       | Sensitive response caching     |
| 45       | Cross-tab synchronization      |
| 46       | Permission revocation          |
| 47       | HTTP 401 vs 403                |
| 48       | XSS protection                 |
| 49       | RBAC and permissions           |
| 50       | Secure file downloads          |
| 51       | Centralized server state       |
| 52       | Route-level caching            |
| 53       | API versioning                 |
| 54       | Polling vs SSE vs WebSockets   |
| 55       | Virtualization                 |
| 56       | Micro-frontend API sharing     |
| 57       | Internationalization           |
| 58       | Cache invalidation             |
| 59       | API observability              |
| 60       | Production debugging           |

## **What I would expect from a senior React developer**

A senior developer should be able to explain these five architectural principles:

1. **Reliability:** APIs should handle failures, retries, cancellation, and duplicate requests.
2. **Performance:** Avoid unnecessary network calls, renders, and large DOM trees.
3. **Security:** Authentication, authorization, CSRF, XSS, and sensitive data protection must be handled correctly.
4. **Consistency:** Prevent stale responses, lost updates, and duplicate transactions.
5. **Maintainability:** Centralize API infrastructure and use suitable server-state management tools.

# **Next challenge: Advanced React API architecture (61–90)**

The next level can cover deeper scenarios involving:

- Axios interceptors and request queues.
- Redux Toolkit and Redux Saga orchestration.
- Concurrent API mutations.
- WebSocket and REST synchronization.
- Distributed transaction failures.
- Payment reconciliation.
- Micro-frontend authentication.
- API circuit breakers.
- Event-driven architecture.
- Production-scale data consistency.

**My recommendation:** Practice Questions 11, 12, 22, 24, 27, 33, 38, 41, 46, and 54 by explaining the architecture first, then writing the implementation without looking at the answer.

# **Advanced React API Architecture – Questions 61–90**

These 30 scenarios are designed for a **Senior React Developer interview**, focusing on enterprise applications such as banking dashboards, financial portals, payment systems, and large-scale applications.

The questions progressively cover API architecture, concurrency, state management, security, resilience, and distributed systems.

## **Level 4 – Advanced API architecture (61–70)**

**61. Multiple API clients in a large React application**

Your application integrates with five backend services:

- Customer Service
- Account Service
- Payment Service
- Notification Service
- Authorization Service

Each service has a different base URL, authentication requirement, timeout, and error format.

**How would you design a centralized API architecture without creating one large, tightly coupled API client?**

Consider service-specific clients, shared interceptors, authentication, error normalization, and configuration.

**62. API dependency failure**

A banking dashboard requires three APIs:

- Customer profile
- Account balance
- Recent transactions

The customer profile API succeeds, but the balance API fails. The transaction API takes 15 seconds to respond.

**How would you ensure the dashboard displays available data without waiting unnecessarily for every API?**

Consider independent loading states, `Promise.allSettled`, timeouts, partial rendering, and retry mechanisms.

**63. API request prioritization**

A financial dashboard sends 20 API requests when a user opens the page.

Some APIs are critical, such as account balance and customer information. Others are secondary, such as promotional banners and historical analytics.

**How would you prioritize API requests and prevent non-critical requests from affecting critical functionality?**

Consider request queues, concurrency limits, priority scheduling, and cancellation.

**64. Shared API cache across multiple components**

Five components need the same customer profile.

The user updates their address in one component. The remaining components should display the updated information immediately.

**How would you design a shared cache and synchronize all components?**

Consider TanStack Query, cache invalidation, optimistic updates, and query keys.

**65. Cache invalidation across multiple browser tabs**

A customer updates their profile in Tab A.

Tab B still displays the old profile because its cached data has not been refreshed.

**How would you synchronize cached API data across browser tabs?**

Consider `BroadcastChannel`, storage events, query invalidation, and server-side versioning.

**66. API request queue during token refresh**

A user makes 15 API requests simultaneously.

All requests receive HTTP 401 because the access token has expired.

The application must refresh the token only once and retry the pending requests after successful refresh.

**How would you implement a centralized request queue and prevent multiple refresh requests?**

Consider a shared refresh Promise, queued requests, retry limits, and refresh failure handling.

**67. API response normalization**

Different backend services return different response formats:

- Service A returns `{ data: [...] }`.
- Service B returns `{ result: [...] }`.
- Service C returns `{ payload: [...] }`.

Your React components should not depend on these differences.

**How would you create a reusable API adapter architecture?**

Consider service adapters, domain models, TypeScript interfaces, and response validation.

**68. API version migration**

Your backend introduces API v2 while several application modules still depend on API v1.

You cannot migrate the entire application immediately.

**How would you support both versions during a gradual migration without duplicating business logic?**

Consider version-specific adapters, feature flags, compatibility layers, and deprecation strategy.

**69. API circuit breaker**

A third-party service becomes unavailable and starts returning HTTP 503.

Your application continues sending requests, increasing latency and putting additional pressure on the service.

**How would you implement a circuit-breaker strategy?**

Consider closed, open, and half-open states, failure thresholds, recovery checks, and fallback UI.

**70. Centralized API observability**

Your application has hundreds of API requests across multiple React modules.

Production users report intermittent failures, but developers cannot identify which component initiated the failed request.

**How would you implement centralized API monitoring?**

Consider request IDs, correlation IDs, component context, performance measurements, structured logging, and error tracking.

## **Level 5 – Concurrency and distributed data consistency (71–80)**

**71. Concurrent updates to the same customer record**

Two users open the same customer profile.

- User A updates the phone number.
- User B updates the address.
- Both submit their changes almost simultaneously.

One update accidentally overwrites the other.

**How would you prevent lost updates?**

Consider optimistic concurrency, ETags, `If-Match`, version numbers, and conflict resolution.

**72. Out-of-order API responses**

A user selects Account A, then quickly selects Account B.

The Account B API responds first, followed by the slower Account A API.

The UI incorrectly displays Account A's data even though Account B is selected.

**How would you prevent stale API responses from updating React state?**

Consider `AbortController`, request IDs, effect cleanup, and response validation.

**73. Multiple components updating shared state**

Three components display the same wallet balance.

A payment component deducts ₹2,000, while a transaction component receives a real-time balance update.

Both updates modify the shared state independently.

**How would you prevent inconsistent balance values?**

Consider a single source of truth, server-authoritative state, event ordering, version numbers, and cache synchronization.

**74. Duplicate API mutations caused by double-clicking**

A user clicks the Transfer button twice because the UI appears unresponsive.

The backend receives two transfer requests.

**How would you prevent duplicate transactions at both frontend and backend levels?**

Consider disabled UI states, idempotency keys, request tracking, and database constraints.

**75. Optimistic update with concurrent mutations**

A user performs three actions:

1. Adds a beneficiary.
2. Updates the beneficiary name.
3. Deletes the beneficiary.

The server responds to these operations in a different order.

**How would you prevent an older API response from restoring deleted data?**

Consider mutation sequencing, optimistic cache updates, versioning, rollback strategies, and invalidation.

**76. API cancellation with multiple consumers**

Three components subscribe to the same customer profile request.

One component unmounts, but the other two still need the response.

**Should the API request be cancelled when the first component unmounts? How would you manage cancellation safely?**

Consider reference counting, shared promises, subscriber lifecycle, and query-library behavior.

**77. Paginated data consistency**

A transaction history page uses infinite scrolling.

While the user scrolls:

- New transactions arrive.
- Existing transactions are updated.
- Some transactions are deleted.
- The user loads another page.

**How would you maintain a consistent transaction list?**

Consider cursor pagination, stable sorting, deduplication, entity normalization, and real-time event reconciliation.

**78. API retry storm**

A backend service experiences temporary downtime.

Thousands of browser clients automatically retry failed requests at the same time.

The backend receives even more traffic and cannot recover.

**How would you prevent retry storms?**

Consider exponential backoff, jitter, retry budgets, circuit breakers, `Retry-After`, and centralized retry policies.

**79. User switches accounts while requests are pending**

A user logs into Account A and starts loading account information.

Before the requests finish, the user switches to Account B.

An old Account A response arrives and updates the UI.

**How would you guarantee that data from Account A never appears in Account B's session?**

Consider session generations, request cancellation, cache isolation, account-scoped query keys, and response validation.

**80. Eventual consistency between multiple services**

A user completes a payment.

The Payment Service reports success, but the Account Service still returns the old balance because its update is asynchronous.

**How would you design the frontend to handle temporary inconsistency without showing misleading information?**

Consider payment status, pending states, polling, WebSockets, version numbers, and reconciliation.

## **Level 6 – Security, resilience and enterprise architecture (81–90)**

**81. Permission changes during an active session**

A customer is viewing sensitive account information.

An administrator revokes their permission while the browser remains open.

The UI still displays previously loaded information.

**How would you immediately protect the application?**

Consider WebSockets/SSE, session validation, cache cleanup, request cancellation, and backend authorization.

**82. Sensitive data accidentally cached**

A banking application uses a shared API cache.

A user logs out, and another user logs in on the same browser.

Some sensitive information from the previous session remains visible.

**How would you prevent cross-user data leakage?**

Consider cache partitioning, logout cleanup, session identifiers, `Cache-Control`, and Service Worker behavior.

**83. CSRF and cookie-based authentication**

Your application uses secure HttpOnly cookies for authentication.

The browser automatically attaches cookies to requests.

**How would you protect mutation APIs against CSRF attacks?**

Consider SameSite cookies, CSRF tokens, Origin/Referer validation, and server-side verification.

**84. Frontend permission enforcement**

A user has permission to view account information but not initiate transfers.

The React application hides the Transfer button.

However, the user manually invokes the transfer API.

**How would you design authorization correctly?**

Consider frontend permission-based rendering, backend resource-level authorization, role-based access control, and audit logging.

**85. API timeout versus unknown transaction outcome**

A user submits a ₹10,000 transfer.

The request times out in the browser.

The backend might have completed the transfer, but the response never reached the browser.

**How would you determine whether the transaction succeeded without submitting another transfer?**

Consider idempotency keys, transaction references, status APIs, reconciliation, and pending states.

**86. Application offline during a critical operation**

A user starts a transaction, but the internet connection disappears before the response arrives.

When the connection returns, the application does not know whether the operation completed.

**How would you safely recover the transaction state?**

Consider durable operation IDs, server-side status checks, idempotency, and reconciliation rather than blindly retrying.

**87. API gateway rate limiting**

Your application receives HTTP 429 because the API gateway limits requests per customer.

Multiple components independently retry their failed requests.

**How would you implement centralized rate-limit handling?**

Consider shared cooldown periods, `Retry-After`, request queues, per-user limits, and priority handling.

**88. Micro-frontend API architecture**

Your enterprise application has five independently deployed React micro-frontends.

Each micro-frontend uses the same customer API.

**How would you share authentication, API clients, and cached customer data without creating tight coupling?**

Consider shared packages, host-level services, version compatibility, isolated state, and cross-application events.

**89. Sensitive API data and frontend logging**

Your application sends customer account information to an error-monitoring service whenever an API request fails.

Some error payloads contain personal and financial information.

**How would you prevent sensitive data from leaking into application logs and monitoring systems?**

Consider data redaction, allowlisted logging, request metadata, sanitization, and retention policies.

**90. Complete enterprise React API architecture**

You are responsible for designing API integration for a large banking application.

The application must support:

- Multiple backend services.
- Access-token refresh.
- Shared API caching.
- Request deduplication.
- Request cancellation.
- Retry and timeout policies.
- Real-time WebSocket updates.
- Permission changes.
- Optimistic updates.
- Transaction idempotency.
- Error monitoring.
- Multi-tab synchronization.

**How would you design the complete React API architecture?**

Explain:

1. Overall architecture and layers.
2. Centralized API client.
3. Authentication and authorization.
4. Server-state management.
5. Request lifecycle.
6. Cache invalidation.
7. Real-time synchronization.
8. Error handling and retry policies.
9. Security and permission revocation.
10. Monitoring and production debugging.

## **Recommended interview practice order**

| Priority  | Questions          | Main skill                   |
| --------- | ------------------ | ---------------------------- |
| Very high | 66, 71, 74, 75, 79 | Concurrency and consistency  |
| Very high | 81, 84, 85, 86     | Security and transactions    |
| High      | 64, 65, 76, 77     | Shared state and caching     |
| High      | 69, 78, 87         | Resilience and rate limiting |
| Advanced  | 88, 89, 90         | Enterprise architecture      |

**Interview challenge:** Start with Question 61 and explain your architecture as if you were designing a real banking application. I can evaluate your answer, identify missing edge cases, and provide a senior-level model answer before moving to Question 62.

# **Complete Enterprise React API Architecture**

For a large banking application, I would design a **layered API architecture with centralized networking, TanStack Query for server state, a dedicated authentication layer, and real-time event synchronization**.

The most important design principle is:

> React manages presentation and user interaction. The backend remains the source of truth for balances, transactions, authentication, and authorization.

The frontend must never be responsible for guaranteeing financial correctness or enforcing security by itself.

## **1. Overall architecture and layers**

I would divide the application into these layers:

**React UI Layer**

Pages · Components · Forms · Dashboard

**Custom Hooks Layer**

`useAccounts` · `useTransactions` · `useTransfer`

**State Management Layer**

TanStack Query · Zustand/Redux · Query Cache

**API Infrastructure Layer**

API clients · Auth · Retry · Timeout · Deduplication · Error normalization

**Communication Layer**

HTTPS / REST · WebSocket · SSE

**Backend Services**

Customer · Account · Payment

**Infrastructure**

Identity · API Gateway · Monitoring

### **Responsibilities of each layer**

| Layer              | Responsibility                                           |
| ------------------ | -------------------------------------------------------- |
| React UI           | Display data and handle user interaction                 |
| Custom hooks       | Expose reusable business operations                      |
| TanStack Query     | Cache, deduplicate, refetch and synchronize server data  |
| API infrastructure | HTTP communication, authentication, retries and errors   |
| Real-time layer    | Process WebSocket/SSE events                             |
| Backend            | Authoritative validation, authorization and transactions |

I would keep server state separate from local UI state.

- **Server state:** account balance, customer profile, transactions.
- **UI state:** selected tab, modal visibility, search input.
- **Authentication state:** session status and user identity.
- **Permission state:** current permissions and their version.

## **2. Centralized API client**

I would avoid creating one enormous API client for every service.

Instead, I would create a shared HTTP infrastructure and separate service-specific clients.

Example project structure:

```plaintext
src/
 ├── api/
 │    ├── core/
 │    │    ├── httpClient.ts
 │    │    ├── authManager.ts
 │    │    ├── tokenRefresh.ts
 │    │    ├── retryPolicy.ts
 │    │    ├── errorHandler.ts
 │    │    └── requestTracker.ts
 │    │
 │    ├── services/
 │    │    ├── customerApi.ts
 │    │    ├── accountApi.ts
 │    │    ├── paymentApi.ts
 │    │    └── transactionApi.ts
 │    │
 │    └── types/
 │         └── apiTypes.ts
 │
 ├── hooks/
 │    ├── useCustomer.ts
 │    ├── useAccounts.ts
 │    └── useTransactions.ts
 │
 ├── realtime/
 │    ├── socketClient.ts
 │    └── eventHandlers.ts
 │
 ├── query/
 │    └── queryClient.ts
 │
 └── features/
      ├── dashboard/
      ├── payments/
      └── accounts/
```

### **Shared HTTP client using Fetch**

```typescript
const API_CONFIG = {
  customer: "/api/customer",
  account: "/api/account",
  payment: "/api/payment",
};

type ApiOptions = RequestInit & {
  timeoutMs?: number;
  retry?: boolean;
};

async function request<T>(
  url: string,
  options: ApiOptions = {}
): Promise<T> {
  const {
    timeoutMs = 10000,
    retry = false,
    ...requestOptions
  } = options;

  const controller = new AbortController();

  const timeoutId = setTimeout(
    () => controller.abort(),
    timeoutMs
  );

  try {
    const response = await fetch(url, {
      ...requestOptions,
      credentials: "include",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...requestOptions.headers,
      },
    });

    if (!response.ok) {
      throw await createApiError(response);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}
```

This is the basic transport layer, not the complete production client. A production implementation must also handle caller cancellation, authentication refresh, retries, request IDs, and safe error parsing.

For example, service-specific clients:

```typescript
export const accountApi = {
  getBalance(accountId: string, signal?: AbortSignal) {
    return request(
      `/api/accounts/${accountId}/balance`,
      { signal }
    );
  },
};

export const customerApi = {
  getProfile(signal?: AbortSignal) {
    return request("/api/customer/profile", { signal });
  },
};

export const paymentApi = {
  createTransfer(payload: TransferPayload, key: string) {
    return request("/api/payments/transfers", {
      method: "POST",
      headers: {
        "Idempotency-Key": key,
      },
      body: JSON.stringify(payload),
    });
  },
};
```

**Important:** The simplified `request` function above needs a small adjustment before combining it with the service examples: it should accept an external `signal` and combine it with its timeout signal, rather than overwrite it. In production, use `AbortSignal.any()` where supported or a cleanup-aware signal-composition helper.

## **3. Authentication and authorization**

I would separate authentication from authorization.

- **Authentication:** Who is the user?
- **Authorization:** What is the user allowed to do?

### **Authentication flow**

For a banking application, I would prefer a secure server-managed session using `HttpOnly`, `Secure`, and appropriate `SameSite` cookies where the deployment architecture supports it.

The browser sends the cookie automatically. JavaScript cannot read an HttpOnly cookie.

A typical flow:

1. Customer logs in with credentials.
2. Backend validates credentials and creates a session.
3. Backend sets a secure session cookie.
4. React sends API requests with `credentials: "include"`.
5. Backend validates the session on every protected request.
6. If the session expires, the client attempts the approved session-renewal flow.
7. If renewal fails, the application clears user data and returns to login.

### **Single-flight token/session refresh**

If the application uses access tokens and a refresh-token mechanism, multiple simultaneous 401 responses must not trigger multiple refresh operations.

I would use a shared Promise:

```typescript
let refreshPromise: Promise<void> | null = null;

async function refreshSession(): Promise<void> {
  if (!refreshPromise) {
    refreshPromise = fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
    })
      .then(async response => {
        if (!response.ok) {
          throw new Error("Session refresh failed");
        }
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
```

A protected request can then follow this pattern:

```typescript
async function authenticatedRequest<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  let response = await fetch(url, {
    ...options,
    credentials: "include",
  });

  if (response.status === 401) {
    await refreshSession();

    response = await fetch(url, {
      ...options,
      credentials: "include",
    });
  }

  if (!response.ok) {
    throw new Error(`API failed: ${response.status}`);
  }

  return response.json();
}
```

This is an illustrative pattern. A production implementation must also:

- Retry only once.
- Never recursively refresh the refresh endpoint.
- Coordinate refresh across browser tabs if necessary.
- Handle refresh failure by ending the session safely.
- Preserve the original request's cancellation signal.
- Avoid automatically replaying non-idempotent mutations unless their idempotency behavior is guaranteed.

### **Authorization**

The backend must validate permissions for every protected operation.

The frontend can use permissions to control visibility:

```typescript
function TransferButton({ permissions }) {
  if (!permissions.includes("TRANSFER_CREATE")) {
    return null;
  }

  return <button>Transfer Money</button>;
}
```

But hiding a button is not security. The backend must independently verify the user's permission, account ownership, transaction limits, and other business rules.

## **4. Server-state management**

I would use **TanStack Query** for server state.

It provides:

- Shared caching.
- Request deduplication for matching queries.
- Background refetching.
- Cache invalidation.
- Retry configuration.
- Query cancellation.
- Mutation lifecycle management.

I would use Redux or Zustand only where application-wide client state is genuinely needed.

### **Query client configuration**

```typescript
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      retry: 2,
      refetchOnWindowFocus: true,
    },

    mutations: {
      retry: false,
    },
  },
});
```

The values above are examples. Banking data should have resource-specific freshness policies rather than one universal cache duration.

### **Custom hook**

```typescript
import { useQuery } from "@tanstack/react-query";

export function useAccountBalance(accountId: string) {
  return useQuery({
    queryKey: ["account", accountId, "balance"],

    queryFn: ({ signal }) =>
      accountApi.getBalance(accountId, signal),

    enabled: Boolean(accountId),

    staleTime: 10_000,
  });
}
```

### **Multiple components sharing one request**

```typescript
function AccountSummary({ accountId }) {
  const { data, isLoading } =
    useAccountBalance(accountId);

  if (isLoading) return <p>Loading...</p>;

  return <p>Balance: {data.balance}</p>;
}

function AccountHeader({ accountId }) {
  const { data } = useAccountBalance(accountId);

  return <h3>{data?.balance}</h3>;
}
```

When both components use the same query key and query client, TanStack Query can share the in-flight query and cached result.

**Important:** Query keys must include every parameter that changes the response, including the account ID and, where relevant, the active user/session scope.

## **5. Request lifecycle**

Every request should follow a predictable lifecycle.

**Component calls custom hook**

**Query cache lookup**

**API client: request ID, session, timeout**

**Backend API / API Gateway**

**Response validation and normalization**

**Update query cache and React UI**

### **Request cancellation**

TanStack Query supplies an `AbortSignal` to the query function:

```typescript
useQuery({
  queryKey: ["transactions", accountId],

  queryFn: ({ signal }) =>
    fetch(`/api/accounts/${accountId}/transactions`, {
      credentials: "include",
      signal,
    }).then(response => {
      if (!response.ok) {
        throw new Error("Unable to load transactions");
      }

      return response.json();
    }),
});
```

If the query is cancelled, the signal can abort the underlying Fetch request.

For shared queries, one component unmounting should not automatically cancel a request that other consumers still need. The query library manages the shared observer lifecycle.

### **Request deduplication**

For GET requests, I would use query-key-based deduplication through TanStack Query.

For example:

```typescript
["customer", "profile"]
["account", "123", "balance"]
["account", "123", "transactions"]
```

For mutations, I would not assume that identical payloads mean duplicate requests. Mutation deduplication needs explicit operation IDs and backend idempotency guarantees.

## **6. Cache invalidation and optimistic updates**

Cache invalidation should follow business relationships.

For example, when a transfer succeeds:

- Invalidate the source account balance.
- Invalidate the destination account balance.
- Invalidate transaction history.
- Refresh payment status.

### **Mutation example**

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";

function useCreateTransfer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: paymentApi.createTransfer,

    onSuccess: (_result, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["account", variables.sourceAccountId],
      });

      queryClient.invalidateQueries({
        queryKey: ["account", variables.destinationAccountId],
      });

      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });
    },
  });
}
```

### **Optimistic update**

Optimistic updates are useful for low-risk UI changes, such as editing a beneficiary's display name.

```typescript
const mutation = useMutation({
  mutationFn: customerApi.updateProfile,

  onMutate: async updatedProfile => {
    await queryClient.cancelQueries({
      queryKey: ["customer", "profile"],
    });

    const previousProfile =
      queryClient.getQueryData(["customer", "profile"]);

    queryClient.setQueryData(
      ["customer", "profile"],
      old => ({ ...old, ...updatedProfile })
    );

    return { previousProfile };
  },

  onError: (_error, _variables, context) => {
    queryClient.setQueryData(
      ["customer", "profile"],
      context?.previousProfile
    );
  },

  onSettled: () => {
    queryClient.invalidateQueries({
      queryKey: ["customer", "profile"],
    });
  },
});
```

For a financial transfer, I would **not optimistically declare the transfer successful or permanently deduct the authoritative balance**. Instead, show a pending transaction state and wait for the backend's authoritative result.

## **7. Real-time WebSocket synchronization**

For banking dashboards, REST APIs are useful for initial data loading, while WebSockets or Server-Sent Events can deliver subsequent updates.

I would use:

- REST: Initial account balance and transaction history.
- WebSocket: New transactions, balance updates, payment status changes.
- SSE: Suitable when communication is primarily server-to-client.
- REST refetch: Reconciliation after reconnecting or detecting a missed event.

### **Example event**

The backend sends:

```json
{
  "eventId": "evt-1001",
  "type": "BALANCE_UPDATED",
  "accountId": "ACC123",
  "balance": 45000,
  "version": 105
}
```

The frontend updates the corresponding query cache:

```typescript
socket.onmessage = event => {
  const message = JSON.parse(event.data);

  if (message.type === "BALANCE_UPDATED") {
    queryClient.setQueryData(
      ["account", message.accountId, "balance"],
      current => {
        if (
          current &&
          current.version >= message.version
        ) {
          return current;
        }

        return {
          ...current,
          balance: message.balance,
          version: message.version,
        };
      }
    );
  }
};
```

This example assumes the server supplies a monotonically increasing version for that account's balance.

### **Handling duplicate and out-of-order events**

I would implement:

1. Event ID tracking to detect duplicates.
2. Version checking to reject older events.
3. Reconnection handling.
4. REST reconciliation after reconnect.
5. A bounded event buffer if events must be processed in sequence.

Never assume WebSocket messages will arrive exactly once or in the correct order.

For important financial events, the server should provide replay or cursor-based recovery where possible. If a version gap is detected, refetch the authoritative account state rather than guessing the missing balance.

## **8. Error handling, timeout and retry policies**

I would centralize error handling and classify errors before deciding what action to take.

| Error         | Recommended behavior                                 |
| ------------- | ---------------------------------------------------- |
| 400           | Show validation error                                |
| 401           | Attempt approved session refresh once                |
| 403           | Show permission denied                               |
| 404           | Show resource unavailable                            |
| 409           | Handle business conflict                             |
| 412           | Handle version/ETag conflict                         |
| 429           | Respect `Retry-After`                                |
| 500           | Show server error; limited retry for safe operations |
| 503           | Retry eligible requests with backoff                 |
| Timeout       | Report timeout; mutation outcome may be unknown      |
| Network error | Show connection issue and reconcile mutations        |

### **Exponential backoff with jitter**

```typescript
function retryDelay(attempt: number) {
  const baseDelay = 1000;
  const maximumDelay = 15000;

  const exponential = Math.min(
    baseDelay * 2 ** attempt,
    maximumDelay
  );

  return Math.random() * exponential;
}
```

Example retry sequence:

Illustrative delays before applying jitter

| Attempt | Delay     |
| ------- | --------- |
| 1       | 1 second  |
| 2       | 2 seconds |
| 3       | 4 seconds |
| 4       | 8 seconds |

I would apply retries selectively:

- GET requests: Retry eligible transient failures.
- 429: Respect the server's `Retry-After`.
- 503: Retry with bounded backoff and jitter.
- 400 and 403: Do not retry automatically.
- POST transfer: Never blindly retry without an idempotency strategy.
- User cancellation: Do not retry.

A retry budget and circuit breaker can also prevent a failing backend from generating excessive traffic.

### **Circuit breaker**

I would maintain three states:

| State     | Behavior                                         |
| --------- | ------------------------------------------------ |
| Closed    | Requests flow normally                           |
| Open      | Requests fail fast or use an approved fallback   |
| Half-open | A limited probe checks whether service recovered |

For critical banking operations, a fallback must never fabricate success or display an unverified balance.

## **9. Security, permission revocation and transaction idempotency**

This is the most important part of the architecture.

### **A. Permission revocation**

Suppose an administrator revokes a user's account permission while the user is viewing the dashboard.

I would implement the following:

1. Backend changes the permission status.
2. Backend publishes a permission-revoked event.
3. WebSocket/SSE notifies the active browser session.
4. Frontend immediately hides protected UI.
5. Frontend cancels affected in-flight requests.
6. Frontend removes sensitive data from query caches and local state.
7. Backend rejects all future unauthorized requests.

Example:

```typescript
function handlePermissionRevoked(accountId: string) {
  queryClient.removeQueries({
    queryKey: ["account", accountId],
  });

  queryClient.removeQueries({
    queryKey: ["transactions", accountId],
  });

  abortRequestsForAccount(accountId);

  permissionStore.revoke(accountId);
}
```

The `abortRequestsForAccount` function represents an application-level request registry that tracks controllers by account.

**Important:** Real-time notifications are not the security boundary. Notifications can be delayed or missed. The backend must validate permissions on every protected request, and sensitive data must be revalidated after reconnection.

### **B. Transaction idempotency**

Consider a customer transferring ₹10,000.

The request reaches the backend and succeeds, but the browser times out before receiving the response.

The customer retries.

Without idempotency, the backend could process the transfer twice.

I would generate a unique idempotency key for each logical transfer operation:

```typescript
const idempotencyKey = crypto.randomUUID();

await paymentApi.createTransfer(
  {
    sourceAccountId: "ACC100",
    destinationAccountId: "ACC200",
    amount: 10000,
  },
  idempotencyKey
);
```

The backend must:

- Store the idempotency key.
- Associate it with the authenticated customer and operation.
- Enforce uniqueness and concurrency safety.
- Return the original result for a repeated request with the same key and payload.
- Reject reuse of the key with a different payload.
- Retain the record for an appropriate business-defined period.

If the browser times out, the UI should display **Transaction status unknown — checking status**, then query a transaction-status endpoint using the original operation reference.

It should not create a new idempotency key for an ordinary retry of the same logical transfer.

### **C. Multi-tab synchronization**

Suppose the customer logs out in Tab A while Tab B remains open.

I would use `BroadcastChannel` to notify the other tabs:

```typescript
const authChannel = new BroadcastChannel("auth-events");

authChannel.onmessage = event => {
  if (event.data.type === "LOGOUT") {
    queryClient.clear();
    clearSensitiveLocalState();
    window.location.assign("/login");
  }
};
```

When a logout occurs:

```typescript
function logout() {
  authChannel.postMessage({
    type: "LOGOUT",
  });

  queryClient.clear();
  clearSensitiveLocalState();

  // Also invalidate the server-side session.
}
```

The actual logout flow must invalidate the server session and coordinate its completion appropriately. `BroadcastChannel` is only a synchronization mechanism, not a security control.

For profile or account updates, tabs can broadcast an invalidation event:

```typescript
authChannel.postMessage({
  type: "ACCOUNT_UPDATED",
  accountId: "ACC123",
});
```

Other tabs can invalidate the relevant query rather than trusting potentially stale data in the message.

### **D. Additional security controls**

- Use HTTPS everywhere.
- Use secure, HttpOnly cookies where appropriate.
- Protect cookie-authenticated mutations against CSRF.
- Avoid storing sensitive access tokens in `localStorage`.
- Never put secrets or sensitive customer information in URLs.
- Apply Content Security Policy and XSS protections.
- Do not cache sensitive responses in shared browser or Service Worker caches.
- Clear sensitive application state when sessions or permissions change.
- Validate account ownership and transaction limits on the backend.

## **10. Monitoring and production debugging**

I would implement observability at the API infrastructure layer rather than adding separate logging to every component.

Every request should carry useful diagnostic metadata.

Example:

```typescript
{
  requestId: "req-1001",
  correlationId: "corr-2001",
  service: "payment-service",
  endpoint: "/transfers",
  method: "POST",
  status: 200,
  durationMs: 250,
  timestamp: "2026-12-27T10:30:00Z"
}
```

These are illustrative fields, not a record of a real request.

### **Monitoring tools**

| Tool                    | Purpose                            |
| ----------------------- | ---------------------------------- |
| Sentry                  | Frontend errors and exceptions     |
| OpenTelemetry           | Distributed tracing                |
| Datadog                 | Application performance monitoring |
| Grafana                 | Dashboards and visualization       |
| Prometheus              | Metrics collection                 |
| Backend structured logs | Service-side investigation         |

### **Metrics I would monitor**

- API success and failure rates.
- Average and percentile response times.
- Number of 401 and 403 responses.
- Token refresh failures.
- Timeout frequency.
- Retry counts.
- WebSocket disconnects and reconnects.
- Cache hit rates.
- Duplicate mutation attempts.
- Permission-revocation propagation time.

### **Example production debugging process**

Suppose customers report that the account balance sometimes appears outdated.

I would investigate in this order:

1. Check the frontend error and performance dashboard.
2. Identify the affected request using its correlation ID.
3. Compare the REST response version with the latest WebSocket event version.
4. Check whether events arrived out of order or were missed.
5. Inspect reconnect and cache invalidation behavior.
6. Compare frontend timestamps with backend timestamps.
7. Reproduce under network throttling and concurrent updates.
8. Fix the root cause and monitor the affected metrics.

Never log access tokens, session cookies, passwords, full account numbers, or sensitive financial payloads. Logs should be allowlisted and sanitized.

## **Final architecture decisions**

Here is how I would map each requirement to its implementation:

| Requirement               | Architecture choice                         |
| ------------------------- | ------------------------------------------- |
| Multiple backend services | Shared HTTP core + service-specific clients |
| Access-token refresh      | Single-flight refresh manager               |
| Shared API caching        | TanStack Query                              |
| Request deduplication     | Query-key-based deduplication               |
| Request cancellation      | AbortController + query cancellation        |
| Retry and timeout         | Centralized retry and timeout policies      |
| Real-time updates         | WebSocket/SSE + cache synchronization       |
| Permission changes        | Permission events + backend revalidation    |
| Optimistic updates        | TanStack Query mutation lifecycle           |
| Transaction idempotency   | Backend-enforced idempotency keys           |
| Error monitoring          | Sentry + OpenTelemetry                      |
| Multi-tab synchronization | BroadcastChannel + session invalidation     |

## **Recommended implementation principles**

For a banking application, I would establish these rules:

1. **Backend is the source of truth:** Never calculate authoritative balances or decide transaction success in React.
2. **Separate responsibilities:** UI, server state, authentication, API infrastructure, and real-time communication should remain independent.
3. **Make mutations safe:** Idempotency keys and backend transaction controls are mandatory for financial operations.
4. **Treat notifications as hints:** WebSocket messages improve responsiveness but cannot replace backend authorization or reconciliation.
5. **Isolate customer data:** Every query must be scoped to the correct user and account.
6. **Prefer consistency over optimistic appearance:** Show pending states until financial operations are confirmed.
7. **Design for failure:** Network interruptions, token expiry, duplicate events, stale responses, and service outages are normal production scenarios.

## **How I would explain this in a senior interview**

> I would build a layered API architecture using a centralized HTTP infrastructure and service-specific API modules. TanStack Query would manage server state, including caching, request deduplication, cancellation, and invalidation. Authentication would use a centralized session-refresh mechanism, while authorization would always be enforced by the backend.
>
> For real-time updates, I would use WebSockets to synchronize account information and transaction events with the query cache. I would handle duplicate and out-of-order events using event IDs and version numbers.
>
> For financial mutations, I would use backend-enforced idempotency keys and transaction-status reconciliation. I would also implement permission-revocation handling, multi-tab synchronization, centralized retry policies, and distributed tracing.
>
> My primary focus would be security, consistency, reliability, and maintainability rather than simply reducing the number of API calls.

**Senior-level takeaway:** The difficult part isn't calling APIs from React. It's maintaining correct, secure, synchronized application state when multiple services, users, browser tabs, and asynchronous events interact simultaneously.
