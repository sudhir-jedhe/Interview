# **3.2.6 JavaScript Operators — Complete Guide for Senior Developers**

JavaScript operators are symbols or keywords that perform operations on values and variables.

For senior JavaScript and React interviews, you should understand not only operator syntax but also:

* How JavaScript evaluates expressions.
* How type coercion affects operator results.
* How short-circuit evaluation works.
* How `&&`, `||`, and `??` differ.
* How optional chaining prevents errors.
* How operator precedence determines evaluation order.
* How bitwise operators work internally.

Let's cover each category with practical examples.

## **1. Arithmetic Operators**

Arithmetic operators perform mathematical calculations.

| Operator | Name                | Example  | Result |
| -------- | ------------------- | -------- | ------ |
| `+`      | Addition            | `10 + 5` | 15     |
| `-`      | Subtraction         | `10 - 5` | 5      |
| `*`      | Multiplication      | `10 * 5` | 50     |
| `/`      | Division            | `10 / 5` | 2      |
| `%`      | Modulus (remainder) | `10 % 3` | 1      |
| `**`     | Exponentiation      | `2 ** 3` | 8      |

### **Example**

```js
const a = 10;
const b = 3;

console.log(a + b);  // 13
console.log(a - b);  // 7
console.log(a * b);  // 30
console.log(a / b);  // 3.3333333333333335
console.log(a % b);  // 1
console.log(a ** b); // 1000
```

### **A. Modulus operator (**`%`**)**

Returns the remainder after division.

```js
console.log(10 % 3); // 1
console.log(20 % 4); // 0
console.log(7 % 2);  // 1
```

**Real-world example: Check whether a number is even or odd.**

```js
function checkNumber(number) {
  return number % 2 === 0 ? "Even" : "Odd";
}

console.log(checkNumber(10)); // Even
console.log(checkNumber(7));  // Odd
```

### **B. Exponentiation (**`**`**)**

Raises the first operand to the power of the second.

```js
console.log(2 ** 3);  // 8
console.log(5 ** 2);  // 25
console.log(10 ** 3); // 1000
```

### **C. Increment (**`++`**) and Decrement (**`--`**)**

Increment increases a variable by one. Decrement decreases it by one.

**Post-increment:**

```js
let count = 5;

console.log(count++); // 5
console.log(count);   // 6
```

The current value is returned first, then the variable is incremented.

**Pre-increment:**

```js
let count = 5;

console.log(++count); // 6
console.log(count);   // 6
```

The variable is incremented first, then the new value is returned.

| Operator  | Behavior                               |
| --------- | -------------------------------------- |
| `count++` | Return old value, then increment       |
| `++count` | Increment first, then return new value |
| `count--` | Return old value, then decrement       |
| `--count` | Decrement first, then return new value |

### **D. Important arithmetic coercion**

```js
console.log("10" + 5); // "105"
console.log("10" - 5); // 5
console.log("10" * 5); // 50
console.log("10" / 5); // 2
```

Remember that `+` can perform string concatenation, while the other arithmetic operators generally perform numeric conversion.

## **2. Assignment Operators**

Assignment operators assign values to variables.

| Operator | Example   | Equivalent   |
| -------- | --------- | ------------ |
| `=`      | `a = 10`  | Assign 10    |
| `+=`     | `a += 5`  | `a = a + 5`  |
| `-=`     | `a -= 5`  | `a = a - 5`  |
| `*=`     | `a *= 5`  | `a = a * 5`  |
| `/=`     | `a /= 5`  | `a = a / 5`  |
| `%=`     | `a %= 5`  | `a = a % 5`  |
| `**=`    | `a **= 2` | `a = a ** 2` |

### **Example**

```js
let salary = 50000;

salary += 5000;
console.log(salary); // 55000

salary -= 2000;
console.log(salary); // 53000

salary *= 2;
console.log(salary); // 106000
```

### **Important: **`+=`** also performs concatenation**

```js
let value = "10";

value += 5;

console.log(value);
// "105"
```

This is why you should validate and convert numeric data before performing calculations.

## **3. Comparison Operators**

Comparison operators compare two values and return a Boolean (`true` or `false`).

| Operator | Meaning               | Example     | Result |
| -------- | --------------------- | ----------- | ------ |
| `==`     | Loose equality        | `5 == "5"`  | true   |
| `===`    | Strict equality       | `5 === "5"` | false  |
| `!=`     | Loose inequality      | `5 != "5"`  | false  |
| `!==`    | Strict inequality     | `5 !== "5"` | true   |
| `>`      | Greater than          | `10 > 5`    | true   |
| `<`      | Less than             | `5 < 10`    | true   |
| `>=`     | Greater than or equal | `10 >= 10`  | true   |
| `<=`     | Less than or equal    | `5 <= 10`   | true   |

### **A. Loose vs Strict Equality**

```js
console.log(10 == "10");
// true

console.log(10 === "10");
// false
```

* `==` allows type coercion.
* `===` does not perform type coercion.

Prefer strict equality in production code unless loose equality is deliberately required.

### **B. String comparison**

Strings are compared lexicographically using their UTF-16 code units.

```js
console.log("apple" < "banana");
// true

console.log("A" < "a");
// true

console.log("20" < "3");
// true
```

The last example is important: both operands are strings, so JavaScript compares them as strings rather than converting them to numbers.

### **C. Object comparison**

```js
const a = { id: 1 };
const b = { id: 1 };
const c = a;

console.log(a === b); // false
console.log(a === c); // true
```

Objects are compared by identity, not by their contents.

## **4. Logical Operators**

Logical operators combine conditions and perform short-circuit evaluation.

\| Operator | Name | Behavior |\
\|---|---|---|\
\| `&&` | Logical AND | Returns first falsy operand or last operand |\
\| `||` | Logical OR | Returns first truthy operand or last operand |\
\| `!` | Logical NOT | Converts to Boolean and reverses it |

### **A. Logical AND (**`&&`**)**

Returns the first falsy operand. If every operand is truthy, it returns the last operand.

```js
console.log(true && true);
// true

console.log(true && false);
// false

console.log(10 && 20);
// 20

console.log(0 && 20);
// 0

console.log("hello" && "world");
// "world"
```

**Real-world example:**

```js
const isLoggedIn = true;
const hasPermission = true;

if (isLoggedIn && hasPermission) {
  console.log("Access granted");
}
```

### **B. Logical OR (**`||`**)**

Returns the first truthy operand. If every operand is falsy, it returns the last operand.

```js
console.log(false || true);
// true

console.log(0 || 100);
// 100

console.log("" || "Default");
// "Default"

console.log("Hello" || "Default");
// "Hello"
```

**Real-world example:**

```js
const userName = "";

const displayName = userName || "Guest";

console.log(displayName);
// Guest
```

### **C. Logical NOT (**`!`**)**

Converts the operand to Boolean and reverses the result.

```js
console.log(!true);
// false

console.log(!false);
// true

console.log(!0);
// true

console.log(!"hello");
// false

console.log(![]);
// false
```

### **D. Double NOT (**`!!`**)**

Converts a value into its Boolean equivalent.

```js
console.log(!!"hello");
// true

console.log(!!0);
// false

console.log(!![]);
// true

console.log(!!null);
// false
```

## **5. Short-Circuit Evaluation**

Short-circuit evaluation means JavaScript evaluates an expression from left to right and stops as soon as the result is determined.

This is an important senior-level interview topic.

### **A. AND (**`&&`**) short-circuiting**

If the first operand is falsy, JavaScript does not evaluate the second operand.

```js
const result = false && console.log("Hello");

console.log(result);
// false
```

The `console.log()` never executes.

### **B. OR (**`||`**) short-circuiting**

If the first operand is truthy, JavaScript does not evaluate the second operand.

```js
const result = true || console.log("Hello");

console.log(result);
// true
```

The `console.log()` never executes.

### **C. Practical example: Conditional function execution**

```js
const isAuthenticated = true;

function loadDashboard() {
  console.log("Dashboard loaded");
}

isAuthenticated && loadDashboard();
```

Output:

```text
Dashboard loaded
```

### **D. Short-circuiting with function calls**

```js
function first() {
  console.log("First");
  return false;
}

function second() {
  console.log("Second");
  return true;
}

console.log(first() && second());
```

Output:

```text
First
false
```

The second function is never executed.

**Interview takeaway:** Short-circuit operators do not necessarily return Boolean values. They return one of their operands.

## **6. Nullish Coalescing Operator (**`??`**)**

The nullish coalescing operator returns the right-hand operand only when the left-hand operand is `null` or `undefined`.

It was introduced in ECMAScript 2020.

### **Syntax**

```js
const result = value ?? defaultValue;
```

### **Example**

```js
const userName = null;

const result = userName ?? "Guest";

console.log(result);
// Guest
```

### **Difference between **`||`** and **`??`

This is one of the most important JavaScript interview questions.

\| Value | `value || "Default"` | `value ?? "Default"` |\
\|---|---|---|\
\| `null` | Default | Default |\
\| `undefined` | Default | Default |\
\| `0` | Default | 0 |\
\| `false` | Default | false |\
\| `""` | Default | `""` |\
\| `"John"` | John | John |

### **Example: Banking application**

Suppose an API returns an account balance of zero.

```js
const balance = 0;

const result1 = balance || 100;
const result2 = balance ?? 100;

console.log(result1);
// 100

console.log(result2);
// 0
```

For a banking application, replacing a valid zero balance with a default value would be incorrect.

Therefore, `??` is preferable when zero is a valid value.

### **Nullish assignment (**`??=`**)**

Assigns a fallback value only when the variable is nullish.

```js
let userName = null;

userName ??= "Guest";

console.log(userName);
// Guest
```

Compare:

```js
let count = 0;

count ||= 10;
console.log(count);
// 10

let quantity = 0;

quantity ??= 10;
console.log(quantity);
// 0
```

## **7. Optional Chaining Operator (**`?.`**)**

Optional chaining safely accesses nested object properties without throwing an error when an intermediate value is `null` or `undefined`.

It was introduced in ECMAScript 2020.

### **Without optional chaining**

```js
const employee = {
  name: "John"
};

console.log(employee.address.city);
// TypeError
```

The `address` property is undefined, so accessing `.city` throws an error.

### **With optional chaining**

```js
const employee = {
  name: "John"
};

console.log(employee.address?.city);
// undefined
```

### **A. Nested object properties**

```js
const employee = {
  name: "John",
  address: {
    city: "Pune"
  }
};

console.log(employee.address?.city);
// Pune

console.log(employee.company?.name);
// undefined
```

### **B. Optional function calls**

```js
const employee = {
  name: "John"
};

employee.getDetails?.();
// undefined
```

If the property exists but is not callable, optional chaining does not suppress the resulting TypeError.

### **C. Optional array access**

```js
const employees = [
  { name: "John" },
  { name: "Mike" }
];

console.log(employees?.[0]?.name);
// John

console.log(employees?.[5]?.name);
// undefined
```

### **D. Optional chaining with function callbacks**

```jsx
function Employee({ onSave }) {
  const handleSave = () => {
    onSave?.();
  };

  return (
    <button onClick={handleSave}>
      Save
    </button>
  );
}
```

If `onSave` is undefined or null, the application does not throw an error.

### **E. Optional chaining limitations**

You cannot use optional chaining on the left side of an assignment.

```text
employee?.name = "John";
// SyntaxError
```

You also cannot use it on an undeclared root variable.

```js
console.log(employeeDetails?.name);
// ReferenceError if employeeDetails is undeclared
```

Optional chaining protects against nullish values, not undeclared identifiers.

## **8. Bitwise Operators**

Bitwise operators perform operations on the binary representation of numbers.

For ordinary `Number` operands, JavaScript converts them to 32-bit integers for bitwise operations.

| Operator | Name                         | Example   |
| -------- | ---------------------------- | --------- |
| `&`      | AND                          | `5 & 1`   |
| `\\|`    | OR                           | `5 \\| 1` |
| `^`      | XOR                          | `5 ^ 1`   |
| `~`      | NOT                          | `~5`      |
| `<<`     | Left shift                   | `5 << 1`  |
| `>>`     | Sign-propagating right shift | `5 >> 1`  |
| `>>>`    | Zero-fill right shift        | `5 >>> 1` |

### **A. Bitwise AND (**`&`**)**

Returns 1 only when both corresponding bits are 1.

```js
console.log(5 & 3);
// 1
```

Binary representation:

```text
5 = 0101
3 = 0011
---------
    0001 = 1
```

### **B. Bitwise OR (**`|`**)**

Returns 1 when at least one corresponding bit is 1.

```js
console.log(5 | 3);
// 7
```

```text
5 = 0101
3 = 0011
---------
    0111 = 7
```

### **C. Bitwise XOR (**`^`**)**

Returns 1 when the corresponding bits are different.

```js
console.log(5 ^ 3);
// 6
```

```text
5 = 0101
3 = 0011
---------
    0110 = 6
```

### **D. Bitwise NOT (**`~`**)**

Inverts all 32 bits.

```js
console.log(~5);
// -6
```

For 32-bit signed integers, the relationship is:

```text
~x === -(x + 1);
```

### **E. Left shift (**`<<`**)**

Shifts bits to the left.

```js
console.log(5 << 1);
// 10
```

```text
5  = 0101
10 = 1010
```

### **F. Right shift (**`>>`**)**

Shifts bits to the right while preserving the sign bit.

```js
console.log(8 >> 1);
// 4
```

### **G. Zero-fill right shift (**`>>>`**)**

Shifts bits right and fills the leftmost bits with zero.

```js
console.log(8 >>> 1);
// 4
```

Unlike `>>`, it always produces an unsigned 32-bit result represented as a Number.

### **H. Real-world use case: Permissions**

Bitwise operators can represent multiple permissions using flags.

```js
const READ = 1;    // 001
const WRITE = 2;   // 010
const DELETE = 4;  // 100

const userPermissions = READ | WRITE;

console.log(userPermissions);
// 3
```

Check whether the user has permission:

```js
const canRead = (userPermissions & READ) !== 0;
const canWrite = (userPermissions & WRITE) !== 0;
const canDelete = (userPermissions & DELETE) !== 0;

console.log(canRead);   // true
console.log(canWrite);  // true
console.log(canDelete); // false
```

**Important:** JavaScript BigInt also supports bitwise operators, except unsigned right shift (`>>>`). Number bitwise operations use 32-bit conversion, which can produce unexpected results for large numbers.

## **9. Ternary Operator (**`?:`**)**

The ternary operator is a conditional operator that evaluates a condition and returns one of two expressions.

### **Syntax**

```text
condition ? expressionIfTrue : expressionIfFalse;
```

### **Example**

```js
const age = 25;

const result = age >= 18
  ? "Adult"
  : "Minor";

console.log(result);
// Adult
```

### **React example**

```js
function LoginStatus({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn
        ? <h2>Welcome Back</h2>
        : <h2>Please Login</h2>
      }
    </div>
  );
}
```

### **Nested ternary**

```js
const marks = 85;

const result = marks >= 90
  ? "Excellent"
  : marks >= 60
    ? "Pass"
    : "Fail";

console.log(result);
// Pass
```

Avoid deeply nested ternaries in production because they reduce readability. Prefer `if/else` or a lookup object for complex conditions.

## **10. Relational and Other Important Operators**

Some additional operators are especially useful in interviews.

### **A. **`in`** operator**

Checks whether a property exists in an object or its prototype chain.

```js
const employee = {
  name: "John",
  age: 30
};

console.log("name" in employee);
// true

console.log("salary" in employee);
// false
```

It checks property existence, not whether the value is defined.

```js
const user = {
  name: undefined
};

console.log("name" in user);
// true
```

### **B. **`instanceof`

Checks whether an object's prototype chain contains the prototype of a constructor.

```js
const numbers = [];

console.log(numbers instanceof Array);
// true

console.log(numbers instanceof Object);
// true
```

### **C. **`typeof`

Returns a string identifying the type of a value.

```js
console.log(typeof "hello");     // "string"
console.log(typeof 100);         // "number"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);  // "undefined"
console.log(typeof {});          // "object"
console.log(typeof null);        // "object"
console.log(typeof (() => {}));  // "function"
```

### **D. **`delete`

Deletes an object's own configurable property.

```js
const employee = {
  name: "John",
  age: 30
};

delete employee.age;

console.log(employee);
// { name: "John" }
```

It does not directly delete a variable binding.

### **E. **`??`** and **`?.`** together**

```js
const employee = {
  name: "John"
};

const city = employee.address?.city ?? "Unknown";

console.log(city);
// Unknown
```

This is a common production pattern for safely accessing optional API data and providing fallback values.

