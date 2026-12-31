# **JavaScript Quiz – Detailed Interview Explanations (Q1–Q38)**

This quiz covers JavaScript concepts that frequently appear in senior frontend interviews. I'll explain the output, the internal behavior, common traps, and better production practices.

One important distinction: **predicting output is not the same as writing production-quality code.** Some examples in the quiz demonstrate language behavior but should not be used as general implementation patterns.

# **Section 1 — Equality and Type Coercion**

## **Q1. Why are two identical arrays not equal?**

```javascript
console.log([1, 2] == [1, 2]);
console.log([1, 2] === [1, 2]);
```

Output

```plaintext
false
false
```

**Explanation**

Arrays are objects in JavaScript. Objects are compared by reference, not by their contents.

```javascript
const a = [1, 2];
const b = [1, 2];

console.log(a === b); // false

const c = a;

console.log(a === c); // true
```

`a` and `b` are different objects in memory. `c` points to the same object as `a`.

**Senior interview point:** `==` and `===` differ in type coercion, but neither performs deep object comparison.

## **Q2. How do you compare two arrays by content?**

Three common approaches:

**1. Convert to strings**

```javascript
const a = [1, 2, 3];
const b = [1, 2, 3];

console.log(a.toString() === b.toString());
// true
```

Problem:

```javascript
console.log([1, 2].toString() === ["1", "2"].toString());
// true
```

Different element types produce the same string representation.

Nested arrays can also produce ambiguous representations.

**2. Compare elements**

```javascript
function shallowArrayEqual(a, b) {
  return (
    Array.isArray(a) &&
    Array.isArray(b) &&
    a.length === b.length &&
    a.every((value, index) => Object.is(value, b[index]))
  );
}

console.log(shallowArrayEqual([1, 2], [1, 2]));
// true
```

This compares elements shallowly.

**3. JSON.stringify**

```javascript
JSON.stringify([1, 2]) === JSON.stringify([1, 2]);
// true
```

But it has limitations with:

- `undefined`
- Functions
- Symbols
- Dates
- Maps and Sets
- Circular references
- Different object property arrangements

**Interview takeaway:** There is no universal equality function for every JavaScript value. Define whether you need shallow equality, deep equality, or domain-specific equality.

## **Q3. Why is **`[0]`** truthy but **`0`** falsy?**

```javascript
if ([0]) {
  console.log("true");
} else {
  console.log("false");
}

if (0) {
  console.log("true");
} else {
  console.log("false");
}
```

Output

```plaintext
true
false
```

JavaScript treats objects as truthy, including empty arrays and empty objects.

```javascript
Boolean([]); // true
Boolean({}); // true
Boolean([0]); // true
Boolean(""); // false
Boolean(0); // false
Boolean(null); // false
Boolean(NaN); // false
Boolean(false); // false
```

**Production trap:**

```javascript
if (users) {
  // This also executes when users = []
}
```

If you need to check whether an array contains elements:

```javascript
if (users.length > 0) {
  // Has users
}
```

## **Q4. Why does adding two arrays produce a string?**

```javascript
console.log([1, 2] + [3, 4]);
```

Output

```plaintext
1,23,4
```

The `+` operator can perform either addition or string concatenation.

Arrays are converted to primitive values. Their normal string representation comes from joining their elements with commas.

```javascript
[1, 2].toString(); // "1,2"
[3, 4].toString(); // "3,4"
```

Therefore:

```javascript
"1,2" + "3,4";
// "1,23,4"
```

To concatenate arrays:

```javascript
const result = [...[1, 2], ...[3, 4]];

console.log(result);
// [1, 2, 3, 4]
```

Or:

```javascript
const result = [1, 2].concat([3, 4]);
```

## **Q5. What happens with unary plus?**

```javascript
var a = "Hello";
var b = +a;

console.log(typeof a, typeof b, b);
```

Output

```plaintext
string number NaN
```

Unary `+` attempts to convert a value into a number.

```javascript
console.log(+"123"); // 123
console.log(+"12.5"); // 12.5
console.log(+""); // 0
console.log(+"Hello"); // NaN
console.log(+true); // 1
console.log(+false); // 0
console.log(+null); // 0
console.log(+undefined); // NaN
```

An important trap:

```javascript
typeof NaN;
// "number"
```

`NaN` represents an invalid numeric result, but it belongs to the JavaScript Number type.

## **Q6. Why does **`typeof null`** return **`"object"`**?**

```javascript
console.log(typeof null);
console.log(typeof undefined);
```

Output:

```plaintext
object
undefined
```

`typeof null` is a historical JavaScript quirk preserved for backward compatibility.

Correct null checking:

```javascript
const value = null;

console.log(value === null); // true
```

To check both null and undefined:

```javascript
if (value == null) {
  // Matches null and undefined
}
```

This is one of the relatively few intentional uses of loose equality.

## **Q7. Why does **`+`** concatenate but **`-`** subtract?**

```javascript
console.log(4 + "3");
console.log(4 - "3");
```

Output:

```plaintext
43
1
```

`+` supports string concatenation.

`-` performs numeric conversion.

```javascript
4 + "3"; // "43"
4 - "3"; // 1
4 * "3"; // 12
4 / "2"; // 2
```

**Interview trap:**

```javascript
console.log("10" + 5 + 2);
console.log(10 + 5 + "2");
```

Output:

```plaintext
1052
152
```

Evaluation proceeds from left to right.

## **Q8. Why does **`0.1 + 0.2`** not equal **`0.3`**?**

```javascript
console.log(0.1 + 0.2);
```

Output:

```plaintext
0.30000000000000004
```

JavaScript numbers use IEEE 754 double-precision floating-point representation.

Some decimal fractions cannot be represented exactly in binary.

For example, just as `1/3` repeats in decimal notation, `0.1` has a repeating representation in binary.

**Comparison:**

```javascript
console.log(0.1 + 0.2 === 0.3);
// false
```

For approximate comparisons:

```javascript
function nearlyEqual(a, b, epsilon = 1e-10) {
  return Math.abs(a - b) < epsilon;
}

console.log(nearlyEqual(0.1 + 0.2, 0.3));
// true
```

For fixed decimal formatting:

```javascript
const result = Number((0.1 + 0.2).toFixed(2));

console.log(result); // 0.3
```

For financial calculations, don't rely on floating-point rounding alone. Consider integer minor units, such as paise, or an appropriate decimal arithmetic library.

## **Q9. How do **`||`** and **`&&`** work?**

```javascript
console.log(0 || 1);
console.log(1 || 2);
console.log(0 && 1);
console.log(1 && 2);
```

Output:

```plaintext
1
1
0
2
```

These operators return operands, not necessarily Boolean values.

\| Operator | Behavior |\
\|---|---|\
\| `a || b` | Returns first truthy operand, otherwise last operand |\
\| `a && b` | Returns first falsy operand, otherwise last operand |

Examples:

```javascript
const username = "" || "Guest";

console.log(username); // Guest
```

For a nullish default, use `??`:

```javascript
const quantity = 0 ?? 10;

console.log(quantity); // 0
```

Difference:

```javascript
0 || 10; // 10
0 ?? 10; // 0
```

**Senior interview point:** Use `??` when zero, false or empty string are valid values and only nullish values should trigger the fallback.

## **Q10. Why do **`Math.min()`** and **`Math.max()`** return Infinity?**

```javascript
console.log(Math.min() < Math.max());
console.log(Math.min() > Math.max());
```

Output:

```plaintext
false
true
```

Because:

```javascript
Math.min(); // Infinity
Math.max(); // -Infinity
```

The mathematical idea is that positive infinity acts as the initial identity value for finding a minimum, while negative infinity acts as the initial identity value for finding a maximum.

Example:

```javascript
const numbers = [5, 2, 9, 1];

console.log(Math.min(...numbers)); // 1
console.log(Math.max(...numbers)); // 9
```

For large arrays, avoid spreading an unbounded number of elements into a function call. Use a loop or reduction instead.

# **Section 2 — Objects and Arrays**

## **Q11. Why do two objects become the same object key?**

```javascript
const a = {};

const b = { key: "b" };
const c = { key: "c" };

a[b] = 123;
a[c] = 456;

console.log(a[b]);
```

Output:

```plaintext
456
```

Ordinary object property keys are strings or symbols.

When an object is used as a property key, it is converted to a primitive, normally producing:

```javascript
String(b); // "[object Object]"
String(c); // "[object Object]"
```

Both therefore access the same property.

**Better approach: use Map**

```javascript
const map = new Map();

const b = { key: "b" };
const c = { key: "c" };

map.set(b, 123);
map.set(c, 456);

console.log(map.get(b)); // 123
console.log(map.get(c)); // 456
```

Map preserves object identity as a key.

## **Q12. Difference between Object.keys, values and entries**

```javascript
const obj = {
  one: 1,
  two: 2,
  three: 3,
};

console.log(Object.keys(obj));
console.log(Object.values(obj));
console.log(Object.entries(obj));
```

Output:

```javascript
["one", "two", "three"][(1, 2, 3)][(["one", 1], ["two", 2], ["three", 3])];
```

Example: iterate over properties.

```javascript
for (const [key, value] of Object.entries(obj)) {
  console.log(key, value);
}
```

This is especially useful when transforming API response objects.

## **Q13. What are computed property names?**

```javascript
const dynamic = "flavor";

const item = {
  name: "Biscuit",
  [dynamic]: "Chocolate",
};

console.log(item);
```

Output:

```javascript
{
  name: "Biscuit",
  flavor: "Chocolate"
}
```

The expression inside square brackets is evaluated to determine the property name.

Useful for dynamic updates:

```javascript
function updateUser(user, field, value) {
  return {
    ...user,
    [field]: value,
  };
}

const updated = updateUser({ name: "Alex", age: 20 }, "age", 21);
```

Output:

```javascript
{ name: "Alex", age: 21 }
```

## **Q14. Does Object.freeze prevent mutation?**

```javascript
const USER = {
  Name: "Nag",
  age: 25,
};

Object.freeze(USER);

USER.age = 27;

console.log(USER.age);
```

In a non-strict script, output:

```plaintext
25
```

In strict mode, assigning to a frozen property throws a `TypeError`.

`Object.freeze()` prevents:

- Adding properties.
- Removing properties.
- Changing existing property values.
- Changing property descriptors in prohibited ways.

But it is shallow.

```javascript
const user = {
  name: "Alex",
  address: {
    city: "Pune",
  },
};

Object.freeze(user);

user.address.city = "Mumbai";

console.log(user.address.city);
// Mumbai
```

The nested object was not frozen.

A recursive deep-freeze implementation appears in Q50 of your earlier coding list.

## **Q15. Why can properties of a const object change?**

```javascript
const USER = {
  Name: "Nag",
  age: 25,
};

USER.age = 27;

console.log(USER.age);
```

Output:

```plaintext
27
```

`const` protects the variable binding, not the internal properties of the referenced object.

This works:

```javascript
USER.age = 27;
```

This fails:

```javascript
USER = {};
// TypeError: Assignment to constant variable
```

**Remember:**

- `const` prevents rebinding.
- `Object.freeze` prevents shallow object mutation.
- Deep freezing requires recursively freezing nested objects.

## **Q16. Four ways to empty an array**

```javascript
const arrayList = [1, 2, 3];

arrayList.length = 0;
```

Other options:

```javascript
arrayList.splice(0, arrayList.length);
```

```javascript
while (arrayList.length) {
  arrayList.pop();
}
```

```javascript
arrayList = [];
```

The last example requires `let`, not `const`.

**Important reference difference:**

```javascript
const a = [1, 2, 3];
const b = a;

a.length = 0;

console.log(b); // []
```

Both variables point to the same array.

But:

```javascript
let a = [1, 2, 3];
const b = a;

a = [];

console.log(b); // [1, 2, 3]
```

Reassignment creates a new binding target; it doesn't mutate the old array.

## **Q17. Is Array.prototype an array?**

```javascript
console.log(Array.isArray(Array.prototype));
```

Output:

```plaintext
true
```

`Array.prototype` is itself an array object.

It serves as the prototype for arrays created through array literals and the normal Array constructor.

```javascript
const arr = [1, 2, 3];

console.log(Object.getPrototypeOf(arr) === Array.prototype);
// true
```

This is an example of JavaScript's prototype-based inheritance.

## **Q18. Why does for...of throw for plain objects?**

```javascript
const myMoney = {
  quarters: 4,
  dimes: 10,
  nickels: 20,
  pennies: 100,
};

for (const coin of myMoney) {
  console.log(coin);
}
```

Output:

```plaintext
TypeError: myMoney is not iterable
```

`for...of` expects an iterable object that provides a `Symbol.iterator` method.

Arrays, strings, Maps and Sets are iterable by default. Ordinary objects are not.

**Correct approach:**

```javascript
for (const [coin, amount] of Object.entries(myMoney)) {
  console.log(`${coin}: ${amount}`);
}
```

You can also implement an iterator for your own object, but `Object.entries()` is generally the simpler choice for ordinary property traversal.

## **Q19. How does array destructuring skip elements?**

```javascript
const props = [
  { age: 23, name: "abreh" },
  { age: 27, name: "Yonas" },
  { age: 25, name: "sara" },
];

const [, { name }] = props;

console.log(name);
```

Output:

```plaintext
Yonas
```

The first comma skips index zero.

Equivalent code:

```javascript
const name = props[1].name;
```

Destructuring also supports defaults:

```javascript
const [first = "Guest"] = [];

console.log(first); // Guest
```

Be careful: destructuring from `null` or `undefined` throws unless you provide a fallback object or array.

## **Q20. Why is sort with Math.random not a good shuffle?**

```javascript
const arr = [5, 24, 120, -23, 4, 5, -34, 98];

const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);
```

The output changes between runs.

But this approach is not statistically uniform. Sorting algorithms expect a consistent comparator, and a random comparator violates that expectation.

**Use Fisher–Yates instead:**

```javascript
function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

console.log(shuffle([1, 2, 3, 4, 5]));
```

Complexity:

- Time: \\(O(n)\\)
- Extra space: \\(O(n)\\) because this version copies the array.

This is the preferred general-purpose shuffle. For security-sensitive randomness, use a cryptographically secure random source rather than `Math.random()`.

# **Section 3 — Scope, Closures and **`this`

## **Q21. Why does var produce 3, 3, 3 but let produces 0, 1, 2?**

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1);
}
```

Output:

```plaintext
3
3
3
```

With `let`:

```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1);
}
```

Output:

```plaintext
0
1
2
```

**Explanation:**

`var` is function-scoped. All three callbacks close over the same variable.

By the time the callbacks run, the loop has finished and `i` is 3.

`let` creates a separate per-iteration binding for the loop variable.

**Older alternative using an IIFE:**

```javascript
for (var i = 0; i < 3; i++) {
  (function (value) {
    setTimeout(() => console.log(value), 1);
  })(i);
}
```

## **Q22. What is the return type of an IIFE?**

```javascript
function sayHi() {
  return (() => 0)();
}

console.log(typeof sayHi());
```

Output:

```plaintext
number
```

An IIFE is an Immediately Invoked Function Expression.

```javascript
(() => {
  console.log("Executed immediately");
})();
```

The inner arrow function returns `0`, so `sayHi()` returns the number zero.

Common use cases historically included:

- Creating private scopes.
- Avoiding global variables.
- Module patterns.
- Isolating variables.

Modern JavaScript modules and block-scoped declarations reduce the need for many old IIFE patterns.

## **Q23. Why does a detached method lose its **`this`**?**

```javascript
function foo() {
  console.log(this.a);
}

var obj = {
  a: "in obj",
  foo: foo,
};

var a = "outside obj";

function doFoo(fn) {
  fn();
}

doFoo(obj.foo);
doFoo.call(obj, obj.foo);
```

In a classic non-strict browser script, the expected output is:

```plaintext
outside obj
outside obj
```

There are two important concepts here.

**First:**

```javascript
obj.foo();
```

The receiver is `obj`, so `this` points to `obj`.

**Second:**

```javascript
doFoo(obj.foo);
```

The method is passed as a function value. Inside `doFoo`, it is called as:

```javascript
fn();
```

The call-site no longer supplies `obj` as its receiver.

**Why does **`doFoo.call(obj, obj.foo)`** still not fix it?**

Because `this` inside `doFoo` is `obj`, but `fn()` is still a plain function call.

In strict mode, `this` inside `foo` would be `undefined` instead of the global object.

**Fix with bind:**

```javascript
doFoo(obj.foo.bind(obj));
```

Output:

```plaintext
in obj
```

## **Q24. Difference between this.logProp and a local variable?**

```javascript
const testThis = {
  property: "foo",

  logProp: function () {
    const logProp = "bar";

    console.log(this.logProp);
  },
};

testThis.logProp();
```

Output:

```plaintext
[Function: logProp]
```

These are different identifiers:

```javascript
const logProp = "bar";
```

Creates a local variable.

```javascript
this.logProp;
```

Accesses the property called `logProp` on the object referenced by `this`.

Since `this` points to `testThis`, it returns the function itself.

To log the local variable:

```javascript
console.log(logProp); // bar
```

## **Q25. How does a closure retain an outer variable?**

```javascript
(function (a) {
  return (function () {
    console.log(a);
    a = 6;
  })();
})(21);
```

Output:

```plaintext
21
```

The inner function can access the outer function's parameter even after the outer function's execution context would otherwise have finished.

This is a closure.

Example:

```javascript
function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

The inner function retains access to `count`.

**Real-world use cases:**

- Private state.
- Event handlers.
- Function factories.
- Memoization.
- Debouncing.
- Throttling.

## **Q26. Why does typeof y return string?**

```javascript
let y = 1;

y = typeof x;

console.log(typeof y);
```

Output:

```plaintext
string
```

The variable `x` is undeclared.

However, JavaScript permits:

```javascript
typeof x;
```

to return:

```plaintext
undefined
```

The important point is that `typeof` returns a string.

Therefore:

```javascript
y = "undefined";
```

And:

```javascript
typeof y;
// "string"
```

Compare:

```javascript
console.log(typeof x); // "undefined"

let y = typeof x;

console.log(y); // "undefined"
console.log(typeof y); // "string"
```

# **Section 4 — Prototypes and Built-ins**

## **Q27. How can we add a custom method to String.prototype?**

```javascript
String.prototype.printData = () => "Printing data";

const data = "Instagram";

console.log(data.printData());
```

Output:

```plaintext
Printing data
```

JavaScript allows property access on primitives through temporary object wrappers.

This is called auto-boxing.

Conceptually:

```javascript
const data = "Instagram";

data.printData();
```

JavaScript performs a prototype lookup through the String prototype.

**Important production warning:** Avoid adding custom properties to built-in prototypes in application code and shared libraries. It can cause naming collisions and unexpected behavior.

Also, arrow functions do not receive their own `this`. If a prototype method needs to access the current string value, use a regular function:

```javascript
String.prototype.printValue = function () {
  return this.toString();
};

console.log("Hello".printValue());
// Hello
```

## **Q28. Is checking constructor.name a reliable way to identify plain objects?**

```javascript
function isObject(obj) {
  return obj != null && obj.constructor.name === "Object";
}

console.log(isObject({})); // true
console.log(isObject([])); // false
console.log(isObject(null)); // false
```

The supplied example works for these ordinary cases.

But it is not a robust general-purpose check.

Problems:

- An object can have no constructor.
- The constructor property can be overridden.
- Cross-realm objects may have different constructor identities.
- Null-prototype objects have no inherited constructor.
- A custom class can have an unusual name.

A more defensive plain-object check:

```javascript
function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return prototype === Object.prototype || prototype === null;
}
```

Example:

```javascript
console.log(isPlainObject({})); // true
console.log(isPlainObject([])); // false
console.log(isPlainObject(null)); // false
console.log(isPlainObject(new Date())); // false
```

## **Q29. Why doesn't toUpperCase modify the original string?**

```javascript
let myString = "hello world";

myString.toUpperCase();

console.log(myString.split(" "));
```

Output:

```javascript
["hello", "world"];
```

Strings are immutable.

Methods such as `toUpperCase()` return a new string instead of changing the original.

```javascript
let myString = "hello world";

myString = myString.toUpperCase();

console.log(myString);
// HELLO WORLD
```

This differs from mutable arrays:

```javascript
const arr = [1, 2];

arr.push(3);

console.log(arr);
// [1, 2, 3]
```

## **Q30. Why does filter(Boolean) remove falsy values?**

```javascript
const values = ["web", "", "undefined", "javascript", null, false];

console.log(values.filter(Boolean));
```

Output:

```javascript
["web", "undefined", "javascript"];
```

`filter()` retains elements for which the callback returns a truthy value.

`Boolean` converts each element into a Boolean.

```javascript
Boolean(""); // false
Boolean(null); // false
Boolean(false); // false
Boolean("undefined"); // true
```

**Production warning:**

```javascript
[0, 1, 2].filter(Boolean);
// [1, 2]
```

This also removes zero, which might be valid data.

If you only want to remove null and undefined:

```javascript
const result = values.filter((value) => value != null);
```

## **Q31. What does Array.find return?**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Wick" },
  { id: 3, name: "Kim" },
];

const user = users.find((u) => u.name === "Kim");

console.log(user);
```

Output:

```javascript
{ id: 3, name: "Kim" }
```

`find()` returns the first matching element, not an array.

If no matching element exists:

```javascript
users.find((u) => u.id === 99);
// undefined
```

Comparison:

| Method        | Result                          |
| ------------- | ------------------------------- |
| `find()`      | First matching element          |
| `filter()`    | All matching elements           |
| `findIndex()` | Index of first matching element |
| `some()`      | Boolean                         |
| `every()`     | Boolean                         |

## **Q32. How does reduce sum digits of a numeric string?**

```javascript
let numbers = "01234";

let result = numbers.split("").reduce((a, b) => parseInt(a) + parseInt(b));

console.log(result);
```

Output:

```plaintext
10
```

Step-by-step:

```plaintext
Initial array: ["0", "1", "2", "3", "4"]

0 + 1 = 1
1 + 2 = 3
3 + 3 = 6
6 + 4 = 10
```

A cleaner implementation:

```javascript
const sumDigits = (value) =>
  [...value].reduce((sum, digit) => sum + Number(digit), 0);

console.log(sumDigits("01234"));
// 10
```

Adding an initial value (`0`) makes the function work with empty strings too.

## **Q33. Why does map(Number) produce zero for an empty string?**

```javascript
const stringNumbers = ["123", "4.45", "abc", "1000", "0", ""];

console.log(stringNumbers.map(Number));
```

Output:

```javascript
[123, 4.45, NaN, 1000, 0, 0];
```

Because:

```javascript
Number("123"); // 123
Number("4.45"); // 4.45
Number("abc"); // NaN
Number("1000"); // 1000
Number("0"); // 0
Number(""); // 0
```

**Production issue:** An empty input being converted to zero can cause incorrect form submissions.

A safer parser might be:

```javascript
function parseNumericValue(value) {
  if (value.trim() === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}
```

## **Q34. How do you check whether a string is a palindrome?**

```javascript
let word = "madam";

console.log(word === word.split("").reverse().join(""));
```

Output:

```plaintext
true
```

A palindrome reads the same forward and backward.

More robust implementation for case and punctuation:

```javascript
function isPalindrome(value) {
  const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, "");

  return normalized === [...normalized].reverse().join("");
}

console.log(isPalindrome("Madam"));
// true
```

For arbitrary Unicode text, character normalization and grapheme handling need additional care.

# **Section 5 — Control Flow and Miscellaneous**

## **Q35. What does continue do?**

```javascript
for (let i = 0; i < 4; i++) {
  if (i === 2) continue;

  console.log(i);
}
```

Output:

```plaintext
0
1
3
```

`continue` skips the remaining statements in the current iteration and proceeds to the next iteration.

Compare:

```javascript
for (let i = 0; i < 4; i++) {
  if (i === 2) break;

  console.log(i);
}
```

Output:

```plaintext
0
1
```

- `continue`: skips current iteration.
- `break`: exits the loop.

## **Q36. Why does a labelled block produce NaN?**

```javascript
var bar = 1;
var bar = 1,
  foo = {};

foo: {
  bar = 2;
  baz = ++bar;
}

console.log(foo.baz + foo.bar + bar);
```

The quiz's expected output is:

```plaintext
NaN
```

However, there is an important issue with the supplied snippet.

In a non-strict script, `baz = ++bar` creates or updates a global variable. In strict mode, assigning to undeclared `baz` throws a `ReferenceError`.

The label:

```javascript
foo: {
  // statements
}
```

does not create an object or a new object scope. It is a labelled statement.

Therefore:

```javascript
foo.baz; // undefined
foo.bar; // undefined
bar; // 3
```

The addition becomes:

```javascript
undefined + undefined + 3;
```

Which evaluates to:

```plaintext
NaN
```

**Senior interview point:** Never confuse a label with an object property or block-scoped declaration.

## **Q37. How does conditional object spreading work?**

```javascript
const isTruthy = true;

const person = {
  name: "Tony Stark",
  ...(isTruthy && { alias: "Iron Man" }),
};

console.log(person);
```

Output:

```javascript
{
  name: "Tony Stark",
  alias: "Iron Man"
}
```

Evaluation:

```javascript
isTruthy && { alias: "Iron Man" };
```

When `isTruthy` is true, the expression returns the object.

When false, it returns false.

Object spread does not add any properties from a Boolean primitive.

**Production use case:**

```javascript
function createUser(name, isAdmin) {
  return {
    name,
    ...(isAdmin && { role: "admin" }),
  };
}
```

This can be useful when building request payloads with optional fields.

## **Q38. How do you log variable names with their values?**

```javascript
let a = 10;
let b = 20;

console.log(a, "a");
console.log({ a }, { b });
```

Output conceptually:

```plaintext
10 "a"
{ a: 10 } { b: 20 }
```

The first example passes two separate arguments.

The second uses object shorthand:

```javascript
{
  a;
}
```

Equivalent to:

```javascript
{
  a: a;
}
```

This is particularly helpful when debugging multiple variables:

```javascript
console.log({
  userId,
  status,
  loading,
  error,
});
```

It produces a readable object with variable names as property keys.

# **Important corrections and interview traps in this quiz**

| Question | Important nuance                                                              |
| -------- | ----------------------------------------------------------------------------- |
| Q2       | `JSON.stringify` is not a universal deep-equality solution.                   |
| Q8       | `toFixed()` formats a number; it isn't a complete money-calculation strategy. |
| Q14      | `Object.freeze()` is shallow.                                                 |
| Q18      | Ordinary objects aren't iterable by default.                                  |
| Q20      | Random sort comparators do not provide a uniform shuffle.                     |
| Q21      | `let` creates per-iteration bindings.                                         |
| Q23      | The `this` result depends on strict mode and the call-site.                   |
| Q27      | Extending built-in prototypes is usually undesirable in production.           |
| Q28      | `constructor.name` is not a robust plain-object check.                        |
| Q30      | `filter(Boolean)` also removes `0` and `NaN`.                                 |
| Q32      | Providing an initial accumulator makes reduce safer for empty inputs.         |
| Q36      | The code's behavior differs between strict and non-strict mode.               |

## **Test yourself: 8 tricky output questions**

Try predicting these before opening the answers.

**JavaScript output quiz**

8/8 revealed

**Q1.**

console.log([] == false);

**true**

The array converts to an empty string, then to 0. false also converts to 0.

**Q2.**

console.log(null == undefined); console.log(null === undefined);

**true, then false**

Loose equality specially treats null and undefined as equal. Strict equality does not.

**Q3.**

console.log([1] == 1);

**true**

The array converts to the string '1', then numeric 1.

**Q4.**

console.log(NaN === NaN); console.log(Object.is(NaN, NaN));

**false, then true**

NaN is unequal to itself under ===, but Object.is treats NaN as equal to NaN.

**Q5.**

console.log(typeof typeof 10);

**string**

typeof 10 returns 'number', which is itself a string. typeof that string returns 'string'.

**Q6.**

let x = 10; { let x = 20; } console.log(x);

**10**

The inner let belongs to the block scope.

**Q7.**

console.log(1 < 2 < 3); console.log(3 > 2 > 1);

**true, then false**

Comparisons are evaluated left to right. true > 1 becomes 1 > 1, which is false.

**Q8.**

console.log([] + {}); console.log({} + []);

**Usually '[object Object]' for the first; the second is context-dependent**

Object-to-primitive conversion and, for a leading brace in a statement position, JavaScript parsing rules matter. Parenthesize the second expression to force an object expression.

**Next study priority:** Focus on type coercion, execution context, closures, prototypes, equality and the event loop. These concepts form the foundation for solving the more advanced React and JavaScript interview questions.

Day 1: <https://lnkd.in/dTCeQ8yw>
Day 2: <https://lnkd.in/djEqAQAx>
Day 3: <https://lnkd.in/dstV_aVF>
Day 4: <https://lnkd.in/dXZj9Rij>
Day 5: <https://lnkd.in/dcfd-9Tc>
Day 6: <https://lnkd.in/dAeG_Jrd>
Day 7: <https://lnkd.in/dqrmBhcD>
Day 8: <https://lnkd.in/dAx_HARj>
Day 9: <https://lnkd.in/dFxtap39>
Day 10: <https://lnkd.in/dgmGbxUQ>
Day 11: <https://lnkd.in/dvFJr6sA>
Day 12: <https://lnkd.in/dU-AHiH5>
Day 13: <https://lnkd.in/d729mDfr>?
Day 14: <https://lnkd.in/d_QZvH4P>
Day 15: <https://lnkd.in/dfg9FA63>
Day 16: <https://lnkd.in/dqvmRiYu>
Day 17: <https://lnkd.in/de8uzHPQ>
Day 18: <https://lnkd.in/dUsh_XUF>
Day 19: <https://lnkd.in/dt_pyghU>
Day 20: <https://lnkd.in/dsARc7Mb>
Day 21: <https://lnkd.in/dCA-SS4K>
Day 22: <https://lnkd.in/dKYHdgvv>
Day 23: <https://lnkd.in/d9DXBpJm>
Day 24: <https://lnkd.in/dnsDdj6b>
Day 25: <https://lnkd.in/dPcbDWke>
Day 26: <https://lnkd.in/dD3RzuWe>
Day 27: <https://lnkd.in/dTahaCFu>
Day 28: <https://lnkd.in/dnj6_sTa>
Day 29: <https://lnkd.in/dY_rdb2w>
Day 30: <https://lnkd.in/d6wZxDwT>
Day 31: <https://lnkd.in/dkseWQzt>
