***How do you unflatten a single-level object with dot-notation keys back into a deeply nested object in JavaScript?.md***

To reconstruct a deeply nested object from a flattened, dot-notation key-value map, split each path by `.` (or bracket indices) and recursively traverse or instantiate the nested containers (objects or arrays).

---

### Implementation

```javascript
function unflattenObject(flatObj) {
  const result = {};

  for (const path in flatObj) {
    if (!Object.prototype.hasOwnProperty.call(flatObj, path)) continue;

    // Split keys by dot notation or array bracket notation: 'a.b[0].c' -> ['a', 'b', '0', 'c']
    const keys = path.replace(/\[(\w+)\]/g, '.$1').split('.');
    let current = result;

    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const isLast = i === keys.length - 1;

      if (isLast) {
        current[key] = flatObj[path];
      } else {
        const nextKey = keys[i + 1];
        // If next segment is numeric, prepare an array; otherwise an object
        const isNextKeyIndex = !isNaN(Number(nextKey));

        if (!(key in current) || typeof current[key] !== 'object' || current[key] === null) {
          current[key] = isNextKeyIndex ? [] : {};
        }

        current = current[key];
      }
    }
  }

  return result;
}

```

---

### Example & Output

```javascript
const flatUser = {
  "name": "Sudhir",
  "age": 35,
  "address.city": "Pune",
  "address.pincode": 411033,
  "address.geo.lat": 18.5204,
  "address.geo.lng": 73.8567,
  "skills.0": "JavaScript",
  "skills.1": "React",
  "meta.isActive": true,
  "meta.tags": []
};

const nestedUser = unflattenObject(flatUser);
console.log(JSON.stringify(nestedUser, null, 2));

```

**Console Output:**

```json
{
  "name": "Sudhir",
  "age": 35,
  "address": {
    "city": "Pune",
    "pincode": 411033,
    "geo": {
      "lat": 18.5204,
      "lng": 73.8567
    }
  },
  "skills": [
    "JavaScript",
    "React"
  ],
  "meta": {
    "isActive": true,
    "tags": []
  }
}

```

---

### Key Mechanics

* **Regex Path Normalization (`replace(/\[(\w+)\]/g, '.$1')`):** Handles both `skills.0` and `skills[0]` uniformly by converting brackets into standard dot segments.
* **Array vs Object Detection (`!isNaN(Number(nextKey))`):** Checks the upcoming token; if it represents a valid numeric index, it initializes `[]` instead of `{}`.
* **Pointer Navigation (`current = current[key]`):** Walks down the tree by updating the reference pointer until the leaf property is set.

# **JavaScript: Unflatten a Single-Level Object into a Nested Object**

Your implementation has the right basic approach: split each dot-notation path, traverse the result, create intermediate containers, and assign the final value.

For a senior JavaScript interview, there are several important edge cases to address:

1. Distinguishing arrays from objects.
2. Handling numeric-looking object keys.
3. Handling conflicting paths.
4. Preventing prototype pollution.
5. Supporting empty keys and special property names.
6. Preserving existing nested values.

Let's build a more robust implementation.

## **1. Real-world interview scenario**

Imagine an API returns flattened customer information:

```javascript
const flatUser = {
  "name": "Alex",
  "address.city": "Pune",
  "address.geo.lat": 18.5204,
  "address.geo.lng": 73.8567,
  "skills.0": "JavaScript",
  "skills.1": "React",
  "projects.0.name": "Banking App",
  "projects.0.status": "Active"
};
```

Your task is to reconstruct this structure:

```javascript
{
  name: "Alex",
  address: {
    city: "Pune",
    geo: {
      lat: 18.5204,
      lng: 73.8567
    }
  },
  skills: ["JavaScript", "React"],
  projects: [
    {
      name: "Banking App",
      status: "Active"
    }
  ]
}
```

## **2. Recommended implementation**

This implementation supports dot notation and numeric array indices.

Recommended solution

```javascript
function unflattenObject(flatObj) {
  const result = {};

  for (const [path, value] of Object.entries(flatObj)) {
    const keys = path.split(".");

    let current = result;

    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const isLast = i === keys.length - 1;

      // Prevent prototype pollution
      if (
        key === "__proto__" ||
        key === "constructor" ||
        key === "prototype"
      ) {
        throw new Error("Unsafe property path");
      }

      if (isLast) {
        current[key] = value;
        continue;
      }

      const nextKey = keys[i + 1];

      const nextIsArrayIndex =
        /^(0|[1-9]\d*)$/.test(nextKey);

      if (
        current[key] === undefined ||
        current[key] === null
      ) {
        current[key] = nextIsArrayIndex ? [] : {};
      }

      if (typeof current[key] !== "object") {
        throw new Error(`Path conflict at: ${key}`);
      }

      current = current[key];
    }
  }

  return result;
}
```

## **3. Test the implementation**

```javascript
const flatUser = {
  name: "Alex",
  age: 30,

  "address.city": "Pune",
  "address.pincode": 411033,

  "address.geo.lat": 18.5204,
  "address.geo.lng": 73.8567,

  "skills.0": "JavaScript",
  "skills.1": "React",

  "projects.0.name": "Banking App",
  "projects.0.status": "Active",

  "meta.isActive": true
};

console.log(
  unflattenObject(flatUser)
);
```

Expected output:

```javascript
{
  name: "Alex",
  age: 30,

  address: {
    city: "Pune",
    pincode: 411033,
    geo: {
      lat: 18.5204,
      lng: 73.8567
    }
  },

  skills: [
    "JavaScript",
    "React"
  ],

  projects: [
    {
      name: "Banking App",
      status: "Active"
    }
  ],

  meta: {
    isActive: true
  }
}
```

## **4. How the algorithm works**

Consider this input:

```javascript
{
  "user.address.city": "Pune"
}
```

The path is split:

```javascript
["user", "address", "city"]
```

The traversal works like this:

**Step 1:** Initialize the result.

`result = {}`

**Step 2:** Create the `user` object.

`result.user = {}`

**Step 3:** Create the `address` object.

`result.user.address = {}`

**Step 4:** Assign the final value.

`result.user.address.city = "Pune"`

Final structure:

```javascript
{
  user: {
    address: {
      city: "Pune"
    }
  }
}
```

## **5. Important edge cases**

| Input path                 | Expected behavior                                |
| -------------------------- | ------------------------------------------------ |
| `"user.name"`              | Nested object                                    |
| `"skills.0"`               | Array                                            |
| `"projects.0.name"`        | Array containing an object                       |
| `"user.active"`            | Boolean value preserved                          |
| `"user.value"` with `null` | Null preserved                                   |
| `"user"` and `"user.name"` | Conflict; depends on input order                 |
| `"a..b"`                   | Empty path segment; reject or explicitly support |
| `"__proto__.polluted"`     | Reject unsafe path                               |

### **Edge case 1: Numeric object keys**

Consider:

```javascript
{
  "users.123.name": "Alex"
}
```

Should `users` be an array or an object?

This is ambiguous. Numeric path segments alone cannot reliably distinguish array indices from numeric object keys.

Our implementation treats canonical numeric segments as array indices. For a production utility, an explicit schema or path metadata is preferable.

### **Edge case 2: Conflicting paths**

```javascript
const input = {
  "user": "Alex",
  "user.name": "John"
};
```

The two paths conflict because `user` cannot simultaneously be a string and an object.

A robust implementation should reject conflicting paths instead of silently overwriting data.

### **Edge case 3: Sparse arrays**

```javascript
const input = {
  "skills.0": "JavaScript",
  "skills.3": "React"
};

console.log(unflattenObject(input));
```

Result:

```javascript
{
  skills: [
    "JavaScript",
    <2 empty items>,
    "React"
  ]
}
```

The missing indexes are sparse array slots, not explicit `undefined` values.

## **6. Complexity analysis**

Let:

* \\(N\\) = number of flattened properties.
* \\(D\\) = average number of path segments.

| Operation            | Complexity |
| -------------------- | ---------- |
| Iterate over entries | O(N)       |
| Split each path      | O(D)       |
| Traverse each path   | O(D)       |
| Total                | O(N × D)   |

Space complexity is proportional to the number of nodes created in the nested structure.

## **7. Senior JavaScript interview questions**

**Q1. Why use&#x20;**`Object.entries()`**&#x20;instead of&#x20;**`for...in`**?**

`Object.entries()` only processes own enumerable string-keyed properties, avoiding inherited enumerable properties.

**Q2. Why use a regular expression to identify array indices?**

```javascript
/^(0|[1-9]\d*)$/.test(key)
```

It avoids treating values such as `"1.5"`, `"-1"` and `"01"` as standard array indices.

**Q3. Why is prototype pollution dangerous?**

Unsafe paths such as `__proto__.polluted` can modify object prototype-related behavior if assigned without proper protection.

**Q4. Can this algorithm preserve empty arrays and empty objects?**

Not from ordinary flattened leaf paths alone. For example, an empty array has no leaf entries. You need additional metadata or an explicit representation.

**Q5. Can we support bracket notation like&#x20;**`users[0].name`**?**

Yes, but use a proper path parser if keys can contain dots, brackets, or escaped characters. A simple regex is insufficient for every possible property name.

## **8. Interview practice**

**1. What is the time complexity when there are N paths and average depth D?**

O(N)

O(N × D)

O(D²)

**2. What does \`skills.0\` normally create in this implementation?**

An object

An array

A string

**3. Can a flattened object represent an empty nested object without additional metadata?**

Yes, always

No, not from leaf paths alone

**4. Why reject \`\_\_proto\_\_\` in untrusted paths?**

To prevent prototype pollution

To improve performance

To make arrays immutable

Check answers

**Senior interview takeaway:** Unflattening is a tree-construction problem. The key is to traverse each path, create the correct container at each level, preserve leaf values, and explicitly handle ambiguous paths and unsafe property names.
