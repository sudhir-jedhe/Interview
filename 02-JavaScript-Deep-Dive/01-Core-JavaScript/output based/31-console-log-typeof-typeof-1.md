# console.log(typeof typeof 1)

Here are the detailed breakdowns and outputs for each image:

---

### 1. `console.log(typeof typeof 1)`

* **Output:** `"string"`
* **Explanation:**

1. `typeof 1` evaluates to the string `"number"`.
2. `typeof "number"` evaluates to `"string"`. The result of any `typeof` operator is always a string.

---

### 2. `const [y] = numbers;`

* **Output:** `1`
* **Explanation:**
* This is array destructuring. `const [y] = numbers;` assigns the first element (`numbers[0]`) to variable `y`.

---

### 3. Function Hoisting vs. Variable Assignment

```javascript
function greet() { console.log("First"); }
var greet = function() { console.log("Second"); };
greet();

```

* **Output:** `"Second"`
* **Explanation:**

1. Function declarations are hoisted first along with their definitions.
2. Next, `var greet` declaration is hoisted (which already points to the function).
3. During execution, `greet` is reassigned to the anonymous function expression logging `"Second"`. Calling `greet()` invokes the reassigned function.

---

### 4. Object Spread Shallow Copy

```javascript
const obj1 = { name: "Mohit", age: 30 };
const obj2 = { ...obj1 };
obj2.name = "Rahul";
console.log(obj1.name);

```

* **Output:** `"Mohit"`
* **Explanation:**
* The spread operator `{ ...obj1 }` creates a shallow copy of `obj1` at a new memory address. Mutating `obj2.name` does not affect `obj1.name`.

---

### 5. Multiple Closures Independent State (Closure Interview Trick)

```javascript
const fn1 = outer();
fn1();
fn1();
const fn2 = outer();
fn2();

```

* **Output:**

```text
1
2
1

```

* **Explanation:**
* Each invocation of `outer()` creates an independent lexical environment with its own `count` variable initialized to `0`.
* `fn1()` increments its own `count` twice ($0 \to 1 \to 2$).
* `fn2()` gets a fresh closure with its own `count` starting at $0$ and increments to $1$.

---

### 6. Variable Hoisting Shadowing Inside Function

```javascript
var x = 10;
function demo() {
  console.log(x);
  var x = 20;
}
demo();

```

* **Output:** `undefined`
* **Explanation:**
* Inside `demo()`, the local declaration `var x` is hoisted to the top of the function scope as `undefined`, shadowing the global `x = 10`.
* When `console.log(x)` executes, the local `x` exists but has not yet been assigned the value `20`.

---

### 7. Issue in `fetchData()`

* **The Issue:** Mixing `async/await` with `.then()` unnecessarily, and `fetch` does not throw an error for HTTP error status codes (like 404 or 500).
* **Fix:**

```javascript
async function fetchData() {
  try {
    const response = await fetch("https://api.example.com/data");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.error("Error:", err);
  }
}

```

---

### 8. Lost `this` Context

```javascript
const user = {
  name: "Alex",
  greet() {
    console.log(`Hello, ${this.name}`);
  }
};
const greetFn = user.greet;
greetFn();

```

* **Output:** `"Hello, undefined"` (or `"Hello, "` in non-strict browser environments where `window.name` is an empty string)
* **Explanation:**
* Extracting `user.greet` into a standalone variable removes its object reference. When invoked as `greetFn()`, `this` defaults to `window` (or `undefined` in strict mode), losing access to `user.name`.

---

### 9. Postfix Increment in Closures

```javascript
const c1 = counter();
const c2 = counter();
c1();
c1();
c2();
c1();

```

* **Output:**

```text
0
1
0
2

```

* **Explanation:**
* `console.log(count++)` uses the **postfix increment**: it returns/logs the current value *before* incrementing it in memory.
* 1st `c1()`: logs `0`, `count` becomes `1`.
* 2nd `c1()`: logs `1`, `count` becomes `2`.
* 1st `c2()`: logs `0`, its separate `count` becomes `1`.
* 3rd `c1()`: logs `2`, `count` becomes `3`.

---

### 10. `useEffect` with Object Literal Dependency `[{}]`

* **Answer:** **It will run again on every click (every render).**
* **Explanation:**
* The dependency array is `[{}]`. On every re-render triggered by `setIsOn`, React creates a brand-new object literal `{}` with a new memory reference.
* React compares dependencies using `Object.is({}, {})`, which evaluates to `false`. Because the reference changes on every render, the effect executes on every single click.

Here are the step-by-step solutions and outputs for each image:

---

### 1. Arrow Function vs. Normal Function (`this` binding)

* **Output:**

```text
1
undefined

```

* **Explanation:**
* `obj.getA()`: Standard method shorthand where `this` refers to `obj`, logging `obj.a` (`1`).
* `obj.getB()`: Arrow functions inherit `this` lexically from their enclosing scope (which is the outer global scope / `window`, not the object literal), logging `undefined`.

---

### 2. Async `forEach` Execution Order

* **Output:**

```text
done
processed 1
processed 2
processed 3

```

* **Explanation:**
* `Array.prototype.forEach` is synchronous and does not wait for async callbacks or `await` inside them.
* It fires off all three iterations simultaneously, immediately moves on, and logs `'done'`.
* After the 10ms timeout elapses, the resolved timers log `'processed' 1`, `'processed' 2`, and `'processed' 3`.

---

### 3. Event Bubbling in React

* **Output (when clicking the button):**

```text
BUTTON clicked
SECTION clicked
DIV clicked

```

* **Explanation:**
* By default, DOM/React events bubble upwards through ancestor elements from child to parent: `<button>` $\to$ `<section>` $\to$ `<div>`.

---

### 4. `setTimeout` Context Loss

* **Output:**

```text
Clicked undefined

```

* **Explanation:**
* Passing `button.click` as a callback to `setTimeout` detaches the method from its host object `button`.
* When invoked after 1000ms, `this` points to the global object (`window` or `Timeout`), where `this.count` is `undefined`.

---

### 5. React Asynchronous State Update

* **Output:**

```text
Hello

```

* **Explanation:**
* State updates in React are asynchronous and scheduled for the next render.
* `setText("Hi")` does not instantly mutate `text` in the current execution frame, so `console.log(text)` logs the initial value (`"Hello"`).

---

### 6. Closure and Object Getter Mutation

* **Output:**

```text
GET 5
GET 6
5

```

* **Explanation:**
* `a.value` (1st access): Triggers the getter, logging `'GET' 5`. It accesses the closure variable `x` and increments it from $5 \to 6$.
* `a.value` (2nd access): Triggers the getter, logging `'GET' 6`. It increments the closure variable `x` from $6 \to 7$.
* `console.log(a.x)`: Refers to the static property `x` created on object creation, which remains `5`.

---

### 7. `React.memo` with Inline Array Prop

* **Answer:** **Yes, the `Child` component will re-render.**
* **Explanation:**
* `React.memo` performs a shallow comparison of props (`prevProps.items === nextProps.items`).
* Passing an inline array literal `items={[1, 2, 3]}` allocates a new array reference on every render of `App`, causing the shallow equality check to fail. *(To prevent this, use `useMemo` or move the array outside the component).*

---

### 8. Microtasks, Macrotasks, and Lifecycle Order

* **Output:**

```text
render: A
A
micro: A
render: B
timeout: A

```

* **Explanation:**

1. **Initial Render:** Evaluates component body $\to$ logs `render: A`.
2. **Mount Phase:** React fires `useEffect`.

* Schedules `setValue("B")` for next render.
* Logs `value` $\to$ `A`.
* Queues microtask (`Promise.then`) and macrotask (`setTimeout`).

1. **Microtask Queue:** Runs before browser repaints/next tasks $\to$ logs `micro: A`.
2. **Re-render:** Scheduled `setValue("B")` executes component body $\to$ logs `render: B`.
3. **Macrotask Queue:** `setTimeout` callback runs from the first effect execution $\to$ logs `timeout: A`.

---

### 9. Multiple Simultaneous Promises

* **Answer:** **A) `Promise.all()**`
* **Explanation:**
* `Promise.all([p1, p2, ...])` fires all requests simultaneously in parallel and waits until **all** promises have successfully resolved before continuing.

---

### 10. Immutable Array State Update

* **Solution:**

```javascript
const addItem = () => {
  setItems((prevItems) => [...prevItems, "C"]);
};

```

* **Explanation:**
* Uses the array spread operator `[...prevItems, "C"]` to create a new array reference without mutating the original state array directly.
Here are the step-by-step solutions and outputs for each snippet:

---

### 1. JavaScript #21: Event Loop Order (`setTimeout` vs `Promise` vs Sync)

* **Output:**

```text
0
1
2

```

* **Explanation:**

1. `inc()` is synchronous $\to$ logs `0`, increments `count` to `1`.
2. `Promise.resolve().then(inc)` is a **microtask** $\to$ executes next in the event loop, logs `1`, increments `count` to `2`.
3. `setTimeout(inc, 0)` is a **macrotask** $\to$ executes last after the microtask queue clears, logs `2`, increments `count` to `3`.

---

### 2. Local Variable vs `useState` Re-render

* **Rendered on Screen:**

```text
Counter: 1
Num : 0

```

* **Explanation:**
* Initial render initializes `count = 0` and local variable `num = 0`.
* `useEffect` runs after mount: calls `setCount(0 + 1)` and sets local `num = 2`.
* The state update triggers a component re-render.
* During the re-render, the entire function executes again from the top, resetting the plain local variable `let num = 0;`, while `count` preserves its updated state (`1`).

---

### 3. React #35: State Mutation Bug with `shift()`

* **What Happens:** The UI **does not update / remove the item** on click.
* **Explanation:**
* `const newList = list;` copies the array reference, not the array itself.
* `newList.shift()` directly mutates the original state array in place.
* When `setList(newList)` is called, React performs a shallow reference equality check (`Object.is(prevList, nextList)`). Since both refer to the exact same array in memory, React sees no change and skips re-rendering.
* **Fix:** `setList(list.slice(1))` or `setList([...list.slice(1)])`.

---

### 4. Block Scope vs Function Scope (`var`, `let`, `const`)

* **Output:** `ReferenceError: b is not defined`
* **Explanation:**
* `var a` is function-scoped, so it is accessible outside the block inside `details()`.
* `let b` and `const c` are **block-scoped** and only exist inside `{ ... }`.
* When `console.log(a, b, c)` tries to access `b`, JavaScript throws a `ReferenceError` and execution halts immediately.

---

### 5. `hoisting.js`: Variable Hoisting vs Function Hoisting

* **Output:** `ReferenceError: Cannot access 'b' before initialization`
* **Explanation:**

1. Function declarations (`function a() {}`) are hoisted with full definitions.
2. `var a` is hoisted as `undefined` (but overshadowed by the hoisted function declaration).
3. `let b` and `const c` are hoisted into the **Temporal Dead Zone (TDZ)**.
4. Execution starts at line 3: `console.log(a)` would evaluate to `[Function: a]`, but line 4 (`console.log(b)`) tries to access `b` while in its TDZ, throwing a fatal `ReferenceError`.

---

### 6. JavaScript #44: `async/await` Microtask Scheduling

* **Output:**

```text
start
A
end
B

```

* **Explanation:**

1. `console.log('start')` runs synchronously $\to$ logs `'start'`.
2. `f()` is invoked: runs synchronously up until the first `await` $\to$ logs `'A'`.
3. `await 1` wraps `1` in a resolved Promise and yields execution back to the caller.
4. `console.log('end')` executes synchronously $\to$ logs `'end'`.
5. The synchronous call stack empties; the resolved microtask resumes execution inside `f()` $\to$ logs `'B'`.

---

### 7. React App State & Effect Execution

* **Console Logs:**

```text
Render: 0
Effect: 0
Render: 1

```

* **Rendered on Screen:** `1`
* **Explanation:**

1. **Mount:** `App()` runs with `count = 0` $\to$ logs `"Render: 0"`.
2. **Effect Run:** `useEffect` executes after mount $\to$ queues `setCount(0 + 1)` and logs `"Effect: 0"` (referencing `count` from the initial render's closure).
3. **Re-render:** Scheduled state update triggers re-render with `count = 1` $\to$ logs `"Render: 1"`.
4. UI paints `<h1>1</h1>`.

---

### 8. React #15: `useRef` Mutated During Render

* **Output (in Console):**
* In React Strict Mode (Dev): `1`, `2`
* In Production: `1`

* **Rendered on Screen:** Nothing (`null`)
* **Explanation:**
* Mutating `useRef` during the render phase (`data.current.count++`) modifies the mutable ref object immediately without triggering a re-render.
* In standard execution, it logs `1`. (In React Dev Strict Mode, components render twice to detect side effects, logging `1` then `2`).

---

### 9. Floating Label Implementation (CSS/React Mechanism)

* **How It Works:**
* Leverages the CSS `:focus` and `:not(:placeholder-shown)` pseudo-classes or a React state toggle (`isFocused || value`).
* When focused/filled, the `<label>` translates upwards, reduces `font-size`, and overlays the top input border.

---

### 10. JavaScript #17: Self-Overwriting Function

* **Output:**

```text
Hi
Hello

```

* **Explanation:**
* 1st `greet()` call: Executes the original function declaration $\to$ logs `'Hi'`, then reassigns the global identifier `greet` to the anonymous function expression.
* 2nd `greet()` call: Invokes the newly reassigned function $\to$ logs `'Hello'`.
Here are the outputs and step-by-step explanations for each snippet:

---

### 1. Nested Block Scope Variable Shadowing

* **Output:**

```text
30
20
10

```

* **Explanation:**
* Each pair of curly braces `{ ... }` creates a distinct lexical block scope.
* Inside the innermost block, `let a = 30` shadows the outer variables $\to$ logs `30`.
* After exiting the inner block, the middle block's `let a = 20` is accessed $\to$ logs `20`.
* In the outermost scope, the global `let a = 10` is accessed $\to$ logs `10`.

---

### 2. State Batching with Direct Values (Question #12)

* **Output / Result:** `count` becomes **`1`** (only increments once).
* **Explanation:**
* In React, `count` is captured from the current render closure (`0`).
* Calling `setCount(count + 1)` three times evaluates to `setCount(0 + 1)` three times.
* React batches these state updates, and the final evaluated value applied is `1`. *(To increment by 3, functional updates `setCount(prev => prev + 1)` must be used).*

---

### 3. Object Keys String Coercion

* **Output:** `456`
* **Explanation:**
* Plain JavaScript object keys must be strings or symbols.
* When an object is used as a property key (`a[b]` or `a[c]`), JavaScript automatically converts it via `toString()`, producing `"[object Object]"`.
* Therefore, `a[b] = 123` sets `a["[object Object]"] = 123`.
* Next, `a[c] = 456` overwrites `a["[object Object]"] = 456`.
* Accessing `a[b]` retrieves `a["[object Object]"]`, which is `456`.

---

### 4. Duplicate Keys in Static Fragment (`REACT #11`)

* **Output / Behavior:** Renders **`Hello`** and **`World`**, but prints a **Console Warning**:

```text
Warning: Encountered two children with the same key, `1`. Keys should be unique so that components maintain their identity across updates.

```

* **Explanation:**
* Duplicate sibling keys do not stop initial rendering, but they violate React's reconciliation contract and trigger a runtime warning in development.

---

### 5. `useMemo` with Empty Dependency Array (`React #19`)

* **What Happens:** The value **does not change** (it remains the initial random number).
* **Explanation:**
* `useMemo(() => Math.random(), [])` computes its value only once during initial mount.
* Clicking **Update State** triggers a component re-render via `setNum`, but because the dependency array `[]` is empty, `useMemo` returns the cached value.

---

### 6. React Falsy/Primitive Values Rendering (`RenderRiddle`)

* **Rendered on Screen:** `XY0`
* **Explanation:**
* In React JSX:
* `"X"` and `"Y"` render as text.
* `false` and `null` (along with `undefined` and booleans) are ignored and render **nothing**.
* The number `0` is a valid primitive number and **does render**.

* Result in DOM: `<div>XY0</div>` $\to$ displays **XY0**.

---

### 7. Closure Staleness in `setTimeout` (`React #24`)

* **Output:** `"React"`
* **Explanation:**
* `updateMsg` captures the current render's state variable `msg` (`"React"`) in its closure.
* Calling `setMsg("Tech Interview Hub")` schedules a re-render for the next frame, but it does not mutate the local `msg` binding in the current function execution.
* When `setTimeout` executes 1 second later, it reads the captured value `"React"`.

---

### 8. Array Reference Copy and Mutation

* **Output:**

```text
true
[1, 2, 3, 4]

```

* **Explanation:**
* `let y = x;` assigns the reference of the array in memory to `y`, not a new copy.
* `y.push(4)` directly mutates the shared underlying array.
* `x === y` evaluates to `true` because both variables point to the exact same reference.
* `console.log(x)` logs the mutated array `[1, 2, 3, 4]`.

---

### 9. Duplicate String Keys in App (`App.js`)

* **Output / Behavior:** Renders both **`Hello`** and **`World`**, accompanied by a **Console Warning** about non-unique keys (`'ele'`).
* **Explanation:**
* Identical to case #4, duplicate static string keys on siblings are rendered, but React flags a warning for unpredictable future reconciliation diffing.

---

### 10. Default Parameter Expression Evaluation (`argument.js`)

* **Output:** `"Mohit"`
* **Explanation:**
* Default parameter expressions (`name = check()`) are evaluated **lazily at runtime only when the argument is `undefined` or omitted**.
* Because `"Mohit"` is explicitly passed as an argument, `check()` is never invoked, no error is thrown, and `"Mohit"` is returned and logged.

Here are the exact outputs and step-by-step solutions for each screenshot:

---

### 1. JavaScript #49: Comma Operator (`illusion()`)

* **Output:** `6`
* **Explanation:**
* The comma operator evaluates each expression from left to right and returns the value of the **last** operand.
* `(a = 5)` assigns `5` to global `a`.
* `(b = [20])` assigns `[20]` to global `b` (an array with `length = 1`).
* `(a + b.length)` evaluates to `5 + 1 = 6` and is returned.

---

### 2. `this` inside Method vs `setTimeout` Arrow Callback

* **Output:**

```text
Mohit
Mohit
``` *(after 1000ms)*

```

* **Explanation:**
* `obj.show()` is called with `obj` as receiver $\to$ logs `Mohit`.
* Arrow functions do not bind their own `this`; they inherit `this` lexically from the enclosing execution context (`show`), which points to `obj`. Thus, `this.name` inside the timeout callback still logs `Mohit`.

---

### 3. Prefix vs Postfix Increment (`Part - 16`)

* **Output:**

```text
0
2

```

* **Explanation:**
* `console.log(number++)`: Postfix operator returns the current value (`0`) before incrementing (`number` becomes `1`).
* `console.log(++number)`: Prefix operator increments `number` first ($1 \to 2$) and returns the new value (`2`).

---

### 4. JavaScript #41: Object Reference vs Reassignment

* **Output:** `5`
* **Explanation:**
* `obj2.a = 5` mutates the property on the object shared by both `obj1` and `obj2`.
* `obj2 = { a: 10 }` reassigns variable `obj2` to a brand-new object in memory, breaking its link to `obj1`.
* `obj1.a` remains `5`. *(Note: `const obj2` cannot be reassigned in standard execution and will throw a `TypeError: Assignment to constant variable`; assuming `let`, the answer is `5`).*

---

### 5. `default_parameters.js`: Default Parameters with `undefined` vs `null`

* **Output:**

```text
40
50
30

```

* **Explanation:**
* `sum()`: Both `x` and `y` default to `20` $\to 20 + 20 = 40$.
* `sum(undefined, 30)`: Passing `undefined` triggers the default parameter for `x` (`20`), while `y = 30` $\to 20 + 30 = 50$.
* `sum(null, 30)`: `null` is a valid value, so default parameter is **not** triggered. `null + 30` coerces `null` to `0` $\to 0 + 30 = 30$.

---

### 6. `comma_operator.js`: Comma Operator Evaluation

* **Output:** `6`
* **Explanation:**
* Same snippet as #1: `a = 5`, `b = [20]` (length 1) $\to$ returns $5 + 1 = 6$.

---

### 7. Variable Hoisting with `let` and Temporal Dead Zone (TDZ)

* **Output:** `ReferenceError: Cannot access 'numb' before initialization`
* **Explanation:**
* `let` declarations are hoisted but uninitialized in the **Temporal Dead Zone (TDZ)** from the start of the block until the declaration line.
* Accessing or assigning `numb = 6` before `let numb;` violates TDZ rules and throws a `ReferenceError`.

---

### 8. Count Frequency of Each Character

* **JavaScript Solution Code:**

```javascript
let string = "My name is mohit Kumar decodes and I am a sr. software engineer";

const frequency = {};
for (const char of string) {
  frequency[char] = (frequency[char] || 0) + 1;
}

console.log(frequency);

```

---

### 9. Event Loop Execution Order with `setTimeout`

* **Output:**

```text
1
4
3
2

```

* **Explanation:**

1. Synchronous calls: `console.log(1)` then `console.log(4)` run immediately.
2. `setTimeout(..., 0)` callback enters macrotask queue and executes on the next tick $\to$ logs `3`.
3. `setTimeout(..., 1000)` callback executes after its minimum 1-second delay $\to$ logs `2`.

---

### 10. `var` Scoping Inside Plain Block

* **Output:**

```text
5
10

```

* **Explanation:**
* `var` is **function-scoped**, not block-scoped. The `{ ... }` block does not create a new scope for `var a`.
* `var a = 10` inside the block overwrites the existing outer `a`.
* The first `console.log(a)` runs before line 5 executes, seeing `a = 5`.
* After `a = 10` is assigned, the second `console.log(a)` logs `10`.

Here are the step-by-step solutions and outputs for each snippet:

---

### 1. Object Property Key Conversion (`Screenshot 2026-08-24 at 5.30.26 AM`)

* **Output:**

```text
a
a

```

* **Explanation:**
* Object keys in JavaScript are converted to strings.
* `obj[1]` coerces the number `1` to the string `"1"`.
* Both `obj[1]` and `obj["1"]` access the same key `"1"`, returning `"a"`.

---

### 2. Array Method Invocation & `this` Context (`Screenshot 2026-08-24 at 4.32.35 AM`)

* **Output:** `3`
* **Explanation:**
* In `data[0]("Mohit")`, the function `count` is invoked as a method of the array `data` (equivalent to `data.0()`).
* Therefore, `this` inside `count` refers to the array `data`.
* `data.length` is `3` (the array contains `[count, "A", 101]`).

---

### 3. JavaScript #34: Destructuring Default Values with `null`

* **Output:** `1 null 30`
* **Explanation:**
* Destructuring default parameters are triggered **only when the passed value is strictly `undefined**`.
* `a`: gets `1` from `data.a`.
* `b`: gets `null` from `data.b` (`null` is a valid value, so default `20` is ignored).
* `c`: `data.c` is `undefined`, so the default value `30` is used.

---

### 4. First Non-Repeated Character Algorithm (`InterviewDay2.js`)

* **Output:** `"c"`
* **JavaScript Implementation:**

```javascript
function firstNonRepeatedChar(str) {
  const charCount = {};
  for (const char of str) {
    charCount[char] = (charCount[char] || 0) + 1;
  }
  for (const char of str) {
    if (charCount[char] === 1) return char;
  }
  return null;
}

console.log(firstNonRepeatedChar("aabbcddffe")); // "c"

```

---

### 5. Primitive vs Number Object Comparison (`Screenshot 2026-08-24 at 5.37.43 AM`)

* **Output:**

```text
true
false

```

* **Explanation:**
* `a == b`: Loose equality performs type coercion, extracting the primitive value `3` from the `Number` wrapper object $\to$ `3 == 3` is `true`.
* `a === b`: Strict equality checks both value and type without coercion (`typeof a` is `"number"`, `typeof b` is `"object"`) $\to$ `false`.

---

### 6. Sparse Array Indexing (`InterviewDay31.js`)

* **Output:** `undefined`
* **Explanation:**
* `const nums = [1, 2, 4];` has indices `0, 1, 2` (length 3).
* `nums[8] = 7` creates a sparse array of length 9 with empty slots at indices `3, 4, 5, 6, 7`.
* Accessing unassigned index `nums[4]` returns `undefined`.

---

### 7. Function Declaration vs Variable Overwriting (`Screenshot 2026-08-24 at 5.32.00 AM`)

* **Output:** `TypeError: result is not a function`
* **Explanation:**

1. Function declaration `function result() {}` is hoisted first.
2. `var result` declaration is hoisted (no-op as the identifier exists).
3. At runtime, `result = 25` assigns the number `25` to the variable `result`.
4. Calling `result()` attempts to invoke the number `25` as a function, throwing a `TypeError`.

---

### 8. Function Hoisting Inside Scope (`Screenshot 2026-08-24 at 5.38.13 AM`)

* **Output:** `'abc'`
* **Explanation:**
* Inside `foo()`, `function employeeId() {}` is hoisted to the top of `foo`'s local scope.
* `employeeId = '123'` mutates the local variable/function binding inside `foo`, leaving the outer `var employeeId = 'abc'` untouched.
* When `foo()` finishes and `console.log(employeeId)` executes, it reads the global variable `'abc'`.

---

### 9. Context Loss in `setTimeout` (`Screenshot 2026-08-24 at 5.30.13 AM`)

* **Output:** `Clicked undefined`
* **Explanation:**
* Passing `button.click` passes only the function reference.
* When invoked by `setTimeout` 1000ms later, `this` points to the global object (`window` or `Timeout`), where `this.count` is `undefined`.

---

### 10. Array to String Loose Equality (`Screenshot 2026-08-24 at 5.38.17 AM`)

* **Output:** `true`
* **Explanation:**
* Loose equality `==` coerces objects/arrays to primitives using `toString()`.
* `[1, 2, 3].toString()` evaluates to `"1,2,3"`.
* `"1,2,3" == "1,2,3"` evaluates to `true`.

Here are the outputs, explanations, and transcription for each screenshot:

---

### 1. `console.log(3 + 4 + '5')`

* **Output:** `"75"`
* **Explanation:**
* Operators execute left to right:

1. First, `3 + 4` performs arithmetic addition $\to 7$.
2. Then, `7 + '5'` encounters a string, triggering string concatenation $\to `"75"`.

---

### 2. `console.log(typeof typeof 1)`

* **Output:** `"string"`
* **Explanation:**

1. `typeof 1` returns the string `"number"`.
2. `typeof "number"` returns `"string"`. The return value of any `typeof` call is always a string.

---

### 3. `let newList = [1].push(2); console.log(newList.push(3));`

* **Output:** `TypeError: newList.push is not a function`
* **Explanation:**
* `Array.prototype.push()` returns the **new length of the array**, not the array itself.
* `[1].push(2)` returns the number `2`, so `newList = 2`.
* Calling `newList.push(3)` tries to call `.push()` on a number primitive, which throws a `TypeError`.

---

### 4. String Immutability (`let str = 'jscafe'; str[0] = 'c';`)

* **Output:** `'jscafe'`
* **Explanation:**
* Primitive strings in JavaScript are **immutable**.
* Attempting to mutate a character via bracket notation (`str[0] = 'c'`) fails silently in non-strict mode (or throws in strict mode). The original string remains unchanged.

---

### 5. Variable Hoisting with `var` (`console.log(num); var num; ...`)

* **Output:**

```text
undefined
6

```

* **Explanation:**
* `var num` declaration is hoisted to the top of its scope and initialized with `undefined`.
* The first `console.log(num)` runs before `num = 6` assignment $\to$ logs `undefined`.
* `num = 6` assigns the value, so the second `console.log(num)` logs `6`.

---

```
### 6. React.js Machine Coding Round Resources List (Transcription)

* **Great Frontend Dev:** [https://greatfrontend.com](https://greatfrontend.com)
* **Frontend Expert:** [https://algoexpert.io/frontend](https://algoexpert.io/frontend)
* **JS Challenger:** [https://jschallenger.com](https://jschallenger.com)
* **Mister DA:** [https://misterda.com](https://misterda.com)
* **React Challenges:** [https://react-challenges.vercel.app](https://react-challenges.vercel.app)
* **Daily React Problems:** [https://dailyreact.dev](https://dailyreact.dev)
* **Codewars:** [https://www.codewars.com/](https://www.codewars.com/)
* **Codedamn:** [https://codedamn.com/](https://codedamn.com/)
* **Devtools Tech:** [https://devtools.tech/](https://devtools.tech/)
* **Frontend Mentor:** [https://www.frontendmentor.io/](https://www.frontendmentor.io/)
* **Exercism:** [https://exercism.org/](https://exercism.org/)
* **Learners Bucket:** [https://learnersbucket.com/](https://learnersbucket.com/)
* **FrontendPro:** [https://frontendpro.dev/](https://frontendpro.dev/)
* **Frontend Lead:** [https://frontendlead.com/](https://frontendlead.com/)
* **BFE.dev (Big Frontend):** [https://bigfrontend.dev/](https://bigfrontend.dev/)
* **Leetcode:** [https://leetcode.com/](https://leetcode.com/)
* **CSS Battle:** [https://cssbattle.dev/](https://cssbattle.dev/)
* **Clientside Dev:** [https://clientside.dev/](https://clientside.dev/)
* **Reacterry:** [https://reacterry.com/](https://reacterry.com/)
* **Edabit:** [https://edabit.com/](https://edabit.com/)
