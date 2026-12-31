# **What causes memory leaks in JavaScript apps? How do you detect them?**

A **memory leak** occurs when an application continues to hold references to objects that are no longer needed.

As a result, JavaScript's garbage collector cannot release that memory, causing memory consumption to increase over time.

In React applications, memory leaks can cause:

- Slow application performance.
- High memory consumption.
- Browser tab freezing.
- Unexpected behavior.
- Application crashes in severe cases.

## **1. How does JavaScript memory management work?**

JavaScript automatically manages memory through a process called **Garbage Collection (GC)**.

The garbage collector identifies objects that are no longer reachable and removes them from memory.

Example:

```javascript
let user = {
  name: "Sudhir",
  age: 30
};

user = null;
```

After assigning `null`, the original object becomes eligible for garbage collection, assuming no other references exist.

**Important:** Garbage collection does not immediately guarantee that memory will be released. It happens automatically when the JavaScript engine decides to collect it.

## **2. Common causes of memory leaks**

### **1. Unremoved event listeners**

If you attach an event listener and never remove it, it can retain references to objects and functions.

**Problematic code:**

```javascript
function handleResize() {
  console.log("Window resized");
}

window.addEventListener("resize", handleResize);
```

If a component or feature is no longer needed, the listener may continue executing.

<details><summary>Show Solution</summary>


```javascript
function handleResize() {
  console.log("Window resized");
}

window.addEventListener("resize", handleResize);

// Remove listener when no longer needed
window.removeEventListener("resize", handleResize);
```


</details>

### **2. Uncleaned setInterval and setTimeout**

Timers can retain references to variables and functions.

**Problematic code:**

```javascript
const timer = setInterval(() => {
  console.log("Running...");
}, 1000);
```

If the timer is no longer needed but continues running, it can cause a leak.

<details><summary>Show Solution</summary>


```javascript
const timer = setInterval(() => {
  console.log("Running...");
}, 1000);

clearInterval(timer);
```

For timeouts:

```javascript
const timer = setTimeout(() => {
  console.log("Executed");
}, 5000);

clearTimeout(timer);
```


</details>

### **3. Closures retaining unnecessary references**

Closures can keep variables from an outer scope alive as long as the closure remains reachable.

```javascript
function createHandler() {
  const largeData = new Array(1000000).fill("data");

  return function () {
    console.log(largeData.length);
  };
}

const handler = createHandler();
```

Here, `largeData` remains reachable through `handler`.

This is not automatically a memory leak. It becomes a problem if the handler remains referenced after it is no longer needed.

**Solution:** Release unnecessary references when the handler is no longer needed.

```javascript
handler = null;
```

### **4. Unremoved DOM references**

Sometimes JavaScript variables retain references to DOM elements even after those elements are removed from the page.

```javascript
let element = document.getElementById("myElement");

element.remove();

// The variable still references the detached element.
```

<details><summary>Show Solution</summary>


```javascript
element = null;
```

This makes the detached element eligible for garbage collection if no other references exist.


</details>

### **5. Unclosed WebSocket connections**

WebSocket connections can remain active even after a component is removed.

**Problematic code:**

```javascript
const socket = new WebSocket("wss://example.com");

socket.onmessage = (event) => {
  console.log(event.data);
};
```

<details><summary>Show Solution</summary>


```javascript
socket.close();
```

Also remove handlers or release references when appropriate.


</details>

### **6. Uncancelled asynchronous operations**

For example, an API request may complete after a React component has unmounted.

This is not necessarily a memory leak by itself, but unmanaged requests, subscriptions and callbacks can retain resources unnecessarily.

Use `AbortController` to cancel requests.

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchData() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal
      });

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  fetchData();

  return () => {
    controller.abort();
  };
}, []);
```

## **3. Memory leaks in React applications**

React developers should pay particular attention to `useEffect` cleanup.

**Example: Incorrect implementation**

```javascript
function Dashboard() {
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Fetching dashboard data");
    }, 2000);
  }, []);

  return <h1>Dashboard</h1>;
}
```

The interval continues running even after the component unmounts.

**Correct implementation:**

```javascript
function Dashboard() {
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Fetching dashboard data");
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <h1>Dashboard</h1>;
}
```

React calls the cleanup function when the component unmounts and before rerunning the effect when its dependencies change.

## **4. How do you detect memory leaks?**

Chrome DevTools provides several useful tools.

[Record heap snapshots  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/sOCFBEWujd3ROKAtKEogQuN2a9r-ZbsezuVylOZ_AYsk0-2wc6RxsZ_WoZ32XnwT2LseErqstS_lr07LLJX73pD4lezJzJ5UOQuZ0nyXk9NJiKm6hn_aGz4HBxndta2OJhZvhXTZUR8PSE9MUHqVAUstdk4EFtAisqFKtPumREY?purpose=inline)

[メモリの問題を解決する  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/HEMzfSuXsr3xICu6Pehy2Vko9Bl5akQsOi9xeJE4z7IMCrqnK6Uo9hZzudbmWkdKFHjjuMS21NpEKpguwfNws93YN0IBp6W8FdO-TUI_wVpWuHgfsmXPuFFyRKFAsWDEpQqm4a21jJwuYWFx4YTfk070BXNSyE9HOYiq8lmEgCY?purpose=inline)

[如何使用分配时间轴工具  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/wONhOmx2cqT8AuRe7F_PV-asRTn0UD76w32LHIfCNAxBp8CC_hdLCnO-SQTfsdrE4cgCMpMsGNKSHncrrXN_Gh6N4QfSAlWebqjNGQUH9bBVn3SUF4kjyRmmwC4NTZeyUV3vbOLnmy8U5BfmzKZE5mUKnAIqZu6ug2C8twf9fzc?purpose=inline)

8

### **Method 1: Chrome DevTools Memory tab**

Steps:

1. Open Chrome DevTools.
2. Navigate to the **Memory** tab.
3. Take a Heap Snapshot.
4. Perform the same application action multiple times.
5. Navigate away or close the relevant component.
6. Force garbage collection using the available DevTools control.
7. Take another Heap Snapshot.
8. Compare the snapshots.

Look for:

- Increasing retained memory.
- Detached DOM nodes.
- Unexpectedly retained objects.
- Objects that remain after their components are removed.

### **Method 2: Performance Monitor**

In Chrome DevTools:

1. Open the Command Menu.
2. Search for Performance Monitor.
3. Monitor JavaScript heap size.
4. Repeat application interactions.
5. Observe whether memory keeps increasing.

[Chrome Developer Tools: 4 Features You Need to Know - Shopify](https://images.openai.com/static-rsc-4/JkTPIiU_Zd6ZEFXAHeQKuyhREKCRaf2ns-IFsmI9UiXLzNcpYWhKGavYQ3_4bOm0RR1an5Jin20REU3tBm2XkOTwA0Lb8-Aqi2lXvQ5DE6wY8QTgrvPO9SN2QRCj7WtqJ5CiVSaYT6PGs4TLxAyYsxRBa892tR51c532X1qDW3k?purpose=inline)

[shopify.com](https://www.shopify.com/partners/blog/chrome-developer-tools?utm_source=chatgpt.com)

If memory continuously increases after repeated interactions and does not return near its previous baseline after cleanup and garbage collection, investigate a possible leak.

### **Method 3: Allocation instrumentation**

Use the Memory tab's **Allocation instrumentation on timeline**.

It helps identify which operations allocate memory and which objects remain retained over time.

### **Method 4: Check detached DOM nodes**

A detached DOM node is an element removed from the document but still referenced by JavaScript.

For example:

```javascript
let oldElement = document.getElementById("container");

oldElement.remove();
```

The element is detached but remains reachable through `oldElement`.

Chrome Heap Snapshots can help identify these retained nodes.

## **5. Real-world React interview scenario**

**Scenario:** You are developing a wealth-management dashboard. Users navigate between Dashboard, Portfolio and Transactions pages.

After navigating between pages several times, browser memory usage keeps increasing.

How would you investigate?

| Possible cause                      | Solution                             |
| ----------------------------------- | ------------------------------------ |
| Multiple active intervals           | Clear intervals in useEffect cleanup |
| Event listeners remain attached     | Remove event listeners               |
| API requests continue unnecessarily | AbortController                      |
| WebSocket remains active            | Close connections                    |
| Subscriptions remain active         | Unsubscribe during cleanup           |
| Large objects retained in closures  | Release unnecessary references       |
| Detached DOM elements               | Remove retained references           |

## **6. Important interview concepts**

| Concept            | Explanation                                                      |
| ------------------ | ---------------------------------------------------------------- |
| Garbage Collection | Automatically removes unreachable objects                        |
| Memory Leak        | Unnecessary objects remain reachable                             |
| Heap Snapshot      | Captures memory allocation and retained objects                  |
| Detached DOM       | DOM element removed but still referenced                         |
| Closure            | Can retain outer-scope variables                                 |
| useEffect Cleanup  | Cleans up effects when dependencies change or components unmount |
| AbortController    | Cancels supported asynchronous operations                        |

## **7. Interview-ready answer**

"A memory leak occurs when JavaScript retains references to objects that are no longer required, preventing garbage collection. Common causes include unremoved event listeners, uncleared timers, unmanaged subscriptions, WebSocket connections, detached DOM elements and closures retaining large objects.

In React, I prevent these issues by returning cleanup functions from useEffect, clearing timers, removing event listeners, unsubscribing from subscriptions and aborting unnecessary API requests.

To detect memory leaks, I use Chrome DevTools Memory tab, Heap Snapshots, Allocation Timeline and Performance Monitor. I reproduce the same user interactions multiple times and compare memory snapshots to identify objects that continue accumulating or remain retained unexpectedly."

## **8. Test your understanding**

**1. What prevents JavaScript from garbage collecting an object?**

The object is small

The object is still reachable

The object has a number property

The object is inside an array

Correct — Reachable objects are retained because JavaScript may still need them.

**2. What should you return from useEffect to clean up an interval?**

setInterval()

clearTimeout()

clearInterval()

removeEventListener()

Correct — clearInterval() stops the interval when the effect is cleaned up.

**3. Which Chrome DevTools feature helps compare retained objects?**

Console

Heap Snapshot

Elements tab

Network tab

Correct — Heap Snapshots let you inspect retained objects and compare memory usage.

**4. Does every closure cause a memory leak?**

Yes

No

Incorrect — Closures are normal. A leak occurs when unnecessary references remain reachable.

**5. Which API can cancel a fetch request?**

Promise.all()

AbortController

JSON.stringify()

useMemo()

Correct — AbortController provides an AbortSignal that fetch can use to cancel a request.

**Score: 4/5**

Try again
