# How to compare two objects in JavaScript

### 3. How to compare two objects in JavaScript

In JavaScript, objects are compared by reference, not by structure or content. `{} === {}` is `false`.

1. **Shallow Comparison** (compares keys and primitive values one level deep):

```javascript
function shallowEqual(obj1, obj2) {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;
  return keys1.every(key => Object.is(obj1[key], obj2[key]));
}

```

1. **Deep Comparison** (recursive equality traversal):

```javascript
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) return false;

  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);
  if (keysA.length !== keysB.length) return false;

  return keysA.every(key => deepEqual(a[key], b[key]));
}

```

1. **`JSON.stringify(a) === JSON.stringify(b)` Caveat**:

* Works only for basic JSON-safe objects.
* Fails if keys are in a different insertion order (`{ a: 1, b: 2 }` vs `{ b: 2, a: 1 }`).
* Drops `undefined`, functions, symbols, and throws errors on circular references.

---

