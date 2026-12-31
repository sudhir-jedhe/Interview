# **JavaScript Garbage Collection — V8 Master Guide**

Your guide covers the important concepts: reachability, Mark-and-Sweep, generational collection, memory leaks and DevTools.

For senior-level interviews, there are some important corrections:

1. JavaScript does not guarantee that primitives live on the stack and objects live on the heap. That's an oversimplified memory model.
2. GC does not simply scan every object after every callback. Modern V8 uses generational, incremental, concurrent and parallel techniques.
3. A closure is not automatically a memory leak. It becomes a problem when it unnecessarily retains objects for longer than required.
4. `WeakMap` and `WeakSet` allow weak references to keys or members; they don't automatically solve memory leaks.
5. `FinalizationRegistry` callbacks are nondeterministic and must never be relied on for essential cleanup.
6. GC can run at different points, including during periods when JavaScript is executing, using techniques designed to reduce pauses.

Let's understand this from a practical React + Node.js perspective.

## **1. What is garbage collection?**

Garbage collection is automatic memory management.

Consider:

```javascript
let user = {
  name: "John",
  age: 30,
};

user = null;
```

Initially:

```plaintext
user variable
     |
     v
  Object
  /    \
name   age
```

After:

```javascript
user = null;
```

```plaintext
user variable
     |
     v
    null

  Object
    |
    X
```

If no other references point to the object, it becomes eligible for garbage collection.

**Important:** Eligible for collection does not mean immediately collected. The GC decides when to reclaim its memory.

## **2. How JavaScript memory works**

A simplified model:

**Execution contexts and local state**

```javascript
let age = 30;
let user = { name: "John" };
```

Variables and references are managed by the engine. Their physical representation is implementation-dependent.

**Managed memory / Heap**

```javascript
{
  name: "John";
}
```

Objects and many other allocated values are managed by the engine.

Your guide says:

- Primitive values → Stack
- Objects → Heap

This is useful as a beginner's mental model, but it is not a JavaScript language guarantee.

V8 can represent values in different ways, including registers, stack slots, tagged values and heap allocations. Optimizations may eliminate or change allocations entirely.

For interviews, say:

**JavaScript engines manage memory automatically. Objects are commonly allocated in managed heap memory, while local values and references may be represented in different storage locations depending on engine optimizations.**

## **3. Reachability — The most important GC concept**

GC is primarily concerned with reachability, not whether you personally intend to use an object again.

An object is considered live if it can be reached through a chain of references from a GC root.

### **Common GC roots**

- Active JavaScript execution contexts and their live references.
- Global objects and global variables.
- Active closures.
- Runtime-managed references.
- Certain host objects and references held by browser APIs.

Example:

```javascript
let user = {
  name: "John",
};

let employee = user;

user = null;
```

Is the object garbage?

**No.**

Because:

```plaintext
employee ──────┐
               |
               v
          User Object
               ^
               |
user = null    X
```

The object is still reachable through `employee`.

Now:

```javascript
employee = null;
```

If there are no other references, the object is eligible for collection.

### **Important interview scenario**

```javascript
let a = { name: "A" };
let b = { name: "B" };

a.friend = b;
b.friend = a;

a = null;
b = null;
```

Can these objects be collected?

**Yes.**

They reference each other, but there is no path from a GC root to either object.

This is why modern tracing garbage collectors can collect unreachable circular references.

## **4. Mark-and-Sweep algorithm**

A simplified tracing GC works like this:

## **Mark-and-Sweep**

Phase 1

**Start from GC roots**

Follow references from roots to identify reachable objects.

Phase 2

**Mark reachable objects**

Objects A and B are marked as live.

Phase 3

**Sweep unreachable objects**

Objects that are not reachable can have their memory reclaimed.

Conceptual pseudocode:

```javascript
function mark(object) {
  if (object.marked) return;

  object.marked = true;

  for (const child of getReferences(object)) {
    mark(child);
  }
}

function garbageCollect(objects, roots) {
  for (const root of roots) {
    mark(root);
  }

  for (const object of objects) {
    if (!object.marked) {
      reclaim(object);
    }
  }
}
```

This illustrates the idea, not actual V8 implementation.

Modern collectors also need to handle concurrent changes, fragmentation, allocation speed and pause times.

## **5. V8 generational garbage collection**

V8 uses the generational hypothesis:

**Most newly allocated objects become unreachable relatively quickly.**

Therefore, V8 organizes garbage collection around object lifetimes.

## **Simplified V8 object lifecycle**

**New object allocated**

Usually enters the young generation.

**Young Generation**

Frequently collected; short-lived objects are reclaimed.

**Surviving objects**

Objects that survive collection may be promoted.

**Old Generation**

Longer-lived objects; collected using major GC techniques.

### **Young generation**

Newly allocated objects are generally placed in the young generation.

V8 uses a copying-based strategy associated with Scavenger collection.

Conceptually:

```plaintext
Young Generation

FROM SPACE              TO SPACE
+---------+             +---------+
| Object A| ----------> | Object A|
| Object B|             |         |
| Object C| ----------> | Object C|
| Object D|             |         |
+---------+             +---------+

B is unreachable and is not copied.
```

After collection, the surviving objects are in the destination area. The spaces can switch roles.

### **Old generation**

Objects that survive young-generation collections may be promoted into the old generation.

Major collection uses tracing and techniques including:

- Marking reachable objects.
- Sweeping unreachable memory.
- Compaction to reduce fragmentation.
- Incremental and concurrent work to reduce pause times.

### **Important correction: V8 is more sophisticated than just two spaces**

V8 has evolved its collector over time. Its young-generation collector includes more than one strategy, including parallel and minor mark-sweep approaches in addition to the familiar Scavenger model.

Avoid saying that every young-generation collection always performs a simple From Space → To Space copy.

## **6. Types of garbage collection in V8**

| Type           | Purpose                  | Main idea                                         |
| -------------- | ------------------------ | ------------------------------------------------- |
| Minor GC       | Young generation         | Reclaim short-lived objects                       |
| Major GC       | Old generation           | Trace live objects and reclaim unreachable memory |
| Incremental GC | Reduce long pauses       | Divide work into smaller steps                    |
| Concurrent GC  | Reduce main-thread work  | Perform suitable GC work alongside JavaScript     |
| Parallel GC    | Improve collection speed | Use multiple threads for collection work          |

**Interview takeaway:** GC is not necessarily one long stop-the-world operation. V8 uses multiple strategies to balance throughput, memory usage and pause times.

## **7. What triggers garbage collection?**

GC is primarily driven by allocation pressure and heap conditions.

Common reasons include:

1. Young-generation allocation space reaches its limits.
2. Old-generation memory pressure increases.
3. Allocation requests require additional capacity.
4. Heap growth reaches configured limits.
5. Runtime heuristics decide collection is beneficial.

GC is not guaranteed to run at a specific point in your JavaScript code.

For example:

```javascript
function createObjects() {
  let data = [];

  for (let i = 0; i < 100000; i++) {
    data.push({
      id: i,
      name: `User ${i}`,
    });
  }

  return data;
}

let users = createObjects();

users = null;
```

The array and its objects become eligible for collection after the reference is removed, assuming there are no other references.

But you cannot predict exactly when the memory will be reclaimed.

## **8. Common JavaScript memory leaks**

A memory leak happens when memory remains retained unnecessarily.

An important distinction:

**An object being reachable does not mean it is useful.**

The garbage collector cannot determine your business intention.

### **8.1 Global references**

```javascript
window.cache = [];

function addData(data) {
  window.cache.push(data);
}
```

The global reference keeps the array and its contents reachable.

Better:

- Limit cache size.
- Implement expiration or eviction.
- Remove references when no longer needed.
- Avoid unnecessary global state.

### **8.2 Forgotten timers**

```javascript
function startPolling() {
  setInterval(() => {
    fetch("/api/dashboard");
  }, 1000);
}

startPolling();
```

The timer remains active until cleared. Its callback can retain references to objects from the surrounding scope.

Better:

```javascript
function startPolling() {
  const timer = setInterval(() => {
    fetch("/api/dashboard");
  }, 1000);

  return () => {
    clearInterval(timer);
  };
}

const stopPolling = startPolling();

// When no longer required:
stopPolling();
```

### **8.3 Event listener leaks**

```javascript
const button = document.querySelector("#button");

function handleClick() {
  console.log("Clicked");
}

button.addEventListener("click", handleClick);
```

If a component is repeatedly mounted and listeners are added without corresponding cleanup, callbacks and associated references may remain retained.

Better:

```javascript
button.addEventListener("click", handleClick);

// Cleanup
button.removeEventListener("click", handleClick);
```

You can also use an `AbortController`:

```javascript
const controller = new AbortController();

button.addEventListener("click", handleClick, {
  signal: controller.signal,
});

// Remove listeners registered with this signal.
controller.abort();
```

### **8.4 Closures retaining large objects**

```javascript
function createHandler() {
  const largeData = new Array(1000000).fill("data");

  return function handleClick() {
    console.log(largeData[0]);
  };
}

const handler = createHandler();
```

The returned function needs `largeData`, so the closure keeps the required reference reachable.

When:

```javascript
handler = null;
```

If there are no other references to the function or data, both can become eligible for collection.

A closure is not inherently a leak. The problem is unnecessary retention.

### **8.5 Detached DOM nodes**

```javascript
let element = document.querySelector("#panel");

element.remove();
```

Removing an element from the DOM does not guarantee that its memory can be reclaimed.

If JavaScript still references it, it remains reachable.

```javascript
element = null;
```

Now it may become eligible for collection if no other references remain.

### **8.6 Unclosed resources**

Examples:

- WebSocket connections.
- Event subscriptions.
- Observers.
- Streams.
- Worker instances.
- Timers.

These may keep callbacks, objects or associated resources alive.

Cleanup should match the resource lifecycle:

```javascript
const observer = new ResizeObserver(callback);

observer.observe(element);

// Cleanup
observer.disconnect();
```

For a WebSocket:

```javascript
const socket = new WebSocket(url);

// When finished:
socket.close();
```

Closing a resource and releasing JavaScript references are related but separate operations.

## **9. Memory leaks in React — Senior interview scenarios**

This is particularly important for frontend interviews.

### **Scenario A: Missing useEffect cleanup**

Problem:

```javascript
function Dashboard() {
  React.useEffect(() => {
    const timer = setInterval(() => {
      console.log("Polling...");
    }, 1000);
  }, []);

  return <div>Dashboard</div>;
}
```

The interval continues after the component unmounts.

Solution:

```javascript
function Dashboard() {
  React.useEffect(() => {
    const timer = setInterval(() => {
      console.log("Polling...");
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return <div>Dashboard</div>;
}
```

### **Scenario B: Event listener cleanup**

Problem:

```javascript
function WindowTracker() {
  React.useEffect(() => {
    window.addEventListener("resize", handleResize);
  }, []);

  function handleResize() {
    console.log(window.innerWidth);
  }

  return <div>Resize tracker</div>;
}
```

Solution:

```javascript
function WindowTracker() {
  React.useEffect(() => {
    function handleResize() {
      console.log(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div>Resize tracker</div>;
}
```

### **Scenario C: Fetch cancellation**

Problem:

```javascript
React.useEffect(() => {
  fetch("/api/users")
    .then((response) => response.json())
    .then((data) => setUsers(data));
}, []);
```

A request can continue after the component is no longer interested in its result.

Use `AbortController`:

```javascript
React.useEffect(() => {
  const controller = new AbortController();

  async function loadUsers() {
    try {
      const response = await fetch("/api/users", {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  loadUsers();

  return () => {
    controller.abort();
  };
}, []);
```

Note: cancellation is primarily about stopping unnecessary work and preventing stale results. An unresolved request is not automatically a memory leak.

### **Scenario D: Large cache retained forever**

```javascript
const cache = new Map();

function cacheResult(key, result) {
  cache.set(key, result);
}
```

If this cache grows continuously, it can consume increasing memory.

Possible solutions:

- Maximum cache size.
- Least Recently Used (LRU) eviction.
- Time-to-live expiration.
- Clear cache when the owning feature is disposed.
- Use a query library with cache lifecycle controls.

For a financial dashboard containing thousands of transactions, this is more realistic than simply having a forgotten local variable.

## **10. V8 heap spaces — Understand the architecture**

Your guide lists the main spaces, but exact heap organization can change between V8 versions.

| Space              | Purpose                                         |
| ------------------ | ----------------------------------------------- |
| New Space          | Young-generation objects                        |
| Old Space          | Long-lived objects                              |
| Large Object Space | Large allocations                               |
| Code Space         | Compiled code                                   |
| Map Space          | Object shape metadata                           |
| Read Only Space    | Objects that are immutable after initialization |

### **Large Object Space**

Large objects can be allocated separately rather than copied through the normal young-generation process.

Your guide says objects larger than 256 KB enter Large Object Space. Avoid memorizing that number as a universal V8 threshold.

The threshold and allocation policy depend on V8 implementation and version.

### **Map Space**

V8 uses internal Maps (also called hidden classes or shapes) to describe object layouts.

Example:

```javascript
const user1 = {
  name: "John",
  age: 30,
};

const user2 = {
  name: "David",
  age: 25,
};
```

Objects created with the same property layout can share the same shape.

This is relevant to performance optimization and inline caches, not just garbage collection.

## **11. WeakMap, WeakSet and FinalizationRegistry**

These APIs are useful for certain memory-management patterns.

### **WeakMap**

A WeakMap holds weak references to its object keys.

```javascript
const metadata = new WeakMap();

let user = {
  name: "John",
};

metadata.set(user, {
  lastVisited: Date.now(),
});

user = null;
```

If there are no other strong references to the key object, its WeakMap entry can be removed during garbage collection.

Important properties:

- Keys must be objects or non-registered symbols.
- WeakMap is not enumerable.
- You cannot inspect all its keys.
- It does not prevent its keys from being collected.

Useful scenario: attaching metadata to objects without keeping those objects alive solely through the metadata structure.

### **WeakSet**

```javascript
const processedUsers = new WeakSet();

let user = {
  id: 101,
};

processedUsers.add(user);

console.log(processedUsers.has(user)); // true

user = null;
```

WeakSet does not strongly retain its members.

Useful for tracking object identity, for example whether a particular object has already been processed.

### **FinalizationRegistry**

```javascript
const registry = new FinalizationRegistry((value) => {
  console.log("Finalized:", value);
});

let user = {
  name: "John",
};

registry.register(user, "user metadata");

user = null;
```

This callback might run after the object is collected.

However:

- Execution is not guaranteed at a particular time.
- It may not run before the application exits.
- The callback may run much later than expected.
- It must not be used for essential cleanup.

**Never use FinalizationRegistry as a replacement for closing files, sockets, database connections or subscriptions.**

For deterministic cleanup, use explicit lifecycle management, such as `close()`, `dispose()` or `AbortController`.

## **12. How to detect memory leaks using Chrome DevTools**

This is an essential practical skill for senior frontend developers.

[Record heap snapshots  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/sOCFBEWujd3ROKAtKEogQuN2a9r-ZbsezuVylOZ_AYsk0-2wc6RxsZ_WoZ32XnwT2LseErqstS_lr07LLJX73pD4lezJzJ5UOQuZ0nyXk9NJiKm6hn_aGz4HBxndta2OJhZvhXTZUR8PSE9MUHqVAUstdk4EFtAisqFKtPumREY?purpose=inline)

[如何使用分配时间轴工具  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/wONhOmx2cqT8AuRe7F_PV-asRTn0UD76w32LHIfCNAxBp8CC_hdLCnO-SQTfsdrE4cgCMpMsGNKSHncrrXN_Gh6N4QfSAlWebqjNGQUH9bBVn3SUF4kjyRmmwC4NTZeyUV3vbOLnmy8U5BfmzKZE5mUKnAIqZu6ug2C8twf9fzc?purpose=inline)

[Fix memory problems  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/cr69Xj9Zgd-dojdPNFQQVG7XA23QcdlQQyhOxi5lAvrvN3PIOCvme0E7JwyrgRYbjxdoyxSa415oI3VKX6WGnUtzmDMRnel5po3JLe-ppHKdHwLTij4Wj6_xk_j6UqPldSCUEijotIRIFISGtZ1BZ_3B2-1DW1t_aYaYzL21pZg?purpose=inline)

7

### **Step 1: Open Memory**

Open Chrome DevTools → Memory.

### **Step 2: Take the first heap snapshot**

This establishes your baseline.

### **Step 3: Perform the suspected operation**

For example:

- Open a modal.
- Close a modal.
- Navigate to another route.
- Return to the original route.
- Repeat several times.

### **Step 4: Take another snapshot**

Compare the snapshots.

### **Step 5: Inspect retained objects**

Look for:

- Detached DOM nodes.
- Growing arrays or Maps.
- Unexpected closures.
- Event listeners.
- Retaining paths.
- Objects that should have been released.

### **Step 6: Inspect Retainers**

The most useful question is:

**What is keeping this object alive?**

Example:

```plaintext
Window
  |
  v
Global Cache
  |
  v
Array
  |
  v
Large Object
```

If the global cache is responsible, fixing that reference is more useful than trying to force GC.

### **Heap size vs retained size**

| Metric        | Meaning                                                                     |
| ------------- | --------------------------------------------------------------------------- |
| Shallow size  | Memory directly occupied by an object                                       |
| Retained size | Memory that could potentially be reclaimed if the object became unreachable |

Retained size is particularly useful when identifying objects that keep large object graphs alive.

## **13. Node.js memory debugging**

For Node.js applications, start with:

```javascript
console.log(process.memoryUsage());
```

Example output structure:

```javascript
{
  rss: 150000000,
  heapTotal: 80000000,
  heapUsed: 55000000,
  external: 12000000,
  arrayBuffers: 8000000
}
```

| Property       | Meaning                                                    |
| -------------- | ---------------------------------------------------------- |
| `rss`          | Total resident memory used by the process                  |
| `heapTotal`    | Total V8 heap memory allocated                             |
| `heapUsed`     | V8 heap memory currently used                              |
| `external`     | Memory associated with native objects outside the V8 heap  |
| `arrayBuffers` | Memory associated with ArrayBuffers and SharedArrayBuffers |

### **Example: Monitor heap usage**

```javascript
setInterval(() => {
  const { rss, heapUsed, heapTotal, external } = process.memoryUsage();

  console.log({
    rssMB: (rss / 1024 / 1024).toFixed(2),
    heapUsedMB: (heapUsed / 1024 / 1024).toFixed(2),
    heapTotalMB: (heapTotal / 1024 / 1024).toFixed(2),
    externalMB: (external / 1024 / 1024).toFixed(2),
  });
}, 5000);
```

A steadily growing `heapUsed` after comparable workloads and GC cycles may indicate retention.

But rising RSS alone does not prove a JavaScript heap leak. Native allocations, buffers, fragmentation and runtime behavior can all affect it.

Useful tools:

```bash
node --inspect app.js
```

```bash
node --expose-gc app.js
```

The second option exposes `global.gc()` for diagnostic experiments in an appropriately configured process. Do not use forced GC as a production memory-management strategy.

## **14. Event Loop + Garbage Collection interaction**

Your original flow:

```plaintext
Task → Call Stack → Microtasks → GC → Render → Next Task
```

is too rigid.

GC is not a mandatory phase after every task or microtask checkpoint.

A better conceptual model:

```plaintext
JavaScript executes
       |
       v
Objects allocated / references changed
       |
       v
Runtime monitors memory pressure
       |
       v
GC work scheduled when appropriate
       |
       v
Some GC work may run:
- Incrementally
- Concurrently
- In parallel
- During pauses
       |
       v
JavaScript execution continues
```

### **Example**

```javascript
function processData() {
  let data = new Array(100000).fill("data");

  console.log(data.length);

  data = null;
}

processData();

setTimeout(() => {
  console.log("Timer completed");
}, 0);
```

After `processData()` returns, its local data reference is no longer needed.

The array becomes eligible for collection, assuming no other references exist.

But GC may happen before or after the timer callback, depending on runtime scheduling and memory pressure.

**Important:** GC can interrupt JavaScript execution for some phases, and modern V8 uses concurrent and incremental work to reduce the impact. It is not correct to say GC only runs when the call stack is empty.

## **15. Myths vs facts — Corrected**

| Myth                                     | Fact                                                                 |
| ---------------------------------------- | -------------------------------------------------------------------- |
| Every primitive is stored on the stack   | Physical representation is engine-dependent.                         |
| Every object is stored in the heap       | This is a useful model, but optimizations can eliminate allocations. |
| GC runs after every function             | No, GC scheduling is runtime-controlled.                             |
| Circular references cause leaks          | Not if the entire cycle is unreachable.                              |
| Closures always cause memory leaks       | Only unnecessary retention is a problem.                             |
| Setting a variable to null forces GC     | It only removes that reference.                                      |
| WeakMap guarantees immediate cleanup     | Collection timing is nondeterministic.                               |
| GC only runs when JS is idle             | Some GC work is concurrent or incremental; pauses can also occur.    |
| More memory means a memory leak          | Heap growth can be normal; investigate retention over time.          |
| FinalizationRegistry is reliable cleanup | Its callback timing is not guaranteed.                               |

## **16. Senior-level memory management interview scenarios**

Try to explain the diagnosis and fix for each.

**Interview practice**

0/10 revealed

**1. A React dashboard uses more memory every time the user navigates away and returns. How would you investigate?**

Reveal answer

**2. Two objects reference each other, but no other object references them. Can GC collect them?**

Reveal answer

**3. Heap usage grows, but there are no detached DOM nodes. What else could be responsible?**

Reveal answer

**4. A Node.js process has steadily growing RSS but stable heapUsed. Is this definitely a V8 memory leak?**

Reveal answer

**5. An application creates millions of short-lived objects. Which GC strategy helps?**

Reveal answer

**6. A WeakMap contains an object as a key. Can the key be garbage collected?**

Reveal answer

**7. Can FinalizationRegistry close a WebSocket reliably?**

Reveal answer

**8. A modal closes, but its DOM nodes remain in a heap snapshot. Is this necessarily a leak?**

Reveal answer

**9. Why can a closure retain a large array even after its outer function returns?**

Reveal answer

**10. Why shouldn't you manually force GC in production to fix memory growth?**

Reveal answer

Reveal all answers

## **17. Final revision cheat sheet**

| Concept              | Remember                                           |
| -------------------- | -------------------------------------------------- |
| Garbage collection   | Automatic memory reclamation                       |
| GC roots             | Starting points for reachability                   |
| Reachability         | Reference chain from a root                        |
| Mark-and-Sweep       | Identify live objects and reclaim unreachable ones |
| Generational GC      | Most objects die young                             |
| Minor GC             | Primarily young-generation collection              |
| Major GC             | Old-generation collection                          |
| Compaction           | Reduce memory fragmentation                        |
| Memory leak          | Unnecessary retained references                    |
| WeakMap              | Weak object keys                                   |
| WeakSet              | Weak object members                                |
| FinalizationRegistry | Nondeterministic finalization notification         |
| Heap snapshot        | Inspect retained objects and references            |
| Retained size        | Memory potentially held alive by an object         |

### **The five concepts to master for senior interviews**

1. **Reachability:** Why does an object remain alive?
2. **Generational GC:** Why does V8 separate young and old objects?
3. **Memory leaks:** How can reachable objects still be unwanted?
4. **Profiling:** How do you identify the retaining reference?
5. **React lifecycle:** How do you prevent timers, subscriptions, listeners and caches from outliving their components?

The most important principle:

**Don't try to control when garbage collection runs. Control the lifetime of your references and resources.**
