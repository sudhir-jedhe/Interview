# **First Non-Null / Undefined Argument in JavaScript**

Your code demonstrates the implementation of a **coalesce function**, similar to the nullish coalescing operator (`??`) in JavaScript.

The purpose is to return the first argument that is neither `null` nor `undefined`.

Let's understand all four examples, including an important issue in your `calculateYearlyIncome()` implementation.

## **1. Problem statement**

Given multiple arguments, return the first argument that is not `null` or `undefined`.

If all arguments are `null` or `undefined`, return `undefined`.

### **Input and output**

| Input                                | Output      |
| ------------------------------------ | ----------- |
| `coalesce(null, undefined, "Hello")` | `"Hello"`   |
| `coalesce(null, 10, 20)`             | `10`        |
| `coalesce(undefined, false, true)`   | `false`     |
| `coalesce(null, undefined)`          | `undefined` |
| `coalesce(0, 10)`                    | `0`         |
| `coalesce("", "Hello")`              | `""`        |

**Important:** Unlike `||`, this function must preserve valid falsy values such as `0`, `false`, and `""`.

## **2. Approach 1: Using&#x20;**`arguments`

Your first implementation:

```javascript
function coalesce() {
  for (let argumentIndex = 0; argumentIndex < arguments.length; argumentIndex++) {
    if (arguments[argumentIndex] != null) {
      return arguments[argumentIndex];
    }
  }
}

console.log(coalesce(null, undefined, "First", 1, 2, 3, null));

// First
```

### **Explanation**

The `arguments` object is an array-like object available inside traditional functions.

It contains all arguments passed to the function.

```javascript
function inspectArguments() {
  console.log(arguments);
  console.log(arguments.length);
}

inspectArguments("Hello", 10, true);
```

Conceptually:

```javascript
{
  0: "Hello",
  1: 10,
  2: true,
  length: 3
}
```

### **Important condition**

```javascript
arguments[argumentIndex] != null;
```

This uses loose inequality intentionally.

In JavaScript:

```javascript
null == undefined; // true

null != undefined; // false
```

Therefore:

```javascript
value != null;
```

excludes both `null` and `undefined`.

But it preserves:

```javascript
0 != null; // true
false != null; // true
"" != null; // true
NaN != null; // true
```

### **Step-by-step execution**

For:

```javascript
coalesce(null, undefined, "First", 1, 2);
```

| Index | Value     | `value != null` | Action   |
| ----- | --------- | --------------- | -------- |
| 0     | null      | false           | Continue |
| 1     | undefined | false           | Continue |
| 2     | "First"   | true            | Return   |

Output:

```plaintext
First
```

**Complexity:**

- Time: O(n) worst case.
- Space: O(1) auxiliary space.

## **3. Approach 2: Using ES6 Rest Parameters and&#x20;**`find()`

Your second implementation:

```javascript
const coalesceWithRest = (...candidates) =>
  candidates.find((candidate) => ![null, undefined].includes(candidate));

console.log(coalesceWithRest(null, undefined, "Value One", 1, 2, 3, null));

// Value One
```

### **Explanation**

There are two important concepts here.

**A. Rest parameters**

```javascript
(...candidates)
```

Rest parameters collect all arguments into a real array.

```javascript
function logRestArguments(...candidates) {
  console.log(Array.isArray(candidates)); // true
}

logRestArguments(10, 20, 30);
```

**B. Array.find()**

```javascript
candidates.find(callback);
```

`find()` returns the first element for which the callback returns `true`.

Your condition:

```javascript
![null, undefined].includes(candidate);
```

Checks whether the current value is neither `null` nor `undefined`.

Example:

```javascript
[null, undefined].includes(null); // true
[null, undefined].includes(10); // false
```

After applying `!`:

```javascript
![null, undefined].includes(null); // false
![null, undefined].includes(10); // true
```

### **Improved implementation**

You don't need to create a temporary array for every callback execution.

```javascript
const coalesce = (...candidates) =>
  candidates.find((candidate) => candidate != null);
```

This is shorter and easier to understand.

**Complexity:**

- Time: O(n) worst case.
- Space: O(n) for the rest parameter array.

Note that `find()` also visits empty array positions as `undefined`, unlike methods such as `filter()`.

## **4. Approach 3: Using coalesce for product descriptions**

Your third example demonstrates a practical use case: providing a fallback summary when a product summary is missing.

### **Your implementation**

```javascript
const products = [
  {
    id: 1,
    desc: "The best in class toaster that has 140 watt power consumption.",
    summ: "Get world class breakfasts",
  },
  {
    id: 2,
    desc: "A massager that relieves all your pains without hassles.",
    summ: "Warm comfort for your back",
  },
  {
    id: 3,
    desc: "An air conditioner with a difference that provides cleanliness.",
    summ: null,
  },
];

const coalesce = (...candidates) =>
  candidates.find((candidate) => candidate != null);

function displayProductCatalog(productList) {
  for (const product of productList) {
    console.log(`ID = ${product.id}`);
    console.log(`Description = ${product.desc}`);

    const summary = coalesce(product.summ, product.desc.slice(0, 50) + "...");

    console.log(`Summary = ${summary}`);
  }
}

displayProductCatalog(products);
```

### **Explanation**

Consider product 3:

```javascript
{
  id: 3,
  desc: "An air conditioner with a difference...",
  summ: null
}
```

The function receives:

```javascript
coalesce(null, "An air conditioner with a difference...");
```

Execution:

1. First argument is `null`, so skip it.
2. Second argument contains the fallback description.
3. Return the fallback description.

This is called **fallback value handling**.

### **Important interview distinction**

What happens if the summary is an empty string?

```javascript
const product = {
  summ: "",
};

console.log(coalesce(product.summ, "Default summary"));
// ""
```

Your coalesce implementation returns an empty string because it only excludes `null` and `undefined`.

If you want to exclude all falsy values, you would use:

```javascript
const summary = product.summ || "Default summary";
```

These two approaches have different behavior.

\| Value | `coalesce(value, "Default")` | `value || "Default"` |\
\|---|---|---|\
\| `null` | Default | Default |\
\| `undefined` | Default | Default |\
\| `0` | 0 | Default |\
\| `false` | false | Default |\
\| `""` | "" | Default |\
\| `NaN` | NaN | Default |\
\| `"Hello"` | Hello | Hello |

## **5. Approach 4: Using coalesce with&#x20;**`reduce()`**&#x20;for yearly income**

This is the most interesting example because it combines three JavaScript concepts:

1. Sparse arrays.
2. `reduce()`.
3. Nullish fallback values.

### **Your implementation**

```javascript
const incomeFigures = {
  default: 1000,
  monthWise: [1200, , 600, 2100, , 329, 1490, , 780, 980, , 1210],
};

const coalesce = (...candidates) =>
  candidates.find((candidate) => candidate != null);

function calculateYearlyIncome(incomeData) {
  return incomeData.monthWise.reduce(
    (runningTotal, monthlyIncome) =>
      runningTotal + coalesce(monthlyIncome, incomeData.default),
  );
}

console.log(calculateYearlyIncome(incomeFigures));
```

### **Step 1: Understand the sparse array**

Your array contains 12 positions representing 12 months.

**Monthly income**

Month 1

**1,200**\

Month 2

**Empty**\

Hole

Month 3

**600**\

Month 4

**2,100**\

Month 5

**Empty**\

Hole

Month 6

**329**\

Month 7

**1,490**\

Month 8

**Empty**\

Hole

Month 9

**780**\

Month 10

**980**\

Month 11

**Empty**\

Hole

Month 12

**1,210**\

Empty positions are sparse holes, not explicitly stored undefined values.

Notice:

```javascript
const monthlyIncomes = [1200, , 600];

console.log(monthlyIncomes.length); // 3
console.log(1 in monthlyIncomes); // false
```

Index `1` does not contain an actual property.

### **Step 2: Understand the coalesce fallback**

```javascript
coalesce(600, 1000); // 600

coalesce(undefined, 1000); // 1000
```

The intended business rule is:

- If monthly income exists, use it.
- Otherwise, use the default income of 1000.

### **Step 3: Important issue with your reduce implementation**

Your current implementation does not actually apply the default income to sparse holes.

Why?

Because `reduce()` skips missing array indexes.

For example:

```javascript
const sampleIncomes = [100, , 300];

const totalIncome = sampleIncomes.reduce((runningTotal, currentIncome) => {
  console.log(currentIncome);
  return runningTotal + coalesce(currentIncome, 1000);
});

console.log(totalIncome);
```

Output:

```plaintext
300
400
```

The callback is never executed for the missing index `1`.

Also, because you didn't provide an initial accumulator, `reduce()` uses the first existing element (`100`) as the initial accumulator.

Therefore, your original yearly income calculation ignores all sparse months.

### **Step 4: Correct implementation**

If the intention is to use the default income for every missing month, explicitly iterate through all 12 positions.

```javascript
function calculateYearlyIncome(incomeData) {
  return incomeData.monthWise.reduce(
    (runningTotal, monthlyIncome) =>
      runningTotal + coalesce(monthlyIncome, incomeData.default),
    0,
  );
}
```

However, this still skips sparse holes.

A correct solution is:

```javascript
function calculateYearlyIncome(incomeData) {
  return Array.from({ length: 12 }, (_unusedElement, monthIndex) =>
    coalesce(incomeData.monthWise[monthIndex], incomeData.default),
  ).reduce((runningTotal, monthlyIncome) => runningTotal + monthlyIncome, 0);
}

console.log(calculateYearlyIncome(incomeFigures));
```

Here, `Array.from()` creates 12 positions and calls the mapping function for every position.

MONTHLY CALCULATION

| Month | Actual income | Applied income |
| ----- | ------------- | -------------- |
| 1     | 1200          | 1200           |
| 2     | Missing       | 1000           |
| 3     | 600           | 600            |
| 4     | 2100          | 2100           |
| 5     | Missing       | 1000           |
| 6     | 329           | 329            |
| 7     | 1490          | 1490           |
| 8     | Missing       | 1000           |
| 9     | 780           | 780            |
| 10    | 980           | 980            |
| 11    | Missing       | 1000           |
| 12    | 1210          | 1210           |

# **12,689**

Corrected yearly income

**Another important edge case:** If an index explicitly contains `undefined`, your coalesce function will use the default. A sparse hole is accessed as `undefined` too, but `reduce()` skips that hole before invoking the callback.

## **6. Comparison:&#x20;**`arguments`**, Rest Parameters,&#x20;**`find()`**&#x20;and&#x20;**`??`

| Feature                   | `arguments` | Rest `...candidates` | `find()`            | `??`                      |
| ------------------------- | ----------- | --------------- | ------------------- | ------------------------- |
| Available since           | ES3         | ES6             | ES6                 | ES2020                    |
| Array or array-like       | Array-like  | Array           | Array method        | Operator                  |
| Returns first non-nullish | Custom loop | Custom callback | Yes, with predicate | Only between two operands |
| Preserves falsy values    | Yes         | Yes             | Yes                 | Yes                       |

### **Modern JavaScript alternative: Nullish coalescing**

```javascript
const value = null ?? "Default";

console.log(value); // Default
```

For multiple values, chain the operator:

```javascript
const value = null ?? undefined ?? "First" ?? 100;

console.log(value); // First
```

Unlike your custom function, `??` directly handles only two operands at a time.

## **7. Best implementation for interviews**

I recommend this implementation:

```javascript
function coalesce(...candidates) {
  return candidates.find((candidate) => candidate != null);
}

console.log(coalesce(null, undefined, 0, 10));
// 0

console.log(coalesce(null, undefined, false, true));
// false

console.log(coalesce(null, undefined, ""));
// ""

console.log(coalesce(null, undefined));
// undefined
```

### **Complexity analysis**

- Time complexity: O(n) worst case.
- Space complexity: O(n), because rest parameters create an array.

If you want O(1) auxiliary space, use the traditional `arguments` implementation.

## **8. Senior JavaScript interview follow-up questions**

1. What is the difference between `??` and `||`?
2. Why does `value != null` check both `null` and `undefined`?
3. What happens when all arguments are `null` or `undefined`?
4. What is the difference between `arguments` and rest parameters?
5. Why are rest parameters real arrays but `arguments` is array-like?
6. Does `Array.prototype.find()` visit sparse array holes?
7. What is the difference between `find()` and `filter()`?
8. How would you implement `coalesce()` without using any built-in array methods?
9. How would you implement a lazy coalesce function that evaluates fallback functions only when needed?
10. Why does `reduce()` skip sparse array holes?
11. How would you handle explicit `undefined` differently from a missing array property?
12. What is the difference between `??`, `?.`, and `||`?

## **9. Quick practice challenge**

**Test your understanding**

0/5 answered

**1. What is the output?**

coalesce(null, undefined, 0, 10)

10

0

null

undefined

**2. What is the output?**

null || 100

null

100

undefined

**3. What is the output?**

0 ?? 100

100

0

undefined

**4. What is the output?**

[10, , 30].reduce((accumulator, currentValue) => accumulator + currentValue, 0)

40

1040

NaN

**5. What is the output?**

[10, , 30].find((currentValue, elementIndex) => elementIndex === 1)

undefined

30

NaN

Submit answers

**Key interview takeaway:** Coalesce is about nullish-value handling, not falsy-value handling. Understanding this distinction is essential when working with API responses, configuration defaults, optional properties, and missing financial data.

# **JavaScript Interview Questions:&#x20;**`coalesce()`**, Nullish Values, and Sparse Arrays**

## **1. What is the difference between&#x20;**`??`**&#x20;and&#x20;**`||`**?**

Both operators provide fallback values, but they treat falsy values differently.

- `||` returns the right-hand value when the left-hand value is **falsy**.
- `??` returns the right-hand value only when the left-hand value is `null`**&#x20;or&#x20;**`undefined`.

```javascript
console.log(0 || 100); // 100
console.log(0 ?? 100); // 0

console.log(false || true); // true
console.log(false ?? true); // false

console.log("" || "Guest"); // "Guest"
console.log("" ?? "Guest"); // ""

console.log(null ?? "Guest"); // "Guest"
console.log(undefined ?? "Guest"); // "Guest"
```

\| Value | `value || fallback` | `value ?? fallback` |\
\|---|---|---|\
\| `0` | fallback | `0` |\
\| `false` | fallback | `false` |\
\| `""` | fallback | `""` |\
\| `NaN` | fallback | `NaN` |\
\| `null` | fallback | fallback |\
\| `undefined` | fallback | fallback |

**Interview takeaway:** Use `??` when valid values include `0`, `false`, or an empty string.

## **2. Why does&#x20;**`value != null`**&#x20;check both&#x20;**`null`**&#x20;and&#x20;**`undefined`**?**

JavaScript's loose equality has a special rule: `null` and `undefined` are equal to each other when using `==`.

```javascript
console.log(null == undefined); // true
console.log(null === undefined); // false
```

Therefore:

```javascript
function isNotNullish(value) {
  return value != null;
}
```

This is equivalent to:

```javascript
function isNotNullish(value) {
  return value !== null && value !== undefined;
}
```

It preserves other falsy values:

```javascript
console.log(isNotNullish(0)); // true
console.log(isNotNullish(false)); // true
console.log(isNotNullish("")); // true
console.log(isNotNullish(NaN)); // true
console.log(isNotNullish(null)); // false
console.log(isNotNullish(undefined)); // false
```

**Interview takeaway:** `!= null` is a deliberate and commonly used shorthand for checking both nullish values.

## **3. What happens when all arguments are&#x20;**`null`**&#x20;or&#x20;**`undefined`**?**

A coalesce function returns `undefined` if no non-nullish argument is found.

```javascript
function coalesce(...candidates) {
  for (let candidateIndex = 0; candidateIndex < candidates.length; candidateIndex++) {
    if (candidates[candidateIndex] != null) {
      return candidates[candidateIndex];
    }
  }

  return undefined;
}

console.log(coalesce(null, undefined)); // undefined
console.log(coalesce(null, null)); // undefined
console.log(coalesce()); // undefined
console.log(coalesce(null, 0, 10)); // 0
```

Why?

1. The function checks each argument.
2. Both `null` and `undefined` fail the condition.
3. No value is returned inside the loop.
4. The function reaches the final `return undefined`.

Note: A JavaScript function also returns `undefined` implicitly if it reaches its end without returning anything.

## **4. What is the difference between&#x20;**`arguments`**&#x20;and rest parameters?**

| Feature            | `arguments`                  | Rest parameters      |
| ------------------ | ---------------------------- | -------------------- |
| Syntax             | Built into regular functions | `...candidates`      |
| Type               | Array-like object            | Array                |
| Array methods      | Not directly available       | Available            |
| Contains arguments | All passed arguments         | Remaining parameters |
| Arrow functions    | Not available                | Available            |
| Access             | `arguments[0]`               | `candidates[0]`      |

Example using `arguments`:

```javascript
function calculateSum() {
  let runningTotal = 0;

  for (let argumentIndex = 0; argumentIndex < arguments.length; argumentIndex++) {
    runningTotal += arguments[argumentIndex];
  }

  return runningTotal;
}

console.log(calculateSum(10, 20, 30)); // 60
```

Example using rest parameters:

```javascript
function calculateSum(...numbers) {
  return numbers.reduce(
    (runningTotal, currentNumber) => runningTotal + currentNumber,
    0,
  );
}

console.log(calculateSum(10, 20, 30)); // 60
```

`arguments` is not available inside arrow functions:

```javascript
const calculateSum = (...numbers) => {
  return numbers.reduce(
    (runningTotal, currentNumber) => runningTotal + currentNumber,
    0,
  );
};
```

## **5. Why are rest parameters real arrays but&#x20;**`arguments`**&#x20;is array-like?**

They are created differently by JavaScript.

- `arguments` is a special object available in regular function execution contexts. It has indexed properties and a `length` property.
- Rest parameters collect remaining arguments into a genuine Array.

```javascript
function checkRestArray(...inputValues) {
  console.log(Array.isArray(inputValues)); // true
  console.log(Array.isArray(arguments)); // true in modern JavaScript?
}
```

Correction to the second comment: `Array.isArray(arguments)` is **false**. `arguments` is array-like, not an actual array.

You can convert it:

```javascript
function convertArgumentsToArray() {
  const fromArray = Array.from(arguments);
  const spreadArray = [...arguments];

  console.log(Array.isArray(fromArray)); // true
  console.log(Array.isArray(spreadArray)); // true
}
```

Why does the distinction matter? Rest parameters support methods such as `.map()`, `.filter()`, and `.reduce()` directly.

## **6. Does&#x20;**`Array.prototype.find()`**&#x20;visit sparse array holes?**

**Yes.** `find()` visits every index from `0` to `length - 1`, including holes. A hole is passed to the callback as `undefined`.

```javascript
const numbers = [10, , 30];

const firstHoleValue = numbers.find((value, index) => {
  console.log(index, value);
  return value === undefined;
});

console.log(firstHoleValue); // undefined
```

The callback runs for indexes `0`, `1`, and `2`.

Compare with `forEach()` and `filter()`:

```javascript
const numbers = [10, , 30];

numbers.find((value, index) => {
  console.log("find:", index, value);
  return false;
});

numbers.filter((value, index) => {
  console.log("filter:", index, value);
  return true;
});
```

`find()` visits the hole; `filter()` skips it.

## **7. What is the difference between&#x20;**`find()`**&#x20;and&#x20;**`filter()`**?**

Both search an array based on a condition, but their return values are different.

| Feature                  | `find()`               | `filter()`                     |
| ------------------------ | ---------------------- | ------------------------------ |
| Returns                  | First matching element | Array of all matching elements |
| Result when no match     | `undefined`            | Empty array                    |
| Stops after match        | Yes                    | No                             |
| Callback on sparse holes | Yes                    | No                             |
| Output                   | Single value           | New array                      |

Example:

```javascript
const numbers = [10, 20, 30, 40, 50];

const firstMatch = numbers.find((value) => value > 25);
const allMatches = numbers.filter((value) => value > 25);

console.log(firstMatch); // 30
console.log(allMatches); // [30, 40, 50]
```

**Performance:**

- `find()` can stop early, so its best case is O(1), worst case O(n).
- `filter()` examines all applicable indexes, so it takes O(n) time and O(k) output space, where `k` is the number of matches.

## **8. How would you implement&#x20;**`coalesce()`**&#x20;without using any built-in array methods?**

Use a normal loop and `arguments`.

```javascript
function coalesce() {
  for (let argumentIndex = 0; argumentIndex < arguments.length; argumentIndex++) {
    const value = arguments[argumentIndex];

    if (value !== null && value !== undefined) {
      return value;
    }
  }

  return undefined;
}

console.log(coalesce(null, undefined, 0, 10)); // 0
console.log(coalesce(null, false, true)); // false
console.log(coalesce(null, undefined)); // undefined
```

You can also use the shorter nullish check:

```javascript
function coalesce() {
  for (let argumentIndex = 0; argumentIndex < arguments.length; argumentIndex++) {
    if (arguments[argumentIndex] != null) {
      return arguments[argumentIndex];
    }
  }

  return undefined;
}
```

**Complexity:**

- Time: O(n) worst case.
- Auxiliary space: O(1).
- Early return: stops at the first non-nullish value.

This implementation doesn't call `find()`, `filter()`, `reduce()`, or any other array method.

## **9. How would you implement a lazy coalesce function that evaluates fallback functions only when needed?**

A normal coalesce function receives already-evaluated arguments.

```javascript
function expensiveFallback() {
  console.log("Fallback executed");
  return "Default";
}

const selectedValue = coalesce("Available", expensiveFallback());
// Fallback executed even though "Available" is already valid.
```

JavaScript evaluates function arguments before calling `coalesce()`.

To avoid unnecessary work, pass functions (thunks) instead.

```javascript
function lazyCoalesce(...getters) {
  for (let getterIndex = 0; getterIndex < getters.length; getterIndex++) {
    const value = getters[getterIndex]();

    if (value != null) {
      return value;
    }
  }

  return undefined;
}
```

Example:

```javascript
function expensiveFallback() {
  console.log("Fallback executed");
  return "Default";
}

const selectedValue = lazyCoalesce(
  () => "Available",
  () => expensiveFallback(),
  () => "Another fallback",
);

console.log(selectedValue); // Available
// Fallback executed is NOT printed.
```

If the first getter returns `null` or `undefined`, the next getter is evaluated.

```javascript
const resolvedValue = lazyCoalesce(
  () => null,
  () => undefined,
  () => "Final value",
);

console.log(resolvedValue); // Final value
```

**Important design decision:** This version expects every argument to be a function. That avoids ambiguity when the actual value you want to return is itself a function.

**Interview takeaway:** Lazy evaluation is useful when fallbacks involve expensive API calls, database access, computations, or other work that should only happen when required.

## **10. Why does&#x20;**`reduce()`**&#x20;skip sparse array holes?**

Array methods such as `reduce()` check whether an index exists before invoking the callback.

```javascript
const numbers = [10, , 30];

const totalSum = numbers.reduce((runningTotal, currentValue) => {
  console.log(currentValue);
  return runningTotal + currentValue;
}, 0);

console.log(totalSum);
```

Output:

```plaintext
10
30
40
```

The callback does not execute for index `1` because that property is missing.

Compare:

```javascript
const numbers = [10, undefined, 30];

const finalTotal = numbers.reduce((runningTotal, currentValue) => {
  console.log(currentValue);
  return runningTotal;
}, 0);
```

Here the callback executes for all three indexes because index `1` exists and its value is explicitly `undefined`.

**Important:** `reduce()` uses a property-existence check. An inherited indexed property can also be visited. It isn't limited to checking an array's own properties.

## **11. How would you handle explicit&#x20;**`undefined`**&#x20;differently from a missing array property?**

Use `Object.hasOwn()`.

A missing property and an explicitly assigned `undefined` value behave similarly when you simply read them:

```javascript
const values = [10, undefined, 30];

console.log(values[1]); // undefined

delete values[1];

console.log(values[1]); // undefined
```

But they are different internally.

```javascript
const values = [10, undefined, 30];

console.log(Object.hasOwn(values, 1)); // true

delete values[1];

console.log(Object.hasOwn(values, 1)); // false
```

`Object.hasOwn()` tells us whether the array itself owns that property, regardless of its value.

**Practical implementation:**

```javascript
function getArrayValue(values, index) {
  if (!Object.hasOwn(values, index)) {
    return "MISSING";
  }

  if (values[index] === undefined) {
    return "EXPLICIT UNDEFINED";
  }

  return values[index];
}

const values = [10, undefined, 30];

console.log(getArrayValue(values, 1));
// EXPLICIT UNDEFINED

delete values[1];

console.log(getArrayValue(values, 1));
// MISSING
```

| Expression                     | What it checks                   |
| ------------------------------ | -------------------------------- |
| `values[index]`                | Reads the value                  |
| `index in values`              | Checks own or inherited property |
| `Object.hasOwn(values, index)` | Checks only an own property      |

**Interview takeaway:** Use `Object.hasOwn()` when you need to distinguish an explicit `undefined` from an absent property.

## **12. What is the difference between&#x20;**`??`**,&#x20;**`?.`**, and&#x20;**`||`**?**

These operators solve different problems.

\| Operator | Purpose | Behavior |\
\|---|---|---|\
\| `??` | Nullish fallback | Uses fallback for `null` or `undefined` |\
\| `?.` | Optional chaining | Safely accesses a property or calls a method |\
\| `||` | Logical fallback | Uses fallback for any falsy value |

### `??`**&#x20;— Nullish coalescing**

```javascript
const username = null ?? "Guest";

console.log(username); // Guest
```

Only `null` and `undefined` trigger the fallback.

### `?.`**&#x20;— Optional chaining**

```javascript
const user = {
  profile: {
    name: "John",
  },
};

console.log(user?.profile?.name); // John
console.log(user?.address?.city); // undefined
```

Without optional chaining, accessing `user.address.city` would throw an error because `address` is undefined.

### `||`**&#x20;— Logical OR**

```javascript
const age = 0 || 18;

console.log(age); // 18
```

Because `0` is falsy, the fallback is selected.

### **Combining all three**

A common real-world example:

```javascript
const user = {
  profile: null,
};

const username = user?.profile?.name ?? "Guest";

console.log(username); // Guest
```

Execution:

1. `user?.profile` safely accesses `profile`.
2. `profile` is `null`, so the next optional access returns `undefined`.
3. `??` detects `undefined` and returns `"Guest"`.

Another example:

```javascript
const user = {
  profile: {
    name: "",
  },
};

console.log(user?.profile?.name ?? "Guest"); // ""
console.log(user?.profile?.name || "Guest"); // Guest
```

**Remember:** `?.` does not provide a fallback by itself. It prevents errors during access when the value before it is nullish.

## **Interview quick revision**

\| Question | Key answer |\
\|---|---|\
\| `??` vs `||` | Nullish values vs all falsy values |\
\| `!= null` | Checks both null and undefined |\
\| All arguments nullish | Returns undefined |\
\| `arguments` vs rest | Array-like object vs real array |\
\| Does `find()` visit holes? | Yes |\
\| Does `filter()` visit holes? | No |\
\| Does `reduce()` visit holes? | No, unless an inherited indexed property exists |\
\| Missing vs explicit undefined | Use `Object.hasOwn()` |\
\| Lazy coalesce | Pass functions and evaluate sequentially |\
\| `?.` | Safe property or method access |

### **One important senior-level edge case**

Consider:

```javascript
const sparseNumbers = [10, , 30];

Array.prototype[1] = 20;

console.log(sparseNumbers.find((value) => value === 20)); // 20

const totalSum = sparseNumbers.reduce((runningTotal, currentNumber) => {
  return runningTotal + currentNumber;
}, 0);

console.log(totalSum); // 60

delete Array.prototype[1];
```

Why?

- The hole at index `1` has no own property.
- But `Array.prototype` now has an inherited property at index `1`.
- `find()` reads the value at that index.
- `reduce()` also visits it because the property exists in the prototype chain.

This demonstrates the difference between a missing own property and a property that is inherited.
