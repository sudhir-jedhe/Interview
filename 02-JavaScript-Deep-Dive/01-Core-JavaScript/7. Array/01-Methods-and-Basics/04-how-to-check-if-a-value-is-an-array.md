# **JavaScript: How to Check Whether a Value Is an Array**

Your explanation is correct. `Array.isArray()` is the recommended and most reliable way to check whether a value is an actual JavaScript array.

Let's review it from a senior JavaScript interview perspective.

## **1. Using&#x20;**`Array.isArray()`

```javascript
console.log(Array.isArray(5)); // false
console.log(Array.isArray("")); // false
console.log(Array.isArray()); // false
console.log(Array.isArray(undefined)); // false
console.log(Array.isArray(null)); // false
console.log(Array.isArray({ length: 5 })); // false
console.log(Array.isArray([])); // true
console.log(Array.isArray([1, 2, 3])); // true
```

It returns a boolean.

**Important:** An array-like object is not necessarily an array.

```javascript
const obj = {
  0: "A",
  1: "B",
  length: 2,
};

console.log(Array.isArray(obj)); // false
```

## **2. Why not use&#x20;**`typeof`**?**

```javascript
const arr = [10, 20, 30];

console.log(typeof arr); // "object"
console.log(typeof {}); // "object"
console.log(typeof null); // "object"
```

`typeof` cannot distinguish arrays from ordinary objects.

Therefore, prefer:

```javascript
Array.isArray(arr); // true
```

## **3. Understanding your polyfill**

Your implementation:

```javascript
function isArray(value) {
  return Object.prototype.toString.call(value) === "[object Array]";
}
```

This works in many ordinary cases and is a classic cross-realm-compatible technique.

### **How does it work?**

```javascript
console.log(Object.prototype.toString.call([]));
// [object Array]

console.log(Object.prototype.toString.call({}));
// [object Object]

console.log(Object.prototype.toString.call(null));
// [object Null]
```

It uses the object's internal `[[Class]]`-style tag behavior to identify the value.

### **Important limitation:&#x20;**`Symbol.toStringTag`

```javascript
const obj = {
  [Symbol.toStringTag]: "Array",
};

console.log(Object.prototype.toString.call(obj));
// [object Array]

console.log(Array.isArray(obj));
// false
```

An ordinary object can customize its string tag. Therefore, `Object.prototype.toString` is not a fully reliable replacement for `Array.isArray()`.

## **4. Why is&#x20;**`Array.isArray()`**&#x20;better than&#x20;**`instanceof Array`**?**

This is a very common senior interview question.

```javascript
const arr = [10, 20, 30];

console.log(arr instanceof Array); // true
console.log(Array.isArray(arr)); // true
```

For an array created in another JavaScript realm, such as an iframe, the result can differ.

```javascript
// Conceptual browser example:

const iframeArray = iframe.contentWindow.Array;

const arr = new iframeArray(1, 2, 3);

console.log(arr instanceof Array); // false
console.log(Array.isArray(arr)); // true
```

Why?

Each realm has its own `Array` constructor and prototype.

`instanceof` checks the constructor's prototype chain, while `Array.isArray()` checks whether the value is an actual array.

| Feature                     | `Array.isArray()` | `instanceof Array` |
| --------------------------- | ----------------- | ------------------ |
| Normal arrays               | Yes               | Yes                |
| Cross-realm arrays          | Yes               | Can fail           |
| Array-like objects          | No                | No                 |
| Custom `Symbol.hasInstance` | Not relevant      | Can affect result  |
| Recommended                 | Yes               | No                 |

## **5. What about Proxy objects?**

A Proxy wrapping an array is still recognized as an array.

```javascript
const arr = [10, 20, 30];

const proxy = new Proxy(arr, {});

console.log(Array.isArray(proxy)); // true
```

But a Proxy wrapping an ordinary object is not an array.

```javascript
const proxy = new Proxy({}, {});

console.log(Array.isArray(proxy)); // false
```

A revoked Proxy throws a `TypeError`:

```javascript
const { proxy, revoke } = Proxy.revocable([], {});

revoke();

try {
  console.log(Array.isArray(proxy));
} catch (error) {
  console.log(error.name); // TypeError
}
```

## **6. What about subclasses of Array?**

`Array.isArray()` also recognizes array subclasses.

```javascript
class CustomArray extends Array {}

const arr = new CustomArray(10, 20, 30);

console.log(Array.isArray(arr)); // true
console.log(arr instanceof Array); // true
```

It checks whether the value is an array, not whether it was created directly using the `Array` constructor.

## **7. Can we implement a custom&#x20;**`isArray()`**?**

A basic educational implementation:

```javascript
function isArray(value) {
  return Object.prototype.toString.call(value) === "[object Array]";
}
```

However, it has the `Symbol.toStringTag` limitation discussed above.

There is no simple, fully reliable userland replacement for the built-in `Array.isArray()` across all JavaScript environments and edge cases.

**Production recommendation:**

```javascript
function isArray(value) {
  return Array.isArray(value);
}
```

# **Senior JavaScript Interview Questions**

Try answering these:

1. Why does `typeof []` return `"object"`?
2. Why can `instanceof Array` fail for arrays created inside an iframe?
3. Why does `Array.isArray()` work across different realms?
4. Can an object with `length` and numeric keys be an array?
5. Does `Array.isArray()` recognize subclasses of Array?
6. What happens when `Array.isArray()` receives a revoked Proxy?
7. Can `Object.prototype.toString.call()` be fooled using `Symbol.toStringTag`?
8. What is the difference between an array, an array-like object, and an iterable?
9. Is `arguments` an array?
10. Is a typed array an array?

## **Quick revision**

```javascript
Array.isArray([]); // true
Array.isArray({}); // false
Array.isArray(arguments); // false
Array.isArray(new Uint8Array(3)); // false
Array.isArray(new Array(3)); // true
Array.isArray(Object.create(Array.prototype)); // false
```

**Remember:** `Array.isArray()` is the correct production-level solution. `instanceof` and `Object.prototype.toString()` have important limitations.

# **JavaScript&#x20;**`Array.isArray()`**&#x20;– 10 Advanced Interview Questions**

These questions cover JavaScript types, prototypes, realms, Proxies, iterables, and internal object behavior.

## **1. Why does&#x20;**`typeof []`**&#x20;return&#x20;**`"object"`**?**

**Answer:** In JavaScript, arrays are objects with special array behavior.

```javascript
const arr = [10, 20, 30];

console.log(typeof arr); // "object"
console.log(typeof {}); // "object"
console.log(typeof null); // "object"
```

The `typeof` operator returns a string representing a broad category of values.

It does not distinguish arrays from ordinary objects.

### **How should we check an array?**

```javascript
console.log(Array.isArray([])); // true
console.log(Array.isArray({})); // false
```

### **Interview takeaway**

`typeof` is not designed to identify arrays. Use `Array.isArray()`.

## **2. Why can&#x20;**`instanceof Array`**&#x20;fail for arrays created inside an iframe?**

**Answer:** Every iframe has its own JavaScript execution environment, called a realm.

Each realm has its own:

- `Array` constructor.
- `Array.prototype`.
- Other built-in constructors and prototypes.

Example in a browser:

```javascript
const iframe = document.createElement("iframe");

document.body.appendChild(iframe);

const iframeArray = new iframe.contentWindow.Array(10, 20, 30);

console.log(iframeArray instanceof Array);
// false

console.log(iframeArray instanceof iframe.contentWindow.Array);
// true

console.log(Array.isArray(iframeArray));
// true
```

Why does this happen?

`instanceof` checks whether the prototype chain of the object contains the prototype belonging to the constructor on the right-hand side.

The iframe's array has a different `Array.prototype`.

**Different JavaScript realms**

**Main window**

Array

Array.prototype A

**Iframe**

Array

Array.prototype B

The two constructors and prototypes are different objects.

**Interview takeaway:** `instanceof` is prototype-chain based, so it can fail across realms.

## **3. Why does&#x20;**`Array.isArray()`**&#x20;work across different realms?**

**Answer:** `Array.isArray()` does not depend on comparing the array's prototype with the current realm's `Array.prototype`.

It uses the ECMAScript `IsArray` abstract operation, which checks whether the value has the internal array identity.

```javascript
const arr = [10, 20, 30];

console.log(Array.isArray(arr)); // true
```

It also works with cross-realm arrays:

```javascript
// Assuming iframeArray came from another realm.

console.log(Array.isArray(iframeArray)); // true
```

It works with subclasses too:

```javascript
class MyArray extends Array {}

const arr = new MyArray(1, 2, 3);

console.log(Array.isArray(arr)); // true
```

**Important:** The internal array identity cannot be created just by setting an object's prototype to `Array.prototype`.

```javascript
const fakeArray = Object.create(Array.prototype);

console.log(fakeArray instanceof Array); // true
console.log(Array.isArray(fakeArray)); // false
```

**Interview takeaway:** `Array.isArray()` checks actual array identity, not prototype inheritance.

## **4. Can an object with&#x20;**`length`**&#x20;and numeric keys be an array?**

**Answer:** No. It is generally called an array-like object.

```javascript
const obj = {
  0: "React",
  1: "Angular",
  2: "Vue",
  length: 3,
};

console.log(Array.isArray(obj)); // false
```

It resembles an array because it has:

- Numeric property names.
- A `length` property.

But it does not have actual Array exotic object behavior.

### **Convert array-like objects into arrays**

```javascript
const arr = Array.from(obj);

console.log(arr);
// ['React', 'Angular', 'Vue']

console.log(Array.isArray(arr));
// true
```

### **Another example:&#x20;**`arguments`

```javascript
function example() {
  console.log(Array.isArray(arguments)); // false

  const arr = Array.from(arguments);

  console.log(Array.isArray(arr)); // true
}

example(10, 20, 30);
```

**Interview takeaway:** Having `length` and indexed properties does not make an object an array.

## **5. Does&#x20;**`Array.isArray()`**&#x20;recognize subclasses of Array?**

**Answer:** Yes.

```javascript
class CustomArray extends Array {}

const arr = new CustomArray(10, 20, 30);

console.log(Array.isArray(arr)); // true
console.log(arr instanceof Array); // true
console.log(arr instanceof CustomArray); // true
```

Even nested subclasses are recognized:

```javascript
class A extends Array {}
class B extends A {}

const arr = new B(1, 2, 3);

console.log(Array.isArray(arr)); // true
```

However, simply inheriting from `Array.prototype` does not create an array:

```javascript
const obj = Object.create(Array.prototype);

console.log(obj instanceof Array); // true
console.log(Array.isArray(obj)); // false
```

**Interview takeaway:** Subclass instances retain their actual array identity; prototype inheritance alone does not establish that identity.

## **6. What happens when&#x20;**`Array.isArray()`**&#x20;receives a revoked Proxy?**

**Answer:** It throws a `TypeError`.

```javascript
const { proxy, revoke } = Proxy.revocable([], {});

console.log(Array.isArray(proxy)); // true

revoke();

try {
  console.log(Array.isArray(proxy));
} catch (error) {
  console.log(error.name); // TypeError
}
```

Why?

The `IsArray` abstract operation handles Proxy objects by checking their targets recursively.

But if the Proxy has been revoked, its target is no longer accessible through that operation, so a `TypeError` is thrown.

### **Compare normal Proxy and revoked Proxy**

```javascript
const normalProxy = new Proxy([], {});

console.log(Array.isArray(normalProxy)); // true
```

```javascript
const { proxy, revoke } = Proxy.revocable([], {});

revoke();

console.log(Array.isArray(proxy)); // Throws TypeError
```

**Interview takeaway:** A Proxy around an array is recognized as an array, but a revoked Proxy causes `Array.isArray()` to throw.

## **7. Can&#x20;**`Object.prototype.toString.call()`**&#x20;be fooled using&#x20;**`Symbol.toStringTag`**?**

**Answer:** Yes.

An object can customize the tag returned by `Object.prototype.toString()`.

```javascript
const obj = {
  [Symbol.toStringTag]: "Array",
};

console.log(Object.prototype.toString.call(obj));
// [object Array]

console.log(Array.isArray(obj));
// false
```

Another example:

```javascript
const obj = {
  [Symbol.toStringTag]: "Date",
};

console.log(Object.prototype.toString.call(obj));
// [object Date]
```

This does not make `obj` an actual Date instance.

### **Why does this matter?**

Consider the old array detection technique:

```javascript
function isArray(value) {
  return Object.prototype.toString.call(value) === "[object Array]";
}
```

It can incorrectly identify a specially tagged ordinary object as an array.

The safer approach is:

```javascript
Array.isArray(value);
```

**Interview takeaway:** `Symbol.toStringTag` customizes the displayed object tag; it does not change the object's actual internal identity.

## **8. What is the difference between an array, an array-like object, and an iterable?**

This is a very important JavaScript interview question.

### **A. Array**

An actual JavaScript array.

```javascript
const arr = ["A", "B", "C"];

console.log(Array.isArray(arr)); // true
console.log(arr.length); // 3
console.log(arr[Symbol.iterator]); // Function
```

Arrays are iterable and support indexed access.

### **B. Array-like object**

An object with a `length` property and indexed properties.

```javascript
const obj = {
  0: "A",
  1: "B",
  2: "C",
  length: 3,
};

console.log(Array.isArray(obj)); // false

console.log(obj[0]); // A
console.log(obj.length); // 3
```

It is not automatically iterable.

```javascript
// Throws TypeError because obj has no iterator.
try {
  console.log([...obj]);
} catch (error) {
  console.log(error.name);
}
```

But it can be converted:

```javascript
console.log(Array.from(obj));
// ['A', 'B', 'C']
```

### **C. Iterable**

An object that implements the iterable protocol through `Symbol.iterator`.

```javascript
const set = new Set([10, 20, 30]);

console.log(Array.isArray(set)); // false

console.log([...set]);
// [10, 20, 30]
```

A Set is iterable, but it is not an array-like object because it does not expose indexed properties and a numeric `length`.

### **Comparison**

| Feature           | Array | Array-like      | Iterable        |
| ----------------- | ----- | --------------- | --------------- |
| Actual array      | Yes   | No              | Not necessarily |
| `length` property | Yes   | Usually         | Not required    |
| Numeric indexes   | Yes   | Usually         | Not required    |
| `Symbol.iterator` | Yes   | Not required    | Yes             |
| `Array.isArray()` | true  | false           | Usually false   |
| `for...of`        | Yes   | Not necessarily | Yes             |
| Spread syntax     | Yes   | Not necessarily | Yes             |
| `Array.from()`    | Yes   | Yes             | Yes             |

### **Important examples**

| Value               | Array | Array-like | Iterable |
| ------------------- | ----- | ---------- | -------- |
| `[]`                | Yes   | Yes        | Yes      |
| `{0:'A', length:1}` | No    | Yes        | No       |
| `'Hello'`           | No    | No         | Yes      |
| `new Set([1,2])`    | No    | No         | Yes      |
| `arguments`         | No    | Yes        | Yes      |
| `new Uint8Array(3)` | No    | Yes        | Yes      |
| `{}`                | No    | No         | No       |

**Interview takeaway:** Arrays are both array-like and iterable, but array-like objects and iterables are not necessarily arrays.

## **9. Is&#x20;**`arguments`**&#x20;an array?**

**Answer:** No. `arguments` is an array-like object.

```javascript
function test(a, b, c) {
  console.log(Array.isArray(arguments)); // false

  console.log(arguments.length); // 3

  console.log(arguments[0]); // 10
  console.log(arguments[1]); // 20
}

test(10, 20, 30);
```

In modern JavaScript, `arguments` is also iterable.

```javascript
function test() {
  console.log([...arguments]);
}

test(10, 20, 30);
// [10, 20, 30]
```

### **Convert arguments into an array**

**Approach 1:&#x20;**`Array.from()`

```javascript
function test() {
  const arr = Array.from(arguments);

  console.log(Array.isArray(arr)); // true
}

test(10, 20, 30);
```

**Approach 2: Spread syntax**

```javascript
function test() {
  const arr = [...arguments];

  console.log(arr);
}

test(10, 20, 30);
```

**Approach 3:&#x20;**`slice()`

```javascript
function test() {
  const arr = Array.prototype.slice.call(arguments);

  console.log(arr);
}

test(10, 20, 30);
```

### **Important: Prefer rest parameters**

```javascript
function test(...args) {
  console.log(Array.isArray(args)); // true
}

test(10, 20, 30);
```

Rest parameters produce a real array, unlike the `arguments` object.

**Interview takeaway:** `arguments` is array-like and iterable, but it is not an actual array.

## **10. Is a typed array an array?**

**Answer:** No. Typed arrays are array-like, iterable objects with specialized binary storage.

Examples:

```javascript
const uint8 = new Uint8Array([10, 20, 30]);

console.log(Array.isArray(uint8)); // false

console.log(uint8.length); // 3
console.log(uint8[0]); // 10
console.log([...uint8]); // [10, 20, 30]
```

### **Difference between Array and TypedArray**

| Feature                 | Array                 | TypedArray                     |
| ----------------------- | --------------------- | ------------------------------ |
| `Array.isArray()`       | true                  | false                          |
| Stores mixed types      | Yes                   | No, element type is fixed      |
| Iterable                | Yes                   | Yes                            |
| Indexed access          | Yes                   | Yes                            |
| `length`                | Yes                   | Yes                            |
| Backed by `ArrayBuffer` | No                    | Yes                            |
| Numeric conversion      | No fixed element type | Yes, based on typed array type |

### **Example: Numeric conversion**

```javascript
const arr = [10, 20, 300];

const uint8 = new Uint8Array(arr);

console.log(arr);
// [10, 20, 300]

console.log(uint8);
// Uint8Array(3) [10, 20, 44]
```

Why is `300` converted to `44`?

`Uint8Array` stores unsigned 8-bit integer values, so the value is converted modulo 256:

\\[ 300 \bmod 256 = 44 \\]

### **How to check for a typed array?**

```javascript
const value = new Uint8Array([10, 20]);

console.log(ArrayBuffer.isView(value)); // true
console.log(Array.isArray(value)); // false
```

Be aware that `ArrayBuffer.isView()` also returns `true` for `DataView`.

To check for typed arrays specifically:

```javascript
function isTypedArray(value) {
  return ArrayBuffer.isView(value) && !(value instanceof DataView);
}

console.log(isTypedArray(new Uint8Array(3))); // true
console.log(isTypedArray(new DataView(new ArrayBuffer(8)))); // false
```

For cross-realm checks, `instanceof DataView` can have the same realm limitation discussed earlier. A more robust check can use the intrinsic typed-array prototype getter for the `Symbol.toStringTag` property, rather than relying on `instanceof`.

# **Final interview revision**

**Array identification cheat sheet**

| Expression                                        | Result     |
| ------------------------------------------------- | ---------- |
| `typeof []`                                       | `"object"` |
| `Array.isArray([])`                               | `true`     |
| `Array.isArray({})`                               | `false`    |
| `Array.isArray(arguments)`                        | `false`    |
| `Array.isArray(new Uint8Array(3))`                | `false`    |
| `Array.isArray(new Proxy([], {}))`                | `true`     |
| `Array.isArray(Object.create(Array.prototype))`   | `false`    |
| `Array.isArray(new (class A extends Array {})())` | `true`     |

## **Additional implementation challenges**

1. Implement `isArrayLike(value)` with appropriate null and length validation.
2. Implement `isIterable(value)` without consuming the iterable.
3. Implement `toArray(value)` supporting arrays, strings, Sets, Maps, arguments, and typed arrays.
4. Implement `isTypedArray(value)` that works across realms.
5. Explain the difference between `Symbol.iterator` and `Symbol.toStringTag`.
6. Implement a function that accepts either an array or iterable but rejects ordinary array-like objects.
7. Explain why `Array.from()` supports both iterables and array-like objects.
8. Explain how `Array.prototype.slice.call(arguments)` works without an actual array.

**Most important senior-level distinction:** Array identity, array-like structure, and iterability are three different concepts. `Array.isArray()` checks only actual array identity.

# **JavaScript Array Utilities – 8 Implementation Challenges**

These are useful senior-level JavaScript exercises because they combine type checking, protocols, property descriptors, iterators, typed arrays, and built-in methods.

## **1. Implement&#x20;**`isArrayLike(value)`**&#x20;with null and length validation**

An array-like object generally has:

- A non-null object or function value.
- A valid `length` property.
- A length that represents a non-negative integer.
- Indexed properties are conventional, but do not have to exist for every index.

### **Implementation**

```javascript
function isArrayLike(value) {
  if (value == null) {
    return false;
  }

  const type = typeof value;

  if (type !== "object" && type !== "function") {
    return false;
  }

  const length = value.length;

  return (
    Number.isInteger(length) && length >= 0 && length <= Number.MAX_SAFE_INTEGER
  );
}
```

### **Test cases**

```javascript
console.log(isArrayLike([])); // true
console.log(isArrayLike([10, 20])); // true
console.log(isArrayLike("Hello")); // false
console.log(isArrayLike({ length: 3 })); // true
console.log(isArrayLike({ 0: "A", length: 1 })); // true
console.log(isArrayLike(new Set([1, 2]))); // false
console.log(isArrayLike(null)); // false
console.log(isArrayLike(undefined)); // false
console.log(isArrayLike({ length: -1 })); // false
console.log(isArrayLike({ length: 1.5 })); // false
console.log(isArrayLike({ length: Infinity })); // false
```

### **Important edge cases**

**A getter can throw:**

```javascript
const obj = {
  get length() {
    throw new Error("Length failed");
  },
};

console.log(isArrayLike(obj)); // Throws Error
```

If you want a defensive utility that returns `false` when property access throws:

```javascript
function isArrayLikeSafe(value) {
  try {
    return isArrayLike(value);
  } catch {
    return false;
  }
}
```

**Interview distinction:** This is an application-level definition of array-like, not an exact implementation of the ECMAScript `LengthOfArrayLike` abstract operation. For example, JavaScript built-ins can accept fractional or coercible length values.

## **2. Implement&#x20;**`isIterable(value)`**&#x20;without consuming the iterable**

An iterable is an object that provides a callable method at `Symbol.iterator`.

We only need to check whether the method exists. We do not need to call it.

### **Implementation**

```javascript
function isIterable(value) {
  if (value == null) {
    return false;
  }

  return typeof value[Symbol.iterator] === "function";
}
```

### **Test cases**

```javascript
console.log(isIterable([])); // true
console.log(isIterable("Hello")); // true
console.log(isIterable(new Set([1, 2]))); // true
console.log(isIterable(new Map())); // true
console.log(isIterable(new Uint8Array(3))); // true
console.log(isIterable({ length: 3 })); // false
console.log(isIterable(null)); // false
```

### **Generator example**

```javascript
function* numbers() {
  yield 10;
  yield 20;
  yield 30;
}

const iterator = numbers();

console.log(isIterable(iterator)); // true

console.log(iterator.next());
// { value: 10, done: false }
```

The generator was not consumed by `isIterable()`.

### **Important edge case: throwing getter**

```javascript
const obj = {
  get [Symbol.iterator]() {
    throw new Error("Iterator access failed");
  },
};

console.log(isIterable(obj)); // Throws Error
```

A safe version:

```javascript
function isIterableSafe(value) {
  try {
    return isIterable(value);
  } catch {
    return false;
  }
}
```

**Interview takeaway:** Checking `Symbol.iterator` does not consume an iterable, but accessing the property itself can execute user-defined code.

## **3. Implement&#x20;**`toArray(value)`**&#x20;supporting arrays, strings, Sets, Maps, arguments, and typed arrays**

**Answer:** `Array.from()` is the simplest solution because it supports both iterables and array-like objects.

### **Implementation**

```javascript
function toArray(value) {
  if (value == null) {
    throw new TypeError("Value cannot be null or undefined");
  }

  return Array.from(value);
}
```

### **Test cases**

```javascript
// 1. Array
console.log(toArray([10, 20, 30]));
// [10, 20, 30]

// 2. String
console.log(toArray("React"));
// ['R', 'e', 'a', 'c', 't']

// 3. Unicode string
console.log(toArray("A😊B"));
// ['A', '😊', 'B']

// 4. Set
console.log(toArray(new Set([10, 20, 30])));
// [10, 20, 30]

// 5. Map
const map = new Map([
  ["name", "John"],
  ["age", 25],
]);

console.log(toArray(map));
// [['name', 'John'], ['age', 25]]

// 6. Typed array
console.log(toArray(new Uint8Array([10, 20, 30])));
// [10, 20, 30]

// 7. Arguments
function example() {
  console.log(toArray(arguments));
}

example(10, 20, 30);
// [10, 20, 30]

// 8. Array-like object
console.log(
  toArray({
    0: "A",
    1: "B",
    length: 2,
  }),
);
// ['A', 'B']
```

### **Important: How does&#x20;**`Array.from()`**&#x20;choose what to do?**

It follows this priority:

1. If the value has a callable `Symbol.iterator`, use its iterator.
2. Otherwise, if it is array-like, use its `length` and indexed properties.
3. Otherwise, throw a `TypeError`.

For a Map, iteration produces `[key, value]` pairs. For a string, iteration produces Unicode code points.

### **Alternative implementation**

```javascript
function toArray(value) {
  if (value == null) {
    throw new TypeError("Invalid value");
  }

  if (typeof value[Symbol.iterator] === "function") {
    return [...value];
  }

  if (typeof value.length === "number") {
    return Array.prototype.slice.call(value);
  }

  throw new TypeError("Value is not iterable or array-like");
}
```

The first implementation using `Array.from()` is preferable because it handles both protocols in one operation.

**Complexity:** O(n) time and O(n) additional space for an output array of n elements.

## **4. Implement&#x20;**`isTypedArray(value)`**&#x20;that works across realms**

A common implementation is:

```javascript
function isTypedArray(value) {
  return ArrayBuffer.isView(value) && !(value instanceof DataView);
}
```

However, `instanceof DataView` can fail across different realms.

### **Cross-realm-compatible implementation**

We can use the built-in TypedArray prototype's `Symbol.toStringTag` getter. Unlike `Object.prototype.toString()`, this getter performs an internal typed-array brand check.

```javascript
const typedArrayPrototype = Object.getPrototypeOf(Uint8Array.prototype);

const typedArrayTagGetter = Object.getOwnPropertyDescriptor(
  typedArrayPrototype,
  Symbol.toStringTag,
).get;

function isTypedArray(value) {
  if (!ArrayBuffer.isView(value)) {
    return false;
  }

  try {
    return typedArrayTagGetter.call(value) !== undefined;
  } catch {
    return false;
  }
}
```

### **Test cases**

```javascript
console.log(isTypedArray(new Uint8Array(3))); // true
console.log(isTypedArray(new Int32Array(3))); // true
console.log(isTypedArray(new Float64Array(3))); // true

console.log(isTypedArray(new DataView(new ArrayBuffer(8))));
// false

console.log(isTypedArray([])); // false
console.log(isTypedArray({})); // false
console.log(isTypedArray(null)); // false
```

### **Why does this work across realms?**

- `ArrayBuffer.isView()` checks whether the value is an ArrayBuffer view, including cross-realm views.
- The intrinsic TypedArray tag getter checks whether the object has the internal typed-array slots.
- `DataView` does not have those typed-array slots.

**Important:** Do not use this as your primary type check:

```javascript
Object.prototype.toString.call(value) === "[object Uint8Array]";
```

`Symbol.toStringTag` can be customized on ordinary objects, so the result is not a reliable brand check.

## **5. Explain the difference between&#x20;**`Symbol.iterator`**&#x20;and&#x20;**`Symbol.toStringTag`

Both are well-known symbols, but they serve completely different purposes.

### **A.&#x20;**`Symbol.iterator`

It defines how an object can be iterated.

```javascript
const obj = {
  values: ["A", "B", "C"],

  *[Symbol.iterator]() {
    for (const value of this.values) {
      yield value;
    }
  },
};

console.log([...obj]);
// ['A', 'B', 'C']

for (const value of obj) {
  console.log(value);
}
```

It is used by:

- `for...of`
- Spread syntax
- `Array.from()`
- `new Set(iterable)`
- Other APIs that consume synchronous iterables

### **B.&#x20;**`Symbol.toStringTag`

It customizes the tag returned by `Object.prototype.toString()`.

```javascript
const obj = {
  [Symbol.toStringTag]: "MyCustomObject",
};

console.log(Object.prototype.toString.call(obj));

// [object MyCustomObject]
```

It does not make an object iterable.

### **Comparison**

| Feature                | `Symbol.iterator`                         | `Symbol.toStringTag`  |
| ---------------------- | ----------------------------------------- | --------------------- |
| Purpose                | Defines iteration                         | Customizes object tag |
| Used by `for...of`     | Yes                                       | No                    |
| Used by spread         | Yes                                       | No                    |
| Used by `Array.from()` | Yes, when callable                        | No                    |
| Changes displayed tag  | No                                        | Yes                   |
| Makes object iterable  | Yes, if protocol is correctly implemented | No                    |

### **Can an object implement both?**

Yes.

```javascript
const obj = {
  values: [10, 20, 30],

  [Symbol.toStringTag]: "MyCollection",

  *[Symbol.iterator]() {
    yield* this.values;
  },
};

console.log([...obj]);
// [10, 20, 30]

console.log(Object.prototype.toString.call(obj));
// [object MyCollection]
```

**Interview takeaway:**

- `Symbol.iterator` controls how values are consumed.
- `Symbol.toStringTag` controls how an object's tag is represented.

## **6. Implement a function that accepts either an array or iterable but rejects ordinary array-like objects**

**Problem:** Accept actual arrays and iterable objects, but reject objects that only have `length` and numeric properties.

### **Implementation**

```javascript
function processCollection(value) {
  if (value == null) {
    throw new TypeError("Value is required");
  }

  const isArray = Array.isArray(value);

  const isIterable = typeof value[Symbol.iterator] === "function";

  if (!isArray && !isIterable) {
    throw new TypeError("Expected an array or iterable");
  }

  return Array.from(value);
}
```

### **Test cases**

```javascript
// Array
console.log(processCollection([10, 20, 30]));
// [10, 20, 30]

// Set
console.log(processCollection(new Set([10, 20, 30])));
// [10, 20, 30]

// Map
console.log(
  processCollection(
    new Map([
      ["a", 1],
      ["b", 2],
    ]),
  ),
);
// [['a', 1], ['b', 2]]

// String
console.log(processCollection("React"));
// ['R', 'e', 'a', 'c', 't']
```

### **Reject array-like objects**

```javascript
const arrayLike = {
  0: "A",
  1: "B",
  length: 2,
};

try {
  processCollection(arrayLike);
} catch (error) {
  console.log(error.message);
  // Expected an array or iterable
}
```

### **Why does it reject the object?**

Because it does not implement:

```javascript
arrayLike[Symbol.iterator];
```

Having `length` and numeric keys is not enough.

### **Senior-level edge case**

An object with a custom iterator is accepted even if it is also array-like:

```javascript
const custom = {
  0: "A",
  length: 1,

  *[Symbol.iterator]() {
    yield "X";
    yield "Y";
  },
};

console.log(processCollection(custom));
// ['X', 'Y']
```

The iterator takes precedence over its array-like structure.

**Interview takeaway:** Check for array identity or a callable iterator, not merely the presence of `length`.

## **7. Explain why&#x20;**`Array.from()`**&#x20;supports both iterables and array-like objects**

**Answer:** `Array.from()` implements two different conversion mechanisms.

- Iterable protocol: uses `Symbol.iterator`.
- Array-like protocol: uses `length` and indexed properties.

### **Example A: Iterable object**

```javascript
const set = new Set([10, 20, 30]);

console.log(Array.from(set));
// [10, 20, 30]
```

The Set does not have a numeric `length` property, but it has `Symbol.iterator`.

### **Example B: Array-like object**

```javascript
const obj = {
  0: "React",
  1: "Angular",
  2: "Vue",
  length: 3,
};

console.log(Array.from(obj));
// ['React', 'Angular', 'Vue']
```

This object does not need an iterator because it has a `length` property and indexed values.

### **Example C: Which takes priority?**

```javascript
const obj = {
  0: "A",
  1: "B",
  length: 2,

  *[Symbol.iterator]() {
    yield "X";
    yield "Y";
    yield "Z";
  },
};

console.log(Array.from(obj));
// ['X', 'Y', 'Z']
```

Even though the object has `length: 2`, its iterator is used.

### **Conceptual implementation**

This is simplified pseudocode, not the actual specification:

```javascript
function myArrayFrom(value) {
  if (value == null) {
    throw new TypeError("Invalid value");
  }

  const iteratorMethod = value[Symbol.iterator];

  if (typeof iteratorMethod === "function") {
    const result = [];

    for (const item of value) {
      result.push(item);
    }

    return result;
  }

  const length = value.length;
  const result = [];

  for (let i = 0; i < length; i++) {
    result.push(value[i]);
  }

  return result;
}
```

### **Important edge cases**

**1. Iterator takes priority even if it produces no values.**

```javascript
const obj = {
  0: "A",
  length: 1,

  *[Symbol.iterator]() {},
};

console.log(Array.from(obj));
// []
```

It does not fall back to the array-like properties.

**2. Non-callable iterator property**

```javascript
const obj = {
  0: "A",
  length: 1,
  [Symbol.iterator]: null,
};

console.log(Array.from(obj));
// ['A']
```

Because there is no callable iterator, array-like conversion is used.

**3. Invalid iterator method**

```javascript
const obj = {
  length: 1,
  [Symbol.iterator]: 123,
};

console.log(Array.from(obj));
// TypeError
```

A non-null, non-undefined iterator property that is not callable causes an error rather than falling back to array-like conversion.

**Interview takeaway:** `Array.from()` supports both protocols, but iterable conversion has priority over array-like conversion.

## **8. Explain how&#x20;**`Array.prototype.slice.call(arguments)`**&#x20;works without an actual array**

**Answer:** `slice()` is a generic method. It can operate on objects that have a `length` property and indexed properties.

It does not require an actual array or an iterator.

### **Example**

```javascript
function example() {
  const result = Array.prototype.slice.call(arguments);

  console.log(result);
  console.log(Array.isArray(result)); // true
}

example(10, 20, 30);
```

Output:

```javascript
[10, 20, 30];
true;
```

### **How does it work internally?**

Consider:

```javascript
Array.prototype.slice.call(arguments);
```

Conceptually:

1. `call()` sets `this` to the `arguments` object.
2. `slice()` reads its `length`.
3. It calculates the start and end positions.
4. It creates a new array.
5. It copies the indexed properties into the new array.
6. It returns the new array.

### **Simplified implementation**

```javascript
function mySlice(arrayLike, start = 0, end) {
  const length = arrayLike.length;

  const from = Math.max(
    start < 0 ? length + Math.trunc(start) : Math.trunc(start),
    0,
  );

  const to =
    end === undefined
      ? length
      : Math.min(end < 0 ? length + Math.trunc(end) : Math.trunc(end), length);

  const result = [];

  for (let i = from; i < to; i++) {
    if (i in arrayLike) {
      result.push(arrayLike[i]);
    } else {
      result.length++;
    }
  }

  return result;
}
```

This is an educational simplification of `slice()`.

### **Important:&#x20;**`slice()`**&#x20;preserves sparse holes**

```javascript
const arr = [10, , 30];

const result = Array.prototype.slice.call(arr);

console.log(result);
// [10, empty, 30]

console.log(Object.hasOwn(result, 1));
// false
```

Unlike a simple loop that pushes every indexed value, `slice()` preserves holes.

### **Why does&#x20;**`slice()`**&#x20;work with&#x20;**`arguments`**?**

Because `arguments` provides:

```javascript
function example() {
  console.log(arguments.length);
  console.log(arguments[0]);
  console.log(arguments[1]);
}

example("A", "B");
```

It has a `length` property and indexed properties, which is sufficient for generic `slice()` behavior.

### **Compare three conversion approaches**

```javascript
function example() {
  // Approach 1
  const a = Array.from(arguments);

  // Approach 2
  const b = [...arguments];

  // Approach 3
  const c = Array.prototype.slice.call(arguments);

  console.log(a, b, c);
}

example(10, 20, 30);
```

| Approach         | Uses                            | Requires iterable? |
| ---------------- | ------------------------------- | ------------------ |
| `Array.from()`   | Iterator or array-like protocol | No                 |
| `[...arguments]` | Iterator protocol               | Yes                |
| `slice.call()`   | Array-like indexed access       | No                 |

**Interview takeaway:** `slice.call(arguments)` works because `slice()` is generic and uses indexed properties and `length`, not because `arguments` is an array.

# **Final revision: 8 important JavaScript concepts**

| Challenge                    | Core concept                         |
| ---------------------------- | ------------------------------------ |
| `isArrayLike()`              | Length validation and indexed access |
| `isIterable()`               | `Symbol.iterator` protocol           |
| `toArray()`                  | Iterable and array-like conversion   |
| `isTypedArray()`             | Internal typed-array identity        |
| Iterator vs toStringTag      | Consumption vs object tagging        |
| Array or iterable validation | Structural protocol checking         |
| `Array.from()`               | Iterator-first conversion            |
| `slice.call(arguments)`      | Generic built-in methods             |

## **Important correction to question 1: Strings and array-like objects**

One nuance worth remembering: strings are commonly considered array-like because they expose `length` and indexed character access.

For example:

```javascript
const value = "React";

console.log(value.length); // 5
console.log(value[0]); // R
console.log(Array.isArray(value)); // false
```

If you want `isArrayLike()` to include strings, use this version:

```javascript
function isArrayLike(value) {
  if (value == null) {
    return false;
  }

  const type = typeof value;

  if (type !== "object" && type !== "function" && type !== "string") {
    return false;
  }

  const length = value.length;

  return Number.isSafeInteger(length) && length >= 0;
}
```

This is a stricter application-level definition. It accepts strings, arrays, typed arrays, arguments, and valid array-like objects.

**My recommendation for senior interviews:** Be comfortable explaining these three separate protocols:

1. **Array identity:** `Array.isArray(value)`
2. **Array-like structure:** `value.length` and indexed properties
3. **Iterable protocol:** `value[Symbol.iterator]`

Understanding the distinction is more important than memorizing individual utility functions.
