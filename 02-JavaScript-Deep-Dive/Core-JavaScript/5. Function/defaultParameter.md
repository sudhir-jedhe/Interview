***defaultParameter.md***

In JavaScript, **default parameters** are a feature introduced in **ES6** (ECMAScript 2015) that allow you to set default values for function parameters. This makes your functions more flexible, especially when some arguments are not passed by the caller. Before ES6, handling missing arguments required manual checks for `undefined` values, leading to longer and less readable code.

Let's explore the various ways **default parameters** can be used, along with examples.

---

### **Before ES6 - Handling Missing Parameters**

In versions of JavaScript prior to ES6, you would have to manually check if a parameter was passed, and if not, assign a default value:

```javascript
function increment(value, by) {
  by = (typeof by === 'undefined') ? 1 : by;  // Default value for 'by' if not passed
  return value + by;
}

console.log(increment(2, 2)); // 4
console.log(increment(2));    // 3
```

- In this example, `by` defaults to `1` if it is not provided. Without this check, calling `increment(2)` would result in `NaN` because `by` would be `undefined`.

---

### **After ES6 - Default Parameters**

ES6 introduced a much cleaner way to define default values directly in the function signature. Here's how you can do it:

```javascript
function increment(value, by = 1) {
  return value + by;
}

console.log(increment(2, 2)); // 4
console.log(increment(2));    // 3
```

In the example above, `by` is set to `1` by default if no argument is passed. This simplifies the function and reduces the need for manual checks.

---

### **Handling Falsy Values**

One important distinction with default parameters is that **they only apply to `undefined` values** and not other falsy values (like `0`, `false`, `""`, `null`).

```javascript
function increment(value, by = 1) {
  return value + by;
}

console.log(increment(2, undefined)); // 3  (by gets default value of 1)
console.log(increment(2, ''));        // 2  (by is '')
console.log(increment(2, null));      // 2  (by is null)
```

- Here, `undefined` triggers the default parameter (`by = 1`), while empty strings (`""`), `null`, and other falsy values do not.

---

### **Using Functions, Arrays, and Objects as Default Parameters**

You can also use functions, arrays, and objects as default parameters:

```javascript
function store(num = add(1), b = [], c = {}) {
  b.push(num);
  c[num] = b;
  return c;
}

function add(num) {
  return num + 1;
}

console.log(store()); // {2: Array(1)}
```

- Here, the default value for `num` is set to the return value of the `add()` function, and for `b` and `c`, we use empty arrays and objects respectively.

---

### **Default Parameters Based on Other Parameters**

In some cases, you may want to set a default value based on a previous parameter:

```javascript
function double(first, second = first) {
  return first + second;
}

console.log(double(10)); // 20 (second uses first as the default)
```

- In the example above, if the second parameter is not provided, it defaults to the first parameter (`first`).

---

### **Default Parameters Are Evaluated at Call Time**

Default parameters are evaluated each time the function is called. This means that the default values are re-evaluated for every function call, rather than being evaluated once during function definition:

```javascript
function store(num, arr = []) {
  arr.push(num);
  return arr;
}

console.log(store(10)); // [10]
console.log(store(11)); // [11]
```

- The array `arr` is reinitialized with every function call. Each time the function is called, `arr` is set to a new empty array by default.

---

### **Using Functions in Default Parameters**

You can even use functions within the default parameter values. For example, using a function to calculate the default value:

```javascript
function add(num) {
  return num + 1;
}

function increment(value = add(1)) {
  return value;
}

console.log(increment()); // 2
console.log(increment()); // 2 (every time the function is called)
```

- Here, the default value for `value` is calculated by calling the `add(1)` function, which adds `1` to `1` and returns `2`.

---

### **Default Parameters and the `arguments` Object**

When using default parameters, the `arguments` object behaves slightly differently. The `arguments` object doesn't reflect changes made to the parameters in **strict mode**:

```javascript
function test(inp) {
  console.log(inp === arguments[0]);  // true
  inp = 'different';
  console.log(inp === arguments[0]);  // false in strict mode, true otherwise
}

test();
```

- In **non-strict mode**, changes to parameters also update the `arguments` object, but in **strict mode**, the `arguments` object does not reflect the changes to parameters.

---

### **Destructuring with Default Parameters**

ES6 also allows for **destructuring** with default values, which is useful for objects and arrays:

```javascript
let calculate = ({ quantity, price = 10, tax = 0.15 }) => {
  return quantity * price * tax;
}

console.log(calculate({ quantity: 10 }));          // 15
console.log(calculate({ quantity: 10, price: 11 })); // 16.5
console.log(calculate({ tax: 0.25, quantity: 10 }));  // 25
```

- In this example, the parameters are destructured from the passed object, and default values are applied where necessary.

You can also destructure arrays:

```javascript
function getFirst([first, ...rest] = [0, 1]) {
  return first;
}

console.log(getFirst());         // 0
console.log(getFirst([10, 20])); // 10
```

- If no argument is passed to `getFirst()`, it will use the default value `[0, 1]`.

---

### **Example: Default Parameters with First Parameters**

It’s also possible to define parameters such that left-hand parameters have default values that depend on right-hand parameters:

```javascript
function doSomethingWithValue(value = "Hello World", callback = () => { console.log(value) }) {
  callback();
}

doSomethingWithValue(); // Logs "Hello World"
```

- The `value` defaults to `"Hello World"`, and the `callback` defaults to a function that logs `value`.

---

### **Summary of Default Parameters Features in ES6:**

1. **Basic Default Parameters**:
   - You can assign default values directly in the function signature.
   - Only `undefined` values trigger default parameters, not other falsy values (like `0`, `null`, `false`, `""`).

2. **Dynamic Defaults**:
   - Default values can be functions, arrays, or objects, evaluated each time the function is called.

3. **Destructuring with Default Parameters**:
   - Default values can be used with destructuring syntax, which is especially useful for handling objects and arrays.

4. **Function Arguments**:
   - Default parameters allow you to define dependencies between parameters, such as setting one parameter’s default based on the value of another.

5. **Strict Mode Behavior**:
   - In strict mode, the `arguments` object doesn't reflect parameter changes, unlike in non-strict mode.

---

Default parameters simplify your functions, reduce boilerplate, and improve readability, making your code cleaner and more maintainable.

********************

# **JavaScript Default Parameters – Complete Explanation and Interview Preparation**

Default parameters allow us to assign fallback values to function parameters when the caller does not provide a value or explicitly passes `undefined`.

They were introduced in ES6 (ES2015).

Let's understand each example, correct a few important technical details, and explore senior-level interview scenarios.

## **1. Before ES6 – Handling missing parameters**

Before ES6, developers commonly used manual checks.

```javascript
function increment(value, by) {
  by = typeof by === "undefined" ? 1 : by;

  return value + by;
}

console.log(increment(2, 2)); // 4
console.log(increment(2));    // 3
```

**How it works:**

When we call:

```javascript
increment(2);
```

JavaScript assigns:

```javascript
value = 2;
by = undefined;
```

The condition checks whether `by` is `undefined`. If so, it assigns `1`.

This is equivalent to the ES6 implementation below.

## **2. After ES6 – Default parameters**

```javascript
function increment(value, by = 1) {
  return value + by;
}

console.log(increment(2, 2)); // 4
console.log(increment(2));    // 3
console.log(increment(2, undefined)); // 3
```

The default value is applied when:

- The argument is omitted.
- The argument is explicitly `undefined`.

It is not applied when the argument is `null`, `false`, `0`, or an empty string.

## **3. Default parameters and falsy values**

This is a very common interview question.

```javascript
function test(value = 100) {
  return value;
}

console.log(test());          // 100
console.log(test(undefined)); // 100
console.log(test(null));      // null
console.log(test(0));         // 0
console.log(test(false));     // false
console.log(test(""));        // ""
```

Why?

Because JavaScript checks whether the argument is `undefined`, not whether it is falsy.

Compare this with the logical OR operator:

```javascript
function testOr(value) {
  value = value || 100;
  return value;
}

console.log(testOr(0));     // 100
console.log(testOr(false)); // 100
console.log(testOr(""));    // 100
```

The `||` operator uses truthiness, so it replaces all falsy values.

If you want to use a fallback only for `null` or `undefined`, use nullish coalescing:

```javascript
function testNullish(value) {
  return value ?? 100;
}

console.log(testNullish(0));        // 0
console.log(testNullish(false));    // false
console.log(testNullish(""));       // ""
console.log(testNullish(null));     // 100
console.log(testNullish(undefined));// 100
```

### **Comparison**

\| Input | Default parameter | `||` | `??` |\
\|---|---:|---:|---:|\
\| `undefined` | 100 | 100 | 100 |\
\| `null` | null | 100 | 100 |\
\| `0` | 0 | 100 | 0 |\
\| `false` | false | 100 | false |\
\| `""` | `""` | 100 | `""` |

**Interview tip:** Remember the difference between `undefined`, falsy values, and nullish values.

## **4. Functions, arrays and objects as default parameters**

JavaScript allows expressions to be used as default values.

```javascript
function add(num) {
  return num + 1;
}

function store(
  num = add(1),
  arr = [],
  obj = {}
) {
  arr.push(num);
  obj[num] = arr;

  return obj;
}

console.log(store());
// { "2": [2] }
```

Let's understand:

- `num = add(1)` calls the function and gets `2`.
- `arr = []` creates an empty array.
- `obj = {}` creates an empty object.

The function then adds `2` to the array and uses it as the value for property `"2"`.

### **Important: Default objects are not shared between calls**

```javascript
function store(num, arr = []) {
  arr.push(num);
  return arr;
}

console.log(store(10)); // [10]
console.log(store(20)); // [20]
console.log(store(30)); // [30]
```

Each call creates a new array.

This differs from the following example:

```javascript
const sharedArray = [];

function store(num, arr = sharedArray) {
  arr.push(num);
  return arr;
}

console.log(store(10)); // [10]
console.log(store(20)); // [10, 20]
```

Here, the same array is reused because the default expression references an existing object.

## **5. Default parameters are evaluated at call time**

Default parameter expressions are evaluated when the function is called and the corresponding argument is `undefined`.

```javascript
function getDate(date = new Date()) {
  return date;
}

const first = getDate();
const second = getDate();

console.log(first === second); // false
```

Each invocation creates a new Date object.

Another example:

```javascript
let count = 0;

function getCount(value = ++count) {
  return value;
}

console.log(getCount()); // 1
console.log(getCount()); // 2
console.log(getCount(100)); // 100
console.log(getCount()); // 3
```

Notice that explicitly providing `100` means the default expression is not evaluated.

## **6. Default parameters based on other parameters**

A default parameter can refer to an earlier parameter.

```javascript
function double(first, second = first) {
  return first + second;
}

console.log(double(10));    // 20
console.log(double(10, 5)); // 15
```

Here, `second` gets the value of `first` only when its argument is `undefined`.

Another practical example:

```javascript
function calculatePrice(price, quantity = 1) {
  return price * quantity;
}

console.log(calculatePrice(500));    // 500
console.log(calculatePrice(500, 3)); // 1500
```

### **Important: Parameter evaluation order**

Parameters are evaluated from left to right.

```javascript
function example(a = 10, b = a, c = b) {
  return [a, b, c];
}

console.log(example()); // [10, 10, 10]
console.log(example(5)); // [5, 5, 5]
```

A later parameter can access an earlier parameter.

However, an earlier parameter cannot access a later parameter that has not yet been initialized.

```javascript
function example(a = b, b = 10) {
  return a + b;
}

example(); // ReferenceError
```

This happens because `b` is in its temporal dead zone while `a` is being initialized.

## **7. Default parameters and the&#x20;**`arguments`**&#x20;object**

This is an important area where the supplied notes need correction.

In non-strict functions without default, rest, or destructured parameters, the `arguments` object can be mapped to parameter variables.

But **functions using default parameters have an unmapped&#x20;**`arguments`**&#x20;object even in non-strict mode**.

Example:

```javascript
function test(value = "Hello") {
  console.log(arguments[0]);

  value = "Changed";

  console.log(value);
  console.log(arguments[0]);
}

test("Original");
```

Output:

```plaintext
Original
Changed
Original
```

The `arguments` object does not reflect the parameter assignment.

Compare with a traditional non-strict function without default parameters:

```javascript
function test(value) {
  value = "Changed";

  console.log(arguments[0]);
}

test("Original");
```

Output in non-strict mode:

```plaintext
Changed
```

In strict mode, the parameter and `arguments` object are not mapped.

**Interview takeaway:** Default parameters, rest parameters, and destructured parameters use an unmapped `arguments` object.

Also, arrow functions do not have their own `arguments` object.

## **8. Destructuring with default parameters**

Destructuring allows us to extract values from objects or arrays and assign defaults.

### **Object destructuring**

```javascript
function calculate({
  quantity,
  price = 10,
  tax = 0.15
}) {
  return quantity * price * tax;
}

console.log(calculate({ quantity: 10 })); 
// 15

console.log(calculate({ quantity: 10, price: 11 }));
// 16.5

console.log(calculate({ tax: 0.25, quantity: 10 }));
// 25
```

Here:

- `quantity` is required.
- `price` defaults to `10`.
- `tax` defaults to `0.15`.

### **Important edge case: Missing object argument**

This throws an error:

```javascript
function calculate({ quantity, price = 10 }) {
  return quantity * price;
}

calculate(); // TypeError
```

Why?

Because JavaScript cannot destructure `undefined`.

Fix it by assigning a default object:

```javascript
function calculate({
  quantity = 1,
  price = 10
} = {}) {
  return quantity * price;
}

console.log(calculate()); // 10
console.log(calculate({ quantity: 5 })); // 50
```

The `= {}` handles the missing entire object, while the inner defaults handle missing properties.

### **Array destructuring**

```javascript
function getFirst([first, ...rest] = [0, 1]) {
  return first;
}

console.log(getFirst());         // 0
console.log(getFirst([10, 20])); // 10
console.log(getFirst([]));       // undefined
```

Notice that the default array applies only when the argument is `undefined`, not when an empty array is supplied.

## **9. Default callback depending on an earlier parameter**

```javascript
function doSomething(
  value = "Hello World",
  callback = () => console.log(value)
) {
  callback();
}

doSomething();
// Hello World
```

The default callback is created during the call and closes over the parameter `value`.

We can also override the callback:

```javascript
doSomething("Welcome", () => {
  console.log("Custom callback");
});

// Custom callback
```

This is another practical example of default parameters and closures working together.

## **10. Default parameters and&#x20;**`Function.length`

This is a popular senior-level JavaScript interview question.

Consider:

```javascript
function test(a, b, c = 10, d) {}

console.log(test.length); // 2
```

Why is the result `2`, not `4`?

Because `Function.length` counts parameters only before the first parameter with a default value.

More examples:

```javascript
function first(a, b, c) {}
function second(a, b = 10, c) {}
function third(a, ...rest) {}

console.log(first.length);  // 3
console.log(second.length); // 1
console.log(third.length);  // 1
```

This also matters when implementing generic currying, as `fn.length` may not represent the number of arguments you actually expect.

## **11. Default parameters and&#x20;**`this`

Default parameter expressions can also access `this` when the function is called as a method.

```javascript
const user = {
  name: "John",

  greet(message = `Hello ${this.name}`) {
    return message;
  }
};

console.log(user.greet()); // Hello John
```

But if the method is detached, its `this` behavior changes.

```javascript
const greet = user.greet;

greet(); // In strict mode, this.name causes a TypeError
```

The default parameter expression uses the invocation's `this`, not the object where the function was originally defined.

## **12. Senior-level real-world scenarios**

\| Scenario | Recommended approach |\
\|---|---|\
\| Optional API pagination limit | `function getUsers(limit = 20) {}` |\
\| Optional sorting order | `function sortUsers(order = "asc") {}` |\
\| Optional React component props | Destructuring defaults |\
\| Optional callback | `function execute(callback = () => {}) {}` |\
\| Optional configuration object | `function initialize(options = {}) {}` |\
\| Preserve zero as valid input | Default parameter or `??`, not `||` |\
\| Create a fresh array per invocation | `function process(items = []) {}` |

### **React example – Default props through destructuring**

```javascript
function UserList({
  users = [],
  title = "Users",
  isLoading = false
}) {
  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <section>
      <h2>{title}</h2>

      {users.length === 0
        ? <p>No users found</p>
        : users.map(user => (
            <p key={user.id}>{user.name}</p>
          ))}
    </section>
  );
}
```

Modern React function components commonly use JavaScript default parameters instead of `defaultProps` for this purpose.

One important distinction: defaults apply to `undefined`, not `null`.

## **13. Senior JavaScript interview questions**

1. What is the difference between default parameters and the `||` operator?
2. Does passing `null` trigger a default parameter?
3. When are default parameter expressions evaluated?
4. Are default objects shared across function calls?
5. Can one default parameter depend on another?
6. Why does accessing a later parameter from an earlier default expression throw a `ReferenceError`?
7. How does the `arguments` object behave when default parameters are used?
8. What is the output of `Function.length` when default parameters exist?
9. What happens when destructuring `undefined`?
10. What is the difference between `function test({} = {})` and `function test({})`?
11. Can a default parameter invoke an asynchronous function?
12. Can default parameters access `this`?

## **14. Practice quiz**

**Test your understanding**

5/5 answered

**1. Which value triggers a default parameter?**

null

false

0

undefined

Incorrect — undefined

Default parameters apply when the argument is omitted or undefined.

**2. What is the output of function test(x = 10) { return x; }; test(null)?**

10

null

undefined

Error

Correct — null

null is explicitly supplied, so the default is not applied.

**3. What is the output of function test(a, b = 5, c) {}; test.length?**

3

2

1

0

Incorrect — 1

Function.length counts parameters before the first default parameter.

**4. Are default arrays shared across calls?**

Always

No, a new array is created when the default is evaluated

Only in strict mode

Only in arrow functions

Incorrect — No, a new array is created when the default is evaluated

An array literal in a default parameter expression creates a new array per call that needs the default.

**5. What happens when a function destructures an omitted object without a default object?**

Returns undefined

Returns null

Throws TypeError

Uses an empty object automatically

Incorrect — Throws TypeError

Destructuring undefined throws; use an outer default such as options = {}.

# **1/5 correct**

Try again

**Final interview takeaway:** Remember these five rules:

1. Defaults apply only to `undefined`.
2. Default expressions execute when needed, at function-call time.
3. Default arrays and objects are freshly created when their expressions are evaluated.
4. Parameters are initialized from left to right.
5. Default parameters affect `arguments` mapping and `Function.length`.

# **JavaScript Default Parameters – 12 Senior Interview Questions and Answers**

## **1. What is the difference between default parameters and the&#x20;**`||`**&#x20;operator?**

**Default parameters** use the fallback value only when the argument is omitted or explicitly `undefined`.

The `||` operator uses the fallback whenever the left-hand value is falsy.

```javascript
function testDefault(value = 100) {
  return value;
}

function testOr(value) {
  return value || 100;
}

console.log(testDefault(undefined)); // 100
console.log(testDefault(null));      // null
console.log(testDefault(0));         // 0
console.log(testDefault(false));     // false

console.log(testOr(undefined)); // 100
console.log(testOr(null));      // 100
console.log(testOr(0));         // 100
console.log(testOr(false));     // 100
```

\| Value | Default parameter | `|| 100` |\
\|---|---|---|\
\| `undefined` | 100 | 100 |\
\| `null` | null | 100 |\
\| `0` | 0 | 100 |\
\| `false` | false | 100 |\
\| `""` | `""` | 100 |

**Real-world scenario:** In a banking application, a transaction amount of `0` may be valid. Using `amount || 100` would incorrectly replace zero with 100.

Use default parameters or `??` when zero and false are valid values.

## **2. Does passing&#x20;**`null`**&#x20;trigger a default parameter?**

**No.** Default parameters are triggered only by `undefined` or an omitted argument.

```javascript
function greet(name = "Guest") {
  return `Hello ${name}`;
}

console.log(greet());          // Hello Guest
console.log(greet(undefined)); // Hello Guest
console.log(greet(null));      // Hello null
console.log(greet("John"));    // Hello John
```

If you also want `null` to trigger a fallback, use nullish coalescing:

```javascript
function greet(name) {
  name = name ?? "Guest";
  return `Hello ${name}`;
}

console.log(greet(null));      // Hello Guest
console.log(greet(undefined)); // Hello Guest
console.log(greet("John"));    // Hello John
```

**Interview tip:** `??` handles both `null` and `undefined`, while default parameters handle only `undefined`.

## **3. When are default parameter expressions evaluated?**

They are evaluated at **function-call time**, whenever the corresponding argument is omitted or `undefined`.

They are not evaluated just once when the function is defined.

```javascript
let count = 0;

function getCount(value = ++count) {
  return value;
}

console.log(getCount());     // 1
console.log(getCount());     // 2
console.log(getCount(100));  // 100
console.log(getCount());     // 3
```

Explanation:

- First call: `value` is undefined, so `++count` executes.
- Second call: `++count` executes again.
- Third call: `100` is provided, so the default expression is skipped.
- Fourth call: `++count` executes again.

**Real-world scenario:** Generating a fresh request ID or timestamp for every function invocation.

```javascript
function createRequest(id = crypto.randomUUID()) {
  return { id };
}
```

Each call without an ID generates a new identifier.

## **4. Are default objects shared across function calls?**

**No.** When an object literal is used as a default expression, a new object is created for each invocation that needs the default.

```javascript
function addUser(name, users = []) {
  users.push(name);
  return users;
}

console.log(addUser("John"));  // ["John"]
console.log(addUser("Sarah")); // ["Sarah"]
```

Each invocation gets its own array.

Compare this with a shared external object:

```javascript
const sharedUsers = [];

function addUser(name, users = sharedUsers) {
  users.push(name);
  return users;
}

console.log(addUser("John"));  // ["John"]
console.log(addUser("Sarah")); // ["John", "Sarah"]
```

Here, both calls use the same array reference.

**Important:** A default expression can return a shared object too.

```javascript
const shared = {};

function test(value = shared) {
  return value;
}
```

Default parameters do not automatically clone objects. They evaluate the expression you provide.

## **5. Can one default parameter depend on another?**

**Yes.** A default parameter can reference an earlier parameter.

```javascript
function calculate(first, second = first, third = second) {
  return first + second + third;
}

console.log(calculate(10));       // 30
console.log(calculate(10, 20));   // 50
console.log(calculate(10, 20, 30)); // 60
```

Dry run for:

```javascript
calculate(10);
```

| Parameter | Assigned value          |
| --------- | ----------------------- |
| `first`   | 10                      |
| `second`  | 10 (defaults to first)  |
| `third`   | 10 (defaults to second) |

Output: `30`.

A practical example:

```javascript
function calculateTotal(price, quantity = 1, discount = 0) {
  return price * quantity - discount;
}

console.log(calculateTotal(500));       // 500
console.log(calculateTotal(500, 2));    // 1000
console.log(calculateTotal(500, 2, 100)); // 900
```

## **6. Why does accessing a later parameter from an earlier default expression throw a&#x20;**`ReferenceError`**?**

JavaScript initializes parameters from left to right.

A later parameter exists in the parameter environment but is not initialized when an earlier default expression tries to access it. It is in its **Temporal Dead Zone (TDZ)**.

Example:

```javascript
function test(a = b, b = 10) {
  return a + b;
}

console.log(test()); // ReferenceError
```

Why?

1. JavaScript starts initializing `a`.
2. It evaluates `a = b`.
3. But `b` has not been initialized yet.
4. Accessing `b` during this period throws a `ReferenceError`.

The correct order:

```javascript
function test(a = 10, b = a) {
  return a + b;
}

console.log(test()); // 20
```

Here, `a` is initialized before `b` uses it.

**Interview takeaway:** Earlier parameters can be used in later defaults, but later parameters cannot be accessed in earlier defaults.

## **7. How does the&#x20;**`arguments`**&#x20;object behave when default parameters are used?**

Functions using default parameters have an **unmapped&#x20;**`arguments`**&#x20;object**, even in non-strict mode.

That means changing a parameter does not update the corresponding `arguments` entry.

```javascript
function test(value = "Default") {
  console.log(arguments[0]);

  value = "Changed";

  console.log(value);
  console.log(arguments[0]);
}

test("Original");
```

Output:

```plaintext
Original
Changed
Original
```

Compare with a non-strict function without default parameters:

```javascript
function test(value) {
  value = "Changed";
  console.log(arguments[0]);
}

test("Original");
```

Output in non-strict mode:

```plaintext
Changed
```

In strict mode, the parameter and `arguments` entries are not mapped either.

Also remember:

- Arrow functions do not have their own `arguments`.
- Rest parameters (`...args`) are usually preferred over `arguments` in modern JavaScript.

## **8. What is the output of&#x20;**`Function.length`**&#x20;when default parameters exist?**

`Function.length` returns the number of declared parameters before the first parameter with a default value.

Example:

```javascript
function test(a, b, c = 10, d) {}

console.log(test.length); // 2
```

More examples:

```javascript
function first(a, b, c) {}
function second(a, b = 10, c) {}
function third(a, ...rest) {}
function fourth(a = 10, b, c) {}

console.log(first.length);  // 3
console.log(second.length); // 1
console.log(third.length);  // 1
console.log(fourth.length); // 0
```

| Function         | `length` |
| ---------------- | -------- |
| `(a, b, c)`      | 3        |
| `(a, b = 10, c)` | 1        |
| `(a, ...rest)`   | 1        |
| `(a = 10, b, c)` | 0        |

**Real-world interview connection:** When implementing a generic currying function, relying on `fn.length` can be problematic because default and rest parameters affect its value. An explicit arity option may be necessary.

## **9. What happens when destructuring&#x20;**`undefined`**?**

It throws a `TypeError` because JavaScript cannot destructure properties from `undefined`.

```javascript
function getUser({ name, age }) {
  return name;
}

console.log(getUser()); // TypeError
```

The solution is to provide a default empty object:

```javascript
function getUser({ name = "Guest", age = 18 } = {}) {
  return { name, age };
}

console.log(getUser());
// { name: "Guest", age: 18 }

console.log(getUser({ name: "John" }));
// { name: "John", age: 18 }
```

Notice there are two levels of defaults:

- `= {}` handles a missing entire object.
- `name = "Guest"` and `age = 18` handle missing properties.

**Important:** An empty object does not trigger the outer default.

```javascript
console.log(getUser({}));
// { name: "Guest", age: 18 }
```

## **10. What is the difference between&#x20;**`function test({} = {})`**&#x20;and&#x20;**`function test({})`**?**

These two functions behave differently when no argument is passed.

**First implementation:**

```javascript
function test({} = {}) {
  console.log("Executed");
}

test(); // Executed
```

The default empty object is used when the argument is omitted or `undefined`.

**Second implementation:**

```javascript
function test({}) {
  console.log("Executed");
}

test(); // TypeError
```

The second function attempts to destructure `undefined`, which causes a `TypeError`.

Comparison:

| Function        | `test()`  | `test(undefined)` | `test(null)` |
| --------------- | --------- | ----------------- | ------------ |
| `test({} = {})` | Works     | Works             | TypeError    |
| `test({})`      | TypeError | TypeError         | TypeError    |

Both accept an actual object.

**Real-world application:** When creating configurable functions or React components, using `options = {}` makes the API safer when configuration is optional.

## **11. Can a default parameter invoke an asynchronous function?**

**Yes.** A default parameter can call an asynchronous function, but the parameter receives a Promise, not the resolved value.

```javascript
async function fetchUser() {
  return { id: 1, name: "John" };
}

function getUser(userPromise = fetchUser()) {
  return userPromise;
}

const result = getUser();

console.log(result instanceof Promise); // true
```

To get the resolved result, await the Promise:

```javascript
async function getUser(userPromise = fetchUser()) {
  const user = await userPromise;
  return user;
}

getUser().then(user => {
  console.log(user);
});
```

Another example:

```javascript
async function initialize(config = await fetchConfig()) {
  return config;
}
```

Invalid syntax

This is invalid because `await` cannot be used directly in an ordinary function's parameter initializer. Use the Promise-returning function and await it inside the function body instead.

Correct:

```javascript
async function initialize(configPromise = fetchConfig()) {
  const config = await configPromise;
  return config;
}
```

**Interview takeaway:** Default parameter expressions can invoke asynchronous functions, but parameter initialization itself does not await their results.

## **12. Can default parameters access&#x20;**`this`**?**

**Yes.** Default parameter expressions can access the `this` value of the current function invocation.

Example:

```javascript
const user = {
  name: "John",

  greet(message = `Hello ${this.name}`) {
    return message;
  }
};

console.log(user.greet());
// Hello John
```

Here, `this` refers to the `user` object because `greet()` is called as a method.

But if the method is detached:

```javascript
const greet = user.greet;

console.log(greet());
```

In strict mode, this throws a `TypeError` because `this` is `undefined`.

We can fix this using `bind()`:

```javascript
const greet = user.greet.bind(user);

console.log(greet());
// Hello John
```

**Important:** Default parameter expressions use the invocation's `this`, not the object where the function was originally declared.

## **Final revision sheet**

\| Question | Key concept to remember |\
\|---|---|\
\| Default vs `||` | Undefined-only vs all falsy values |\
\| Passing `null` | Does not trigger default |\
\| Evaluation timing | At function-call time |\
\| Default objects | Fresh when an object literal default is evaluated |\
\| Parameter dependency | Earlier parameters can be referenced |\
\| Later parameter access | TDZ causes `ReferenceError` |\
\| `arguments` | Unmapped when default parameters are used |\
\| `Function.length` | Counts parameters before first default |\
\| Destructuring undefined | Throws `TypeError` |\
\| `= {}` | Handles omitted/undefined object |\
\| Async default | Returns a Promise, not its resolved value |\
\| `this` | Uses invocation context |

## **Bonus: Three tricky interview output questions**

Try these without executing the code.
