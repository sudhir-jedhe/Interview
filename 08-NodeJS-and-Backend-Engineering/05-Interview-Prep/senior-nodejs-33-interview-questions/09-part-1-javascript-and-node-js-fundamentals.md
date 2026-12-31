# **Part 1: JavaScript and Node.js Fundamentals**

## **1. What is a First-Class Function in JavaScript?**

<details><summary>Show Answer</summary>


In JavaScript, functions are called **first-class citizens** because they can be treated like any other value.

A function can be:

1. Assigned to a variable.
2. Passed as an argument to another function.
3. Returned from another function.
4. Stored inside an object or array.


</details>

### **Example 1: Assigning a function to a variable**

```javascript
const greet = function () {
  return "Hello Node.js";
};

console.log(greet());
```

Output:

```plaintext
Hello Node.js
```

### **Example 2: Passing a function as an argument**

```javascript
function calculate(a, b, operation) {
  return operation(a, b);
}

function add(x, y) {
  return x + y;
}

console.log(calculate(10, 20, add));
```

Output:

```plaintext
30
```

Here, `add` is passed as an argument to `calculate`.

### **Example 3: Returning a function**

```javascript
function multiplyBy(factor) {
  return function (number) {
    return number * factor;
  };
}

const multiplyByTwo = multiplyBy(2);

console.log(multiplyByTwo(10));
```

Output:

```plaintext
20
```

### **Real-world example: Callback functions**

```javascript
function fetchUser(callback) {
  setTimeout(() => {
    callback({
      id: 1,
      name: "John"
    });
  }, 1000);
}

fetchUser((user) => {
  console.log(user);
});
```

The callback function is passed as an argument.

### **Senior-level follow-up: What is the difference between first-class functions and higher-order functions?**

| First-class functions                        | Higher-order functions                                             |
| -------------------------------------------- | ------------------------------------------------------------------ |
| Functions can be treated as values.          | Functions accept other functions as arguments or return functions. |
| This is a language capability.               | This is a programming pattern enabled by first-class functions.    |
| Example: assigning a function to a variable. | Example: `map()`, `filter()`, `reduce()`.                          |

**Interview answer:** JavaScript supports first-class functions, which means functions can be assigned to variables, passed as arguments and returned from other functions. This enables callbacks, closures, higher-order functions and functional programming patterns.

## **2. What tools can be used to assure consistent code style?**

<details><summary>Show Answer</summary>


In a Node.js project, I use tools such as ESLint, Prettier and EditorConfig to maintain consistent code quality and formatting across the development team.


</details>

### **1. ESLint**

ESLint identifies potential problems and enforces coding rules.

Install:

```bash
npm install --save-dev eslint
```

Example configuration, `eslint.config.js`:

```javascript
const js = require("@eslint/js");

module.exports = [
  js.configs.recommended,
  {
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "single"],
      eqeqeq: "error",
      "no-unused-vars": "warn"
    }
  }
];
```

Example:

```javascript
const name = "John"

if (name == "John") {
  console.log(name)
}
```

ESLint can identify missing semicolons, inconsistent quotes and loose equality.

### **2. Prettier**

Prettier automatically formats code.

Install:

```bash
npm install --save-dev prettier
```

Run:

```bash
npx prettier --write .
```

Example:

Before:

```javascript
const user={name:"John",age:30}
```

After:

```javascript
const user = {
  name: "John",
  age: 30
};
```

### **3. EditorConfig**

EditorConfig helps maintain consistent editor settings across developers.

Example `.editorconfig`:

```ini
root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
end_of_line = lf
insert_final_newline = true
```

### **4. Husky and lint-staged**

Husky allows Git hooks to run checks before commits.

Install:

```bash
npm install --save-dev husky lint-staged
```

Example `package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write ."
  },
  "lint-staged": {
    "*.{js,ts,jsx,tsx}": [
      "eslint --fix",
      "prettier --write"
    ]
  }
}
```

Configure a pre-commit hook:

```bash
npx husky init
```

Set `.husky/pre-commit` to:

```bash
npx lint-staged
```

### **Real-world scenario**

Suppose eight developers are working on the same Node.js project. Without common rules, developers may use different indentation, naming conventions and formatting.

I would configure:

- ESLint for code-quality rules.
- Prettier for formatting.
- Husky for local Git hooks.
- CI checks to ensure developers cannot merge code that fails required quality checks.

**Senior-level point:** Git hooks can be bypassed. Therefore, branch protection and required CI status checks are necessary to enforce quality at the repository level.

## **3. What is the purpose of **`module.exports`**?**

<details><summary>Show Answer</summary>


`module.exports` is used in the CommonJS module system to expose functions, objects, classes or values from one Node.js file so they can be imported by another file using `require()`.


</details>

### **Example**

**math.js**

```javascript
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

module.exports = {
  add,
  subtract
};
```

**app.js**

```javascript
const math = require("./math");

console.log(math.add(10, 20));
console.log(math.subtract(20, 10));
```

Output:

```plaintext
30
10
```

### **Exporting a single function**

**greet.js**

```javascript
function greet(name) {
  return `Hello ${name}`;
}

module.exports = greet;
```

**app.js**

```javascript
const greet = require("./greet");

console.log(greet("John"));
```

### **Difference between **`module.exports`** and **`exports`

This is a frequently asked interview question.

```javascript
exports.add = function (a, b) {
  return a + b;
};
```

This works because `exports` initially references the same object as `module.exports`.

But consider:

```javascript
exports = function () {
  console.log("Hello");
};
```

This does not replace the exported value. It only reassigns the local `exports` variable.

Correct:

```javascript
module.exports = function () {
  console.log("Hello");
};
```

### **How does **`require()`** work?**

At a high level, CommonJS modules are loaded, wrapped in a function, executed and cached.

The wrapper provides variables such as:

```javascript
(function (
  exports,
  require,
  module,
  __filename,
  __dirname
) {
  // Module code
});
```

**Senior-level follow-up:** Does Node.js execute a required module every time `require()` is called?

Generally, no. CommonJS modules are cached after their first successful load, so subsequent `require()` calls resolving to the same module usually return the cached exports.

## **4. List down the two arguments that **`async.queue()`** takes as input.**

<details><summary>Show Answer</summary>


The `async.queue()` function from the `async` npm package takes two main arguments:

1. `worker`: The function that processes each task.
2. `concurrency`: The maximum number of tasks processed simultaneously.


</details>

### **Syntax**

```javascript
async.queue(worker, concurrency);
```

### **Example**

Install:

```bash
npm install async
```

```javascript
const async = require("async");

const queue = async.queue(
  async (task) => {
    console.log("Processing:", task.name);

    await new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });

    console.log("Completed:", task.name);
  },
  2
);

queue.push({ name: "Task 1" });
queue.push({ name: "Task 2" });
queue.push({ name: "Task 3" });
queue.push({ name: "Task 4" });

queue.drain(() => {
  console.log("All tasks completed");
});
```

### **How does concurrency work?**

**Concurrency = 2**

**Worker 1**

Task 1

**Worker 2**

Task 2

**Waiting queue**

Task 3 → Task 4

When either worker finishes, the next queued task can start.

### **Real-world scenario**

Suppose a banking application needs to send 1,000 email notifications.

Sending all emails simultaneously may overload the email provider or exceed its rate limits.

Using a queue with concurrency 10 ensures no more than 10 tasks are processed simultaneously by that queue.

### **Senior-level point**

Concurrency limits do not automatically limit the queue size. For production workloads, also consider:

- Maximum queue length
- Retry strategy
- Error handling
- Timeouts
- Rate limits
- Monitoring queue depth

