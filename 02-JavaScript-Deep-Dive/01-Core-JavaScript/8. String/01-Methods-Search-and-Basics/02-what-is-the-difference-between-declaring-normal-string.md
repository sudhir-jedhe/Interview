# **JavaScript Type Check –&#x20;**`typeof`**&#x20;(Primitive String vs String Object)**

Your explanation is correct overall. Let's strengthen it with some important JavaScript interview concepts and a few technical corrections.

## **1. Primitive vs Object**

```javascript
const str1 = "hello";
const str2 = new String("hello");

console.log(typeof str1); // "string"
console.log(typeof str2); // "object"

console.log(str1 instanceof String); // false
console.log(str2 instanceof String); // true

console.log(str1.constructor === String); // true
console.log(str2.constructor === String); // true
```

**Important:** `instanceof` checks the object's prototype chain. A primitive string is not a String object, even though it can access String methods.

## **2. Equality and Type Coercion**

```javascript
const a = "hello";
const b = new String("hello");
const c = new String("hello");

console.log(a == b); // true
console.log(a === b); // false

console.log(b == c); // false
console.log(b === c); // false
```

Why?

| Expression | Explanation                  |
| ---------- | ---------------------------- |
| `a == b`   | Object converts to primitive |
| `a === b`  | Different types              |
| `b == c`   | Different object references  |
| `b === c`  | Different object references  |

## **3.&#x20;**`typeof`**&#x20;– Important JavaScript Traps**

These are frequently asked in interviews.

```javascript
console.log(typeof "hello"); // string
console.log(typeof 123); // number
console.log(typeof true); // boolean
console.log(typeof undefined); // undefined
console.log(typeof null); // object
console.log(typeof Symbol()); // symbol
console.log(typeof 10n); // bigint

console.log(typeof []); // object
console.log(typeof {}); // object
console.log(typeof function () {}); // function
```

Remember:

- `typeof null === "object"` is a historical JavaScript behavior.
- Arrays and ordinary objects both return `"object"`.
- Functions return `"function"`.

## **4. Auto-Boxing**

Primitive strings can access object methods because JavaScript temporarily creates a wrapper object when necessary.

```javascript
const str = "javascript";

console.log(str.toUpperCase());
console.log(str.length);
console.log(str.charAt(0));
console.log(str.slice(0, 4));
```

Output:

```plaintext
JAVASCRIPT
10
j
java
```

However, you cannot assign properties to primitive strings in strict mode:

```javascript
"use strict";

const str = "hello";

str.customProperty = 100; // TypeError
```

String objects behave differently:

```javascript
const str = new String("hello");

str.customProperty = 100;

console.log(str.customProperty); // 100
```

## **5.&#x20;**`eval()`**&#x20;Difference**

Your example is correct.

```javascript
const code1 = "2 + 2";
const code2 = new String("2 + 2");

console.log(eval(code1)); // 4
console.log(eval(code2)); // String object
```

Why?

Direct `eval()` executes JavaScript only when its argument is a primitive string.

Passing a String object does not execute its contents.

**Security note:** Avoid using `eval()` to execute dynamic input. Prefer safer alternatives such as JSON parsing or explicit function logic.

## **6. Memory Allocation – Important Correction**

Your table mentions that string literals are interned and `new String()` always allocates a new heap object.

The general distinction is correct, but JavaScript does not guarantee a specific memory allocation or string interning strategy.

| Primitive string              | String object                      |
| ----------------------------- | ---------------------------------- |
| Primitive value               | Object                             |
| Immutable                     | Wrapper object can have properties |
| Compared by value             | Compared by reference              |
| Cannot hold custom properties | Can hold custom properties         |
| `typeof` returns string       | `typeof` returns object            |

Avoid making assumptions about exact memory allocation during interviews.

## **7. Important Interview Output Questions**

Try predicting these before checking the answers.

**Output prediction**

8/8 answered

**Question 1**

console.log(Boolean(new String("")))

Hide answer

## **true**

Every object is truthy, including an empty String wrapper.

**Question 2**

console.log(new String("abc") === new String("abc"))

Hide answer

## **false**

Two different objects have different references.

**Question 3**

console.log("abc" == new String("abc"))

Hide answer

## **true**

Loose equality converts the object to a primitive string.

**Question 4**

console.log(typeof String(123))

Hide answer

## **string**

String() without new performs primitive conversion.

**Question 5**

console.log(typeof new String(123))

Hide answer

## **object**

new String() creates a wrapper object.

**Question 6**

console.log("hello" instanceof String)

Hide answer

## **false**

A primitive is not an instance of the String constructor.

**Question 7**

console.log(Object.prototype.toString.call("hello"))

Hide answer

## **[object String]**

The built-in tag identifies the primitive string type.

**Question 8**

console.log(Object.prototype.toString.call(new String("hello")))

Hide answer

## **[object String]**

String primitives and String wrapper objects share this tag.

## **8. Best Practices**

| Requirement                      | Recommended approach        |
| -------------------------------- | --------------------------- |
| Declare a string                 | `"hello"`                   |
| Convert number to string         | `String(123)`               |
| Check primitive string           | `typeof value === "string"` |
| Check String wrapper             | `value instanceof String`   |
| Convert object to primitive      | `value.valueOf()`           |
| Check both primitive and wrapper | Explicit type handling      |

**Senior interview takeaway:**

Understand these three concepts separately:

1. `typeof` identifies the JavaScript primitive/object category.
2. `===` compares primitive values or object references.
3. Auto-boxing allows primitive values to access methods without explicitly creating wrapper objects.

Avoid `new String()` in normal application code. Use primitive strings instead.
