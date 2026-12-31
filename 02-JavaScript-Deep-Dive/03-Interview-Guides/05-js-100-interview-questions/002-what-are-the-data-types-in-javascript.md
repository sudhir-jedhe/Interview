# Question 2: What are the data types in JavaScript?

### Question 2: What are the data types in JavaScript?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** JavaScript has **seven primitive types**—`string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, and `null`—and **one non-primitive category**: `object`.
- **Detailed Explanation:**
- **Primitives:** Immutable single values that are not objects and have no methods of their own (though JavaScript temporarily wraps primitives in object wrappers when accessing properties like `"hi".toUpperCase()`).
- **Objects:** Mutable collections of properties and complex structures, including plain objects, arrays, dates, maps, sets, regular expressions, and functions (which are callable objects).

- **Example:**

```javascript
// 7 Primitive Types
const str = "hello"; // string
const num = 42; // number (includes NaN and Infinity)
const big = 9007199254740993n; // bigint
const bool = true; // boolean
let undef; // undefined
const sym = Symbol("id"); // symbol
const empty = null; // null

// Object Category
const obj = { a: 1 }; // plain object
const arr = [1, 2, 3]; // array (object)
const fn = function () {}; // callable object
```

- **Common Trap:** Do not state that JavaScript has only six primitive types. `bigint` and `symbol` are primitives, and `null` is a primitive even though `typeof null` historically returns `"object"`.

---

