***index.md***

You've provided a comprehensive list of tasks related to working with JavaScript objects, methods, and properties. I'll break down each of your examples into concise explanations with solutions.

### 1. **Display all the keys and values of a nested object**

Using recursion, you can display all keys and values of a nested object.

```js
function keyValuePrinter(obj) {
  for (let key in obj) {
    if (typeof obj[key] !== "object" || obj[key] === null) {
      console.log("[" + key + " : " + obj[key] + "]");
    } else {
      keyValuePrinter(obj[key]);
    }
  }
}

const obj = { a: 100, b: { c: 200, d: 300 }, e: 400 };
keyValuePrinter(obj);
// Output:
// [a : 100]
// [c : 200]
// [d : 300]
// [e : 400]
```

### 2. **Empty a given object**

You can empty an object by deleting all of its properties.

```js
const obj = { a: 100, b: 200 };
for (let key in obj) {
  if (obj.hasOwnProperty(key)) {
    delete obj[key];
  }
}
console.log(obj); // {}
```

Alternatively, you can create a new object and set its prototype to the old object.

```js
const newObj = {};
Object.setPrototypeOf(newObj, obj);
console.log(newObj); // {}
```

### 3. **Deep copy of an object**

A deep copy can be done using recursion to copy nested objects.

```js
function deepCopy(obj) {
  if (!obj) return obj;

  const copyObj = {};
  for (const key in obj) {
    if (typeof obj[key] !== "object" || Array.isArray(obj[key])) {
      copyObj[key] = obj[key];
    } else {
      copyObj[key] = deepCopy(obj[key]);
    }
  }
  return copyObj;
}

const obj = { a: 100, b: { c: 200, d: { e: 300 } } };
const newObj = deepCopy(obj);
console.log(newObj); // { a: 100, b: { c: 200, d: { e: 300 } } }
```

### 4. **Array of key-value pairs and store in a Map**

To convert an object into a `Map`, you can use `Object.entries`.

```js
const obj = { a: 1, b: 2, c: 3 };
const map = new Map(Object.entries(obj));
console.log(map); // Map { 'a' => 1, 'b' => 2, 'c' => 3 }
```

### 5. **Create an object with a property `marks` that cannot be set to a value less than 0**

Using `Object.defineProperty` or getters/setters to control the value of a property.

```js
const obj = {
  _marks: 0,

  set marks(value) {
    if (value < 0) throw new Error("Marks can't be less than zero");
    this._marks = value;
  },

  get marks() {
    return this._marks;
  },
};

obj.marks = 10;
console.log(obj.marks); // 10
```

### 6. **Create an object with a `userid` that can only be set once**

Use `Object.defineProperty` to make a property read-only.

```js
function userObjectCreator(id) {
  const obj = {};
  Object.defineProperty(obj, "userid", {
    value: id,
    writable: false,
  });
  return obj;
}

const obj = userObjectCreator(1);
console.log(obj.userid); // 1
obj.userid = 2; // Error: Cannot assign to read only property 'userid'
```

### 7. **Stringify an object excluding the `password` property**

Use a replacer function in `JSON.stringify` to exclude the password.

```js
const obj = {
  id: 1,
  username: "John",
  password: "secret",
  email: "john@email.com",
};

const json = JSON.stringify(obj, (key, value) => (key === "password" ? undefined : value));
console.log(json); // {"id":1,"username":"John","email":"john@email.com"}
```

### 8. **Create an iterator function that returns values one by one from an array**

This function returns an object with a `next` method to return the next value.

```js
function makeIterator(array) {
  let nextIndex = 0;
  return {
    next: function () {
      return nextIndex < array.length
        ? { value: array[nextIndex++], done: false }
        : { done: true };
    },
  };
}

let it = makeIterator([1, 2, 3]);
console.log(it.next().value); // 1
console.log(it.next().value); // 2
console.log(it.next().done); // true
```

### 9. **Create an object with function chaining**

Each function returns the object (`this`) to allow for chaining.

```js
const obj = {
  id: 1,
  username: "Jane",
  dept: "Computers",

  displayId() {
    console.log("Id: " + this.id);
    return this;
  },

  displayName() {
    console.log("Name: " + this.username);
    return this;
  },

  displayDept(dept) {
    if (dept) this.dept = dept;
    console.log("Dept: " + this.dept);
    return this;
  },
};

obj.displayId().displayName().displayDept("Info Tech");
```

### 10. **Create an object with a counter that increments on every access**

A getter can be used to increment a counter each time it's accessed.

```js
function counterObject() {
  let counter = 0;

  return {
    get counter() {
      return ++counter;
    },

    set counter(value) {
      throw new Error("Cannot set the counter");
    },
  };
}

const obj = counterObject();
console.log(obj.counter); // 1
console.log(obj.counter); // 2
```

### 11. **Create an object that behaves like an array**

You can create an object that mimics array-like behavior by defining `push` and `pop` methods.

```js
const arrayLikeObject = {
  length: 0,
  push: function (item) {
    Array.prototype.push.call(this, item);
    this.length++;
  },
  pop: function () {
    Array.prototype.pop.call(this);
    this.length--;
  },
};

arrayLikeObject.push("first");
arrayLikeObject.push("second");
console.log(arrayLikeObject); // { length: 2, 0: 'first', 1: 'second' }
arrayLikeObject.pop();
console.log(arrayLikeObject); // { length: 1, 0: 'first' }
```

### 12. **Deeply compare two nested objects**

This function recursively compares two objects for equality.

```js
function deepEqual(object1, object2) {
  const keys1 = Object.keys(object1);
  const keys2 = Object.keys(object2);

  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    const val1 = object1[key];
    const val2 = object2[key];
    const areObjects = typeof val1 === "object" && val1 !== null && typeof val2 === "object" && val2 !== null;
    if ((areObjects && !deepEqual(val1, val2)) || (!areObjects && val1 !== val2)) {
      return false;
    }
  }

  return true;
}

const obj1 = { name: "John", details: { x: 1, y: 2 } };
const obj2 = { name: "John", details: { x: 1, y: 2 } };

console.log(deepEqual(obj1, obj2)); // true
```

### 13. **Design a class for an employee**

This class includes methods to get and set employee details, like `salary`.

```js
class Employee {
  constructor(id, name) {
    if (typeof id !== "undefined" && typeof name !== "undefined") {
      this.id = id;
      this.name = name;
    } else {
      throw new Error("Employee id and name are mandatory");
    }
  }

  getId() {
    return this.id;
  }

  getName() {
    return this.name;
  }

  setSalary(base, variable) {
    this.salary = base + variable;
  }

  getSalary() {
    return this.salary;
  }
}

const emp = new Employee(1, "John Doe");
emp.setSalary(10000, 1000);
console.log(emp.getSalary()); // 11000
```

### 14. **Make all properties of an object read-only but allow addition of new properties**

Using a `Proxy`, you can enforce the read-only nature of existing properties while allowing new properties to be added.

```js
const readOnlyObj = new Proxy({}, {
  set(target, key, value) {
    if (key in target) {
      throw new Error("Object properties are read-only");
    }
    target[key] = value;
    return true;
  },
});

readOnlyObj.a = 1; // Allowed
readOnlyObj.a = 2; // Error: Object properties are read-only
```

### 15. **Return a boolean if a value is in a range (start to

 end)**
A simple check for values within a specified range:

```js
function isInRange(start, end, value) {
  return value >= start && value <= end;
}

console.log(isInRange(10, 20, 15)); // true
console.log(isInRange(10, 20, 25)); // false
```

These solutions cover the diverse range of tasks involving objects, methods, and functions. Let me know if you need further clarification or additional examples!

Let's walk through the problems and solutions that you have shared in detail. I'll break down each example and provide additional context where needed.

---

### 16. **Tag Manager with Topics and Tags**

This solution stores a collection of tags and their associated topics, and provides functionality to add tags to topics and retrieve topics based on tags.

```js
function TagManager() {
  const map = new Map();

  // Adds tags for a given topic
  function addTags(topic, tagText) {
    const tagsArr = tagText.split(",").map((tag) => tag.trim());

    tagsArr.forEach((tag) => {
      if (map.has(tag)) {
        map.get(tag).push(topic);
      } else {
        map.set(tag, [topic]);
      }
    });
  }

  // Retrieves topics by a tag
  function getTopics(tag) {
    return map.get(tag) || [];  // Returns an empty array if the tag doesn't exist
  }

  return {
    addTags,
    getTopics,
  };
}

// Example usage:
const tagManager = TagManager();
tagManager.addTags("React", "Redux, JSX, JavaScript, VDOM");
tagManager.addTags("Angular", "RxJS, TypeScript, JavaScript");
tagManager.addTags("Vue", "VDOM, JavaScript");

console.log(tagManager.getTopics("VDOM")); // ["React", "Vue"]
console.log(tagManager.getTopics("JavaScript")); // ["React", "Angular", "Vue"]
```

Here:

- **addTags** splits the input tag string and associates each tag with the respective topic in a map.
- **getTopics** looks up topics by the given tag name.

---

### 17. **Group By Function**

This function groups values based on the result of an iteratee function or property.

```js
function groupBy(values, iteratee) {
  const obj = {};
  for (let value of values) {
    const prop = typeof iteratee === "function" ? iteratee(value) : value[iteratee];
    if (prop in obj) {
      obj[prop].push(value);
    } else {
      obj[prop] = [value];
    }
  }
  return obj;
}

// Example usage:
console.log(groupBy([6.1, 4.2, 6.3], Math.floor));  // { 6: [6.1, 6.3], 4: [4.2] }
console.log(groupBy(["one", "two", "three"], "length"));  // { 3: ['one', 'two'], 5: ['three'] }
```

Here:

- The `groupBy` function groups values based on either a provided property (`"length"`) or a custom function (like `Math.floor`).

---

### 18. **Protected Function (Ensuring Only Certain Objects Can Access Methods)**

This solution uses `WeakSet` to keep track of objects created by the `ProtectedFunction`, ensuring only these objects can call methods on its prototype.

```js
function ProtectedFunction() {
  const objectCollection = new WeakSet();
  objectCollection.add(this);

  if (!ProtectedFunction.prototype.method) {
    ProtectedFunction.prototype.method = function () {
      if (!objectCollection.has(this)) {
        throw new TypeError("Incompatible object!");
      }
      return "Access granted";
    };
  }
}

// Driver code:
const protectedObj = new ProtectedFunction();
console.log(protectedObj.method()); // Access granted

const obj = {};
try {
  ProtectedFunction.prototype.method.call(obj); // Throws error
} catch (e) {
  console.log(e.message); // Incompatible object!
}
```

Here:

- `WeakSet` stores objects created by the constructor, and the method `method` checks if the calling object is part of this set.

---

### 19. **Flexible Object Access with Proxy (Access via Index or Primary Key)**

This solution uses a `Proxy` to allow object access both by array index and by the primary key (`name` in this case).

```js
const employees = [
  { name: "John", id: "1" },
  { name: "Jane", id: "2" },
  { name: "Pai", id: "0" },
];

const flexEmployees = new Proxy(employees, {
  get(target, handler) {
    if (typeof handler === "string") {
      return target.find((obj) => obj.name === handler);
    } else {
      return target[handler];
    }
  },
});

// Example usage:
console.log(flexEmployees[0]); // { name: 'John', id: '1' }
console.log(flexEmployees["Pai"]); // { name: 'Pai', id: '0' }
console.log(flexEmployees["doe"]); // undefined
```

Here:

- The `Proxy` intercepts `get` operations. If the handler is a string (name), it tries to find the corresponding object by the `name` property. If the handler is a number (index), it returns the item at that index.

---

### 20. **Detect Circular References in an Object**

This function detects whether an object has circular references by trying to stringify the object.

```js
function doesObjectHaveCircularRef(obj) {
  try {
    JSON.stringify(obj);
    return false; // No circular reference
  } catch {
    return true; // Circular reference detected
  }
}

// Example usage:
const circularReferenceObj = { data: 123 };
circularReferenceObj.myself = circularReferenceObj;

console.log(doesObjectHaveCircularRef(circularReferenceObj)); // true
```

Here:

- We attempt to `JSON.stringify` the object. If it throws an error, it indicates a circular reference.

---

### 21. **Remove Circular References**

This function removes circular references in an object by using a `WeakSet` to track objects already seen.

```js
function removeCircularRef(obj) {
  const set = new WeakSet([obj]);

  (function iterateObj(obj) {
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        if (typeof obj[key] === "object") {
          if (set.has(obj[key])) {
            delete obj[key];
          } else {
            set.add(obj[key]);
            iterateObj(obj[key]);
          }
        }
      }
    }
  })(obj);
}

// Example usage:
const circularReferenceObj = { data: 123 };
circularReferenceObj.myself = circularReferenceObj;

removeCircularRef(circularReferenceObj);
console.log(circularReferenceObj); // { data: 123 }
```

Here:

- The function iterates through the object and removes any circular references by checking if a property has already been visited using `WeakSet`.

---

### 22. **Create Nested Properties Dynamically with Proxy**

This solution ensures that properties are created dynamically when accessed, and nested properties are also created on-demand.

```js
function ProxyObject(obj) {
  return new Proxy(obj, {
    get: (target, property) => {
      if (!(property in target)) {
        target[property] = new ProxyObject({});
      }
      return target[property];
    },
  });
}

// Example usage:
const obj = new ProxyObject({});
obj.x.y.z = "nested value";
console.log(obj.x.y.z); // nested value
```

Here:

- The `Proxy` is used to create nested properties automatically when a non-existent property is accessed. This makes it possible to assign values to deep properties without explicitly creating all the nested objects.

---

### Summary of Key Concepts Used

- **Proxy**: Used to intercept object access and dynamically create properties or methods.
- **WeakSet**: Used to track objects without preventing garbage collection, ideal for circular references and access control.
- **JSON.stringify() with Replacer Function**: Used to handle circular references or remove them during serialization.
- **`groupBy`**: Grouping values based on either a function or a property.
- **Circular References**: Detection and removal using `WeakSet` and proxies.

These solutions address a variety of challenges and make use of powerful JavaScript features like `Proxy`, `WeakSet`, and closures to achieve flexible and efficient behavior.

This is a fantastic, well-curated collection of JavaScript object utility patterns and interview-style challenges. You’ve covered everything from core fundamentals (closures, prototype chaining, descriptors) to advanced metaprogramming (`Proxy`, `WeakSet`, custom iterators).

While your solutions work well for basic cases, a few of them contain **hidden edge cases, logical bugs, or non-idiomatic modern JS anti-patterns**.

Here is a breakdown of key refinements, bugs to watch out for, and modernized alternatives for several of your examples:

---

### Critical Refinements & Bug Fixes

#### Task #2: Empty an Object

Setting the prototype of a new empty object using `Object.setPrototypeOf(newObj, obj)` **does not empty `obj**`. It creates a *new* object that delegates property lookups to `obj`. `obj` remains completely unchanged.

```js
// ❌ Problematic Approach:
const newObj = {};
Object.setPrototypeOf(newObj, obj); 
// `obj` still retains all its properties!

// ✅ Modern Idiomatic Alternatives:
// Option A: Mutate in-place (clears original reference)
for (const key in obj) delete obj[key];

// Option B: Reassign (if mutating reference isn't required)
let obj = { a: 100, b: 200 };
obj = {};

```

#### Task #3: Deep Copy

Your current recursive `deepCopy` implementation has three main issues:

1. It copies Arrays as plain `{}` objects because `typeof [] === "object"`.
2. It loses special objects like `Date`, `RegExp`, `Set`, and `Map`.
3. It throws a stack overflow on circular references.

In modern JS environments, `structuredClone` is built-in and handles deep copies natively:

```js
// ✅ Modern Native Standard:
const copy = structuredClone(obj);

// ✅ Custom Recursive Fallback (Handling Arrays):
function deepCopy(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(deepCopy);
  
  const copyObj = {};
  for (const key of Object.keys(obj)) {
    copyObj[key] = deepCopy(obj[key]);
  }
  return copyObj;
}

```

#### Task #8: Custom Iterator

Your `makeIterator` function works great, but JavaScript has a native syntax designed specifically for this: **Generator functions (`function*`)**.

```js
// ✅ Idiomatic Generator Equivalent:
function* makeIterator(array) {
  for (const item of array) {
    yield item;
  }
}

const it = makeIterator([1, 2, 3]);
console.log(it.next().value); // 1
console.log(it.next().value); // 2

```

#### Task #11: Array-Like Object

Using `Array.prototype.push.call(this, item)` automatically manages the `.length` property for you under the hood. Incrementing `this.length++` manually afterwards doubles the length increments (resulting in `length: 4` instead of `2`).

```js
// ✅ Corrected Array-Like Object:
const arrayLikeObject = {
  length: 0,
  push(item) {
    // Array.prototype.push automatically increments `this.length`
    Array.prototype.push.call(this, item);
  },
  pop() {
    // Array.prototype.pop automatically decrements `this.length`
    return Array.prototype.pop.call(this);
  },
};

```

#### Task #12: Deep Equal

Checking `typeof val === "object"` without checking `val !== null` can cause a `TypeError` when accessing `Object.keys(null)` during recursion. Additionally, array comparisons can fail if keys match numerically.

```js
// ✅ Hardened Deep Equal:
function deepEqual(obj1, obj2) {
  if (obj1 === obj2) return true;
  if (obj1 === null || obj2 === null || typeof obj1 !== "object" || typeof obj2 !== "object") {
    return false;
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
}

```

---

### Key Concepts Summary Matrix

| Problem Scenario                    | Preferred JS Technique             | Primary Advantage                                          |
| ----------------------------------- | ---------------------------------- | ---------------------------------------------------------- |
| Dynamic/Lazy property creation      | `Proxy` trap (`get`)               | Intercepts property lookups on non-existent keys           |
| Deep cloning complex data           | `structuredClone()`                | Built-in browser/Node standard; handles circular refs      |
| Memory-safe object tracking         | `WeakSet` / `WeakMap`              | Keys are garbage collected automatically                   |
| Property validation / Encapsulation | Getter/Setter or `#private` fields | Clean syntax for read/write traps                          |
| Iteration & Streams                 | `function*` (Generators)           | Adheres to native JS Iterable protocol (`Symbol.iterator`) |

# **JavaScript Object Utilities – Senior Interview Review and Corrections**

Your `index.md` covers 22 useful JavaScript interview problems. The collection is a good starting point, but several implementations have hidden bugs that are important in senior developer interviews.

I'll review the solutions, explain what needs fixing, and provide corrected implementations for the most important cases.

## **1. Critical bugs to fix**

**#2 – Empty object**

Object.setPrototypeOf() does not empty the original object.

**#3 – Deep copy**

Arrays are copied incorrectly; circular references and special objects are unsupported.

**#6 – Set once**

The property descriptor defaults to non-enumerable and non-configurable; explain those defaults.

**#8 – Iterator**

The returned object does not implement Symbol.iterator.

**#11 – Array-like object**

push() and pop() already update length; manual updates cause incorrect results.

**#12 – Deep equality**

Does not correctly handle null, arrays, NaN, dates, or circular references.

**#14 – Read-only Proxy**

Inherited properties and \_\_proto\_\_ can bypass the intended behavior.

**#16 – Tag manager**

Can store duplicate topics and expose its internal arrays.

**#17 – groupBy**

Using {} and in can cause inherited-key collisions.

**#18 – Protected function**

The WeakSet is scoped incorrectly; only the first constructed instance is authorized.

**#19 – Proxy array access**

String property lookups can intercept array methods such as find and length.

**#20 – Circular detection**

JSON.stringify can fail for reasons other than circular references.

**#21 – Remove circular references**

A global visited set can remove shared references that are not circular.

**#22 – Dynamic Proxy**

Inherited properties and built-in properties can interfere with automatic nested creation.

## **2. Corrected implementations**

### **#1. Display all keys and values of a nested object**

Your `for...in` version also visits inherited enumerable properties. Use `Reflect.ownKeys()` if you want all own keys, including symbols.

```javascript
function printKeyValues(obj, path = []) {
  if (obj === null || typeof obj !== "object") return;

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];
    const currentPath = [...path, key];

    if (value !== null && typeof value === "object") {
      printKeyValues(value, currentPath);
    } else {
      console.log(currentPath, value);
    }
  }
}
```

For circular objects, add cycle detection. Also remember that accessing properties can execute getters or Proxy traps.

### **#2. Empty an object**

Use `Object.keys()` to remove its own enumerable string properties:

```javascript
function emptyObject(obj) {
  for (const key of Object.keys(obj)) {
    delete obj[key];
  }

  return obj;
}

const user = { name: "Alex", age: 30 };

emptyObject(user);

console.log(user); // {}
```

This mutates the original object. Non-enumerable and symbol properties remain. Non-configurable properties cannot be deleted.

If you only want a new empty object, use:

```javascript
const empty = {};
```

`Object.setPrototypeOf()` is not an object-clearing operation.

### **#3. Deep copy**

For supported built-in data types, prefer `structuredClone()`:

```javascript
const original = {
  name: "Alex",
  scores: [80, 90],
  date: new Date()
};

const copy = structuredClone(original);

console.log(copy);
console.log(copy !== original); // true
console.log(copy.scores !== original.scores); // true
```

It also supports circular references.

Important limitations: it does not clone functions, and it does not preserve every JavaScript object's behavior or custom prototype chain. It can throw `DataCloneError` for unsupported values.

For simple plain objects and arrays, a custom recursive implementation can work, but it needs explicit array and cycle handling.

```javascript
function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== "object") {
    return value;
  }

  if (seen.has(value)) {
    return seen.get(value);
  }

  const clone = Array.isArray(value) ? [] : {};

  seen.set(value, clone);

  for (const key of Reflect.ownKeys(value)) {
    clone[key] = deepClone(value[key], seen);
  }

  return clone;
}
```

This version is intended for simple data objects and arrays. It does not preserve descriptors, prototypes, `Date`, `Map`, `Set`, or other specialized object behavior.

### **#4. Convert object entries into a Map**

Your original implementation is correct for enumerable own string-keyed properties.

```javascript
const obj = { a: 1, b: 2, c: 3 };

const map = new Map(Object.entries(obj));

console.log(map.get("a")); // 1
```

To include symbol keys, use `Reflect.ownKeys()` and filter according to the properties you want.

### **#5. Validate marks with a getter and setter**

Your setter should also validate the type and reject `NaN` and infinity.

```javascript
const student = {
  _marks: 0,

  set marks(value) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError("Marks must be a finite non-negative number");
    }

    this._marks = value;
  },

  get marks() {
    return this._marks;
  }
};

student.marks = 80;

console.log(student.marks); // 80
```

### **#6. Allow userid to be set only once**

Your original `Object.defineProperty()` solution works, but its omitted descriptor flags default to `false`.

```javascript
function createUser(id) {
  const user = {};

  Object.defineProperty(user, "userid", {
    value: id,
    writable: false,
    enumerable: true,
    configurable: false
  });

  return user;
}

const user = createUser(101);

console.log(user.userid); // 101
```

The property cannot be reassigned or deleted.

In strict mode, attempting to assign a new value throws a `TypeError`. In non-strict mode, the assignment is silently ignored.

### **#7. Exclude password from JSON**

Your solution is correct.

```javascript
const user = {
  id: 1,
  username: "John",
  password: "secret"
};

const json = JSON.stringify(user, (key, value) => {
  return key === "password" ? undefined : value;
});

console.log(json);
// {"id":1,"username":"John"}
```

Remember that excluding a field from serialized output is not a substitute for protecting sensitive data in the application.

### **#8. Create a custom iterator**

Your iterator has a `next()` method, but it is not iterable with `for...of`.

A corrected implementation:

```javascript
function makeIterator(array) {
  let index = 0;

  return {
    next() {
      if (index < array.length) {
        return {
          value: array[index++],
          done: false
        };
      }

      return {
        value: undefined,
        done: true
      };
    },

    [Symbol.iterator]() {
      return this;
    }
  };
}

const iterator = makeIterator([10, 20, 30]);

console.log([...iterator]);
// [10, 20, 30]
```

A generator function is the shorter modern alternative:

```javascript
function* makeIterator(array) {
  yield* array;
}
```

### **#9. Function chaining**

Your implementation is correct.

The key requirement is that each chainable method returns `this`.

```javascript
const user = {
  name: "Alex",

  setName(name) {
    this.name = name;
    return this;
  },

  displayName() {
    console.log(this.name);
    return this;
  }
};

user
  .setName("John")
  .displayName();
```

### **#10. Increment counter on every property access**

Your getter-based implementation is valid.

```javascript
function createCounter() {
  let count = 0;

  return {
    get counter() {
      return ++count;
    }
  };
}

const counter = createCounter();

console.log(counter.counter); // 1
console.log(counter.counter); // 2
console.log(counter.counter); // 3
```

A closure keeps `count` private.

### **#11. Array-like object**

The original implementation increments `length` twice because `Array.prototype.push()` already updates it.

Correct version:

```javascript
const arrayLike = {
  length: 0,

  push(item) {
    return Array.prototype.push.call(this, item);
  },

  pop() {
    return Array.prototype.pop.call(this);
  }
};

arrayLike.push("first");
arrayLike.push("second");

console.log(arrayLike.length); // 2
console.log(arrayLike.pop());  // second
console.log(arrayLike.length); // 1
```

`push()` returns the new length, and `pop()` returns the removed element.

### **#12. Deeply compare two objects**

For production use, a well-tested deep-equality library or a platform-specific utility is preferable.

For simple arrays and plain objects, here is an improved implementation supporting circular references:

```javascript
function deepEqual(a, b, pairs = new WeakMap()) {
  if (Object.is(a, b)) return true;

  if (
    a === null ||
    b === null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  if (Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }

  if (pairs.has(a)) {
    return pairs.get(a) === b;
  }

  pairs.set(a, b);

  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.hasOwn(b, key)) return false;

    if (!deepEqual(a[key], b[key], pairs)) {
      return false;
    }
  }

  return true;
}
```

This handles ordinary objects, arrays, symbols, and circular structures, but it is not a complete implementation for all JavaScript types. For example, `Date`, `Map`, `Set`, prototypes, and property descriptors need additional rules.

### **#13. Employee class**

Your class works, but validate inputs and consider encapsulating salary.

```javascript
class Employee {
  #salary = 0;

  constructor(id, name) {
    if (id == null || typeof name !== "string" || !name.trim()) {
      throw new Error("Valid employee id and name are required");
    }

    this.id = id;
    this.name = name;
  }

  setSalary(base, variable = 0) {
    if (
      !Number.isFinite(base) ||
      !Number.isFinite(variable) ||
      base < 0 ||
      variable < 0
    ) {
      throw new RangeError("Salary components must be non-negative numbers");
    }

    this.#salary = base + variable;
  }

  getSalary() {
    return this.#salary;
  }
}

const employee = new Employee(1, "John");
employee.setSalary(10000, 1000);

console.log(employee.getSalary()); // 11000
```

### **#14. Existing properties read-only, new properties allowed**

The original Proxy uses `key in target`, which also checks inherited properties. Use `Object.hasOwn()` to check existing own properties.

```javascript
function createReadOnlyExisting(obj) {
  return new Proxy(obj, {
    set(target, key, value, receiver) {
      if (Object.hasOwn(target, key)) {
        throw new TypeError("Existing properties are read-only");
      }

      return Reflect.set(target, key, value, receiver);
    }
  });
}

const user = createReadOnlyExisting({ name: "Alex" });

user.age = 30;     // Allowed
// user.name = "John"; // Throws
```

This only restricts assignment through the Proxy. Other operations, such as `Object.defineProperty()` and deletion, need their own traps if they must also be restricted. A Proxy also has invariants that its traps must respect.

### **#15. Check whether a value is in a range**

Your logic is correct for ordinary numeric inputs.

```javascript
function isInRange(start, end, value) {
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    !Number.isFinite(value) ||
    start > end
  ) {
    return false;
  }

  return value >= start && value <= end;
}
```

This is an inclusive range. For an exclusive range, use `value > start && value < end`.

### **#16. Tag manager**

Use a `Set` for each tag to prevent duplicate topics.

```javascript
function createTagManager() {
  const map = new Map();

  function addTags(topic, tagText) {
    const tags = tagText
      .split(",")
      .map(tag => tag.trim())
      .filter(Boolean);

    for (const tag of tags) {
      if (!map.has(tag)) {
        map.set(tag, new Set());
      }

      map.get(tag).add(topic);
    }
  }

  function getTopics(tag) {
    return [...(map.get(tag) ?? [])];
  }

  return { addTags, getTopics };
}

const manager = createTagManager();

manager.addTags("React", "Redux, JSX, JavaScript");
manager.addTags("Vue", "JavaScript, VDOM");

console.log(manager.getTopics("JavaScript"));
// ["React", "Vue"]
```

Returning a new array prevents callers from directly modifying the internal `Set`.

### **#17. Group By function**

The original implementation uses `{}` and `in`. This can cause inherited-key collisions, for example with `"constructor"` or `"toString"`.

Use a `Map` for arbitrary grouping keys:

```javascript
function groupBy(values, iteratee) {
  const result = new Map();

  for (const value of values) {
    const key =
      typeof iteratee === "function"
        ? iteratee(value)
        : value[iteratee];

    if (!result.has(key)) {
      result.set(key, []);
    }

    result.get(key).push(value);
  }

  return result;
}

const result = groupBy(
  [6.1, 4.2, 6.3],
  Math.floor
);

console.log(result.get(6));
// [6.1, 6.3]
```

If you specifically need an object as the result, use `Object.create(null)` or modern `Object.groupBy()` where supported. Note that object-based grouping converts non-symbol keys to property keys.

### **#18. Protected function**

There is a significant bug in your original implementation.

The `WeakSet` is created inside the constructor, but the prototype method is assigned only once. Consequently, the method captures the first constructor invocation's `WeakSet`. Other valid instances are not registered in that same set.

Correct implementation:

```javascript
const validInstances = new WeakSet();

function ProtectedFunction() {
  if (!new.target) {
    throw new TypeError("Must be called with new");
  }

  validInstances.add(this);
}

ProtectedFunction.prototype.method = function () {
  if (!validInstances.has(this)) {
    throw new TypeError("Incompatible object");
  }

  return "Access granted";
};

const first = new ProtectedFunction();
const second = new ProtectedFunction();

console.log(first.method());  // Access granted
console.log(second.method()); // Access granted
```

A `WeakSet` shared outside the constructor fixes the instance-registration problem.

### **#19. Proxy: Access by index or name**

Your original Proxy intercepts every string property. That means `employees["find"]`, `employees["length"]`, and other built-in properties can be incorrectly treated as employee names.

A better implementation:

```javascript
const employees = [
  { name: "John", id: "1" },
  { name: "Jane", id: "2" },
  { name: "Pai", id: "0" }
];

const flexibleEmployees = new Proxy(employees, {
  get(target, property, receiver) {
    if (Reflect.has(target, property)) {
      return Reflect.get(target, property, receiver);
    }

    if (typeof property === "string") {
      return target.find(employee => employee.name === property);
    }

    return undefined;
  }
});

console.log(flexibleEmployees[0]);
// { name: "John", id: "1" }

console.log(flexibleEmployees["Pai"]);
// { name: "Pai", id: "0" }

console.log(flexibleEmployees.length);
// 3

console.log(flexibleEmployees.find);
// Array's find method
```

This prioritizes existing array properties before trying name-based lookup. A production design should also consider property names that collide with array methods.

### **#20. Detect circular references**

`JSON.stringify()` is not a reliable standalone circular-reference detector because it can throw for reasons such as encountering a `BigInt` or an exception from a getter.

Use an ancestor set:

```javascript
function hasCircularReference(obj) {
  const ancestors = new WeakSet();

  function visit(value) {
    if (value === null || typeof value !== "object") {
      return false;
    }

    if (ancestors.has(value)) {
      return true;
    }

    ancestors.add(value);

    for (const key of Reflect.ownKeys(value)) {
      if (visit(value[key])) {
        return true;
      }
    }

    ancestors.delete(value);
    return false;
  }

  return visit(obj);
}
```

This detects cycles along the current traversal path. It does not mistake a shared reference for a circular reference.

### **#21. Remove circular references**

Your original version uses one global `WeakSet`. This can incorrectly delete a shared object that is referenced from two different branches.

Use the current ancestor chain instead:

```javascript
function removeCircularReferences(obj) {
  const ancestors = new WeakSet();

  function visit(value) {
    if (value === null || typeof value !== "object") {
      return;
    }

    ancestors.add(value);

    for (const key of Reflect.ownKeys(value)) {
      const child = value[key];

      if (child === null || typeof child !== "object") {
        continue;
      }

      if (ancestors.has(child)) {
        delete value[key];
      } else {
        visit(child);
      }
    }

    ancestors.delete(value);
  }

  visit(obj);

  return obj;
}
```

This mutates the original object. For arrays, deleting an index creates a hole rather than reducing the array length. Also, this example handles ordinary object properties and arrays, not the internal contents of `Map` and `Set`.

### **#22. Create nested properties dynamically using Proxy**

Your implementation is a useful starting point, but inherited properties such as `toString` can interfere with automatic creation.

A simple improved version uses a null-prototype target:

```javascript
function createNestedObject() {
  const target = Object.create(null);

  return new Proxy(target, {
    get(target, property, receiver) {
      if (!Object.hasOwn(target, property)) {
        const child = createNestedObject();

        Object.defineProperty(target, property, {
          value: child,
          writable: true,
          enumerable: true,
          configurable: true
        });
      }

      return Reflect.get(target, property, receiver);
    }
  });
}

const obj = createNestedObject();

obj.x.y.z = "Nested value";

console.log(obj.x.y.z);
// Nested value
```

This is useful for experimenting with dynamic nested configuration objects. It is not suitable as a drop-in replacement for ordinary objects because reading any missing property creates a new nested object.

## **3. Additional interview pitfalls**

There are a few details worth remembering beyond the individual corrections.

### **A. Recursive functions need cycle handling**

Problem #1, the original key-value printer, does not handle circular references. The same applies to any recursive deep traversal that does not track visited objects.

### **B. Custom deep cloning has security considerations**

In the custom clone from #3, assigning a property named `__proto__` to a normal `{}` can invoke the inherited prototype setter.

For a more defensive plain-object clone, use `Object.defineProperty()` when copying keys, or create an object with an appropriate prototype. A general-purpose clone must also decide how to handle accessors, property descriptors, and custom prototypes.

### **C. Shared references are not circular references**

Consider:

```javascript
const shared = { value: 100 };

const data = {
  first: shared,
  second: shared
};
```

This object contains a shared reference, but no cycle.

A global `WeakSet` treats the second encounter as already visited. An ancestor-tracking set distinguishes shared references from actual cycles.

### **D. Proxy traps must respect JavaScript invariants**

A Proxy is not unrestricted interception. For example, a `get` trap cannot return an arbitrary value for certain non-configurable, non-writable properties. `set`, `defineProperty`, and `ownKeys` also have invariants.

Use `Reflect` methods when forwarding normal behavior to the target.

## **4. Complexity and recommended techniques**

| Problem                        | Recommended technique                    |
| ------------------------------ | ---------------------------------------- |
| Nested object traversal        | Recursion or explicit stack              |
| Empty object                   | `Object.keys()` + `delete`               |
| Deep clone                     | `structuredClone()`                      |
| Object to Map                  | `new Map(Object.entries(obj))`           |
| Property validation            | Getter/setter                            |
| Set-once property              | `Object.defineProperty()`                |
| JSON field exclusion           | `JSON.stringify()` replacer              |
| Custom iterator                | Generator                                |
| Function chaining              | Return `this`                            |
| Counter on access              | Getter + closure                         |
| Array-like object              | `Array.prototype` methods                |
| Deep comparison                | Deep-equality utility                    |
| Private employee salary        | `#private` field                         |
| Read-only property enforcement | Proxy                                    |
| Tag lookup                     | `Map` + `Set`                            |
| Grouping                       | `Map` or `Object.groupBy()`              |
| Instance validation            | Shared `WeakSet` or private class fields |
| Flexible property lookup       | Proxy + `Reflect.get()`                  |
| Circular detection             | Ancestor `WeakSet`                       |
| Circular reference removal     | Ancestor tracking                        |
| Dynamic nested properties      | Proxy `get` trap                         |

## **5. Five particularly important senior interview questions**

1. Why is a shared reference different from a circular reference?
2. Why can `JSON.stringify()` fail even when an object has no circular reference?
3. Why does a Proxy `get` trap need to respect non-configurable property invariants?
4. Why is `Map` often preferable to `{}` for dynamic grouping?
5. Why should deep cloning and deep equality explicitly handle `Date`, `Map`, `Set`, arrays, and circular references?

**My recommendation:** Prioritize problems **#3, #12, #14, #17, #18, #20, and #21**. They expose the most important gaps between basic JavaScript knowledge and senior-level understanding of objects, closures, memory, recursion, and metaprogramming.
