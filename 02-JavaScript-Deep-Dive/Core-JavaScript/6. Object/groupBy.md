***groupBy.md***

Here is a complete, production-ready implementation of a custom `groupBy` utility function in JavaScript and TypeScript, supporting both **property keys** and **custom callback functions** (similar to Lodash's `_.groupBy` or `Object.groupBy`).

---

### JavaScript Implementation

```javascript
/**
 * Groups the elements of an array based on a given key or callback function.
 *
 * @param {Array} collection - The array to iterate over.
 * @param {Function|string|number} iteratee - The key or function transforming elements to keys.
 * @returns {Object} Returns the composed aggregate object.
 */
function groupBy(collection, iteratee) {
  // Edge case: Handle invalid input gracefully
  if (!Array.isArray(collection) || collection.length === 0) {
    return {};
  }

  // Determine how to resolve the grouping key
  const getKey = typeof iteratee === 'function' 
    ? iteratee 
    : (item) => item?.[iteratee];

  return collection.reduce((result, item) => {
    // Resolve the key for the current item
    const key = getKey(item);

    // Ensure array exists for the given key, then push the item
    if (!Object.prototype.hasOwnProperty.call(result, key)) {
      result[key] = [];
    }
    result[key].push(item);

    return result;
  }, {});
}

```

---

### TypeScript Implementation (Type-Safe)

```typescript
type KeySelector<T, K extends PropertyKey> = (item: T) => K;

/**
 * Type-safe groupBy implementation supporting selector functions or key strings.
 */
function groupBy<T, K extends PropertyKey>(
  collection: T[],
  iteratee: KeySelector<T, K> | keyof T
): Record<K, T[]> {
  if (!Array.isArray(collection) || collection.length === 0) {
    return {} as Record<K, T[]>;
  }

  const getKey: KeySelector<T, K> = 
    typeof iteratee === 'function'
      ? iteratee
      : (item: T) => item[iteratee] as unknown as K;

  return collection.reduce((acc, item) => {
    const key = getKey(item);

    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);

    return acc;
  }, {} as Record<K, T[]>);
}

```

---

### Usage Examples

#### 1. Grouping by Callback Function (e.g., `Math.floor`)

```javascript
const numbers = [6.1, 4.2, 6.3, 4.8];
console.log(groupBy(numbers, Math.floor));
// Output:
// {
//   '4': [4.2, 4.8],
//   '6': [6.1, 6.3]
// }

```

#### 2. Grouping by Object Property String

```javascript
const users = [
  { name: 'Alice', role: 'admin' },
  { name: 'Bob', role: 'user' },
  { name: 'Charlie', role: 'admin' },
  { name: 'David', role: 'user' }
];

console.log(groupBy(users, 'role'));
// Output:
// {
//   admin: [
//     { name: 'Alice', role: 'admin' },
//     { name: 'Charlie', role: 'admin' }
//   ],
//   user: [
//     { name: 'Bob', role: 'user' },
//     { name: 'David', role: 'user' }
//   ]
// }

```

#### 3. Dynamic Property Computation (e.g., length or condition)

```javascript
const words = ['one', 'two', 'three', 'four', 'five'];

console.log(groupBy(words, 'length'));
// Output:
// {
//   '3': ['one', 'two'],
//   '5': ['three'],
//   '4': ['four', 'five']
// }

```

---

### Native JavaScript Note (`Object.groupBy`)

If you are targeting modern JavaScript runtimes, ECMAScript includes the native **`Object.groupBy()`** static method:

```javascript
const inventory = [
  { name: "asparagus", type: "vegetables", quantity: 5 },
  { name: "bananas", type: "fruit", quantity: 0 },
  { name: "goat", type: "meat", quantity: 23 },
];

const result = Object.groupBy(inventory, ({ type }) => type);

```

This is a clean, production-grade custom implementation of `groupBy`. Supporting both property keys and selector functions gives it the same ergonomic feel as Lodash's `_.groupBy`, and pointing out native `Object.groupBy` rounds out modern runtime options nicely.

To ensure this utility is bulletproof in production, there are **three subtle technical nuances** worth considering:

---

### 1. The `Object.prototype` Key Collision Bug

In your JS implementation, you used `Object.prototype.hasOwnProperty.call(result, key)` to safely check for keys. However, if the returned `key` happens to be a built-in `Object.prototype` property name like `"toString"`, `"valueOf"`, or `"constructor"`, plain objects can exhibit unexpected behavior or inherited property interference.

Using `Object.create(null)` as the initial accumulator dictionary completely eliminates prototype inheritance:

```javascript
// Creates a clean dictionary without inherited Object.prototype keys
return collection.reduce((result, item) => {
  const key = getKey(item);
  if (!result[key]) {
    result[key] = [];
  }
  result[key].push(item);
  return result;
}, Object.create(null));

```

---

### 2. Native `Object.groupBy()` vs. `Map.groupBy()`

While `Object.groupBy()` is widely supported across modern JavaScript runtimes, it forces all keys to be converted to **Strings or Symbols** (just like plain JavaScript object keys):

```javascript
const objKey = { id: 1 };
const items = [{ meta: objKey, val: "A" }];

// Object.groupBy coerces objKey to "[object Object]" string:
Object.groupBy(items, item => item.meta); 
// Output: { "[object Object]": [...] }

```

If you need to group items using **complex object references, numbers without string coercion, or Booleans as keys**, ECMAScript also provides **`Map.groupBy()`**:

```javascript
// Preserves exact key identities (including Objects/Maps as keys)
const mapResult = Map.groupBy(items, item => item.meta);
console.log(mapResult.get(objKey)); // [{ meta: { id: 1 }, val: "A" }]

```

---

### 3. TypeScript Type Definition Enhancement

In the TypeScript snippet:

```typescript
iteratee: KeySelector<T, K> | keyof T

```

If `iteratee` is passed as a string property name (e.g., `'role'`), the TypeScript compiler won't automatically narrow `K` to the return type of that property (`T[keyof T]`).

Using function overloading provides complete, strict type inference for both string keys and selector callbacks:

```typescript
// Overload 1: Property Key string
function groupBy<T, K extends keyof T>(
  collection: T[],
  iteratee: K
): Record<T[K] & PropertyKey, T[]>;

// Overload 2: Callback function
function groupBy<T, K extends PropertyKey>(
  collection: T[],
  iteratee: (item: T) => K
): Record<K, T[]>;

// Implementation
function groupBy<T>(
  collection: T[],
  iteratee: any
): Record<PropertyKey, T[]> {
  if (!Array.isArray(collection) || collection.length === 0) {
    return Object.create(null);
  }

  const getKey = typeof iteratee === 'function'
    ? iteratee
    : (item: T) => item[iteratee as keyof T];

  return collection.reduce((acc, item) => {
    const key = getKey(item);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, Object.create(null));
}

```

---

### Summary Checklist for Array Grouping

| Method                 | Key Types Allowed                         | Output Data Structure     | Runtime Support                     |
| ---------------------- | ----------------------------------------- | ------------------------- | ----------------------------------- |
| **Custom `groupBy**`   | Strings, Numbers, Symbols                 | Plain Object (`{}`)       | All JS environments                 |
| **`Object.groupBy()`** | Strings, Symbols (coerced)                | Plain Object (`{}`)       | ES2024 / Modern Browsers & Node 21+ |
| **`Map.groupBy()`**    | Any Type (Objects, Functions, Primitives) | JavaScript `Map` instance | ES2024 / Modern Browsers & Node 21+ |

Here is the complete guide and solution for LeetCode #2631: **Group By** (enhancing `Array.prototype` with a custom grouping method that groups items by the return value of a callback function).

---

### Solution

```javascript
/**
 * @param {Function} fn - Function that returns a string key for each array element.
 * @return {Object} An object where keys are the output of fn(item) and values are arrays of grouped items.
 */
Array.prototype.groupBy = function(fn) {
  const result = {};

  for (let i = 0; i < this.length; i++) {
    const key = fn(this[i]);

    if (!result[key]) {
      result[key] = [];
    }

    result[key].push(this[i]);
  }

  return result;
};

```

---

### Alternative Implementation Approaches

#### 1. Using `for...of` Loop (Clean & Modern)

Iterates directly over elements of `this`:

```javascript
Array.prototype.groupBy = function(fn) {
  const result = {};

  for (const item of this) {
    const key = fn(item);
    
    // Use nullish coalescing assignment if supported or standard conditional
    (result[key] ??= []).push(item);
  }

  return result;
};

```

#### 2. Using `Array.prototype.reduce()` (Functional Approach)

Reduces the array into an object accumulator:

```javascript
Array.prototype.groupBy = function(fn) {
  return this.reduce((acc, item) => {
    const key = fn(item);
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);
    return acc;
  }, {});
};

```

---

### Usage Examples

#### Example 1: Grouping Objects by Property ID

```javascript
const array = [
  { id: "1" },
  { id: "1" },
  { id: "2" }
];
const fn = (item) => item.id;

console.log(array.groupBy(fn));
// Output:
// {
//   "1": [{ id: "1" }, { id: "1" }],
//   "2": [{ id: "2" }]
// }

```

#### Example 2: Grouping Numbers by Condition

```javascript
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const fn = (n) => String(n > 5);

console.log(array.groupBy(fn));
// Output:
// {
//   "true": [6, 7, 8, 9, 10],
//   "false": [1, 2, 3, 4, 5]
// }

```

#### Example 3: Empty Array Edge Case

```javascript
const array = [];
console.log(array.groupBy((x) => x));
// Output: {}

```

---

### Key Takeaways

1. **`this` Keyword Usage:** Because this method is added directly to `Array.prototype`, `this` points to the array instance calling `.groupBy()`.
2. **Key Stringification:** Object keys in JavaScript are always strings or Symbols. If `fn(item)` returns a number or boolean, JavaScript automatically coerces it into a string key when indexing into `result[key]`.

Object.groupBy is the cleanest way to group an array in 2026. It also has a trap TypeScript won't warn you about.

Look at the image. Both versions group orders by status, and you get the same groups out.

Now look at the last two lines. The reduce version works like you'd expect. The groupBy version crashes: TypeError: grouped.hasOwnProperty is not a function.

Why? Object.groupBy returns a null-prototype object. It doesn't inherit from Object.prototype, so hasOwnProperty, toString and friends just aren't there. TypeScript still treats it like a normal object, so it compiles without a word.

Use Object.hasOwn(grouped, "paid") or "paid" in grouped instead. And if your keys aren't strings, Map.groupBy is the better fit.

In an interview, "group this array by a key" is a classic warm-up. Writing it with reduce shows you know the basics. Bringing up groupBy and its null prototype shows you're up to date.

![alt text](image.png)

This is one of the sharpest examples of why JavaScript's spec design deliberate choices can clash with TypeScript’s standard type declarations.

---

### The Specification Detail: Why `Object.groupBy` Uses a Null Prototype

Under the ECMAScript 2024 specification (`Array.prototype.groupBy` / `Object.groupBy`), the return value is created via **`OrdinaryObjectCreate(null)`**, equivalent to:

```javascript
const obj = Object.create(null);

```

#### Why did TC39 mandate a null-prototype dictionary?

To prevent **prototype collision and pollution vulnerabilities**.

If you group an array of items where a group key happens to be `"toString"`, `"constructor"`, or `"__proto__"`, a standard plain object accumulator (`{}`) breaks:

```javascript
// The legacy reduce approach fails on reserved names:
const items = [{ role: 'admin' }, { role: 'toString' }];

const byRole = items.reduce((acc, item) => {
  (acc[item.role] ??= []).push(item);
  return acc;
}, {});

// acc['toString'] is NOT undefined initially—it's Object.prototype.toString!
// Calling (acc['toString'] ??= []).push(...) throws:
// TypeError: acc.toString.push is not a function

```

By returning a null-prototype object (`[[Prototype]]: null`), `Object.groupBy` guarantees that every single property key is purely user-defined data, with zero prototype pollution or built-in collisions.

---

### Why TypeScript Misses It

In TypeScript's official lib definitions (`lib.es2024.object.d.ts`), `Object.groupBy` is typed roughly as:

```typescript
groupBy<K extends PropertyKey, T>(
  items: Iterable<T>,
  keySelector: (item: T, index: number) => K,
): Partial<Record<K, T[]>>;

```

In TypeScript's structural type system, `Record<K, T[]>` is treated as an extension of `Object`. Therefore, the compiler assumes `grouped` possesses all methods present on `Object.prototype`, including `.hasOwnProperty()`, `.toString()`, and `.valueOf()`.

Because TypeScript does not have an expressive primitive type for a null-prototype object (like `Record<K, V> without Object.prototype`), it cannot flag `.hasOwnProperty()` as absent at compile time.

---

### Key Takeaways & Best Practices

1. **Avoid `.hasOwnProperty()` across the board:** Even for plain objects, calling `obj.hasOwnProperty(key)` directly is an anti-pattern (it crashes if the property is shadowed or the object was created with `Object.create(null)`).
2. **Use ES2022 `Object.hasOwn`:**

```typescript
Object.hasOwn(grouped, "paid"); // Safe, works on null-prototype objects

```

1. **Use the `in` operator:**

```typescript
"paid" in grouped; // Evaluates correctly

```

1. **When keys aren't strings or symbols:** Use `Map.groupBy(items, callback)`. It returns a genuine `Map` instance:

* Retains complex key references (objects, functions, dates, booleans, numbers).
* Provides clean API methods: `.has(key)`, `.get(key)`, and iterator methods (`.keys()`, `.entries()`).

Show how to write a custom TypeScript type for null-prototype objects that strips Object.prototype methods.

In TypeScript, every regular object type—including generic index signatures like `Record<string, T>`—inherits from the global `Object` interface. To represent a true null-prototype dictionary (`Object.create(null)` or `Object.groupBy`), you can create a custom type utility that explicitly masks all keys belonging to `Object.prototype` as `never`.

---

### Step 1: Extract All `Object.prototype` Keys

First, capture every property and method key present on the global `Object` interface:

```typescript
type ObjectProtoKeys = keyof Object;
// Resolves to: "constructor" | "toString" | "toLocaleString" | "valueOf" | "hasOwnProperty" | "isPrototypeOf" | "propertyIsEnumerable"

```

---

### Step 2: Define `NullProtoRecord<K, V>`

To construct a dictionary that preserves your custom fields while preventing access to prototype methods, create a mapped type that evaluates incoming keys against `ObjectProtoKeys`:

```typescript
/**
 * A record whose prototype is null.
 * Disallows access to Object.prototype methods by typing them as `never`.
 */
export type NullProtoRecord<K extends PropertyKey, V> = {
  [P in K]: V;
} & {
  [P in ObjectProtoKeys]?: never;
};

```

---

### Step 3: Re-Typing `Object.groupBy`

Now you can create a safe wrapper (or override the global declaration) to return this typed null-prototype representation:

```typescript
function safeGroupBy<K extends PropertyKey, T>(
  items: Iterable<T>,
  keySelector: (item: T, index: number) => K
): NullProtoRecord<K, T[]> {
  return Object.groupBy(items, keySelector) as NullProtoRecord<K, T[]>;
}

```

---

### Type Checking in Action

Testing against the exact failure point in the original snippet:

```typescript
type Order = { id: number; status: "pending" | "paid" | "shipped" };

const orders: Order[] = [
  { id: 1, status: "paid" },
  { id: 2, status: "pending" }
];

const grouped = safeGroupBy(orders, (o) => o.status);

// ✅ Valid property lookups work:
const paidOrders = grouped.paid; // Order[] | undefined

// ❌ TypeScript now flags Object.prototype calls:
grouped.hasOwnProperty("paid");
// Type error: Property 'hasOwnProperty' does not exist on type 'NullProtoRecord<"pending" | "paid" | "shipped", Order[]>'.

grouped.toString();
// Type error: Property 'toString' does not exist on type 'NullProtoRecord<"pending" | "paid" | "shipped", Order[]>'.

// ✅ Safe inspection methods remain clean:
Object.hasOwn(grouped, "paid"); // OK
"paid" in grouped;             // OK

```

---

### Optional: Ambient Module Augmentation

If you prefer applying this type safety directly across an entire project without wrappers, augment the global `ObjectConstructor` interface in a `.d.ts` declaration file:

```typescript
// types/global.d.ts
declare global {
  interface ObjectConstructor {
    groupBy<K extends PropertyKey, T>(
      items: Iterable<T>,
      keySelector: (item: T, index: number) => K
    ): { [P in K]?: T[] } & { [P in keyof Object]?: never };
  }
}

export {};

```

With this in place, any invocation of `Object.groupBy()` immediately triggers a TypeScript compilation error if code attempts to call `.hasOwnProperty()`, `.toString()`, or `.valueOf()` directly on the returned object.

Show how Map.groupBy is typed in TypeScript compared to Object.groupBy and how it handles complex non-string keys.

### TypeScript Signatures: `Object.groupBy` vs. `Map.groupBy`

In TypeScript's standard library (`lib.es2024.collection.d.ts` and `lib.es2024.object.d.ts`), the fundamental difference lies in key constraints and the returned collection structure:

```typescript
// Object.groupBy: Keys constrained to PropertyKey (string | number | symbol)
interface ObjectConstructor {
  groupBy<K extends PropertyKey, T>(
    items: Iterable<T>,
    keySelector: (item: T, index: number) => K,
  ): Partial<Record<K, T[]>>;
}

// Map.groupBy: Keys can be ANY arbitrary type K (objects, functions, primitives, class instances)
interface MapConstructor {
  groupBy<K, T>(
    items: Iterable<T>,
    keySelector: (item: T, index: number) => K,
  ): Map<K, T[]>;
}

```

---

### Key Structural Differences

| Feature                 | `Object.groupBy`                                | `Map.groupBy`                                                        |
| ----------------------- | ----------------------------------------------- | -------------------------------------------------------------------- |
| **Key Type Constraint** | `K extends PropertyKey` (`string                | number                                                               | symbol`) | Any type `K` (objects, DOM nodes, dates, booleans, functions, tuples) |
| **Return Type**         | `Partial<Record<K, T[]>>`                       | `Map<K, T[]>`                                                        |
| **Key Coercion**        | Coerces every non-symbol key to a string        | Preserves value identity (`SameValueZero` equality) without coercion |
| **Prototype/Methods**   | Null prototype (`Object.create(null)`)          | Genuine `Map` instance (`.get()`, `.has()`, `.size`, `.entries()`)   |
| **Property Iteration**  | `Object.keys()`, `Object.entries()`, `for...in` | Built-in iterators: `map.keys()`, `map.values()`, `for...of`         |

---

### How `Map.groupBy` Handles Complex Non-String Keys

Because `Object.groupBy` maps keys to an object, any non-primitive key is implicitly coerced via `.toString()`:

```javascript
// Object.groupBy coercion problem:
const a = { id: 1 };
const b = { id: 2 };

// In Object.groupBy, both keys become "[object Object]" and overwrite each other!

```

`Map.groupBy` uses the **SameValueZero** equality algorithm (the same check used by `Set` and `Map`). It preserves direct object references as distinct keys.

#### 1. Grouping by Entity / Reference Objects

```typescript
type Department = { id: string; name: string };
type Employee = { id: number; name: string; dept: Department };

const engineering: Department = { id: "eng", name: "Engineering" };
const design: Department = { id: "dsn", name: "Design" };

const staff: Employee[] = [
  { id: 1, name: "Alice", dept: engineering },
  { id: 2, name: "Bob", dept: design },
  { id: 3, name: "Charlie", dept: engineering },
];

// Inferred as: Map<Department, Employee[]>
const staffByDept = Map.groupBy(staff, (emp) => emp.dept);

// Retrieval by object reference:
const engTeam = staffByDept.get(engineering); 
// => [{ id: 1, name: "Alice", ... }, { id: 3, name: "Charlie", ... }]

// Safe checking:
if (staffByDept.has(design)) {
  console.log(`Design count: ${staffByDept.get(design)!.length}`);
}

```

#### 2. Grouping by Non-String Primitives (e.g., Booleans, Dates, Regex)

With `Object.groupBy`, boolean keys `true` and `false` become string keys `"true"` and `"false"`. `Map.groupBy` retains native types:

```typescript
type NetworkRequest = { url: string; latencyMs: number };

const requests: NetworkRequest[] = [
  { url: "/api/users", latencyMs: 45 },
  { url: "/api/reports", latencyMs: 320 },
  { url: "/api/auth", latencyMs: 80 },
];

// Inferred as: Map<boolean, NetworkRequest[]>
const categorized = Map.groupBy(requests, (req) => req.latencyMs > 100);

const slowRequests: NetworkRequest[] = categorized.get(true) ?? [];
const fastRequests: NetworkRequest[] = categorized.get(false) ?? [];

```

---

### The Reference Equality Trap in `Map.groupBy`

While `Map.groupBy` handles objects cleanly, remember that `Map` lookups rely on **referential identity**, not structural equality:

```typescript
type Metric = { date: string; value: number };
const metrics: Metric[] = [
  { date: "2026-11-01", value: 10 },
  { date: "2026-11-01", value: 20 },
];

// ❌ Returning an ad-hoc new object literal inside the callback:
const grouped = Map.groupBy(metrics, (m) => ({ day: m.date }));

// Every lookup returns undefined because the key reference differs!
grouped.get({ day: "2026-11-01" }); // undefined

```

To look up items by complex structures, either:

1. Return a stable, cached reference (like an existing domain object).
2. Serialize composite values to a unique scalar string if grouping on multiple fields simultaneously:

```typescript
const grouped = Map.groupBy(metrics, (m) => m.date);
grouped.get("2026-11-01"); // Returns array correctly

```

```js

const { even: evenArray = [], odd: oddArray = [] } = Object.groupBy(
  Array.from({ length: 5 }, (_, i) => i),
  (i) => {
    const type = i % 2 === 0 ? "even" : "odd";
    console.log(type, i);
    return type;
  }
);

console.log({ evenArray, oddArray });

```
