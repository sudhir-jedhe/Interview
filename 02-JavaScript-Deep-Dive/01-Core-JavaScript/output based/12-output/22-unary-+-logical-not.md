# 24-1-unary-+-logical-not

**1. Unary `+` & Logical NOT `!**`

```javascript
console.log(+true);
console.log(!"sai");

```

* `+true` converts boolean `true` to a number $\rightarrow$ `1`
* `!"sai"`: Non-empty string `"sai"` is truthy, so negating it $\rightarrow$ `false`
* **Output:**

```text
1
false

```

---

**2. Loose Equality (`==`) with Arrays & Strings**

```javascript
const x = [1, 2];
const y = '1,2';
console.log(x == y);

```

* `[1, 2]` is converted to a primitive string via `.toString()`, becoming `'1,2'`.
* `'1,2' == '1,2'` evaluates to `true`.
* **Output:**

```text
true

```

---

**3. Logical OR (`||`) vs. Nullish Coalescing (`??`)**

```javascript
console.log(0 || "Hello");
console.log(0 ?? "Hello");

```

* `0 || "Hello"`: `0` is falsy, so `||` evaluates to the right operand $\rightarrow$ `"Hello"`
* `0 ?? "Hello"`: `??` only falls back on `null` or `undefined`. `0` is defined $\rightarrow$ `0`
* **Output:**

```text
Hello
0

```

---

**4. Chained Comparison Operators**

```javascript
console.log(5 < 8 > 2);
console.log(1 > 19 < 2);

```

* `5 < 8 > 2` $\rightarrow$ `(5 < 8) > 2` $\rightarrow$ `true > 2` $\rightarrow$ `1 > 2` $\rightarrow$ `false`
* `1 > 19 < 2` $\rightarrow$ `(1 > 19) < 2` $\rightarrow$ `false < 2` $\rightarrow$ `0 < 2` $\rightarrow$ `true`
* **Output:**

```text
false
true

```

---

**5. Array Addition / Coercion (`+`)**

```javascript
console.log([] + []);
console.log([1] + []);
console.log([1] + "abc");

```

* `[] + []` $\rightarrow$ `"" + ""` $\rightarrow$ `""` (empty string)
* `[1] + []` $\rightarrow$ `"1" + ""` $\rightarrow$ `"1"`
* `[1] + "abc"` $\rightarrow$ `"1" + "abc"` $\rightarrow$ `"1abc"`
* **Output:**

```text
""
1
1abc

```

---

**6. Truthiness of Objects/Arrays**

```javascript
if ([]) {
  console.log("true");
}

```

* All objects and arrays (even empty arrays `[]`) are truthy in JavaScript.
* The conditional executes the block.
* **Output:**

```text
true

```

---

**7. Block Scope with `let**`

```javascript
let x = 10;
{
  let x = 20;
}
console.log(x);

```

* `let x = 20;` is block-scoped strictly to the `{ ... }` block and shadows the outer `x` only within that scope.
* `console.log(x)` logs the outer variable.
* **Output:**

```text
10

```

---

**8. Vacuous Truth in `Array.prototype.every()**`

```javascript
const arr = [];
let res = arr.every(x => x > 0);
console.log(res);

```

* `.every()` returns `true` for any condition on an empty array because no elements violate the predicate (vacuous truth).
* **Output:**

```text
true

```

**1. Truthiness of Array in Conditional**

```javascript
if ([]) {
  console.log("true");
}

```

* Empty array `[]` is an object, hence truthy.
* **Output:**

```text
true

```

---

**2. Block Scoping (`var` vs. `let` / `const`)**

```javascript
{
  var a = 1;
  let b = 2;
  const c = 3;
}
console.log(a, b, c);

```

* `var` is function-scoped (or globally scoped), so `a` is accessible outside the block.
* `let` and `const` are block-scoped and do not exist outside the `{ ... }` block, throwing a `ReferenceError` when accessing `b`.
* **Output:**

```text
ReferenceError: b is not defined

```

---

**3. Logical AND (`&&`) and Logical OR (`||`)**

```javascript
console.log(5 && 1);
console.log(5 || 1);

```

* `5 && 1`: Since `5` is truthy, it returns the right-hand operand $\rightarrow$ `1`
* `5 || 1`: Since `5` is truthy, short-circuit evaluation returns the left-hand operand $\rightarrow$ `5`
* **Output:**

```text
1
5

```

---

**4. Mixed Nullish Coalescing (`??`) and Logical OR (`||`)**

```javascript
const x = 0 ?? 2 || 3;
console.log(x);

```

* In JavaScript, combining `??` directly with `||` or `&&` without explicit parentheses is a syntax violation according to the specification.
* **Output:**

```text
SyntaxError: Unexpected token '||'

```

---

**5. Multiple Assignment & Hoisting with `typeof**`

```javascript
var z = 1, y = z = typeof y;
console.log(y);

```

* `var y` is hoisted and initially initialized to `undefined`.
* `typeof y` evaluates to `"undefined"`.
* The chained assignment assigns `"undefined"` to `z`, then to `y`.
* **Output:**

```text
undefined

```

---

**6. Short-Circuit Evaluation (`||` vs `&&`)**

```javascript
console.log(false || null || "Hello");
console.log(false && null && "Hello");

```

* `false || null || "Hello"`: Skips falsy values (`false`, `null`) and returns the first truthy value $\rightarrow$ `"Hello"`
* `false && null && "Hello"`: Short-circuits at the first falsy operand $\rightarrow$ `false`
* **Output:**

```text
Hello
false

```

---

**7. Lexicographical vs. Numeric String Comparison**

```javascript
console.log("2" > "10");
console.log("2" > 10);

```

* `"2" > "10"`: Both are strings, so comparison is lexicographical (character-by-character). Char code of `'2'` ($50$) > char code of `'1'` ($49$) $\rightarrow$ `true`
* `"2" > 10`: One operand is a number, so `"2"` coerces to number `2`. $2 > 10$ $\rightarrow$ `false`
* **Output:**

```text
true
false

```

---

**8. Array Concatenation via `+` Operator**

```javascript
console.log([1, 2, 3] + [1, 3, 4]);

```

* Arrays coerce to primitive strings using `.toString()`: `"1,2,3"` and `"1,3,4"`.
* `"1,2,3" + "1,3,4"` concatenates both strings.
* **Output:**

```text
1,2,31,3,4

```

---

**9. String Concatenation with Unary `+` on Non-Numeric String**

```javascript
const str = "abc" + +"def";
console.log(str);

```

* `+"def"` tries to convert `"def"` to a number, resulting in `NaN`.
* `"abc" + NaN` coerces `NaN` to string `"NaN"` and concatenates.
* **Output:**

```text
abcNaN

```

---

**10. Loose Equality (`==`) Type Coercion**

```javascript
console.log("5" == 5);

```

* Loose equality converts the string `"5"` to the number `5`.
* `5 == 5` evaluates to `true`.
* **Output:**

```text
true

```

**1. Loose Equality (`==`) between Array and String**

```javascript
const arr1 = [1, 2, 3];
const str = "1,2,3";
console.log(arr1 == str);

```

* `arr1` is converted to a primitive string via `.toString()`, which returns `"1,2,3"`.
* `"1,2,3" == "1,2,3"` evaluates to `true`.
* **Output:**

```text
true

```

---

**2. Type of Rest Parameter (`...args`)**

```javascript
function getAge(...args) {
  console.log(typeof args);
}

getAge(21);

```

* Rest parameters gather arguments into a genuine JavaScript `Array`.
* In JavaScript, `typeof` for arrays returns `"object"`.
* **Output:**

```text
object

```

---

**3. Array Destructuring with Rest Operator**

```javascript
const numbers = [1, 2, 3, 4, 5];
const [x, ...y] = numbers;
console.log(x, y);

```

* `x` receives the first element: `1`.
* `y` collects the remaining elements as a new array: `[2, 3, 4, 5]`.
* **Output:**

```text
1 [2, 3, 4, 5]

```

---

**4. `var` Scoping inside a Block**

```javascript
var x = 10;
{
  var x = 20;
  console.log(x);
}
console.log(x);

```

* `var` is function-scoped (or globally scoped), not block-scoped.
* The inner `var x = 20;` reassigns the same variable `x` to `20`.
* Both `console.log` statements print `20`.
* **Output:**

```text
20
20

```

---

**5. Array Addition / Primitive Coercion**

```javascript
const x = [1];
const y = [2];
console.log(x + y);

```

* The binary `+` operator coerces both array operands to primitive strings via `.toString()`: `"1"` and `"2"`.
* `"1" + "2"` evaluates to `"12"`.
* **Output:**

```text
12

```

---

**6. String Concatenation with Unary `+**`

```javascript
const str = "abc" + +"def";
console.log(str);

```

* `+"def"` attempts numeric conversion on `"def"`, yielding `NaN`.
* `"abc" + NaN` results in string concatenation: `"abcNaN"`.
* **Output:**

```text
abcNaN

```

---

**7. Default Lexicographical Array Sorting**

```javascript
let x = [20, 1, 3].sort();
console.log(x);

```

* By default, `.sort()` converts numbers to strings and sorts them in lexicographical (dictionary) order.
* The string equivalents `"1"`, `"20"`, `"3"` produce `[1, 20, 3]`.
* **Output:**

```text
[1, 20, 3]

```

---

**8. Lexicographical vs. Numeric Comparison**

```javascript
console.log("2" > "10");
console.log("2" > 10);

```

* `"2" > "10"` compares character codes: `'2'` ($50$) > `'1'` ($49$) $\rightarrow$ `true`.
* `"2" > 10` coerces string `"2"` to number `2`: $2 > 10$ $\rightarrow$ `false`.
* **Output:**

```text
true
false

```

---

**9. Parallel API Calls (`Promise.all`)**

> *"Let's say I have 3 API calls: `getusers()`, `getorders()`, & `getCart()`. I need to wait until all the 3 API calls are completed and display in dashboard."*

* Use `Promise.all()` (or `Promise.allSettled()` if partial failures should still display):

```javascript
async function loadDashboard() {
  try {
    const [users, orders, cart] = await Promise.all([
      getusers(),
      getorders(),
      getCart()
    ]);
    
    // Display in dashboard
    renderDashboard({ users, orders, cart });
  } catch (error) {
    console.error("Failed to load dashboard data:", error);
  }
}

```

---

**10. Event Loop Execution Order (Microtasks vs. Macrotasks)**

```javascript
console.log(1);
new Promise((resolve) => {
  console.log(4);
  setTimeout(() => {
    console.log(2);
  });
  resolve();
}).then(() => {
  console.log(5);
  setTimeout(() => {
    console.log(3);
  });
});

```

* **Step-by-step execution:**

1. Synchronous: Logs `1`.
2. Synchronous (inside Promise executor): Logs `4`.
3. `setTimeout` for `2` is scheduled to the **Macrotask Queue**.
4. `resolve()` queues the `.then()` handler to the **Microtask Queue**.
5. Synchronous script ends; process microtasks: `.then()` executes and logs `5`.
6. `setTimeout` for `3` is scheduled to the **Macrotask Queue** (behind `2`).
7. Microtasks empty; process macrotasks: Logs `2`, then logs `3`.

* **Output:**

```text
1
4
5
2
3

```

**1. Array Default Sorting Order**

```javascript
const arr = [1, 21, 30, 4];
arr.sort();
console.log(arr);

```

* Without a compare function, `.sort()` converts numbers to strings and sorts lexicographically (`"1"`, `"21"`, `"30"`, `"4"`).
* **Output:**

```text
[1, 21, 30, 4]

```

---

**2. `setTimeout` Parameter Forwarding**

```javascript
setTimeout((a, b) => {
  console.log(a + b);
}, 0, 1, 2, 37);

```

* The signature is `setTimeout(callback, delay, ...args)`.
* Arguments after the delay `0` are passed to the callback: `a = 1`, `b = 2` (the extra argument `37` is ignored).
* `1 + 2 = 3`.
* **Output:**

```text
3

```

---

**3. `var` Hoisting**

```javascript
console.log(x);
var x = "Hello";
console.log(x);

```

* `var x` declaration is hoisted to the top and initialized to `undefined`.
* Assignment happens on the second line.
* **Output:**

```text
undefined
Hello

```

---

**4. `delete` Operator on Array Elements**

```javascript
let nums = [1, 2, 3, 4];
delete nums[2];
console.log(nums);

```

* `delete` removes the value at index `2` but does not shift elements or change the array length. It creates a sparse array (`empty` slot).
* **Output:**

```text
[1, 2, empty, 4]

```

---

**5. Object Method `this` Binding**

```javascript
const obj = {
  a: 10,
  f: function() {
    return this.a;
  }
};
console.log(obj.f());

```

* Standard function invoked via `obj.f()` binds `this` directly to `obj`.
* `this.a` evaluates to `10`.
* **Output:**

```text
10

```

---

**6. Macrotask Event Loop Timing**

```javascript
setTimeout(() => {
  console.log("timeout");
});
console.log("Hello");

```

* `console.log("Hello")` executes synchronously first.
* The timer callback runs on the subsequent macrotask turn of the event loop.
* **Output:**

```text
Hello
timeout

```

---

**7. Object Numeric Key Ordering**

```javascript
const x = {
  2: "a",
  1: "b",
  3: "c"
};
console.log(Object.keys(x));

```

* JavaScript object integer keys are automatically sorted in ascending numeric order when enumerated by `Object.keys()`.
* **Output:**

```text
["1", "2", "3"]

```

---

**8. Fastest API Data Retrieval**

> *"I have 2 apis `fetchapi1()` & `fetchapi2()` which returns similar data. Now i want to display whichever returns the data first. What i need to use ?"*

* Use **`Promise.race()`** (or `Promise.any()` if you want the first one that successfully resolves and ignores initial rejections):

```javascript
const firstData = await Promise.race([
  fetchapi1(),
  fetchapi2()
]);

```

---

**9. Arithmetic Operations with Booleans**

```javascript
console.log(1 + false);
console.log(1 + true);
console.log(1 - false);

```

* `false` coerces to `0` and `true` coerces to `1`.
* `1 + 0 = 1`
* `1 + 1 = 2`
* `1 - 0 = 1`
* **Output:**

```text
1
2
1

```

---

**10. Three APIs Race/Timing Example**

```javascript
function getUser() {
  return new Promise(resolve => {
    setTimeout(() => resolve('User data loaded'), 1000);
  });
}

function getOrders() {
  return new Promise(resolve => {
    setTimeout(() => resolve('Orders data loaded'), 1500);
  });
}

function getCart() {
  return new Promise(resolve => {
    setTimeout(() => resolve('Cart data loaded'), 500);
  });
}

Promise.race([getUser(), getOrders(), getCart()]).then(data => {
  console.log(data);
});

```

* `getCart()` resolves fastest at $500\text{ms}$.
* **Output:**

```text
Cart data loaded

```
