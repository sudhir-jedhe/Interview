***add properties to an object conditionally .md***

In JavaScript, you can add properties to an object conditionally by using various methods, such as `if` statements, ternary operators, or logical operators. Below are some common ways to add properties to an object conditionally:

### 1. **Using an `if` statement**

You can check a condition and add properties to the object inside an `if` block:

```javascript
let obj = {};

// Condition: If the user is an admin, add an 'isAdmin' property
let isAdmin = true;

if (isAdmin) {
  obj.isAdmin = true;
}

console.log(obj); // { isAdmin: true }
```

### 2. **Using a Ternary Operator**

You can use a ternary operator to conditionally add properties, though it's typically better for assigning values rather than adding new properties. However, it can still be useful:

```javascript
let obj = {};

// Condition: If the user is active, add an 'isActive' property
let isActive = true;

isActive ? obj.isActive = true : null;

console.log(obj); // { isActive: true }
```

### 3. **Using Logical AND (`&&`)**

You can use the logical `&&` operator to conditionally add a property. This works well if you don't need an `else` condition.

```javascript
let obj = {};

// Condition: If `isPremium` is true, add 'isPremium' property
let isPremium = false;

isPremium && (obj.isPremium = true);

console.log(obj); // {} (property is not added since isPremium is false)
```

### 4. **Using Object Spread Syntax**

If you're creating a new object or modifying an existing one, you can use the spread syntax combined with a conditional check:

```javascript
let obj = {
  name: 'Alice'
};

// Condition: If the user is active, add 'isActive' property
let isActive = true;

obj = {
  ...obj,
  ...(isActive ? { isActive: true } : {})
};

console.log(obj); // { name: 'Alice', isActive: true }
```

This method is useful when you're working with immutable objects or when you're creating a new object based on conditions.

### 5. **Using `Object.assign()`**

You can also use `Object.assign()` to add properties conditionally. It's often used for merging objects, but you can use it for conditional additions as well:

```javascript
let obj = {};

// Condition: Add 'isAdmin' property if user is an admin
let isAdmin = true;

Object.assign(obj, isAdmin ? { isAdmin: true } : {});

console.log(obj); // { isAdmin: true }
```

### 6. **Using a Function**

If the condition logic is complex or needs to be reused, you could define a function that adds properties to the object conditionally:

```javascript
function addPropertyIf(condition, obj, property, value) {
  if (condition) {
    obj[property] = value;
  }
}

let user = {};

// Condition: Add 'isAdmin' property if user has admin privileges
let isAdmin = true;
addPropertyIf(isAdmin, user, 'isAdmin', true);

console.log(user); // { isAdmin: true }
```

### 7. **Using `Array.reduce()` for Complex Conditions**

If you're working with multiple conditions or objects and want to reduce them conditionally, you can use `Array.reduce()`:

```javascript
let conditions = [
  { condition: true, property: 'isAdmin', value: true },
  { condition: false, property: 'isActive', value: true }
];

let obj = conditions.reduce((acc, curr) => {
  if (curr.condition) {
    acc[curr.property] = curr.value;
  }
  return acc;
}, {});

console.log(obj); // { isAdmin: true }
```

### Summary

- **If Statement**: Use for simple conditionals when you explicitly check and add properties.
- **Ternary Operator**: Compact, but more suited for value assignments.
- **Logical AND (`&&`)**: Ideal for simple conditional additions without needing an `else` part.
- **Object Spread/`Object.assign()`**: Useful for combining objects conditionally, especially in immutability scenarios.
- **Functions**: Good for reusable logic or more complex conditions.
- **`Array.reduce()`**: Best for iterating over multiple conditions and adding properties in a more functional style.

By using these patterns, you can add properties to an object conditionally based on specific logic in your JavaScript code.

Your overview covers all the standard patterns for conditional property assignment in JavaScript.

To help refine these patterns for production codebases and modern frameworks (like React, Vue, or Redux), here are a few technical callouts, modern operators, and subtle traps to keep in mind.

---

### Modern Alternative: Logical AND with Spread Operator

When defining objects inline (for example, in React component state or props), the **Spread operator with Logical AND (`&&`)** is the industry standard because it avoids empty object literals `{}` when the condition evaluates to `false`:

```javascript
const isActive = false;
const age = 25;

const user = {
  name: "Alice",
  age,
  // If condition is false, short-circuits to boolean false.
  // Spreading 'false' into an object evaluates to nothing!
  ...(isActive && { isActive: true }),
};

console.log(user); 
// Output: { name: 'Alice', age: 25 } (isActive property is completely omitted)

```

#### ⚠️ Trap: Be Careful with Falsy Values in Spreads

While `...(false && { prop: val })` safely evaluates to `...false` (which expands into nothing), spreading non-boolean falsy values like `0` or `NaN` directly can produce subtle bugs if not wrapped cleanly:

```javascript
const count = 0; // Falsy number

const data = {
  name: "Item",
  ...(count && { count }), // count is 0 -> evaluates to ...(0) -> expands to nothing, but can be confusing
};

```

- **Best Practice:** Always ensure the left side of the `&&` evaluates strictly to a boolean (e.g., `Boolean(count) && ...` or `count > 0 && ...`).

---

### Nuance Callout: Adding Properties vs. Setting `undefined`

In JavaScript object manipulation, there is a distinct difference between **omitting a property entirely** vs **setting its value to `undefined**`:

```javascript
// Method A: Conditional Property Addition (Omitted)
const objA = {
  name: "Bob",
  ...(false && { role: "Admin" })
};

// Method B: Ternary Value Assignment
const objB = {
  name: "Bob",
  role: false ? "Admin" : undefined
};

console.log("role" in objA); // false (Key does NOT exist)
console.log("role" in objB); // true! ⚠️ (Key exists, but value is undefined)

console.log(Object.keys(objA)); // ['name']
console.log(Object.keys(objB)); // ['name', 'role']

```

When sending JSON payloads to APIs or serializing objects via `JSON.stringify()`:

- Keys with `undefined` values are omitted during `JSON.stringify()`, matching `objA`.
- However, methods like `Object.keys()`, `hasOwnProperty()`, or `in` operators will still detect `role` in `objB`.

---

### Modern Nullish Coalescing Operator (`??=`)

Introduced in ES2021, the **Logical Nullish Assignment (`??=`)** operator allows you to assign a property to an object *only if* that property does not already exist or is currently `null` / `undefined`:

```javascript
const userConfig = {
  theme: "dark"
};

// Only set default timeout if it is null or undefined:
userConfig.timeout ??= 5000;
userConfig.theme ??= "light"; // Skipped, because theme already exists ("dark")

console.log(userConfig);
// Output: { theme: 'dark', timeout: 5000 }

```

---

### Quick Selection Matrix

| Use Case                                     | Best Method                                                       |
| -------------------------------------------- | ----------------------------------------------------------------- |
| **Inline object creation / React state**     | Spread with logical AND: `{ ...data, ...(cond && { key: val }) }` |
| **Setting a fallback / default property**    | Nullish Assignment operator: `obj.key ??= defaultValue`           |
| **Functional / Dynamic lists of conditions** | `Array.reduce()` or utility function                              |
| **Procedural multi-line logic**              | Traditional `if` statement                                        |

When conditionally spreading properties into an object in TypeScript, the compiler uses **union types**, **optional properties**, or **discriminated unions** depending on how the condition is structured and whether `exactOptionalPropertyTypes` is enabled.

Here is a breakdown of how TypeScript infers types across the three most common conditional spread patterns.

---

### 1. Pattern A: Spread with Logical AND (`...(condition && { prop })`)

This is the most common inline pattern in React and modern JavaScript:

```typescript
const hasAdminAccess = true as boolean; // Typed as boolean (true | false)

const user = {
  name: "Alice",
  ...(hasAdminAccess && { isAdmin: true }),
};

```

#### How TypeScript Infers This

1. `hasAdminAccess && { isAdmin: true }` evaluates to the union type `{ isAdmin: true } | false`.
2. Spreading `false` (`...false`) into an object produces an empty object `{}`.
3. Spreading `{ isAdmin: true }` produces `{ isAdmin: true }`.
4. TypeScript unions the results, inferring `user` as:

```typescript
{
  name: string;
  isAdmin?: boolean | undefined; // Inferred as an OPTIONAL property
}

```

#### ⚠️ The Literal Boolean Trap (`true` vs `boolean`)

If the condition is typed as a **literal boolean** rather than the broad `boolean` type, TypeScript narrows the spread statically:

```typescript
const isTrue = true as const; // Type: true
const isFalse = false as const; // Type: false

const obj1 = { name: "A", ...(isTrue && { age: 30 }) };
// Inferred type: { name: string; age: number } (Always present)

const obj2 = { name: "B", ...(isFalse && { age: 30 }) };
// Inferred type: { name: string } (Completely omitted)

```

---

### 2. Pattern B: Spread with Ternary (`...(condition ? { prop } : {})`)

Using a ternary operator with an empty object fallback `{}` behaves similarly to the logical `&&` pattern, but with a slight structural difference in union evaluation:

```typescript
declare const isVIP: boolean;

const member = {
  id: 101,
  ...(isVIP ? { vipLevel: "gold" } : {}),
};

```

#### How TypeScript Infers This

TypeScript evaluates the spread as a union of two possible object types:

$$\{ \text{id}: \text{number} \} \ \ \text{SPLAT}\ \ (\{\text{vipLevel}: \text{string}\} \ \ \vert{}\ \ \{\})$$

Which collapses to:

```typescript
{
  id: number;
  vipLevel?: string | undefined; // Optional property
}

```

---

### 3. Pattern C: Discriminated Union Spreading (Mutually Exclusive Properties)

If your condition determines a set of mutually exclusive properties, spreading can create a **Discriminated Union**. This is where TypeScript's type inference shines for runtime safety:

```typescript
type AdminRights = { role: "admin"; permissions: string[] };
type UserRights = { role: "user" };

declare const isAdmin: boolean;

const account = {
  id: "usr_123",
  ...(isAdmin 
    ? ({ role: "admin", permissions: ["read", "write"] } as AdminRights)
    : ({ role: "user" } as UserRights)
  )
};

```

#### How TypeScript Infers This

Rather than marking individual properties as optional, TypeScript infers `account` as a **discriminated union**:

```typescript
type Account = 
  | { id: string; role: "admin"; permissions: string[] }
  | { id: string; role: "user" };

```

When you inspect `account.role`, TypeScript narrows the object, preventing you from accessing `permissions` when `role === "user"`:

```typescript
if (account.role === "admin") {
  console.log(account.permissions); // ✅ Valid
} else {
  console.log(account.permissions); 
  // ❌ Property 'permissions' does not exist on type '{ id: string; role: "user"; }'
}

```

---

### Strict Flag Impact: `exactOptionalPropertyTypes`

By default in TypeScript, an optional property `prop?: string` allows both `undefined` assignment AND key omission:

```typescript
{ prop?: string } // Allows { prop: "hello" }, { prop: undefined }, or {}

```

When `exactOptionalPropertyTypes: true` is enabled in `tsconfig.json`:

- `{ prop?: string }` means the key can be omitted, but if present, its value **cannot** be explicitly `undefined`.
- Conditional spreading with `&&` or ternary still produces optional properties (`prop?: string`), but prevents accidental explicit assignments of `undefined`.

---

### Summary Table

| Pattern            | Expression                                  | Inferred Property Type                                |
| ------------------ | ------------------------------------------- | ----------------------------------------------------- |
| **Logical AND**    | `{ ...a, ...(cond && { b: 1 }) }`           | `{ a: T; b?: number }` (Optional key)                 |
| **Ternary Empty**  | `{ ...a, ...(cond ? { b: 1 } : {}) }`       | `{ a: T; b?: number }` (Optional key)                 |
| **Ternary Full**   | `{ ...a, ...(cond ? { b: 1 } : { b: 2 }) }` | `{ a: T; b: number }` (Required key with union value) |
| **Typed Variants** | `{ ...a, ...(cond ? variantA : variantB) }` | `(TypeA & VariantA)                                   | (TypeA & VariantB)` (Discriminated Union) |

Handling nested object properties conditionally or merging deeply nested objects requires extra care in JavaScript because the built-in spread operator (`...`) and `Object.assign()` perform **shallow copies**.

If you use shallow spreading on a deeply nested structure, child objects will be completely overwritten rather than merged.

---

### 1. Conditionally Assigning Nested Properties

To conditionally add or update a property deep inside an object without destroying surrounding keys, you must spread every level of the object hierarchy.

#### Pattern A: Immutable Deep Spread with Logical AND (`&&`)

```javascript
const isShippingFree = true;
const discountCode = "SUMMER2026";

const initialCart = {
  id: 101,
  pricing: {
    subtotal: 100,
    currency: "USD",
  },
};

// Conditionally adding 'shipping' and 'discount' inside 'pricing'
const updatedCart = {
  ...initialCart,
  pricing: {
    ...initialCart.pricing,
    // Add shipping cost only if shipping is NOT free
    ...(!isShippingFree && { shipping: 15 }),
    // Add discount code only if present
    ...(discountCode && { discount: discountCode }),
  },
};

console.log(updatedCart);
/*
Output:
{
  id: 101,
  pricing: {
    subtotal: 100,
    currency: "USD",
    discount: "SUMMER2026"
  }
}
*/

```

---

#### Pattern B: Safe Deep Access with Optional Chaining (`?.`) & Nullish Assignment (`??=`)

If you are mutating an existing object imperatively, use **Optional Chaining (`?.`)** to safely read nested paths and the **Nullish Assignment Operator (`??=`)** (or logical AND) to conditionally set properties:

```javascript
const userProfile = {
  name: "Alice",
  settings: {
    theme: "dark",
  },
};

const newNotificationSetting = "email";

// Ensure the nested path exists before assigning
userProfile.settings ??= {}; 

if (newNotificationSetting) {
  userProfile.settings.notifications = newNotificationSetting;
}

console.log(userProfile);
// Output: { name: 'Alice', settings: { theme: 'dark', notifications: 'email' } }

```

---

### 2. Merging Deeply Nested Objects

#### The Problem with Shallow Copying (`Object.assign` & `{ ...a, ...b }`)

Shallow operations overwrite nested object references entirely:

```javascript
const defaultConfig = {
  theme: { mode: "light", font: "Helvetica" },
  features: { analytics: true }
};

const userConfig = {
  theme: { mode: "dark" } // ⚠️ Missing 'font'
};

// ❌ Shallow Spread Overwrites 'theme.font'!
const badMerge = { ...defaultConfig, ...userConfig };
console.log(badMerge.theme); 
// Output: { mode: 'dark' } ('font' is completely LOST!)

```

---

#### Solution 1: Vanilla Recursive Deep Merge Function (Pure JS)

To combine deeply nested objects without external libraries, use a recursive merge function that handles plain objects, arrays, and primitives:

```javascript
/**
 * Recursively merges target and source objects.
 */
function deepMerge(target, source) {
  // Return source if target/source are not objects
  if (!isObject(target) || !isObject(source)) {
    return source;
  }

  const output = { ...target };

  Object.keys(source).forEach((key) => {
    if (isObject(source[key]) && key in target && isObject(target[key])) {
      // Recurse if both target and source contain nested objects at key
      output[key] = deepMerge(target[key], source[key]);
    } else {
      // Overwrite or add new primitive / array / object
      output[key] = source[key];
    }
  });

  return output;
}

function isObject(item) {
  return item && typeof item === "object" && !Array.isArray(item);
}

// --- Verification ---
const defaultConfig = {
  theme: { mode: "light", font: "Helvetica" },
  features: { analytics: true, logging: false }
};

const userConfig = {
  theme: { mode: "dark" },
  features: { logging: true }
};

const merged = deepMerge(defaultConfig, userConfig);
console.log(merged);
/*
Output:
{
  theme: { mode: 'dark', font: 'Helvetica' },  ✅ Merged!
  features: { analytics: true, logging: true } ✅ Merged!
}
*/

```

---

#### Solution 2: Standard Utility Libraries (Lodash / Structured Clone)

In large production apps, writing custom recursive logic can lead to unhandled edge cases (like cyclic references, Date objects, or Map/Set types). Using well-tested utilities is recommended:

##### A. Lodash `merge` (Mutates Target) / `mergeWith`

`lodash.merge` recursively merges properties from source objects into the target object:

```javascript
import merge from "lodash/merge";

const defaultConfig = { theme: { color: "blue", size: "large" } };
const userConfig = { theme: { color: "red" } };

const result = merge({}, defaultConfig, userConfig);
console.log(result);
// Output: { theme: { color: 'red', size: 'large' } }

```

##### B. Modern `structuredClone()` (Deep Copying First)

If you just need to clone an object deeply before making manual conditional edits, modern JS includes `structuredClone()` natively across all modern runtimes:

```javascript
const original = { a: { b: 1 } };

// Deep clone without Lodash or JSON.parse/stringify
const cloned = structuredClone(original);
cloned.a.b = 2;

console.log(original.a.b); // 1 (Original remains untouched)

```

---

### Summary Checklist

| Goal                                   | Technique                                                     | Pros & Cons                       |
| -------------------------------------- | ------------------------------------------------------------- | --------------------------------- |
| **1-2 Levels Deep Conditional Spread** | `{ ...obj, nested: { ...obj.nested, ...(cond && { key }) } }` | 🟢 No dependencies, immutable.<br> |

<br>🔴 Verbose for 3+ nested levels. |
| **Deep Object Merging** | Recursive `deepMerge()` function OR `lodash.merge()` | 🟢 Preserves default values deep in tree.<br>

<br>🔴 Watch out for array merging strategies (replace vs append). |
| **Safe Deep Mutation** | `obj.path ??= {}; obj.path.key = val;` | 🟢 Concise procedural logic.<br>

<br>🔴 Mutates input object. |

# **JavaScript: Add Properties to an Object Conditionally**

Your notes cover the main JavaScript patterns, including conditional spread, `Object.assign()`, TypeScript inference, nested updates, and deep merging.

The examples are mostly correct. However, there are some important production-level details and a few subtle traps worth correcting.

## **1. Recommended approaches**

### **A. Traditional&#x20;**`if`**&#x20;– best for simple conditional logic**

```javascript
const user = {
  name: "Alice"
};

const isAdmin = true;

if (isAdmin) {
  user.isAdmin = true;
}

console.log(user);
// { name: "Alice", isAdmin: true }
```

Use this when modifying an existing object.

### **B. Conditional spread – best for creating a new object**

```javascript
const isActive = true;

const user = {
  name: "Alice",
  ...(isActive ? { isActive: true } : {})
};

console.log(user);
// { name: "Alice", isActive: true }
```

The original object is not mutated.

### **C. Logical AND with spread**

```javascript
const isPremium = false;

const user = {
  name: "Alice",
  ...(isPremium && { premium: true })
};

console.log(user);
// { name: "Alice" }
```

This works because spreading `false` into an object contributes no enumerable properties.

**Important distinction:** The condition should actually represent the business rule.

```javascript
const count = 0;

const data = {
  ...(count && { count })
};

// {}
```

Here, `count: 0` is omitted. If zero is a valid value that should be included, use a different condition:

```javascript
const data = {
  ...(count >= 0 && { count })
};

// { count: 0 }
```

### **D. Conditional property with a dynamic key**

This is particularly useful in reusable functions.

```javascript
function addConditionalProperty(obj, key, value, condition) {
  return {
    ...obj,
    ...(condition ? { [key]: value } : {})
  };
}

const user = { name: "Alice" };

const result = addConditionalProperty(
  user,
  "role",
  "Admin",
  true
);

console.log(result);
// { name: "Alice", role: "Admin" }
```

`[key]` is a computed property name, allowing the property name to be determined at runtime.

## **2. Important distinction: omitted vs undefined vs null**

These three cases behave differently.

```javascript
const obj1 = {};
const obj2 = { role: undefined };
const obj3 = { role: null };

console.log("role" in obj1); // false
console.log("role" in obj2); // true
console.log("role" in obj3); // true

console.log(Object.keys(obj1)); // []
console.log(Object.keys(obj2)); // ["role"]
console.log(Object.keys(obj3)); // ["role"]
```

| Value       | Property exists? | JSON serialization |
| ----------- | ---------------- | ------------------ |
| Omitted     | No               | Omitted            |
| `undefined` | Yes              | Omitted            |
| `null`      | Yes              | `"role": null`     |

This distinction matters when constructing API payloads, validating object properties, and implementing form submissions.

## **3. Important correction:&#x20;**`??=`**&#x20;does not mean property is absent**

Your notes describe nullish assignment as assigning when the property does not exist or is null/undefined.

More precisely, it assigns when the current value is `null` or `undefined`.

```javascript
const config = {
  timeout: 0,
  retries: null
};

config.timeout ??= 5000;
config.retries ??= 3;
config.theme ??= "dark";

console.log(config);

// {
//   timeout: 0,
//   retries: 3,
//   theme: "dark"
// }
```

Compare the operators:

\| Operator | Assigns when |\
\|---|---|\
\| `||=` | Existing value is falsy |\
\| `&&=` | Existing value is truthy |\
\| `??=` | Existing value is null or undefined |

For configuration defaults, `??=` is often safer than `||=` because `0`, `false`, and `""` may be valid values.

## **4. Nested conditional object updates**

Your nested spread example is correct. The important rule is to copy every level that you want to preserve.

```javascript
const user = {
  name: "Alice",
  settings: {
    theme: "dark",
    notifications: {
      email: false,
      sms: false
    }
  }
};

const enableEmail = true;

const updatedUser = {
  ...user,
  settings: {
    ...user.settings,
    notifications: {
      ...user.settings.notifications,
      ...(enableEmail ? { email: true } : {})
    }
  }
};

console.log(updatedUser);
```

The original object remains unchanged.

React / Redux best practice

This pattern is particularly useful when updating nested component state:

```javascript
setUser(previous => ({
  ...previous,
  settings: {
    ...previous.settings,
    notifications: {
      ...previous.settings.notifications,
      email: true
    }
  }
}));
```

## **5. Deep merge: an important correction**

Your custom `deepMerge()` is a useful learning example, but it is not a fully safe production implementation.

Consider these limitations:

1. `isObject()` treats `Date`, `Map`, `Set`, and class instances as ordinary objects.
2. It does not handle circular references.
3. It can share references to newly assigned nested objects from the source.
4. It does not protect against dangerous property names such as `__proto__`.
5. It replaces arrays rather than merging their elements. This may be correct, but the policy should be explicit.

### **A safer plain-object deep merge**

The following implementation deliberately supports only plain objects and arrays. Arrays and non-plain values are replaced rather than recursively merged.

```javascript
function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return prototype === Object.prototype || prototype === null;
}

function deepMerge(target, source) {
  if (!isPlainObject(target) || !isPlainObject(source)) {
    return source;
  }

  const result = { ...target };

  for (const key of Object.keys(source)) {
    // Avoid prototype pollution through dangerous keys.
    if (key === "__proto__" ||
        key === "constructor" ||
        key === "prototype") {
      continue;
    }

    const sourceValue = source[key];
    const targetValue = target[key];

    if (isPlainObject(sourceValue) &&
        isPlainObject(targetValue)) {
      result[key] = deepMerge(targetValue, sourceValue);
    } else {
      result[key] = sourceValue;
    }
  }

  return result;
}
```

Example:

```javascript
const defaults = {
  theme: {
    mode: "light",
    font: "Arial"
  },
  features: {
    analytics: true,
    logging: false
  }
};

const preferences = {
  theme: {
    mode: "dark"
  },
  features: {
    logging: true
  }
};

const result = deepMerge(defaults, preferences);

console.log(result);
```

Output:

```javascript
{
  theme: {
    mode: "dark",
    font: "Arial"
  },
  features: {
    analytics: true,
    logging: true
  }
}
```

**Important limitation:** This is still a simplified merge utility, not a universal deep merge. It does not clone every source value, handle cycles, or define special handling for dates, maps, sets, and class instances. Use a well-tested library when those cases matter.

### **Deep merge vs structuredClone**

These operations solve different problems.

| Method                 | Purpose                       |
| ---------------------- | ----------------------------- |
| `{ ...obj }`           | Shallow copy                  |
| `Object.assign()`      | Shallow copy / merge          |
| `structuredClone(obj)` | Deep clone supported values   |
| `deepMerge(a, b)`      | Recursively combine objects   |
| `_.merge(a, b)`        | Library-based recursive merge |

`structuredClone()` does not merge two objects. It creates a deep copy of one supported value.

## **6. TypeScript: conditional property types**

A common pattern:

```typescript
type User = {
  name: string;
  isAdmin?: boolean;
};

function createUser(name: string, isAdmin: boolean): User {
  return {
    name,
    ...(isAdmin && { isAdmin: true })
  };
}
```

The property is optional because it may not be included at runtime.

### **Discriminated unions**

When the condition determines different object shapes, explicitly define the union.

```typescript
type AdminAccount = {
  id: string;
  role: "admin";
  permissions: string[];
};

type RegularAccount = {
  id: string;
  role: "user";
};

type Account = AdminAccount | RegularAccount;

function createAccount(isAdmin: boolean): Account {
  if (isAdmin) {
    return {
      id: "101",
      role: "admin",
      permissions: ["read", "write"]
    };
  }

  return {
    id: "102",
    role: "user"
  };
}
```

TypeScript can now narrow the type:

```typescript
const account = createAccount(true);

if (account.role === "admin") {
  console.log(account.permissions);
}
```

This explicit approach is generally easier to maintain than relying on complex conditional-spread inference.

## **7. Comparison of all approaches**

| Approach           | Mutates original?         | Best use                         |
| ------------------ | ------------------------- | -------------------------------- |
| `if`               | Yes                       | Simple conditional updates       |
| Ternary assignment | Yes                       | Conditional value assignment     |
| `&&` assignment    | Yes                       | Short conditional updates        |
| Conditional spread | No                        | Creating immutable objects       |
| `Object.assign()`  | Yes, target               | Merging properties               |
| `reduce()`         | Depends                   | Dynamic property construction    |
| `??=`              | Yes                       | Setting missing/nullish defaults |
| Nested spread      | No                        | Immutable nested updates         |
| Deep merge         | Depends on implementation | Combining nested configuration   |

## **8. Real-world interview scenarios**

Here are practical scenarios where conditional properties are useful.

**Scenario 1: API request payload**

Only send optional fields when the user provides them.

```javascript
function buildPayload(form) {
  return {
    name: form.name,
    email: form.email,
    ...(form.phone ? { phone: form.phone } : {}),
    ...(form.age != null ? { age: form.age } : {})
  };
}
```

Notice the different conditions: `age != null` allows zero, while `phone` excludes an empty string.

**Scenario 2: Role-based UI configuration**

```javascript
function getMenu(user) {
  return {
    dashboard: true,
    profile: true,
    ...(user.isAdmin
      ? { users: true, reports: true }
      : {})
  };
}
```

**Scenario 3: Search filters**

```javascript
function buildSearchParams(filters) {
  return {
    ...(filters.category && { category: filters.category }),
    ...(filters.status && { status: filters.status }),
    ...(filters.minPrice != null && {
      minPrice: filters.minPrice
    })
  };
}
```

**Scenario 4: React component props**

```javascript
function UserCard({ user, showAdminActions }) {
  const props = {
    name: user.name,
    ...(showAdminActions && {
      canEdit: true,
      canDelete: true
    })
  };

  return <UserDetails {...props} />;
}
```

## **9. Senior JavaScript interview questions**

Try answering these before revealing the answers.

**Interview practice**

12/12 revealed

1.What is the difference between adding a property with an if statement and conditional spread?

An if statement can mutate an existing object. Conditional spread creates a new object and conditionally includes properties.

2.What is the difference between an omitted property and a property set to undefined?

An omitted property does not exist. A property set to undefined exists and can be detected with Object.hasOwn() or the in operator.

3.Why can ...(value && { value }) accidentally omit zero?

Because zero is falsy, so the expression evaluates to zero and the property is not spread. Use an explicit business condition such as value != null.

4.Does Object.assign() perform a deep merge?

No. It copies own enumerable properties shallowly and mutates its target.

5.What is the difference between ??= and ||= ?

??= assigns only when the existing value is null or undefined. ||= assigns for any falsy value, including 0, false, and an empty string.

6.Why must every nested level be spread during an immutable update?

Because object spread is shallow. Copying only the root while changing a nested object can overwrite sibling properties or mutate shared references.

7.Does structuredClone() merge two objects?

No. It deep-clones supported values. It does not combine the properties of two inputs.

8.How would you conditionally add a property whose name is dynamic?

Use a computed property name: { ...(condition ? { [key]\: value } : {}) }.

9.What is a discriminated union in TypeScript?

A union of object types sharing a literal-valued property, such as role: 'admin' or role: 'user'. TypeScript narrows the valid properties based on that discriminator.

10.What is a major security concern when implementing deep merge?

Prototype pollution. Untrusted keys such as \_\_proto\_\_ or constructor.prototype can affect object prototypes if handled unsafely.

11.Does conditional spread mutate the original nested objects?

It does not mutate them by itself, but it is shallow. Nested references are shared unless those nested levels are copied too.

12.When would you choose a library instead of writing deepMerge()?

When handling complex values, cycles, untrusted input, special array policies, and production edge cases. A maintained, tested utility is preferable.

Hide all answers

## **Final interview takeaway**

Remember these five rules:

1. Use `if` for straightforward conditional mutation.
2. Use conditional spread for immutable object creation.
3. Use `??=` for nullish defaults, not general conditional insertion.
4. Copy every changed nested level when updating React state.
5. Don't confuse deep cloning with deep merging.

These distinctions are especially useful in senior JavaScript and React interviews.
