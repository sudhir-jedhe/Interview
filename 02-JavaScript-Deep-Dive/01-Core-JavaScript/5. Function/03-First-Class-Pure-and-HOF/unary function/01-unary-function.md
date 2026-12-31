Unary functions are a fundamental concept in programming where a function accepts exactly one argument. They are commonly used for simplifying operations and making code more readable. Here's a breakdown of the provided example:

### **Example of a Unary Function**

```javascript
const unaryFunction = (a) => console.log(a + 10); 
```

### **Explanation**

1. **Input**:
   - The function takes a single parameter `a`.

2. **Processing**:
   - It adds `10` to the value of `a`.

3. **Output**:
   - The result is printed to the console.

4. **Example Usage**:

   ```javascript
   unaryFunction(5); // Output: 15
   unaryFunction(20); // Output: 30
   ```

---

### **Why Unary Functions Are Useful**

1. **Functional Programming**:
   Unary functions simplify transformations in functional programming, where operations like `map`, `filter`, and `reduce` often rely on single-argument functions.

2. **Partial Application**:
   Unary functions can be easily used with partial application or currying.

3. **Higher-Order Functions**:
   Many higher-order functions, such as those that accept callbacks, prefer unary functions for simplicity.

---

### **Using Unary Functions with Arrays**

A unary function is particularly useful with methods like `map`.

```javascript
const numbers = [1, 2, 3, 4];
const addTen = (a) => a + 10;

const updatedNumbers = numbers.map(addTen); 
console.log(updatedNumbers); // Output: [11, 12, 13, 14]
```

### **Conclusion**

Unary functions are a simple yet powerful concept in JavaScript, widely used in both functional and procedural paradigms. Their concise nature makes them ideal for operations where only a single input is required.

# Unary Function in JavaScript

A **Unary Function** is a function that accepts **exactly one argument**.

```text
Unary Function = 1 Parameter
Binary Function = 2 Parameters
Ternary Function = 3 Parameters
```

Unary functions are a common topic alongside higher-order functions, callbacks, closures, and functional programming in JavaScript interviews. [\[UI_Intervi..._Questions \| Word\]](https://persistentsystems.sharepoint.com/sites/interviewquestions/_layouts/15/Doc.aspx?sourcedoc=%7B5A47BCB6-A3FC-4EAF-A505-7DD1A0BF3308%7D&file=UI_Interview_Questions.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

***

# Basic Example

```javascript
function square(num) {
  return num * num;
}

console.log(square(5));
```

Output:

```text
25
```

Here:

```javascript
square(num)
```

takes only one parameter.

✅ Unary Function

***

# Arrow Function Example

```javascript
const double =
  num => num * 2;

console.log(double(10));
```

Output:

```text
20
```

***

# Unary vs Binary vs Ternary

## Unary

```javascript
const square =
  n => n * n;
```

Accepts:

```text
1 argument
```

***

## Binary

```javascript
const add =
  (a, b) => a + b;
```

Accepts:

```text
2 arguments
```

***

## Ternary

```javascript
const total =
  (a, b, c) =>
    a + b + c;
```

Accepts:

```text
3 arguments
```

***

# Why Unary Functions Matter?

They are heavily used in:

```text
✅ Functional Programming
✅ map()
✅ filter()
✅ reduce()
✅ Currying
✅ React Event Handling
```

***

# Real JavaScript Examples

## map()

```javascript
const numbers =
  [1,2,3,4];

const squared =
  numbers.map(
    num => num * num
  );
```

Callback:

```javascript
num => num * num
```

is a unary function.

***

## filter()

```javascript
const numbers =
  [1,2,3,4];

const even =
  numbers.filter(
    num => num % 2 === 0
  );
```

Unary function:

```javascript
num => num % 2 === 0
```

***

# Currying Example

```javascript
const multiply =
  x =>
    y =>
      x * y;
```

Each function:

```javascript
x => ...
```

is unary.

```javascript
y => ...
```

is unary.

Usage:

```javascript
multiply(2)(5);
```

Output:

```text
10
```

***

# React Example

## Event Handler

```jsx
function App() {

  const handleSelect =
    id => {

      console.log(id);

    };

  return (
    <button
      onClick={() =>
        handleSelect(101)
      }
    >
      Select
    </button>
  );
}
```

Unary function:

```javascript
id => { ... }
```

Receives one argument.

***

# Interview Questions

### What is a Unary Function?

A function that accepts exactly one argument.

```javascript
const square =
  x => x * x;
```

***

### Difference Between Unary Function and Unary Operator?

### Unary Function

```javascript
const square =
  x => x * x;
```

Receives:

```text
One Parameter
```

***

### Unary Operator

```javascript
const num = -"10";
```

Acts on:

```text
One Operand
```

***

### Why Are Unary Functions Important?

Because they are widely used in:

```text
map()
filter()
currying
function composition
functional programming
React callbacks
```

***

# Senior React Interview Answer

> A unary function is a function that accepts exactly one argument. Unary functions are fundamental to functional programming and are commonly used with array methods such as `map`, `filter`, and `reduce`, as well as in currying and function composition patterns. For example, `const square = x => x * x` is a unary function because it receives only one input. In React, unary functions frequently appear in callbacks, event handlers, selectors, and utility functions. [\[UI_Intervi..._Questions \| Word\]](https://persistentsystems.sharepoint.com/sites/interviewquestions/_layouts/15/Doc.aspx?sourcedoc=%7B5A47BCB6-A3FC-4EAF-A505-7DD1A0BF3308%7D&file=UI_Interview_Questions.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

*******************

# **Unary Function in JavaScript – Complete Interview Explanation**

Your notes are correct overall. Let's consolidate them and cover a few important JavaScript interview traps, especially the difference between **parameters, arguments, function arity, and callback functions**.

## **1. What is a unary function?**

A **unary function** is a function designed to accept exactly one argument.

The word *unary* means one.

```javascript
function square(number) {
  return number * number;
}

console.log(square(5)); // 25
```

Here:

- Function name: `square`
- Parameter: `number`
- Argument: `5`
- Number of parameters: 1

Therefore, `square` is a unary function.

### **Unary vs binary vs ternary**

| Function type | Number of arguments | Example            |
| ------------- | ------------------- | ------------------ |
| Unary         | 1                   | `square(5)`        |
| Binary        | 2                   | `add(5, 10)`       |
| Ternary       | 3                   | `total(5, 10, 15)` |
| Nullary       | 0                   | `getMessage()`     |

Examples:

```javascript
// Unary
const double = (a) => a * 2;

// Binary
const add = (a, b) => a + b;

// Ternary
const sum = (a, b, c) => a + b + c;

// Nullary
const getMessage = () => "Hello";
```

## **2. Real-world unary function examples**

### **Example 1: Calculate discount**

```javascript
function calculateDiscount(price) {
  return price * 0.10;
}

console.log(calculateDiscount(1000)); // 100
```

### **Example 2: Convert to uppercase**

```javascript
function toUpperCase(value) {
  return value.toUpperCase();
}

console.log(toUpperCase("react")); // REACT
```

### **Example 3: Check whether a number is even**

```javascript
function isEven(number) {
  return number % 2 === 0;
}

console.log(isEven(10)); // true
```

All three functions accept one argument.

## **3. Unary functions with JavaScript array methods**

This is one of the most important practical applications.

### **A. **`map()`

`map()` transforms every array element.

```javascript
const numbers = [1, 2, 3, 4];

const result = numbers.map((number) => number * 2);

console.log(result);
// [2, 4, 6, 8]
```

The callback can be written as a separate unary function:

```javascript
function double(number) {
  return number * 2;
}

const result = numbers.map(double);
```

### **B. **`filter()`

`filter()` selects elements that satisfy a condition.

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

function isEven(number) {
  return number % 2 === 0;
}

const result = numbers.filter(isEven);

console.log(result);
// [2, 4, 6]
```

### **C. **`reduce()`

This is an important distinction.

`reduce()` normally supplies four arguments to its callback:

1. Accumulator
2. Current element
3. Current index
4. Original array

Example:

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce((sum, number) => {
  return sum + number;
}, 0);

console.log(total); // 60
```

The callback here is binary because it declares two parameters.

However, you can write a unary callback if you only need one argument:

```javascript
const numbers = [10, 20, 30];

const result = numbers.reduce((sum) => sum + 5, 0);

console.log(result); // 15
```

**Important interview point:** Array methods can supply multiple arguments to callbacks. A callback does not have to declare or use all of them.

## **4. Important JavaScript interview trap: **`map(parseInt)`

Consider this code:

```javascript
const numbers = ["10", "10", "10"];

const result = numbers.map(parseInt);

console.log(result);
```

Output:

```javascript
[10, NaN, 2]
```

Why?

Because `map()` passes three arguments to its callback:

```javascript
parseInt(element, index, array);
```

And `parseInt()` interprets its second argument as the radix.

The calls effectively become:

```javascript
parseInt("10", 0); // 10
parseInt("10", 1); // NaN
parseInt("10", 2); // 2
```

### **Correct approach**

Use a unary wrapper:

```javascript
const numbers = ["10", "10", "10"];

const result = numbers.map((value) => parseInt(value, 10));

console.log(result);
// [10, 10, 10]
```

This is an excellent example of why unary wrappers are useful when passing functions to higher-order functions.

## **5. Unary function and currying**

Currying transforms a function that accepts multiple arguments into a sequence of functions that each accept one argument.

### **Normal binary function**

```javascript
function multiply(a, b) {
  return a * b;
}

console.log(multiply(2, 5)); // 10
```

### **Curried version**

```javascript
function multiply(a) {
  return function (b) {
    return a * b;
  };
}

console.log(multiply(2)(5)); // 10
```

Arrow function version:

```javascript
const multiply = (a) => (b) => a * b;

console.log(multiply(2)(5)); // 10
```

Each returned function is unary:

- First function accepts `a`.
- Second function accepts `b`.

### **Practical use case: Tax calculation**

```javascript
const calculateTax = (rate) => (amount) => {
  return amount * rate;
};

const calculateGST = calculateTax(0.18);

console.log(calculateGST(1000)); // 180
console.log(calculateGST(2000)); // 360
```

Here, we create a reusable tax calculator by fixing the tax rate.

## **6. Unary function vs unary operator**

These are different concepts.

### **Unary function**

A function accepting one argument:

```javascript
function square(number) {
  return number * number;
}

square(5);
```

### **Unary operator**

An operator that operates on one operand:

```javascript
const number = 10;

console.log(-number);   // -10
console.log(+number);   // 10
console.log(!true);     // false
console.log(typeof 10); // "number"
```

| Unary function               | Unary operator               |
| ---------------------------- | ---------------------------- |
| A function concept           | An operator concept          |
| Accepts one argument         | Operates on one operand      |
| Example: `square(5)`         | Example: `-number`           |
| Defined by function behavior | Defined by JavaScript syntax |

## **7. Important distinction: Parameters vs arguments vs **`.length`

JavaScript has an interesting feature:

A function can declare one parameter but receive multiple arguments.

```javascript
function greet(name) {
  console.log(name);
}

greet("John", "David", "Alex");
```

Output:

```plaintext
John
```

The function declares one parameter, but receives three arguments.

You can inspect them using `arguments` in a traditional function:

```javascript
function greet(name) {
  console.log(arguments.length);
  console.log(name);
}

greet("John", "David", "Alex");
```

Output:

```plaintext
3
John
```

You can also check the declared parameter count using `.length`:

```javascript
function square(number) {
  return number * number;
}

console.log(square.length); // 1
```

**Senior-level distinction:**

- Parameter count: Number of parameters declared by the function.
- Argument count: Number of values passed when calling it.
- `function.length`: Number of formal parameters before the first default parameter.

For example:

```javascript
function example(a, b = 10, c) {}

console.log(example.length); // 1
```

A function with rest parameters also has interesting behavior:

```javascript
function example(a, ...rest) {}

console.log(example.length); // 1
```

## **8. Unary functions in React**

Unary functions are frequently used as React callbacks.

### **Example 1: Event handler**

```javascript
function App() {
  const handleSelect = (id) => {
    console.log("Selected ID:", id);
  };

  return (
    <button onClick={() => handleSelect(101)}>
      Select User
    </button>
  );
}
```

`handleSelect` is unary because it accepts one parameter: `id`.

The inline arrow function also accepts one parameter only if one is declared; here it is a nullary function.

### **Example 2: Product filtering**

```javascript
function ProductList({ products }) {
  const isAvailable = (product) => product.stock > 0;

  const availableProducts = products.filter(isAvailable);

  return (
    <ul>
      {availableProducts.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

The `isAvailable` callback is unary.

### **Example 3: Passing a unary function to **`map()`

```javascript
function UserList({ users }) {
  const getUserName = (user) => user.name;

  const names = users.map(getUserName);

  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
```

## **9. Advanced concept: Function arity and JavaScript flexibility**

JavaScript does not strictly enforce the number of arguments.

```javascript
function add(a, b) {
  return a + b;
}

console.log(add(10));       // NaN
console.log(add(10, 20));   // 30
console.log(add(10, 20, 30)); // 30
```

Why?

- Missing arguments become `undefined`.
- Extra arguments are ignored unless accessed through `arguments` or rest parameters.

This means a function can be designed to accept one argument, but JavaScript does not prevent callers from passing more.

Also, technically, JavaScript functions can have optional parameters, default parameters, and rest parameters. Therefore, when discussing unary functions, focus on the function's intended arity or the number of parameters it uses.

## **10. Senior-level interview questions**

**Q1. What is a unary function?**

A function that accepts one argument. Example: `const double = x => x * 2`.

**Q2. Is **`map()`** a unary function?**

No. `map()` is an array method that accepts a callback and optionally a `thisArg`. Its callback receives up to three arguments.

**Q3. Is this callback unary?**

```javascript
numbers.map((value) => value * 2);
```

Yes. It declares one parameter.

**Q4. Why is **`map(parseInt)`** problematic?**

Because `map()` passes the array index as the second argument, and `parseInt()` interprets it as the radix.

**Q5. Can a unary function receive multiple arguments in JavaScript?**

Yes. JavaScript permits extra arguments, but a unary function is designed to use one argument.

**Q6. Is a curried function unary?**

A curried function is generally a sequence of unary functions, where each function accepts one argument.

**Q7. What is the difference between unary and binary functions?**

Unary functions accept one argument; binary functions accept two.

**Q8. What is function arity?**

Arity refers to the number of arguments a function is designed to accept. In JavaScript, `function.length` gives the number of formal parameters before the first default parameter.

## **11. Practice exercises**

Try these senior JavaScript interview questions.

**Coding practice**

5 exercises

**1. Create a unary function that converts a string into uppercase.**

**HINT**

Use a single parameter and toUpperCase().

<details><summary>Show Solution</summary>


const toUpper = (value) => value.toUpperCase();\
\
console.log(toUpper('react')); // REACT

Hide solution


</details>

**2. Create a unary function that checks whether a number is positive.**

**HINT**

Use one parameter and a comparison operator.

<details><summary>Show Solution</summary>


const isPositive = (number) => number > 0;\
\
console.log(isPositive(10)); // true

Hide solution


</details>

**3. Why does this produce unexpected output?**

**HINT**

Think about the arguments supplied by map() and the second parameter of parseInt().

<details><summary>Show Solution</summary>


const values = ['10', '10', '10'];\
const result = values.map(value => parseInt(value, 10));\
\
console.log(result); // [10, 10, 10]

Hide solution


</details>

**4. Convert this binary function into curried unary functions.**

**HINT**

Return another function from the first function.

<details><summary>Show Solution</summary>


const add = (a) => (b) => a + b;\
\
console.log(add(10)(20)); // 30

Hide solution


</details>

**5. Create a unary callback to extract product names using map().**

**HINT**

Accept one product object and return its name.

<details><summary>Show Solution</summary>


const getName = (product) => product.name;\
\
const products = [{ name: 'Laptop' }, { name: 'Mobile' }];\
console.log(products.map(getName)); // ['Laptop', 'Mobile']

Hide solution


</details>

## **12. Best senior interview answer**

> A unary function is a function designed to accept exactly one argument. It is widely used in functional programming, higher-order functions, array transformations, currying, and function composition. In JavaScript, unary functions are commonly passed as callbacks to methods such as `map()` and `filter()`. For example, `const square = number => number * number` is a unary function. One important consideration is that JavaScript array methods can pass multiple arguments to callbacks, so unary wrappers are useful when the called function expects a different argument signature.

**Remember:** Unary means one input, binary means two, and ternary means three. The most practical interview example is `map(parseInt)` and why wrapping `parseInt` in a unary callback fixes its unexpected behavior.
