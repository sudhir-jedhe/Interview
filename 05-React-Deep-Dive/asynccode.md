**1. Synchronous vs Asynchronous Functions**

* **Synchronous:** Code executes line-by-line in sequential order. The next line is blocked until the current operation finishes (Blocking execution).
* **Asynchronous:** Time-consuming operations (such as API calls, File I/O) run in the background. This keeps the main thread unblocked and allows subsequent code to execute immediately (Non-blocking execution).

---

**2. Callback Functions in Asynchronous Operations**

* **What is a Callback:** A function passed into another function as an argument, intended to be executed after a specific operation is completed.
* **Usage:** Used in asynchronous operations like `setTimeout` or event listeners to process the result once the background task finishes.

---

**3. Promises vs Callbacks (Pros & Cons)**

| Approach     | Pros                             | Cons |
| ------------ | -------------------------------- | ---- |
| **Promises** | • Eliminates "Callback Hell"<br> |

<br>• Improves code readability via `.then()` chaining<br>

<br>• Centralized error handling (`.catch()`) | • Steeper conceptual learning curve<br>

<br>• Requires polyfills for legacy browsers |
| **Callbacks** | • Lightweight and straightforward<br>

<br>• Simple solution for basic event handling | • Deep nesting leads to the "Pyramid of Doom"<br>

<br>• Complex, decentralized error handling across multiple steps |

---

**4. Promise States**

* **Pending:** Initial state (operation is ongoing).
* **Fulfilled (Resolved):** Operation completed successfully with a resolved value.
* **Rejected:** Operation failed with an error or reason.

---

**5. Async/Await & Code Simplification**

* **Async/Await:** Syntactic sugar built directly on top of Promises.
* **Simplification:** Allows asynchronous code to be read and written like synchronous code. Replaces nested `.then()` chaining with direct `await` expressions and standardizes error handling using `try...catch` blocks.

---

**6. Promise.all vs Promise.allSettled**

* **`Promise.all`:** Waits for all input promises to fulfill. If **any single promise rejects**, the entire collection immediately rejects (Fail-fast behavior). Best used when all concurrent operations are mandatory for success.
* **`Promise.allSettled`:** Waits for all promises to settle (whether fulfilled or rejected) and returns an array of objects reflecting the outcome (`{status: 'fulfilled'/'rejected', value/reason}`) for each promise.

---

**7. Microtask Queue**

* The JavaScript Event Loop schedules tasks across two primary queues: the **Macrotask Queue** (e.g., `setTimeout`, `setInterval`) and the **Microtask Queue** (e.g., `Promise.then/catch`, `queueMicrotask`, `MutationObserver`).
* **Priority:** As soon as the call stack empties, the Event Loop drains all pending **Microtasks** before processing any Macrotask.

---

**8. Debouncing vs Throttling**

* **Debouncing:** Delays function execution until a specified period of inactivity has elapsed. If triggered again before the timer expires, the timer resets (e.g., search autocomplete inputs).
* **Throttling:** Limits the execution of a function to at most once per specified time interval, regardless of trigger frequency (e.g., window resizing, infinite scroll listeners).

---

**9. Error Handling in Asynchronous Operations**

* **With Promises:** Appending a `.catch(error => ...)` block at the end of the chain.
* **With Async/Await:** Wrapping asynchronous statements inside a standard `try { ... } catch (error) { ... }` block.

---

**10. Handling Async Data Loading in React**

* **Native Hooks (`useEffect`):** Managing loading, error, and data states with `useState` inside a `useEffect` hook:

```jsx
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  fetchData()
    .then(res => setData(res))
    .catch(err => setError(err))
    .finally(() => setLoading(false));
}, []);

```

* **Modern Data-Fetching Libraries:** Production applications typically rely on dedicated server-state libraries like **TanStack Query (React Query)** or **SWR** for automated caching, background updates, and request deduplication.

---

**11. Testing Asynchronous Code**

* **Testing Libraries (Jest / Vitest):**
* Using `async/await` directly in test suites:

```javascript
test('fetches data correctly', async () => {
  const data = await fetchData();
  expect(data).toBeDefined();
});

```

* Mocking asynchronous calls via `jest.mock()`, `jest.spyOn()`, or API mocking tools like MSW (Mock Service Worker).

*********************

# **JavaScript Asynchronous Programming – Senior React Interview Review**

Your notes cover the essential concepts. For a senior React developer interview, I would strengthen them with a few important corrections and practical scenarios.

The biggest concepts to understand deeply are:

1. JavaScript is single-threaded in the browser's main execution context.
2. Asynchronous operations do not necessarily execute JavaScript in parallel.
3. Promises use the microtask queue.
4. `async/await` does not block the JavaScript thread.
5. `Promise.all()` does not cancel other operations when one fails.
6. React effects need proper cleanup and protection against stale responses.

## **1. Synchronous vs asynchronous JavaScript**

Your explanation is broadly correct, but there is one important distinction.

**Synchronous execution:**

```javascript
console.log("A");
console.log("B");
console.log("C");
```

Output:

```plaintext
A
B
C
```

Each statement executes before the next one.

**Asynchronous execution:**

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 1000);

console.log("C");
```

Output:

```plaintext
A
C
B
```

The timer callback executes later, after the current synchronous code finishes.

**How asynchronous JavaScript works**

**Call Stack**

Executes JavaScript code

**Web APIs**

Timers, browser I/O

**Promise jobs**

Microtasks

**Event Loop**

Schedules callbacks when execution can continue

**Senior-level distinction:** Asynchronous work may be performed by browser APIs, the operating system or other runtime facilities. It does not mean JavaScript itself is automatically running on another thread.

## **2. Callback functions**

A callback is a function passed as an argument to another function.

```javascript
function getUser(callback) {
  setTimeout(() => {
    callback({ id: 1, name: "John" });
  }, 1000);
}

getUser((user) => {
  console.log(user.name);
});
```

### **Callback Hell**

```javascript
getUser((user) => {
  getOrders(user.id, (orders) => {
    getPayments(orders[0].id, (payment) => {
      console.log(payment);
    });
  });
});
```

Problems:

* Deep nesting.
* Difficult error handling.
* Difficult code maintenance.
* Difficult testing.

Promises and `async/await` provide cleaner ways to compose asynchronous operations.

## **3. Promises**

A Promise represents the eventual completion or failure of an asynchronous operation.

```javascript
const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Data received");
  } else {
    reject(new Error("Request failed"));
  }
});

promise
  .then((result) => console.log(result))
  .catch((error) => console.error(error))
  .finally(() => console.log("Completed"));
```

### **Three Promise states**

**Pending**

Initial state

Fulfilled

Operation succeeded

Rejected

Operation failed

Important interview point: A Promise can settle only once. Once fulfilled or rejected, its state cannot change.

## **4. Async/Await**

`async/await` is syntax built on top of Promises.

```javascript
async function getUser() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
```

Important points:

* An `async` function always returns a Promise.
* `await` pauses the execution of the surrounding async function until the Promise settles.
* It does not block the entire JavaScript thread.
* Errors from awaited rejected Promises can be handled with `try/catch`.
* An unhandled rejection can still occur if the caller does not handle the returned Promise.

## **5. Promise.all vs Promise.allSettled vs Promise.race vs Promise.any**

Your notes include the first two. Senior interviews often cover all four.

| Method                 | Behavior                                | Typical use                        |
| ---------------------- | --------------------------------------- | ---------------------------------- |
| `Promise.all()`        | Rejects when the first input rejects    | All operations are required        |
| `Promise.allSettled()` | Waits for every input to settle         | Independent operations             |
| `Promise.race()`       | Settles with the first settled input    | Timeout or first-result strategies |
| `Promise.any()`        | Fulfills with the first fulfilled input | Multiple alternative services      |

### **Promise.all example**

```javascript
const [users, products, orders] = await Promise.all([
  fetchUsers(),
  fetchProducts(),
  fetchOrders(),
]);
```

All three operations start without waiting for each other.

If one rejects, the combined Promise rejects, but the other operations continue unless explicitly cancelled.

### **Promise.allSettled example**

```javascript
const results = await Promise.allSettled([
  fetchUsers(),
  fetchProducts(),
  fetchOrders(),
]);

results.forEach((result) => {
  if (result.status === "fulfilled") {
    console.log(result.value);
  } else {
    console.error(result.reason);
  }
});
```

Useful when a dashboard has independent widgets. One failed widget should not necessarily prevent the others from displaying.

## **6. Event loop – Microtasks vs Macrotasks**

This is one of the most frequently asked JavaScript interview topics.

Consider:

```javascript
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

Promise.resolve().then(() => {
  console.log("3");
});

queueMicrotask(() => {
  console.log("4");
});

console.log("5");
```

Expected output

```plaintext
1
5
3
4
2
```

Why?

1. Synchronous code executes first: `1`, `5`.
2. Promise callbacks enter the microtask queue.
3. `queueMicrotask` also enters the microtask queue.
4. Microtasks execute before the next timer task.
5. The `setTimeout` callback executes afterward.

**Important correction:** The event loop is more detailed than simply two queues. Browsers use task queues and microtask checkpoints, with rendering opportunities between tasks. Microtasks are drained until the queue is empty, including microtasks added by other microtasks.

## **7. Debouncing vs throttling**

[Debounce and Throttle design patterns explained in Javascript - DEV Community](https://images.openai.com/static-rsc-4/joXDz06rALc1zsYnroItCI7tT62KE6xtkLLJg2BAME5D2OKJznf1r9pB318hH95fH9AEMEdHKLejJbXfcIBjBC7zBkWvumaVzMTWSDg3ONHhE2nznhJ-mVPrWNIA1rsYX1Rx8LUvUYm9j7cuGWQCNiB4Epnd5AbMaPN-zhBGkEU?purpose=inline)

**Debouncing**

Executes after activity stops for a specified duration.

[Debouncing and Throttling in Javascript | by ArhamChowdhury | Medium](https://images.openai.com/static-rsc-4/T1PCuWzqWjqkgumJ9Omdr1xJzO6pO_Hq4PU5gUqlN2rY2JyIyxVU9qe3MHTfwtyASnsf5w0MCgYqB4ocXFgYNDhldZFJkMTRySSr0RJKByLT72bMAffRiP5Jw_tXa6v9NMbh5jJKFbXM4U7zyErm5ITwrKcQKKF9DnFt9J7gpe0?purpose=inline)

**Throttling**

Limits how frequently a function executes.

### **Debounce implementation**

```javascript
function debounce(callback, delay) {
  let timer;

  return (...args) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}
```

Use cases:

* Search autocomplete.
* Form validation.
* Saving draft changes after typing.

### **Throttle implementation**

```javascript
function throttle(callback, delay) {
  let lastExecution = 0;

  return (...args) => {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;
      callback(...args);
    }
  };
}
```

Use cases:

* Scroll handlers.
* Resize handlers.
* Frequent pointer movement.

These are basic implementations. Production versions may also need trailing execution, leading execution and cancellation support.

## **8. Error handling in asynchronous operations**

### **Promise approach**

```javascript
fetchUsers()
  .then((users) => {
    console.log(users);
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    console.log("Request completed");
  });
```

### **Async/await approach**

```javascript
async function loadUsers() {
  try {
    const users = await fetchUsers();
    console.log(users);
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Request completed");
  }
}
```

A senior developer should also understand that:

* `finally()` runs after fulfillment or rejection.
* Catching an error and not rethrowing it means the function may resolve instead of reject.
* `fetch()` does not reject for HTTP 404 or 500 by itself.
* `Promise.all()` rejection does not cancel other requests.
* Cancellation needs explicit support, such as `AbortController`.

## **9. Asynchronous data loading in React**

Your original example is missing a few important protections.

Potential issues:

* No request cancellation.
* No empty-state handling.
* No protection from stale requests.
* No Strict Mode development behavior explanation.

A stronger example:

```typescript

import { useEffect, useState } from "react";

function Users() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError("Unable to load users");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (data.length === 0) return <p>No users found.</p>;

  return (
    <ul>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

```

For larger applications, TanStack Query or SWR can manage server-state caching, retries, background refetching and request deduplication.

## **10. Testing asynchronous code**

Your notes are correct, but the test should also verify expected behavior.

Example using Vitest:

```javascript
import { describe, it, expect, vi } from "vitest";

describe("fetchData", () => {
  it("returns fetched data", async () => {
    const mockData = { id: 1, name: "John" };

    const fetchMock = vi.fn().mockResolvedValue(mockData);

    const result = await fetchMock();

    expect(result).toEqual(mockData);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
```

For real API integration tests, MSW is useful because it intercepts network requests and provides controlled responses.

For React components, test:

* Loading state.
* Successful response.
* Empty response.
* API failure.
* Request cancellation.
* Component behavior when responses arrive out of order.

# **11. Senior-level interview scenarios**

These are particularly important because they test whether you understand asynchronous execution rather than simply memorizing definitions.

**Async JavaScript interview quiz**

10/10 revealed

**Q1. What happens if you call an async function without await?**

It immediately returns a Promise. The caller continues executing without waiting for the Promise to settle.

**Q2. Does await block the JavaScript main thread?**

No. It suspends the current async function and resumes it later through Promise scheduling.

**Q3. What happens when Promise.all has one rejected Promise?**

The combined Promise rejects, but the remaining operations continue unless explicitly cancelled.

**Q4. Can a Promise execute twice?**

A Promise can settle only once. Its executor runs synchronously when the Promise is constructed.

**Q5. What happens if you throw an error inside an async function?**

The async function's returned Promise rejects with that error.

**Q6. Why does Promise.then execute before setTimeout with zero delay?**

Promise callbacks are microtasks, which run at the microtask checkpoint before the next timer task.

**Q7. How do you avoid stale API responses in React?**

Cancel outdated requests and/or use request identity checks so only the latest request can update the UI.

**Q8. Can setTimeout(callback, 0) execute immediately?**

No. It schedules a timer task, which runs after the current stack and pending microtasks, subject to scheduling.

**Q9. What happens if a microtask schedules another microtask?**

The newly scheduled microtask is also processed before the event loop moves to the next task.

**Q10. Why can excessive microtasks affect UI responsiveness?**

The microtask queue is drained before the browser gets a rendering opportunity, so continuous microtask creation can delay rendering.

Hide all answers

## **12. Final senior interview answer**

> JavaScript is single-threaded in its main browser execution context, but supports asynchronous operations through the event loop, browser APIs and Promise scheduling.
>
> I use callbacks for simple event-driven operations, Promises for composing asynchronous tasks, and async/await for readable asynchronous workflows.
>
> I understand the difference between microtasks and macrotasks, and use Promise.all or Promise.allSettled depending on whether operations are dependent or independent.
>
> In React applications, I handle asynchronous requests with proper loading and error states, request cancellation, race-condition prevention and cleanup. For larger applications, I prefer server-state libraries such as TanStack Query to manage caching and synchronization.

**My recommendation:** Practise the event-loop output questions, Promise combinators, async error propagation and React request-cancellation scenarios especially well. These topics frequently distinguish basic JavaScript knowledge from senior-level understanding.
