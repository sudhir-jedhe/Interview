### **Approach 2: HTML **`hidden`** attribute**

```javascript
<div hidden={!show}>
  <UserForm />
</div>
```

### **Comparison**

| Conditional removal              | CSS hiding                        |
| -------------------------------- | --------------------------------- |
| Component unmounts               | Component remains mounted         |
| Local state resets on remount    | Local state is preserved          |
| Effects are cleaned up           | Effects continue running          |
| Less resource usage while hidden | May retain resources while hidden |

**Real-world example:** A tabbed interface where users switch between tabs but expect form values to remain unchanged.

**Important:** CSS hiding does not stop effects, network subscriptions, or timers. If those should pause, handle that separately.

## **Q5. What happens when you switch between two different component types at the same tree position?**

React uses component type, tree position, and keys to determine whether component state can be preserved.

Example:

```javascript
function App() {
  const [role, setRole] = useState("admin");

  return (
    <>
      {role === "admin"
        ? <AdminDashboard />
        : <UserDashboard />
      }

      <button onClick={() => setRole("user")}>
        Switch Role
      </button>
    </>
  );
}
```

When switching from `AdminDashboard` to `UserDashboard`:

1. `AdminDashboard` is unmounted.
2. Its local state is discarded.
3. `UserDashboard` is mounted.
4. Its initial state is created.

Now consider:

```javascript
function App() {
  const [role, setRole] = useState("admin");

  return (
    <>
      <Dashboard role={role} />

      <button onClick={() => setRole("user")}>
        Switch Role
      </button>
    </>
  );
}
```

Here, the component type remains `Dashboard` at the same position.

React can preserve its local state while updating its props.

**Senior-level takeaway:** If two UI variations should share state, consider rendering the same component with different props instead of switching between entirely different component types.

## **Q6. How would you implement loading, error, empty, and success states for an API?**

Consider an e-commerce product listing page.

We need to handle four states:

- Loading: API request is in progress.
- Error: API request failed.
- Empty: API succeeded but returned no products.
- Success: API returned products.

### **Implementation**

```javascript
import { useEffect, useState } from "react";

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/products", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid API response");
        }

        setProducts(data);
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

    fetchProducts();

    return () => controller.abort();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          {product.name}
        </div>
      ))}
    </div>
  );
}

export default ProductPage;
```

### **State flow**

**Loading**

**API response**

**Error**

Request failed

**Empty**

No products

**Success**

Show products

**Senior-level improvements:**

- Handle HTTP errors using `response.ok`.
- Validate API response structure.
- Cancel obsolete requests using `AbortController`.
- Handle retry and pagination.
- Prevent stale responses from overwriting newer results.
- Consider TanStack Query or RTK Query for server-state management.

## **Q7. When would you prefer a **`switch`** statement over nested ternary operators?**

Use `switch` when there are multiple mutually exclusive conditions.

**Nested ternary:**

```javascript
const content = loading
  ? <Loader />
  : error
    ? <Error />
    : empty
      ? <Empty />
      : <ProductList />;
```

This becomes difficult to maintain as conditions grow.

**Using switch:**

```javascript
function renderContent(status) {
  switch (status) {
    case "loading":
      return <Loader />;

    case "error":
      return <Error />;

    case "empty":
      return <Empty />;

    case "success":
      return <ProductList />;

    default:
      return <p>Unknown status</p>;
  }
}
```

An even cleaner approach for larger applications is to use a single status state:

```javascript
const [status, setStatus] = useState("loading");
```

Instead of maintaining multiple Boolean variables such as:

```javascript
isLoading
isError
isEmpty
isSuccess
```

This reduces the possibility of contradictory states, such as `isLoading === true` and `isSuccess === true`.

**Senior-level takeaway:** Model mutually exclusive UI states explicitly rather than maintaining several independent Boolean flags.

## **Q8. How would you implement role-based conditional rendering without compromising security?**

Consider an application with three roles:

- Admin
- Manager
- Employee

We can use a permission-based approach.

```javascript
const permissions = {
  admin: ["view", "edit", "delete"],
  manager: ["view", "edit"],
  employee: ["view"]
};

function ProductActions({ role }) {
  const allowedPermissions = permissions[role] ?? [];

  return (
    <div>
      {allowedPermissions.includes("view") && (
        <button>View</button>
      )}

      {allowedPermissions.includes("edit") && (
        <button>Edit</button>
      )}

      {allowedPermissions.includes("delete") && (
        <button>Delete</button>
      )}
    </div>
  );
}
```

### **Important security distinction**

Frontend conditional rendering is not authorization.

A user can manipulate browser JavaScript, modify application state, or call backend APIs directly.

Therefore:

| Frontend                   | Backend                       |
| -------------------------- | ----------------------------- |
| Hides unauthorized buttons | Validates user permissions    |
| Controls user experience   | Enforces authorization        |
| Improves usability         | Protects sensitive operations |
| Not a security boundary    | Security boundary             |

**Real-world example:** Even if an employee cannot see the Delete button, the backend must reject their DELETE API request.

**Interview takeaway:** Implement role-based UI using permissions, but always enforce authorization on the server.

## **Q9. What is the difference between returning **`null`** from a component and not rendering that component from its parent?**

Consider these two implementations.

**Approach 1: Child returns null**

```javascript
function UserProfile({ isVisible }) {
  if (!isVisible) {
    return null;
  }

  return <h2>User Profile</h2>;
}

function App() {
  return <UserProfile isVisible={false} />;
}
```

**Approach 2: Parent does not render child**

```javascript
function App() {
  const isVisible = false;

  return (
    <div>
      {isVisible && <UserProfile />}
    </div>
  );
}
```

### **Difference**

| Child returns `null`                                     | Parent conditionally excludes child         |
| -------------------------------------------------------- | ------------------------------------------- |
| Child component is still rendered/executed               | Child component is not rendered             |
| Child can evaluate its props and execute component logic | Child component function does not execute   |
| Child remains in the React tree                          | Child is absent from the tree               |
| Its own state can be preserved                           | Its local state is discarded when unmounted |

One important nuance: returning `null` does not mean the component is unmounted. Its Hooks and effects remain associated with the mounted component.

**Senior-level takeaway:** Returning `null` hides the component's output; conditional exclusion from the parent removes the component from the rendered tree.

## **Q10. How do React keys influence state preservation when conditionally rendering lists?**

React uses keys to identify list items across renders.

Consider:

```javascript
function UserList({ users }) {
  return (
    <div>
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
```

Here, `user.id` gives each component a stable identity.

### **Scenario: Removing an item**

Suppose the list contains:

```javascript
[
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 3, name: "C" }
]
```

If user B is removed:

- React identifies A and C using their keys.
- Their component state can be preserved.
- B's component is unmounted.
- B's local state is discarded.

### **What happens when using array indexes as keys?**

```javascript
users.map((user, index) => (
  <UserCard key={index} user={user} />
))
```

Suppose the first user is removed.

The remaining indexes shift:

| Before removal | After removal |
| -------------- | ------------- |
| A → key 0      | B → key 0     |
| B → key 1      | C → key 1     |
| C → key 2      | Removed       |

React may associate existing component state with the wrong user because the keys represent positions rather than stable identities.

This can cause:

- Incorrect input values.
- Unexpected component state.
- Incorrect selection state.
- UI inconsistencies.

### **Best practice**

```javascript
key={user.id}
```

Use stable, unique IDs whenever possible.

**Important:** Keys are scoped to their sibling list. A key does not preserve state if a component is actually removed and later reinserted, or if its component type changes.

# **Final revision sheet**

| Question | Key concept to remember                         |
| -------- | ----------------------------------------------- |
| Q1       | `&&` vs ternary                                 |
| Q2       | JavaScript falsy values and rendering `0`       |
| Q3       | Unmounting discards local state                 |
| Q4       | Keep mounted to preserve state                  |
| Q5       | Component type and position determine identity  |
| Q6       | Loading, error, empty, success states           |
| Q7       | `switch` and explicit state modeling            |
| Q8       | Frontend visibility vs backend authorization    |
| Q9       | Returning `null` vs unmounting                  |
| Q10      | Stable keys preserve correct component identity |

**Most important senior-level interview concept:** Understand the difference between rendering, mounting, unmounting, reconciliation, and DOM updates. Conditional rendering can change all of these behaviors, and understanding their relationship is essential when building complex React applications.
