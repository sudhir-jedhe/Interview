In JavaScript, **`toString()`** is a built-in method defined on `Object.prototype` (and overridden by most built-in data types) that converts an object or primitive value into its string representation.

---

## 1. Syntax & Overridden Behavior

$$\text{value}\text{.toString([radix])}$$

* **`radix`** *(Optional)*: An integer between `2` and `36` specifying the base to use for representing numeric values (e.g., binary, hexadecimal).

Depending on the data type calling `.toString()`, the output varies:

| Data Type                | `toString()` Output                                     |
| ------------------------ | ------------------------------------------------------- |
| **Number**               | Converts number to string (or radix base)               |
| **Boolean**              | Returns `"true"` or `"false"`                           |
| **Array**                | Joins elements with commas (equivalent to `.join(",")`) |
| **Function**             | Returns the literal source code of the function         |
| **Object (`{}`)**        | Returns `"[object Object]"`                             |
| **Date**                 | Returns human-readable UTC/local date string            |
| **`null` / `undefined**` | **Throws `TypeError**` (they do not have methods)       |

---

## 2. Examples by Data Type

### A. Number `toString()`

Numbers accept an optional **radix** argument to convert values into different base systems (binary, octal, hex).

```javascript
// Example 1: Standard number to string conversion
const num = 255;
console.log(num.toString()); 
// Output: "255"

// Example 2: Convert to Hexadecimal (Base 16)
console.log((255).toString(16)); 
// Output: "ff"

// Example 3: Convert to Binary (Base 2)
console.log((10).toString(2)); 
// Output: "1010"

```

### B. Array `toString()`

Arrays flatten their elements into a comma-separated string.

```javascript
// Example 1: Basic array conversion
const fruits = ["apple", "banana", "cherry"];
console.log(fruits.toString()); 
// Output: "apple,banana,cherry"

// Example 2: Nested arrays are flattened
const nested = [1, [2, 3], 4];
console.log(nested.toString()); 
// Output: "1,2,3,4"

// Example 3: Empty elements/null/undefined inside arrays become empty strings
console.log([1, null, undefined, 4].toString()); 
// Output: "1,,,4"

```

### C. Function `toString()`

Returns the complete function declaration source text as a string.

```javascript
function greet(name) {
  return "Hello " + name;
}

console.log(greet.toString());
/* Output:
"function greet(name) {
  return "Hello " + name;
}"
*/

```

### D. Object `toString()` & Custom Overrides

Plain objects return `"[object Object]"` by default. You can override `toString()` or use `Symbol.toStringTag` to customize this behavior.

```javascript
// Example 1: Default Plain Object
const plainObj = { a: 1 };
console.log(plainObj.toString()); 
// Output: "[object Object]"

// Example 2: Custom toString() method override
const user = {
  name: "Alice",
  toString() {
    return `User: ${this.name}`;
  }
};
console.log(user.toString()); 
// Output: "User: Alice"

// Example 3: Customizing default tag via Symbol.toStringTag
class Vehicle {
  get [Symbol.toStringTag]() {
    return "Car";
  }
}
console.log(Object.prototype.toString.call(new Vehicle())); 
// Output: "[object Car]"

```

---

## 3. Important Differences: `val.toString()` vs `String(val)`

Attempting to call `.toString()` on `null` or `undefined` throws a `TypeError`. Use `String()` when converting variables that might be `null` or `undefined`.

```javascript
// Example 1: Calling .toString() on null/undefined throws an error
try {
  const x = null;
  x.toString();
} catch (e) {
  console.log(e.name); 
  // Output: "TypeError"
}

// Example 2: String() handles null and undefined safely
console.log(String(null));      // Output: "null"
console.log(String(undefined)); // Output: "undefined"

```

---

## 4. Advanced: Checking Accurate Object Types

`Object.prototype.toString.call(val)` is a classic JavaScript technique used to determine the exact internal `[[Class]]` of any value or built-in object type.

```javascript
console.log(Object.prototype.toString.call([]));         // Output: "[object Array]"
console.log(Object.prototype.toString.call(new Date()));  // Output: "[object Date]"
console.log(Object.prototype.toString.call(/regex/));    // Output: "[object RegExp]"
console.log(Object.prototype.toString.call(null));       // Output: "[object Null]"
console.log(Object.prototype.toString.call(undefined));  // Output: "[object Undefined]"

```

*****************
Your notes cover the important aspects of JavaScript `toString()`. Let's organize this into an interview-ready explanation with practical examples, important differences, and a few advanced concepts.

# **3.9. JavaScript toString()**

The `toString()` method converts a value into its string representation.

It is available through `Object.prototype` and is overridden by many built-in objects and primitive wrapper prototypes, such as `Number.prototype`, `Array.prototype`, and `Boolean.prototype`.

Different data types produce different string representations.

## **1. Basic syntax**

```javascript
value.toString();
value.toString(radix);
```

The `radix` parameter is applicable to numeric conversions and specifies the number base.

| Radix | Number system | Example         |
| ----- | ------------- | --------------- |
| 2     | Binary        | `10` → `"1010"` |
| 8     | Octal         | `10` → `"12"`   |
| 10    | Decimal       | `10` → `"10"`   |
| 16    | Hexadecimal   | `255` → `"ff"`  |

## **2. toString() with different data types**

### **A. Number toString()**

Converts a number into a string.

```javascript
const num = 255;

console.log(num.toString());    // "255"
console.log(num.toString(2));   // "11111111"
console.log(num.toString(8));   // "377"
console.log(num.toString(16));  // "ff"
```

**Real-world example:**

Converting a number into hexadecimal for color manipulation.

```javascript
const color = 255;

console.log(`#${color.toString(16)}`); // #ff
```

### **B. Boolean toString()**

Converts Boolean values into `"true"` or `"false"`.

```javascript
console.log(true.toString());  // "true"
console.log(false.toString()); // "false"
```

### **C. Array toString()**

Converts an array into a comma-separated string.

Internally, the default array `toString()` delegates to its `join()` method.

```javascript
const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.toString());
// Apple,Banana,Mango
```

**Nested arrays:**

```javascript
const numbers = [1, [2, 3], [4, 5]];

console.log(numbers.toString());
// 1,2,3,4,5
```

**Null and undefined inside arrays:**

```javascript
const values = [1, null, undefined, 4];

console.log(values.toString());
// 1,,,4
```

Important: Nested arrays are not recursively processed by a special flattening algorithm. Their own string conversions produce the comma-separated result.

### **D. Object toString()**

A normal JavaScript object inherits `toString()` from `Object.prototype`.

```javascript
const user = {
  name: "Sudhir",
  age: 30
};

console.log(user.toString());
// [object Object]
```

To customize the output:

```javascript
const user = {
  name: "Sudhir",

  toString() {
    return `User: ${this.name}`;
  }
};

console.log(user.toString());
// User: Sudhir
```

### **E. Function toString()**

Returns a source-text representation of the function.

```javascript
function greet(name) {
  return `Hello ${name}`;
}

console.log(greet.toString());
```

Output:

```javascript
function greet(name) {
  return `Hello ${name}`;
}
```

Note: For native functions, the result generally contains a native-code representation. Function source text should not be relied upon as a portable serialization format.

### **F. Date toString()**

Returns a human-readable representation of a date, generally using the local timezone.

```javascript
const date = new Date("2026-12-23T10:00:00Z");

console.log(date.toString());
```

For a UTC representation, use:

```javascript
console.log(date.toUTCString());
```

### **G. BigInt toString()**

BigInt also supports numeric radix conversion.

```javascript
const value = 255n;

console.log(value.toString());   // "255"
console.log(value.toString(2));  // "11111111"
console.log(value.toString(16)); // "ff"
```

### **H. Symbol toString()**

Symbols support explicit string conversion.

```javascript
const id = Symbol("userId");

console.log(id.toString());
// Symbol(userId)
```

However:

```javascript
// console.log("ID: " + id);
// TypeError
```

Use explicit conversion:

```javascript
console.log("ID: " + String(id));
// ID: Symbol(userId)
```

## **3. Important difference: toString() vs String()**

This is one of the most frequently asked JavaScript interview questions.

| Feature   | `toString()`                      | `String()`                       |
| --------- | --------------------------------- | -------------------------------- |
| Type      | Instance method                   | Global conversion function       |
| null      | Throws TypeError                  | `"null"`                         |
| undefined | Throws TypeError                  | `"undefined"`                    |
| Number    | Converts to string                | Converts to string               |
| Boolean   | Converts to string                | Converts to string               |
| Object    | Uses object's conversion behavior | Uses string conversion semantics |

Example:

```javascript
const value1 = null;
const value2 = undefined;

// value1.toString(); // TypeError
// value2.toString(); // TypeError

console.log(String(value1)); // "null"
console.log(String(value2)); // "undefined"
```

**Interview tip:** Use `String(value)` when the value might be null or undefined.

## **4. Object.prototype.toString.call()**

This is an important advanced JavaScript technique for identifying built-in object types.

Syntax:

```javascript
Object.prototype.toString.call(value);
```

Examples:

```javascript
console.log(Object.prototype.toString.call([]));
// [object Array]

console.log(Object.prototype.toString.call({}));
// [object Object]

console.log(Object.prototype.toString.call(new Date()));
// [object Date]

console.log(Object.prototype.toString.call(/abc/));
// [object RegExp]

console.log(Object.prototype.toString.call(null));
// [object Null]

console.log(Object.prototype.toString.call(undefined));
// [object Undefined]

console.log(Object.prototype.toString.call(new Map()));
// [object Map]

console.log(Object.prototype.toString.call(new Set()));
// [object Set]
```

Why use `.call()`?

Because it allows us to invoke the original `Object.prototype.toString` method with a specific value as its `this` argument.

## **5. Understanding Symbol.toStringTag**

`Symbol.toStringTag` allows objects to customize the tag returned by `Object.prototype.toString()`.

```javascript
class Vehicle {
  get [Symbol.toStringTag]() {
    return "Car";
  }
}

const vehicle = new Vehicle();

console.log(Object.prototype.toString.call(vehicle));
// [object Car]
```

This is useful when implementing custom objects or libraries that want to expose a recognizable type tag.

**Important:** Because `Symbol.toStringTag` can be customized, `Object.prototype.toString.call()` is not a completely reliable security or validation mechanism for identifying object types.

## **6. Real-world React application example**

Suppose you receive API data and want to convert different values into strings before displaying them.

```javascript
function UserDetails({ user }) {
  const name = String(user?.name ?? "Unknown");
  const age = String(user?.age ?? "Not available");

  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

export default UserDetails;
```

Here, `String()` provides safe conversion for nullish fallback values.

For arrays, remember that `.toString()` produces comma-separated output. In React, use `.map()` when you want to render individual elements.

## **7. Senior JavaScript interview questions**

**Interview practice**

0/10 revealed

**1. Where is the default toString() method defined?**

Reveal answer

**2. What is the difference between String(null) and null.toString()?**

Reveal answer

**3. What does [1, 2, 3].toString() return?**

Reveal answer

**4. What does {}.toString() return?**

Reveal answer

**5. What is Object.prototype.toString.call() used for?**

Reveal answer

**6. What is Symbol.toStringTag?**

Reveal answer

**7. Can Number.toString() convert numbers into binary or hexadecimal?**

Reveal answer

**8. What happens when null or undefined is converted using toString()?**

Reveal answer

**9. Does Array.toString() deeply flatten nested arrays?**

Reveal answer

**10. Is Object.prototype.toString.call() completely reliable for type checking?**

Reveal answer

## **8. Quick revision cheat sheet**

| Requirement                   | Method                                  |
| ----------------------------- | --------------------------------------- |
| Convert value to string       | `String(value)`                         |
| Convert number to binary      | `num.toString(2)`                       |
| Convert number to hexadecimal | `num.toString(16)`                      |
| Convert array to string       | `arr.toString()`                        |
| Convert BigInt to string      | `big.toString()`                        |
| Get built-in object tag       | `Object.prototype.toString.call(value)` |
| Customize object tag          | `Symbol.toStringTag`                    |
| Customize string conversion   | Override `toString()`                   |

**Senior-level interview takeaway**

Understand the distinction between three concepts:

1. `toString()` – converts a value using its object's or primitive wrapper's string-conversion method.
2. `String()` – performs explicit string conversion and safely handles null and undefined.
3. `Object.prototype.toString.call()` – returns a type tag, which can help identify built-in object types.

These methods are related, but they are not interchangeable.
