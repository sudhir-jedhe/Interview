# Approach 4: Function constructor

### **Approach 4: Function constructor**

```javascript
function myObjectCreate(proto) {
  const fn = new Function();

  fn.prototype = proto;

  return new fn();
}
```

Not recommended

Problems:

- Unnecessary dynamic function construction.
- Can violate Content Security Policy restrictions.
- Does not correctly handle `null`.
- Adds no benefit over an ordinary constructor function.

## **3. Best custom implementation using Object.setPrototypeOf()**

If the goal is to implement `Object.create()` without calling the built-in `Object.create()`, this is a straightforward modern implementation:

```javascript
function myObjectCreate(proto, propertiesObject) {
  if (
    proto !== null &&
    typeof proto !== "object" &&
    typeof proto !== "function"
  ) {
    throw new TypeError(
      "Object prototype may only be an Object or null"
    );
  }

  const obj = Object.setPrototypeOf({}, proto);

  if (propertiesObject !== undefined) {
    Object.defineProperties(obj, propertiesObject);
  }

  return obj;
}
```

### **Test cases**

```javascript
const person = {
  greet() {
    return "Hello";
  }
};

const employee = myObjectCreate(person, {
  name: {
    value: "John",
    writable: true,
    enumerable: true,
    configurable: true
  }
});

console.log(employee.name);    // John
console.log(employee.greet()); // Hello

console.log(Object.getPrototypeOf(employee) === person);
// true
```

Test null prototype:

```javascript
const dictionary = myObjectCreate(null);

dictionary.name = "John";

console.log(Object.getPrototypeOf(dictionary)); // null
console.log(dictionary.toString);                // undefined
console.log(dictionary.hasOwnProperty);          // undefined
```

This supports the main behavior, but it is not a complete specification-level polyfill. For example, a full implementation must also respect the property-descriptor argument's validation and conversion rules.

## **4. Important: Why the constructor approach fails for null**

Consider:

```javascript
function F() {}

F.prototype = null;

const obj = new F();

console.log(Object.getPrototypeOf(obj) === Object.prototype);
// true
```

Why?

When a constructor's `.prototype` is not an object, ordinary construction uses the default prototype for the relevant function realm.

Therefore, the constructor technique cannot create an object whose prototype is `null`.

`Object.setPrototypeOf()` can:

```javascript
const obj = Object.setPrototypeOf({}, null);

console.log(Object.getPrototypeOf(obj)); // null
```

## **5. Comparison of all approaches**

| Approach                | Object prototype | Null prototype                       | Property descriptors      |
| ----------------------- | ---------------- | ------------------------------------ | ------------------------- |
| Constructor function    | Yes              | No                                   | No                        |
| `obj.__proto__ = proto` | Yes              | Yes, with inherited setter available | No                        |
| `{ __proto__: proto }`  | Yes              | Yes                                  | No                        |
| `new Function()`        | Yes              | No                                   | No                        |
| `Object.setPrototypeOf` | Yes              | Yes                                  | With extra implementation |
| Native `Object.create`  | Yes              | Yes                                  | Yes                       |

One correction to your original notes: `__proto__` is legacy/deprecated for general-purpose use, but the object-literal prototype setter syntax remains standardized.

## **6. Senior JavaScript interview questions**

**Q1. What is the difference between Object.create() and **`new`**?**

```javascript
const parent = {
  greet() {
    return "Hello";
  }
};

const obj1 = Object.create(parent);

function Person() {}
Person.prototype = parent;

const obj2 = new Person();
```

Both objects inherit from `parent`, but `new` also executes the constructor function.

**Q2. Does Object.create() copy properties?**

No. It establishes a prototype relationship.

**Q3. What is the difference between Object.create() and ?**

```javascript
const a = {};
const b = Object.create({});

console.log(Object.getPrototypeOf(a) === Object.prototype); // true
console.log(Object.getPrototypeOf(b) === Object.prototype); // false
```

`b` inherits from a separate empty object, which itself inherits from `Object.prototype`.

**Q4. Why use Object.create(null)?**

To create a dictionary without inherited properties.

```javascript
const map = Object.create(null);

map.name = "John";

console.log(map.toString); // undefined
```

**Q5. What is the difference between prototype and proto?**

- `prototype`: Property on constructor functions, used as the prototype for instances created with `new`.
- `__proto__`: Legacy accessor for an object's internal prototype, when inherited from `Object.prototype`.

**Q6. Can functions be passed to Object.create()?**

Yes. Functions are objects and are valid prototype arguments.

```javascript
function greet() {}

const obj = Object.create(greet);

console.log(Object.getPrototypeOf(obj) === greet); // true
```

**Q7. What happens if we pass a primitive?**

```javascript
Object.create(10);
```

It throws a `TypeError`.

**Q8. Does Object.create() support property descriptors?**

Yes.

```javascript
const obj = Object.create(null, {
  name: {
    value: "John",
    writable: true,
    enumerable: true,
    configurable: true
  }
});
```

**Q9. What is the difference between Object.create(null) and Map?**

| Object.create(null)                              | Map                                        |
| ------------------------------------------------ | ------------------------------------------ |
| String and Symbol keys                           | Any key type                               |
| No prototype                                     | Map prototype                              |
| No built-in size                                 | `.size`                                    |
| JSON-compatible for enumerable string properties | Requires conversion for JSON serialization |

**Q10. How do you check an object's prototype?**

```javascript
Object.getPrototypeOf(obj);
```

## **7. Final interview takeaway**

Remember these three implementations:

```javascript
// 1. Native implementation
const obj1 = Object.create(proto);

// 2. Constructor technique (does not support null)
function F() {}
F.prototype = proto;
const obj2 = new F();

// 3. Modern prototype-setting technique
const obj3 = Object.setPrototypeOf({}, proto);
```

**My recommendation:** For a senior JavaScript interview, understand the constructor technique, `[[Prototype]]`, `Object.create(null)`, property descriptors, and why `Object.setPrototypeOf()` handles cases that the constructor technique cannot.
