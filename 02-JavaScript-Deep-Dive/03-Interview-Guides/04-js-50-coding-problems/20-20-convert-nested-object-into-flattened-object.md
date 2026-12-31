## **20. Convert nested object into flattened object**

**Problem:**

```javascript
const input = {
  user: {
    name: "Alex",
    address: {
      city: "Pune",
    },
  },
};
```

Expected:

```javascript
{
  "user.name": "Alex",
  "user.address.city": "Pune"
}
```

**Implementation:**

```javascript
function flattenObject(object, prefix = "", result = {}) {
  for (const key of Object.keys(object)) {
    const value = object[key];

    const newKey = prefix ? `${prefix}.${key}` : key;

    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      flattenObject(value, newKey, result);
    } else {
      result[newKey] = value;
    }
  }

  return result;
}

console.log(flattenObject(input));
```

**Important edge cases:**

- Arrays.
- Null.
- Circular references.
- Keys containing dots.
- Date and other built-in objects.

**Optimization:** Track visited objects if circular references are possible. Define how arrays should be represented, such as `items.0.name`.

# **Part 3: Advanced JavaScript and design patterns**

