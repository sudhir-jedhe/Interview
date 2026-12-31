# AggregateError, Error, InternalError & URIError

Here is a complete, runnable reference with a concrete trigger example and fix for every MDN JavaScript error and warning on your list, organized by error type.

---

### 1. `AggregateError`, `Error`, `InternalError` & `URIError`

* **`AggregateError: No Promise in Promise.any was resolved`**
* **Trigger:** `await Promise.any([Promise.reject('A'), Promise.reject('B')]);`
* **Fix:** Ensure at least one promise resolves, or catch `err` and inspect `err.errors`.

* **`Error: Permission denied to access property "x"`**
* **Trigger:** Accessing `crossOriginIframe.contentWindow.document` across different origins.
* **Fix:** Use `window.postMessage()` for cross-origin iframe communication.

* **`InternalError: too much recursion`** (Firefox; V8 throws `RangeError: Maximum call stack size exceeded`)
* **Trigger:** `function loop() { loop(); } loop();`
* **Fix:** Add a base termination condition or rewrite using an iterative loop.

* **`URIError: malformed URI sequence`**
* **Trigger:** `decodeURIComponent('%E0%A4%A');` (incomplete UTF-8 percent-encoding) or `decodeURIComponent('100%')`.
* **Fix:** Encode raw `%` signs (`'100%25'`) or wrap `decodeURIComponent` in `try/catch`.

---

### 2. `RangeError` (11 Errors)

* **`RangeError: argument is not a valid code point`**
* **Trigger:** `String.fromCodePoint(-1);` or `String.fromCodePoint(0x110000);` (valid Unicode range is `0` to `0x10FFFF`).
* **Fix:** Clamp or validate code points within `0 <= cp <= 0x10FFFF`.

* **`RangeError: BigInt division by zero`**
* **Trigger:** `10n / 0n;` or `10n % 0n;`
* **Fix:** Guard divisors (`if (divisor === 0n) throw ...`) before dividing `BigInt`s.

* **`RangeError: BigInt negative exponent`**
* **Trigger:** `2n ** -3n;` (`BigInt` cannot represent fractional results like `0.125`).
* **Fix:** Use standard `Number` (`2 ** -3`) or scale with integer division.

* **`RangeError: form must be one of 'NFC', 'NFD', 'NFKC', or 'NFKD'`**
* **Trigger:** `'café'.normalize('lowercase');`
* **Fix:** Pass only `'NFC'`, `'NFD'`, `'NFKC'`, or `'NFKD'`.

* **`RangeError: invalid array length`**
* **Trigger:** `new Array(-1);` or `new Array(2 ** 32);` (max array length is `2^32 - 1`).
* **Fix:** Validate length is an integer between `0` and `4294967295`.

* **`RangeError: invalid date`**
* **Trigger:** `new Date('not-a-date').toISOString();`
* **Fix:** Check `!Number.isNaN(date.getTime())` before calling `.toISOString()`.

* **`RangeError: precision is out of range`**
* **Trigger:** `(12.34).toFixed(105);` (valid range is `0`–`100`) or `(12.34).toPrecision(0);` (`1`–`100`).
* **Fix:** Keep precision arguments within `0..100` (`toFixed`/`toExponential`) or `1..100` (`toPrecision`).

* **`RangeError: radix must be an integer`**
* **Trigger:** `(10).toString(37);` or `(10).toString(1);`
* **Fix:** Pass a radix integer between `2` and `36`.

* **`RangeError: repeat count must be less than infinity`**
* **Trigger:** `'a'.repeat(Infinity);`
* **Fix:** Pass a finite non-negative integer.

* **`RangeError: repeat count must be non-negative`**
* **Trigger:** `'a'.repeat(-2);`
* **Fix:** Ensure count `>= 0` (e.g., `'a'.repeat(Math.max(0, count))`).

* **`RangeError: x can't be converted to BigInt because it isn't an integer`**
* **Trigger:** `BigInt(3.14);` or `BigInt(NaN);`
* **Fix:** Truncate first (`BigInt(Math.trunc(3.14))`) or check `Number.isInteger(x)`.

---

### 3. `ReferenceError` (5 Errors)

* **`ReferenceError: "x" is not defined`**
* **Trigger:** `console.log(undeclaredVar);`
* **Fix:** Declare the variable with `const`/`let` or check `typeof undeclaredVar !== 'undefined'`.

* **`ReferenceError: assignment to undeclared variable "x"`**
* **Trigger:** `'use strict'; x = 10;` (without `let`, `const`, or `var`).
* **Fix:** Add `let x = 10;` or `const x = 10;`.

* **`ReferenceError: can't access lexical declaration 'X' before initialization`**
* **Trigger:** `console.log(x); const x = 5;` (Temporal Dead Zone).
* **Fix:** Move the declaration above all references to `x`.

* **`ReferenceError: must call super constructor before using 'this' in derived class constructor`**
* **Trigger:** `class Child extends Parent { constructor() { this.a = 1; super(); } }`
* **Fix:** Call `super()` as the first statement before touching `this`.

* **`ReferenceError: super() called twice in derived class constructor`**
* **Trigger:** `class Child extends Parent { constructor() { super(); super(); } }`
* **Fix:** Invoke `super()` once per constructor execution path.

---

### 4. `SyntaxError` — Strict Mode, Variables, Functions & Classes (25 Errors)

* **`SyntaxError: 'arguments'/'eval' can't be defined or assigned to in strict mode code`**
* **Trigger:** `'use strict'; let eval = 1;` or `function fn(arguments) {}`
* **Fix:** Rename the variable or parameter.

* **`SyntaxError: "0"-prefixed octal literals are deprecated`**
* **Trigger:** `'use strict'; const n = 0755;`
* **Fix:** Use explicit `0o` octal prefix: `const n = 0o755;`.

* **`SyntaxError: "use strict" not allowed in function with non-simple parameters`**
* **Trigger:** `function fn(a = 1) { 'use strict'; }`
* **Fix:** Place `'use strict';` at the top of the file/module instead of inside the function.

* **`SyntaxError: "x" is a reserved identifier`**
* **Trigger:** `'use strict'; const implements = true;` (or `interface`, `package`, `private`, `protected`, `public`, `static`, `yield`).
* **Fix:** Choose a non-reserved identifier name.

* **`SyntaxError: a declaration in the head of a for-of loop can't have an initializer`**
* **Trigger:** `for (const x = 0 of [1, 2]) {}`
* **Fix:** Remove `= 0`: `for (const x of [1, 2]) {}`.

* **`SyntaxError: applying the 'delete' operator to an unqualified name is deprecated`**
* **Trigger:** `'use strict'; let x = 1; delete x;`
* **Fix:** Only use `delete` on object properties (`delete obj.x`), or set `x = undefined`.

* **`SyntaxError: arguments is not valid in fields`**
* **Trigger:** `class C { prop = arguments[0]; }`
* **Fix:** Access `arguments` (or rest params `...args`) inside `constructor(...args)` instead.

* **`SyntaxError: await is only valid in async functions, async generators and modules`**
* **Trigger:** `function syncFn() { await fetch('/'); }`
* **Fix:** Mark the enclosing function `async function syncFn()` or use an ES module (`.mjs`).

* **`SyntaxError: await/yield expression can't be used in parameter`**
* **Trigger:** `async function fn(a = await getVal()) {}`
* **Fix:** Resolve the default inside the function body: `const val = a ?? await getVal();`.

* **`SyntaxError: cannot use ?? unparenthesized within || and && expressions`**
* **Trigger:** `const x = a || b ?? c;`
* **Fix:** Add explicit parentheses: `const x = (a || b) ?? c;`.

* **`SyntaxError: continue must be inside loop`**
* **Trigger:** `if (true) { continue; }`
* **Fix:** Only use `continue` inside `for`, `while`, or `do...while`.

* **`SyntaxError: duplicate formal argument x`**
* **Trigger:** `'use strict'; function fn(x, x) {}` (also fails in sloppy mode with arrow functions `(x, x) => {}`).
* **Fix:** Give each parameter a unique name.

* **`SyntaxError: for-in loop head declarations may not have initializers`**
* **Trigger:** `for (const k = 'a' in obj) {}`
* **Fix:** Remove `= 'a'`: `for (const k in obj) {}`.

* **`SyntaxError: function statement requires a name`**
* **Trigger:** `function () { return 1; }` at statement level.
* **Fix:** Name it (`function fn() {}`) or wrap it as an expression (`(function () {})`).

* **`SyntaxError: functions cannot be labelled`**
* **Trigger:** `'use strict'; myLabel: function fn() {}`
* **Fix:** Remove the label or wrap the function inside a labeled block: `myLabel: { function fn() {} }`.

* **`SyntaxError: getter and setter for private name #x should either be both static or non-static`**
* **Trigger:** `class C { static get #x() { return 1; } set #x(v) {} }`
* **Fix:** Make both `static` or both instance-level.

* **`SyntaxError: getter functions must have no arguments`**
* **Trigger:** `const obj = { get prop(val) { return val; } };`
* **Fix:** Remove parameters from getters: `get prop() { ... }`.

* **`SyntaxError: identifier starts immediately after numeric literal`**
* **Trigger:** `const 1st = 'gold';` or `123abc`
* **Fix:** Identifiers cannot start with digits (`const first = 'gold';`).

* **`SyntaxError: illegal character`**
* **Trigger:** Pasting invisible zero-width spaces (`\u200B`) or smart quotes (`“hello”`) into source code.
* **Fix:** Replace non-ASCII punctuation/whitespace with standard ASCII quotes and spaces.

* **`SyntaxError: import declarations may only appear at top level of a module`**
* **Trigger:** `if (cond) { import fs from 'node:fs'; }`
* **Fix:** Move `import` to the top of the file or use dynamic `await import('node:fs')`.

* **`SyntaxError: invalid assignment left-hand side`**
* **Trigger:** `if (a = b) {}` is valid, but `getVal() = 5;` or `a + b = 10;` is invalid.
* **Fix:** Assign only to a variable, object property, or destructuring pattern.

* **`SyntaxError: invalid BigInt syntax`**
* **Trigger:** `const b = 10.5n;` or `const c = 012n;`
* **Fix:** Use integer literals without leading zeros (`10n`, `0o12n`).

* **`SyntaxError: JSON.parse: bad parsing`**
* **Trigger:** `JSON.parse("{ 'a': 1 }");` (single quotes or trailing commas).
* **Fix:** Use valid double-quoted JSON: `JSON.parse('{"a": 1}');`.

* **`SyntaxError: label not found`**
* **Trigger:** `break nonExistentLabel;`
* **Fix:** Ensure `nonExistentLabel:` wraps the `break` statement.

* **`SyntaxError: new keyword cannot be used with an optional chain`**
* **Trigger:** `new obj?.Constructor();`
* **Fix:** Guard before calling `new`: `obj?.Constructor ? new obj.Constructor() : undefined`.

---

### 5. `SyntaxError` — Delimiters, Literals, Operators & Classes (26 Errors)

* **`SyntaxError: missing : after property id`**
* **Trigger:** `const obj = { a 1 };`
* **Fix:** Add colon: `const obj = { a: 1 };`.

* **`SyntaxError: missing ) after argument list`**
* **Trigger:** `console.log('hello' 'world');` (missing comma).
* **Fix:** Add comma: `console.log('hello', 'world');`.

* **`SyntaxError: missing ) after condition`**
* **Trigger:** `if (x === 1 y === 2) {}` (missing `&&` or `||`).
* **Fix:** Add logical operator: `if (x === 1 && y === 2) {}`.

* **`SyntaxError: missing ] after element list`**
* **Trigger:** `const arr = [1, 2 3];`
* **Fix:** Add missing comma or closing bracket `]`.

* **`SyntaxError: missing } after function body`**
* **Trigger:** `function fn() { if (true) { return 1; }` (unclosed `{`).
* **Fix:** Balance curly braces `{ ... }`.

* **`SyntaxError: missing } after property list`**
* **Trigger:** `const obj = { a: 1 b: 2 };`
* **Fix:** Separate properties with commas: `{ a: 1, b: 2 }`.

* **`SyntaxError: missing = in const declaration`**
* **Trigger:** `const x;`
* **Fix:** Initialize `const x = 0;` or use `let x;`.

* **`SyntaxError: missing formal parameter`**
* **Trigger:** `function fn(a, ) {}` (trailing comma in older JS) or `function fn(123) {}`.
* **Fix:** Provide valid parameter identifiers.

* **`SyntaxError: missing name after . operator`**
* **Trigger:** `obj..prop` or `obj.123`
* **Fix:** Use `obj.prop` or bracket notation `obj[123]`.

* **`SyntaxError: missing variable name`**
* **Trigger:** `let = 5;` or `const a = 1, ;`
* **Fix:** Provide an identifier after `let`/`const`/`var`.

* **`SyntaxError: octal escape sequences can't be used in untagged template literals or in strict mode code`**
* **Trigger:** ``\101`` or `'use strict'; '\101';`
* **Fix:** Use hex or Unicode escapes: `'\x41'` or `'\u0041'`.

* **`SyntaxError: parameter after rest parameter`**
* **Trigger:** `function fn(...rest, last) {}`
* **Fix:** Place `...rest` as the final parameter: `function fn(first, ...rest) {}`.

* **`SyntaxError: private fields can't be deleted`**
* **Trigger:** `class C { #x = 1; del() { delete this.#x; } }`
* **Fix:** Set `this.#x = undefined` instead of using `delete`.

* **`SyntaxError: property name __proto__ appears more than once in object literal`**
* **Trigger:** `const o = { __proto__: Array.prototype, __proto__: Object.prototype };`
* **Fix:** Define `__proto__` at most once in an object literal.

* **`SyntaxError: redeclaration of formal parameter "x"`**
* **Trigger:** `function fn(x) { let x = 2; }`
* **Fix:** Reassign `x = 2` without `let`/`const`, or use a different variable name.

* **`SyntaxError: reference to undeclared private field or method #x`**
* **Trigger:** `class C { getX() { return this.#x; } }` (`#x` never declared in class body).
* **Fix:** Declare `#x;` inside `class C`.

* **`SyntaxError: rest parameter may not have a default`**
* **Trigger:** `function fn(...args = []) {}`
* **Fix:** Remove `= []` (`...args` is already an array `[]` when no arguments are passed).

* **`SyntaxError: return not in function`**
* **Trigger:** `return 42;` at the top level of a script or module.
* **Fix:** Only use `return` inside a function body.

* **`SyntaxError: setter functions must have one argument`**
* **Trigger:** `const obj = { set prop() {} };` or `set prop(a, b) {}`
* **Fix:** Define exactly one parameter: `set prop(value) {}`.

* **`SyntaxError: string literal contains an unescaped line break`**
* **Trigger:** `'line 1\n<actual newline>\nline 2'`
* **Fix:** Escape with `\n` or use a backtick template literal ``line 1\nline 2``.

* **`SyntaxError: super() is only valid in derived class constructors`**
* **Trigger:** `class Base { constructor() { super(); } }` (no `extends`) or calling `super()` inside a regular method.
* **Fix:** Only call `super()` inside the `constructor` of a subclass (`class Sub extends Base`).

* **`SyntaxError: tagged template cannot be used with optional chain`**
* **Trigger:** `obj?.tag`hello``
* **Fix:** Call the tag only after confirming existence: `obj?.tag && obj.tag`hello``.

* **`SyntaxError: Unexpected '#' used outside of class body`**
* **Trigger:** `const obj = { #secret: 1 };`
* **Fix:** Private `#` names are only valid inside `class` declarations/expressions.

* **`SyntaxError: Unexpected token`**
* **Trigger:** `const x = { a: 1,, b: 2 };` or passing HTML (`<!DOCTYPE html>`) to `JSON.parse()`.
* **Fix:** Fix the malformed token or check API response `Content-Type` before `JSON.parse()`.

* **`SyntaxError: unlabeled break must be inside loop or switch`**
* **Trigger:** `if (true) { break; }`
* **Fix:** Add a label (`block: { if (true) break block; }`) or move inside a loop/`switch`.

* **`SyntaxError: unparenthesized unary expression can't appear on the left-hand side of '**'`**
* **Trigger:** `const x = -2 ** 2;`
* **Fix:** Parenthesize explicitly: `(-2) ** 2` (`4`) or `-(2 ** 2)` (`-4`).

* **`SyntaxError: use of super property/member accesses only valid within methods or eval code within methods`**
* **Trigger:** `const fn = () => super.toString();` at top level.
* **Fix:** Use `super.prop` only inside class methods or object literal methods.

* **`SyntaxError: Using //@ to indicate sourceURL pragmas is deprecated. Use //# instead`**
* **Trigger:** `//@ sourceURL=bundle.js`
* **Fix:** Replace `//@` with `//# sourceURL=bundle.js`.

---

### 6. `SyntaxError` — Regular Expressions (16 Errors)

* **`SyntaxError: \ at end of pattern`**
* **Trigger:** `new RegExp('abc\\');` (trailing single backslash in regex string).
* **Fix:** Escape the backslash (`'abc\\\\'`) or remove it.

* **`SyntaxError: character class escape cannot be used in class range in regular expression`**
* **Trigger:** `/[\d-a]/` (cannot create a range starting from `\d`).
* **Fix:** Escape the hyphen (`/[\d\-a]/`) or put `-` at the start/end (`/[-a\d]/`).

* **`SyntaxError: duplicate capture group name in regular expression`**
* **Trigger:** `/(?<id>\d+)-(?<id>\w+)/` (in the same branch).
* **Fix:** Use unique capture group names (note: duplicate names *are* allowed across separate `|` alternation branches in ES2025+).

* **`SyntaxError: incomplete quantifier in regular expression`**
* **Trigger:** `/a{1,/` (with `u` or `v` flag) or malformed `{`.
* **Fix:** Close the quantifier (`/a{1,3}/`) or escape `\{`.

* **`SyntaxError: invalid capture group name in regular expression`**
* **Trigger:** `/(?<123>abc)/` or `/(?<my-name>abc)/`
* **Fix:** Use a valid JS identifier: `/(?<my_name>abc)/`.

* **`SyntaxError: invalid character in class in regular expression`**
* **Trigger:** `/[a--b]/v` (double hyphen inside `v`-flag set notation).
* **Fix:** Escape hyphens (`/[a\--b]/v`) or place `-` at the end.

* **`SyntaxError: invalid class set operation in regular expression`**
* **Trigger:** `/[\w&&]/v` (missing right-hand operand for `&&` intersection).
* **Fix:** Complete both sides of the set operation: `/[\w&&\d]/v`.

* **`SyntaxError: invalid decimal escape in regular expression`**
* **Trigger:** `/\1/u` when there is no capture group 1.
* **Fix:** Add a capture group `/(a)\1/u` or use octal/hex escape if matching a char code.

* **`SyntaxError: invalid identity escape in regular expression`**
* **Trigger:** `/\a/u` (escaping a normal letter under Unicode `u` flag).
* **Fix:** Remove the unnecessary backslash (`/a/u`).

* **`SyntaxError: invalid named capture reference in regular expression`**
* **Trigger:** `/\k<missing>/` (backreference to a group name that doesn't exist).
* **Fix:** Define `(?<missing>...)` in the same regex.

* **`SyntaxError: invalid property name in regular expression`**
* **Trigger:** `/\p{NotAUnicodeProperty}/u`
* **Fix:** Use a valid Unicode property name like `/\p{Script=Greek}/u` or `/\p{Letter}/u`.

* **`SyntaxError: invalid range in character class`**
* **Trigger:** `/[z-a]/` (start char code `122` > end char code `97`).
* **Fix:** Order ascending: `/[a-z]/`.

* **`SyntaxError: invalid regexp group`**
* **Trigger:** `/(?abc)/` (missing `:` or `<name>` after `?`).
* **Fix:** Use `/(?:abc)/` (non-capturing) or `/(?<name>abc)/`.

* **`SyntaxError: invalid regular expression flag "x"`**
* **Trigger:** `new RegExp('abc', 'z');`
* **Fix:** Use valid flags (`d`, `g`, `i`, `m`, `s`, `u`, `v`, `y`).

* **`SyntaxError: invalid unicode escape in regular expression`**
* **Trigger:** `/\u{123/u` or `/\u12/u`
* **Fix:** Use 4 hex digits (`/\u0041/u`) or closed braces (`/\u{1F600}/u`).

* **`SyntaxError: negated character class with strings in regular expression`**
* **Trigger:** `/[^\q{abc}]/v` (negated `[^...]` cannot contain multi-character string literals under `v` flag).
* **Fix:** Use negative lookahead instead: `/(?!abc)./v`.

* **`SyntaxError: nothing to repeat`**
* **Trigger:** `/*abc/` or `/(?<=a)+/`
* **Fix:** Escape literal `*` (`/\*abc/`) or quantify a repeatable atom.

* **`SyntaxError: numbers out of order in {} quantifier.`**
* **Trigger:** `/a{5,2}/`
* **Fix:** Put the minimum first: `/a{2,5}/`.

* **`SyntaxError: raw bracket is not allowed in regular expression with unicode flag`**
* **Trigger:** `/a]b/u` or `/a{2/u`
* **Fix:** Escape literal brackets/braces under `u` flag: `/a\]b/u`.

---

### 7. `TypeError` (35 Errors)

* **`TypeError: 'caller', 'callee', and 'arguments' properties may not be accessed`**
* **Trigger:** `'use strict'; function f() { return arguments.callee; } f();`
* **Fix:** Call the function by its declared name instead of `arguments.callee`.

* **`TypeError: 'x' is not iterable`**
* **Trigger:** `for (const item of null) {}` or `[...123]`
* **Fix:** Default to an iterable (`for (const item of arr ?? []) {}`).

* **`TypeError: "x" is (not) "y"`** (Firefox phrasing for `undefined`/`null` checks)
* **Trigger:** `const x = undefined; x.foo;`
* **Fix:** Use optional chaining `x?.foo`.

* **`TypeError: "x" is not a constructor`**
* **Trigger:** `const Arrow = () => {}; new Arrow();` or `new Symbol();`
* **Fix:** Only use `new` with `class` or standard `function` declarations.

* **`TypeError: "x" is not a function`**
* **Trigger:** `const obj = {}; obj.missing();`
* **Fix:** Verify method name/existence (`obj.missing?.()`).

* **`TypeError: "x" is not a non-null object`**
* **Trigger:** `Object.create(123);` or `WeakMap.prototype.set.call(map, null, 'v');`
* **Fix:** Pass an object or `null` (for `Object.create(null)`).

* **`TypeError: "x" is read-only`**
* **Trigger:** `'use strict'; 'abc'[0] = 'z';` or `NaN = 5;`
* **Fix:** Create a new string (`'z' + 'abc'.slice(1)`) instead of mutating primitives.

* **`TypeError: already executing generator`**
* **Trigger:** `function* g() { gen.next(); } const gen = g(); gen.next();`
* **Fix:** Do not recursively invoke `.next()` on a generator from inside itself.

* **`TypeError: BigInt value can't be serialized in JSON`**
* **Trigger:** `JSON.stringify({ id: 9007199254740993n });`
* **Fix:** Convert `BigInt` to string (`id.toString()`) or pass a custom `JSON.stringify` replacer.

* **`TypeError: calling a builtin X constructor without new is forbidden`**
* **Trigger:** `Map();` or `Set();` or `Uint8Array();`
* **Fix:** Always use `new Map()`, `new Set()`.

* **`TypeError: can't access/set private field or method: object is not the right class`**
* **Trigger:** `class C { #x = 1; getX() { return this.#x; } } new C().getX.call({});`
* **Fix:** Bind methods (`this.getX = this.getX.bind(this)`) or invoke on a genuine `C` instance.

* **`TypeError: can't assign to property "x" on "y": not an object`**
* **Trigger:** `'use strict'; const s = 'hi'; s.foo = 1;`
* **Fix:** Primitives cannot store custom properties; wrap in an object if needed.

* **`TypeError: can't convert BigInt to number`**
* **Trigger:** `+10n;` or `Math.max(10n, 20n);`
* **Fix:** Explicitly convert (`Number(10n)`) or compare with `<` / `>`.

* **`TypeError: can't convert x to BigInt`**
* **Trigger:** `BigInt(undefined);` or `BigInt(Symbol());`
* **Fix:** Pass an integer `Number`, numeric `String`, or `Boolean`.

* **`TypeError: can't define property "x": "obj" is not extensible`**
* **Trigger:** `'use strict'; const o = Object.preventExtensions({}); o.a = 1;`
* **Fix:** Clone the object (`{ ...o, a: 1 }`) instead of mutating a sealed/frozen object.

* **`TypeError: can't delete non-configurable array element`**
* **Trigger:** `'use strict'; const a = Object.freeze([1, 2]); delete a[0];`
* **Fix:** Use non-mutating `.filter((_, i) => i !== 0)`.

* **`TypeError: can't redefine non-configurable property "x"`**
* **Trigger:** `const o = {}; Object.defineProperty(o, 'a', { value: 1, configurable: false }); Object.defineProperty(o, 'a', { value: 2 });`
* **Fix:** Set `configurable: true` if the property descriptor must be redefined later.

* **`TypeError: can't set prototype of this object`**
* **Trigger:** `const o = Object.preventExtensions({}); Object.setPrototypeOf(o, Array.prototype);`
* **Fix:** Set prototype before calling `Object.preventExtensions()` / `Object.seal()`.

* **`TypeError: can't set prototype: it would cause a prototype chain cycle`**
* **Trigger:** `const a = {}; const b = Object.create(a); Object.setPrototypeOf(a, b);`
* **Fix:** Ensure prototype inheritance forms an acyclic chain.

* **`TypeError: cannot use 'in' operator to search for 'x' in 'y'`**
* **Trigger:** `'id' in null;` or `'id' in 'hello';`
* **Fix:** Check `typeof y === 'object' && y !== null && 'id' in y`.

* **`TypeError: class constructors must be invoked with 'new'`**
* **Trigger:** `class User {} User();`
* **Fix:** Call `new User()`.

* **`TypeError: cyclic object value`**
* **Trigger:** `const a = {}; a.self = a; JSON.stringify(a);`
* **Fix:** Strip circular references with a `WeakSet` replacer before calling `JSON.stringify()`.

* **`TypeError: derived class constructor returned invalid value x`**
* **Trigger:** `class Sub extends Base { constructor() { super(); return 42; } }`
* **Fix:** Return `this`, an object, or omit `return` in derived constructors.

* **`TypeError: getting private setter-only property`**
* **Trigger:** `class C { set #x(v) {} read() { return this.#x; } }`
* **Fix:** Add a matching `get #x() { ... }`.

* **`TypeError: Initializing an object twice is an error with private fields/methods`**
* **Trigger:** Returning an already-constructed instance from a base class `constructor()` when a subclass adds `#private` fields.
* **Fix:** Avoid overriding `this` with a pre-existing instance in base constructors.

* **`TypeError: invalid 'instanceof' operand 'x'`**
* **Trigger:** `{} instanceof null;` or `{} instanceof 123;`
* **Fix:** Ensure the right-hand side is a constructor function or class (`{} instanceof Object`).

* **`TypeError: invalid Array.prototype.sort argument`**
* **Trigger:** `[1, 2].sort('asc');`
* **Fix:** Pass `undefined` or a comparator function: `[1, 2].sort((a, b) => a - b)`.

* **`TypeError: invalid assignment to const "x"`**
* **Trigger:** `const count = 1; count = 2;`
* **Fix:** Declare with `let count = 1` if reassignment is required.

* **`TypeError: Iterator/AsyncIterator constructor can't be used directly`**
* **Trigger:** `new Iterator();`
* **Fix:** Subclass it (`class MyIter extends Iterator { ... }`) or use `Iterator.from(iterable)`.

* **`TypeError: matchAll/replaceAll must be called with a global RegExp`**
* **Trigger:** `'abc'.replaceAll(/a/, 'b');` (missing `g` flag).
* **Fix:** Add the `g` flag (`'abc'.replaceAll(/a/g, 'b')`) or pass a string (`'abc'.replaceAll('a', 'b')`).

* **`TypeError: More arguments needed`**
* **Trigger:** `document.createElement();` or `Object.setPrototypeOf({});`
* **Fix:** Supply all required positional arguments.

* **`TypeError: null/undefined has no properties`**
* **Trigger:** `const { id } = null;` or `undefined.length`
* **Fix:** Provide fallback defaults (`const { id } = data ?? {};`).

* **`TypeError: property "x" is non-configurable and can't be deleted`**
* **Trigger:** `'use strict'; delete Math.PI;`
* **Fix:** Only delete user-defined configurable properties.

* **`TypeError: Reduce of empty array with no initial value`**
* **Trigger:** `[].reduce((acc, n) => acc + n);`
* **Fix:** Always pass an initial accumulator value: `[].reduce((acc, n) => acc + n, 0)`.

* **`TypeError: setting getter-only property "x"`**
* **Trigger:** `'use strict'; const o = { get x() { return 1; } }; o.x = 2;`
* **Fix:** Add a `set x(v) { ... }` setter or avoid assigning to `o.x`.

* **`TypeError: WeakSet key/WeakMap value 'x' must be an object or an unregistered symbol`**
* **Trigger:** `new WeakSet().add('primitive');` or `new WeakMap().set(Symbol.for('global'), 1);`
* **Fix:** Store only objects or local `Symbol('local')` values in `WeakSet`/`WeakMap`.

* **`TypeError: X.prototype.y called on incompatible type`**
* **Trigger:** `Map.prototype.get.call({}, 'key');` or `Date.prototype.getTime.call({});`
* **Fix:** Invoke prototype methods on genuine instances of `X`.

---

### 8. Engine Warnings (2 Warnings)

* **`Warning: -file- is being assigned a //# sourceMappingURL, but already has one`**
* **Trigger:** Bundling or concatenating already-minified files that each contain a trailing `//# sourceMappingURL=...` comment.
* **Fix:** Strip existing source map comments during build/concatenation (`stripSourceMap: true`) so only one final `//# sourceMappingURL` appears at the bottom of the bundle.

* **`Warning: unreachable code after return statement`**
* **Trigger:** `function fn() { return 1; console.log('never runs'); }` (also triggered after `throw`, `break`, or `continue`).
* **Fix:** Remove dead statements after `return`, or move the `return` below them.

Every item from your list is formatted below as its own standalone, self-contained code block showing the exact broken snippet that triggers the error/warning alongside the corrected code.

---

### 1. `AggregateError`, `Error`, `InternalError` & `URIError`

#### `AggregateError: No Promise in Promise.any was resolved`

```javascript
// ❌ Throws AggregateError
await Promise.any([
  Promise.reject(new Error('Mirror 1 failed')),
  Promise.reject(new Error('Mirror 2 failed')),
]);

// ✅ Fix: Ensure at least one resolves or inspect err.errors in catch
try {
  await Promise.any([Promise.reject(new Error('Mirror 1 failed'))]);
} catch (err) {
  if (err instanceof AggregateError) console.error(err.errors);
}

```

#### `Error: Permission denied to access property "x"`

```javascript
// ❌ Throws Security/Permission Error across different origins
const iframe = document.querySelector('iframe'); // src="https://other-origin.com"
console.log(iframe.contentWindow.document);

// ✅ Fix: Communicate across origins via postMessage
iframe.contentWindow.postMessage({ type: 'PING' }, 'https://other-origin.com');

```

#### `InternalError: too much recursion`

```javascript
// ❌ Throws InternalError (Firefox) / RangeError: Maximum call stack size exceeded (V8)
function countDown(n) {
  return countDown(n - 1);
}
countDown(5);

// ✅ Fix: Add a base case
function countDownSafe(n) {
  if (n <= 0) return 0;
  return countDownSafe(n - 1);
}

```

#### `URIError: malformed URI sequence`

```javascript
// ❌ Throws URIError
decodeURIComponent('%E0%A4%A');
decodeURIComponent('100%');

// ✅ Fix: Percent-encode raw '%' symbols before decoding
decodeURIComponent('100%25'); // "100%"

```

---

### 2. `RangeError`

#### `RangeError: argument is not a valid code point`

```javascript
// ❌ Throws RangeError (valid range is 0x0 to 0x10FFFF)
String.fromCodePoint(-1);
String.fromCodePoint(0x110000);

// ✅ Fix: Pass a valid Unicode code point
String.fromCodePoint(0x1f600); // "😀"

```

#### `RangeError: BigInt division by zero`

```javascript
// ❌ Throws RangeError
const result = 100n / 0n;

// ✅ Fix: Guard against 0n before dividing
const divisor = 0n;
const safeResult = divisor === 0n ? 0n : 100n / divisor;

```

#### `RangeError: BigInt negative exponent`

```javascript
// ❌ Throws RangeError
const result = 2n ** -3n;

// ✅ Fix: Use standard Number for negative exponents
const resultNum = 2 ** -3; // 0.125

```

#### `RangeError: form must be one of 'NFC', 'NFD', 'NFKC', or 'NFKD'`

```javascript
// ❌ Throws RangeError
'café'.normalize('LOWERCASE');

// ✅ Fix: Use one of the four Unicode normalization forms
'café'.normalize('NFC');

```

#### `RangeError: invalid array length`

```javascript
// ❌ Throws RangeError (must be integer 0 <= len <= 2^32 - 1)
const arr = new Array(-1);

// ✅ Fix: Use a valid non-negative 32-bit integer
const validArr = new Array(5);

```

#### `RangeError: invalid date`

```javascript
// ❌ Throws RangeError
const badDate = new Date('invalid-date-string');
badDate.toISOString();

// ✅ Fix: Validate timestamp before formatting
if (!Number.isNaN(badDate.getTime())) {
  badDate.toISOString();
}

```

#### `RangeError: precision is out of range`

```javascript
// ❌ Throws RangeError (valid range is 0..100 for toFixed)
(12.345).toFixed(150);

// ✅ Fix: Keep precision between 0 and 100
(12.345).toFixed(2); // "12.35"

```

#### `RangeError: radix must be an integer`

```javascript
// ❌ Throws RangeError (valid radix is 2..36)
(255).toString(37);

// ✅ Fix: Pass a radix between 2 and 36
(255).toString(16); // "ff"

```

#### `RangeError: repeat count must be less than infinity`

```javascript
// ❌ Throws RangeError
'ha'.repeat(Infinity);

// ✅ Fix: Pass a finite integer
'ha'.repeat(3); // "hahaha"

```

#### `RangeError: repeat count must be non-negative`

```javascript
// ❌ Throws RangeError
'ha'.repeat(-2);

// ✅ Fix: Clamp count to >= 0
'ha'.repeat(Math.max(0, -2)); // ""

```

#### `RangeError: x can't be converted to BigInt because it isn't an integer`

```javascript
// ❌ Throws RangeError
BigInt(3.14);

// ✅ Fix: Truncate fractional values first
BigInt(Math.trunc(3.14)); // 3n

```

---

### 3. `ReferenceError`

#### `ReferenceError: "x" is not defined`

```javascript
// ❌ Throws ReferenceError
console.log(notDeclaredAnywhere);

// ✅ Fix: Declare the variable first
const notDeclaredAnywhere = 'hello';
console.log(notDeclaredAnywhere);

```

#### `ReferenceError: assignment to undeclared variable "x"`

```javascript
// ❌ Throws ReferenceError in strict mode / ES modules
'use strict';
totalCount = 10;

// ✅ Fix: Declare with let or const
'use strict';
let totalCount = 10;

```

#### `ReferenceError: can't access lexical declaration 'X' before initialization`

```javascript
// ❌ Throws ReferenceError (Temporal Dead Zone)
console.log(userRole);
const userRole = 'admin';

// ✅ Fix: Initialize before accessing
const userRole = 'admin';
console.log(userRole);

```

#### `ReferenceError: must call super constructor before using 'this' in derived class constructor`

```javascript
class Base {}

// ❌ Throws ReferenceError
class BrokenChild extends Base {
  constructor() {
    this.ready = true;
    super();
  }
}

// ✅ Fix: Call super() before accessing `this`
class FixedChild extends Base {
  constructor() {
    super();
    this.ready = true;
  }
}

```

#### `ReferenceError: super() called twice in derived class constructor`

```javascript
class Base {}

// ❌ Throws ReferenceError
class DoubleSuperChild extends Base {
  constructor() {
    super();
    super();
  }
}

// ✅ Fix: Call super() only once
class SingleSuperChild extends Base {
  constructor() {
    super();
  }
}

```

---

### 4. `SyntaxError` — Strict Mode, Statements & Classes

#### `SyntaxError: 'arguments'/'eval' can't be defined or assigned to in strict mode code`

```javascript
// ❌ Throws SyntaxError
'use strict';
let eval = 10;

// ✅ Fix: Use a different identifier name
'use strict';
let evaluationScore = 10;

```

#### `SyntaxError: "0"-prefixed octal literals are deprecated`

```javascript
// ❌ Throws SyntaxError in strict mode
'use strict';
const permissions = 0755;

// ✅ Fix: Use the 0o prefix
'use strict';
const permissions = 0o755;

```

#### `SyntaxError: "use strict" not allowed in function with non-simple parameters`

```javascript
// ❌ Throws SyntaxError
function greet(name = 'Guest') {
  'use strict';
  return name;
}

// ✅ Fix: Put 'use strict' at the top of the file instead
'use strict';
function greet(name = 'Guest') {
  return name;
}

```

#### `SyntaxError: "x" is a reserved identifier`

```javascript
// ❌ Throws SyntaxError
'use strict';
const implements = true;

// ✅ Fix: Rename the variable
'use strict';
const isImplemented = true;

```

#### `SyntaxError: a declaration in the head of a for-of loop can't have an initializer`

```javascript
// ❌ Throws SyntaxError
for (const item = 0 of [10, 20, 30]) {
  console.log(item);
}

// ✅ Fix: Remove `= 0`
for (const item of [10, 20, 30]) {
  console.log(item);
}

```

#### `SyntaxError: applying the 'delete' operator to an unqualified name is deprecated`

```javascript
// ❌ Throws SyntaxError in strict mode
'use strict';
let temp = 123;
delete temp;

// ✅ Fix: Only use `delete` on object properties
const cache = { temp: 123 };
delete cache.temp;

```

#### `SyntaxError: arguments is not valid in fields`

```javascript
// ❌ Throws SyntaxError
class Example {
  firstArg = arguments[0];
}

// ✅ Fix: Access arguments/rest params inside constructor
class Example {
  constructor(...args) {
    this.firstArg = args[0];
  }
}

```

#### `SyntaxError: await is only valid in async functions, async generators and modules`

```javascript
// ❌ Throws SyntaxError inside a synchronous function
function loadData() {
  const res = await fetch('/api/data');
  return res.json();
}

// ✅ Fix: Mark the function async
async function loadData() {
  const res = await fetch('/api/data');
  return res.json();
}

```

#### `SyntaxError: await/yield expression can't be used in parameter`

```javascript
// ❌ Throws SyntaxError
async function fetchUser(id = await getDefaultId()) {
  return id;
}

// ✅ Fix: Resolve the async fallback inside the function body
async function fetchUser(id) {
  const resolvedId = id ?? (await getDefaultId());
  return resolvedId;
}

```

#### `SyntaxError: cannot use ?? unparenthesized within || and && expressions`

```javascript
// ❌ Throws SyntaxError
const result = a || b ?? c;

// ✅ Fix: Add explicit parentheses
const result = (a || b) ?? c;

```

#### `SyntaxError: continue must be inside loop`

```javascript
// ❌ Throws SyntaxError
if (true) {
  continue;
}

// ✅ Fix: Use continue only inside a loop
for (let i = 0; i < 3; i++) {
  if (i === 1) continue;
}

```

#### `SyntaxError: duplicate formal argument x`

```javascript
// ❌ Throws SyntaxError
'use strict';
function add(x, x) {
  return x + x;
}

// ✅ Fix: Use distinct parameter names
'use strict';
function add(x, y) {
  return x + y;
}

```

#### `SyntaxError: for-in loop head declarations may not have initializers`

```javascript
// ❌ Throws SyntaxError
for (const key = 'id' in { id: 1, name: 'A' }) {
  console.log(key);
}

// ✅ Fix: Remove `= 'id'`
for (const key in { id: 1, name: 'A' }) {
  console.log(key);
}

```

#### `SyntaxError: function statement requires a name`

```javascript
// ❌ Throws SyntaxError
function () {
  return 'hello';
}

// ✅ Fix: Give it a name or wrap as a function expression
function sayHello() {
  return 'hello';
}

```

#### `SyntaxError: functions cannot be labelled`

```javascript
// ❌ Throws SyntaxError in strict mode
'use strict';
myLabel: function doWork() {}

// ✅ Fix: Remove the label or wrap in a labeled block
'use strict';
myLabel: {
  function doWork() {}
}

```

#### `SyntaxError: getter and setter for private name #x should either be both static or non-static`

```javascript
// ❌ Throws SyntaxError
class Config {
  static get #mode() { return 'prod'; }
  set #mode(val) {}
}

// ✅ Fix: Make both static or both instance-level
class Config {
  static get #mode() { return 'prod'; }
  static set #mode(val) {}
}

```

#### `SyntaxError: getter functions must have no arguments`

```javascript
// ❌ Throws SyntaxError
const user = {
  get fullName(prefix) {
    return prefix + 'Jane';
  },
};

// ✅ Fix: Remove parameters from the getter
const user = {
  get fullName() {
    return 'Jane';
  },
};

```

#### `SyntaxError: identifier starts immediately after numeric literal`

```javascript
// ❌ Throws SyntaxError
const 1stPlace = 'Alice';

// ✅ Fix: Start identifiers with a letter, _, or $
const firstPlace = 'Alice';

```

#### `SyntaxError: illegal character`

```javascript
// ❌ Throws SyntaxError (contains invisible U+0000 null or smart quotes “”)
const msg = “Hello”;

// ✅ Fix: Use standard ASCII quotes
const msg = "Hello";

```

#### `SyntaxError: import declarations may only appear at top level of a module`

```javascript
// ❌ Throws SyntaxError
if (process.env.NODE_ENV === 'dev') {
  import fs from 'node:fs';
}

// ✅ Fix: Use dynamic import() inside conditional blocks
if (process.env.NODE_ENV === 'dev') {
  const fs = await import('node:fs');
}

```

#### `SyntaxError: invalid assignment left-hand side`

```javascript
// ❌ Throws SyntaxError
Math.max(1, 2) = 10;

// ✅ Fix: Assign to a valid variable or property
const maxVal = 10;

```

#### `SyntaxError: invalid BigInt syntax`

```javascript
// ❌ Throws SyntaxError
const decimalBig = 12.34n;

// ✅ Fix: BigInt literals must be whole integers
const wholeBig = 12n;

```

#### `SyntaxError: JSON.parse: bad parsing`

```javascript
// ❌ Throws SyntaxError (single quotes are invalid JSON)
JSON.parse("{ 'id': 1 }");

// ✅ Fix: Use double quotes for keys and string values
JSON.parse('{ "id": 1 }');

```

#### `SyntaxError: label not found`

```javascript
// ❌ Throws SyntaxError
while (true) {
  break nonExistentLabel;
}

// ✅ Fix: Reference a label enclosing the break statement
outerLoop: while (true) {
  break outerLoop;
}

```

#### `SyntaxError: new keyword cannot be used with an optional chain`

```javascript
class Service {}

// ❌ Throws SyntaxError
const svc = new Service?.();

// ✅ Fix: Check existence before calling `new`
const svc = Service ? new Service() : undefined;

```

---

### 5. `SyntaxError` — Delimiters, Operators & Private Fields

#### `SyntaxError: missing : after property id`

```javascript
// ❌ Throws SyntaxError
const point = { x 10, y: 20 };

// ✅ Fix: Add colon `:`
const point = { x: 10, y: 20 };

```

#### `SyntaxError: missing ) after argument list`

```javascript
// ❌ Throws SyntaxError (missing comma between arguments)
console.log('Hello' 'World');

// ✅ Fix: Separate arguments with a comma
console.log('Hello', 'World');

```

#### `SyntaxError: missing ) after condition`

```javascript
// ❌ Throws SyntaxError
if (x === 1 y === 2) {}

// ✅ Fix: Add `&&` or `||`
if (x === 1 && y === 2) {}

```

#### `SyntaxError: missing ] after element list`

```javascript
// ❌ Throws SyntaxError
const nums = [1, 2 3];

// ✅ Fix: Add missing comma
const nums = [1, 2, 3];

```

#### `SyntaxError: missing } after function body`

```javascript
// ❌ Throws SyntaxError
function test() {
  if (true) {
    return 1;
}

// ✅ Fix: Close all opened curly braces
function test() {
  if (true) {
    return 1;
  }
}

```

#### `SyntaxError: missing } after property list`

```javascript
// ❌ Throws SyntaxError
const cfg = { host: 'localhost' port: 3000 };

// ✅ Fix: Add comma between properties
const cfg = { host: 'localhost', port: 3000 };

```

#### `SyntaxError: missing = in const declaration`

```javascript
// ❌ Throws SyntaxError
const API_URL;

// ✅ Fix: Assign an initial value or use `let`
const API_URL = 'https://api.example.com';

```

#### `SyntaxError: missing formal parameter`

```javascript
// ❌ Throws SyntaxError
function sum(10, 20) {}

// ✅ Fix: Use valid parameter names
function sum(a, b) {
  return a + b;
}

```

#### `SyntaxError: missing name after . operator`

```javascript
// ❌ Throws SyntaxError
const user = { name: 'Sam' };
console.log(user..name);

// ✅ Fix: Use a single dot
console.log(user.name);

```

#### `SyntaxError: missing variable name`

```javascript
// ❌ Throws SyntaxError
let = 42;

// ✅ Fix: Provide a variable identifier
let answer = 42;

```

#### `SyntaxError: octal escape sequences can't be used in untagged template literals or in strict mode code`

```javascript
// ❌ Throws SyntaxError
const text = `\101`;

// ✅ Fix: Use hex (`\x41`) or Unicode (`\u0041`) escapes
const text = `\u0041`; // "A"

```

#### `SyntaxError: parameter after rest parameter`

```javascript
// ❌ Throws SyntaxError
function log(first, ...middle, last) {}

// ✅ Fix: Place the rest parameter at the very end
function log(first, last, ...middle) {}

```

#### `SyntaxError: private fields can't be deleted`

```javascript
// ❌ Throws SyntaxError
class Account {
  #pin = '1234';
  clear() {
    delete this.#pin;
  }
}

// ✅ Fix: Overwrite with null/undefined instead
class Account {
  #pin = '1234';
  clear() {
    this.#pin = null;
  }
}

```

#### `SyntaxError: property name __proto__ appears more than once in object literal`

```javascript
// ❌ Throws SyntaxError
const obj = {
  __proto__: Array.prototype,
  __proto__: Object.prototype,
};

// ✅ Fix: Specify __proto__ at most once
const obj = {
  __proto__: Array.prototype,
};

```

#### `SyntaxError: redeclaration of formal parameter "x"`

```javascript
// ❌ Throws SyntaxError
function update(x) {
  let x = 99;
  return x;
}

// ✅ Fix: Reassign without redeclaring
function update(x) {
  x = 99;
  return x;
}

```

#### `SyntaxError: reference to undeclared private field or method #x`

```javascript
// ❌ Throws SyntaxError
class Box {
  read() {
    return this.#value;
  }
}

// ✅ Fix: Declare `#value` inside the class body
class Box {
  #value = 10;
  read() {
    return this.#value;
  }
}

```

#### `SyntaxError: rest parameter may not have a default`

```javascript
// ❌ Throws SyntaxError
function collect(...items = []) {}

// ✅ Fix: Omit `= []` (rest params default to `[]` automatically)
function collect(...items) {}

```

#### `SyntaxError: return not in function`

```javascript
// ❌ Throws SyntaxError at top level
return true;

// ✅ Fix: Wrap inside a function
function check() {
  return true;
}

```

#### `SyntaxError: setter functions must have one argument`

```javascript
// ❌ Throws SyntaxError
const store = {
  set value() {},
};

// ✅ Fix: Provide exactly one parameter
const store = {
  set value(v) {
    this._v = v;
  },
};

```

#### `SyntaxError: string literal contains an unescaped line break`

```javascript
// ❌ Throws SyntaxError
const multi = 'line 1
line 2';

// ✅ Fix: Use `\n` or a backtick template literal
const multi = `line 1
line 2`;

```

#### `SyntaxError: super() is only valid in derived class constructors`

```javascript
// ❌ Throws SyntaxError (Standalone class does not extend anything)
class Standalone {
  constructor() {
    super();
  }
}

// ✅ Fix: Remove super() unless extending a parent class
class Standalone {
  constructor() {}
}

```

#### `SyntaxError: tagged template cannot be used with optional chain`

```javascript
const html = (strings) => strings[0];

// ❌ Throws SyntaxError
html?.`<div>Hi</div>`;

// ✅ Fix: Guard before invoking the tag
html && html`<div>Hi</div>`;

```

#### `SyntaxError: Unexpected '#' used outside of class body`

```javascript
// ❌ Throws SyntaxError
const secretObj = {
  #token: 'abc',
};

// ✅ Fix: Use a class or Symbol for object privacy
const tokenKey = Symbol('token');
const secretObj = { [tokenKey]: 'abc' };

```

#### `SyntaxError: Unexpected token`

```javascript
// ❌ Throws SyntaxError (extra comma)
const data = { a: 1,, b: 2 };

// ✅ Fix: Remove the duplicate comma
const data = { a: 1, b: 2 };

```

#### `SyntaxError: unlabeled break must be inside loop or switch`

```javascript
// ❌ Throws SyntaxError
if (true) {
  break;
}

// ✅ Fix: Label the block if breaking out early
checkBlock: {
  if (true) break checkBlock;
}

```

#### `SyntaxError: unparenthesized unary expression can't appear on the left-hand side of '**'`

```javascript
// ❌ Throws SyntaxError
const squared = -5 ** 2;

// ✅ Fix: Clarify precedence with parentheses
const squared = (-5) ** 2; // 25

```

#### `SyntaxError: use of super property/member accesses only valid within methods or eval code within methods`

```javascript
// ❌ Throws SyntaxError
const fn = () => super.toString();

// ✅ Fix: Access `super` only inside a class or object method
const obj = {
  describe() {
    return super.toString();
  },
};

```

#### `SyntaxError: Using //@ to indicate sourceURL pragmas is deprecated. Use //# instead`

```javascript
// ❌ Deprecated pragma syntax
//@ sourceURL=app.js

// ✅ Fix: Use //# instead
//# sourceURL=app.js

```

---

### 6. `SyntaxError` — Regular Expressions

#### `SyntaxError: \ at end of pattern`

```javascript
// ❌ Throws SyntaxError
new RegExp('folder\\');

// ✅ Fix: Escape the trailing backslash properly
new RegExp('folder\\\\');

```

#### `SyntaxError: character class escape cannot be used in class range in regular expression`

```javascript
// ❌ Throws SyntaxError
new RegExp('[\\d-a]');

// ✅ Fix: Escape the hyphen
new RegExp('[\\d\\-a]');

```

#### `SyntaxError: duplicate capture group name in regular expression`

```javascript
// ❌ Throws SyntaxError
new RegExp('(?<id>\\d+)-(?<id>\\w+)');

// ✅ Fix: Give each group a unique name
new RegExp('(?<numId>\\d+)-(?<strId>\\w+)');

```

#### `SyntaxError: incomplete quantifier in regular expression`

```javascript
// ❌ Throws SyntaxError
new RegExp('a{1,', 'u');

// ✅ Fix: Complete the quantifier or escape `\{`
new RegExp('a{1,3}', 'u');

```

#### `SyntaxError: invalid capture group name in regular expression`

```javascript
// ❌ Throws SyntaxError (cannot start with a digit)
new RegExp('(?<1st>\\w+)');

// ✅ Fix: Start group name with a valid identifier character
new RegExp('(?<first>\\w+)');

```

#### `SyntaxError: invalid character in class in regular expression`

```javascript
// ❌ Throws SyntaxError (`--` is reserved in `v` mode)
new RegExp('[a--b]', 'v');

// ✅ Fix: Escape the hyphen
new RegExp('[a\\--b]', 'v');

```

#### `SyntaxError: invalid class set operation in regular expression`

```javascript
// ❌ Throws SyntaxError (incomplete `&&` intersection)
new RegExp('[\\w&&]', 'v');

// ✅ Fix: Provide both set operands
new RegExp('[\\w&&\\d]', 'v');

```

#### `SyntaxError: invalid decimal escape in regular expression`

```javascript
// ❌ Throws SyntaxError (group 1 does not exist)
new RegExp('\\1', 'u');

// ✅ Fix: Define capture group 1 before referencing `\1`
new RegExp('(a)\\1', 'u');

```

#### `SyntaxError: invalid identity escape in regular expression`

```javascript
// ❌ Throws SyntaxError (`\a` is not a valid escape in Unicode mode)
new RegExp('\\a', 'u');

// ✅ Fix: Match literal `a` directly
new RegExp('a', 'u');

```

#### `SyntaxError: invalid named capture reference in regular expression`

```javascript
// ❌ Throws SyntaxError
new RegExp('\\k<nonExistent>', 'u');

// ✅ Fix: Match the backreference name to a defined group
new RegExp('(?<word>\\w+) \\k<word>', 'u');

```

#### `SyntaxError: invalid property name in regular expression`

```javascript
// ❌ Throws SyntaxError
new RegExp('\\p{FakeUnicodeProp}', 'u');

// ✅ Fix: Use a valid Unicode property
new RegExp('\\p{Letter}', 'u');

```

#### `SyntaxError: invalid range in character class`

```javascript
// ❌ Throws SyntaxError ('z' > 'a')
new RegExp('[z-a]');

// ✅ Fix: Order character ranges from lowest to highest code point
new RegExp('[a-z]');

```

#### `SyntaxError: invalid regexp group`

```javascript
// ❌ Throws SyntaxError
new RegExp('(?abc)');

// ✅ Fix: Use `(?:abc)` for non-capturing groups
new RegExp('(?:abc)');

```

#### `SyntaxError: invalid regular expression flag "x"`

```javascript
// ❌ Throws SyntaxError
new RegExp('abc', 'x');

// ✅ Fix: Use valid flags (g, i, m, s, u, v, y, d)
new RegExp('abc', 'gi');

```

#### `SyntaxError: invalid unicode escape in regular expression`

```javascript
// ❌ Throws SyntaxError (missing closing brace)
new RegExp('\\u{1F600', 'u');

// ✅ Fix: Close the Unicode code point escape
new RegExp('\\u{1F600}', 'u');

```

#### `SyntaxError: negated character class with strings in regular expression`

```javascript
// ❌ Throws SyntaxError (negated `[^...]` cannot contain `\q{...}` string literals)
new RegExp('[^\\q{abc}]', 'v');

// ✅ Fix: Use negative lookahead instead
new RegExp('(?!abc).', 'v');

```

#### `SyntaxError: nothing to repeat`

```javascript
// ❌ Throws SyntaxError
new RegExp('*hello');

// ✅ Fix: Escape literal `*`
new RegExp('\\*hello');

```

#### `SyntaxError: numbers out of order in {} quantifier.`

```javascript
// ❌ Throws SyntaxError
new RegExp('a{5,2}');

// ✅ Fix: Put the smaller number first
new RegExp('a{2,5}');

```

#### `SyntaxError: raw bracket is not allowed in regular expression with unicode flag`

```javascript
// ❌ Throws SyntaxError
new RegExp('a]b', 'u');

// ✅ Fix: Escape literal brackets under `u` flag
new RegExp('a\\]b', 'u');

```

---

### 7. `TypeError`

#### `TypeError: 'caller', 'callee', and 'arguments' properties may not be accessed`

```javascript
// ❌ Throws TypeError in strict mode
'use strict';
function factorial(n) {
  return n <= 1 ? 1 : n * arguments.callee(n - 1);
}
factorial(3);

// ✅ Fix: Call the function by its own name
'use strict';
function factorial(n) {
  return n <= 1 ? 1 : n * factorial(n - 1);
}

```

#### `TypeError: 'x' is not iterable`

```javascript
// ❌ Throws TypeError
for (const x of 42) {}

// ✅ Fix: Iterate over an array, string, Set, or Map
for (const x of [42]) {}

```

#### `TypeError: "x" is (not) "y"`

```javascript
// ❌ Throws TypeError when reading property on undefined/null
const user = undefined;
console.log(user.name);

// ✅ Fix: Use optional chaining
console.log(user?.name);

```

#### `TypeError: "x" is not a constructor`

```javascript
// ❌ Throws TypeError
const fn = () => {};
new fn();

// ✅ Fix: Use a regular function or class with `new`
class Service {}
new Service();

```

#### `TypeError: "x" is not a function`

```javascript
// ❌ Throws TypeError
const obj = { count: 1 };
obj.count();

// ✅ Fix: Verify the property is a callable function
if (typeof obj.count === 'function') obj.count();

```

#### `TypeError: "x" is not a non-null object`

```javascript
// ❌ Throws TypeError
Object.create(123);

// ✅ Fix: Pass an object prototype or `null`
Object.create(null);

```

#### `TypeError: "x" is read-only`

```javascript
// ❌ Throws TypeError
'use strict';
const word = 'cat';
word[0] = 'b';

// ✅ Fix: Build a new string
const updatedWord = 'b' + word.slice(1); // "bat"

```

#### `TypeError: already executing generator`

```javascript
// ❌ Throws TypeError
function* gen() {
  g.next();
}
const g = gen();
g.next();

// ✅ Fix: Never call `.next()` recursively on the currently running generator
function* safeGen() {
  yield 1;
}
const sg = safeGen();
sg.next();

```

#### `TypeError: BigInt value can't be serialized in JSON`

```javascript
// ❌ Throws TypeError
JSON.stringify({ amount: 500n });

// ✅ Fix: Convert BigInt to string via replacer
JSON.stringify({ amount: 500n }, (_, v) => (typeof v === 'bigint' ? v.toString() : v));

```

#### `TypeError: calling a builtin X constructor without new is forbidden`

```javascript
// ❌ Throws TypeError
const m = Map();

// ✅ Fix: Invoke with `new`
const m = new Map();

```

#### `TypeError: can't access/set private field or method: object is not the right class`

```javascript
class Vault {
  #code = 9999;
  getCode() {
    return this.#code;
  }
}

// ❌ Throws TypeError
new Vault().getCode.call({});

// ✅ Fix: Call on an instance of Vault
new Vault().getCode(); // 9999

```

#### `TypeError: can't assign to property "x" on "y": not an object`

```javascript
// ❌ Throws TypeError
'use strict';
const num = 10;
num.tag = 'ten';

// ✅ Fix: Attach properties to objects, not primitives
const numObj = { value: 10, tag: 'ten' };

```

#### `TypeError: can't convert BigInt to number`

```javascript
// ❌ Throws TypeError
const n = +10n;

// ✅ Fix: Explicitly cast with Number()
const n = Number(10n); // 10

```

#### `TypeError: can't convert x to BigInt`

```javascript
// ❌ Throws TypeError
BigInt(null);

// ✅ Fix: Provide a valid integer or numeric string
BigInt('42'); // 42n

```

#### `TypeError: can't define property "x": "obj" is not extensible`

```javascript
// ❌ Throws TypeError
'use strict';
const frozen = Object.freeze({ a: 1 });
frozen.b = 2;

// ✅ Fix: Create a shallow copy with the new property
const extended = { ...frozen, b: 2 };

```

#### `TypeError: can't delete non-configurable array element`

```javascript
// ❌ Throws TypeError
'use strict';
const arr = Object.freeze([10, 20]);
delete arr[0];

// ✅ Fix: Filter into a new array
const filtered = arr.filter((_, i) => i !== 0);

```

#### `TypeError: can't redefine non-configurable property "x"`

```javascript
const obj = {};
Object.defineProperty(obj, 'id', { value: 1, configurable: false });

// ❌ Throws TypeError
Object.defineProperty(obj, 'id', { value: 2 });

// ✅ Fix: Set `configurable: true` if redefinition is needed

```

#### `TypeError: can't set prototype of this object`

```javascript
const locked = Object.preventExtensions({});

// ❌ Throws TypeError
Object.setPrototypeOf(locked, Array.prototype);

// ✅ Fix: Set prototype before locking extensibility
const fresh = Object.setPrototypeOf({}, Array.prototype);

```

#### `TypeError: can't set prototype: it would cause a prototype chain cycle`

```javascript
const a = {};
const b = Object.create(a);

// ❌ Throws TypeError
Object.setPrototypeOf(a, b);

// ✅ Fix: Keep prototype chains acyclic

```

#### `TypeError: cannot use 'in' operator to search for 'x' in 'y'`

```javascript
// ❌ Throws TypeError
const hasProp = 'id' in null;

// ✅ Fix: Check that the target is a non-null object
const target = null;
const hasPropSafe = typeof target === 'object' && target !== null && 'id' in target;

```

#### `TypeError: class constructors must be invoked with 'new'`

```javascript
class User {}

// ❌ Throws TypeError
User();

// ✅ Fix: Instantiate with `new`
const u = new User();

```

#### `TypeError: cyclic object value`

```javascript
const node = { name: 'root' };
node.self = node;

// ❌ Throws TypeError
JSON.stringify(node);

// ✅ Fix: Omit circular references using a WeakSet replacer
const seen = new WeakSet();
JSON.stringify(node, (_, v) => {
  if (typeof v === 'object' && v !== null) {
    if (seen.has(v)) return '[Circular]';
    seen.add(v);
  }
  return v;
});

```

#### `TypeError: derived class constructor returned invalid value x`

```javascript
class Parent {}

// ❌ Throws TypeError (returning a primitive from derived constructor)
class BadChild extends Parent {
  constructor() {
    super();
    return 123;
  }
}

// ✅ Fix: Return an object or omit `return`
class GoodChild extends Parent {
  constructor() {
    super();
  }
}

```

#### `TypeError: getting private setter-only property`

```javascript
// ❌ Throws TypeError
class WriteOnly {
  set #secret(v) {}
  peek() {
    return this.#secret;
  }
}

// ✅ Fix: Add a matching private getter
class ReadWrite {
  #val = '';
  set #secret(v) { this.#val = v; }
  get #secret() { return this.#val; }
  peek() { return this.#secret; }
}

```

#### `TypeError: Initializing an object twice is an error with private fields/methods`

```javascript
const sharedInstance = {};
class Base {
  constructor() {
    return sharedInstance;
  }
}
class Sub extends Base {
  #stamp = Date.now();
}

// ❌ First call initializes #stamp on sharedInstance; second call throws TypeError
new Sub();
new Sub();

// ✅ Fix: Return fresh instances from base constructors

```

#### `TypeError: invalid 'instanceof' operand 'x'`

```javascript
// ❌ Throws TypeError
const check = {} instanceof 123;

// ✅ Fix: Use a constructor function/class on the right-hand side
const checkSafe = {} instanceof Object; // true

```

#### `TypeError: invalid Array.prototype.sort argument`

```javascript
// ❌ Throws TypeError
[3, 1, 2].sort('asc');

// ✅ Fix: Pass a comparator function or undefined
[3, 1, 2].sort((a, b) => a - b);

```

#### `TypeError: invalid assignment to const "x"`

```javascript
// ❌ Throws TypeError
const maxRetries = 3;
maxRetries = 5;

// ✅ Fix: Use `let` for reassignable bindings
let maxRetries = 3;
maxRetries = 5;

```

#### `TypeError: Iterator/AsyncIterator constructor can't be used directly`

```javascript
// ❌ Throws TypeError
new Iterator();

// ✅ Fix: Subclass Iterator or use Iterator.from()
const iter = Iterator.from([1, 2, 3]);

```

#### `TypeError: matchAll/replaceAll must be called with a global RegExp`

```javascript
// ❌ Throws TypeError (missing `g` flag)
'foo bar foo'.replaceAll(/foo/, 'baz');

// ✅ Fix: Add the `g` flag
'foo bar foo'.replaceAll(/foo/g, 'baz'); // "baz bar baz"

```

#### `TypeError: More arguments needed`

```javascript
// ❌ Throws TypeError
Object.setPrototypeOf({});

// ✅ Fix: Provide both target and prototype arguments
Object.setPrototypeOf({}, null);

```

#### `TypeError: null/undefined has no properties`

```javascript
// ❌ Throws TypeError
const { title } = null;

// ✅ Fix: Default to an empty object when destructuring nullable values
const { title } = null ?? {};

```

#### `TypeError: property "x" is non-configurable and can't be deleted`

```javascript
// ❌ Throws TypeError
'use strict';
delete Math.PI;

// ✅ Fix: Only delete configurable properties on your own objects

```

#### `TypeError: Reduce of empty array with no initial value`

```javascript
// ❌ Throws TypeError
[].reduce((sum, n) => sum + n);

// ✅ Fix: Always supply an initial value (`0`)
[].reduce((sum, n) => sum + n, 0); // 0

```

#### `TypeError: setting getter-only property "x"`

```javascript
// ❌ Throws TypeError
'use strict';
const circle = {
  get area() {
    return 3.14;
  },
};
circle.area = 10;

// ✅ Fix: Define a setter or avoid assigning to computed getters

```

#### `TypeError: WeakSet key/WeakMap value 'x' must be an object or an unregistered symbol`

```javascript
// ❌ Throws TypeError
const ws = new WeakSet();
ws.add('not-an-object');

// ✅ Fix: Store object references or local symbols
const objKey = { id: 1 };
ws.add(objKey);

```

#### `TypeError: X.prototype.y called on incompatible type`

```javascript
// ❌ Throws TypeError
Map.prototype.set.call({}, 'k', 'v');

// ✅ Fix: Invoke Map methods on a real Map instance
const realMap = new Map();
Map.prototype.set.call(realMap, 'k', 'v');

```

---

### 8. Engine Warnings

#### `Warning: -file- is being assigned a //# sourceMappingURL, but already has one`

```javascript
// ❌ Triggers warning when concatenating two files that both keep sourceMappingURL
// file1.js
console.log(1);
//# sourceMappingURL=file1.js.map
// file2.js
console.log(2);
//# sourceMappingURL=file2.js.map

// ✅ Fix: Strip intermediate sourceMappingURL comments during bundling and emit only one at the end
console.log(1);
console.log(2);
//# sourceMappingURL=bundle.js.map

```

#### `Warning: unreachable code after return statement`

```javascript
// ❌ Triggers engine/linter warning
function getStatus() {
  return 'OK';
  console.log('This never executes');
}

// ✅ Fix: Remove dead code after `return`
function getStatusClean() {
  console.log('Runs before return');
  return 'OK';
}

```
