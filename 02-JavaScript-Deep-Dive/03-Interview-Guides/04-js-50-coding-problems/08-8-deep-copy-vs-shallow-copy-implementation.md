# Deep copy vs shallow copy implementation

## **8. Deep copy vs shallow copy implementation**

**Shallow copy:** Copies only the first level. Nested objects remain shared.

```javascript
const original = {
  name: "Alex",
  address: {
    city: "Pune",
  },
};

const shallow = { ...original };

shallow.address.city = "Mumbai";

console.log(original.address.city);
// Mumbai
```

**Deep copy:** Creates independent nested data.

For supported JavaScript data types, use:

```javascript
const deep = structuredClone(original);

deep.address.city = "Delhi";

console.log(original.address.city);
// Pune
```

A simplified recursive implementation:

```javascript
function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== "object") {
    return value;
  }

  if (seen.has(value)) {
    return seen.get(value);
  }

  if (value instanceof Date) {
    return new Date(value.getTime());
  }

  if (value instanceof RegExp) {
    return new RegExp(value.source, value.flags);
  }

  if (Array.isArray(value)) {
    const result = [];
    seen.set(value, result);

    value.forEach((item, index) => {
      result[index] = deepClone(item, seen);
    });

    return result;
  }

  const result = Object.create(Object.getPrototypeOf(value));

  seen.set(value, result);

  Reflect.ownKeys(value).forEach((key) => {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);

    if ("value" in descriptor) {
      descriptor.value = deepClone(descriptor.value, seen);
    }

    Object.defineProperty(result, key, descriptor);
  });

  return result;
}
```

This is still not a complete clone for all built-in types. Map, Set, typed arrays, DOM nodes, private class fields and custom object semantics need additional handling.

**Interview tip:** `JSON.parse(JSON.stringify(obj))` is not a universal deep-cloning solution. It loses or changes values such as `undefined`, functions, symbols, Dates and special object types, and fails with circular references.

