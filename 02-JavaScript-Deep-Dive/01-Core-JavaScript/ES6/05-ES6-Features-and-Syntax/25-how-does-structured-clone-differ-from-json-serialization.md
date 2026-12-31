# **How does Structured Clone differ from JSON Serialization in JavaScript?**

Both **Structured Clone** and **JSON Serialization** can be used to copy JavaScript data, but they work differently and support different data types.

The biggest difference is:

- **Structured Clone** supports many built-in JavaScript types, including `Date`, `Map`, `Set`, and circular references.
- **JSON Serialization** converts data into a JSON string, which has limited data-type support.

## **1. What is Structured Clone?**

Structured Clone is a built-in JavaScript mechanism for creating a deep copy of supported values.

JavaScript provides the `structuredClone()` method.

```javascript
const user = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const copiedUser = structuredClone(user);

copiedUser.address.city = "Mumbai";

console.log(user.address.city);      // Pune
console.log(copiedUser.address.city); // Mumbai
```

**Why?**

The nested object is also copied, so modifying the copy does not affect the original.

## **2. What is JSON Serialization?**

JSON serialization converts a JavaScript value into a JSON string using `JSON.stringify()`.

We can convert that string back into a JavaScript value using `JSON.parse()`.

```javascript
const user = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const copiedUser = JSON.parse(JSON.stringify(user));

copiedUser.address.city = "Mumbai";

console.log(user.address.city); // Pune
```

This technique can create a deep copy of simple, JSON-compatible data.

## **3. Key differences**

| Feature             | Structured Clone                         | JSON Serialization                  |
| ------------------- | ---------------------------------------- | ----------------------------------- |
| Method              | `structuredClone()`                      | `JSON.stringify()` + `JSON.parse()` |
| Deep copy           | Yes                                      | For supported JSON data             |
| Nested objects      | Supported                                | Supported                           |
| Date                | Preserves Date                           | Converts to string                  |
| Map / Set           | Supported                                | Usually becomes `{}`                |
| undefined           | Preserved in supported object properties | Omitted from objects                |
| Functions           | Not supported                            | Omitted from objects                |
| Symbol values       | Not supported                            | Omitted from objects                |
| Circular references | Supported                                | Throws error                        |
| BigInt              | Supported                                | Throws error                        |
| DOM elements        | Not supported                            | Generally serializes to `{}`        |

## **4. Important practical examples**

### **Example 1: Date object**

**Structured Clone:**

```javascript
const original = {
  createdAt: new Date()
};

const copy = structuredClone(original);

console.log(copy.createdAt instanceof Date);
// true
```

**JSON Serialization:**

```javascript
const original = {
  createdAt: new Date()
};

const copy = JSON.parse(JSON.stringify(original));

console.log(copy.createdAt instanceof Date);
// false

console.log(typeof copy.createdAt);
// string
```

JSON converts the Date into an ISO date string.

### **Example 2: Undefined values**

```javascript
const user = {
  name: "Sudhir",
  age: undefined
};
```

**Structured Clone:**

```javascript
const copy = structuredClone(user);

console.log(copy);
// { name: "Sudhir", age: undefined }
```

**JSON Serialization:**

```javascript
const copy = JSON.parse(JSON.stringify(user));

console.log(copy);
// { name: "Sudhir" }
```

JSON removes properties whose values are `undefined`.

### **Example 3: Map and Set**

**Structured Clone:**

```javascript
const original = {
  users: new Map([["id", 101]]),
  roles: new Set(["Admin", "User"])
};

const copy = structuredClone(original);

console.log(copy.users instanceof Map); // true
console.log(copy.roles instanceof Set); // true
```

**JSON Serialization:**

```javascript
const original = {
  users: new Map([["id", 101]]),
  roles: new Set(["Admin", "User"])
};

const copy = JSON.parse(JSON.stringify(original));

console.log(copy);
// { users: {}, roles: {} }
```

### **Example 4: Circular references**

A circular reference occurs when an object references itself, directly or indirectly.

```javascript
const user = {
  name: "Sudhir"
};

user.self = user;
```

**Structured Clone:**

```javascript
const copy = structuredClone(user);

console.log(copy.self === copy);
// true
```

**JSON Serialization:**

```javascript
JSON.stringify(user);
// TypeError: Converting circular structure to JSON
```

Structured Clone handles circular references, while JSON serialization cannot.

## **5. Important limitations of Structured Clone**

Structured Clone does not support every JavaScript value.

For example:

```javascript
const user = {
  name: "Sudhir",
  greet: function () {
    console.log("Hello");
  }
};

structuredClone(user);
// DataCloneError
```

Functions cannot be cloned.

Other limitations:

- DOM nodes cannot be cloned.
- Symbol values cannot be cloned.
- Custom class prototypes and property descriptors are not preserved.
- Getters and setters are not preserved as accessors; enumerable properties are read and cloned as values.

## **6. Real-world React scenario**

Imagine you are building a wealth-management application where users can edit their investment portfolio.

You want to create a deep copy of the portfolio before allowing users to modify it.

```javascript
const portfolio = {
  user: "Sudhir",
  investments: [
    {
      type: "PPF",
      amount: 10000,
      createdAt: new Date()
    }
  ]
};

const draftPortfolio = structuredClone(portfolio);

draftPortfolio.investments[0].amount = 15000;

console.log(portfolio.investments[0].amount);
// 10000

console.log(draftPortfolio.investments[0].amount);
// 15000
```

This keeps the original portfolio unchanged.

**React interview tip:** React state should be updated immutably. You don't need `structuredClone()` for every state update. Prefer targeted updates using spread syntax or other immutable techniques because cloning an entire large state object can be expensive.

## **7. When should you use each?**

| Scenario                                     | Recommended                       |
| -------------------------------------------- | --------------------------------- |
| Copying nested objects with Date, Map or Set | Structured Clone                  |
| Handling circular references                 | Structured Clone                  |
| Sending data through JSON APIs               | JSON serialization                |
| Storing JSON-compatible data                 | JSON serialization                |
| Copying simple configuration objects         | Either, depending on requirements |
| Copying objects containing functions         | Neither                           |

## **8. Interview-ready answer**

"Structured Clone and JSON serialization are two different mechanisms for copying JavaScript data. Structured Clone creates a deep copy and supports types such as Date, Map, Set, BigInt and circular references. JSON serialization converts an object into a JSON string and has limitations with undefined, functions, symbols, Date objects and circular references. I prefer structuredClone when I need to deep-copy supported JavaScript data, while JSON serialization is useful for data interchange with APIs."

## **9. Test your understanding**

**1. Which method supports circular references?**

JSON.stringify()

structuredClone()

Both

Neither

Correct — Structured Clone supports circular references.

**2. What happens to a Date object after JSON serialization and parsing?**

It remains a Date

It becomes a string

It becomes undefined

It throws an error

Correct — JSON.stringify converts Date to an ISO string.

**3. Can structuredClone() copy a function?**

Yes

No

Correct — Functions are not structured-cloneable.

**4. What happens to an undefined object property during JSON serialization?**

It becomes null

It becomes a string

It is omitted

It throws an error

Incorrect — Undefined-valued object properties are omitted by JSON.stringify.

**Score: 3/4**

Try again
