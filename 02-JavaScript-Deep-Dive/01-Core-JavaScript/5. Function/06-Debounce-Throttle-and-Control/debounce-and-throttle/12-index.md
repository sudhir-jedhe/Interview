// Debouncing is a technique used to control how many times we allow a function
// to be executed over time. When a JavaScript function is debounced
// with a wait time of X milliseconds, it must wait until after X
// milliseconds have elapsed since the debounced function was last called.
// You almost certainly have encountered debouncing in your daily lives
//  before — when entering an elevator. Only after X duration of not
// pressing the "Door open" button (the debounced function not being called)
// will the elevator door actually close (the callback function is executed).

// Implement a debounce function which accepts a callback function
//  and a wait duration. Calling debounce() returns a function
// which has debounced invocations of the callback function following the behavior described above.

Implement a debounce function which accepts a callback function and a wait duration. Calling debounce() returns a function which has debounced invocations of the callback function following the behavior described above.

Here’s a comprehensive implementation of `debounce` and `throttle`, including the examples and the requested `cancel()` and `flush()` methods for `debounce`.

---

### **Debounce Implementation**

```javascript
function debounce(callback, wait) {
  let timeout;

  function debounced(...args) {
    const context = this;

    clearTimeout(timeout);

    timeout = setTimeout(() => {
      callback.apply(context, args);
    }, wait);
  }

  // Cancel method: Clears any pending invocation
  debounced.cancel = function () {
    clearTimeout(timeout);
    timeout = null;
  };

  // Flush method: Immediately invokes the function if there's a pending invocation
  debounced.flush = function () {
    if (timeout) {
      clearTimeout(timeout);
      callback();
      timeout = null;
    }
  };

  return debounced;
}

// Example usage:
let i = 0;
function increment() {
  i++;
  console.log("i:", i);
}

const debouncedIncrement = debounce(increment, 100);

// Test Cases
debouncedIncrement(); // i = 0
setTimeout(() => debouncedIncrement(), 50); // i = 0
setTimeout(() => debouncedIncrement(), 150); // i = 1 after 150ms
```

---

### **Throttle Implementation**

Throttle ensures that the callback function is invoked at most once in a specified time window.

```javascript
function throttle(callback, wait) {
  let lastExecution = 0;
  let timeout;

  function throttled(...args) {
    const context = this;
    const now = Date.now();

    if (now - lastExecution >= wait) {
      // Execute immediately if enough time has passed
      lastExecution = now;
      callback.apply(context, args);
    } else if (!timeout) {
      // Schedule for later
      const remainingTime = wait - (now - lastExecution);
      timeout = setTimeout(() => {
        lastExecution = Date.now();
        timeout = null;
        callback.apply(context, args);
      }, remainingTime);
    }
  }

  // Cancel method: Clears any scheduled execution
  throttled.cancel = function () {
    clearTimeout(timeout);
    timeout = null;
  };

  return throttled;
}

// Example usage:
let j = 0;
function log() {
  j++;
  console.log("j:", j);
}

const throttledLog = throttle(log, 100);

// Test Cases
throttledLog(); // j = 1 immediately
setTimeout(() => throttledLog(), 50); // j = 1 (too soon)
setTimeout(() => throttledLog(), 150); // j = 2 (after 100ms)
```

---

### **Differences Between Debounce and Throttle**

| Feature  | Debounce                                                                  | Throttle                                                |
| -------- | ------------------------------------------------------------------------- | ------------------------------------------------------- |
| Behavior | Delays execution until after a specified delay since the last invocation. | Ensures execution at most once in a specified interval. |
| Best for | Reducing excessive API calls for rapid actions like resizing or keypress. | Regular updates like scrolling, dragging, or resizing.  |
| Examples | Search bar suggestions, form validation, window resize.                   | Infinite scroll, rate-limited API calls.                |

---

### **Follow-Up with Debounce Methods**

- **`cancel()`**: Stops any scheduled invocation.
- **`flush()`**: Executes the callback immediately if a delayed invocation is pending.

These additions make `debounce` more flexible and powerful, particularly useful for edge cases like canceling or forcing execution in real-time.

Let me know if you need further clarification!

# Debouncing vs Throttling (Most Asked React Interview Question)

Both are performance optimisation techniques used to control how frequently a function executes.

```text
User Event
   ↓
Typing
Scrolling
Resize
Mouse Move
API Search
```

***

# 1. Debouncing

### Definition

A function executes **only after a specified delay has passed since the last event**.

```text
User Types
A
AB
ABC
ABCD

Wait 500ms
↓
API Call
```

Only **one call** is made.

***

## Debounce Implementation

```javascript
function debounce(
  fn,
  delay
) {

  let timer;

  return function(...args) {

    clearTimeout(timer);

    timer = setTimeout(() => {

      fn.apply(this, args);

    }, delay);
  };
}
```

***

## Example

```javascript
function search(val) {
  console.log(
    "API:",
    val
  );
}

const debounceSearch =
  debounce(search, 1000);

debounceSearch("R");
debounceSearch("Re");
debounceSearch("Rea");
debounceSearch("React");
```

Output:

```text
API: React
```

Only last call executes.

***

# React Search Example

```jsx
function Search() {

  const [query,
         setQuery] =
    useState("");

  const searchApi =
    debounce(value => {

      console.log(
        "Searching:",
        value
      );

    }, 500);

  return (
    <input
      onChange={e => {
        setQuery(
          e.target.value
        );

        searchApi(
          e.target.value
        );
      }}
    />
  );
}
```

### Use Cases

```text
✅ Search API
✅ Auto Save
✅ Validation
✅ Typeahead
```

***

# 2. Throttling

### Definition

Execute function **at most once during a specified interval**.

```text
Scroll Scroll Scroll Scroll

Wait 1 sec

Scroll Scroll Scroll

Wait 1 sec
```

Function executes periodically.

***

## Throttle Implementation

```javascript
function throttle(
  fn,
  delay
) {

  let shouldWait =
    false;

  return function(...args) {

    if (shouldWait)
      return;

    fn.apply(this, args);

    shouldWait = true;

    setTimeout(() => {

      shouldWait = false;

    }, delay);
  };
}
```

***

## Example

```javascript
function trackScroll() {

  console.log(
    "Scroll Event"
  );
}

const throttledScroll =
  throttle(
    trackScroll,
    1000
  );

window.addEventListener(
  "scroll",
  throttledScroll
);
```

Output:

```text
1 call every second
```

***

# React Scroll Example

```jsx
useEffect(() => {

  const handleScroll =
    throttle(() => {

      console.log(
        window.scrollY
      );

    }, 500);

  window.addEventListener(
    "scroll",
    handleScroll
  );

  return () =>
    window.removeEventListener(
      "scroll",
      handleScroll
    );

}, []);
```

### Use Cases

```text
✅ Infinite Scroll
✅ Window Resize
✅ Mouse Move
✅ Analytics Tracking
✅ Scroll Progress
```

***

# Visual Difference

## Debounce

```text
Events

|A|B|C|D|

Wait

----------------

Execute Once
```

***

## Throttle

```text
Events

|A|B|C|D|E|F|

Execute

|----|----|----|

Every N ms
```

***

# Interview Comparison

| Feature       | Debounce         | Throttle                  |
| ------------- | ---------------- | ------------------------- |
| Executes      | After user stops | At fixed interval         |
| API Search    | ✅ Best           | ❌                         |
| Scroll Events | ❌                | ✅ Best                    |
| Resize Events | ❌                | ✅                         |
| Auto Save     | ✅                | ❌                         |
| Frequency     | One final call   | Multiple controlled calls |

***

# Lodash Example

### Debounce

```javascript
import debounce
from "lodash/debounce";

const search =
  debounce(
    value =>
      console.log(value),
    500
  );
```

***

### Throttle

```javascript
import throttle
from "lodash/throttle";

const scroll =
  throttle(
    () =>
      console.log(
        "scroll"
      ),
    1000
  );
```

***

# Real Interview Scenario

### Search Bar

```text
User types:
R
Re
Rea
Reac
React

Without Debounce
❌ 5 API Calls

With Debounce
✅ 1 API Call
```

***

### Infinite Scroll

```text
1000 scroll events

Without Throttle
❌ 1000 executions

With Throttle
✅ 1 execution every 500ms
```

***

# Senior React Interview Answer

```text
Debouncing delays function execution until
the user stops triggering an event for a
specified time period.

Throttling ensures a function executes at
most once during a specified interval.

Use Debounce for:
- Search
- Validation
- Auto-save

Use Throttle for:
- Scroll Tracking
- Resize Events
- Infinite Scrolling
- Analytics
```

### Easy Memory Trick

```text
Debounce = Wait

Throttle = Limit
```

Since you're preparing for **Senior React JS interviews**, here are the most commonly asked **Debounce & Throttle interview questions** with expected answers.

***

# 1. What is Debouncing?

<details><summary>Show Answer</summary>


Debouncing delays function execution until the user stops triggering the event for a specified duration.


</details>

### Example

```javascript
Search

R
Re
Rea
Reac
React

Wait 500ms

API Call
```

Only one API call is made.

### Use Cases

```text
✅ Search Bar
✅ Auto Save
✅ Form Validation
✅ Typeahead Suggestions
```

***

# 2. What is Throttling?

<details><summary>Show Answer</summary>


Throttling ensures a function executes at most once within a specified interval.


</details>

### Example

```text
Scrolling

||||||||||||||||||

Execute

|----|----|----|
```

Runs every N milliseconds.

### Use Cases

```text
✅ Scroll Event
✅ Resize Event
✅ Mouse Move
✅ Analytics Tracking
✅ Infinite Scroll
```

***

# 3. Difference Between Debounce and Throttle?

| Debounce            | Throttle                  |
| ------------------- | ------------------------- |
| Wait for inactivity | Execute periodically      |
| One final call      | Multiple controlled calls |
| Search API          | Scroll Event              |
| Auto Save           | Resize Event              |

### Interview One-Liner

```text
Debounce waits.

Throttle limits.
```

***

# 4. Implement Debounce

```javascript
function debounce(
  fn,
  delay
) {

  let timer;

  return (...args) => {

    clearTimeout(timer);

    timer =
      setTimeout(() => {

        fn(...args);

      }, delay);
  };
}
```

Usage:

```javascript
const debouncedSearch =
  debounce(
    value =>
      console.log(value),
    500
  );
```

***

# 5. Implement Throttle

```javascript
function throttle(
  fn,
  delay
) {

  let shouldWait =
    false;

  return (...args) => {

    if (shouldWait)
      return;

    fn(...args);

    shouldWait = true;

    setTimeout(() => {

      shouldWait = false;

    }, delay);

  };
}
```

***

# 6. Search Bar: Debounce or Throttle?

<details><summary>Show Answer</summary>


```text
Debounce
```

Reason:

```text
User may type 20 characters.

Without debounce:
20 API calls.

With debounce:
1 API call.
```

***


</details>

# 7. Infinite Scroll: Debounce or Throttle?

<details><summary>Show Answer</summary>


```text
Throttle
```

Reason:

```text
Need periodic updates
while user is scrolling.
```

***


</details>

# 8. What Problem Does Debounce Solve?

<details><summary>Show Answer</summary>


```text
Reduces unnecessary
function calls.

Improves performance.

Prevents excessive API requests.
```

***


</details>

# 9. What Problem Does Throttle Solve?

<details><summary>Show Answer</summary>


```text
Prevents expensive functions
from executing too frequently.
```

***


</details>

# 10. React Search Example

```jsx
const search =
  debounce(value => {

    fetchUsers(value);

  }, 500);

<input
  onChange={e =>
    search(
      e.target.value
    )
  }
/>
```

***

# 11. React Scroll Example

```jsx
useEffect(() => {

  const handleScroll =
    throttle(() => {

      console.log(
        window.scrollY
      );

    }, 500);

  window.addEventListener(
    "scroll",
    handleScroll
  );

  return () =>
    window.removeEventListener(
      "scroll",
      handleScroll
    );

}, []);
```

***

# 12. Why Use `useCallback` with Debounce?

### Interview Question

```jsx
const search =
  debounce(...);
```

Problem:

```text
Every render creates
new debounce function.
```

Solution:

```jsx
const search =
  useCallback(
    debounce(
      value => {
        fetchData(value);
      },
      500
    ),
    []
  );
```

***

# 13. Debounce with API Search Scenario

**Question**

```text
How would you optimize
an employee search box?
```

<details><summary>Show Answer</summary>


```text
1. User types
2. Debounce 300-500ms
3. Call API
4. Show results
5. Cancel previous request
```


</details>

***

# 14. Can Debounced Function Be Cancelled?

```javascript
const debouncedFn =
  debounce(fn, 500);

debouncedFn.cancel();
```

(Lodash implementation)

***

# 15. Why is Lodash Debounce Preferred?

```text
✅ Battle Tested
✅ Cancel Support
✅ Flush Support
✅ Leading/Trailing Execution
✅ Optimized
```

```javascript
import debounce
from "lodash/debounce";
```

***

# 16. Senior React Scenario

**Question**

```text
Large e-commerce website.

User types in search box.

How would you optimize it?
```

<details><summary>Show Answer</summary>


```text
Debounce Search Input
     ↓
API Call
     ↓
Cache Results
     ↓
Show Suggestions
     ↓
Cancel Previous Request
```


</details>

***

# 17. Follow-up Coding Question (Very Common)

Implement:

```javascript
function debounce(fn, delay) {}
```

Expected Complexity:

```text
Time: O(1)
Space: O(1)
```

***

# Senior React Interview Answer

> Debouncing delays execution until the user stops triggering an event, making it ideal for search inputs and form validation. Throttling limits execution to once per interval, making it ideal for scroll, resize, and mouse events. In React applications, debouncing is commonly used with API calls to reduce server load, while throttling is used to improve rendering performance during high-frequency browser events. The most common implementation uses closures and `setTimeout`, and production applications often use Lodash's `debounce` and `throttle` utilities.

*********************

# **Debouncing vs Throttling — JavaScript & Senior React Interview Notes**

Your notes cover the main concepts correctly. However, there are a few important implementation issues and React-specific pitfalls that interviewers may expect a senior developer to identify.

The most important distinction:

- **Debounce:** Execute after a period of inactivity.
- **Throttle:** Control execution frequency so a function cannot run more often than the defined interval.

One important clarification: throttling does not always mean executing exactly every `N` milliseconds. It depends on whether the implementation uses leading execution, trailing execution, or both.

## **1. Debounce implementation — corrected**

Your basic implementation is correct for trailing-edge debounce. The first implementation's `flush()` method needs improvement because it calls `callback()` without the original arguments or `this` context.

Use this implementation:

```javascript
function debounce(callback, wait) {
  let timeout = null;
  let lastArgs;
  let lastThis;

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;

    clearTimeout(timeout);

    timeout = setTimeout(() => {
      timeout = null;

      callback.apply(lastThis, lastArgs);

      lastArgs = null;
      lastThis = null;
    }, wait);
  }

  debounced.cancel = function () {
    clearTimeout(timeout);
    timeout = null;
    lastArgs = null;
    lastThis = null;
  };

  debounced.flush = function () {
    if (timeout === null) {
      return;
    }

    clearTimeout(timeout);
    timeout = null;

    const args = lastArgs;
    const context = lastThis;

    lastArgs = null;
    lastThis = null;

    return callback.apply(context, args);
  };

  return debounced;
}
```

### **Understanding the methods**

| Method        | Behavior                                            |
| ------------- | --------------------------------------------------- |
| `debounced()` | Resets the timer and schedules execution            |
| `cancel()`    | Cancels the pending execution                       |
| `flush()`     | Immediately executes the pending callback           |
| `apply()`     | Preserves the original `this` context and arguments |

**Important:** `flush()` executes only if an invocation is pending. It should not call the callback again after the timer has already executed.

### **Execution example**

```javascript
function search(value) {
  console.log("Searching:", value);
}

const debouncedSearch = debounce(search, 500);

debouncedSearch("React");
debouncedSearch("React JS");

// Only the last invocation executes after 500ms.
```

Output:

```plaintext
Searching: React JS
```

## **2. Throttle implementation — important correction**

Your first throttle implementation schedules a trailing call, but it captures the arguments from the first call that schedules the timer. If more calls happen during the waiting period, the latest arguments are not used.

Your second implementation is a valid **leading-only throttle**, but it discards events that happen during the waiting period.

Here is a corrected throttle implementation supporting both leading and trailing execution:

```javascript
function throttle(callback, wait) {
  let lastExecution = 0;
  let timeout = null;
  let lastArgs;
  let lastThis;

  function throttled(...args) {
    const now = Date.now();

    lastArgs = args;
    lastThis = this;

    const remaining = wait - (now - lastExecution);

    if (remaining <= 0) {
      if (timeout !== null) {
        clearTimeout(timeout);
        timeout = null;
      }

      lastExecution = now;

      const currentArgs = lastArgs;
      const currentThis = lastThis;

      lastArgs = null;
      lastThis = null;

      callback.apply(currentThis, currentArgs);
    } else if (timeout === null) {
      timeout = setTimeout(() => {
        timeout = null;
        lastExecution = Date.now();

        const currentArgs = lastArgs;
        const currentThis = lastThis;

        lastArgs = null;
        lastThis = null;

        callback.apply(currentThis, currentArgs);
      }, remaining);
    }
  }

  throttled.cancel = function () {
    clearTimeout(timeout);
    timeout = null;
    lastExecution = 0;
    lastArgs = null;
    lastThis = null;
  };

  return throttled;
}
```

This version executes immediately when the interval allows and schedules the latest pending arguments for a trailing execution.

**Interview distinction:** There are different valid throttle implementations. Always clarify whether the interviewer expects leading-only, trailing-only, or leading-and-trailing behavior.

## **3. Debounce vs throttle — detailed comparison**

| Feature          | Debounce                                | Throttle                      |
| ---------------- | --------------------------------------- | ----------------------------- |
| Execution        | After inactivity                        | Controlled frequency          |
| Repeated events  | Resets the timer                        | Limits executions             |
| Typical behavior | One final execution                     | Multiple executions over time |
| Search input     | Excellent fit                           | Usually not ideal             |
| Scroll tracking  | Useful when only final position matters | Useful for periodic updates   |
| Auto-save        | Useful after user stops editing         | Useful for periodic saving    |
| Mouse movement   | Useful for final position               | Useful for tracking movement  |
| Resize           | Useful after resizing finishes          | Useful during resizing        |

**A useful interview nuance:** Resize events can use either technique. Use debounce when you only need to recalculate after resizing finishes. Use throttle when you need periodic updates while resizing.

Also, infinite scrolling is not automatically a throttle problem. An `IntersectionObserver` is often a better solution for detecting when a user approaches the bottom of a list.

## **4. React debounce example — fix the re-render problem**

Your React example creates a new debounced function on every render:

```javascript
function Search() {
  const [query, setQuery] = useState("");

  const searchApi = debounce(value => {
    console.log("Searching:", value);
  }, 500);

  // ...
}
```

This is problematic because each render creates a new timer closure. Previous timers may still execute, and debounce calls across renders will not share the same timer.

### **Better approach: useMemo and cleanup**

```javascript
import { useEffect, useMemo, useState } from "react";

function Search() {
  const [query, setQuery] = useState("");

  const searchApi = useMemo(
    () =>
      debounce((value) => {
        console.log("Searching:", value);
      }, 500),
    []
  );

  useEffect(() => {
    return () => {
      searchApi.cancel();
    };
  }, [searchApi]);

  function handleChange(event) {
    const value = event.target.value;

    setQuery(value);
    searchApi(value);
  }

  return (
    <input
      value={query}
      onChange={handleChange}
      placeholder="Search employees"
    />
  );
}
```

**Why use **`useMemo`** here?**

- Creates the debounced function once for the component's lifetime.
- Keeps its timer between renders.
- Prevents unnecessary recreation.
- Cleanup cancels a pending invocation when the component unmounts.

`useCallback` can also be used, but `useMemo` is convenient when the value being memoized is the result of calling `debounce()`.

### **Another approach: debounce the value**

For React applications, you can also debounce the state value instead of the event handler.

```javascript
import { useEffect, useState } from "react";

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

function EmployeeSearch() {
  const [query, setQuery] = useState("");

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      return;
    }

    console.log("Call employee API:", debouncedQuery);
  }, [debouncedQuery]);

  return (
    <input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search employees"
    />
  );
}
```

This is a clean pattern when the API request should happen whenever the debounced input value changes.

## **5. React API search — handling race conditions**

A senior developer should know that debounce alone does not solve API race conditions.

Consider this sequence:

1. User searches for `React`.
2. API request A starts.
3. User changes the search to `Angular`.
4. API request B starts.
5. Request B finishes first.
6. Request A finishes later and overwrites the Angular results.

Use `AbortController` to cancel the previous request:

```javascript
import { useEffect, useState } from "react";

function EmployeeSearch() {
  const [query, setQuery] = useState("");
  const [employees, setEmployees] = useState([]);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setEmployees([]);
      return;
    }

    const controller = new AbortController();

    async function fetchEmployees() {
      try {
        const response = await fetch(
          `/api/employees?search=${encodeURIComponent(debouncedQuery)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const data = await response.json();
        setEmployees(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    fetchEmployees();

    return () => {
      controller.abort();
    };
  }, [debouncedQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search employees"
      />

      <ul>
        {employees.map((employee) => (
          <li key={employee.id}>{employee.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

This combines two separate optimizations:

- **Debounce:** Reduces how frequently requests are started.
- **AbortController:** Cancels an outdated in-flight request when the query changes or the component unmounts.

For production applications, also consider loading states, error messages, caching, pagination, and server-side filtering.

## **6. React throttle example — proper cleanup**

Your scroll example removes the event listener, but a pending trailing timer could still execute after the component unmounts.

```javascript
import { useEffect } from "react";

function ScrollTracker() {
  useEffect(() => {
    const handleScroll = throttle(() => {
      console.log("Scroll position:", window.scrollY);
    }, 500);

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      handleScroll.cancel();
    };
  }, []);

  return <div>Scroll tracking enabled</div>;
}
```

The `cancel()` method is important because removing an event listener does not automatically clear timers created by that listener.

## **7. Common interview mistakes**

| Mistake                                         | Correct understanding                                                                   |
| ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| Debounce guarantees exactly one API call        | It executes after inactivity; more calls are possible if the user pauses between typing |
| Throttle always executes every interval         | It limits frequency; exact behavior depends on implementation                           |
| Debounce cancels an API request already started | It only controls when a function is invoked                                             |
| `useCallback(debounce(...), [])` is always safe | It can work, but callback freshness and cleanup must be considered                      |
| Removing an event listener clears its timer     | It does not; cancel pending timers separately                                           |
| Throttle is always best for infinite scroll     | `IntersectionObserver` is often preferable                                              |
| Debounce and throttle are interchangeable       | They solve different timing requirements                                                |

## **8. Frequently asked senior interview follow-ups**

**Q1. What happens if the user types continuously for 10 seconds with a 500ms debounce?**

The callback does not execute until there is a 500ms period without another invocation. If the user never pauses long enough, the callback may not execute at all.

**Q2. Can debounce improve API performance?**

Yes. It reduces the number of requests initiated by frequent events, such as typing. It does not reduce the cost of a request that has already started.

**Q3. What is the difference between leading and trailing debounce?**

- Leading: Executes immediately on the first call in a burst.
- Trailing: Executes after the last call in a burst.
- Both: Can execute immediately and again after the burst, depending on whether additional calls occurred.

**Q4. Why should we preserve **`this`** and arguments?**

A generic utility should behave like the original function. Using `callback.apply(context, args)` preserves the invocation context and all arguments.

**Q5. What is **`maxWait`** in Lodash debounce?**

`maxWait` ensures that continuous calls cannot postpone execution indefinitely. It forces an invocation after a maximum waiting period, even if events keep occurring.

**Q6. Can debounce and throttle be used together?**

Yes, but only when there is a clear requirement. For example, a UI might throttle live scroll-position updates and debounce an expensive final calculation after scrolling stops.

## **9. Correctness of your original test cases**

There are two timing details worth correcting.

### **Debounce test**

```javascript
debouncedIncrement(); // t = 0
setTimeout(() => debouncedIncrement(), 50);  // t = 50
setTimeout(() => debouncedIncrement(), 150); // t = 150
```

With a 100ms delay:

| Time  | Event                                 |
| ----- | ------------------------------------- |
| 0ms   | First call; timer scheduled for 100ms |
| 50ms  | Second call; timer reset to 150ms     |
| 150ms | Third call; timer reset to 250ms      |
| 250ms | Callback executes once                |

The callback executes approximately at 250ms, not 150ms.

### **Throttle test**

For your first throttle implementation:

```javascript
throttledLog(); // t = 0
setTimeout(() => throttledLog(), 50);
setTimeout(() => throttledLog(), 150);
```

With a 100ms interval:

- At 0ms, callback executes immediately.
- At 50ms, a trailing execution is scheduled.
- At approximately 100ms, the trailing execution occurs.
- At 150ms, another execution can happen because the interval has elapsed.

The exact timing can vary slightly because JavaScript timers are not guaranteed to execute at the exact requested millisecond.

## **10. Time and space complexity**

For the basic debounce and throttle implementations:

| Complexity | Explanation                                                           |
| ---------- | --------------------------------------------------------------------- |
| Time       | O(1) scheduling overhead per invocation, excluding callback execution |
| Space      | O(1) timer state, excluding stored arguments and callback context     |

More precisely, if the implementation stores the latest arguments, additional space is O(k), where `k` is the number of stored arguments.

## **11. Lodash implementation**

Lodash provides production-tested implementations with options such as `leading`, `trailing`, `maxWait`, `cancel()` and `flush()`.

```javascript
import debounce from "lodash/debounce";
import throttle from "lodash/throttle";

const search = debounce((value) => {
  console.log("Searching:", value);
}, 500);

const trackScroll = throttle(() => {
  console.log("Scroll event");
}, 1000);
```

Cancel pending executions:

```javascript
search.cancel();
trackScroll.cancel();
```

Immediately execute a pending debounced callback:

```javascript
search.flush();
```

## **12. Final interview revision**

**Debounce = Wait for inactivity**

Best when only the final event matters.

```plaintext
Events:    A B C D
Execution:         D
```

**Examples:** Search API, auto-save, form validation.

**Throttle = Limit execution frequency**

Best when periodic updates are needed during continuous activity.

```plaintext
Events:    A B C D E F G
Execution: A     D     G
```

**Examples:** Scroll tracking, mouse movement, resize updates.

**Senior React interview answer:**

> Debouncing and throttling are techniques used to control high-frequency function invocations. Debouncing executes a function after a specified period of inactivity, making it suitable for search inputs and auto-save. Throttling limits how frequently a function executes, making it suitable for scroll tracking and continuous UI events. In React, I ensure that debounced or throttled functions remain stable across renders, clean up timers and event listeners, and handle asynchronous request cancellation and stale responses where necessary.

**Most important topics to practise next:** leading vs trailing execution, `cancel()` and `flush()`, `maxWait`, React hook implementation, and API race-condition handling.
