***Object.seal() and Object.freeze() and Object.preventExtension.md***

In JavaScript, both `Object.seal()` and `Object.freeze()` are used to make objects immutable, but they offer different levels of protection. Let's explore the differences between `Object.seal()` and `Object.freeze()`, along with the third method, `Object.preventExtensions()`, to give a more comprehensive view.

### 1. **`Object.seal()`**

The `Object.seal()` method prevents new properties from being added to an object and marks all existing properties as **non-configurable**. However, the values of existing properties can still be modified as long as they are writable.

#### Key Features of `Object.seal()`

- **Prevents new properties** from being added to the object.
- **Marks all existing properties as non-configurable**. This means you can't delete or reconfigure the properties.
- **Does not make properties immutable**. You can still change the values of existing properties if they are writable.

#### Example

```javascript
const obj = {
  name: 'John',
  age: 30
};

Object.seal(obj);

obj.age = 35; // Allowed: property value can be modified
obj.city = 'New York'; // Not Allowed: can't add new properties
delete obj.name; // Not Allowed: can't delete properties
console.log(obj); // Output: { name: 'John', age: 35 }
```

#### Summary

- **Can change property values** (if the properties are writable).
- **Cannot add or delete properties**.
- **Cannot reconfigure properties** (e.g., change a data property to an accessor property).

---

### 2. **`Object.freeze()`**

The `Object.freeze()` method makes an object **deeply immutable** by freezing its properties. This method is more restrictive than `Object.seal()`. It not only prevents adding/deleting properties but also makes the existing properties **non-writable**, **non-configurable**, and **non-enumerable** (i.e., can't modify the values or properties).

#### Key Features of `Object.freeze()`

- **Prevents new properties** from being added.
- **Prevents existing properties from being modified**.
- **Prevents existing properties from being deleted**.
- **Makes properties non-writable, non-configurable, and non-enumerable**.

#### Example

```javascript
const obj = {
  name: 'John',
  age: 30
};

Object.freeze(obj);

obj.age = 35; // Not Allowed: cannot modify values
obj.city = 'New York'; // Not Allowed: can't add new properties
delete obj.name; // Not Allowed: can't delete properties
console.log(obj); // Output: { name: 'John', age: 30 }
```

#### Summary

- **Cannot modify property values** (even if they are writable).
- **Cannot add or delete properties**.
- **Cannot reconfigure properties** (e.g., cannot change property descriptors).

---

### 3. **`Object.preventExtensions()`**

The `Object.preventExtensions()` method prevents new properties from being added to an object, but it does **not affect the ability to modify existing properties**. This is a less restrictive method compared to `seal()` and `freeze()`.

#### Key Features of `Object.preventExtensions()`

- **Prevents new properties** from being added to the object.
- **Allows existing properties to be modified**.
- **Does not prevent deletion of properties**.

#### Example

```javascript
const obj = {
  name: 'John',
  age: 30
};

Object.preventExtensions(obj);

obj.age = 35; // Allowed: property value can be modified
obj.city = 'New York'; // Not Allowed: can't add new properties
delete obj.name; // Allowed: can delete existing properties
console.log(obj); // Output: { age: 35 }
```

#### Summary

- **Can modify existing properties** (if they are writable).
- **Cannot add new properties**.
- **Can delete existing properties**.

---

### **Comparison Table:**

| Method                           | Adds New Properties | Modifies Existing Properties | Deletes Properties | Makes Properties Non-Configurable |
| -------------------------------- | ------------------- | ---------------------------- | ------------------ | --------------------------------- |
| **`Object.preventExtensions()`** | No                  | Yes                          | Yes                | No                                |
| **`Object.seal()`**              | No                  | Yes (if writable)            | No                 | Yes                               |
| **`Object.freeze()`**            | No                  | No                           | No                 | Yes                               |

### **Key Differences**

1. **Adding New Properties:**
   - `Object.preventExtensions()`: Allows modification of existing properties but prevents adding new ones.
   - `Object.seal()`: Prevents adding new properties and marks properties as non-configurable.
   - `Object.freeze()`: Prevents adding new properties and makes all properties immutable, including preventing modifications to existing ones.

2. **Modifying Existing Properties:**
   - `Object.preventExtensions()`: Allows modification of existing properties.
   - `Object.seal()`: Allows modification if properties are writable.
   - `Object.freeze()`: Does not allow modification of existing properties (even if writable).

3. **Deleting Properties:**
   - `Object.preventExtensions()`: Allows deleting existing properties.
   - `Object.seal()`: Does not allow deletion of properties.
   - `Object.freeze()`: Does not allow deletion of properties.

4. **Configuring Properties:**
   - `Object.preventExtensions()`: No impact on property configurations.
   - `Object.seal()`: Makes properties non-configurable (cannot redefine or change descriptors).
   - `Object.freeze()`: Makes properties non-configurable, non-writable, and non-enumerable.

---

### **Practical Use Cases:**

1. **`Object.preventExtensions()`**:
   Use this when you want to ensure no new properties are added to an object, but you still want to allow modifications to the existing properties. For example, you might use it to lock the object structure but allow changes to data.

2. **`Object.seal()`**:
   Use this when you want to ensure the structure of an object is fixed, but you still want to modify the values of the properties. This can be useful when you're working with objects that need to remain consistent in terms of their properties, but the values are expected to change over time.

3. **`Object.freeze()`**:
   Use this when you need to make an object **completely immutable**, meaning no changes to its properties, no additions, and no deletions. This is useful when you need to guarantee the integrity of an object and prevent any accidental modifications.

---

### **Final Thoughts:**

- **`Object.preventExtensions()`** is the least restrictive of the three methods, allowing modification of existing properties but preventing additions.
- **`Object.seal()`** provides more security by disallowing property deletions and additions but still allows modification of writable properties.
- **`Object.freeze()`** offers the highest level of protection, making the object fully immutable.

By understanding these differences, you can choose the appropriate method based on your needs for object immutability and protection.

The explanation covers the mechanics, syntax, and comparison table well. However, two crucial technical details in the explanation contain common misconceptions that come up in technical interviews:

### 1. `Object.freeze()` does **NOT** make properties non-enumerable

`Object.freeze()` sets `configurable: false` and `writable: false`, but **it preserves the existing `enumerable` flag** of each property. If a property was enumerable before calling `Object.freeze()`, it remains enumerable after being frozen (e.g., `Object.keys(frozenObj)` still works as normal).

### 2. `Object.freeze()` is **shallow**, not "deeply immutable"

`Object.freeze()` only locks top-level properties. If a property holds a reference to a nested object or array, that nested object can still be mutated unless it is explicitly frozen as well:

```javascript
const obj = Object.freeze({
  user: { name: "John" } // Nested object
});

obj.user.name = "Pete"; // ⚠️ Allowed! Nested objects remain mutable.

```

---

### Core Distinction Overview

To keep the key differences straightforward:

```
                  ┌──────────────────────┐
                  │ preventExtensions()  │ ──> Prevents new properties
                  └──────────┬───────────┘
                             │
                  ┌──────────▼───────────┐
                  │       seal()         │ ──> Prevents additions + DELETIONS
                  └──────────┬───────────┘     (sets configurable: false)
                             │
                  ┌──────────▼───────────┐
                  │      freeze()        │ ──> Prevents additions + deletions + MODIFICATIONS
                  └──────────────────────┘     (sets configurable: false & writable: false)

```

---

### Corrected Feature & Property Descriptor Matrix

| Method                           | Can Add Properties? | Can Delete Properties? | Can Modify Values? | Descriptor Changes Applied                                                                            |
| -------------------------------- | ------------------- | ---------------------- | ------------------ | ----------------------------------------------------------------------------------------------------- |
| **`Object.preventExtensions()`** | ❌                   | ✅                      | ✅                  | `[[Extensible]]` internal slot set to `false`. Descriptors unchanged.                                 |
| **`Object.seal()`**              | ❌                   | ❌                      | ✅ *(if writable)*  | Sets `configurable: false` on all own properties.                                                     |
| **`Object.freeze()`**            | ❌                   | ❌                      | ❌                  | Sets `configurable: false` **and** `writable: false` on all own properties. Keeps `enumerable` as-is. |

---

### Modern Deep Immutability Pattern

Since native `Object.freeze()` is shallow, achieving true deep immutability requires a recursive helper function:

```javascript
function deepFreeze(object) {
  // Retrieve property names defined on object
  const propNames = Reflect.ownKeys(object);

  // Freeze properties before freezing self
  for (const name of propNames) {
    const value = object[name];
    if ((value && typeof value === "object") || typeof value === "function") {
      deepFreeze(value);
    }
  }

  return Object.freeze(object);
}

```

# **Object.preventExtensions() vs Object.seal() vs Object.freeze()**

Your corrected explanation is technically much better. The two misconceptions you identified are important senior JavaScript interview topics.

There are a few additional details worth adding, especially around property descriptors, strict mode, nested objects, and the `deepFreeze()` implementation.

## **1. Core differences**

**1. Object.preventExtensions()**

Least restrictive

Prevents adding properties. Existing properties can still be modified or deleted if their descriptors permit it.

**2. Object.seal()**

Medium restriction

Prevents additions and deletions. Existing writable property values can still change.

**3. Object.freeze()**

Most restrictive

Prevents additions, deletions, and changes to existing data property values.

### **Comparison table**

| Feature                        | preventExtensions | seal            | freeze |
| ------------------------------ | ----------------- | --------------- | ------ |
| Add properties                 | No                | No              | No     |
| Delete properties              | Yes\*             | No              | No     |
| Modify data values             | Yes\*             | Yes\*           | No     |
| Change writable descriptor     | Yes\*             | Yes\*           | No     |
| Change configurable descriptor | Yes\*             | No              | No     |
| Change enumerable descriptor   | Yes\*             | No              | No     |
| Extensible                     | No                | No              | No     |
| Sealed                         | Not necessarily   | Yes             | Yes    |
| Frozen                         | Not necessarily   | Not necessarily | Yes    |

`*` Subject to the property's existing descriptor restrictions.

**Important:** `Object.seal()` and `Object.freeze()` also prevent extensions.

## **2. Property descriptor differences**

Let's examine what happens to property descriptors.

```javascript
const obj = {
  name: "John"
};

console.log(Object.getOwnPropertyDescriptor(obj, "name"));
```

Initially:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

### **After preventExtensions()**

```javascript
Object.preventExtensions(obj);

console.log(Object.getOwnPropertyDescriptor(obj, "name"));
```

Result:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

Only the object's extensibility changes.

### **After seal()**

```javascript
const obj = { name: "John" };

Object.seal(obj);

console.log(Object.getOwnPropertyDescriptor(obj, "name"));
```

Result:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: false
}
```

### **After freeze()**

```javascript
const obj = { name: "John" };

Object.freeze(obj);

console.log(Object.getOwnPropertyDescriptor(obj, "name"));
```

Result:

```javascript
{
  value: "John",
  writable: false,
  enumerable: true,
  configurable: false
}
```

Notice that `enumerable` remains `true`.

This is why:

```javascript
const obj = Object.freeze({
  name: "John",
  age: 30
});

console.log(Object.keys(obj));

// ["name", "age"]
```

**Interview takeaway:** Freeze does not change the enumerable attribute.

## **3. Strict mode vs non-strict mode**

One important detail missing from your examples: operations that violate these restrictions behave differently depending on strict mode.

### **Non-strict mode**

```javascript
const user = Object.freeze({
  name: "John"
});

user.name = "David";
user.age = 30;
delete user.name;

console.log(user);

// { name: "John" }
```

The failed operations generally do not throw errors.

### **Strict mode**

```javascript
"use strict";

const user = Object.freeze({
  name: "John"
});

user.name = "David"; // TypeError
```

Similar errors occur when attempting prohibited additions, deletions, or descriptor changes.

**Senior interview question:** Does `Object.freeze()` throw an error when modifying an object?

Answer: It depends on strict mode. In strict mode, prohibited assignments throw a TypeError; otherwise, they generally fail silently.

## **4. Object.freeze() is shallow**

Your nested object example is correct.

```javascript
const user = Object.freeze({
  name: "John",
  address: {
    city: "Pune"
  }
});

user.name = "David"; // Cannot change

user.address.city = "Mumbai"; // Can change

console.log(user);
```

Output:

```javascript
{
  name: "John",
  address: {
    city: "Mumbai"
  }
}
```

Why?

`Object.freeze()` freezes the top-level object, not the objects referenced by its properties.

**Object reference visualization**

**user**

Frozen

name: "John"

address reference

**address**

Not frozen

city: "Pune" → "Mumbai"

## **5. Correct deepFreeze() implementation**

Your recursive implementation is a good starting point, but it needs additional protection.

Potential problems:

1. Circular references can cause infinite recursion.
2. Getter properties can execute when accessed.
3. It should avoid repeatedly freezing objects already visited.
4. It should inspect property descriptors rather than invoking getters.
5. Functions can also have properties that need freezing.

### **Improved implementation**

```javascript
function deepFreeze(object, seen = new WeakSet()) {
  if (
    object === null ||
    (typeof object !== "object" && typeof object !== "function")
  ) {
    return object;
  }

  // Handle circular references
  if (seen.has(object)) {
    return object;
  }

  seen.add(object);

  // Inspect all own keys, including symbols
  for (const key of Reflect.ownKeys(object)) {
    const descriptor = Object.getOwnPropertyDescriptor(
      object,
      key
    );

    // Traverse data properties without invoking getters
    if (descriptor && "value" in descriptor) {
      deepFreeze(descriptor.value, seen);
    }
  }

  return Object.freeze(object);
}
```

### **Example 1: Nested object**

```javascript
const user = {
  name: "John",
  address: {
    city: "Pune",
    location: {
      country: "India"
    }
  }
};

deepFreeze(user);

user.name = "David";
user.address.city = "Mumbai";
user.address.location.country = "USA";

console.log(user.address.city); // Pune
console.log(user.address.location.country); // India
```

### **Example 2: Circular reference**

```javascript
const obj = {
  name: "John"
};

obj.self = obj;

deepFreeze(obj);

console.log(Object.isFrozen(obj)); // true
```

The `WeakSet` prevents infinite recursion.

### **Important limitations**

Even this implementation is not a universal deep-immutability solution:

- `Map` and `Set` entries can still be changed using methods such as `.set()` and `.add()`, even if the Map or Set object itself is frozen.
- Freezing a `Date` does not prevent its internal date value from changing through methods such as `setTime()`.
- Accessor properties are not recursively evaluated, intentionally avoiding getter side effects.
- Objects with custom internal state or host-specific behavior may need special handling.

For application-level immutability, consider immutable data structures or controlled update patterns rather than relying only on `Object.freeze()`.

## **6. Object.isExtensible(), Object.isSealed(), Object.isFrozen()**

JavaScript provides three methods to check object status.

```javascript
const obj = {
  name: "John"
};

console.log(Object.isExtensible(obj)); // true
console.log(Object.isSealed(obj));     // false
console.log(Object.isFrozen(obj));     // false
```

After preventExtensions:

```javascript
Object.preventExtensions(obj);

console.log(Object.isExtensible(obj)); // false
console.log(Object.isSealed(obj));     // false
console.log(Object.isFrozen(obj));     // false
```

After seal:

```javascript
const obj = { name: "John" };

Object.seal(obj);

console.log(Object.isExtensible(obj)); // false
console.log(Object.isSealed(obj));     // true
console.log(Object.isFrozen(obj));     // false
```

After freeze:

```javascript
const obj = { name: "John" };

Object.freeze(obj);

console.log(Object.isExtensible(obj)); // false
console.log(Object.isSealed(obj));     // true
console.log(Object.isFrozen(obj));     // true
```

Remember:

- Every frozen object is sealed.
- Every sealed object is non-extensible.
- A non-extensible object is not necessarily sealed or frozen.

## **7. Real-world JavaScript scenarios**

| Scenario                                       | Recommended method           | Reason                                       |
| ---------------------------------------------- | ---------------------------- | -------------------------------------------- |
| Lock object structure but allow value updates  | preventExtensions            | Existing writable values remain mutable      |
| Lock object properties but allow value updates | seal                         | Prevents adding, deleting, and reconfiguring |
| Protect application configuration              | freeze                       | Prevents top-level data property changes     |
| Protect nested configuration                   | deepFreeze or immutable data | Native freeze is shallow                     |
| Prevent accidental changes to constants        | freeze                       | Useful for shared static configuration       |

Example: Application configuration.

```javascript
const CONFIG = Object.freeze({
  API_URL: "https://api.example.com",
  TIMEOUT: 5000,
  RETRY_COUNT: 3
});
```

This prevents accidental changes to the top-level configuration properties.

## **8. Senior JavaScript interview questions**

**Interview practice**

0/12 revealed

**1. Does Object.freeze() make an object deeply immutable?**

Show answer

**2. Does Object.freeze() make properties non-enumerable?**

Show answer

**3. Does Object.seal() allow modifying property values?**

Show answer

**4. Can you delete properties after Object.preventExtensions()?**

Show answer

**5. Is every frozen object sealed?**

Show answer

**6. Is every non-extensible object frozen?**

Show answer

**7. What is the difference between writable and configurable?**

Show answer

**8. Does Object.freeze() freeze a Map's entries?**

Show answer

**9. How do you handle circular references in deepFreeze()?**

Show answer

**10. Does Object.freeze() prevent changes to Date values?**

Show answer

**11. What happens when you assign to a frozen property in strict mode?**

Show answer

**12. Can Object.freeze() be used on arrays?**

Show answer

## **9. Final revision notes**

| Method                       | One-line explanation                                     |
| ---------------------------- | -------------------------------------------------------- |
| `Object.preventExtensions()` | Prevents adding new properties.                          |
| `Object.seal()`              | Prevents adding, deleting, and reconfiguring properties. |
| `Object.freeze()`            | Also prevents changing existing data property values.    |
| `Object.isExtensible()`      | Checks whether new properties can be added.              |
| `Object.isSealed()`          | Checks whether an object is sealed.                      |
| `Object.isFrozen()`          | Checks whether an object is frozen.                      |

**Remember these three senior interview traps:**

1. `Object.freeze()` does not make properties non-enumerable.
2. `Object.freeze()` is shallow, not deep.
3. Freezing a `Map`, `Set`, or `Date` does not necessarily prevent changes to its internal data.
