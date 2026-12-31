***proxy.md***

### Explanation and Solution Breakdown

In your examples, you are using **JavaScript Proxy** to create dynamic behavior for objects and arrays. A **Proxy** in JavaScript allows you to define custom behavior for fundamental operations (like getting or setting properties, applying traps like `get`, `set`, `deleteProperty`, etc.).

Let's go over the two distinct use cases you've mentioned:

1. **Automatically incrementing a property value** with a Proxy (e.g., `obj.i`).
2. **Implementing negative indexing** for arrays using a Proxy.

---

### **1. Automatically Incrementing Property Using Proxy**

You want to increment the value of `obj.i` every time you access it. This is possible by using the `get` trap in a Proxy.

Here's your example:

```javascript
let obj = {
  i: 0
};

console.log(obj.i); // undefined
console.log(obj.i); // undefined
console.log(obj.i); // undefined

obj = new Proxy(obj, {
  get: (target, property) => {
    if (property === "i") {
      target[property] = target[property] + 1;  // Increment the property
      return target[property]; // Return the updated value
    }
  },
});

console.log(obj.i); // 1
console.log(obj.i); // 2
console.log(obj.i); // 3
```

#### Explanation

1. The original `obj` has an `i` property initialized to `0`.
2. When you wrap the object `obj` in a Proxy, the `get` trap is triggered whenever you access any property.
3. In the Proxy handler, specifically in the `get` method, we check if the property being accessed is `i`.
   - If it is, we increment its value.
   - Every time `obj.i` is accessed, the value is updated, and the new value is returned.

---

### **2. Implementing Negative Indexing in Arrays Using Proxy**

In your second example, you're trying to implement **negative indexing** for arrays. Negative indexes allow you to access array elements starting from the end of the array. For example, `arr[-1]` should return the last element, `arr[-2]` should return the second-to-last element, etc.

Here’s how you can implement this using a Proxy:

```javascript
const array = [1, 2, 3, 4, 5];

const proxy = new Proxy(array, {
  get(target, index) {
    // If the index is negative, adjust it to point to the correct index from the end
    if (index < 0) {
      index = target.length + index;
    }
    // Retrieve the element at the modified index
    return Reflect.get(target, index);
  }
});

console.log(proxy[-1]); // 5
console.log(proxy[-2]); // 4
console.log(proxy[-3]); // 3
```

#### Explanation

1. The Proxy intercepts the `get` operation on the array.
2. If the requested index is **negative**, it is converted to a **positive** index by adding the array's length to it (`target.length + index`).
3. The `Reflect.get()` method is used to retrieve the value at the (modified) index, ensuring that the array is accessed correctly.

Now, when you do `proxy[-1]`, it retrieves the last element of the array, and similarly for `proxy[-2]`, it retrieves the second-to-last element.

---

### **3. More Advanced Example: Negative Indexing with `set` and `get` Traps**

You can make the array both **negative-indexable** and **modifiable** using the Proxy `set` trap. For example, if you try to assign a value to a negative index, it should correctly adjust the index before setting the value.

```javascript
function makeArrayNegativeFriendly(array) {
  return new Proxy(array, {
    // Intercept 'get' to handle negative indices
    get(target, prop, receiver) {
      // Convert negative index to a positive index
      const index = Number(prop);
      const propToAccess = index < 0 ? `${target.length + index}` : prop;
      return Reflect.get(target, propToAccess, receiver);
    },
    // Intercept 'set' to handle negative indices
    set(target, prop, value, receiver) {
      if (typeof prop === 'string' && Number(prop) < 0) {
        prop = target.length + Number(prop); // Convert negative index to positive index
      }
      return Reflect.set(target, prop, value, receiver);
    }
  });
}

const fibo = [1, 1, 2, 3, 5, 8, 13];
const niceFibo = makeArrayNegativeFriendly(fibo);

niceFibo[-1] = 14;  // Set the last element using negative indexing
console.log(niceFibo[6]); // 14, it updates the last element
console.log(fibo[6]); // 14, since Proxy updates the original array
```

#### Explanation

1. **`get` Trap**: It intercepts property access and checks if the index is negative. If so, it adjusts the index to point to the correct positive index.
2. **`set` Trap**: It intercepts property assignment and adjusts the index if it's negative (before assigning the value).

When you modify `niceFibo[-1] = 14;`, the Proxy correctly maps this to the last element of the underlying array, and when you access `fibo[6]`, it reflects the change.

### Full Example with Proxy and Negative Indexing

```javascript
const handler = {
  get(target, key, receiver) {
    const index = Number(key);
    const prop = index < 0 ? `${target.length + index}` : key;
    return Reflect.get(target, prop, receiver);
  },
  set(target, key, value, receiver) {
    const index = Number(key);
    const prop = index < 0 ? target.length + index : key;
    return Reflect.set(target, prop, value, receiver);
  }
};

const createArray = (...elements) => {
  const arr = [...elements];
  return new Proxy(arr, handler);
};

let arr = createArray('a', 'b', 'c');

console.log(arr[-1]); // 'c'
console.log(arr[-2]); // 'b'
arr[-1] = 'z';
console.log(arr[-1]); // 'z'
console.log(arr[2]);  // 'z', changes reflect on the original array
```

### **Conclusion:**

- **Proxies** are a powerful feature in JavaScript that allow you to create dynamic behaviors for object property interactions.
- In your examples, Proxies were used to:
  - Automatically modify property values on access (incrementing a property).
  - Implement negative indexing for arrays.
  - Handle both `get` and `set` traps to allow for a custom behavior for property access and modification.

Proxies provide a flexible way to extend existing objects or arrays, and they can be used for a variety of use cases like validation, logging, property access control, and more.

### 27. What is a `Proxy` in JavaScript, and how is it used?

A **Proxy** is an object that wraps another object to intercept and modify its behavior. It can be used to create custom behavior for operations like property access, method calls, etc.

A few crucial nuances in your JavaScript Proxy implementations need attention—specifically regarding array methods, type checks, and receiver passing:

### Important Corrections & Edge Cases

#### 1. Native Array Methods Fail on Negative Index Proxies

In your second example:

```javascript
get(target, index) {
  if (index < 0) { index = target.length + index; }
  return Reflect.get(target, index);
}

```

If you call built-in array methods like `proxy.map(...)`, `proxy.push(...)`, or `proxy.slice()`, `index` will be string property names (e.g., `'map'`, `'length'`, `'slice'`).

- `index < 0` evaluates to `false` for string method names, so it happens to pass through here, but converting properties via `Number(prop)` in the third example can break symbol accesses (`Symbol.iterator`) or native methods if not guarded against non-numeric property access.

**Fixed `get` trap pattern:**

```javascript
get(target, prop, receiver) {
  // Check if prop is a valid integer string or number (e.g., "-1", "0")
  const index = Number(prop);
  if (Number.isInteger(index) && index < 0) {
    prop = String(target.length + index);
  }
  return Reflect.get(target, prop, receiver);
}

```

#### 2. Target vs Receiver in `Reflect.get/set`

Always pass `receiver` to `Reflect.get(target, prop, receiver)`. Skipping `receiver` breaks the `this` binding inside getters defined on target objects or inherited prototypes.

---

### Key Summary of JavaScript Proxies

| Feature          | Description                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------ |
| **Target**       | The original underlying object wrapped by the proxy.                                       |
| **Handler**      | The configuration object containing traps (interceptor functions).                         |
| **Common Traps** | `get`, `set`, `has` (`in` operator), `deleteProperty`, `ownKeys`, `apply` (for functions). |
| **Reflect API**  | Companion object used inside traps to forward default behavior cleanly to the target.      |

# **JavaScript Proxy – Complete Explanation and Senior Interview Preparation**

Your `proxy.md` covers three useful real-world JavaScript Proxy patterns:

1. Automatically incrementing a property when accessed.
2. Supporting negative array indexing.
3. Supporting both negative-index reads and writes.

The concepts are correct, but there are some important bugs and edge cases in the implementations. Let's review them.

## **1. What is a Proxy?**

A **Proxy** is an object that wraps another object and allows you to intercept fundamental operations performed on that object.

Syntax:

```javascript
const proxy = new Proxy(target, handler);
```

- **Target:** Original object or array.
- **Handler:** Object containing interception methods called traps.
- **Trap:** Function that customizes an operation.

Example:

```javascript
const user = {
  name: "John",
  age: 25,
};

const proxyUser = new Proxy(user, {
  get(target, property, receiver) {
    console.log(`Reading property: ${String(property)}`);
    return Reflect.get(target, property, receiver);
  },

  set(target, property, value, receiver) {
    console.log(`Updating property: ${String(property)}`);
    return Reflect.set(target, property, value, receiver);
  },
});

console.log(proxyUser.name);
proxyUser.age = 30;
```

Output:

```plaintext
Reading property: name
John
Updating property: age
```

Notice that the Proxy intercepts the operations, while `Reflect` forwards them to their normal behavior.

## **2. Automatically increment property using Proxy**

Your original implementation:

```javascript
let obj = {
  i: 0,
};

obj = new Proxy(obj, {
  get(target, property) {
    if (property === "i") {
      target[property] = target[property] + 1;
      return target[property];
    }
  },
});
```

There is one important bug: accessing any property other than `i` returns `undefined`, because there is no fallback.

### **Improved implementation**

```javascript
const obj = {
  i: 0,
  name: "JavaScript",
};

const proxy = new Proxy(obj, {
  get(target, property, receiver) {
    if (property === "i") {
      target.i += 1;
      return target.i;
    }

    return Reflect.get(target, property, receiver);
  },
});

console.log(proxy.i);    // 1
console.log(proxy.i);    // 2
console.log(proxy.i);    // 3
console.log(proxy.name); // JavaScript
```

**Important:** A `get` trap is normally expected to read a value. Modifying the target inside `get` creates a side effect. This is useful as a demonstration, but should be used carefully in production code.

## **3. Negative indexing using Proxy**

JavaScript arrays don't natively support Python-style negative indexing.

```javascript
const arr = [10, 20, 30, 40, 50];

console.log(arr[-1]); // undefined
console.log(arr[-2]); // undefined
```

We can implement this behavior using a Proxy.

**Negative index mapping**

**10**

Index 0

-5

**20**

Index 1

-4

**30**

Index 2

-3

**40**

Index 3

-2

**50**

Index 4

-1

For an array of length 5, index -1 maps to 4, -2 maps to 3, and so on.

### **Basic get implementation**

```javascript
const arr = [10, 20, 30, 40, 50];

const proxy = new Proxy(arr, {
  get(target, prop, receiver) {
    const index = Number(prop);

    if (Number.isInteger(index) && index < 0) {
      prop = String(target.length + index);
    }

    return Reflect.get(target, prop, receiver);
  },
});

console.log(proxy[-1]); // 50
console.log(proxy[-2]); // 40
console.log(proxy[-3]); // 30
```

### **Important correction**

This implementation from your notes:

```javascript
const index = Number(prop);
```

must be followed by a numeric validation.

Why?

Because JavaScript properties can be symbols:

```javascript
const prop = Symbol.iterator;

console.log(Number(prop)); // TypeError
```

The corrected code avoids converting a symbol into a number by checking the property type first.

## **4. Complete negative indexing with get and set**

Here is a more robust implementation.

```javascript
function createNegativeArray(array) {
  return new Proxy(array, {
    get(target, prop, receiver) {
      if (typeof prop === "string" && /^-\d+$/.test(prop)) {
        const index = Number(prop);
        prop = String(target.length + index);
      }

      return Reflect.get(target, prop, receiver);
    },

    set(target, prop, value, receiver) {
      if (typeof prop === "string" && /^-\d+$/.test(prop)) {
        const index = Number(prop);
        prop = String(target.length + index);
      }

      return Reflect.set(target, prop, value, receiver);
    },
  });
}

const numbers = createNegativeArray([10, 20, 30, 40, 50]);

// Read
console.log(numbers[-1]); // 50
console.log(numbers[-2]); // 40

// Update
numbers[-1] = 100;

console.log(numbers[-1]); // 100
console.log(numbers[4]);  // 100

// Normal array methods
console.log(numbers.map((n) => n * 2));
// [20, 40, 60, 80, 200]

console.log(numbers.length); // 5
```

The original array is also modified because the Proxy operates on the original target.

### **Edge cases to consider**

The implementation above intentionally supports negative integer property names only.

| Operation              | Result                     |
| ---------------------- | -------------------------- |
| `arr[-1]`              | Last element               |
| `arr[-2]`              | Second-last element        |
| `arr[0]`               | First element              |
| `arr[-10]`             | `undefined` if length is 5 |
| `arr["-1"]`            | Last element               |
| `arr["-1.5"]`          | Ordinary property lookup   |
| `arr[Symbol.iterator]` | Normal iterator access     |
| `arr.length`           | Normal array length        |

One subtlety: assigning to an out-of-range negative index can create a normal property with a negative name.

For example:

```javascript
numbers[-10] = 500;

console.log(numbers[-10]); // 500
```

If you want strict array-index semantics, you should reject negative indexes outside the array's bounds rather than allowing them to become ordinary properties.

## **5. Important Proxy traps**

These are useful for senior JavaScript interviews.

| Trap                       | Operation intercepted      | Example                             |
| -------------------------- | -------------------------- | ----------------------------------- |
| `get`                      | Property read              | `obj.name`                          |
| `set`                      | Property assignment        | `obj.name = "John"`                 |
| `has`                      | Property existence         | `"name" in obj`                     |
| `deleteProperty`           | Property deletion          | `delete obj.name`                   |
| `ownKeys`                  | Own key enumeration        | `Object.keys(obj)`                  |
| `getOwnPropertyDescriptor` | Property descriptor lookup | `Object.getOwnPropertyDescriptor()` |
| `defineProperty`           | Define property            | `Object.defineProperty()`           |
| `getPrototypeOf`           | Prototype lookup           | `Object.getPrototypeOf()`           |
| `setPrototypeOf`           | Prototype modification     | `Object.setPrototypeOf()`           |
| `apply`                    | Function invocation        | `fn()`                              |
| `construct`                | Constructor invocation     | `new Fn()`                          |

## **6. Real-world Proxy examples**

### **Example A: Validate object properties**

Imagine an application where an employee's age must be a positive number.

```javascript
const employee = new Proxy({}, {
  set(target, property, value, receiver) {
    if (property === "age") {
      if (typeof value !== "number" || value <= 0) {
        throw new Error("Age must be a positive number");
      }
    }

    return Reflect.set(target, property, value, receiver);
  },
});

employee.age = 25;

console.log(employee.age); // 25

// employee.age = -5; // Throws an error
```

### **Example B: Log property access**

```javascript
const user = {
  name: "John",
  role: "Developer",
};

const loggedUser = new Proxy(user, {
  get(target, property, receiver) {
    console.log(`Accessed: ${String(property)}`);

    return Reflect.get(target, property, receiver);
  },
});

console.log(loggedUser.name);
console.log(loggedUser.role);
```

### **Example C: Prevent deletion**

```javascript
const user = new Proxy(
  { id: 1, name: "John" },
  {
    deleteProperty(target, property) {
      if (property === "id") {
        return false;
      }

      return Reflect.deleteProperty(target, property);
    },
  }
);

delete user.name;

console.log(user); // { id: 1 }
```

In strict mode, attempting to delete a property when the trap returns `false` throws a `TypeError`.

## **7. Proxy vs Reflect**

| Proxy                 | Reflect                                     |
| --------------------- | ------------------------------------------- |
| Intercepts operations | Provides methods for forwarding operations  |
| Customizes behavior   | Provides default object operation semantics |
| Uses handler traps    | Uses static methods                         |
| Wraps a target        | Does not wrap a target                      |

Example:

```javascript
const user = { name: "John" };

const proxy = new Proxy(user, {
  get(target, property, receiver) {
    return Reflect.get(target, property, receiver);
  },
});
```

Why use `Reflect`?

- Preserves normal JavaScript operation behavior.
- Provides useful return values.
- Handles receiver behavior correctly for getters and setters.
- Makes Proxy handlers easier to maintain.

## **8. Senior interview questions**

**Test your understanding**

12/12

1\. What is a Proxy in JavaScript?

A Proxy wraps an object and intercepts operations through handler traps, allowing custom behavior.

2\. What are target, handler, and trap?

Target is the original object; handler contains trap methods; a trap intercepts an operation such as get or set.

3\. What is the difference between get and set traps?

get intercepts property reads. set intercepts property assignments and should return a boolean indicating success.

4\. Why do we use Reflect inside Proxy traps?

Reflect forwards operations using standard JavaScript semantics and supports the receiver argument.

5\. Does a Proxy modify the original object?

A Proxy itself does not copy the target. Operations forwarded to the target can modify the original object.

6\. Can a Proxy intercept array methods?

Yes. Accessing methods such as map and push can trigger get. Their internal property operations can also interact with Proxy traps.

7\. What happens if a get trap does not return a value?

The property access evaluates to undefined, even if the target contains that property.

8\. Can a Proxy be revoked?

Yes. Proxy.revocable(target, handler) returns a proxy and a revoke function. After revocation, operations on the proxy throw TypeError.

9\. Can a Proxy be used with functions?

Yes. Function proxies can use apply and construct traps to intercept calls and construction.

10\. What are Proxy invariants?

Rules that traps must obey regarding non-configurable properties and other target constraints. Violating them can cause TypeError.

11\. Can Proxy improve application performance?

Usually it adds interception overhead. It is primarily a flexibility and metaprogramming feature, not a performance optimization.

12\. What is the difference between Proxy and Object.defineProperty?

Object.defineProperty defines property descriptors. Proxy can intercept a broader range of operations on an object.

Hide all answers

## **9. Final interview revision**

Remember these five points:

1. `Proxy` intercepts operations on objects.
2. `get` handles reads; `set` handles assignments.
3. `Reflect` forwards operations using standard JavaScript behavior.
4. Proxies can implement validation, logging, access control, and custom array behavior.
5. Proxy traps must respect JavaScript's invariants, especially for non-configurable properties.

**Most important senior-level distinction:** A Proxy is not a copy of an object. It is a wrapper around the original target, and the behavior depends on which operations its handler intercepts.
