The JavaScript type system can be quite tricky when trying to distinguish between primitive and non-primitive types. Here's an overview of the methods and approaches you can use to perform type checking for both primitive and non-primitive types. I'll walk through the methods you outlined, including key examples and explanations.

### **Primitive Type Checking**

Primitive types are values that are immutable, meaning their values cannot be changed. JavaScript has several primitive types: `undefined`, `null`, `boolean`, `number`, `bigint`, `string`, and `symbol`. Here are some utility functions to check for these types.

#### **Checking for `undefined`**

The simplest way to check if a value is `undefined` is by directly comparing it to `undefined`.

```javascript
const isUndefined = (val) => val === undefined;

console.log(isUndefined(undefined)); // true
console.log(isUndefined(null)); // false
```

#### **Checking for `null`**

Since `typeof null returns 'object'`, we cannot use `typeof` for null directly. Instead, compare directly to `null`.

```javascript
const isNull = (val) => val === null;

console.log(isNull(null)); // true
console.log(isNull(undefined)); // false
```

#### **Checking for `nil` (null or undefined)**

In some languages, `nil` is used to represent absence. JavaScript uses both `null` and `undefined` for this purpose. So, we can check for either.

```javascript
const isNil = (val) => val === undefined || val === null;

console.log(isNil(null)); // true
console.log(isNil(undefined)); // true
console.log(isNil("")); // false
```

#### **Checking for `boolean`**

To check if a value is a boolean (`true` or `false`), we can use `typeof`.

```javascript
const isBoolean = (val) => typeof val === "boolean";

console.log(isBoolean(true)); // true
console.log(isBoolean(false)); // true
console.log(isBoolean("true")); // false
console.log(isBoolean(null)); // false
```

#### **Checking for `number`**

We can use `typeof` to check for numbers, but we also need to ensure the value is not `NaN`, which is a special numeric value.

```javascript
const isNumber = (val) => typeof val === "number" && !Number.isNaN(val);

console.log(isNumber(1)); // true
console.log(isNumber("1")); // false
console.log(isNumber(NaN)); // false
```

#### **Checking for `bigint`**

BigInts are new in JavaScript and are checked using `typeof`.

```javascript
const isBigInt = (val) => typeof val === "bigint";

console.log(isBigInt(1n)); // true
console.log(isBigInt(1)); // false
```

#### **Checking for `string`**

Strings are checked using `typeof`.

```javascript
const isString = (val) => typeof val === "string";

console.log(isString("Hello!")); // true
console.log(isString(1)); // false
```

#### **Checking for `symbol`**

Symbols are checked using `typeof`.

```javascript
const isSymbol = (val) => typeof val === "symbol";

console.log(isSymbol(Symbol("x"))); // true
console.log(isSymbol("x")); // false
```

#### **Checking if a value is `primitive`**

You can use `Object(val)` to check if a value is a primitive type. Primitives are not equal to their object wrappers.

```javascript
const isPrimitive = (val) => Object(val) !== val;

console.log(isPrimitive(null)); // true
console.log(isPrimitive(undefined)); // true
console.log(isPrimitive(50)); // true
console.log(isPrimitive("Hello!")); // true
console.log(isPrimitive([])); // false
console.log(isPrimitive({})); // false
```

### **Non-Primitive Type Checking**

Non-primitive types include `object` (which encompasses arrays, objects, functions, etc.), and `function`.

#### **Checking for `object`**

You can check for objects using `Object(val)` but avoid `null` because `typeof null` returns 'object'. Here's how we can do it:

```javascript
const isObject = (obj) => obj === Object(obj);

console.log(isObject([1, 2, 3, 4])); // true
console.log(isObject([])); // true
console.log(isObject(["Hello!"])); // true
console.log(isObject({ a: 1 })); // true
console.log(isObject(null)); // false
console.log(isObject(undefined)); // false
```

#### **Checking for `function`**

You can check if a value is a function using `typeof`.

```javascript
const isFunction = (val) => typeof val === "function";

console.log(isFunction(() => {})); // true
console.log(isFunction("x")); // false
```

#### **Checking for `plain object`**

A "plain object" is an object created directly via `new Object()` or using `{}`. This excludes other object-like structures like arrays, functions, and instances of built-in classes.

```javascript
const isPlainObject = (val) =>
  !!val && typeof val === "object" && val.constructor === Object;

console.log(isPlainObject({ a: 1 })); // true
console.log(isPlainObject(new Map())); // false
```

#### **Checking for `async function`**

To check if a function is asynchronous, we use `Object.prototype.toString.call()`.

```javascript
const isAsyncFunction = (val) =>
  Object.prototype.toString.call(val) === "[object AsyncFunction]";

console.log(isAsyncFunction(function () {})); // false
console.log(isAsyncFunction(async function () {})); // true
```

#### **Checking for `generator function`**

Similarly, to check if a function is a generator, use `Object.prototype.toString.call()`.

```javascript
const isGeneratorFunction = (val) =>
  Object.prototype.toString.call(val) === "[object GeneratorFunction]";

console.log(isGeneratorFunction(function () {})); // false
console.log(isGeneratorFunction(function* () {})); // true
```

### **Getting the Type of a Value**

If all else fails, you can use `Object.prototype.constructor` or `Function.prototype.name` to get the type of a value. Here's a utility that checks for types more reliably:

```javascript
const getType = (v) =>
  v === undefined ? "undefined" : v === null ? "null" : v.constructor.name;

console.log(getType(undefined)); // 'undefined'
console.log(getType(null)); // 'null'
console.log(getType(true)); // 'Boolean'
console.log(getType(1)); // 'Number'
console.log(getType(1n)); // 'BigInt'
console.log(getType("Hello!")); // 'String'
console.log(getType(Symbol())); // 'Symbol'
console.log(getType([])); // 'Array'
console.log(getType({})); // 'Object'
console.log(getType(() => {})); // 'Function'
```

### **Checking if a Value is of a Specific Type**

You can also check if a value is of a specific type by comparing the constructor name.

```javascript
const isOfType = (type, val) =>
  ([undefined, null].includes(val) && val === type) ||
  val.constructor.name === type;

console.log(isOfType("Boolean", true)); // true
console.log(isOfType("Number", 1)); // true
console.log(isOfType("BigInt", 1n)); // true
console.log(isOfType("String", "Hello!")); // true
console.log(isOfType("Array", [])); // true
console.log(isOfType("Object", {})); // true
console.log(isOfType("Function", () => {})); // true
```

---

### **Summary**

- **Primitive types** (e.g., `undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`) are straightforward to check using `typeof` and direct comparisons.
- **Non-primitive types** (e.g., `object`, `function`) often require more nuanced checks using `Object` methods, `Array.isArray()`, and `Object.prototype.toString()`.
- The `getType()` and `isOfType()` functions provide a flexible approach to check a value's type dynamically based on its constructor name.

************

Your notes cover many useful JavaScript type-checking techniques. However, some approaches need corrections before using them in senior JavaScript or React interviews.

The most important point is that `typeof`**, **`instanceof`**, **`Array.isArray()`**, and **`Object.prototype.toString()`** solve different type-checking problems.**

# **3.11. JavaScript Type Checking**

JavaScript is dynamically typed, meaning a variable can hold values of different data types during execution.

Type checking helps identify whether a value is a primitive, object, array, function, or a particular built-in object.

## **1. Primitive type checking**

JavaScript has seven primitive data types.

| Data type | Recommended check           | Example                        |
| --------- | --------------------------- | ------------------------------ |
| Undefined | `typeof`                    | `typeof value === "undefined"` |
| Null      | Strict equality             | `value === null`               |
| Boolean   | `typeof`                    | `typeof value === "boolean"`   |
| Number    | `typeof` + `Number.isNaN()` | `typeof value === "number"`    |
| BigInt    | `typeof`                    | `typeof value === "bigint"`    |
| String    | `typeof`                    | `typeof value === "string"`    |
| Symbol    | `typeof`                    | `typeof value === "symbol"`    |

### **A. Checking undefined**

```javascript
const isUndefined = (value) => value === undefined;

console.log(isUndefined(undefined)); // true
console.log(isUndefined(null));      // false
```

### **B. Checking null**

```javascript
const isNull = (value) => value === null;

console.log(isNull(null));      // true
console.log(isNull(undefined)); // false

console.log(typeof null);       // object
```

**Interview point:** `typeof null` returning `"object"` is a historical JavaScript bug.

### **C. Checking null or undefined (Nil)**

JavaScript does not have a built-in `nil` data type.

```javascript
const isNil = (value) => value == null;

console.log(isNil(null));      // true
console.log(isNil(undefined)); // true
console.log(isNil(""));        // false
console.log(isNil(0));         // false
```

Here, loose equality is intentionally used because `null == undefined` evaluates to `true`.

### **D. Checking Boolean**

```javascript
const isBoolean = (value) => typeof value === "boolean";

console.log(isBoolean(true));    // true
console.log(isBoolean(false));   // true
console.log(isBoolean("true"));  // false
```

### **E. Checking Number**

```javascript
const isNumber = (value) =>
  typeof value === "number" && !Number.isNaN(value);

console.log(isNumber(100));      // true
console.log(isNumber(10.5));     // true
console.log(isNumber(NaN));      // false
console.log(isNumber(Infinity)); // true
```

If you want to exclude both `NaN` and Infinity, use `Number.isFinite()`:

```javascript
const isFiniteNumber = (value) => Number.isFinite(value);

console.log(isFiniteNumber(100));      // true
console.log(isFiniteNumber(NaN));      // false
console.log(isFiniteNumber(Infinity)); // false
```

### **F. Checking BigInt**

```javascript
const isBigInt = (value) => typeof value === "bigint";

console.log(isBigInt(100n)); // true
console.log(isBigInt(100));  // false
```

### **G. Checking String**

```javascript
const isString = (value) => typeof value === "string";

console.log(isString("Hello")); // true
console.log(isString(100));     // false
```

### **H. Checking Symbol**

```javascript
const isSymbol = (value) => typeof value === "symbol";

console.log(isSymbol(Symbol("id"))); // true
console.log(isSymbol("id"));         // false
```

## **2. Checking primitive vs non-primitive**

A useful approach is `Object(value) !== value`.

```javascript
const isPrimitive = (value) => Object(value) !== value;

console.log(isPrimitive(null));      // true
console.log(isPrimitive(undefined)); // true
console.log(isPrimitive(100));       // true
console.log(isPrimitive("Hello"));   // true
console.log(isPrimitive(100n));      // true
console.log(isPrimitive(Symbol()));  // true

console.log(isPrimitive([]));        // false
console.log(isPrimitive({}));        // false
console.log(isPrimitive(() => {}));  // false
```

**How does it work?**

- Primitive values are temporarily converted into wrapper objects by `Object()`.
- Existing objects remain the same object.
- Therefore, comparing the result with the original value identifies primitives.

This is a useful technique, although an explicit `typeof`-based implementation can be easier to understand.

## **3. Non-primitive type checking**

### **A. Checking Object**

```javascript
const isObject = (value) =>
  value !== null && typeof value === "object";

console.log(isObject({}));       // true
console.log(isObject([]));       // true
console.log(isObject(new Date())); // true
console.log(isObject(null));     // false
console.log(isObject(() => {})); // false
```

Important: Functions are reference values, but `typeof function` returns `"function"`, not `"object"`.

### **B. Checking Array**

Always prefer `Array.isArray()`.

```javascript
console.log(Array.isArray([]));       // true
console.log(Array.isArray([1, 2]));   // true
console.log(Array.isArray({}));       // false
console.log(Array.isArray(null));     // false
```

Why not use `typeof`?

```javascript
console.log(typeof []); // object
```

### **C. Checking Function**

```javascript
const isFunction = (value) => typeof value === "function";

console.log(isFunction(() => {}));         // true
console.log(isFunction(function () {}));   // true
console.log(isFunction(async () => {}));   // true
console.log(isFunction("Hello"));          // false
```

### **D. Checking Plain Object**

A plain object is generally an object whose prototype is `Object.prototype` or `null`.

Your original implementation using `val.constructor === Object` is not completely reliable because objects can override their constructor property.

A better implementation:

```javascript
const isPlainObject = (value) => {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return prototype === Object.prototype || prototype === null;
};

console.log(isPlainObject({ name: "Sudhir" })); // true
console.log(isPlainObject(new Map()));          // false
console.log(isPlainObject([]));                 // false
console.log(isPlainObject(Object.create(null))); // true
```

### **E. Checking Async Function**

```javascript
const isAsyncFunction = (value) =>
  Object.prototype.toString.call(value) === "[object AsyncFunction]";

console.log(isAsyncFunction(async function () {})); // true
console.log(isAsyncFunction(function () {}));       // false
```

### **F. Checking Generator Function**

```javascript
const isGeneratorFunction = (value) =>
  Object.prototype.toString.call(value) === "[object GeneratorFunction]";

console.log(isGeneratorFunction(function* () {})); // true
console.log(isGeneratorFunction(function () {}));  // false
```

Note: These `toString`-based checks are useful but can be affected by `Symbol.toStringTag`. They should not be treated as completely foolproof security checks.

## **4. Understanding different type-checking methods**

This is particularly important for senior-level interviews.

| Method                             | Purpose                              | Example                     |
| ---------------------------------- | ------------------------------------ | --------------------------- |
| `typeof`                           | Checks primitive types and functions | `typeof "Hello"`            |
| `instanceof`                       | Checks prototype-chain relationship  | `[] instanceof Array`       |
| `Array.isArray()`                  | Checks arrays reliably               | `Array.isArray([])`         |
| `Object.prototype.toString.call()` | Returns an object tag                | `[object Date]`             |
| `Object.getPrototypeOf()`          | Gets an object's prototype           | `Object.getPrototypeOf({})` |
| `constructor`                      | Accesses constructor property        | `[].constructor`            |

### **Example: typeof vs instanceof**

```javascript
const value = [];

console.log(typeof value);          // object
console.log(value instanceof Array); // true
console.log(value instanceof Object); // true
console.log(Array.isArray(value));   // true
```

Remember that `instanceof` can fail for arrays and objects originating from another JavaScript realm, such as an iframe. `Array.isArray()` handles cross-realm arrays correctly.

## **5. Getting the type of a value**

Your original `getType()` implementation has a limitation:

```javascript
const getType = (value) =>
  value === undefined ? "undefined" :
  value === null ? "null" :
  value.constructor.name;
```

It can fail when an object has no constructor or an overridden constructor.

A more practical implementation:

```javascript
const getType = (value) => {
  if (value === null) return "null";

  if (Array.isArray(value)) return "array";

  return typeof value;
};

console.log(getType(undefined)); // undefined
console.log(getType(null));      // null
console.log(getType(true));      // boolean
console.log(getType(100));       // number
console.log(getType(100n));      // bigint
console.log(getType("Hello"));   // string
console.log(getType(Symbol()));  // symbol
console.log(getType([]));        // array
console.log(getType({}));        // object
console.log(getType(() => {}));  // function
```

This implementation intentionally returns general JavaScript types rather than distinguishing Date, Map, Set, and other object classes.

## **6. Real-world React application example**

Suppose an API returns different types of responses, and you want to validate them before rendering.

```javascript
function UserProfile({ user }) {
  if (user === null || typeof user !== "object" || Array.isArray(user)) {
    return <p>Invalid user data</p>;
  }

  if (typeof user.name !== "string") {
    return <p>User name is unavailable</p>;
  }

  return <h2>{user.name}</h2>;
}

export default UserProfile;
```

Type checking helps prevent unexpected API responses from causing rendering errors.

For production applications, TypeScript, runtime schema validation libraries such as Zod, and API response validation can provide stronger protection.

## **7. Senior JavaScript interview questions**

**Test your understanding**

9/10 revealed

**1. What is the output of typeof null?**

<details><summary>Show Answer</summary>


"object". This is a historical JavaScript behavior.

Hide answer


</details>

**2. What is the difference between typeof and instanceof?**

<details><summary>Show Answer</summary>


typeof checks primitive categories and functions. instanceof checks whether a constructor's prototype appears in an object's prototype chain.

Hide answer


</details>

**3. Why should we use Array.isArray() instead of typeof?**

<details><summary>Show Answer</summary>


Because typeof [] returns "object", whereas Array.isArray([]) returns true.

Hide answer


</details>

**4. How do you check NaN correctly?**

<details><summary>Show Answer</summary>


Use Number.isNaN(value). Unlike global isNaN(), it does not coerce non-number values.

Hide answer


</details>

**5. Is an array a primitive or non-primitive?**

<details><summary>Show Answer</summary>


An array is a non-primitive reference value and is an object.

Hide answer


</details>

**6. Is a function an object in JavaScript?**

<details><summary>Show Answer</summary>


Functions are objects in the broader language model, but typeof identifies callable values as function.

Hide answer


</details>

**7. How do you check whether a value is a plain object?**

Show answer

**8. Can instanceof identify objects created in another iframe?**

<details><summary>Show Answer</summary>


Not reliably. Different realms have different constructor identities and prototypes.

Hide answer


</details>

**9. What is the difference between == and === when checking null?**

<details><summary>Show Answer</summary>


null == undefined is true, whereas null === undefined is false.

Hide answer


</details>

**10. Can typeof distinguish Date, Map, Set and Array?**

<details><summary>Show Answer</summary>


No. All return "object". Use appropriate specific checks.

Hide answer


</details>

## **8. Quick revision cheat sheet**

| Requirement                 | Best approach                                 |
| --------------------------- | --------------------------------------------- |
| Check undefined             | `value === undefined`                         |
| Check null                  | `value === null`                              |
| Check null or undefined     | `value == null`                               |
| Check primitive number      | `typeof value === "number"`                   |
| Check valid finite number   | `Number.isFinite(value)`                      |
| Check array                 | `Array.isArray(value)`                        |
| Check function              | `typeof value === "function"`                 |
| Check object excluding null | `value !== null && typeof value === "object"` |
| Check plain object          | `Object.getPrototypeOf()`                     |
| Check class instance        | `instanceof`                                  |

**Senior interview takeaway:** Never rely on `typeof` alone for complex JavaScript type checking. Select the appropriate method based on whether you need to identify a primitive, array, plain object, function, or class instance.
