***JavaScript Control Flow.md***

**JavaScript Control Flow** refers to the order in which statements are executed in a script. By default, code executes sequentially from top to bottom. Control flow statements interrupt or direct this path based on logic, conditions, or repetitive tasks.

Here is a comprehensive breakdown of the core control flow mechanisms in JavaScript.

---

## 1. Conditional Statements (Decision Making)

Conditional statements execute specific code blocks only if a designated condition evaluates to `true` (or a *truthy* value).

### `if`, `else if`, `else`

Used to execute different blocks based on boolean conditions.

```javascript
const score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B"); // Executed
} else {
  console.log("Grade: C");
}

```

### Ternary Operator (`condition ? exprIfTrue : exprIfFalse`)

A concise alternative to single `if...else` statements for assigning values or evaluating expressions.

```javascript
const age = 20;
const status = age >= 18 ? "Adult" : "Minor"; // "Adult"

```

### `switch` Statement

Evaluates an expression against multiple potential `case` matches using strict equality (`===`).

```javascript
const day = "MONDAY";

switch (day) {
  case "MONDAY":
    console.log("Start of the work week.");
    break; // Prevents fall-through to the next case
  case "FRIDAY":
    console.log("Weekend is close.");
    break;
  default:
    console.log("Mid-week day.");
}

```

---

## 2. Iteration & Loops (Repetition)

Loops repeatedly execute a block of code as long as a condition holds true or until an iterable is fully processed.

### Standard Loops (`for`, `while`, `do...while`)

```javascript
// Standard 'for' loop - best for indexed iteration with known bounds
for (let i = 0; i < 3; i++) {
  console.log(`Index: ${i}`);
}

// 'while' loop - evaluates condition BEFORE executing body
let count = 0;
while (count < 3) {
  console.log(`Count: ${count}`);
  count++;
}

// 'do...while' loop - executes body AT LEAST ONCE before testing condition
let num = 5;
do {
  console.log(`Num: ${num}`); // Runs once even though num >= 3
  num++;
} while (num < 3);

```

### Modern Iteration Loops (`for...of`, `for...in`)

```javascript
// 'for...of' - Iterates over VALUES of an iterable (Arrays, Strings, Sets, Maps)
const colors = ["red", "green", "blue"];
for (const color of colors) {
  console.log(color);
}

// 'for...in' - Iterates over ENUMERABLE PROPERTY KEYS of an object
const user = { name: "Alice", role: "Admin" };
for (const key in user) {
  console.log(`${key}: ${user[key]}`);
}

```

---

## 3. Loop Flow Interruptions (`break`, `continue`, Labels)

You can alter normal loop execution using flow statements:

* **`break`**: Exits the loop or `switch` immediately.
* **`continue`**: Skips the rest of the current iteration and jumps to the next turn.
* **Labeled Statements**: Allows a `break` or `continue` to target an outer parent loop rather than just the innermost loop.

```javascript
outerLoop: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (i === 2 && j === 2) {
      break outerLoop; // Halts BOTH loops immediately
    }
    console.log(`i=${i}, j=${j}`);
  }
}

```

---

## 4. Exceptional Control Flow (`try...catch...finally`)

Exception handling routes execution to an error-handling block whenever a runtime error is thrown or explicitly raised via `throw`.

```javascript
function parseData(jsonString) {
  try {
    const data = JSON.parse(jsonString); // May throw SyntaxError
    return data;
  } catch (error) {
    console.error("Failed to parse JSON:", error.message);
    return null; // Graceful fallback
  } finally {
    console.log("Parsing attempt completed."); // ALWAYS runs regardless of success or failure
  }
}

```

---

## 5. Asynchronous Control Flow

JavaScript executes on a single thread. Asynchronous control flow mechanisms handle non-blocking operations like network requests or timers without freezing the main execution path.

### Promises & `async/await`

`async/await` simplifies asynchronous control flow by making asynchronous operations read sequentially, similar to synchronous code.

```javascript
async function fetchUserData(userId) {
  try {
    const response = await fetch(`https://api.example.com/users/${userId}`);
    if (!response.ok) throw new Error("User not found");
    
    const user = await response.json();
    return user;
  } catch (err) {
    console.error("Async error caught:", err);
  }
}

```

### Asynchronous Iteration (`for await...of`)

Used to consume streams, paginated endpoints, or `async generator` functions sequentially.

```javascript
async function processStream(asyncIterable) {
  for await (const chunk of asyncIterable) {
    console.log("Received chunk:", chunk);
  }
}

```

---

## Control Flow Comparison Summary

| Control Mechanism   | Trigger / Evaluation                  | Primary Use Case                                                 |
| ------------------- | ------------------------------------- | ---------------------------------------------------------------- |
| **`if...else`**     | Boolean expression evaluation         | Branching based on dynamic conditions.                           |
| **`switch`**        | Value matching (`===`)                | Evaluating a single variable against multiple discrete options.  |
| **`for` / `while**` | Condition state                       | Executing code blocks repeatedly until a condition changes.      |
| **`for...of`**      | Iterable protocol (`Symbol.iterator`) | Traversing arrays, strings, sets, and maps safely.               |
| **`try...catch`**   | Exceptions / Errors                   | Guarding against runtime crashes and handling failure states.    |
| **`async / await`** | Promise resolution state              | Managing sequential asynchronous tasks without nested callbacks. |

******************

# **JavaScript Control Flow – Complete Explanation for Senior Developer Interviews**

Your notes cover the major JavaScript control flow mechanisms. Let's understand each one with practical examples, execution behavior, common mistakes, and senior-level interview scenarios.

## **1. What is control flow in JavaScript?**

**Control flow** determines the order in which JavaScript statements execute.

By default, JavaScript executes statements sequentially, from top to bottom. Control flow statements change this execution order based on conditions, loops, exceptions, or asynchronous operations.

There are five major categories:

1. Conditional statements – make decisions.
2. Loops – repeat execution.
3. Jump statements – change execution within loops.
4. Exception handling – handle errors.
5. Asynchronous control flow – coordinate asynchronous operations.

Example:

```javascript
console.log("Step 1");

if (true) {
  console.log("Step 2");
}

console.log("Step 3");
```

Output:

```plaintext
Step 1
Step 2
Step 3
```

# **2. Conditional statements**

Conditional statements execute different blocks depending on whether a condition evaluates to truthy or falsy.

## **2.1&#x20;**`if`**,&#x20;**`else if`**, and&#x20;**`else`

Use these when you need to execute different logic based on conditions.

```javascript
const score = 85;

if (score >= 90) {
  console.log("Grade A");
} else if (score >= 80) {
  console.log("Grade B");
} else {
  console.log("Grade C");
}
```

Output:

```plaintext
Grade B
```

**Execution flow:**

* JavaScript checks the first condition.
* If true, it executes that block and skips the remaining branches.
* Otherwise, it checks the next condition.
* If no condition matches, it executes `else`.

### **Real-world React scenario: User permissions**

Imagine a banking application with three user roles.

```javascript
function Dashboard({ role }) {
  if (role === "admin") {
    return <AdminDashboard />;
  }

  if (role === "manager") {
    return <ManagerDashboard />;
  }

  if (role === "customer") {
    return <CustomerDashboard />;
  }

  return <AccessDenied />;
}
```

This is useful when different users should see different application features.

**Senior-level consideration:** Hiding a component is not authorization. The backend must also enforce permissions.

## **2.2 Ternary operator**

The ternary operator is a conditional expression.

Syntax:

```javascript
condition ? expressionIfTrue : expressionIfFalse;
```

Example:

```javascript
const age = 20;

const status = age >= 18 ? "Adult" : "Minor";

console.log(status); // Adult
```

### **Real-world React scenario**

```javascript
function UserProfile({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <Dashboard /> : <Login />}
    </div>
  );
}
```

### **Nested ternary**

```javascript
const score = 85;

const grade =
  score >= 90 ? "A" :
  score >= 80 ? "B" :
  score >= 70 ? "C" : "F";

console.log(grade); // B
```

Nested ternaries are valid, but too many conditions make code difficult to maintain. Prefer `if...else` or a lookup object when the logic becomes complex.

## **2.3&#x20;**`switch`**&#x20;statement**

Use `switch` when comparing one expression against multiple possible values.

```javascript
const paymentStatus = "SUCCESS";

switch (paymentStatus) {
  case "PENDING":
    console.log("Payment processing");
    break;

  case "SUCCESS":
    console.log("Payment completed");
    break;

  case "FAILED":
    console.log("Payment failed");
    break;

  default:
    console.log("Unknown payment status");
}
```

Output:

```plaintext
Payment completed
```

### **Important concepts**

**1. Strict equality**

`switch` uses strict equality (`===`) for matching cases.

```javascript
const value = "10";

switch (value) {
  case 10:
    console.log("Number");
    break;

  case "10":
    console.log("String");
    break;
}
```

Output:

```plaintext
String
```

**2. What happens without&#x20;**`break`**?**

JavaScript continues executing subsequent case blocks. This is called fall-through.

```javascript
const value = 1;

switch (value) {
  case 1:
    console.log("One");

  case 2:
    console.log("Two");

  default:
    console.log("Default");
}
```

Output:

```plaintext
One
Two
Default
```

**3. Intentional fall-through**

You can group multiple cases:

```javascript
const role = "manager";

switch (role) {
  case "admin":
  case "manager":
    console.log("Can access reports");
    break;

  case "customer":
    console.log("Can access own account");
    break;

  default:
    console.log("Access denied");
}
```

# **3. Iteration and loops**

Loops execute a block repeatedly until a condition becomes false or an iterable is exhausted.

## **3.1&#x20;**`for`**&#x20;loop**

Best suited for indexed iteration or when you know the iteration boundaries.

```javascript
for (let i = 0; i < 3; i++) {
  console.log(i);
}
```

Output:

```plaintext
0
1
2
```

Execution has three parts:

| Part           | Purpose     |
| -------------- | ----------- |
| Initialization | `let i = 0` |
| Condition      | `i < 3`     |
| Increment      | `i++`       |

Execution sequence:

1. Initialize `i`.
2. Check condition.
3. Execute loop body if true.
4. Execute increment.
5. Check condition again.
6. Repeat until false.

### **Real-world scenario: Process product records**

```javascript
const products = ["Laptop", "Mobile", "Tablet"];

for (let i = 0; i < products.length; i++) {
  console.log(products[i]);
}
```

## **3.2&#x20;**`while`**&#x20;loop**

A `while` loop checks the condition before executing the body.

```javascript
let count = 0;

while (count < 3) {
  console.log(count);
  count++;
}
```

Output:

```plaintext
0
1
2
```

If the condition is initially false, the body never executes.

```javascript
let count = 5;

while (count < 3) {
  console.log(count);
}

// No output
```

## **3.3&#x20;**`do...while`**&#x20;loop**

A `do...while` loop executes the body at least once because the condition is checked after execution.

```javascript
let count = 5;

do {
  console.log(count);
  count++;
} while (count < 3);
```

Output:

```plaintext
5
```

### **Difference between&#x20;**`while`**&#x20;and&#x20;**`do...while`

| Feature            | `while`                        | `do...while`                                |
| ------------------ | ------------------------------ | ------------------------------------------- |
| Condition checked  | Before execution               | After execution                             |
| Minimum executions | Zero                           | One                                         |
| Best use           | Repeat while condition is true | Execute once, then decide whether to repeat |

# **4.&#x20;**`for...of`**&#x20;vs&#x20;**`for...in`

Very important interview topic

These loops look similar but serve different purposes.

## **4.1&#x20;**`for...of`**&#x20;– Iterates over values**

It works with iterable objects such as:

* Arrays
* Strings
* Maps
* Sets
* Generators

```javascript
const colors = ["red", "green", "blue"];

for (const color of colors) {
  console.log(color);
}
```

Output:

```plaintext
red
green
blue
```

### **String example**

```javascript
const name = "John";

for (const character of name) {
  console.log(character);
}
```

Output:

```plaintext
J
o
h
n
```

### **Map example**

```javascript
const users = new Map([
  ["id", 101],
  ["name", "John"]
]);

for (const [key, value] of users) {
  console.log(key, value);
}
```

Output:

```plaintext
id 101
name John
```

## **4.2&#x20;**`for...in`**&#x20;– Iterates over property keys**

It iterates over enumerable string-keyed property names, including inherited enumerable properties.

```javascript
const user = {
  name: "John",
  age: 30,
  role: "Admin"
};

for (const key in user) {
  console.log(key, user[key]);
}
```

Output:

```plaintext
name John
age 30
role Admin
```

### **Important: Inherited properties**

```javascript
const parent = {
  country: "India"
};

const user = Object.create(parent);

user.name = "John";

for (const key in user) {
  console.log(key);
}
```

Output:

```plaintext
name
country
```

`country` is inherited from the prototype.

If you only want the object's own enumerable properties:

```javascript
for (const key in user) {
  if (Object.hasOwn(user, key)) {
    console.log(key, user[key]);
  }
}
```

### **Comparison**

| Feature                            | `for...of`          | `for...in`    |
| ---------------------------------- | ------------------- | ------------- |
| Iterates over                      | Values              | Property keys |
| Works with arrays                  | Yes                 | Yes           |
| Works with strings                 | Yes                 | Yes           |
| Works with plain objects           | No, unless iterable | Yes           |
| Includes inherited enumerable keys | Not applicable      | Yes           |
| Uses iterable protocol             | Yes                 | No            |

**Senior developer tip:** Prefer `for...of` for array values. Avoid using `for...in` for array iteration because it iterates over property keys rather than array values.

# **5. Loop interruption statements**

JavaScript provides `break`, `continue`, and labels to modify normal loop execution.

## **5.1&#x20;**`break`

Immediately terminates the nearest enclosing loop or `switch`.

```javascript
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    break;
  }

  console.log(i);
}
```

Output:

```plaintext
1
2
```

## **5.2&#x20;**`continue`

Skips the remaining statements in the current iteration and proceeds to the next iteration.

```javascript
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }

  console.log(i);
}
```

Output:

```plaintext
1
2
4
5
```

## **5.3 Labeled statements**

Labels allow `break` and `continue` to target an enclosing labeled statement.

### **Example: Break out of nested loops**

```javascript
outerLoop: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (i === 2 && j === 2) {
      break outerLoop;
    }

    console.log(`i=${i}, j=${j}`);
  }
}
```

Output:

```plaintext
i=1, j=1
i=1, j=2
i=1, j=3
i=2, j=1
```

### **Difference**

* `break` – exits the targeted loop or switch.
* `continue` – skips the current iteration of the targeted loop.
* `break outerLoop` – exits the labeled outer loop.
* `continue outerLoop` – skips to the next iteration of the labeled outer loop.

# **6. Exception handling –&#x20;**`try...catch...finally`

Exception handling changes normal execution when an error occurs.

JavaScript provides:

* `try` – contains code that may throw an error.
* `catch` – handles the thrown error.
* `finally` – executes after the try/catch process completes, whether successful or unsuccessful.

```javascript
function parseData(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    console.log("Data parsed successfully");

    return data;
  } catch (error) {
    console.error("Parsing failed:", error.message);

    return null;
  } finally {
    console.log("Parsing operation completed");
  }
}

console.log(parseData('{"name":"John"}'));
console.log(parseData("invalid-json"));
```

### **Important: Does&#x20;**`finally`**&#x20;always execute?**

In ordinary control flow, `finally` executes even when:

* `try` succeeds.
* `try` throws an error.
* `catch` handles an error.
* `try` or `catch` executes `return`.

Example:

```javascript
function test() {
  try {
    return "Try";
  } finally {
    console.log("Finally executed");
  }
}

console.log(test());
```

Output:

```plaintext
Finally executed
Try
```

**Important interview edge case:** A `return` inside `finally` can override a return from `try` or `catch`.

```javascript
function test() {
  try {
    return "Try";
  } finally {
    return "Finally";
  }
}

console.log(test()); // Finally
```

Avoid returning from `finally`, because it can hide errors and override previous return values.

### **Real-world React scenario**

Suppose you are fetching customer details.

```javascript
async function fetchCustomer() {
  try {
    const response = await fetch("/api/customers/101");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const customer = await response.json();

    return customer;
  } catch (error) {
    console.error("Unable to fetch customer:", error);
    throw error;
  } finally {
    console.log("Request completed");
  }
}
```

# **7. Asynchronous control flow**

JavaScript has synchronous and asynchronous execution.

JavaScript execution is commonly described as single-threaded on the main thread, but asynchronous operations can be handled by the host environment, and workers can execute JavaScript on other threads.

The event loop coordinates when asynchronous callbacks and promise reactions execute.

## **7.1 Promise**

A Promise represents the eventual completion or failure of an asynchronous operation.

It has three states:

1. Pending
2. Fulfilled
3. Rejected

```javascript
const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Data loaded");
  } else {
    reject(new Error("Something went wrong"));
  }
});

promise
  .then(result => console.log(result))
  .catch(error => console.error(error.message))
  .finally(() => console.log("Operation completed"));
```

## **7.2&#x20;**`async/await`

`async/await` provides a more readable way to coordinate Promise-based operations.

```javascript
async function fetchUserData() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await response.json();

    console.log(users);
  } catch (error) {
    console.error(error.message);
  }
}

fetchUserData();
```

### **Sequential execution**

```javascript
async function loadData() {
  const user = await fetchUser();
  const orders = await fetchOrders(user.id);
  const payments = await fetchPayments(user.id);

  return { user, orders, payments };
}
```

Each operation waits for the previous operation to finish.

### **Parallel execution using&#x20;**`Promise.all()`

If operations are independent, run them concurrently.

```javascript
async function loadDashboard() {
  try {
    const [users, products, orders] = await Promise.all([
      fetchUsers(),
      fetchProducts(),
      fetchOrders()
    ]);

    return { users, products, orders };
  } catch (error) {
    console.error(error);
  }
}
```

**Senior developer tip:** Use sequential `await` when one operation depends on another. Use `Promise.all()` when operations are independent and all results are required.

Remember that `Promise.all()` rejects as soon as one of its input promises rejects. Other operations are not automatically cancelled.

## **7.3&#x20;**`for await...of`

Used to consume asynchronous iterables.

Common use cases:

* Asynchronous generators.
* Streams.
* Paginated data sources.
* Data arriving over time.

```javascript
async function processStream(asyncIterable) {
  for await (const chunk of asyncIterable) {
    console.log("Received:", chunk);
  }
}
```

### **Example using an async generator**

```javascript
async function* generateNumbers() {
  yield 1;
  await new Promise(resolve => setTimeout(resolve, 500));
  yield 2;
  await new Promise(resolve => setTimeout(resolve, 500));
  yield 3;
}

async function run() {
  for await (const number of generateNumbers()) {
    console.log(number);
  }
}

run();
```

Output:

```plaintext
1
2
3
```

Each iteration waits for the next asynchronous value.

# **8. JavaScript execution order – Event loop**

This is an important senior-level interview topic.

Consider:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```plaintext
Start
End
Promise
Timeout
```

Why?

**Execution sequence**

1. **Synchronous execution**

   `Start` is printed.
2. **Schedule timer**

   The timer callback becomes eligible for execution through the task queue after its delay.
3. **Schedule Promise reaction**

   The `.then()` callback is queued as a microtask.
4. **Continue synchronous execution**

   `End` is printed.
5. **Process microtasks**

   `Promise` is printed.
6. **Process timer task**

   `Timeout` is printed.

The important distinction:

* Synchronous code executes first.
* Promise reactions execute as microtasks.
* Timer callbacks execute as tasks (often called macrotasks).

A zero-millisecond timeout does not mean the callback executes immediately.

# **9. Complete control flow comparison**

| Mechanism        | Purpose                        | Example                |
| ---------------- | ------------------------------ | ---------------------- |
| `if...else`      | Conditional branching          | User permissions       |
| Ternary          | Conditional expression         | Show/hide UI           |
| `switch`         | Multiple value matching        | Payment status         |
| `for`            | Indexed iteration              | Array processing       |
| `while`          | Repeat while condition is true | Retry logic            |
| `do...while`     | Execute at least once          | Menu interaction       |
| `for...of`       | Iterate values                 | Array, Map             |
| `for...in`       | Iterate enumerable keys        | Object properties      |
| `break`          | Exit loop or switch            | Stop searching         |
| `continue`       | Skip current iteration         | Ignore invalid records |
| `try...catch`    | Handle exceptions              | API/JSON errors        |
| `async/await`    | Coordinate Promises            | API requests           |
| `for await...of` | Consume async iterables        | Data streams           |

# **10. Senior React developer interview scenarios**

These are practical scenarios where you need to choose the right control flow mechanism.

**Scenario 1: Banking dashboard**

You receive a payment status from an API: `PENDING`, `SUCCESS`, or `FAILED`. Which control flow statement would you choose?

Suggested answer: `switch`, because the application branches based on one variable with several discrete values.

**Scenario 2: Product listing**

You receive 500 products and need to skip products that are out of stock. Which statement would you use inside a loop?

Suggested answer: `continue`.

**Scenario 3: API dashboard**

You need to fetch users, products, and orders independently. How do you avoid unnecessary sequential waiting?

Suggested answer: `Promise.all()`.

**Scenario 4: Nested product categories**

You need to stop searching both the parent and child loops when a product ID is found. Which feature helps?

Suggested answer: A labeled `break`.

**Scenario 5: JSON API response**

The API sometimes returns invalid JSON. How do you prevent the application from crashing?

Suggested answer: Use `try...catch` around `JSON.parse()` and handle the failure appropriately.

**Scenario 6: Large data stream**

An API provides data progressively through an asynchronous iterable. Which loop should you use?

Suggested answer: `for await...of`.

# **11. Interview practice – Test your understanding**

**Control flow quiz**

8/8 answered

**1. Which loop executes at least once even if its condition is false?**

for

while

do...while

for...of

Incorrect

Correct answer: do...while

do...while checks its condition after executing the loop body.

**2. Which loop iterates over array values?**

for...in

for...of

while

switch

Incorrect

Correct answer: for...of

for...of consumes the iterable protocol and produces values.

**3. What happens when break is omitted from a matching switch case?**

Syntax error

Only default executes

Fall-through can occur

Loop repeats

Incorrect

Correct answer: Fall-through can occur

Execution continues into subsequent cases until break or the switch ends.

**4. Which statement skips the current loop iteration?**

break

return

continue

throw

Incorrect

Correct answer: continue

continue skips the remaining body of the current iteration.

**5. Which executes first in the usual event loop example: Promise.then or setTimeout(..., 0)?**

setTimeout

Promise.then

Both simultaneously

Neither

Correct

Correct answer: Promise.then

Promise reactions are microtasks and run before the next timer task after synchronous execution.

**6. Which method runs independent asynchronous operations concurrently and rejects if one rejects?**

Promise.all

Promise.race

Promise.resolve

Promise.finally

Incorrect

Correct answer: Promise.all

Promise.all fulfills when all inputs fulfill and rejects when an input rejects.

**7. Which loop can iterate over inherited enumerable string keys?**

for...of

for...in

do...while

for await...of

Incorrect

Correct answer: for...in

for...in traverses enumerable string-keyed properties, including inherited ones.

**8. What does finally do when try contains a return statement?**

Never executes

Executes before the function returns

Executes only on error

Cancels the return

Incorrect

Correct answer: Executes before the function returns

finally executes before control leaves the function, including when try returns.

# **1 / 8 correct**

Retry quiz

**My recommendation for senior JavaScript interviews:** Focus particularly on `for...of` vs `for...in`, `break` vs `continue`, `try...finally` return behavior, Promise execution order, and sequential vs parallel `async/await`. These topics test practical understanding beyond syntax.
