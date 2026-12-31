***How does key work when resetting component state on purpose?.md***

React binds component state to a specific **Fiber node at a specific position in the tree with a specific `key**`. When a component's `key` prop changes between renders, React treats it as an entirely new entity rather than an update to the existing one.

---

**The Mechanism Under the Hood**

1. **Identity Invalidation:** During reconciliation, React matches elements by `type` and `key`. When the `key` changes (e.g., from `"user-101"` to `"user-102"`), React concludes that the old component no longer exists.
2. **Unmount & Cleanup:** React unmounts the old Fiber instance, executing all cleanup functions (e.g., `useEffect` cleanups, timer cancellations).
3. **Destruction of Local State:** All local state hooks (`useState`, `useReducer`, `useRef`) bound to the old Fiber are wiped out.
4. **Mount as Fresh Instance:** React creates a brand-new Fiber instance and DOM node, initializing `useState` with its original initial values.

---

**Common Use Cases & Patterns**

* **Switching Between Profiles / Entities**
If a detail view maintains draft input text, switching between items without changing `key` would leave the previous user's draft in the inputs. Adding a dynamic `key` resets the form instantly:

```jsx
// ✅ Clean: State resets automatically when userId changes
<UserProfileForm key={user.id} userId={user.id} />

```

* **Resetting a Multistep Form or Game**
Instead of writing manual reset functions that set 10 different state variables back to defaults:

```jsx
function App() {
  const [formId, setFormId] = useState(0);

  const handleReset = () => setFormId(prev => prev + 1);

  return (
    <>
      <button onClick={handleReset}>Start Over</button>
      <ComplexForm key={formId} />
    </>
  );
}

```

---

**Key Resetting vs. `useEffect` State Syncing**

| Approach                                                       | Mechanics                                                                                      | Trade-offs                                                                                    |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **`key={id}` (Declarative)**                                   | Destroys old instance; mounts new one with fresh state.                                        | Runs in 1 render cycle. Clean, avoids stale closures and flash of previous content.           |
| **`useEffect(() => { setState(newVal) }, [id])` (Imperative)** | Keeps old instance; waits for commit phase, then schedules an extra render to overwrite state. | Causes 2 render passes (potential layout thrash/flicker), prone to bugs with dependent state. |

> **Best Practice:** If all internal state inside a component should be discarded when a specific prop changes, pass that prop as a `key` rather than syncing state inside `useEffect`.

****************************

Your explanation is correct overall. This is an important **senior React interview topic: Resetting component state using&#x20;**`key`.

One important clarification:

React component identity is determined by its **type, key, and position in the parent tree**. A changed key causes React to treat the component as a different instance.

### **Real-world banking scenario**

Imagine a banking dashboard where an administrator switches between customers.

```javascript
function CustomerDashboard() {
  const [customerId, setCustomerId] = useState("101");

  return (
    <>
      <button onClick={() => setCustomerId("102")}>
        Switch Customer
      </button>

      <CustomerDetails key={customerId} customerId={customerId} />
    </>
  );
}

function CustomerDetails({ customerId }) {
  const [tab, setTab] = useState("profile");
  const [draft, setDraft] = useState("");

  return (
    <div>
      <h2>Customer: {customerId}</h2>

      <p>Selected tab: {tab}</p>

      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
    </div>
  );
}
```

**What happens when switching from customer 101 to 102?**

1. `customerId` changes.
2. The `key` changes from `"101"` to `"102"`.
3. React unmounts the previous `CustomerDetails`.
4. Previous local state is discarded.
5. A new `CustomerDetails` instance mounts.
6. `tab` and `draft` return to their initial values.

### **Senior React interview challenge**

**Scenario:**

You have a banking application with a customer form.

```javascript
<CustomerForm key={customerId} customerId={customerId} />
```

Now consider:

1. The user enters some draft information.
2. An API request is running inside `CustomerForm`.
3. The user switches to another customer.
4. The old component unmounts.
5. The previous API request completes after the new component mounts.

**Question:**

Does changing the `key` automatically cancel the previous API request?

How would you prevent the old API response from updating the new customer's data?

This tests your understanding of React reconciliation, component lifecycle, cleanup, and asynchronous race conditions.

**No. Changing the&#x20;**`key`**&#x20;does NOT automatically cancel an API request.**

Changing the key tells React to treat the component as a new instance.

For example:

```javascript
<CustomerForm key={customerId} customerId={customerId} />
```

When `customerId` changes:

1. React unmounts the old `CustomerForm`.
2. React mounts a new `CustomerForm`.
3. The old component's state is discarded.
4. The previous API request continues running unless explicitly cancelled.
5. Its response may still arrive after the new component mounts.

## **Solution 1: AbortController (Recommended)**

Use `AbortController` to cancel the previous API request when the component unmounts.

```javascript
import { useEffect, useState } from "react";

function CustomerForm({ customerId }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCustomer = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/customers/${customerId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch customer");
        }

        const data = await response.json();

        setCustomer(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCustomer();

    return () => {
      controller.abort();
    };
  }, [customerId]);

  if (loading) return <p>Loading...</p>;

  return <div>{customer?.name}</div>;
}
```

**How does it work?**

* `AbortController` creates a cancellation controller.
* `signal` connects the API request to that controller.
* When the component unmounts, `controller.abort()` cancels the request.
* The old API response cannot update the component through that aborted fetch.

## **Solution 2: Ignore stale API responses**

Another approach is to use a cleanup flag.

```javascript
useEffect(() => {
  let isActive = true;

  const fetchCustomer = async () => {
    try {
      const response = await fetch(
        `/api/customers/${customerId}`
      );

      const data = await response.json();

      if (isActive) {
        setCustomer(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  fetchCustomer();

  return () => {
    isActive = false;
  };
}, [customerId]);
```

Here, the API request continues running, but the old response is ignored after cleanup.

## **Solution 3: Using React Query**

For larger banking applications, a server-state library such as TanStack Query can help manage caching, request lifecycles and stale data.

## **Interview comparison**

| Approach           | Cancels API?                                   | Prevents stale update?           |
| ------------------ | ---------------------------------------------- | -------------------------------- |
| Changing React key | No                                             | No                               |
| AbortController    | Yes, where supported                           | Yes                              |
| Cleanup flag       | No                                             | Yes                              |
| React Query        | Depends on query cancellation and signal usage | Yes, with correct query handling |

## **Senior React Developer – Important follow-up**

**Interviewer:** What if the old API request completes just before the cleanup function executes?

**Answer:** JavaScript executes synchronously between asynchronous callbacks. If the old response has already completed and updated the old component before cleanup, that update belongs to the old component instance. React does not transfer its state into the new keyed instance.

The important protection is to ensure that stale responses cannot overwrite the new customer's data.

Interview takeaway

**Changing a key resets component identity and state, not external asynchronous operations. Use&#x20;**`AbortController`**&#x20;for request cancellation and cleanup logic to prevent stale responses.**
