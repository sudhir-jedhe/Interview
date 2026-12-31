# Core Syntax & Use Cases

**Optional chaining (`?.`)** is a JavaScript operator (introduced in ES2020) that allows you to safely read properties, call methods, or access array elements deep within a chain of connected objects without having to explicitly validate that each reference in the chain is valid.

If a reference in the chain is `null` or `undefined` (**nullish**), the expression short-circuits and immediately evaluates to `undefined` instead of throwing a `TypeError`.

---

### Core Syntax & Use Cases

| Use Case                    | Syntax         | Behavior if `obj` is `null` or `undefined`                                    |
| --------------------------- | -------------- | ----------------------------------------------------------------------------- |
| **Static Property Access**  | `obj?.prop`    | Returns `undefined` instead of crashing.                                      |
| **Dynamic Property Access** | `obj?.[expr]`  | Evaluates `expr` only if `obj` is non-nullish; otherwise returns `undefined`. |
| **Array Element Access**    | `arr?.[index]` | Safely accesses an index without throwing if `arr` is nullish.                |
| **Method / Function Call**  | `func?.(args)` | Calls `func` only if it is neither `null` nor `undefined`.                    |

### Practical Examples

```javascript
const user = {
  name: "Aarav",
  address: {
    city: "Mumbai"
  }
};

// 1. Property access (replaces verbose && checks)
console.log(user.address?.city);     // "Mumbai"
console.log(user.contact?.email);    // undefined (no TypeError thrown)

// 2. Method calls (useful for optional callbacks)
const onComplete = null;
onComplete?.();                      // Safely does nothing

// 3. Array indexing
const items = null;
console.log(items?.[0]);             // undefined

```

### Key Caveats to Keep in Mind

* **Only checks for `null` and `undefined`:** Falsy values like `0`, `""`, `false`, or `NaN` do **not** trigger short-circuiting.
* **Not valid on the left-hand side of an assignment:** Writing `user?.name = "Riya"` will throw a `SyntaxError`.
* **Pairs naturally with Nullish Coalescing (`??`):** Use `??` to provide a fallback default value when an optional chain resolves to `undefined` (e.g., `const zip = user.address?.zip ?? "000000";`).

While both **optional chaining (`?.`)** and **logical AND (`&&`)** chaining allow you to safely traverse nested objects without throwing a `TypeError`, they evaluate values fundamentally differently: `?.` checks strictly for **nullish** values (`null` or `undefined`), whereas `&&` checks for **truthiness** (rejecting all falsy values).

---

### Side-by-Side Comparison

| Feature                        | Optional Chaining (`?.`)                     | Logical AND Chaining (`&&`)                                                    |
| ------------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------ |
| **Short-Circuit Trigger**      | Only `null` and `undefined` (nullish).       | All falsy values (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`). |
| **Short-Circuit Return Value** | Always `undefined`.                          | The first falsy value encountered in the chain.                                |
| **Expression Evaluation**      | Evaluates the base expression only **once**. | Evaluates expressions multiple times unless cached in a variable.              |
| **Readability & Repetition**   | Concise (`a?.b?.c`).                         | Repetitive (`a && a.b && a.b.c`).                                              |
| **Function & Array Support**   | Built-in (`fn?.()`, `arr?.[0]`).             | Requires manual type/existence checks (`fn && fn()`).                          |

---

### Critical Edge Cases with Falsy Values

Because `&&` stops at *any* falsy value, it often produces subtle bugs when legitimate data happens to be `0`, `""`, or `false`.

#### 1. Accessing Properties on Primitives (`0`, `""`, `false`)

In JavaScript, primitives like numbers, strings, and booleans automatically autobox to wrapper objects (`Number`, `String`, `Boolean`) when accessing properties.

* **`?.`** allows property access on valid primitives.
* **`&&`** aborts early and returns the primitive itself instead of its property.

```javascript
const response = {
  count: 0,
  message: ""
};

// Valid property access on falsy primitives:
console.log(response.count?.toFixed(2));   // "0.00"
console.log(response.message?.length);     // 0

// && short-circuits on 0 and "" before reaching the property:
console.log(response.count && response.count.toFixed(2)); // 0 (Not "0.00"!)
console.log(response.message && response.message.length); // "" (Not 0!)

```

#### 2. Returning `null` vs. `undefined`

* **`?.`** normalizes missing paths to `undefined`, even if the intermediate property was explicitly `null`.
* **`&&`** returns the exact falsy value that caused the short-circuit.

```javascript
const user = { profile: null };

console.log(user.profile?.avatar);             // undefined
console.log(user.profile && user.profile.avatar); // null

```

#### 3. Side Effects from Repeated Evaluation

In `&&` chaining, every segment before the final property is evaluated repeatedly. If an intermediate segment is a function call or a getter with side effects, `&&` executes it multiple times, whereas `?.` evaluates it once.

```javascript
let calls = 0;
const getConfig = () => {
  calls++;
  return { theme: "dark" };
};

// Optional chaining calls getConfig() once:
const theme1 = getConfig()?.theme; // calls === 1

// Logical AND calls getConfig() twice:
const theme2 = getConfig() && getConfig().theme; // calls === 3

```

---

### When to Use Which

* **Use `?.` (Default Choice):** Whenever you are traversing objects, indexing arrays, or calling optional functions where `null` or `undefined` might appear.
* **Use `&&`:** Only when you intentionally want to guard against *all* falsy values (such as conditionally rendering a React component only when a string is non-empty or a boolean is `true`).

Show practical patterns combining optional chaining (?.) and nullish coalescing (??) for handling API responses.

Combining **optional chaining (`?.`)** with **nullish coalescing (`??`)** is the standard modern JavaScript pattern for safely extracting and normalizing unpredictable API payloads. Because `?.` always resolves to `undefined` when any link in the chain is `null` or `undefined`, `??` catches that exact result (without accidentally overwriting valid falsy values like `0`, `false`, or `""`) and supplies a clean fallback.

---

### 1. Deeply Nested Fields with Safe Defaults

When API responses omit optional sub-objects (like `billing` or `preferences`), chain `?.` down to the target leaf and terminate with `??`.

```javascript
const apiResponse = {
  user: {
    id: 42,
    settings: {
      notifications: false,
      retryLimit: 0
    }
  }
};

// Preserves valid falsy values (false and 0) while defaulting missing ones
const notifications = apiResponse.user?.settings?.notifications ?? true; // false
const retryLimit    = apiResponse.user?.settings?.retryLimit ?? 3;       // 0
const theme         = apiResponse.user?.settings?.theme ?? "system";     // "system"

```

---

### 2. Safe Array Indexing & First-Item Fallbacks

API endpoints returning paginated lists or search hits often return `null`, `undefined`, or an empty array `[]`. Combining `?.[0]` with `??` prevents crashes when extracting the primary item.

```javascript
const searchResponse = {
  results: [] // Could also be null or omitted entirely
};

// Safely grab the top result's title, or fall back cleanly
const topTitle = searchResponse.results?.[0]?.title ?? "No results found";

// Fallback to an empty array before calling array methods like .map() or .filter()
const activeTags = (searchResponse.results?.[0]?.tags ?? []).filter(Boolean);

```

---

### 3. Dynamic Key Lookups (Dictionaries & Lookup Maps)

When APIs return normalized maps (such as entities keyed by ID or localized strings), use bracket notation `?.[key]` with `??` to handle missing keys or missing maps.

```javascript
const catalogResponse = {
  currencies: {
    INR: "₹",
    USD: "$"
  }
};

function getSymbol(data, code) {
  return data?.currencies?.[code] ?? "¤";
}

console.log(getSymbol(catalogResponse, "INR")); // "₹"
console.log(getSymbol(catalogResponse, "EUR")); // "¤"
console.log(getSymbol(null, "USD"));            // "¤"

```

---

### 4. Optional Response Transformers & Callbacks

When passing API data into optional formatter functions or lifecycle hooks (e.g., `onSuccess`), use `?.()` alongside `??` to guarantee a consistent return shape.

```javascript
function handlePayload(response, formatFn) {
  // If formatFn is omitted OR returns null/undefined, fall back to raw data or {}
  const formatted = formatFn?.(response?.data) ?? response?.data ?? {};
  return formatted;
}

```

---

### 5. Destructuring with Combined Safety

Object destructuring defaults (`const { a = 1 } = obj`) only trigger on `undefined`—they throw a `TypeError` if `obj` itself is `null`, and they do not trigger if `a` is `null`. Normalize the root with `?? {}` first.

```javascript
const rawResponse = null;

// Safe destructuring even when the root response or nested object is null
const {
  status = 500,
  meta: { page = 1, total = 0 } = {}
} = rawResponse ?? {};

// For properties explicitly set to null inside the payload, apply ?? afterward:
const payload = { nickname: null };
const displayName = payload?.nickname ?? "Anonymous"; // "Anonymous"

```

---

### Quick Decision Guide: `??` vs. `||` at the End of `?.`

| Fallback Operator             | Use When...                                                         | Example               |
| ----------------------------- | ------------------------------------------------------------------- | --------------------- |
| **`??` (Nullish Coalescing)** | `0`, `false`, `""`, or `NaN` are valid API values you want to keep. | `data?.discount ?? 0` |
| **`                           |                                                                     | ` (Logical OR)**      | Empty strings `""` or `0` should also trigger the fallback (e.g., blank display names). | `data?.bio?.trim() |  | "No bio provided."` |

Explain JavaScript operator precedence and SyntaxError rules when mixing nullish coalescing (??) with logical AND (&&) and OR (||).

In JavaScript, mixing the **nullish coalescing operator (`??`)** directly with **logical AND (`&&`)** or **logical OR (`||`)** without explicit parentheses throws a `SyntaxError`.

This is an intentional safeguard built into the ECMAScript specification (ES2020) to prevent ambiguity and unintended bugs when developers combine truthiness-based logic with nullish-based logic.

---

### 1. The `SyntaxError` Rule

Whenever `??` appears at the same grouping level as `&&` or `||`, the JavaScript parser rejects the code before execution:

```javascript
// ❌ SyntaxError: Unexpected token '??' (or '&&' / '||')
const result1 = a || b ?? c;
const result2 = a ?? b || c;
const result3 = a && b ?? c;
const result4 = a ?? b && c;

```

**Why TC39 added this restriction:**

1. **No intuitive precedence:** Unlike arithmetic (where `*` universally binds tighter than `+`), there is no universal intuition for whether `a || b ?? c` means `(a || b) ?? c` or `a || (b ?? c)`.
2. **Mismatched mental models:** `||` and `&&` evaluate *truthiness* (rejecting `0`, `""`, `false`), while `??` evaluates *nullishness* (only `null` and `undefined`). Combining them implicitly often hides subtle logic bugs.

---

### 2. How to Fix It: Explicit Parentheses

To combine `??` with `&&` or `||`, wrap one of the operations in parentheses `()` to declare the exact evaluation order you intend:

```javascript
// ✅ Valid: Evaluate (a || b) first; if that result is null/undefined, fall back to c
const resultA = (a || b) ?? c;

// ✅ Valid: Evaluate (b ?? c) first, then apply logical OR with a
const resultB = a || (b ?? c);

// ✅ Valid: Guard property access with &&, then default with ??
const count = (user && user.score) ?? 0;

```

---

### 3. Where `??` Sits in Operator Precedence

While `??` cannot be mixed *unparenthesized* with `&&` or `||`, it still has a defined precedence relative to all other JavaScript operators (sitting at **precedence level 4**, right above the ternary conditional operator `? :` and assignments):

| Precedence | Operator(s)                                             | Example (No Parentheses Needed) | Equivalent Grouping                    |
| ---------- | ------------------------------------------------------- | ------------------------------- | -------------------------------------- |
| **17**     | Optional Chaining (`?.`), Member Access (`.`)           | `obj?.prop ?? "default"`        | `(obj?.prop) ?? "default"`             |
| **12**     | Multiplication / Division (`*`, `/`)                    | `a * b ?? 0`                    | `(a * b) ?? 0`                         |
| **11**     | Addition / Subtraction (`+`, `-`)                       | `a + b ?? 0`                    | `(a + b) ?? 0`                         |
| **8**      | Equality (`===`, `!==`)                                 | `a === b ?? false`              | `(a === b) ?? false`                   |
| **5**      | Logical AND (`&&`) *(banned unparenthesized with `??`)* | `(a && b) ?? c`                 | Must parenthesize                      |
| **4**      | Logical OR (`                                           |                                 | `) *(banned unparenthesized with`??`)* | `(a |  | b) ?? c` | Must parenthesize |
| **4**      | **Nullish Coalescing (`??`)**                           | `a ?? b ?? c`                   | `(a ?? b) ?? c` (Left-to-right)        |
| **3**      | Ternary Conditional (`? :`)                             | `a ?? b ? "yes" : "no"`         | `(a ?? b) ? "yes" : "no"`              |
| **2**      | Assignment & Logical Assignment (`=`, `??=`)            | `x = a ?? b`                    | `x = (a ?? b)`                         |

---

### 4. Practical Trap: Arithmetic + `??`

Because arithmetic operators (`+`, `-`, `*`) have **higher precedence** than `??`, be careful when computing values inline with a fallback:

```javascript
const basePrice = 100;
const tax = undefined;

// ❌ Bug: Evaluates (basePrice + tax) first -> 100 + undefined = NaN.
// Since NaN is NOT null or undefined, ?? returns NaN!
const totalWrong = basePrice + tax ?? 0; // NaN

// ✅ Fix: Parenthesize the nullish coalescing fallback first
const totalRight = basePrice + (tax ?? 0); // 100

```

Show common edge cases involving NaN, empty strings, and type coercion when using ?? and || in JavaScript.

Understanding how **nullish coalescing (`??`)** and **logical OR (`||`)** interact with `NaN`, empty strings (`""`), and implicit type coercion prevents silent data corruption in JavaScript.

While `??` checks strictly for `null` and `undefined` (no type coercion), `||` converts the left-hand operand to a Boolean (`ToBoolean`) and falls back on *any* falsy value.

---

### Behavior Matrix Across Edge-Case Values

| Left-Hand Value      | Type                 | `val ?? "fallback"` | `val              |                                                                             | "fallback"` | Why? |
| -------------------- | -------------------- | ------------------- | ----------------- | --------------------------------------------------------------------------- |
| `null`               | `object`             | `"fallback"`        | `"fallback"`      | Nullish and falsy.                                                          |
| `undefined`          | `undefined`          | `"fallback"`        | `"fallback"`      | Nullish and falsy.                                                          |
| `NaN`                | `number`             | `NaN`               | `"fallback"`      | `NaN` is falsy, **not** nullish.                                            |
| `""` (empty string)  | `string`             | `""`                | `"fallback"`      | `""` is falsy, **not** nullish.                                             |
| `"   "` (whitespace) | `string`             | `"   "`             | `"   "`           | Non-empty strings are always truthy.                                        |
| `0` / `-0` / `0n`    | `number` / `bigint`  | `0` / `-0` / `0n`   | `"fallback"`      | Numeric zero is falsy, **not** nullish.                                     |
| `false`              | `boolean`            | `false`             | `"fallback"`      | `false` is falsy, **not** nullish.                                          |
| `"0"` / `"false"`    | `string`             | `"0"` / `"false"`   | `"0"` / `"false"` | Non-empty strings are truthy (no numeric/boolean coercion).                 |
| `[]` / `{}`          | `object`             | `[]` / `{}`         | `[]` / `{}`       | All objects are truthy.                                                     |
| `document.all`       | `undefined` (legacy) | `"fallback"`        | `"fallback"`      | Special browser quirk: `document.all` is treated as both nullish and falsy. |

---

### 1. The `NaN` Trap with `??`

Because `NaN` has type `"number"` and is neither `null` nor `undefined`, `??` treats `NaN` as a valid value and **will not trigger the fallback**.

```javascript
const rawInput = "not-a-number";
const parsed = Number(rawInput); // NaN

// ❌ Bug: ?? lets NaN pass straight through
const quantity1 = parsed ?? 1; // NaN

// ⚠️ Works for NaN, but breaks if rawInput was "0" (Number("0") === 0)
const quantity2 = parsed || 1; // 1 (fails on valid 0!)

// ✅ Safe: Explicitly guard against NaN with Number.isNaN()
const quantity3 = Number.isNaN(parsed) ? 1 : (parsed ?? 1); // 1 (preserves 0!)

```

---

### 2. Empty Strings (`""`) and Whitespace (`"   "`)

Form inputs and CSV/API text fields frequently produce empty or whitespace-only strings:

* **`??`** preserves `""` because an empty string is not nullish. Use `??` when clearing a field to `""` is intentional.
* **`||`** replaces `""` with the fallback, **but** still lets whitespace-only strings (`"   "`) pass through because `"   "` coerces to `true`.

```javascript
const formInput = {
  bio: "",          // User intentionally cleared their bio
  username: "   "   // User typed only spaces
};

// Preserves intentional empty string:
const bio = formInput.bio ?? "Default bio"; // ""

// || treats "" as missing, but fails on whitespace:
const user1 = formInput.username || "Guest"; // "   "

// ✅ Combine optional chaining + .trim() + || to reject blank strings:
const user2 = formInput.username?.trim() || "Guest"; // "Guest"

```

---

### 3. Type Coercion & Stringified Primitives (`"0"`, `"false"`, `"null"`)

Neither `??` nor `||` coerces strings into numbers, booleans, or `null`. Both operators evaluate the raw string itself—meaning stringified falsy values from URL query parameters, `localStorage`, or HTML `data-*` attributes are treated as truthy.

```javascript
// Query string: ?enabled=false&count=0&filter=null
const params = new URLSearchParams("enabled=false&count=0&filter=null");

const enabled = params.get("enabled") || true;   // "false" (string, NOT boolean false!)
const count   = params.get("count") ?? 10;       // "0" (string, NOT number 0!)
const filter  = params.get("filter") ?? "all";   // "null" (string, NOT null!)

```

* **Fix:** Parse or compare stringified values explicitly (`params.get("enabled") === "true"`) before applying `??` or `||`.

---

### 4. Implicit Coercion Before `??` or `||`

Unary operators (`+`, `Boolean()`, `String()`) and template literals coerce `null` or `undefined` **before** `??` or `||` ever runs, neutralizing the fallback:

```javascript
const apiScore = null;

// ❌ Unary plus coerces null -> 0 before ?? sees it
const score1 = +apiScore ?? 100; // 0 (fallback 100 is never reached!)

// ❌ String() coerces null -> "null" (truthy) before || or ?? sees it
const label1 = String(apiScore) || "N/A"; // "null"

// ✅ Apply ?? BEFORE type conversion
const score2 = Number(apiScore ?? 100); // 100
const label2 = String(apiScore ?? "N/A"); // "N/A"

```

To provide default values safely in JavaScript, pair **optional chaining (`?.`)** on the left with **nullish coalescing (`??`)** on the right:

```javascript
const value = object?.nested?.property ?? "defaultValue";

```

**Optional chaining (`?.`)** short-circuits to `undefined` if any intermediate reference is `null` or `undefined`, while **nullish coalescing (`??`)** supplies the fallback only when the left-hand side resolves to `null` or `undefined`—preserving valid falsy values like `0`, `false`, and `""`.

---

### Core Patterns

#### 1. Nested Object Properties

Safely read deep configuration or user profile fields without throwing a `TypeError` if parent objects are missing:

```javascript
const user = {
  name: "Meera",
  preferences: {
    volume: 0,
    darkMode: false
  }
};

// Preserves 0 and false, while falling back for missing properties
const volume   = user?.preferences?.volume ?? 50;          // 0
const darkMode = user?.preferences?.darkMode ?? true;      // false
const language = user?.preferences?.language ?? "en-IN";   // "en-IN"
const city     = user?.address?.city ?? "Unknown";         // "Unknown"

```

#### 2. Array Indexing & Dynamic Keys

Use `?.[index]` or `?.[key]` before `??` when accessing items in potentially missing arrays or lookup dictionaries:

```javascript
const response = {
  items: [],
  labels: { active: "Online" }
};

// First item fallback
const firstItem = response?.items?.[0]?.name ?? "No items available";

// Dynamic key lookup fallback
const statusKey = "offline";
const statusLabel = response?.labels?.[statusKey] ?? "Unknown status";

```

#### 3. Optional Function & Method Calls

Use `?.()` to invoke a callback or method only if it exists, and `??` to supply a default return value if the function was omitted or returned `null`/`undefined`:

```javascript
function getDisplayName(user, customFormatter) {
  return customFormatter?.(user) ?? user?.name ?? "Guest";
}

console.log(getDisplayName({ name: "Kabir" })); // "Kabir"
console.log(getDisplayName(null));              // "Guest"

```

#### 4. Safe Object Destructuring with Nested Defaults

Destructuring defaults (`=`) only trigger on `undefined` and throw an error if the source object itself is `null`. Normalize the root object with `?? {}` first:

```javascript
const apiData = null;

const {
  status = 200,
  meta: { page = 1, limit = 10 } = {}
} = apiData ?? {};

console.log(status, page, limit); // 200, 1, 10

```

---

### Quick Pitfall Checklist

* **Use `??` instead of `||` for numbers and booleans:** `user?.score || 10` overwrites a valid `0` with `10`, whereas `user?.score ?? 10` keeps `0`.
* **Parenthesize when mixing with `&&` or `||`:** Writing `a || b ?? c` throws a `SyntaxError`. Always group explicitly: `(a || b) ?? c`.
* **Parenthesize arithmetic before `??`:** `price + tax ?? 0` evaluates `(price + tax)` first, which can produce `NaN`. Write `price + (tax ?? 0)` instead.

In JavaScript, **default function parameters** and **destructuring defaults** check strictly for `undefined` (`=== undefined`), whereas **nullish coalescing (`??`)** checks for *both* `null` and `undefined` (`== null`).

Because of this difference, passing `null` to a function or destructuring an object property set to `null` will **bypass** parameter and destructuring defaults, whereas `??` will catch `null` and apply the fallback.

---

### Side-by-Side Comparison Matrix

| Mechanism                       | Syntax                   | Triggers on `undefined`? | Triggers on `null`?        | Triggers on `0`, `false`, `""`? | Behavior When Source Object is `null`           |
| ------------------------------- | ------------------------ | ------------------------ | -------------------------- | ------------------------------- | ----------------------------------------------- |
| **Default Function Parameters** | `function fn(x = 10) {}` | **Yes**                  | **No** (`x` stays `null`)  | **No**                          | N/A                                             |
| **Destructuring Defaults**      | `const { x = 10 } = obj` | **Yes**                  | **No** (`x` stays `null`)  | **No**                          | Throws `TypeError` unless guarded (`obj ?? {}`) |
| **Nullish Coalescing (`??`)**   | `const x = val ?? 10`    | **Yes**                  | **Yes** (`x` becomes `10`) | **No**                          | Evaluates safely without throwing               |

---

### 1. Default Function Parameters (`param = default`)

Function parameter defaults trigger only when an argument is omitted or explicitly passed as `undefined`. If a caller passes `null` (common when forwarding database fields or DOM attributes), `null` is preserved as the parameter's value.

```javascript
function createToast(message = "Saved", duration = 3000) {
  console.log({ message, duration });
}

createToast(undefined, undefined); // { message: "Saved", duration: 3000 }
createToast(null, null);           // { message: null, duration: null }  <-- Default bypassed!
createToast("", 0);                // { message: "", duration: 0 }

```

---

### 2. Destructuring Defaults (`const { prop = default } = obj`)

Destructuring defaults follow the exact same `=== undefined` rule as function parameters, with two additional edge cases:

1. **Property set to `null`:** Keeps `null` rather than using the default.
2. **Root object is `null`:** Throws `TypeError: Cannot destructure property ... of 'null' as it is null`, even if you provided a parameter default (`fn({ a = 1 } = {})`).

```javascript
function parseConfig({ retries = 3, timeout = 5000 } = {}) {
  console.log({ retries, timeout });
}

parseConfig({});                         // { retries: 3, timeout: 5000 }
parseConfig(undefined);                  // { retries: 3, timeout: 5000 }
parseConfig({ retries: null, timeout: 0 }); // { retries: null, timeout: 0 }

// ❌ Crashes because default `= {}` only triggers on `undefined`, not `null`:
// parseConfig(null); // TypeError: Cannot destructure property 'retries' of 'undefined'

```

---

### 3. Nullish Coalescing (`??`)

Nullish coalescing treats `null` and `undefined` identically, making it ideal when working with external JSON/API responses, SQL/MongoDB records, or DOM APIs (`querySelector`, `getAttribute`) that return `null` for missing data.

```javascript
const apiUser = {
  nickname: null,
  age: undefined,
  credits: 0
};

const nickname = apiUser.nickname ?? "Anonymous"; // "Anonymous" (catches null)
const age      = apiUser.age ?? 18;               // 18 (catches undefined)
const credits  = apiUser.credits ?? 100;          // 0 (preserves valid falsy value)

```

---

### 4. Combining All Three for Bulletproof Functions

When designing functions that accept nullable objects or payloads with `null` fields, combine **destructuring** for clean structure with **`??`** to normalize `null` values:

```javascript
function initWidget(rawOptions) {
  // 1. Use `?? {}` so passing `null` or `undefined` never throws a TypeError
  const {
    retries: rawRetries,
    timeout: rawTimeout,
    debug: rawDebug
  } = rawOptions ?? {};

  // 2. Use `??` to catch both `null` and `undefined` properties
  const retries = rawRetries ?? 3;
  const timeout = rawTimeout ?? 5000;
  const debug   = rawDebug ?? false;

  return { retries, timeout, debug };
}

initWidget(null);                              // { retries: 3, timeout: 5000, debug: false }
initWidget({ retries: null, timeout: 0 });     // { retries: 3, timeout: 0, debug: false }

```

---

### Rule of Thumb

* Use **default parameters / destructuring defaults (`=`)** when `null` has a distinct, intentional meaning in your domain (e.g., `updatedAt = null` means "never updated", whereas `undefined` means "use current timestamp").
* Use **nullish coalescing (`??`)** when `null` and `undefined` both mean "missing value" and should share the same fallback.
