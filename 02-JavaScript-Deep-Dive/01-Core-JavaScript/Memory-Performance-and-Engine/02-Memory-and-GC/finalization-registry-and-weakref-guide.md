# `WeakRef` & `FinalizationRegistry` — Senior Memory Guide

> ES2021 advanced garbage-collection primitives — use **sparingly** for caches & external resource cleanup (never core app logic!).

---

## 1. How They Work Together

```js
const registry = new FinalizationRegistry((key) => {
  console.log(`Object for "${key}" was garbage collected`);
  cache.delete(key); // prune dead WeakRef shell
});

const cache = new Map();

function setCached(key, obj) {
  cache.set(key, new WeakRef(obj));
  registry.register(obj, key);
}

function getCached(key) {
  return cache.get(key)?.deref(); // returns `obj` or `undefined` if GC'd
}
```

## 2. Key Differences vs `WeakMap`

| Feature | `WeakMap` | `WeakRef` + `FinalizationRegistry` |
| :--- | :--- | :--- |
| Key must be object/non-registered symbol | Yes | Registry tracks object lifetime by string/value token |
| Can you look up by **string key**? | No | Yes (cache key → `WeakRef(obj)`) |
| Guaranteed callback timing? | N/A | **No!** GC is non-deterministic; callback may never run |

## 3. Self-Check Question
### Q1. Why should you never rely on `FinalizationRegistry` to close DB connections or file handles?
<details><summary>Show Answer</summary>

Garbage collection timing is unpredictable and not guaranteed before process exit. Use deterministic cleanup (`try/finally`, `AbortController`, or ES `using` / `await using` Explicit Resource Management).
</details>
