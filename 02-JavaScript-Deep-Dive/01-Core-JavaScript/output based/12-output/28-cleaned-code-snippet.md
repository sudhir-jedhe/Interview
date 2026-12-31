# Cleaned Code Snippet

### Cleaned Code Snippet

```javascript
const YT = "FrontendMaster";
const IG = "Allahabadi.dev";

const result = IG && YT;

console.log(result);

```

---

<details><summary>Show Output</summary>


```text
FrontendMaster

```

*(Note: If the stray line `UT` on line 5 is left in the code as executable syntax, it would throw a `ReferenceError: UT is not defined` before reaching the console log).*

---


</details>

### Why this happens (Logical AND `&&`)

* **Short-Circuit Evaluation:** The logical AND (`&&`) operator evaluates operands from left to right.
* If the first operand is **falsy**, it short-circuits and immediately returns that first operand.
* If the first operand is **truthy**, it continues and evaluates/returns the **second operand** regardless of its value.

* Since `IG` (`"Allahabadi.dev"`) is a non-empty string (truthy), the evaluation moves to `YT` and returns `"FrontendMaster"`.

### Code Snippet

```javascript
var magic = 1;
function magic() {
  console.log('');
}
magic();

```

---

### Output / Behavior

#### 1. In standard JavaScript (Runtime)

```text
TypeError: magic is not a function

```

#### 2. In TypeScript or linters

```text
SyntaxError / Diagnostic: Duplicate identifier 'magic'.

```

---

### Why this happens

1. **Hoisting Phase (Creation Phase):**

* Both the function declaration `function magic() { ... }` and the variable declaration `var magic` are hoisted.
* In JavaScript, function declarations hoist **first** with their full definition.
* The `var magic` declaration points to the same name and is effectively ignored during hoisting because `magic` is already defined as a function.

1. **Execution Phase (Runtime):**

* Line 1 executes: `magic = 1;`. The variable `magic` (which was the function) is now reassigned to the number `1`.
* Line 2–4 (`function magic() {...}`) was already handled during hoisting and skipped at runtime.
* Line 5 executes: `magic()`. Since `magic` is currently the primitive number `1`, invoking it as a function (`1()`) throws a **`TypeError: magic is not a function`**.

1. **Why TypeScript flags "Duplicate identifier":**

* TypeScript and static analysis tools strictly disallow declaring a variable and a function with the identical identifier in the same scope to prevent this exact runtime failure.

**1. Combining Filter and Map with `flatMap**`

* **Code Snippet:**

```javascript
const arr = [2, 3, 4, 5, 6, 7];

// Question: Square only the even numbers and return the new array
const res1 = arr.filter(x => x % 2 === 0).map(x => x * x);
const res2 = arr.flatMap(x => x % 2 === 0 ? x * x : []);

console.log(res2);

```

* **Question Detail:** How can you filter and transform an array in a single pass using `flatMap` instead of chaining `.filter().map()`?
* **Answer Response:** `[4, 16, 36]`. `flatMap` maps each element and flattens the result by one level. Returning an empty array `[]` flattens to nothing (dropping the item), while returning `x * x` retains the calculated value.

---

**2. Sparse Array Length Calculation**

* **Code Snippet:**

```javascript
const arr = [];
arr[10] = 10;
console.log(arr.length);

arr[100] = 100;
console.log(arr.length);

```

* **Question Detail:** What is the value of `arr.length` after assigning values directly to non-contiguous indices `10` and `100`?
* **Answer Response:** `11` and `101`. In JavaScript, an array's `length` property does not count the total number of assigned items; it always equals `highest numerical index + 1`.

---

**3. Class Method `this` Context Loss**

* **Code Snippet:**

```javascript
class Person {
  constructor(name) {
    this.name = name;
  }
  fn() {
    console.log(this.name);
  }
}

const person = new Person("Mr.X");
const copyFn = person.fn;
copyFn();

```

* **Question Detail:** What happens when an instance method of an ES6 class is detached and invoked directly?
* **Answer Response:** `TypeError: Cannot read properties of undefined (reading 'name')`. ES6 class bodies run in strict mode (`"use strict"`). Detaching the method removes its invocation receiver (`person`), causing `this` to resolve to `undefined` instead of the global object.

---

**4. `var` Function Scope vs Block Scope**

* **Code Snippet:**

```javascript
function isValid(age) {
  if (age) {
    var varMsg = 'valid';
  }
  console.log(varMsg);
}

isValid(21);

```

* **Question Detail:** Is `varMsg` accessible outside the `if` block inside the `isValid` function?
* **Answer Response:** `'valid'`. Variables declared with `var` are function-scoped, not block-scoped. `varMsg` is hoisted to the top of `isValid`, making it accessible anywhere inside the function body.

---

**5. Variable and Function Hoisting Collision**

* **Code Snippet:**

```javascript
var magic = 1;

function magic() {
  console.log('🥺');
}

magic();

```

* **Question Detail:** What is the output when a function declaration and a `var` assignment share the exact same identifier?
* **Answer Response:** `TypeError: magic is not a function`. Function declarations are hoisted first (allocating `magic` as a function). Then, during execution, `magic = 1` overwrites the identifier with the number `1`. Calling `magic()` attempts to invoke a number as a function.

---

**6. Named Function Expression (NFE) Scope**

* **Code Snippet:**

```javascript
[1, 2, 3].map(function magicFn(num) {
  return num * num;
});

magicFn();

```

* **Question Detail:** Can a named function expression passed as a callback be called from the outer scope?
* **Answer Response:** `ReferenceError: magicFn is not defined`. The identifier of a Named Function Expression is bound exclusively to the function's own internal scope (useful for recursion or stack traces) and is never added to the outer scope.

---

**7. Function Expression inside `if` Condition**

* **Code Snippet:**

```javascript
var y = 1;
if (function f() {}) {
  y += typeof f;
}
console.log(y);

```

* **Question Detail:** What evaluates inside the `if` condition and what does `y` become after string addition?
* **Answer Response:** `'1undefined'`. The function expression is truthy, so the block executes. Because it is an expression, `f` is not declared or hoisted in the surrounding scope, causing `typeof f` to evaluate safely to `"undefined"`. Adding `1 + "undefined"` results in string concatenation.

---

**8. Method Context Loss in `setTimeout**`

* **Code Snippet:**

```javascript
const obj = {
  lib: 'React',
  showName: function() {
    console.log(this.lib);
  }
};

obj.showName();
setTimeout(obj.showName, 100);

```

* **Question Detail:** What gets logged by `obj.showName()` versus passing `obj.showName` directly to `setTimeout`?
* **Answer Response:**
* `obj.showName()` logs `'React'` because `obj` is the explicit receiver.
* `setTimeout(obj.showName, 100)` logs `undefined` (in browser non-strict mode) because the function reference is executed in the global context where `this` points to `window`/`global`, where `lib` is undefined.

---

**9. Closure Variable Optimization by V8 Engine**

* **Code Snippet:**

```javascript
function parent() {
  let lang = "js";
  let lib = "React";

  function child() {
    console.log(lang);
    console.log(lib);
  }

  function sibling() {
    console.log("what about me?");
  }

  console.dir(child);
  console.dir(sibling);
}
parent();

```

* **Question Detail:** How does the JavaScript runtime allocate closures for inner functions that do not reference parent variables?
* **Answer Response:** Modern JS engines (like V8) inspect variable usage. `child` retains a closure holding `{ lang, lib }` in its `[[Scopes]]`. `sibling` does not access outer variables, so the engine optimizes memory by omitting the outer scope closure.

---

**10. Promise Value Propagation (Fallthrough)**

* **Code Snippet:**

```javascript
const getData = () => Promise.resolve();

getData()
  .then(() => {
    return "🍎";
  })
  .then()
  .then()
  .catch()
  .then()
  .then()
  .then((data) => {
    console.log(data);
  });

```

* **Question Detail:** What happens when intermediate `.then()` or `.catch()` handlers are invoked without callback arguments?
* **Answer Response:** `'🍎'`. When `.then()` or `.catch()` receives non-function arguments (such as `undefined` or empty), Promise fallthrough occurs, passing the resolved value down the chain unchanged until it hits a valid handler.

**1. Truthiness vs. Loose Equality with Empty Array**

* **Code Snippet:**

```javascript
if ([]) {
  console.log('⭐️');
}

if ([] == true) {
  console.log("⭐️");
} else {
  console.log("🌚");
}

```

* **Question Detail:** What gets logged when evaluating an empty array `[]` in a boolean `if` condition versus loose equality comparison `[] == true`?
* **Answer Response:** Logs `⭐️` followed by `🌚`.
* In `if ([])`, objects (including arrays) are inherently truthy, so the block executes and logs `⭐️`.
* In `[] == true`, loose equality coerces both operands to numbers: `[]` becomes `""` which converts to `0`, and `true` converts to `1`. Since `0 == 1` is `false`, the `else` block runs and logs `🌚`.

---

**2. Array Destructuring Assignment**

* **Code Snippet:**

```javascript
[a] = [2, 3, 4, 5];
console.log(a);

```

* **Question Detail:** What is the value of `a` after array destructuring?
* **Answer Response:** `2`. Array destructuring matches items positionally. Variable `a` captures the first element at index 0 (`2`), ignoring the remaining elements.

---

**3. Converting Dot Notation Path to Nested Object**

* **Code Snippet:**

```javascript
const path = "a.b.c.d.e";

const result = path.split('.').reduceRight((acc, key) => {
  return { [key]: acc };
});

console.log(result);
// Output: { a: { b: { c: { d: 'e' } } } }

```

* **Question Detail:** How do you transform a dot-separated string like `"a.b.c.d.e"` into a deeply nested object `{ a: { b: { c: { d: 'e' } } } }`?
* **Answer Response:** Split the string into keys `['a', 'b', 'c', 'd', 'e']` and apply `Array.prototype.reduceRight()`. Starting from the innermost value `'e'`, wrap each preceding key iteratively into a new object `{ [key]: acc }`.

---

**4. Optional Chaining and Nullish Coalescing**

* **Code Snippet:**

```javascript
let obj;
obj = { a: { b: undefined } };

console.log(obj.a?.b?.c?.d ?? "X");

```

* **Question Detail:** What is the output of chaining optional access (`?.`) through `undefined` with a nullish coalescing fallback (`??`)?
* **Answer Response:** `"X"`. `obj.a.b` evaluates to `undefined`. Optional chaining safely halts at `obj.a?.b?.c` without throwing an error and returns `undefined`. Because the left-hand side is `undefined`, the nullish coalescing operator (`??`) falls back to `"X"`.

---

**5. String Concatenation vs Increment Coercion**

* **Code Snippet:**

```javascript
let n = "20";

console.log(n + 1);  // "201"
console.log(++n);    // 21
console.log(n++);    // 21 (n becomes 22 afterwards)

```

* **Question Detail:** What is logged by the binary `+` operator versus prefix (`++n`) and postfix (`n++`) increment operators on a numeric string?
* **Answer Response:**
* `n + 1` performs string concatenation, resulting in `"201"`.
* `++n` converts `n` to the number `20`, increments it to `21`, and immediately logs `21`.
* `n++` logs the current value (`21`), then increments `n` to `22` in memory.

---

**6. Default Parameters with `null` vs `undefined**`

* **Code Snippet:**

```javascript
function sum(a = 5, b = 7) {
  console.log(a + b);
}

sum(null, 20);

```

* **Question Detail:** Does passing `null` trigger the default parameter value `a = 5` in `sum(null, 20)`?
* **Answer Response:** `20`. Default parameters trigger **only** when an argument is `undefined` or omitted. Passing `null` keeps `a = null`. During arithmetic addition, `null` coerces to `0`, resulting in `0 + 20 = 20`.

---

**7. `NaN` Equality Comparison**

* **Code Snippet:**

```javascript
let a = NaN;
let b = NaN;

console.log(a == b);  // false
console.log(a === b); // false

```

* **Question Detail:** What is returned when comparing two `NaN` values using loose (`==`) and strict (`===`) equality?
* **Answer Response:** `false` for both. By the ECMAScript specification, `NaN` represents an invalid numerical value and is never equal to any value, including another `NaN` (use `Number.isNaN()` or `Object.is()` to check for `NaN`).

---

**8. Function Expression Scope inside `if**`

* **Code Snippet:**

```javascript
var y = 1;
if (function f() {}) {
  y += typeof f;
}
console.log(y);

```

* **Question Detail:** What gets logged when evaluating `typeof` on an inline named function expression defined inside an `if` condition?
* **Answer Response:** `'1undefined'`. Function objects are truthy, so the `if` body runs. Because `function f() {}` is evaluated as an expression inside the condition parentheses, its identifier `f` is never scoped or hoisted to the parent block. Inside the block, `typeof f` safely returns `"undefined"`, producing string concatenation: `1 + "undefined" = "1undefined"`.

* **Code Snippet:**

```javascript
console.log(sagar);

```

* **Question Detail:** What happens when you attempt to log `sagar` without declaring or defining it first?
* **Answer Response:**

```text
Uncaught ReferenceError: sagar is not defined

```

In JavaScript, attempting to access an undeclared identifier in the current execution scope (and up the prototype/scope chain to the global object) throws a runtime `ReferenceError`.

*(Note: If `typeof sagar` were used instead, it would safely evaluate to `"undefined"` without throwing).*

**1. Object Lookup and Prototype Pollution Vulnerability (Image 1)**

* **Code Snippet:**

```javascript
const users = {
  frontendmaster: {},
  rahul: {}
};

let name = 'rahul'; // Dynamic input

if (users[name]) {
  console.log('BOSS');
} else {
  console.log('NOT FOUND');
}

```

* **Question Detail:** What happens when looking up `name` directly on `users`, and why can checking properties like `'toString'` or `'constructor'` produce false positives?
* **Answer Response:** Logs `'BOSS'`. Since `users['rahul']` resolves to `{}` (a truthy object), the `if` block executes.
* *Gotcha:* If `name` comes from user input and evaluates to standard Object prototype keys (e.g., `'toString'`), `users[name]` resolves truthy to `Object.prototype.toString`. To safely check for own keys, use `Object.hasOwn(users, name)` or create the dictionary with `Object.create(null)`.

---

**2. Destructuring Property Aliasing and Multiple Bindings (Image 2)**

* **Code Snippet:**

```javascript
const obj = { a: 'JS' };

const { a, a: b, a: c } = obj;

console.log(a, b, c);

```

* **Question Detail:** Can a single object property be destructured and assigned to multiple variables simultaneously?
* **Answer Response:** `'JS' 'JS' 'JS'`. JavaScript destructuring allows extracting the same property multiple times. `{ a }` binds property `a` to variable `a`, while `{ a: b }` and `{ a: c }` alias property `a` to variables `b` and `c` respectively.

---

**3. Implicit Global and Expression Evaluation Order (Image 3)**

* **Code Snippet:**

```javascript
var finalScore = 1 + score;
score = 88;

console.log(finalScore);

```

* **Question Detail:** What error occurs when `score` is referenced in the arithmetic expression before assignment without prior declaration?
* **Answer Response:** `ReferenceError: score is not defined`. Unlike `var` declarations, undeclared assignments (`score = 88`) are not hoisted. When evaluating `1 + score` from left to right, JavaScript attempts to read the non-existent identifier `score`, immediately throwing a `ReferenceError`.

---

**4. Adding a Global `.length` Getter to All Objects (Image 4)**

* **Code Snippet:**

```javascript
// Defining a dynamic key-count getter on Object prototype
Object.defineProperty(Object.prototype, 'length', {
  get() {
    return Object.keys(this).length;
  },
  configurable: true,
  enumerable: false
});

const obj = {
  name: 'Silver Surfer',
  vilain: 'Galactus'
};

console.log(obj.length); // 2

```

* **Question Detail:** Why does plain `obj.length` log `undefined` by default, and how can you make every object return its key count via `.length`?
* **Answer Response:** Plain objects do not inherit a `length` property from `Object.prototype`. To enable it universally, define a getter on `Object.prototype` using `Object.defineProperty()`, which counts own enumerable keys using `Object.keys(this).length`.

Here are the explanations and answers for the JavaScript/React interview questions shown in the images:

---

### 1. Comma Operator & IIFE Output (`8.37.39 PM.jpg`)

```javascript
let a;
let b;

a = 1;
b = (a++, a++, a => a + 1)(a);
console.log(b);

```

* **Step-by-step breakdown:**

1. `a = 1`.
2. Inside `(a++, a++, a => a + 1)` the **comma operator** evaluates each expression from left to right and returns the value of the last operand:

* `a++` executes $\rightarrow$ returns 1, `a` becomes 2.
* `a++` executes $\rightarrow$ returns 2, `a` becomes 3.
* `a => a + 1` is evaluated and returned as the final value (an arrow function).

1. The whole expression simplifies to `(a => a + 1)(a)`.
2. Since `a` is now `3`, calling `(3 => 3 + 1)` yields `4`.

* **Output:** `4`

---

### 2. `this` Context in `setTimeout` (`8.43.00 PM.jpg`)

```javascript
const obj = {
  lib: 'React',
  showName: function() {
    console.log(this.lib);
  }
};

obj.showName();
setTimeout(obj.showName, 100);

```

* **`obj.showName()`:** Method invocation where `this` refers to `obj`.
$\rightarrow$ Logs: `'React'`
* **`setTimeout(obj.showName, 100)`:** Passing `obj.showName` passes a reference to the function. When invoked later by the timer callback, it executes in global/default context where `this` is `window` (or `undefined` in strict mode). `this.lib` is `undefined`.
$\rightarrow$ Logs: `undefined`

---

### 3. Closure Scope in V8 (`8.43.57 PM.jpg`)

```javascript
function parent() {
  let lang = "js";
  let lib = "React";

  function child() {
    console.log(lang);
    console.log(lib);
  }

  function sibling() {
    console.log("what about me?");
  }

  console.dir(child);
  console.dir(sibling);
}

```

* **`child` Closure:** `child` references `lang` and `lib`. Its internal `[[Scopes]]` contains a `Closure (parent)` holding `{ lang: "js", lib: "React" }`.
* **`sibling` Closure:** Modern JS engines (like V8) optimize memory by only retaining closed-over variables that a function actually references. Since `sibling` does not access `lang` or `lib`, it will **not** retain the parent lexical scope closure in `[[Scopes]]`.

---

### 4. Unused `useCallback` Hook (`8.44.07 PM.png`)

```jsx
function App() {
  const a = useCallback(() => {}, []);
  const b = useCallback(() => {}, []);

  return (
    <div>
      <Product a={a} />
    </div>
  );
}

```

* **Observation:** `b` is memoized via `useCallback` but is never passed as a prop, attached to a listener, or used in dependencies.
* **Takeaway:** Unnecessary memory/reconciliation overhead. Also, `Product` will still re-render when `App` re-renders unless `Product` is wrapped in `React.memo(Product)`.

---

### 5. Event Listener Cleanup Bug vs. Fix (`8.45.01`, `8.45.22`, `8.45.45`)

* **Bug (`8.45.01`):** An inline anonymous function `() => {...}` is passed to `addEventListener`. Passing a new anonymous function `() => {...}` to `removeEventListener` references a **different function instance in memory**, so the listener is never removed (causing a memory leak).
* **Fix 1 (`8.45.22`):** Pass a named function reference `handleDocumentClick` to both `addEventListener` and `removeEventListener`.
* **Fix 2 (`8.45.45` - Modern API):** Pass an `AbortController` signal to `addEventListener({ signal: controller.signal })` and invoke `controller.abort()` in the cleanup return.

---

### 6. Boolean Coercion vs. Loose Equality (`8.46.59 PM.png`)

```javascript
if ([]) {
  console.log('⭐');
}

if ([] == true) {
  console.log("⭐");
} else {
  console.log("🌚");
}

```

* **Block 1 (`if ([])`):** Any object/array is **truthy** in JavaScript $\rightarrow$ Logs: `⭐`
* **Block 2 (`if ([] == true)`):** Abstract Equality Comparison:

1. `true` converts to number $\rightarrow$ `1` (`[] == 1`).
2. `[]` converts to primitive via `[].toString()` $\rightarrow$ `""` (`"" == 1`).
3. `""` converts to number $\rightarrow$ `0` (`0 == 1`).
4. `0 === 1` is `false` $\rightarrow$ enters `else`.

* **Output:**

```text
⭐
🌚

```

---

### 7. Custom Button Accessibility (`8.47.37`, `8.47.41`)

* **Issues with custom `<div role="button">`:**
* Requires explicit `tabIndex="0"` for keyboard focusability.
* Native `<button>` responds to both **Enter** and **Space**, whereas custom divs must manually handle both key events.
* In `8.47.41`, adding `aria-label="Click Me"` is redundant when direct text content `"Click Me"` is already present within the tag (though required if using icon-only buttons).
* **Best Practice:** Use a semantic `<button>` instead of recreating accessibility via `<div>`.

Here are the explanations and answers for the new set of JavaScript and CSS interview questions:

---

### 1. CSS Specificity & Syntax Comparison (`8.37.53 PM.png`)

```css
div span {
  color: 'red'; /* Selector: 2 Type Selectors (div, span) */
}

.box .title {
  color: 'red'; /* Selector: 2 Class Selectors (.box, .title) */
}

```

* **Specificity Comparison:**
* `div span` has a specificity score of **`(0, 0, 2)`** (two elements).
* `.box .title` has a specificity score of **`(0, 2, 0)`** (two classes).
* **Winner:** `.box .title` has higher specificity and wins the cascade.

* **Syntax Error Note:** In CSS, named colors must not be wrapped in quotes (`color: red;`). Single quotes (`'red'`) will invalidate the CSS rule in standard browsers.

---

### 2. Object `valueOf` Implicit Type Coercion (`8.43.42 PM.png`)

```javascript
const a = {
  valueOf: () => 2
};

console.log(a == 2);
console.log(a + 3);
console.log(a > 1);

```

* **Concept:** When an object is used in arithmetic or loose equality comparisons with primitives, JavaScript's internal `ToPrimitive` algorithm calls the object's `valueOf()` method first.
* **Evaluation:**

1. `a == 2` $\rightarrow$ `2 == 2` $\rightarrow$ **`true`**
2. `a + 3` $\rightarrow$ `2 + 3` $\rightarrow$ **`5`**
3. `a > 1` $\rightarrow$ `2 > 1` $\rightarrow$ **`true`**

* **Output:**

```text
true
5
true

```

---

### 3. Enum Performance: Numbers vs. Strings (`8.44.35 PM.png`)

* **String Comparison (`'ADMIN' === usr`):** Compares character-by-character (or interned string pointers in V8).
* **Number/Integer Comparison (`1 === usr`):** Compares primitive integers directly at the CPU register / byte level.
* **Verdict:** **Numbers are faster** (indicated by the `FAST` truck). Integer comparison is computationally cheaper, uses less memory, and allows JavaScript engines to perform faster branch optimizations.

---

### 4. Accessibility: Clickable `<div>` without Keyboard Support (`8.47.14 PM.png`)

```jsx
<div onClick={() => {}}>Click Me</div>

```

* **Problem:** A raw `<div>` with an `onClick` listener is **inaccessible** to keyboard users and screen readers:

1. **Not Focusable:** It cannot receive focus using the Tab key.
2. **No Keyboard Trigger:** Pressing Enter or Space will not trigger `onClick`.
3. **No Screen Reader Semantics:** Screen readers announce it as plain text rather than an interactive button.

* **Best Practice:** Always use a native `<button>` element instead.

---

### 5. Multi-Property Object Destructuring & Aliasing (`8.47.59 PM.png`)

```javascript
const obj = { a: 'JS' };

const { a, a: b, a: c } = obj;

console.log(a, b, c);

```

* **Step-by-step breakdown:**
* `a` extracts `obj.a` into a variable named `a` (`'JS'`).
* `a: b` extracts `obj.a` and assigns it to a newly declared variable named `b` (`'JS'`).
* `a: c` extracts `obj.a` and assigns it to a newly declared variable named `c` (`'JS'`).

* **Output:**

```text
JS JS JS

```

Here are the answers and step-by-step explanations for each code snippet:

---

### 1. Default Form Button Behavior (`8.50.08 PM.png`)

```html
<form>
  <input type="text" name="fName" />
  <button>Save</button>
</form>

```

* **Core Concept:** Any `<button>` inside a `<form>` defaults to `type="submit"` if no `type` attribute is provided.
* **Result:** Clicking `Save` automatically triggers a form submit event, which refreshes the page or executes the `action` attribute.
* **Fix (if not submitting):** Explicitly add `type="button"` (`<button type="button">Save</button>`).

---

### 2. Derived State Anti-Pattern in React (`8.51.01 PM.png`)

```jsx
function Cart({ itemCount }) {
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    setDiscount(itemCount * 1.5);
  }, [itemCount]);

  return <h1>Discount Give ${discount}</h1>;
}

```

* **The Problem:** Using `useEffect` + `useState` to calculate values from existing props is an **anti-pattern**. It triggers an unnecessary secondary re-render every time `itemCount` changes.
* **Optimized Solution:** Calculate derived state directly in the component body during render:

```jsx
function Cart({ itemCount }) {
  const discount = itemCount * 1.5;
  return <h1>Discount Give ${discount}</h1>;
}

```

---

### 3. `NaN` Equality Rules (`8.51.26 PM.png`)

```javascript
let a = NaN;
let b = NaN;

console.log(a == b);
console.log(a === b);

```

* **Core Concept:** According to the IEEE 754 standard and JavaScript specification, `NaN` represents an invalid numerical value and is **never equal to anything, including itself**.
* **Output:**

```text
false
false

```

* *(Note: `Object.is(NaN, NaN)` or `Number.isNaN()` is used to reliably check for `NaN`)*.

---

### 4. Postfix Increment vs. Value Assignment (`8.51.42 PM.png`)

```javascript
let a = 10;
let b = a++;

console.log(a + b);

```

* **Step-by-step:**

1. `let b = a++` $\rightarrow$ The postfix increment evaluates to the current value of `a` (which is `10`) and assigns it to `b`, then increments `a` to `11`.
2. `a = 11`, `b = 10`.
3. `a + b = 11 + 10 = 21`.

* **Output:** `21`

---

### 5. String Immutability (`8.51.49 PM.png`)

```javascript
let name = "JS";
name[1] = "Q";

console.log(name);

```

* **Core Concept:** Primitive strings in JavaScript are **immutable**. Index access `name[1]` is read-only.
* **Result:** The mutation `name[1] = "Q"` silently fails (or throws a `TypeError` in strict mode). `name` remains unchanged.
* **Output:** `JS`

---

### 6. Implicit Form Submission via Enter Key (`8.52.02 PM.png`)

```html
<form onsubmit="submitForm(event)">
  <input name="fName" type="text" />
</form>

```

* **Core Concept:** When a `<form>` contains a single text `<input>`, pressing the Enter key inside the input automatically submits the form even without an explicit `<button>` or `<input type="submit">`.
* **Fix:** In `submitForm(event)`, call `event.preventDefault()` to stop unwanted page reloads.

---

### 7. Prefix vs. Postfix Increment Operator (`8.52.54 PM.png`)

```javascript
let num = 1;

const sum = ++num + num++;

console.log(sum);

```

* **Step-by-step:**

1. `++num` (Prefix): Increments `num` to `2` first, evaluates to `2`.
2. `+` operator.
3. `num++` (Postfix): Evaluates to the current value of `num` (`2`), then increments `num` to `3`.
4. `sum = 2 + 2 = 4`.

* **Output:** `4`

---

### 8. Implicit String Coercion & Left-to-Right Evaluation (`8.53.01 PM.png`)

```javascript
console.log("2" + 1 + 1);
console.log(2 + 1 + "1");

```

* **Line 1 (`"2" + 1 + 1`):**
* Evaluates left to right: `"2" + 1` triggers string concatenation $\rightarrow$ `"21"`.
* `"21" + 1` triggers string concatenation $\rightarrow$ `"211"`.

* **Line 2 (`2 + 1 + "1"`):**
* Evaluates left to right: `2 + 1` performs numeric addition $\rightarrow$ `3`.
* `3 + "1"` triggers string concatenation $\rightarrow$ `"31"`.

* **Output:**

```text
211
31

```

---

### 9. Event Trustworthiness (`event.isTrusted`) (`8.54.04 PM.png`)

```javascript
function pay(event) {
  if (event.isTrusted) {
    alert("1000INR Paid.💰");
  } else {
    alert("Fraud Alert 🙅‍♀️");
  }
}

```

* **Core Concept:** `event.isTrusted` is a read-only boolean property provided by the browser:
* **`true`:** The event was initiated by an actual human user interaction (e.g., real mouse click or key press).
* **`false`:** The event was synthetic or programmatic (e.g., triggered via `element.click()`, `dispatchEvent()`, or automated bot scripts).

* **Takeaway:** It provides client-side protection against unauthorized bot clicks/scripted payments.
