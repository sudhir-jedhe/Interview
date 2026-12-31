### Question 70: What commonly causes memory leaks in browser JavaScript, and how would you investigate them?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** Memory leaks occur when obsolete objects remain strongly reachable from live GC roots via forgotten event listeners, active timers/subscriptions, detached DOM nodes, unbounded caches, or unintended closures.
- **Detailed Explanation:**
- Modern mark-and-sweep garbage collectors reclaim unreachable circular references automatically; leaks stem from **unintended reachability**.
- **Investigation Workflow:** Reproduce the leak in Chrome DevTools **Memory** tab, take baseline and post-action **Heap Snapshots**, use the **Comparison** view to find growing retained objects, and inspect the **Retainers** tree to locate the root holding the reference.

- **Example:**

```javascript
// Leak: Detached DOM node held by closure/variable
let detachedDiv = document.createElement("div");
document.body.appendChild(detachedDiv);
document.body.removeChild(detachedDiv);
// `detachedDiv` cannot be GC'd until nulled out:
detachedDiv = null;
```

- **Interview Finish:** Emphasize lifecycle cleanup (`removeEventListener`, `clearInterval`, `AbortController`) and bounded caches (`LRU` or `WeakMap`).

---

# 3. Advanced JavaScript Interview Questions

