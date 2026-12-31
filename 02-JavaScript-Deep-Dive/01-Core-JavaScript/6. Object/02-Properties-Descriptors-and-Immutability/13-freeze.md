# Understanding Object.freeze()

You've provided a detailed explanation of the `Object.freeze()` method and how it works in JavaScript. Below, I'll summarize the key points and add some extra context to help you further understand its behavior and how it differs from similar methods like `Object.seal()`.

---

### 1. **Understanding `Object.freeze()`**

The `Object.freeze()` method in JavaScript is used to freeze an object. This means that you cannot add new properties, remove existing ones, or modify the attributes of the existing properties such as their configurability, enumerability, or writability.

#### Key Characteristics of `Object.freeze()`

- **Prevents Adding New Properties**: You cannot add new properties to a frozen object.
- **Prevents Deleting Existing Properties**: You cannot delete existing properties from a frozen object.
- **Prevents Modifying Property Attributes**: It makes all the existing properties non-configurable (i.e., you cannot change their descriptors such as `writable`, `enumerable`, or `configurable`).
- **Does not make Nested Objects Immutable**: The freezing process is **shallow**. It only affects the top-level properties of an object. If there are nested objects, they are not frozen unless you explicitly freeze them.

---

### 2. **Example of Freezing an Object**

```javascript
const user = {
  name: "John",
  employment: {
    department: "IT",
  },
};

Object.freeze(user);
user.name = "Jane"; // This will not change the name.
user.employment.department = "HR"; // This will work because nested objects are not frozen by default.
console.log(user.name); // "John"
console.log(user.employment.department); // "HR"
```

- **Explanation**: While we tried to freeze the `user` object, we see that the top-level property `name` cannot be changed. However, the nested object `employment` was not frozen, so we could still modify its properties.

---

### 3. **Why Use `Object.freeze()`?**

You might want to use `Object.freeze()` when:

- You want to ensure that the structure of an object does not change, either accidentally or intentionally. This is useful in situations where an object is shared among different parts of a program, and you want to maintain its integrity (e.g., configuration objects or settings).
- When you're following the principles of immutability in functional programming, where data should not be mutated after it is created.

In some ways, `Object.freeze()` acts similarly to the `final` keyword in other programming languages. Once an object is frozen, its structure and properties are **immutable**.

---

### 4. **Shallow vs Deep Freezing**

As noted, `Object.freeze()` only applies a **shallow freeze**. It doesn't freeze nested objects within the frozen object. This means that while the properties of the top-level object become immutable, any nested objects inside it remain mutable.

#### Example of Shallow Freezing

```javascript
const obj = {
  prop: 42,
  nested: {
    a: 1,
    b: 2,
  },
};

Object.freeze(obj);
obj.prop = 33; // Throws an error in strict mode
obj.nested.a = 33; // This will update the value because nested objects are not frozen
console.log(obj.nested.a); // 33
```

To freeze an object deeply (including nested objects), you can implement a custom `deepFreeze()` function that recursively freezes all nested objects.

---

### 5. **Deep Freeze Example**

```javascript
function deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (let name of propNames) {
    let value = object[name];
    object[name] = value && typeof value === "object" ? deepFreeze(value) : value;
  }
  return Object.freeze(object);
}

const obj = {
  prop: 42,
  nested: {
    a: 1,
    b: 2,
  },
};

deepFreeze(obj);
obj.nested.a = 33; // This will not change the value because it's deeply frozen
console.log(obj.nested.a); // 1
```

- **Explanation**: `deepFreeze()` is a recursive function that ensures all nested objects are also frozen, making the object completely immutable at all levels.

---

### 6. **Difference Between `Object.freeze()` and `Object.seal()`**

Both `Object.freeze()` and `Object.seal()` prevent modifications to objects, but they differ in terms of how they handle existing properties.

- **`Object.freeze()`**:
  - Prevents adding, deleting, or modifying properties.
  - All properties are non-writable, non-configurable, and non-enumerable.

- **`Object.seal()`**:
  - Prevents adding and deleting properties.
  - Allows modification of existing properties as long as they are writable. However, it prevents changing the descriptors of existing properties (e.g., making them non-writable).

#### Example

```javascript
const frozenObj = Object.freeze({ username: 'johnsmith' });
const sealedObj = Object.seal({ username: 'johnsmith' });

frozenObj.username = 'jsmith'; // No effect, cannot modify
sealedObj.username = 'jsmith'; // Works, because the property is writable
console.log(frozenObj.username); // 'johnsmith'
console.log(sealedObj.username); // 'jsmith'
```

#### Summary of Key Differences

| Method            | Add Property | Delete Property | Modify Property | Modify Descriptor |
| ----------------- | ------------ | --------------- | --------------- | ----------------- |
| `Object.freeze()` | No           | No              | No              | No                |
| `Object.seal()`   | No           | No              | Yes             | No                |

---

### 7. **Checking if an Object is Frozen or Sealed**

- **`Object.isFrozen()`**: This method checks if an object is frozen (top-level properties are immutable).
- **`Object.isSealed()`**: This method checks if an object is sealed (no new properties can be added or deleted, but existing properties can still be modified if they are writable).

Example:

```javascript
const obj = { prop: 42 };
Object.freeze(obj);

console.log(Object.isFrozen(obj)); // true
console.log(Object.isSealed(obj)); // true
```

---

### 8. **Frozen Sets and Maps**

You can also freeze `Set` and `Map` objects to prevent changes to their structure. However, you cannot modify the internal values, even though `Set` and `Map` objects are designed to be mutable.

#### Example with a Frozen `Set`

```javascript
const frozenSet = iterable => {
  const s = new Set(iterable);
  s.add = undefined;
  s.delete = undefined;
  s.clear = undefined;
  return Object.freeze(s);
};

const mySet = frozenSet([1, 2, 3]);
mySet.add(4); // Does nothing, because the `add` method is undefined
console.log(mySet); // Set { 1, 2, 3 }
```

#### Example with a Frozen `Map`

```javascript
const frozenMap = iterable => {
  const m = new Map(iterable);
  m.set = undefined;
  m.delete = undefined;
  m.clear = undefined;
  return Object.freeze(m);
};

const myMap = frozenMap([['a', 1], ['b', 2]]);
myMap.set('c', 3); // Does nothing, because the `set` method is undefined
console.log(myMap); // Map { 'a' => 1, 'b' => 2 }
```

---

### Conclusion

- **`Object.freeze()`** provides a way to make objects immutable at a shallow level.
- **Deep freezing** can be achieved through a recursive function.
- **`Object.seal()`** is similar but allows modification of writable properties, unlike `Object.freeze()`.
- **Checking immutability** can be done using `Object.isFrozen()` and `Object.isSealed()`.

Using `Object.freeze()` or `Object.seal()` can be an important tool in managing the mutability of your data, especially in large applications where immutability helps avoid bugs and makes the codebase more predictable and maintainable.

`Object.freeze()` is a built-in JavaScript method that makes an object **shallowly immutable**. Once frozen, no modifications can be made to the object's direct properties.

---

**What `Object.freeze()` Prevents**

- ❌ **Adding** new properties
- ❌ **Removing** existing properties (`delete obj.prop`)
- ❌ **Changing** values of existing properties
- ❌ **Changing** property descriptors (`writable`, `enumerable`, `configurable`)
- ❌ **Changing** the object's prototype

```javascript
const user = Object.freeze({
  name: "Alice",
  age: 25
});

user.age = 26;       // Fails (ignored in sloppy mode, TypeError in strict mode)
user.role = "admin"; // Fails
delete user.name;    // Fails

console.log(user);   // { name: "Alice", age: 25 }

```

---

**Under the Hood: Property Descriptors**

Calling `Object.freeze(obj)` automatically updates the descriptor of every existing property:

- Sets `writable: false` (values cannot change).
- Sets `configurable: false` (properties cannot be deleted or reconfigured).
- Marks the object as non-extensible (no new properties can be added).

---

**The "Shallow" Limitation**

`Object.freeze()` only locks the top-level keys. Nested objects or arrays remain fully mutable because their reference pointers don't change:

```javascript
const company = Object.freeze({
  name: "Tech Corp",
  address: {
    city: "New York"
  }
});

company.name = "New Corp";       // Blocked!
company.address.city = "Boston"; // Works! (nested object is not frozen)

console.log(company.address.city); // "Boston"

```

---

**Workaround: Recursive Deep Freeze**

To freeze nested structures completely, run a recursive freeze utility:

```javascript
function deepFreeze(obj) {
  Object.keys(obj).forEach((key) => {
    const val = obj[key];
    if (val !== null && (typeof val === "object" || typeof val === "function")) {
      deepFreeze(val);
    }
  });
  return Object.freeze(obj);
}

const secureConfig = deepFreeze({
  api: { url: "https://api.example.com", port: 443 }
});

secureConfig.api.port = 80; // Blocked!

```

---

**Checking if an Object is Frozen**

```javascript
const data = { x: 10 };
console.log(Object.isFrozen(data)); // false

Object.freeze(data);
console.log(Object.isFrozen(data)); // true
```<ElicitationsGroup message="To explore JavaScript object protection mechanisms further:">

  <Elicitation label="Compare Object.freeze vs Object.seal vs Object.preventExtensions" query="Compare Object.freeze, Object.seal, and Object.preventExtensions with differences and examples."/>
  <Elicitation label="How to make immutable state using JavaScript Proxy" query="How can I create an immutable or read-only object using a JavaScript Proxy?"/>
</ElicitationsGroup>

```

# `freeze.md`**&#x20;– JavaScript&#x20;**`Object.freeze()`**&#x20;Complete Guide**

Your explanation covers the main concepts. There are a few important corrections and advanced interview points worth adding, especially around property descriptors, deep freezing, `Map`, `Set`, and JavaScript strict mode.

## **1. What is&#x20;**`Object.freeze()`**?**

`Object.freeze()` is a built-in JavaScript method that makes an object **shallowly immutable**.

It prevents:

- Adding new properties.
- Deleting existing properties.
- Changing existing data property values.
- Changing property descriptors.
- Changing the object's prototype.

```javascript
const user = {
  name: "John",
  age: 25,
};

Object.freeze(user);

user.age = 30;
user.role = "Developer";
delete user.name;

console.log(user);
```

Output:

```javascript
{
  name: "John",
  age: 25
}
```

**Important:** Failed modifications are silently ignored in non-strict mode. In strict mode, attempts to modify frozen properties throw a `TypeError`.

## **2. Understanding property descriptors**

Before freezing:

```javascript
const user = {
  name: "John",
};

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

After freezing:

```javascript
Object.freeze(user);

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```javascript
{
  value: "John",
  writable: false,
  enumerable: true,
  configurable: false
}
```

`Object.freeze()` effectively:

1. Makes the object non-extensible.
2. Makes existing properties non-configurable.
3. Makes existing data properties non-writable.

**Interview point:** Freezing does not change `enumerable` to `false`. Existing enumerable properties remain enumerable.

## **3. Shallow freeze vs deep freeze**

This is one of the most frequently asked interview questions.

### **Shallow freeze**

```javascript
const company = {
  name: "Tech Corp",
  address: {
    city: "Pune",
  },
};

Object.freeze(company);

company.name = "New Corp";
company.address.city = "Mumbai";

console.log(company.name);          // Tech Corp
console.log(company.address.city);  // Mumbai
```

Why?

`Object.freeze()` freezes only the top-level object. The nested `address` object remains mutable.

**Shallow freeze visualization**

**company**

Frozen

name: "Tech Corp"

**address**

Not frozen

city: "Mumbai" – mutable

The top-level reference is protected, but the referenced nested object is not.

## **4. Implementing&#x20;**`deepFreeze()`

A recursive function can freeze nested objects.

### **Basic implementation**

```javascript
function deepFreeze(obj) {
  Object.keys(obj).forEach((key) => {
    const value = obj[key];

    if (value !== null && typeof value === "object") {
      deepFreeze(value);
    }
  });

  return Object.freeze(obj);
}
```

Example:

```javascript
const config = {
  api: {
    url: "https://api.example.com",
    settings: {
      timeout: 5000,
    },
  },
};

deepFreeze(config);

console.log(Object.isFrozen(config));                // true
console.log(Object.isFrozen(config.api));            // true
console.log(Object.isFrozen(config.api.settings));   // true
```

### **Production-oriented implementation**

The basic implementation has limitations:

- It does not handle circular references.
- `Object.keys()` ignores symbol and non-enumerable properties.
- It does not handle functions as nested objects.
- Reading properties can invoke getters.

A more robust version:

```javascript
function deepFreeze(obj, seen = new WeakSet()) {
  if (
    obj === null ||
    (typeof obj !== "object" && typeof obj !== "function") ||
    seen.has(obj)
  ) {
    return obj;
  }

  seen.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, key);

    if (descriptor && "value" in descriptor) {
      deepFreeze(descriptor.value, seen);
    }
  }

  return Object.freeze(obj);
}
```

Why use `Reflect.ownKeys()`?

It includes:

- Enumerable string properties.
- Non-enumerable string properties.
- Symbol properties.

Why use `WeakSet`?

It prevents infinite recursion when circular references exist.

Example:

```javascript
const obj = {
  name: "John",
};

obj.self = obj;

deepFreeze(obj);

console.log(Object.isFrozen(obj)); // true
```

**Limitation:** Even this implementation does not guarantee deep immutability for every JavaScript object. For example, freezing a `Map` does not freeze its entries, and freezing an object with accessor properties does not disable its setters.

## **5. Difference between&#x20;**`freeze()`**,&#x20;**`seal()`**, and&#x20;**`preventExtensions()`

This is a very common senior JavaScript interview question.

| Feature                    | `preventExtensions()` | `seal()` | `freeze()`              |
| -------------------------- | --------------------- | -------- | ----------------------- |
| Add properties             | No                    | No       | No                      |
| Delete properties          | Yes, if configurable  | No       | No                      |
| Modify writable values     | Yes                   | Yes      | No                      |
| Change descriptors         | Some changes allowed  | Limited  | No                      |
| Configurable becomes false | No                    | Yes      | Yes                     |
| Writable becomes false     | No                    | No       | Yes for data properties |

### **Example:&#x20;**`Object.preventExtensions()`

```javascript
const user = {
  name: "John",
};

Object.preventExtensions(user);

user.age = 25;        // Fails
user.name = "David";  // Works
delete user.name;     // Works

console.log(user);
```

### **Example:&#x20;**`Object.seal()`

```javascript
const user = {
  name: "John",
};

Object.seal(user);

user.age = 25;        // Fails
user.name = "David";  // Works
delete user.name;     // Fails

console.log(user);
```

### **Example:&#x20;**`Object.freeze()`

```javascript
const user = {
  name: "John",
};

Object.freeze(user);

user.age = 25;        // Fails
user.name = "David";  // Fails
delete user.name;     // Fails

console.log(user);
```

## **6. Checking object protection status**

JavaScript provides three useful methods:

```javascript
const obj = { name: "John" };

console.log(Object.isExtensible(obj)); // true
console.log(Object.isSealed(obj));     // false
console.log(Object.isFrozen(obj));     // false
```

After freezing:

```javascript
Object.freeze(obj);

console.log(Object.isExtensible(obj)); // false
console.log(Object.isSealed(obj));     // true
console.log(Object.isFrozen(obj));    // true
```

Remember:

- Every frozen object is sealed.
- Every sealed object is non-extensible.
- Every non-extensible object is not necessarily sealed or frozen.

## **7. Important: Freezing Map and Set**

One of the most common misconceptions is that `Object.freeze()` makes Map and Set contents immutable.

It does not.

### **Frozen Map**

```javascript
const map = new Map([
  ["name", "John"],
]);

Object.freeze(map);

map.set("age", 25);

console.log(map.get("age")); // 25
```

### **Frozen Set**

```javascript
const set = new Set([10, 20]);

Object.freeze(set);

set.add(30);

console.log([...set]); // [10, 20, 30]
```

Why?

Map and Set store their entries in internal collection data, not ordinary object properties controlled by the freeze operation.

### **A read-only wrapper for Map**

For a basic read-only interface, you can expose only read methods:

```javascript
function readonlyMap(source) {
  const map = new Map(source);

  return Object.freeze({
    get: key => map.get(key),
    has: key => map.has(key),
    entries: () => map.entries(),
    keys: () => map.keys(),
    values: () => map.values(),
    get size() {
      return map.size;
    },
    [Symbol.iterator]: () => map[Symbol.iterator](),
  });
}

const map = readonlyMap([
  ["name", "John"],
]);

console.log(map.get("name")); // John
console.log(map.size);        // 1
```

This hides the underlying Map's mutation methods from callers. It is a basic read-only API, not a complete security boundary against all possible access to the underlying data.

Also, the values returned by `get()` can themselves be mutable objects.

## **8. Object.freeze() vs const**

Another common interview question:

```javascript
const user = {
  name: "John",
};

user.name = "David"; // Allowed

user.age = 25;       // Allowed

// user = {};        // TypeError
```

`const` prevents reassignment of the variable binding, not modification of the object.

Compare:

```javascript
const user = Object.freeze({
  name: "John",
});

user.name = "David"; // Fails
// user = {};        // TypeError
```

| Feature                                    | `const` | `Object.freeze()` |
| ------------------------------------------ | ------- | ----------------- |
| Prevent variable reassignment              | Yes     | No                |
| Prevent adding properties                  | No      | Yes               |
| Prevent deleting properties                | No      | Yes               |
| Prevent modifying existing data properties | No      | Yes               |
| Deep immutability                          | No      | No                |

## **9. Real-world React scenario**

Suppose an application has shared configuration that should not be accidentally modified by components.

```javascript
export const APP_CONFIG = Object.freeze({
  API_URL: "/api",
  PAGE_SIZE: 20,
  FEATURES: Object.freeze({
    DARK_MODE: true,
    NOTIFICATIONS: false,
  }),
});
```

Usage:

```javascript
function getPageSize() {
  return APP_CONFIG.PAGE_SIZE;
}
```

This helps protect shared configuration from accidental mutation.

For React state, however, remember that freezing is not a replacement for immutable state updates.

```javascript
const [user, setUser] = useState({
  name: "John",
  age: 25,
});

// Correct immutable update
setUser(prev => ({
  ...prev,
  age: 26,
}));
```

## **10. Senior JavaScript interview questions**

1\. Is Object.freeze() shallow or deep?It is shallow. Nested objects remain mutable unless they are frozen separately.2. Can we add a property to a frozen object?No. A frozen object is non-extensible.3. Can we modify a nested object inside a frozen object?Yes, unless the nested object is also frozen.4. What happens when modifying a frozen object in strict mode?An attempted change to a protected property generally throws a TypeError.5. Does Object.freeze() freeze Map and Set entries?No. It freezes ordinary object properties, not the internal collection entries.6. What is the difference between freeze and seal?Both prevent adding and deleting properties. Freeze also prevents changing existing data property values; seal permits changes to writable values.7. What is the difference between const and Object.freeze()?const prevents reassignment of a binding. Object.freeze() protects an object's own properties.8. How can you implement deepFreeze safely?Use recursion, Reflect.ownKeys() and a WeakSet to handle symbols, non-enumerable properties and circular references. Special objects need additional consideration.9. Does Object.freeze() prevent changing an object's prototype?Yes. A frozen object is non-extensible, so its prototype cannot be changed using Object.setPrototypeOf().10. Can a frozen object contain a property with a setter?Yes. Freezing does not remove accessor setters. A setter can still execute and potentially modify external or nested state.11. Is Object.freeze() recursive for arrays?No. It freezes the array's own properties, including its length and indexed properties, but not objects referenced by its elements.12. What is the relationship between isFrozen, isSealed and isExtensible?A frozen object is sealed and non-extensible. A sealed object is non-extensible, but it may still have writable properties.

## **Quick revision**

| Method                              | Purpose                                                                    |
| ----------------------------------- | -------------------------------------------------------------------------- |
| `Object.freeze()`                   | Prevents changes to existing own properties and adding/removing properties |
| `Object.seal()`                     | Prevents adding/removing properties                                        |
| `Object.preventExtensions()`        | Prevents adding properties                                                 |
| `Object.isFrozen()`                 | Checks frozen status                                                       |
| `Object.isSealed()`                 | Checks sealed status                                                       |
| `Object.isExtensible()`             | Checks whether new properties can be added                                 |
| `Reflect.ownKeys()`                 | Gets all own string and symbol keys                                        |
| `Object.getOwnPropertyDescriptor()` | Inspects a property's descriptor                                           |

**Senior interview takeaway:** `Object.freeze()` protects an object's property structure and data properties, but it does not guarantee deep immutability. Pay particular attention to nested references, accessor setters, and Map/Set internal data.
