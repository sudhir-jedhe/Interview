# Compare two objects deeply

## **32. Compare two objects deeply**

```javascript
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;

  if (
    a === null ||
    b === null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!Object.hasOwn(b, key) || !deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
}

const a = {
  user: {
    name: "Alex",
    address: { city: "Pune" },
  },
};

const b = {
  user: {
    name: "Alex",
    address: { city: "Pune" },
  },
};

console.log(deepEqual(a, b)); // true
```

**Optimization:** Track previously compared object pairs to handle circular references. Define explicit handling for Date, Map, Set, RegExp and property descriptors.

