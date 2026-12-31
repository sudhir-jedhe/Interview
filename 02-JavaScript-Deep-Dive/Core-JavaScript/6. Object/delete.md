***delete.md***

### Explanation of Code and Key Concepts

#### 1. **Using `delete` to Remove Properties from an Object**

The `delete` operator in JavaScript is used to remove a property from an object, along with its value.

```javascript
const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000,
};

delete employee.salary;

console.log(employee);
// Output: { id: 1, name: "Sudhir" }
```

**How it works:**

- `delete employee.salary;` removes the `salary` property from the `employee` object. After the operation, the `salary` property no longer exists on the object.
- When you print `employee`, it shows only the remaining properties (`id` and `name`).

### Key points about `delete`

- The `delete` operator will remove the property from the object and it will no longer be available on the object.
- This operation **does not** reassign or change the object, it simply removes the property.
- The `delete` operator does not throw an error even if the property doesn't exist, it will simply return `true` or `false` depending on whether it was successfully removed or not.
  
---

#### 2. **Avoiding `delete` Using the Rest Operator**

The rest operator (`...`) can be used to avoid using the `delete` operator by creating a shallow copy of the object and excluding specific properties.

```javascript
const { salary, ...newEmployee } = employee;

console.log(newEmployee);
// Output: { id: 1, name: "Sudhir" }
```

**How it works:**

- `{ salary, ...newEmployee }` destructures the `employee` object and extracts the `salary` property.
- The `salary` is not included in the `newEmployee` object, so the `newEmployee` object is a shallow copy of the original object without the `salary` property.

**Key points about the rest operator:**

- The rest operator `...` allows you to extract specific properties from an object and place the remaining ones into a new object.
- Unlike `delete`, this approach doesn't modify the original object, but instead creates a **new object** without the unwanted property.
- This method is more functional in nature and is preferred when immutability is required, as it avoids mutation of the original object.

---

#### 3. **Example of `delete` on Another Object**

```javascript
var user = { firstName: "John", lastName: "Doe", age: 20 };
delete user.age;

console.log(user);
// Output: { firstName: "John", lastName: "Doe" }
```

- In this example, the `age` property is removed from the `user` object using the `delete` operator. After calling `delete user.age;`, the `user` object no longer contains the `age` property.
- The result is `{ firstName: "John", lastName: "Doe" }` in the console.

### Key Concepts

- **`delete` operator**: Removes a property from an object. The object itself is not re-assigned, but the specified property is completely removed. It can be used to clean up properties, but it's important to note that the removal is permanent and can affect the object's integrity in certain cases, especially when dealing with inherited properties.
  
- **Rest operator (`...`)**: Creates a shallow copy of an object, excluding the properties you specify. It's useful for non-destructive modifications, ensuring the original object remains intact.

---

### Conclusion

- **`delete`** can be useful when you need to remove properties from an object, but it is destructive because it mutates the original object.
- Using the **rest operator** (`...`) is a cleaner and non-mutating approach to exclude properties, which is beneficial when working with immutable patterns or when you want to retain the original object without modification.

Your walkthrough cleanly highlights the core difference between mutating an object in place vs. treating data immutably using modern destructuring.

To round out your understanding, there are two crucial details regarding **performance** and **prototype behavior** when deciding between `delete` and the rest operator (`...`):

---

### 1. The Hidden Cost of `delete` (V8 Hidden Classes)

While `delete` seems like a simple operation, it can negatively impact performance in hot code paths.

- JavaScript engines (like Chrome's V8) assign a hidden class ("shape") to objects to optimize property access in memory.
- Using `delete` changes the shape of the object dynamically, forcing the engine to drop optimizations and switch the object into **hash-table / dictionary mode**.
- **Rule of Thumb:** If performance is critical, setting a property to `undefined` (`employee.salary = undefined`) is significantly faster than using `delete`, as it preserves the hidden class shape.

---

### 2. `delete` Operates ONLY on Own Properties

`delete` cannot remove properties higher up the prototype chain.

```javascript
const parent = { role: "admin" };
const child = Object.create(parent);
child.name = "Alice";

delete child.role; // Returns true, but DOES NOT delete parent's role!

console.log(child.role); // "admin" (still inherited)

```

If you call `delete child.role`, the operator checks if `role` exists directly as an **own property** on `child`. Since it doesn't, it returns `true` without removing `role` from `parent`.

---

### Comparison Matrix

| Aspect                | `delete obj.prop`                              | `{ prop, ...rest } = obj`    | `obj.prop = undefined`                |
| --------------------- | ---------------------------------------------- | ---------------------------- | ------------------------------------- |
| **Immutability**      | Mutates original                               | Preserves original           | Mutates original                      |
| **Property Presence** | Completely removed (`'prop' in obj === false`) | Excluded in copy             | Key exists (`'prop' in obj === true`) |
| **V8 Engine Speed**   | Slow (triggers shape mutation)                 | Fast (allocates new object)  | Fast (retains object shape)           |
| **Use Case**          | Cleaning dynamic keys                          | React state / Redux reducers | High-performance loops                |

# **JavaScript&#x20;**`delete`**&#x20;Operator — Senior Developer Interview Guide**

Your notes correctly explain the difference between deleting a property and creating a new object without that property.

There are a few important details to add, particularly around strict mode, prototypes, property descriptors, performance, and React state management.

## **1. How does the&#x20;**`delete`**&#x20;operator work?**

The `delete` operator removes an object's own configurable property.

```javascript
const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000
};

const result = delete employee.salary;

console.log(result); // true
console.log(employee);
// { id: 1, name: "Sudhir" }

console.log("salary" in employee); // false
```

Important: `delete` removes the property, not just its value.

### **What happens when the property doesn't exist?**

```javascript
const employee = { name: "Sudhir" };

console.log(delete employee.salary); // true
```

Deleting a nonexistent property generally returns `true`.

### **What happens with a non-configurable property?**

```javascript
const employee = {};

Object.defineProperty(employee, "salary", {
  value: 5000,
  configurable: false
});

console.log(delete employee.salary);
```

- Non-strict mode: returns `false`.
- Strict mode: throws a `TypeError`.

## **2. Remove a property without using&#x20;**`delete`

Object destructuring with rest creates a new object without the selected property.

```javascript
const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000
};

const { salary, ...newEmployee } = employee;

console.log(newEmployee);
// { id: 1, name: "Sudhir" }

console.log(employee);
// { id: 1, name: "Sudhir", salary: 5000 }
```

You can also create a reusable function:

```javascript
function omitProperty(obj, keyToRemove) {
  const { [keyToRemove]: removed, ...result } = obj;
  return result;
}

const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000
};

console.log(omitProperty(employee, "salary"));
```

This is a shallow copy. Nested objects remain shared references.

## **3.&#x20;**`delete`**&#x20;and the prototype chain**

This is an important interview scenario.

```javascript
const parent = {
  role: "admin"
};

const child = Object.create(parent);

child.name = "Alice";

console.log(child.role); // admin

console.log(delete child.role); // true

console.log(child.role); // admin
console.log(Object.hasOwn(child, "role")); // false
```

Why?

- `role` belongs to the parent.
- `child` inherits `role`.
- `delete child.role` does not delete inherited properties.
- The property remains available through the prototype chain.

To delete the actual parent property:

```javascript
delete parent.role;

console.log(child.role); // undefined
```

## **4.&#x20;**`delete`**&#x20;vs assigning&#x20;**`undefined`**&#x20;vs&#x20;**`null`

These operations are not equivalent.

```javascript
const user = {
  name: "Sudhir",
  age: 25
};

// Delete property
delete user.age;

// Assign undefined
user.age = undefined;

// Assign null
user.age = null;
```

Compare:

| Operation              | Property exists? | Value                     |
| ---------------------- | ---------------- | ------------------------- |
| `delete user.age`      | No               | `undefined` when accessed |
| `user.age = undefined` | Yes              | `undefined`               |
| `user.age = null`      | Yes              | `null`                    |

Example:

```javascript
const user = { age: 25 };

delete user.age;

console.log("age" in user); // false

user.age = undefined;

console.log("age" in user); // true
```

**Interview takeaway:** Use `delete` when the property must no longer exist. Use `undefined` when the property should remain present but have no assigned value.

## **5. Performance: Does&#x20;**`delete`**&#x20;affect JavaScript optimization?**

JavaScript engines such as V8 use internal object representations and optimization strategies, including hidden classes (also called Maps in V8).

Deleting properties can cause an object to transition to a less optimized representation, such as dictionary mode, depending on the engine and object.

Example:

```javascript
const user = {
  name: "Sudhir",
  age: 25,
  city: "Pune"
};

delete user.age;
```

The object's property structure changes.

An alternative is:

```javascript
user.age = undefined;
```

This retains the property, although it changes its value.

**Important correction:** It is too broad to say that assigning `undefined` is always significantly faster than `delete`. Performance depends on the engine, object shape, workload, and optimization behavior. Benchmark the actual application before choosing based on speed.

## **6. React scenario: Why should you avoid&#x20;**`delete`**&#x20;when updating state?**

Consider this React example:

```javascript
const [user, setUser] = useState({
  name: "Sudhir",
  age: 25,
  city: "Pune"
});
```

Avoid directly mutating the existing state:

```javascript
delete user.age;

setUser(user);
```

This modifies the existing object reference. React may not trigger the expected update because the state reference has not changed.

Instead, create a new object:

```javascript
setUser(prev => {
  const { age, ...updatedUser } = prev;
  return updatedUser;
});
```

Now React receives a new object reference.

This is the preferred immutable update pattern.

## **7. Multiple properties: How do you remove several keys?**

Use `Object.entries()` and `Object.fromEntries()`.

```javascript
function omitKeys(obj, keysToRemove) {
  const keys = new Set(keysToRemove);

  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keys.has(key))
  );
}

const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000,
  department: "IT"
};

const result = omitKeys(employee, ["salary", "department"]);

console.log(result);
// { id: 1, name: "Sudhir" }
```

Complexity:

- Time: O(n + k), where n is the number of properties and k is the number of removal keys.
- Space: O(n + k).

Note: `Object.entries()` does not include symbol-keyed or non-enumerable properties.

## **8. Senior JavaScript interview questions**

1\. What happens when you delete a non-configurable property?In non-strict mode, delete returns false. In strict mode, it throws a TypeError.2. Can delete remove a variable declared with const or let?No. delete cannot remove lexical bindings declared with let or const. Attempting to do so as a delete operand is a syntax error.3. Can delete remove an inherited property?No. It only attempts to remove an own property from the specified object. Deleting an inherited property through the child does not affect the prototype.4. What is the difference between delete obj.key and delete obj[key]?The first uses a literal property name. The second evaluates the expression inside brackets to determine the property name.5. What happens when you delete an array element?The element becomes a hole. The array length does not decrease.6. What is the difference between delete arr[1] and arr.splice(1, 1)?delete leaves a hole and preserves array length. splice removes the element and shifts subsequent elements.7. Can delete remove a symbol property?Yes. For example, delete obj[mySymbol] removes that own symbol property if it is configurable.8. What happens when you delete a property from a frozen object?Frozen properties are non-configurable. Deletion fails, returning false in non-strict mode or throwing in strict mode.9. Does object destructuring with rest perform a deep copy?No. It creates a shallow copy. Nested objects and arrays retain their original references.10. Why can delete affect V8 performance?Deleting a property can change an object's internal representation and affect optimization. The exact impact depends on the workload and engine.11. How would you remove a property immutably in React?Use destructuring with rest or another immutable object-copying approach, then return the new object from the state updater.12. How would you remove a property dynamically when its key is stored in a variable?Use delete obj[key] for mutation, or use computed-property destructuring: const { [key]\: removed, ...rest } = obj.

## **9. Quick coding practice**

Try implementing these five challenges:

1. Remove a property dynamically using a key stored in a variable.
2. Remove multiple properties without mutating the original object.
3. Remove nested properties using a path such as `"user.address.city"`.
4. Remove array elements without leaving empty slots.
5. Implement a reusable `omit()` function that supports both string and symbol keys.

**Most important interview distinction:** `delete` removes a property, `splice()` removes an array element and shifts indexes, and object rest creates a new object without selected properties.

# **5 JavaScript Coding Challenges:&#x20;**`delete`**,&#x20;**`omit()`**&#x20;and Immutable Updates**

Here are practical solutions with explanations, examples, and time complexity.

## **1. Remove a property dynamically using a key stored in a variable**

**Problem:** Given an object and a dynamic key, remove that property without knowing its name in advance.

### **Solution 1: Using&#x20;**`delete`

```javascript
function removeProperty(obj, key) {
  delete obj[key];
  return obj;
}

const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000
};

const keyToRemove = "salary";

console.log(removeProperty(employee, keyToRemove));

// { id: 1, name: "Sudhir" }
```

### **Solution 2: Without mutation**

```javascript
function removeProperty(obj, key) {
  const { [key]: removed, ...result } = obj;
  return result;
}
```

**Explanation:**

- `[key]` uses a computed property name.
- The matching property is extracted into `removed`.
- The rest operator copies all remaining properties into `result`.
- The original object remains unchanged.

**Complexity:** O(n) time and O(n) space.

## **2. Remove multiple properties without mutating the original object**

**Problem:** Remove multiple properties from an object using an array of keys.

### **Solution: Using&#x20;**`Object.entries()`**&#x20;and&#x20;**`Object.fromEntries()`

```javascript
function omitKeys(obj, keysToRemove) {
  const keys = new Set(keysToRemove);

  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keys.has(key))
  );
}

const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000,
  department: "IT",
  city: "Pune"
};

const result = omitKeys(employee, [
  "salary",
  "department"
]);

console.log(result);
```

Output:

```javascript
{
  id: 1,
  name: "Sudhir",
  city: "Pune"
}
```

**Why use&#x20;**`Set`**?**

`Set.has()` provides average sublinear lookup time, typically O(1), instead of repeatedly searching an array using `includes()`.

**Complexity:**

- Time: O(n + k) average, where n is the number of object properties and k is the number of keys to remove.
- Space: O(n + k).

## **3. Remove nested properties using a path**

**Problem:** Remove a nested property using a dot-separated path.

Example path:

```javascript
"user.address.city"
```

### **Solution: Recursive path traversal**

```javascript
function omitPath(obj, path) {
  const keys = path.split(".");

  function remove(current, index) {
    if (
      current === null ||
      typeof current !== "object"
    ) {
      return current;
    }

    const key = keys[index];

    if (!Object.hasOwn(current, key)) {
      return { ...current };
    }

    const result = Array.isArray(current)
      ? [...current]
      : { ...current };

    if (index === keys.length - 1) {
      if (Array.isArray(result) && /^\d+$/.test(key)) {
        result.splice(Number(key), 1);
      } else {
        delete result[key];
      }

      return result;
    }

    result[key] = remove(current[key], index + 1);

    return result;
  }

  return remove(obj, 0);
}
```

### **Example**

```javascript
const user = {
  id: 1,
  name: "Sudhir",
  address: {
    city: "Pune",
    state: "Maharashtra",
    country: "India"
  }
};

const result = omitPath(user, "address.city");

console.log(result);
```

Output:

```javascript
{
  id: 1,
  name: "Sudhir",
  address: {
    state: "Maharashtra",
    country: "India"
  }
}
```

The original object remains unchanged.

**Important:** This implementation supports simple dot-separated paths and numeric array indexes. It does not support escaped dots in property names or complex path syntax.

**Complexity:** O(d + n₁ + n₂ + ...), where d is path depth and each n represents the size of an object copied along the path.

## **4. Remove array elements without leaving empty slots**

**Problem:** Remove an element from an array without creating a hole.

### **Incorrect approach:&#x20;**`delete`

```javascript
const numbers = [10, 20, 30, 40];

delete numbers[1];

console.log(numbers);
// [10, empty, 30, 40]

console.log(numbers.length);
// 4
```

The `delete` operator removes the property but does not change the array length.

### **Solution 1: Using&#x20;**`splice()`

```javascript
const numbers = [10, 20, 30, 40];

numbers.splice(1, 1);

console.log(numbers);
// [10, 30, 40]
```

`splice()` mutates the original array and shifts subsequent elements.

### **Solution 2: Using&#x20;**`filter()`**&#x20;without mutation**

```javascript
function removeAtIndex(arr, index) {
  return arr.filter((_, i) => i !== index);
}

const numbers = [10, 20, 30, 40];

const result = removeAtIndex(numbers, 1);

console.log(result);
// [10, 30, 40]

console.log(numbers);
// [10, 20, 30, 40]
```

**Complexity:**

- `splice()`: O(n) time.
- `filter()`: O(n) time and O(n) additional space.

## **5. Implement a reusable&#x20;**`omit()`**&#x20;supporting string and symbol keys**

Advanced interview challenge

**Problem:** Implement a reusable function that removes multiple string and symbol properties without modifying the original object.

### **Solution: Using&#x20;**`Reflect.ownKeys()`

```javascript
function omit(obj, keysToRemove) {
  const excludedKeys = new Set(keysToRemove);
  const result = {};

  for (const key of Reflect.ownKeys(obj)) {
    if (!excludedKeys.has(key)) {
      const descriptor =
        Object.getOwnPropertyDescriptor(obj, key);

      if (descriptor.enumerable) {
        result[key] = obj[key];
      }
    }
  }

  return result;
}
```

### **Example with string keys**

```javascript
const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000,
  department: "IT"
};

const result = omit(employee, [
  "salary",
  "department"
]);

console.log(result);

// { id: 1, name: "Sudhir" }
```

### **Example with symbol keys**

```javascript
const secret = Symbol("secret");
const internalId = Symbol("internalId");

const user = {
  name: "Sudhir",
  age: 25,
  [secret]: "hidden",
  [internalId]: 123
};

const result = omit(user, [
  "age",
  secret
]);

console.log(result.name);
// Sudhir

console.log(result[secret]);
// undefined

console.log(result[internalId]);
// 123
```

### **Why use&#x20;**`Reflect.ownKeys()`**?**

| Method                           | String keys | Symbol keys | Non-enumerable keys |
| -------------------------------- | ----------- | ----------- | ------------------- |
| `Object.keys()`                  | Yes         | No          | No                  |
| `Object.getOwnPropertyNames()`   | Yes         | No          | Yes                 |
| `Object.getOwnPropertySymbols()` | No          | Yes         | Yes                 |
| `Reflect.ownKeys()`              | Yes         | Yes         | Yes                 |

Our implementation uses `Reflect.ownKeys()` to discover every own key, then copies only enumerable properties.

**Important limitation:** This version creates a plain object and copies values. It does not preserve the original prototype, getters, setters, or property descriptors.

If descriptor preservation is required, use this alternative:

```javascript
function omitWithDescriptors(obj, keysToRemove) {
  const excludedKeys = new Set(keysToRemove);
  const descriptors = Object.getOwnPropertyDescriptors(obj);

  for (const key of excludedKeys) {
    delete descriptors[key];
  }

  return Object.create(
    Object.getPrototypeOf(obj),
    descriptors
  );
}
```

This preserves property descriptors and the prototype for ordinary objects.

## **6. Quick comparison**

| Challenge                 | Recommended approach       | Mutates input? |
| ------------------------- | -------------------------- | -------------- |
| Dynamic property removal  | `delete` or destructuring  | Depends        |
| Multiple property removal | `Set` + `Object.entries()` | No             |
| Nested property removal   | Recursive path traversal   | No             |
| Remove array element      | `splice()` or `filter()`   | Depends        |
| String and symbol keys    | `Reflect.ownKeys()`        | No             |

## **7. Additional senior-level interview challenges**

Try these next:

1. Implement `omitDeep()` to remove specified keys at every nesting level.
2. Implement `pick()` to retain only specified properties.
3. Implement `omit()` that supports nested paths and symbol keys.
4. Implement an immutable `removeAtPath()` that supports arrays and objects.
5. Handle circular references when implementing `omitDeep()`.
6. Implement `omit()` without using `Object.entries()`, `filter()`, or `reduce()`.
7. Write a TypeScript generic version of `omit()`.
8. Explain how deleting array elements affects sparse arrays and iteration methods.

**Senior interview takeaway:** Understand when to use `delete`, `splice`, destructuring, `filter`, `Reflect.ownKeys`, and property descriptors. The key decision is whether you need mutation, immutability, or preservation of the original object's structure.

# **8 Advanced JavaScript Object Manipulation Challenges**

These solutions build on `delete`, object destructuring, recursion, `Reflect.ownKeys()`, `WeakMap`, and immutable updates.

I'll use these assumptions:

- Object properties are removed by key.
- Array elements are preserved unless a nested path explicitly targets an array index.
- Immutable functions return new objects or arrays.
- Deep operations primarily target ordinary objects and arrays; special objects such as `Date`, `Map`, and `Set` need additional handling.

## **1. Implement&#x20;**`omitDeep()`**&#x20;to remove specified keys at every nesting level**

**Problem:** Remove matching property names from an object, including deeply nested objects and objects inside arrays.

### **Solution**

```javascript
function omitDeep(obj, keysToRemove) {
  const excluded = new Set(keysToRemove);

  function clean(value) {
    if (value === null || typeof value !== "object") {
      return value;
    }

    if (Array.isArray(value)) {
      return value.map(clean);
    }

    const result = {};

    for (const key of Object.keys(value)) {
      if (!excluded.has(key)) {
        result[key] = clean(value[key]);
      }
    }

    return result;
  }

  return clean(obj);
}
```

### **Example**

```javascript
const user = {
  id: 1,
  name: "Sudhir",
  password: "abc123",
  address: {
    city: "Pune",
    password: "secret"
  },
  orders: [
    {
      id: 101,
      password: "order-secret"
    }
  ]
};

const result = omitDeep(user, ["password"]);

console.log(result);
```

Output:

```javascript
{
  id: 1,
  name: "Sudhir",
  address: {
    city: "Pune"
  },
  orders: [
    {
      id: 101
    }
  ]
}
```

**Complexity:** O(n + k), where n is the number of visited properties and k is the number of excluded keys. This assumes average constant-time Set lookups.

**Important:** This recursive version does not handle circular references and can overflow the call stack for extremely deep structures.

## **2. Implement&#x20;**`pick()`**&#x20;to retain only specified properties**

**Problem:** Given an object and an array of keys, return a new object containing only those keys.

### **Solution**

```javascript
function pick(obj, keysToKeep) {
  const result = {};

  for (const key of keysToKeep) {
    if (Object.hasOwn(obj, key)) {
      result[key] = obj[key];
    }
  }

  return result;
}
```

### **Example**

```javascript
const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000,
  department: "IT",
  city: "Pune"
};

const result = pick(employee, [
  "id",
  "name",
  "department"
]);

console.log(result);
```

Output:

```javascript
{
  id: 1,
  name: "Sudhir",
  department: "IT"
}
```

### **Why use&#x20;**`Object.hasOwn()`**?**

It ensures that inherited properties are not copied.

```javascript
const parent = { role: "admin" };
const child = Object.create(parent);

child.name = "John";

console.log("role" in child);           // true
console.log(Object.hasOwn(child, "role")); // false
```

**Complexity:** O(k) average, where k is the number of requested keys.

## **3. Implement&#x20;**`omit()`**&#x20;supporting nested paths and symbol keys**

**Problem:** Remove nested properties using paths such as `"user.address.city"`, while also supporting symbol properties.

For symbol keys and property names containing dots, use an array of path segments instead of a string.

### **Solution**

```javascript
function omit(obj, paths) {
  const normalizedPaths = paths.map(path =>
    Array.isArray(path) ? path : path.split(".")
  );

  function remove(current, matchingPaths) {
    if (current === null || typeof current !== "object") {
      return current;
    }

    const result = Array.isArray(current)
      ? [...current]
      : { ...current };

    const groups = new Map();

    for (const path of matchingPaths) {
      if (path.length === 0) continue;

      const [key, ...rest] = path;

      if (!groups.has(key)) {
        groups.set(key, []);
      }

      groups.get(key).push(rest);
    }

    for (const [key, childPaths] of groups) {
      if (!Object.hasOwn(current, key)) continue;

      const removeDirectly = childPaths.some(
        path => path.length === 0
      );

      if (removeDirectly) {
        if (Array.isArray(result) && Number.isInteger(Number(key))) {
          result.splice(Number(key), 1);
        } else {
          delete result[key];
        }
      } else {
        result[key] = remove(
          current[key],
          childPaths
        );
      }
    }

    return result;
  }

  return remove(obj, normalizedPaths);
}
```

### **Example: Nested paths**

```javascript
const user = {
  id: 1,
  profile: {
    name: "Sudhir",
    address: {
      city: "Pune",
      country: "India"
    }
  }
};

const result = omit(user, [
  "profile.address.city"
]);

console.log(result);
```

Output:

```javascript
{
  id: 1,
  profile: {
    name: "Sudhir",
    address: {
      country: "India"
    }
  }
}
```

### **Example: Symbol key**

```javascript
const secret = Symbol("secret");

const user = {
  name: "Sudhir",
  profile: {
    city: "Pune",
    [secret]: "private"
  }
};

const result = omit(user, [
  ["profile", secret]
]);

console.log(result.profile);
// { city: "Pune" }
```

**Complexity:** Depends on the number of paths and the number of properties copied at each traversed level.

**Important:** This implementation handles ordinary objects and arrays. It supports numeric array indexes, but removing an array index shifts subsequent indexes because it uses `splice()`. It does not preserve prototypes or property descriptors.

## **4. Implement immutable&#x20;**`removeAtPath()`**&#x20;supporting arrays and objects**

**Problem:** Remove a property or array element at any nested path without modifying the original data.

### **Solution**

```javascript
function removeAtPath(obj, path) {
  const keys = Array.isArray(path)
    ? path
    : path.split(".");

  if (keys.length === 0) return obj;

  function remove(current, index) {
    if (
      current === null ||
      typeof current !== "object"
    ) {
      return current;
    }

    const key = keys[index];

    if (!Object.hasOwn(current, key)) {
      return current;
    }

    const result = Array.isArray(current)
      ? [...current]
      : { ...current };

    if (index === keys.length - 1) {
      if (Array.isArray(result)) {
        result.splice(Number(key), 1);
      } else {
        delete result[key];
      }

      return result;
    }

    const updatedChild = remove(
      current[key],
      index + 1
    );

    if (updatedChild === current[key]) {
      return current;
    }

    result[key] = updatedChild;

    return result;
  }

  return remove(obj, 0);
}
```

### **Example 1: Remove an object property**

```javascript
const user = {
  name: "Sudhir",
  address: {
    city: "Pune",
    country: "India"
  }
};

const result = removeAtPath(
  user,
  "address.city"
);

console.log(result);
```

Output:

```javascript
{
  name: "Sudhir",
  address: {
    country: "India"
  }
}
```

### **Example 2: Remove an array element**

```javascript
const data = {
  users: [
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 3, name: "Alex" }
  ]
};

const result = removeAtPath(
  data,
  "users.1"
);

console.log(result);
```

Output:

```javascript
{
  users: [
    { id: 1, name: "John" },
    { id: 3, name: "Alex" }
  ]
}
```

### **React application scenario**

Imagine an application where users can remove a selected address from their profile.

```javascript
setUser(prev =>
  removeAtPath(prev, "profile.address.city")
);
```

This creates new references along the modified path while leaving the original state untouched.

**Complexity:** O(d + copied properties), where d is the path depth and copying each object or array takes time proportional to its size.

## **5. Handle circular references in&#x20;**`omitDeep()`

Advanced

**Problem:** A recursive implementation can enter an infinite loop when an object references itself.

Example:

```javascript
const user = {
  name: "Sudhir",
  password: "secret"
};

user.self = user;
```

A normal recursive implementation will keep processing `self`.

### **Solution: Use&#x20;**`WeakMap`

```javascript
function omitDeep(obj, keysToRemove) {
  const excluded = new Set(keysToRemove);
  const seen = new WeakMap();

  function clean(value) {
    if (value === null || typeof value !== "object") {
      return value;
    }

    if (seen.has(value)) {
      return seen.get(value);
    }

    const result = Array.isArray(value) ? [] : {};

    // Register before traversing children.
    seen.set(value, result);

    if (Array.isArray(value)) {
      for (const item of value) {
        result.push(clean(item));
      }
    } else {
      for (const key of Object.keys(value)) {
        if (!excluded.has(key)) {
          result[key] = clean(value[key]);
        }
      }
    }

    return result;
  }

  return clean(obj);
}
```

### **Example**

```javascript
const user = {
  name: "Sudhir",
  password: "secret"
};

user.self = user;

const result = omitDeep(user, ["password"]);

console.log(result.name); // Sudhir
console.log(result.password); // undefined

console.log(result.self === result); // true
```

### **Why use&#x20;**`WeakMap`**?**

It stores a mapping between the original object and its cloned version.

The important step is:

```javascript
seen.set(value, result);
```

This must happen **before recursively processing child properties**.

That way, when a circular reference is encountered, the function returns the already-created clone.

It also preserves shared references:

```javascript
const shared = { password: "secret", city: "Pune" };

const data = {
  first: shared,
  second: shared
};

const result = omitDeep(data, ["password"]);

console.log(result.first === result.second); // true
```

**Complexity:** O(n + k), assuming average constant-time Set and WeakMap operations.

**Limitations:** This implementation supports ordinary objects and arrays with enumerable string properties. It does not preserve special object types, symbol properties, descriptors, or prototypes. It can still overflow the call stack on extremely deep structures.

## **6. Implement&#x20;**`omit()`**&#x20;without&#x20;**`Object.entries()`**,&#x20;**`filter()`**, or&#x20;**`reduce()`

**Problem:** Remove multiple properties without using the common array methods.

### **Solution: Using&#x20;**`Reflect.ownKeys()`**&#x20;and a&#x20;**`for...of`**&#x20;loop**

```javascript
function omit(obj, keysToRemove) {
  const excluded = new Set(keysToRemove);
  const result = {};

  for (const key of Reflect.ownKeys(obj)) {
    if (excluded.has(key)) {
      continue;
    }

    const descriptor =
      Object.getOwnPropertyDescriptor(obj, key);

    if (descriptor.enumerable) {
      Object.defineProperty(result, key, {
        value: obj[key],
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }

  return result;
}
```

### **Example**

```javascript
const secret = Symbol("secret");

const employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000,
  [secret]: "private"
};

const result = omit(employee, [
  "salary",
  secret
]);

console.log(result);
```

Output:

```javascript
{
  id: 1,
  name: "Sudhir"
}
```

The symbol property is also excluded.

**Why use&#x20;**`Object.defineProperty()`**&#x20;here?**

It safely creates an own property even if the key is `"__proto__"`, instead of accidentally invoking the special prototype setter.

**Complexity:**

- Time: O(n + k) average.
- Space: O(n + k).

## **7. Write a TypeScript generic version of&#x20;**`omit()`

**Problem:** Create a reusable `omit()` function that works with different object types and provides type-safe return values.

### **Solution**

```typescript
function omit<T extends object, K extends keyof T>(
  obj: T,
  keysToRemove: readonly K[]
): Omit<T, K> {
  const excluded = new Set<PropertyKey>(keysToRemove);

  const result: Record<PropertyKey, unknown> = {};

  for (const key of Reflect.ownKeys(obj) as (keyof T)[]) {
    if (excluded.has(key)) {
      continue;
    }

    const descriptor =
      Object.getOwnPropertyDescriptor(obj, key);

    if (descriptor?.enumerable) {
      Object.defineProperty(result, key, {
        value: obj[key],
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }

  return result as Omit<T, K>;
}
```

### **Example**

```typescript
interface Employee {
  id: number;
  name: string;
  salary: number;
  department: string;
}

const employee: Employee = {
  id: 1,
  name: "Sudhir",
  salary: 5000,
  department: "IT"
};

const result = omit(employee, ["salary"]);

console.log(result);
```

Output:

```typescript
{
  id: 1,
  name: "Sudhir",
  department: "IT"
}
```

TypeScript infers:

```typescript
{
  id: number;
  name: string;
  department: string;
}
```

### **How does&#x20;**`Omit<T, K>`**&#x20;work?**

```typescript
type EmployeeWithoutSalary =
  Omit<Employee, "salary">;
```

It removes the selected property from the resulting type.

**Important interview point:** TypeScript's `Omit` changes the compile-time type only. The JavaScript implementation must still remove the actual property at runtime.

This implementation copies enumerable own properties and their values. It does not preserve original property descriptors or prototypes.

## **8. How does deleting array elements affect sparse arrays and iteration methods?**

This is a frequently tested JavaScript interview topic.

A sparse array contains empty slots, also called holes.

### **Example: Using&#x20;**`delete`

```javascript
const numbers = [10, 20, 30, 40];

delete numbers[1];

console.log(numbers);
// [10, empty, 30, 40]

console.log(numbers.length);
// 4

console.log(1 in numbers);
// false
```

The element is removed, but the array length remains unchanged.

### **Difference between array methods**

Consider:

```javascript
const numbers = [10, 20, 30, 40];

delete numbers[1];
```

| Method          | Behavior with a hole               |
| --------------- | ---------------------------------- |
| `map()`         | Skips the hole                     |
| `filter()`      | Skips the hole                     |
| `forEach()`     | Skips the hole                     |
| `some()`        | Skips the hole                     |
| `every()`       | Skips the hole                     |
| `find()`        | Visits the position as `undefined` |
| `includes()`    | Treats the hole as `undefined`     |
| `indexOf()`     | Skips the hole                     |
| `for...of`      | Visits the position as `undefined` |
| `Object.keys()` | Does not include the missing index |

### **Example**

```javascript
const numbers = [10, 20, 30];

delete numbers[1];

console.log(numbers.map(x => x * 2));
// [20, empty, 60]

console.log(numbers.filter(x => x !== undefined));
// [10, 30]

console.log(numbers.includes(undefined));
// true

console.log(numbers.indexOf(undefined));
// -1
```

Notice the difference between `includes()` and `indexOf()`.

### `delete`**&#x20;vs&#x20;**`splice()`

```javascript
const arr1 = [10, 20, 30, 40];

delete arr1[1];

console.log(arr1);
// [10, empty, 30, 40]

console.log(arr1.length);
// 4
```

Using `splice()`:

```javascript
const arr2 = [10, 20, 30, 40];

arr2.splice(1, 1);

console.log(arr2);
// [10, 30, 40]

console.log(arr2.length);
// 3
```

**Visual difference**

DELETE

## **10**

## **empty**

## **30**

## **40**

Four positions remain; index 1 is a hole.

SPLICE

## **10**

## **30**

## **40**

## **—**

Three elements remain; later elements shift left.

**Interview takeaway:** Use `delete` when you intentionally need a sparse array. Use `splice()` when you want to remove an element and shift subsequent elements.

## **Final revision: All 8 challenges**

| #   | Challenge                      | Main JavaScript concept    |
| --- | ------------------------------ | -------------------------- |
| 1   | `omitDeep()`                   | Recursion and Set          |
| 2   | `pick()`                       | Own property checking      |
| 3   | Nested `omit()`                | Path traversal and symbols |
| 4   | `removeAtPath()`               | Immutable updates          |
| 5   | Circular `omitDeep()`          | WeakMap                    |
| 6   | `omit()` without array methods | Reflect and loops          |
| 7   | TypeScript `omit()`            | Generics and mapped types  |
| 8   | Sparse arrays                  | Array holes and iteration  |

### **Recommended senior interview practice**

Focus especially on these three areas:

1. **WeakMap and circular references:** Understand why the cloned object must be registered before traversing its children.
2. **Immutable nested updates:** Understand how to copy only the objects and arrays along the modified path.
3. **Property descriptors and symbols:** Understand the difference between `Object.keys()`, `Reflect.ownKeys()`, and `Object.getOwnPropertyDescriptors()`.

These concepts are useful in JavaScript utility-library development, React state management, API data transformation, and senior frontend interviews.
