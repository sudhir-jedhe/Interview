***print all keys of a nested object without using Object.keys().md***

To print all keys of a nested object without using `Object.keys()`, you can use a **`for...in` loop** combined with **recursion**.

The `for...in` loop iterates over all enumerable properties of an object, and `hasOwnProperty` ensures that only the object's own properties are accessed, ignoring properties inherited from the prototype chain.

---

### Implementation (Recursion + `for...in`)

```javascript
function getAllKeys(obj) {
  for (let key in obj) {
    // Check if the property belongs directly to the object (not inherited)
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      console.log(key);

      // If the value is a nested object (and not null), recurse deeper
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        getAllKeys(obj[key]);
      }
    }
  }
}

```

---

### Example & Output

```javascript
const user = {
  name: "Sudhir",
  age: 35,
  address: {
    city: "Pune",
    pincode: 411033,
    geo: {
      lat: 18.5204,
      lng: 73.8567
    }
  },
  skills: ["JavaScript", "React"]
};

getAllKeys(user);

```

**Console Output:**

```text
name
age
address
city
pincode
geo
lat
lng
skills
0
1

```

*(Note: In JavaScript, Arrays are also objects, so their numeric indices `0`, `1` are treated and printed as keys.)*

---

### Variant: Skip Array Indices (Objects Only)

If you only want keys from plain objects and want to exclude array indices:

```javascript
function getObjectOnlyKeys(obj) {
  for (let key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      console.log(key);

      // Recurse only into non-array objects
      if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
        getObjectOnlyKeys(obj[key]);
      }
    }
  }
}

```

---

### Alternative Method: `Reflect.ownKeys()`

If you want to avoid `for...in` as well (while still avoiding `Object.keys()`):

```javascript
function getAllKeysUsingReflect(obj) {
  if (typeof obj !== 'object' || obj === null) return;

  const keys = Reflect.ownKeys(obj);
  for (const key of keys) {
    console.log(String(key));
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      getAllKeysUsingReflect(obj[key]);
    }
  }
}

```

# **Print All Keys of a Nested Object Without Using&#x20;**`Object.keys()`

Your implementation is correct for ordinary nested objects. It uses `for...in`, recursion, and `hasOwnProperty()` to traverse nested properties.

For a senior JavaScript interview, let's improve it to handle circular references, arrays, symbols, and different object types.

## **1. Basic solution using recursion**

```javascript
function getAllKeys(obj) {
  if (obj === null || typeof obj !== "object") {
    return;
  }

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      console.log(key);

      if (typeof obj[key] === "object" && obj[key] !== null) {
        getAllKeys(obj[key]);
      }
    }
  }
}
```

### **Example**

```javascript
const user = {
  name: "John",
  age: 35,
  address: {
    city: "Pune",
    pincode: 411033,
    geo: {
      lat: 18.5204,
      lng: 73.8567
    }
  },
  skills: ["JavaScript", "React"]
};

getAllKeys(user);
```

Output:

```plaintext
name
age
address
city
pincode
geo
lat
lng
skills
0
1
```

Arrays are objects in JavaScript, so their enumerable index properties are also visited.

## **2. Improved solution — Handle circular references**

Your original implementation has one important limitation: circular references can cause infinite recursion.

Consider:

```javascript
const user = {
  name: "John"
};

user.address = {
  city: "Pune",
  parent: user
};
```

Here, `user.address.parent` points back to `user`.

We can solve this using `WeakSet`.

```javascript
function getAllKeys(obj, visited = new WeakSet()) {
  if (obj === null || typeof obj !== "object") {
    return;
  }

  if (visited.has(obj)) {
    return;
  }

  visited.add(obj);

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      console.log(key);

      getAllKeys(obj[key], visited);
    }
  }
}
```

**Why WeakSet?**

- Tracks objects already visited.
- Prevents infinite recursion.
- Avoids keeping additional strong references to objects solely for tracking.
- Works with circular references.

## **3. Solution without&#x20;**`Object.keys()`**&#x20;or&#x20;**`for...in`

If the interviewer specifically asks you to avoid both methods, use `Reflect.ownKeys()`.

```javascript
function getAllKeys(obj, visited = new WeakSet()) {
  if (obj === null || typeof obj !== "object") {
    return;
  }

  if (visited.has(obj)) return;

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    console.log(key);

    getAllKeys(obj[key], visited);
  }
}
```

Unlike `for...in`, `Reflect.ownKeys()` includes:

- Own enumerable properties.
- Own non-enumerable properties.
- Own symbol properties.

It does not include inherited properties.

## **4. Skip array indexes and traverse only objects**

If you want to print properties of nested objects but exclude array indexes:

```javascript
function getObjectKeys(obj, visited = new WeakSet()) {
  if (
    obj === null ||
    typeof obj !== "object" ||
    Array.isArray(obj)
  ) {
    return;
  }

  if (visited.has(obj)) return;

  visited.add(obj);

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      console.log(key);

      getObjectKeys(obj[key], visited);
    }
  }
}
```

This skips array traversal entirely, including arrays nested inside objects.

## **5. Important edge cases**

| Scenario             | Expected behavior                                      |
| -------------------- | ------------------------------------------------------ |
| Empty object `{}`    | No output                                              |
| Nested object        | Recursively prints keys                                |
| Array                | Prints indexes with `for...in`                         |
| `null`               | Safely ignored                                         |
| Primitive value      | Safely ignored                                         |
| Inherited properties | Ignored using `hasOwnProperty`                         |
| Circular reference   | Handled using `WeakSet`                                |
| Symbol keys          | Ignored by `for...in`; included by `Reflect.ownKeys()` |
| Non-enumerable keys  | Ignored by `for...in`; included by `Reflect.ownKeys()` |

**Important:** If objects contain getters, accessing `obj[key]` can execute getter code. The examples above are intended for ordinary data objects.

## **6. Complexity analysis**

Let `N` be the total number of enumerable properties visited across all unique objects.

| Complexity      | Value                                       |
| --------------- | ------------------------------------------- |
| Time            | O(N)                                        |
| Auxiliary space | O(D + U)                                    |
| D               | Maximum recursion depth                     |
| U               | Number of unique objects tracked in WeakSet |

The recursion stack uses O(D) space, and the visited set tracks up to O(U) objects.

## **7. Senior JavaScript interview questions**

**1. Why do we use Object.prototype.hasOwnProperty.call()?**

Hide answer

It safely checks own properties, even when the object has a null prototype or overrides its own hasOwnProperty method.

**2. Why can recursion cause an infinite loop?**

Hide answer

Circular references can lead the traversal back to an object already being processed. WeakSet prevents revisiting it.

**3. Does for...in include inherited properties?**

Hide answer

Yes. It iterates enumerable string-keyed properties from the object and its prototype chain. Use an own-property check to exclude inherited properties.

**4. Does for...in print symbol keys?**

Hide answer

No. for...in only iterates enumerable string-keyed properties.

**5. What is the difference between Object.keys() and Reflect.ownKeys()?**

Hide answer

Object.keys() returns own enumerable string keys. Reflect.ownKeys() returns all own string and symbol keys, including non-enumerable ones.

**6. Why are arrays also traversed by the original function?**

Hide answer

Arrays are objects, and their enumerable index properties are visited by for...in.

**7. How would you avoid recursion for a deeply nested object?**

Hide answer

Use an explicit stack and iterative traversal instead of recursive function calls.

## **8. My recommendation for interviews**

Remember these three approaches:

| Requirement                             | Recommended approach            |
| --------------------------------------- | ------------------------------- |
| Basic nested object traversal           | `for...in` + own-property check |
| Handle circular references              | Recursion + `WeakSet`           |
| Include symbols and non-enumerable keys | `Reflect.ownKeys()` + `WeakSet` |

**Senior interview takeaway:** Don't just demonstrate recursion. Explain how you prevent prototype-chain traversal, handle circular references, distinguish arrays from objects, and account for symbol and non-enumerable properties.
