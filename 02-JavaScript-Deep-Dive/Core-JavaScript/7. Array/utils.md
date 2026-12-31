***utils.md***

```js
const isFunction = (func: any) => typeof func === "function";
```

```js
const isObject = (supposedObject: any) =>
  typeof supposedObject === "object" &&
  supposedObject !== null &&
  !Array.isArray(supposedObject);
```

```js
const isThenable = (obj: any) => isObject(obj) && isFunction(obj.then);

```

```js
const identity = (val: any) => val;

```

```js
export { isObject, isThenable, identity, isFunction };

```

```js

export function isBoolean(value) {
  return value === true || value === false;
}


```

```js

export function isNumber(value) {
  return typeof value === "number";
}


```

```js
export function isNull(value) {
  return value === null;
}

```

```js
export function isString(value) {
  return typeof value === "string";
}


```

```js

export function isSymbol(value) {
  return typeof value === "symbol";
}


```

```js
export function isUndefined(value) {
  return value === undefined;
}


```

```js

export function isArray(value) {
  return Array.isArray(value);
}


```

```js
// Alternative to isArray.
export function isArrayAlt(value) {
  // For null and undefined.
  if (value == null) {
    return false;
  }

  return value.constructor === Array;
}


```

```js
export function isFunction(value) {
  return typeof value === "function";
}


```

```js
export function isObject(value) {
  // For null and undefined.
  if (value == null) {
    return false;
  }

  const type = typeof value;
  return type === "object" || type === "function";
}


```

```js

export function isPlainObject(value) {
  // For null and undefined.
  if (value == null) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return prototype === null || prototype === Object.prototype;
}



```

```js
// Alternative to isPlainObject, Lodash's implementation.
export function isPlainObjectAlternative(value) {
  if (!isObject(value)) {
    return false;
  }

  // For objects created via Object.create(null);
  if (Object.getPrototypeOf(value) === null) {
    return true;
  }

  let proto = value;
  while (Object.getPrototypeOf(proto) !== null) {
    proto = Object.getPrototypeOf(proto);
  }

  return Object.getPrototypeOf(value) === proto;
}

```

Your Type Utilities are a great collection of functions that provide robust type checks and help handle edge cases in JavaScript. Below is a breakdown of your functions along with some observations and improvements:

### **Type-Checking Utilities**

1. **`isFunction`**:

   - Checks if a value is a function using the `typeof` operator.
   - **Example**:

     ```javascript
     console.log(isFunction(() => {})); // true
     console.log(isFunction(42)); // false
     ```

2. **`isObject`**:

   - Checks if a value is a non-null object and not an array. This is important because `typeof null` returns `"object"`, which is a JavaScript quirk.
   - **Example**:

     ```javascript
     console.log(isObject({})); // true
     console.log(isObject([])); // false
     console.log(isObject(null)); // false
     console.log(isObject(() => {})); // false
     ```

3. **`isThenable`**:

   - Checks if an object has a `then` method (often used to identify promise-like objects).
   - This is a very useful check for working with Promises or other asynchronous code.
   - **Example**:

     ```javascript
     console.log(isThenable({ then: () => {} })); // true
     console.log(isThenable([])); // false
     ```

4. **`identity`**:
   - This is an identity function that returns the same value passed to it. It's a common function in functional programming or for use in higher-order functions like `map`.
   - **Example**:

     ```javascript
     console.log(identity(42)); // 42
     console.log(identity("hello")); // "hello"
     ```

---

### **Primitive Type-Checking Utilities**

1. **`isBoolean`**:

   - Checks if the value is strictly `true` or `false`.
   - **Example**:

     ```javascript
     console.log(isBoolean(true)); // true
     console.log(isBoolean(false)); // true
     console.log(isBoolean(0)); // false
     ```

2. **`isNumber`**:

   - Checks if the value is of type `number`. It doesn’t differentiate between valid numbers and `NaN` (which is technically a number).
   - **Example**:

     ```javascript
     console.log(isNumber(42)); // true
     console.log(isNumber("42")); // false
     console.log(isNumber(NaN)); // true
     ```

3. **`isNull`**:

   - Checks if the value is `null`.
   - **Example**:

     ```javascript
     console.log(isNull(null)); // true
     console.log(isNull(undefined)); // false
     ```

4. **`isString`**:

   - Checks if the value is of type `string`.
   - **Example**:

     ```javascript
     console.log(isString("hello")); // true
     console.log(isString(42)); // false
     ```

5. **`isSymbol`**:

   - Checks if the value is a `Symbol`.
   - **Example**:

     ```javascript
     console.log(isSymbol(Symbol())); // true
     console.log(isSymbol("symbol")); // false
     ```

6. **`isUndefined`**:
    - Checks if the value is `undefined`.
    - **Example**:

      ```javascript
      console.log(isUndefined(undefined)); // true
      console.log(isUndefined(null)); // false
      ```

---

### **Array and Object-Checking Utilities**

 1. **`isArray`**:

    - Checks if the value is an array using the built-in `Array.isArray()` method.
    - **Example**:

      ```javascript
      console.log(isArray([1, 2, 3])); // true
      console.log(isArray("hello")); // false
      ```

 2. **`isArrayAlt`**:

    - Alternative implementation of `isArray` that checks the constructor of the value. This approach may have some edge cases where custom array-like objects could pass the check.
    - **Example**:

      ```javascript
      console.log(isArrayAlt([1, 2, 3])); // true
      console.log(isArrayAlt("hello")); // false
      ```

 3. **`isFunction`**:

    - This seems to be repeated in the section for array and object checks. If this is intentional, it provides the same functionality as the earlier `isFunction` check, but is duplicated.
    - **Example**:

      ```javascript
      console.log(isFunction(() => {})); // true
      console.log(isFunction(42)); // false
      ```

 4. **`isObject`**:

    - This `isObject` is similar to the first one but has extra checks for `null` and `undefined`. This will also treat `function` values as objects since functions are technically objects in JavaScript.
    - **Example**:

      ```javascript
      console.log(isObject({})); // true
      console.log(isObject(null)); // false
      console.log(isObject([])); // false
      console.log(isObject(() => {})); // true
      ```

 5. **`isPlainObject`**:

    - Checks if an object is a plain object (i.e., it was created by `{}` or `Object.create(null)`). This is useful when distinguishing plain objects from instances of user-defined classes or built-in objects like `Date`.
    - **Example**:

      ```javascript
      console.log(isPlainObject({})); // true
      console.log(isPlainObject(new Date())); // false
      console.log(isPlainObject(Object.create(null))); // true
      ```

 6. **`isPlainObjectAlternative`**:
    - A more complex alternative to `isPlainObject`. It handles objects that were created via `Object.create(null)`. This could be used when you need to be very strict about plain objects.
    - **Example**:

      ```javascript
      console.log(isPlainObjectAlternative({})); // true
      console.log(isPlainObjectAlternative(new Date())); // false
      console.log(isPlainObjectAlternative(Object.create(null))); // true
      ```

---

### **Improvements & Observations**

1. **Duplicated Functions**:

   - The `isFunction` and `isObject` functions are declared twice in the provided code. You can remove the redundant definitions to keep the code clean.

2. **Type Safety**:

   - The utility functions are written with good type-checking practices, but for some of the functions like `isObject`, you could improve type safety by using TypeScript to explicitly define the parameter types.

3. **Performance**:

   - For `isPlainObjectAlternative`, there's a `while` loop that walks up the prototype chain. This might be slow for deep prototype chains. If performance is a concern, you might want to explore alternatives like checking if `value` is an object with a `prototype` equal to `Object.prototype`.

4. **`isArrayAlt`**:
   - `isArrayAlt` is an interesting approach but would not account for `Array` objects that are created across different realms (e.g., in iframes). `Array.isArray()` would be preferred for cross-realm consistency.

---

### **Summary**

These utility functions provide an effective and efficient way to check various types and structures in JavaScript, especially when working with different data types, objects, and arrays. By utilizing them, you can easily manage different types and handle edge cases more gracefully in your code. They are well-suited for use in a broader library or framework for type checking, data validation, or runtime type enforcement.

************************

# **JavaScript Type Utilities – Senior Developer Interview Notes**

Your `utils.md` covers primitive type checks, arrays, objects, functions, thenables, and plain objects.

The important interview point is that **JavaScript's&#x20;**`typeof`**,&#x20;**`instanceof`**, constructors, and prototype checks have different behaviors and edge cases.**

Let's review the implementation, correct a few issues, and explore alternative approaches.

## **1. Important corrections in your existing code**

| Utility                    | Observation                                        | Recommendation                            |
| -------------------------- | -------------------------------------------------- | ----------------------------------------- |
| `isFunction`               | Declared twice                                     | Keep one implementation                   |
| `isObject`                 | Two different definitions                          | Choose the intended behavior              |
| `isThenable`               | Excludes functions with a `then` method            | Check object OR function                  |
| `isNumber`                 | Returns true for `NaN` and Infinity                | Decide whether to validate finite numbers |
| `isArrayAlt`               | Constructor comparison is unreliable               | Prefer `Array.isArray()`                  |
| `isPlainObject`            | `Object.getPrototypeOf()` can throw for primitives | Validate object first                     |
| `isPlainObjectAlternative` | Prototype-chain logic is unnecessarily complex     | Prefer a simpler implementation           |

## **2. Recommended implementation**

### **2.1 Primitive type checks**

```javascript
export const isBoolean = (value) =>
  typeof value === "boolean";

export const isNumber = (value) =>
  typeof value === "number";

export const isFiniteNumber = (value) =>
  typeof value === "number" &&
  Number.isFinite(value);

export const isString = (value) =>
  typeof value === "string";

export const isSymbol = (value) =>
  typeof value === "symbol";

export const isBigInt = (value) =>
  typeof value === "bigint";

export const isNull = (value) =>
  value === null;

export const isUndefined = (value) =>
  value === undefined;
```

**Important difference:**

```javascript
isNumber(NaN);           // true
isFiniteNumber(NaN);     // false

isNumber(Infinity);     // true
isFiniteNumber(Infinity); // false
```

Use `Number.isFinite()` when a value must be a valid finite number.

### **2.2 Array checking**

Recommended:

```javascript
export const isArray = (value) =>
  Array.isArray(value);
```

Alternative 1:

```javascript
export const isArrayAlt = (value) =>
  value instanceof Array;
```

Alternative 2:

```javascript
export const isArrayConstructor = (value) =>
  value != null &&
  value.constructor === Array;
```

Comparison:

| Approach                | Cross-realm support | Recommendation              |
| ----------------------- | ------------------- | --------------------------- |
| `Array.isArray()`       | Yes                 | Best                        |
| `instanceof Array`      | No                  | Avoid for generic utilities |
| `constructor === Array` | No                  | Avoid                       |

Example:

```javascript
const arr = [1, 2, 3];

console.log(Array.isArray(arr)); // true
console.log(arr instanceof Array); // true
```

An array created inside an iframe can fail the `instanceof Array` check in the parent window because it belongs to a different JavaScript realm.

### **2.3 Object checking**

There are two commonly used definitions.

**Approach A: Non-null objects excluding arrays and functions**

```javascript
export const isObject = (value) =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value);
```

Results:

```javascript
isObject({});       // true
isObject([]);       // false
isObject(null);     // false
isObject(() => {}); // false
isObject(new Date()); // true
```

**Approach B: Any non-null object-like value, including functions**

```javascript
export const isObjectLike = (value) =>
  value !== null &&
  (typeof value === "object" ||
   typeof value === "function");
```

Results:

```javascript
isObjectLike({});       // true
isObjectLike([]);       // true
isObjectLike(() => {}); // true
isObjectLike(null);     // false
```

The distinction matters when implementing deep cloning, promises, and utility libraries.

### **2.4 Plain object checking**

A plain object is generally an object whose prototype is `Object.prototype` or `null`.

```javascript
export function isPlainObject(value) {
  if (
    value === null ||
    typeof value !== "object"
  ) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return (
    prototype === Object.prototype ||
    prototype === null
  );
}
```

Examples:

```javascript
isPlainObject({});                  // true
isPlainObject(Object.create(null)); // true
isPlainObject([]);                  // false
isPlainObject(new Date());          // false
isPlainObject(new Map());           // false
isPlainObject(null);                // false
```

### **2.5 Thenable checking**

Your original implementation:

```javascript
const isThenable = (obj) =>
  isObject(obj) && isFunction(obj.then);
```

Problem: It excludes functions that have a `then` method.

Improved version:

```javascript
export function isThenable(value) {
  return (
    value !== null &&
    (typeof value === "object" ||
     typeof value === "function") &&
    typeof value.then === "function"
  );
}
```

Example:

```javascript
isThenable(Promise.resolve(10)); // true

isThenable({
  then(resolve) {
    resolve(10);
  }
}); // true

isThenable(100); // false
```

A further production consideration: accessing `value.then` can invoke a getter that throws. If you need a defensive validator, catch property-access errors.

```javascript
export function isThenableSafe(value) {
  if (
    value === null ||
    (typeof value !== "object" &&
     typeof value !== "function")
  ) {
    return false;
  }

  try {
    return typeof value.then === "function";
  } catch {
    return false;
  }
}
```

## **3. Additional useful JavaScript type utilities**

These are commonly useful in React, Node.js, API validation, and utility libraries.

```javascript
export const isDate = (value) =>
  value instanceof Date &&
  !Number.isNaN(value.getTime());

export const isRegExp = (value) =>
  value instanceof RegExp;

export const isMap = (value) =>
  value instanceof Map;

export const isSet = (value) =>
  value instanceof Set;

export const isEmptyString = (value) =>
  typeof value === "string" &&
  value.length === 0;

export const isEmptyArray = (value) =>
  Array.isArray(value) &&
  value.length === 0;

export const isEmptyObject = (value) =>
  isPlainObject(value) &&
  Reflect.ownKeys(value).length === 0;

export const identity = (value) => value;
```

Note: `instanceof Date`, `Map`, and `Set` can also have cross-realm limitations. For generic cross-realm validation, use carefully designed brand checks rather than assuming `instanceof` is universal.

## **4. Alternative approaches and important differences**

| Method                             | Purpose                       | Example                     |
| ---------------------------------- | ----------------------------- | --------------------------- |
| `typeof`                           | Primitive and function checks | `typeof "hello"`            |
| `Array.isArray()`                  | Array detection               | `Array.isArray([])`         |
| `instanceof`                       | Prototype-chain membership    | `value instanceof Date`     |
| `Object.prototype.toString.call()` | Built-in type tag             | `[object Date]`             |
| `Object.getPrototypeOf()`          | Inspect prototype             | `Object.getPrototypeOf({})` |
| `Number.isFinite()`                | Finite numeric validation     | `Number.isFinite(10)`       |

For example:

```javascript
console.log(typeof null);
// "object"

console.log(typeof []);
// "object"

console.log(typeof (() => {}));
// "function"

console.log(Object.prototype.toString.call([]));
// "[object Array]"

console.log(Object.prototype.toString.call(null));
// "[object Null]"
```

Do not assume `Object.prototype.toString.call()` is completely reliable against objects that customize `Symbol.toStringTag`.

## **5. Senior JavaScript interview questions**

Here are 15 practical questions based on your utilities.

**Interview practice**

15/15 revealed

**1. Why does typeof null return object?**

This is a historical JavaScript behavior retained for backward compatibility. Always check value !== null when validating objects.

Hide answer

**2. What is the difference between typeof and instanceof?**

typeof checks primitive type categories and functions. instanceof checks whether a constructor's prototype appears in an object's prototype chain.

Hide answer

**3. Why is Array.isArray better than instanceof Array?**

Array.isArray works across JavaScript realms, whereas instanceof depends on constructor identity.

Hide answer

**4. Is NaN a number?**

Yes. typeof NaN is number. Use Number.isNaN or Number.isFinite for stricter validation.

Hide answer

**5. What is a plain object?**

An object whose prototype is Object.prototype or null, under the usual plain-object definition.

Hide answer

**6. Can a function be an object?**

Yes. Functions are callable objects and can have properties, but typeof reports function.

Hide answer

**7. What is the difference between null and undefined?**

null represents an intentional absence of value; undefined usually represents an unassigned or missing value.

Hide answer

**8. What is a thenable?**

An object or function exposing a callable then property. Promise resolution assimilates thenables.

Hide answer

**9. Can accessing an object's property throw?**

Yes. A getter or Proxy get trap can throw, so defensive utilities may need try/catch.

Hide answer

**10. Why can constructor === Array fail?**

Constructors can differ across realms and objects can override their constructor property.

Hide answer

**11. What is Object.create(null)?**

It creates an object without a prototype, so it does not inherit methods such as toString.

Hide answer

**12. What is the difference between an empty object and an object with inherited properties?**

Object.keys checks enumerable own string keys; inherited properties are excluded.

Hide answer

**13. How would you detect an empty object with symbol keys?**

Use Reflect.ownKeys(value).length === 0 after validating that it is a plain object.

Hide answer

**14. Can instanceof fail with a Proxy?**

It can trigger Proxy behavior or throw, depending on the proxy and constructor.

Hide answer

**15. Why is type checking different from input validation?**

A value can have the correct JavaScript type but still violate business requirements, such as a negative amount or invalid email.

Hide answer

Hide all answers

**My recommendation:** Keep `Array.isArray`, a clearly defined `isObject`, `isPlainObject`, `isThenable`, and the primitive checks as your core utility collection. Avoid maintaining multiple functions with the same name but different semantics.
