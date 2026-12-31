Both implementations are correct. They create a counter that increments every second, but their timer behavior is different.

## **Option A:&#x20;**`setInterval`**&#x20;– Recommended**

```javascript
import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return <h1>{count}</h1>;
}

export default Counter;
```

**How it works:**

1. `useEffect` runs after the initial render.
2. `setInterval` schedules a callback every second.
3. Functional state update increments the latest count.
4. Cleanup clears the interval when the component unmounts.

## **Option B:&#x20;**`setTimeout`**&#x20;– Recursive timer through state changes**

```javascript
import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearTimeout(timerId);
  }, [count]);

  return <h1>{count}</h1>;
}

export default Counter;
```

**How it works:**

1. Effect runs when `count` changes.
2. Schedules a timeout for one second.
3. Timeout increments the count.
4. State update triggers a render and the effect runs again.
5. Previous timeout is cleaned up before the next effect setup.

## **Key differences**

| Feature    | setInterval              | setTimeout                          |
| ---------- | ------------------------ | ----------------------------------- |
| Execution  | Repeated intervals       | One execution per timer             |
| Dependency | `[]`                     | `[count]`                           |
| Cleanup    | `clearInterval`          | `clearTimeout`                      |
| Scheduling | Repeats automatically    | Rescheduled after each count update |
| Best use   | Regular repeated updates | Controlled or recursive delays      |

## **Senior React interview questions**

1. Why do we use `setCount(prev => prev + 1)` instead of `setCount(count + 1)`?
2. Why is the dependency array empty in Option A?
3. Why does Option B use `[count]`?
4. What happens if we remove the cleanup function?
5. Why can `setInterval` cause problems when an API request takes longer than the interval?
6. What is the difference between `setTimeout` and `setInterval`?
7. What happens to these effects during React Strict Mode in development?

**Interview recommendation:** Use Option A for a simple counter that increments every second. Use Option B when you need to control each subsequent scheduling cycle. Note that neither timer guarantees exact one-second timing; browser scheduling can be delayed.

## **React useEffect & Timer – Interview Answers**

### **1. Why do we use&#x20;**`setCount(prev => prev + 1)`**&#x20;instead of&#x20;**`setCount(count + 1)`**?**

We use the functional state update to always access the latest state value.

**Problem with&#x20;**`setCount(count + 1)`**:**

```javascript
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);
  }, 1000);

  return () => clearInterval(id);
}, []);
```

Because the dependency array is empty, the interval callback captures the initial `count`, which is `0`.

It repeatedly sets the count to `1`.

**Correct approach:**

```javascript
setCount((prev) => prev + 1);
```

React provides the latest state value to the updater.

### **2. Why is the dependency array empty in Option A?**

```javascript
useEffect(() => {
  const id = setInterval(() => {
    setCount((prev) => prev + 1);
  }, 1000);

  return () => clearInterval(id);
}, []);
```

The empty dependency array means the effect doesn't need to be recreated when the component's state changes.

- Sets up the interval after initial mounting.
- Keeps the same interval running.
- Cleans up when the component unmounts.

Note: In React Strict Mode, development performs an additional setup-cleanup cycle.

### **3. Why does Option B use&#x20;**`[count]`**?**

```javascript
useEffect(() => {
  const id = setTimeout(() => {
    setCount((prev) => prev + 1);
  }, 1000);

  return () => clearTimeout(id);
}, [count]);
```

Because every count update triggers the effect again.

Execution:

1. Initial count = 0.
2. Schedule timeout.
3. After one second, count becomes 1.
4. Component renders again.
5. Previous effect is cleaned up.
6. New timeout is scheduled.
7. Process repeats.

This creates a recursive timer using state changes.

### **4. What happens if we remove the cleanup function?**

React cannot cancel the previously scheduled timer when the effect is cleaned up.

Potential problems:

- Multiple intervals can remain active.
- Duplicate state updates can occur.
- Timers can continue running after the component unmounts.
- Unnecessary resource consumption.

**Example:**

```javascript
useEffect(() => {
  setInterval(() => {
    setCount((prev) => prev + 1);
  }, 1000);
}, []);
```

Correct implementation:

```javascript
useEffect(() => {
  const id = setInterval(() => {
    setCount((prev) => prev + 1);
  }, 1000);

  return () => clearInterval(id);
}, []);
```

### **5. Why can&#x20;**`setInterval`**&#x20;cause problems when an API request takes longer than the interval?**

Because `setInterval` doesn't wait for the previous API request to finish.

Example:

```javascript
useEffect(() => {
  const id = setInterval(async () => {
    await fetch("/api/users");
    console.log("API completed");
  }, 1000);

  return () => clearInterval(id);
}, []);
```

Suppose the API takes 3 seconds:

**Possible execution timeline**

1. **0 seconds:** Request 1 starts.
2. **1 second:** Request 2 starts while request 1 is pending.
3. **2 seconds:** Request 3 starts while earlier requests are pending.
4. **3 seconds:** Request 1 completes.

This can create overlapping requests and potentially out-of-order responses.

**Better approach: Recursive&#x20;**`setTimeout`

```javascript
useEffect(() => {
  let cancelled = false;
  let timerId;

  async function fetchUsers() {
    try {
      const response = await fetch("/api/users");

      if (!response.ok) {
        throw new Error("API failed");
      }

      const data = await response.json();

      if (!cancelled) {
        console.log(data);
      }
    } catch (error) {
      if (!cancelled) {
        console.error(error);
      }
    } finally {
      if (!cancelled) {
        timerId = setTimeout(fetchUsers, 1000);
      }
    }
  }

  fetchUsers();

  return () => {
    cancelled = true;
    clearTimeout(timerId);
  };
}, []);
```

Now the next request starts one second after the previous request finishes.

### **6. What is the difference between&#x20;**`setTimeout`**&#x20;and&#x20;**`setInterval`**?**

| Feature             | setTimeout            | setInterval           |
| ------------------- | --------------------- | --------------------- |
| Execution           | Once                  | Repeatedly            |
| Scheduling          | After specified delay | At repeated intervals |
| Cancellation        | `clearTimeout()`      | `clearInterval()`     |
| Common use          | Delayed execution     | Counter, polling      |
| Repeated scheduling | Requires rescheduling | Automatic             |

Example:

```javascript
setTimeout(() => {
  console.log("Runs once");
}, 1000);

setInterval(() => {
  console.log("Runs repeatedly");
}, 1000);
```

### **7. What happens to these effects during React Strict Mode in development?**

React Strict Mode intentionally performs an additional effect setup and cleanup cycle in development to help detect missing cleanup and other bugs.

For example:

```javascript
useEffect(() => {
  console.log("Effect setup");

  const id = setInterval(() => {
    setCount((prev) => prev + 1);
  }, 1000);

  return () => {
    console.log("Effect cleanup");
    clearInterval(id);
  };
}, []);
```

**Typical development sequence:**

```plaintext
Effect setup
Effect cleanup
Effect setup
```

The first interval is cleared before the second is created.

Important:

- This extra cycle is development-only.
- It does not mean React permanently runs two intervals.
- Proper cleanup prevents duplicate timers.
- Production doesn't perform this extra Strict Mode cycle.

## **Final interview revision**

| Question                | Key answer                                   |
| ----------------------- | -------------------------------------------- |
| Functional state update | Uses latest state                            |
| Empty dependency array  | Effect setup isn't repeated on state changes |
| `[count]`               | Effect reruns when count changes             |
| Cleanup                 | Prevents unwanted timer activity             |
| Slow API + interval     | Requests can overlap                         |
| Recursive timeout       | Waits for previous request                   |
| Strict Mode             | Extra setup-cleanup cycle in development     |

**Senior-level interview tip:** Always consider stale closures, timer cleanup, overlapping API calls, request cancellation and React Strict Mode when implementing timers in React.
