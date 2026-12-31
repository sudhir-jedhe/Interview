# **JavaScript Short-Circuiting — Complete Interview Guide**

The freeCodeCamp article explains the fundamentals correctly. Let's expand it to senior JavaScript interview level, including operator behavior, real-world React examples, common bugs, and tricky interview questions.

## **1. Truthy and falsy values**

JavaScript evaluates values as Boolean when used in conditional contexts.

**The complete list of falsy values:**

| Value           | Boolean conversion               |
| --------------- | -------------------------------- |
| `false`         | false                            |
| `0`, `-0`, `0n` | false                            |
| `""`            | false                            |
| `null`          | false                            |
| `undefined`     | false                            |
| `NaN`           | false                            |
| `document.all`  | Special legacy browser exception |

Everything else is truthy, including:

```javascript
Boolean([]); // true
Boolean({}); // true
Boolean("false"); // true
Boolean("0"); // true
Boolean(-1); // true
Boolean(" "); // true
```

Important interview point: **empty arrays and empty objects are truthy.**

## **2. Logical AND (**`&&`**)**

Returns the first falsy operand. If every operand is truthy, returns the last operand.

```javascript
console.log(0 && "Hello"); // 0
console.log(null && "Hello"); // null
console.log("React" && "Node"); // Node
console.log("A" && "B" && "C"); // C
```

Execution:

```javascript
const result = "React" && "Node";
```

1. Evaluate `"React"`.
2. It is truthy.
3. Evaluate `"Node"`.
4. Return `"Node"`.

**Practical use: conditional execution**

```javascript
const isLoggedIn = true;

isLoggedIn && console.log("Welcome!");
```

If `isLoggedIn` is falsy, the second expression isn't executed.

## **3. Logical OR (**`||`**)**

Returns the first truthy operand. If all operands are falsy, returns the last operand.

```javascript
console.log("" || "Guest"); // Guest
console.log(null || "Default"); // Default
console.log("React" || "Node"); // React
console.log(0 || false || "OK"); // OK
```

**Practical use: default values**

```javascript
const config = {
  pageSize: 0,
};

const limit = config.pageSize || 10;

console.log(limit); // 10
```

But this can introduce a bug: `0` might be a valid value.

## **4. Nullish coalescing (**`??`**)**

This is an important addition missing from the article.

`??` returns the right operand only when the left operand is `null` or `undefined`.

```javascript
const pageSize = 0;

console.log(pageSize || 10); // 10
console.log(pageSize ?? 10); // 0
```

\| Value | `value || 10` | `value ?? 10` |\
\|---|---:|---:|\
\| `0` | 10 | 0 |\
\| `false` | 10 | false |\
\| `""` | 10 | `""` |\
\| `null` | 10 | 10 |\
\| `undefined` | 10 | 10 |

**Senior interview rule:** Use `??` when only missing values should trigger a default. Use `||` when all falsy values should trigger a default.

## **5. Optional chaining (**`?.`**)**

The article demonstrates nested property access using `&&`.

Modern JavaScript provides optional chaining:

```javascript
const user = {
  address: {
    city: "Pune",
  },
};

const city = user?.address?.city;

console.log(city); // Pune
```

If a nested property is `null` or `undefined`, the expression returns `undefined` instead of throwing.

Compare:

```javascript
// Older approach
const city = user && user.address && user.address.city;

// Modern approach
const city = user?.address?.city;
```

Important: optional chaining does not protect against every invalid value.

```javascript
const user = {
  address: 10,
};

console.log(user?.address?.city); // undefined
```

## **6. Short-circuiting in React**

This is particularly important in React interviews.

**Example 1: Conditional rendering**

```typescript
function Dashboard({ isAdmin }: { isAdmin: boolean }) {
  return (
    <div>
      {isAdmin && <h2>Admin Dashboard</h2>}
    </div>
  );
}
```

**Example 2: The famous zero-rendering bug**

```typescript
function Notifications({ count }: { count: number }) {
  return (
    <div>
      {count && <p>{count} notifications</p>}
    </div>
  );
}
```

What happens when `count = 0`?

React renders `0`, because `&&` returns its first falsy operand and React can render numeric values.

Common interview bug

Correct solution:

```typescript
{count > 0 && <p>{count} notifications</p>}
```

Or:

```typescript
{Boolean(count) && <p>{count} notifications</p>}
```

The first solution is clearer when the requirement is specifically a positive count.

## **7. Short-circuiting with function calls**

JavaScript doesn't evaluate the second operand if the first determines the result.

```javascript
function first() {
  console.log("First executed");
  return false;
}

function second() {
  console.log("Second executed");
  return true;
}

const result = first() && second();

console.log(result);
```

Output:

```plaintext
First executed
false
```

`second()` is never called.

This is called **lazy evaluation of the right operand**.

## **8. Practical senior-level examples**

**Example A: API fallback**

```javascript
const response = {
  data: null,
};

const users = response.data || [];

console.log(users); // []
```

**Example B: Preserve valid zero**

```javascript
const settings = {
  retryCount: 0,
};

const retryCount = settings.retryCount ?? 3;

console.log(retryCount); // 0
```

**Example C: Guard an expensive operation**

```javascript
const isAuthorized = true;

isAuthorized && generateReport();
```

**Example D: Safe nested API response**

```javascript
const response = {
  data: {
    user: null,
  },
};

const userName = response?.data?.user?.name ?? "Guest";

console.log(userName); // Guest
```

**Example E: Avoid unnecessary API calls**

```javascript
const shouldFetch = true;

shouldFetch && fetch("/api/users");
```

For real applications, also handle the returned Promise and cancellation where appropriate.

## **9. Important interview traps**

Try predicting each result before expanding the answers.

**JavaScript short-circuit quiz**

0/8 answered

**1. What is the output?**

console.log(0 || 100);

100

undefined

true

false

**2. What is the output?**

console.log(0 ?? 100);

0

undefined

true

false

**3. What is the output?**

console.log("Hello" && 0 && "React");

0

undefined

true

false

**4. What is the output?**

console.log(null || undefined || "Default");

Default

undefined

true

false

**5. What is the output?**

console.log(Boolean([]), Boolean({}));

true true

undefined

true

false

**6. What does React render?**

{items.length && \<List />}

0 when items.length is zero

undefined

true

false

**7. What is the output?**

console.log(false && doSomething());

false; doSomething is not called

undefined

true

false

**8. What is the output?**

console.log("" ?? "Guest");

"" (empty string)

undefined

true

false

Reset quiz

## **10. Senior interview follow-up questions**

1. Difference between `||` and `??`?
2. Why does React render `0` with `count && <Component />`?
3. Does `&&` always return a Boolean?
4. What is the difference between `if` and `&&`?
5. Does optional chaining prevent all TypeErrors?
6. Why can't you mix `??` with `&&` or `||` without parentheses?
7. How would you safely provide defaults for API configuration?
8. Can short-circuiting prevent an asynchronous function from executing?
9. What happens when the first operand is a function call?
10. How can short-circuiting accidentally skip required side effects?

**One extra syntax rule:**

This is invalid JavaScript:

```javascript
const result = a ?? b || c;
```

Use explicit parentheses:

```javascript
const result = (a ?? b) || c;
```

This makes the intended precedence clear.

## **Key takeaways**

- `&&`: first falsy value, otherwise last value.
- `||`: first truthy value, otherwise last value.
- `??`: fallback only for `null` and `undefined`.
- `?.`: safely access potentially missing nested properties.
- Short-circuiting skips evaluation of the unnecessary right operand.
- In React, avoid `{count && ...}` when `count` can be zero.

The next useful exercise is implementing **10 real-world JavaScript short-circuiting scenarios** involving API responses, React conditional rendering, configuration defaults, authorization checks, and asynchronous functions.

# **10 Real-World JavaScript Short-Circuiting Exercises**

These are designed for senior JavaScript and React interviews. Each scenario includes the problem, implementation, expected behavior, and interview reasoning.

## **1. API response fallback**

**Scenario:** An API sometimes returns `null`, `undefined`, or an empty array. Your component must always receive an array.

```javascript
function getUsers(response) {
  return response?.data?.users ?? [];
}

console.log(getUsers({ data: { users: null } })); // []
console.log(getUsers({ data: { users: [] } })); // []
console.log(getUsers({ data: { users: ["A"] } })); // ["A"]
console.log(getUsers(null)); // []
```

**Interview question:** Why use `??` instead of `||`?

Because `??` preserves valid falsy values, such as `0`, `false`, and `""`.

## **2. React zero-rendering bug**

**Scenario:** Display a notification message only when notifications exist.

Incorrect:

```typescript
function Notification({ count }: { count: number }) {
  return <div>{count && <p>New notifications</p>}</div>;
}
```

Correct:

```typescript
function Notification({ count }: { count: number }) {
  return (
    <div>
      {count > 0 && <p>New notifications</p>}
    </div>
  );
}
```

**Interview question:** Why does React render zero?

Because `&&` returns the original falsy operand (`0`), not necessarily a Boolean.

## **3. Configuration defaults**

**Scenario:** Your application supports configurable retry counts. Zero means no retries.

Incorrect:

```javascript
const config = { retries: 0 };

const retries = config.retries || 3;

console.log(retries); // 3 (incorrect)
```

Correct:

```javascript
const retries = config.retries ?? 3;

console.log(retries); // 0
```

**Interview question:** When should you use `||`?

When every falsy value should trigger the fallback.

## **4. Authorization guard**

**Scenario:** Only authenticated users should execute a protected operation.

```javascript
function accessDashboard(user) {
  return user?.isAuthenticated && user?.role === "admin"
    ? "Access granted"
    : "Access denied";
}

console.log(
  accessDashboard({
    isAuthenticated: true,
    role: "admin",
  }),
); // Access granted
```

**Senior-level consideration:** Client-side checks only control the UI. The backend must independently verify authorization before returning protected data.

## **5. Avoid unnecessary function execution**

**Scenario:** Generate a report only if the user has permission.

```javascript
function generateReport() {
  console.log("Generating report...");
  return "Report ready";
}

const hasPermission = false;

const result = hasPermission && generateReport();

console.log(result); // false
```

`generateReport()` never executes.

**Interview question:** Does `&&` return `true` or `false`?

Not necessarily. It returns one of its original operands.

## **6. Safely access nested API properties**

**Scenario:** The API response may not contain an address.

```javascript
const response = {
  data: {
    user: {
      profile: null,
    },
  },
};

const city = response?.data?.user?.profile?.address?.city ?? "Unknown";

console.log(city); // Unknown
```

**Interview question:** Difference between `&&` chaining and optional chaining?

Optional chaining is more concise and specifically handles `null` and `undefined` during property access.

## **7. Execute a fallback API operation**

**Scenario:** Use cached data when the primary API call fails.

```javascript
async function loadUsers() {
  try {
    return await fetchUsersFromServer();
  } catch {
    return getCachedUsers();
  }
}
```

A short-circuiting variant:

```javascript
const users =
  (await fetchUsersFromServer().catch(() => null)) ?? getCachedUsers();
```

**Important:** `??` here checks the resolved value. It does not catch Promise rejections by itself.

## **8. Conditional event handling**

**Scenario:** A button should execute a callback only when one is supplied.

```javascript
function handleClick(callback) {
  callback?.();
}

handleClick(() => console.log("Clicked"));
handleClick(undefined);
```

This uses optional chaining on a function call.

**Interview question:** What if `callback` is a string?

It throws a `TypeError`, because optional chaining doesn't verify that a non-nullish value is callable.

A safer check:

```javascript
if (typeof callback === "function") {
  callback();
}
```

## **9. Search input fallback**

**Scenario:** An empty search query should use the default search term.

```javascript
function searchProducts(query) {
  const searchTerm = query?.trim() || "All products";

  console.log(searchTerm);
}

searchProducts(" React "); // React
searchProducts(""); // All products
searchProducts(null); // All products
```

Notice that `.trim()` is called before applying the fallback.

## **10. Prevent duplicate asynchronous actions**

**Scenario:** Prevent a user from submitting a request while another request is already running.

```javascript
let isSubmitting = false;

async function submitOrder(order) {
  if (isSubmitting) return;

  isSubmitting = true;

  try {
    await saveOrder(order);
  } finally {
    isSubmitting = false;
  }
}
```

Short-circuiting can also be used:

```javascript
async function submitOrder(order) {
  return isSubmitting || performSubmission(order);
}
```

However, this second version is incomplete unless `performSubmission` synchronously sets the lock before its first `await`. Also, it returns different types depending on the lock state.

For production code, prefer the explicit guard.

**Senior-level consideration:** A frontend lock does not guarantee exactly-once processing. The backend should also use idempotency keys for important operations.

## **11. Interview challenge: predict the output**

**Output prediction**

0/8 attempted

**Question 1**

console.log(5 && 10 && 0 && 20);

5

10

0

20

**Question 2**

console.log(null || undefined || false || "React");

null

false

undefined

React

**Question 3**

console.log(0 ?? false ?? 10);

0

false

10

undefined

**Question 4**

console.log("" || 0 || null || "JS");

""

0

null

JS

**Question 5**

console.log(Boolean([]) && "Hello");

true

false

[]

Hello

**Question 6**

console.log(false && console.log("A"));

A

false

undefined

true

**Question 7**

console.log(undefined?.name ?? "Guest");

undefined

null

Guest

TypeError

**Question 8**

console.log(10 || 20 && 30);

10

20

30

true

Reset questions

## **12. Implementation practice checklist**

**Practice progress**

# **0%**

Implement API fallback using ??

Fix React count && rendering bug

Build configuration defaults with || and ??

Implement optional chaining for nested API responses

Build authorization UI guard

Implement conditional function execution

Build search fallback logic

Implement optional callback invocation

Build duplicate submission protection

Explain operator precedence and evaluation order

**Senior interview takeaway:** Short-circuiting is more than concise syntax. Understand its return values, evaluation order, side effects, and failure behavior. These details matter when building reliable React applications and Node.js services.

# **JavaScript Short-Circuiting – Complete Implementation of All 10 Exercises**

Let's implement all 10 exercises with **React + TypeScript**, practical examples, edge cases, and senior-level interview explanations.

We will use one small project structure rather than disconnected snippets.

## **Project structure**

```plaintext
src/
├── components/
│   ├── Notification.tsx
│   ├── ProtectedRoute.tsx
│   └── SearchBox.tsx
├── services/
│   ├── userService.ts
│   └── orderService.ts
├── utils/
│   ├── config.ts
│   └── callbacks.ts
├── App.tsx
└── main.tsx
```

## **1. Implement API fallback using&#x20;**`??`

**Scenario:** Fetch users from an API. If the API returns `null` or `undefined`, use cached data.

`src/services/userService.ts`

```typescript
interface User {
  id: number;
  name: string;
}

interface ApiResponse {
  data?: {
    users?: User[] | null;
  } | null;
}

const cachedUsers: User[] = [
  { id: 1, name: "John" },
  { id: 2, name: "Sarah" },
];

async function fetchUsers(): Promise<ApiResponse> {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}

export async function getUsers(): Promise<User[]> {
  try {
    const response = await fetchUsers();

    return response?.data?.users ?? cachedUsers;
  } catch (error) {
    console.error("API failed:", error);

    return cachedUsers;
  }
}
```

**Important distinction:**

| API result  | `?? cachedUsers` |
| ----------- | ---------------- |
| `undefined` | Cached users     |
| `null`      | Cached users     |
| `[]`        | Empty array      |
| `[user1]`   | API users        |

Why preserve an empty array? An empty array may be a valid response meaning there are no users.

**Interview follow-up:** What if the API returns an empty array but you want to use cached users instead?

```typescript
return response?.data?.users?.length ? response.data.users : cachedUsers;
```

That is a different business rule from nullish fallback.

## **2. Fix React&#x20;**`count &&`**&#x20;rendering bug**

**Scenario:** Display notifications only when the count is greater than zero.

`src/components/Notification.tsx`

```typescript
interface NotificationProps {
  count: number;
}

export function Notification({ count }: NotificationProps) {
  return (
    <section>
      <h2>Notifications</h2>

      {/* Correct condition */}
      {count > 0 && (
        <p>You have {count} new notifications.</p>
      )}

      {count === 0 && <p>No new notifications.</p>}
    </section>
  );
}
```

Incorrect implementation:

```typescript
{count && <p>New notifications</p>}
```

When `count` is zero, JavaScript returns `0` from the expression. React can render that number.

Correct alternatives:

```typescript
{count > 0 && <p>New notifications</p>}

{Boolean(count) && <p>New notifications</p>}

{count ? <p>New notifications</p> : null}
```

**Senior interview point:** Prefer explicit business conditions such as `count > 0` because they communicate intent and avoid accidental rendering.

## **3. Build configuration defaults with&#x20;**`||`**&#x20;and&#x20;**`??`

**Scenario:** Your application receives configuration from a server.

`src/utils/config.ts`

```typescript
interface AppConfig {
  retries?: number | null;
  pageSize?: number | null;
  debug?: boolean | null;
  theme?: string | null;
}

const serverConfig: AppConfig = {
  retries: 0,
  pageSize: null,
  debug: false,
  theme: "",
};

export const config = {
  // Zero is valid: preserve it.
  retries: serverConfig.retries ?? 3,

  // Null means use default.
  pageSize: serverConfig.pageSize ?? 20,

  // False is a valid setting: preserve it.
  debug: serverConfig.debug ?? true,

  // Empty string should use default here.
  theme: serverConfig.theme || "light",
};

console.log(config);
```

Expected result:

```javascript
{
  retries: 0,
  pageSize: 20,
  debug: false,
  theme: "light"
}
```

**Comparison**

\| Value | `value || default` | `value ?? default` |\
\|---|---|---|\
\| `0` | Default | 0 |\
\| `false` | Default | false |\
\| `""` | Default | "" |\
\| `null` | Default | Default |\
\| `undefined` | Default | Default |

Senior-level rule:

- Use `||` when every falsy value should trigger a fallback.
- Use `??` when only `null` and `undefined` should trigger a fallback.

## **4. Implement optional chaining for nested API responses**

**Scenario:** An API response has optional nested profile and address properties.

```typescript
interface UserResponse {
  data?: {
    user?: {
      name?: string;
      profile?: {
        address?: {
          city?: string;
          country?: string;
        } | null;
      } | null;
    } | null;
  } | null;
}

function getUserDetails(response: UserResponse) {
  return {
    name: response?.data?.user?.name ?? "Guest",

    city: response?.data?.user?.profile?.address?.city ?? "Unknown",

    country: response?.data?.user?.profile?.address?.country ?? "Unknown",
  };
}
```

Usage:

```typescript
const response: UserResponse = {
  data: {
    user: {
      name: "Alex",
      profile: null,
    },
  },
};

console.log(getUserDetails(response));
```

Output:

```javascript
{
  name: "Alex",
  city: "Unknown",
  country: "Unknown"
}
```

**Important edge case:**

Optional chaining does not validate data types.

```javascript
const response = {
  data: {
    user: {
      profile: "invalid",
    },
  },
};

console.log(response?.data?.user?.profile?.address?.city);
// undefined
```

For untrusted API responses, use runtime schema validation (for example, Zod) before relying on their structure.

## **5. Build authorization UI guard**

**Scenario:** Only authenticated administrators should see the admin dashboard.

`src/components/ProtectedRoute.tsx`

```typescript
import { Navigate, Outlet } from "react-router-dom";

interface User {
  id: number;
  role: "admin" | "user";
  isAuthenticated: boolean;
}

interface ProtectedRouteProps {
  user: User | null;
  requiredRole?: User["role"];
}

export function ProtectedRoute({
  user,
  requiredRole
}: ProtectedRouteProps) {
  if (!user?.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
```

Router setup:

```typescript
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { ProtectedRoute } from "./components/ProtectedRoute";

function App() {
  const user = {
    id: 1,
    role: "admin" as const,
    isAuthenticated: true
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<h1>Login</h1>} />
        <Route path="/unauthorized" element={<h1>Unauthorized</h1>} />

        <Route element={<ProtectedRoute user={user} />}>
          <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        </Route>

        <Route
          element={
            <ProtectedRoute
              user={user}
              requiredRole="admin"
            />
          }
        >
          <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

**Senior interview considerations:**

1. What if authentication is still loading? Render a loading state rather than redirecting immediately.
2. What if the token expires? Refresh or reauthenticate according to the application's auth design.
3. What if someone directly calls the admin API? The backend must reject unauthorized requests.

A React route guard is a UI convenience, not a security boundary.

## **6. Implement conditional function execution**

**Scenario:** Execute expensive report generation only when permission is granted.

```typescript
function generateReport(): string {
  console.log("Generating report...");

  return "Report generated";
}

function downloadReport(hasPermission: boolean) {
  const result = hasPermission && generateReport();

  return result;
}

console.log(downloadReport(false));
// false

console.log(downloadReport(true));
// Report generated
```

The function executes only when `hasPermission` is truthy.

A more readable production version:

```typescript
function downloadReport(hasPermission: boolean) {
  if (!hasPermission) {
    return;
  }

  return generateReport();
}
```

**Interview point:** Short-circuiting can control side effects, but explicit `if` statements are often easier to debug when the logic becomes complex.

## **7. Build search fallback logic**

**Scenario:** Search products. If the user enters an empty or whitespace-only string, display all products.

`src/components/SearchBox.tsx`

```typescript
import { useMemo, useState } from "react";

const products = [
  "React",
  "Angular",
  "Vue",
  "JavaScript",
  "TypeScript"
];

export function SearchBox() {
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim();

    return searchTerm
      ? products.filter(product =>
          product.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : products;
  }, [query]);

  return (
    <section>
      <input
        value={query}
        onChange={event => setQuery(event.target.value)}
        placeholder="Search products..."
      />

      <ul>
        {filteredProducts.map(product => (
          <li key={product}>{product}</li>
        ))}
      </ul>
    </section>
  );
}
```

Alternative fallback:

```typescript
const searchTerm = query.trim() || "All products";
```

But don't use `"All products"` as an actual filter string unless that is your intended search behavior. Returning the full list explicitly is clearer.

**Senior interview follow-ups:**

- How would you debounce the search?
- How would you cancel stale API requests?
- How would you handle `react` and `redux` responses arriving out of order?
- When would you use `useDeferredValue` or `useTransition`?

## **8. Implement optional callback invocation**

**Scenario:** A reusable component accepts an optional callback.

`src/utils/callbacks.ts`

```typescript
type Callback = (message: string) => void;

export function executeCallback(callback?: Callback) {
  callback?.("Operation completed");
}
```

Usage:

```typescript
executeCallback((message) => {
  console.log(message);
});

executeCallback();
```

Output:

```plaintext
Operation completed
```

Important distinction:

```javascript
callback?.();
```

This checks whether the callback is nullish.

It does not verify that the value is actually a function.

For an untrusted value:

```typescript
function safeExecute(callback: unknown) {
  if (typeof callback === "function") {
    callback();
  }
}
```

## **9. Build duplicate submission protection**

**Scenario:** Prevent duplicate order submissions when a user clicks the submit button repeatedly.

`src/services/orderService.ts`

```typescript
interface Order {
  productId: number;
  quantity: number;
}

let isSubmitting = false;

async function saveOrder(order: Order) {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });

  if (!response.ok) {
    throw new Error("Order submission failed");
  }

  return response.json();
}

export async function submitOrder(order: Order) {
  if (isSubmitting) {
    return;
  }

  isSubmitting = true;

  try {
    return await saveOrder(order);
  } finally {
    isSubmitting = false;
  }
}
```

React component:

```typescript
import { useState } from "react";

export function OrderForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit() {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          productId: 101,
          quantity: 1
        })
      });

      if (!response.ok) {
        throw new Error("Order failed");
      }

      setMessage("Order submitted successfully");
    } catch {
      setMessage("Unable to submit order");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section>
      <button
        disabled={isSubmitting}
        onClick={handleSubmit}
      >
        {isSubmitting ? "Submitting..." : "Submit Order"}
      </button>

      <p>{message}</p>
    </section>
  );
}
```

**Important React edge case:** A state update does not immediately change the value captured by the current event handler. For protection against two rapid invocations before React rerenders, use a ref as the synchronous lock.

Improved handler:

```typescript
import { useRef, useState } from "react";

const submittingRef = useRef(false);

async function handleSubmit() {
  if (submittingRef.current) return;

  submittingRef.current = true;
  setIsSubmitting(true);

  try {
    await saveOrder({
      productId: 101,
      quantity: 1,
    });
  } finally {
    submittingRef.current = false;
    setIsSubmitting(false);
  }
}
```

For real payment or order systems, also implement backend idempotency keys. A frontend lock cannot prevent duplicate requests from another tab, device, or network retry.

## **10. Explain operator precedence and evaluation order**

This is particularly important in senior JavaScript interviews.

### **A. Operator precedence**

```javascript
console.log(10 || (20 && 30));
```

Output:

```javascript
10;
```

Why?

`&&` has higher precedence than `||`.

Equivalent expression:

```javascript
console.log(10 || (20 && 30));
```

Evaluation:

1. `20 && 30` returns `30`.
2. `10 || 30` returns `10`.

### **B. Left-to-right evaluation**

```javascript
console.log("A" || "B" || "C");
```

Output:

```javascript
"A";
```

JavaScript stops evaluating once it finds the first truthy operand.

### **C. Short-circuiting skips function calls**

```javascript
function first() {
  console.log("First");
  return false;
}

function second() {
  console.log("Second");
  return true;
}

console.log(first() && second());
```

Output:

```plaintext
First
false
```

`second()` is never executed.

### **D.&#x20;**`??`**&#x20;cannot be mixed directly with&#x20;**`||`**&#x20;or&#x20;**`&&`

Invalid:

```javascript
const result = a ?? b || c;
```

Valid:

```javascript
const result = (a ?? b) || c;

const another = a ?? (b || c);
```

Parentheses make the intended grouping explicit.

### **E. Operator precedence reference**

\| Operator | Relative precedence |\
\|---|---|\
\| `?.` | High |\
\| `&&` | Higher than `||` |\
\| `||` | Lower than `&&` |\
\| `??` | Same precedence level as `||` |\
\| `?:` | Lower than logical operators |\
\| `=` | Very low |

Remember: precedence determines grouping; short-circuiting determines whether the right-hand expression is evaluated.

# **Final interview revision**

\| # | Concept | Main lesson |\
\|---|---|---|\
\| 1 | API fallback | `??` preserves empty arrays |\
\| 2 | React rendering | `0 && JSX` can render zero |\
\| 3 | Configuration | `||` vs `??` |\
\| 4 | Nested API | Optional chaining |\
\| 5 | Authorization | UI guard vs backend security |\
\| 6 | Conditional execution | Short-circuit side effects |\
\| 7 | Search | Trim and fallback |\
\| 8 | Callback | `callback?.()` |\
\| 9 | Duplicate submission | Ref lock + backend idempotency |\
\| 10 | Precedence | Grouping and evaluation order |

## **Senior-level challenge questions**

Try explaining these without running the code first:

```javascript
// 1
console.log(0 || 10 && 20);

// 2
console.log(null ?? 0 || 100);

// 3
console.log(false && true || "React");

// 4
console.log([] || {} && "JavaScript");

// 5
let count = 0;
const result = count++ && count++;
console.log(result, count);
```

Expected outputs:

1. `20`
2. SyntaxError — mixing `??` and `||` requires parentheses.
3. `"React"`
4. `[]`
5. `0 1`

**Key takeaway:** Master the difference between the value an operator returns, the order in which expressions are evaluated, and the side effects that may be skipped. That is the real senior-level understanding of JavaScript short-circuiting.
