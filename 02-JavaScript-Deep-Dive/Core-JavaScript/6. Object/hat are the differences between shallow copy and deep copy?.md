***hat are the differences between shallow copy and deep copy?.md***

### 10. What are the differences between shallow copy and deep copy?

- **Shallow Copy**: Creates a copy of the object, but nested objects are still references to the original objects.
- **Deep Copy**: Creates a fully independent copy of the object, including nested objects.

Example:

```javascript
const obj1 = { a: 1, b: { c: 2 } };
const shallowCopy = { ...obj1 };
shallowCopy.b.c = 3;
console.log(obj1.b.c); // 3 (shallow copy modified the original object)
```

# **Shallow Copy vs Deep Copy in JavaScript**

This is a frequently asked JavaScript interview question, especially for senior React developers because React state updates depend heavily on understanding object references and immutability.

## **1. What is a shallow copy?**

A **shallow copy** creates a new object, but nested objects and arrays are still shared by reference.

Example:

```javascript
const obj1 = {
  name: "John",
  age: 30,
  address: {
    city: "Pune",
    country: "India"
  }
};

// Shallow copy
const shallowCopy = { ...obj1 };

shallowCopy.name = "David";
shallowCopy.address.city = "Mumbai";

console.log(obj1.name);         // John
console.log(obj1.address.city); // Mumbai
```

**Why does this happen?**

- `name` is a primitive value, so changing the copied property doesn't affect the original.
- `address` is an object, so both objects reference the same nested object.

**Shallow copy reference structure**

Both objects point to the same nested address object.

## **2. What is a deep copy?**

A **deep copy** creates a new object and recursively copies nested objects and arrays, so the copied structure doesn't share those nested references with the original.

```javascript
const obj1 = {
  name: "John",
  age: 30,
  address: {
    city: "Pune",
    country: "India"
  }
};

// Deep copy
const deepCopy = structuredClone(obj1);

deepCopy.address.city = "Mumbai";

console.log(obj1.address.city);     // Pune
console.log(deepCopy.address.city); // Mumbai
```

Here, modifying the nested object in the copy doesn't affect the original.

**Deep copy reference structure**

Original and copied objects have separate nested references.

## **3. Different ways to create a shallow copy**

### **Method 1: Spread operator**

```javascript
const original = {
  name: "John",
  address: { city: "Pune" }
};

const copy = { ...original };
```

### **Method 2: Object.assign()**

```javascript
const copy = Object.assign({}, original);
```

### **Method 3: Array.slice()**

```javascript
const original = [1, 2, { value: 3 }];

const copy = original.slice();

copy[2].value = 100;

console.log(original[2].value); // 100
```

### **Method 4: Array spread**

```javascript
const original = [1, 2, { value: 3 }];

const copy = [...original];
```

All four approaches create shallow copies.

## **4. Different ways to create a deep copy**

### **Method 1:&#x20;**`structuredClone()`**&#x20;– Recommended for supported data**

```javascript
const original = {
  name: "John",
  address: {
    city: "Pune"
  },
  skills: ["React", "JavaScript"]
};

const copy = structuredClone(original);

copy.address.city = "Mumbai";
copy.skills.push("TypeScript");

console.log(original.address.city); // Pune
console.log(original.skills);       // ["React", "JavaScript"]
```

It supports many built-in data types, including:

- Nested objects and arrays.
- Date.
- Map and Set.
- Circular references.
- ArrayBuffer and typed arrays.

Limitations:

- Functions cannot be cloned.
- DOM nodes cannot be cloned.
- Some objects, such as WeakMap and WeakSet, are not supported.
- Custom prototype chains and property descriptors are not preserved as a general-purpose object clone.

### **Method 2: JSON serialization**

```javascript
const original = {
  name: "John",
  address: {
    city: "Pune"
  }
};

const copy = JSON.parse(JSON.stringify(original));
```

This works for simple JSON-compatible data, but has important limitations.

| Data type                   | JSON clone behavior               |
| --------------------------- | --------------------------------- |
| String                      | Preserved                         |
| Number                      | Preserved, except special numbers |
| Boolean                     | Preserved                         |
| `undefined` object property | Omitted                           |
| Function                    | Omitted from objects              |
| Symbol property             | Omitted                           |
| Date                        | Converted to string               |
| Map / Set                   | Usually becomes `{}`              |
| `NaN` / `Infinity`          | Converted to `null`               |
| Circular reference          | Throws error                      |
| BigInt                      | Throws error                      |

**Interview tip:** JSON serialization is not a universal deep-copy solution.

### **Method 3: Recursive deep copy**

You can implement a basic recursive deep-copy function for plain objects and arrays.

```javascript
function deepClone(value) {
  if (value === null || typeof value !== "object") {
    return value;
  }

  const result = Array.isArray(value) ? [] : {};

  for (const key of Reflect.ownKeys(value)) {
    result[key] = deepClone(value[key]);
  }

  return result;
}
```

Example:

```javascript
const original = {
  name: "John",
  address: {
    city: "Pune"
  },
  skills: ["React", "JavaScript"]
};

const copy = deepClone(original);

copy.address.city = "Mumbai";
copy.skills.push("Node.js");

console.log(original.address.city); // Pune
console.log(original.skills);
// ["React", "JavaScript"]
```

**Important limitation:** This is an educational implementation, not a production-ready universal clone. It does not correctly handle circular references, Date, Map, Set, accessors, property descriptors, or custom prototypes.

## **5. Shallow copy vs deep copy comparison**

| Feature                             | Shallow copy                     | Deep copy                            |
| ----------------------------------- | -------------------------------- | ------------------------------------ |
| Creates new outer object            | Yes                              | Yes                                  |
| Copies primitive values             | Yes                              | Yes                                  |
| Copies nested objects independently | No                               | Yes                                  |
| Shares nested references            | Yes                              | No, for cloned supported data        |
| Performance                         | Generally faster                 | Generally more expensive             |
| Memory usage                        | Generally lower                  | Generally higher                     |
| Common methods                      | Spread, `slice`, `Object.assign` | `structuredClone`, recursive cloning |

## **6. Important interview concept: Reference equality**

```javascript
const original = {
  user: {
    name: "John"
  }
};

const shallow = { ...original };
const deep = structuredClone(original);

console.log(original === shallow);       // false
console.log(original.user === shallow.user); // true

console.log(original === deep);          // false
console.log(original.user === deep.user); // false
```

This is a very common interview question.

- The outer object is different in both copies.
- The nested object is shared in a shallow copy.
- The nested object is independent in a deep copy.

## **7. Real-world React scenario**

Suppose you have user profile state:

```javascript
const [user, setUser] = useState({
  name: "John",
  address: {
    city: "Pune"
  }
});
```

Incorrect update:

```javascript
const updatedUser = { ...user };

updatedUser.address.city = "Mumbai";

setUser(updatedUser);
```

Why is this problematic?

The nested `address` object is shared with the previous state. You have mutated the existing state structure.

Correct immutable update:

```javascript
setUser(prevUser => ({
  ...prevUser,
  address: {
    ...prevUser.address,
    city: "Mumbai"
  }
}));
```

This creates new references for both the outer user object and the changed nested address object.

**Senior React interview point:** You don't always need a complete deep copy when updating React state. Copy only the objects along the path being changed. This is usually more efficient and preserves references for unchanged data.

## **8. Interview questions**

**Q1. Does the spread operator create a deep copy?**

No. It creates a shallow copy.

**Q2. Is&#x20;**`Object.assign()`**&#x20;a deep-copy method?**

No. It copies only the top-level properties.

**Q3. What is the difference between&#x20;**`structuredClone()`**&#x20;and JSON cloning?**

`structuredClone()` supports more data types and circular references. JSON cloning is restricted to JSON-compatible values and changes or omits several JavaScript types.

**Q4. Why shouldn't we deep-clone the entire React state on every update?**

It can be expensive and creates new references for unchanged objects, potentially causing unnecessary rendering.

**Q5. What is a circular reference?**

An object that references itself directly or indirectly.

```javascript
const obj = {};
obj.self = obj;

const copy = structuredClone(obj);

console.log(copy.self === copy); // true
```

**Q6. Does a deep copy always preserve the original object's prototype?**

No. It depends on the cloning method. For example, `structuredClone()` does not generally preserve custom class prototypes.

## **9. Quick coding challenge**

What will be the output?

```javascript
const original = {
  a: 10,
  b: {
    c: 20
  }
};

const copy = { ...original };

copy.a = 100;
copy.b.c = 200;

console.log(original.a);
console.log(original.b.c);
```

**Choose the correct output:**

`100` and `200`

`10` and `200`

`10` and `20`

`100` and `20`

Check answer

**Final takeaway:** Shallow copy creates a new outer reference but shares nested references. Deep copy creates independent copies of the supported nested data. In React, prefer targeted immutable updates instead of blindly deep-cloning the entire state.
