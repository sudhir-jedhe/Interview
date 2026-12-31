# **Senior JavaScript Interview Answers: Advanced HOFs**

These six questions test whether you understand not only how HOFs work, but also how to make them reliable in real-world applications.

## **1. Why should async memoization cache the Promise instead of only the resolved value?**

**Interview answer:**

We cache the Promise immediately to prevent duplicate requests when multiple calls happen concurrently with the same arguments.

If we cache only the resolved value, every call made before the first request finishes can start another API request.

### **Incorrect implementation**

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return async function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = await fn(...args);

    cache.set(key, result);

    return result;
  };
}
```

### **What goes wrong?**

```javascript
const fetchUser = memoizeAsync(async id => {
  console.log("API called:", id);

  return { id, name: "Alex" };
});

fetchUser(101);
fetchUser(101);
fetchUser(101);
```

All three calls can start separate API requests because the cache is populated only after `await fn(...args)` completes.

### **Correct implementation**

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = Promise.resolve().then(() => fn.apply(this, args));

    cache.set(key, promise);

    return promise;
  };
}
```

Now all three calls share the same Promise.

**Request deduplication**

Request 1: `fetchUser(101)`

Request 2: `fetchUser(101)`

Request 3: `fetchUser(101)`

**Same cached Promise**

**One API request**

All three callers receive the same result.

**Important:** A rejected Promise should usually be removed from the cache so that a later call can retry.

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = Promise.resolve()
      .then(() => fn.apply(this, args))
      .catch(error => {
        if (cache.get(key) === promise) {
          cache.delete(key);
        }

        throw error;
      });

    cache.set(key, promise);

    return promise;
  };
}
```

**Real-world example:** A dashboard has three components requesting the same user profile. Promise caching prevents three duplicate API calls.

## **2. What happens if two requests with different arguments produce the same **`JSON.stringify()`** key?**

**Interview answer:**

This creates a cache-key collision. The memoization function may return the result of one request for a different request, causing incorrect application data.

### **Example**

```javascript
const cache = new Map();

function getKey(args) {
  return JSON.stringify(args);
}

console.log(getKey([undefined])); // [null]
console.log(getKey([null]));      // [null]
```

The arguments are different:

- First call: `undefined`
- Second call: `null`

But their serialized keys are identical.

### **Another example**

```javascript
console.log(
  JSON.stringify([{ a: undefined }])
); // [{}]

console.log(
  JSON.stringify([{}])
); // [{}]
```

Other limitations include:

- Circular references cause an error.
- `BigInt` cannot be serialized by default.
- Functions and symbols are not represented reliably.
- Object identity and serialization semantics differ.
- Different `this` receivers may produce different results for identical arguments.

### **Better approach: Nested Map**

For many memoization use cases, nested Maps preserve argument identity and distinguish primitive values.

```javascript
function memoize(fn) {
  const root = new Map();
  const RESULT = Symbol("result");

  return function (...args) {
    let node = root;

    for (const arg of args) {
      if (!node.has(arg)) {
        node.set(arg, new Map());
      }

      node = node.get(arg);
    }

    if (node.has(RESULT)) {
      return node.get(RESULT);
    }

    const result = fn.apply(this, args);

    node.set(RESULT, result);

    return result;
  };
}
```

Example:

```javascript
const getValue = memoize(value => {
  console.log("Calculating...");
  return String(value);
});

getValue(undefined);
getValue(null);
getValue(undefined);
```

The first two calls are distinct; the third reuses the first result.

**Important:** Nested Maps use object identity for object arguments. They do not treat two separately created objects with identical properties as equivalent. The cache must also account for `this` if the wrapped function depends on its receiver.

**Senior interview takeaway:** A cache key must represent the actual inputs that determine the result. Serialization is not automatically a safe key strategy.

## **3. How would you prevent a stale API response from overwriting newer search results?**

**Interview answer:**

I would use `AbortController` to cancel the previous request and a request identifier to ensure that only the latest request can update the UI.

### **The problem**

Imagine a user types:

1. `R`
2. `Re`
3. `React`

The requests might finish in a different order:

| Request | Query | Completion |
| ------- | ----- | ---------- |
| 1       | R     | 3rd        |
| 2       | Re    | 2nd        |
| 3       | React | 1st        |

Without protection, the oldest response might overwrite the latest search results.

