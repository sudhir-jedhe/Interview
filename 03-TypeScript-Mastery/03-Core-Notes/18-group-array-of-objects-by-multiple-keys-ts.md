Group an Array of Objects by Multiple Keys (TypeScript)

const employees = [
  { id: 1, department: "Engineering", role: "Frontend", name: "Alice" },
  { id: 2, department: "Engineering", role: "Backend", name: "Bob" },
  { id: 3, department: "Engineering", role: "Frontend", name: "Charlie" },
  { id: 4, department: "HR", role: "Recruiter", name: "David" },
  { id: 5, department: "HR", role: "Recruiter", name: "Emma" },
];

Convert this into:
{
  Engineering: {
    Frontend: [...],
    Backend: [...]
  },
  HR: {
    Recruiter: [...]
  }
}
Using strict TypeScript generics with full type safety.

Here is the fully type-safe, generic solution using recursive conditional types to group by an arbitrary sequence of keys.

---

### Implementation & Recursive Type Definition

```typescript
type PropertyKey = string | number | symbol;

/**
 * Recursive type to compute nested record structure based on the provided keys tuple.
 * e.g., GroupByResult<T, ['department', 'role']> => Record<T['department'], Record<T['role'], T[]>>
 */
export type GroupByResult<T, Keys extends readonly (keyof T)[]> = Keys extends [
  infer First extends keyof T,
  ...infer Rest extends readonly (keyof T)[]
]
  ? Record<
      T[First] extends PropertyKey ? T[First] : string,
      GroupByResult<T, Rest>
    >
  : T[];

/**
 * Groups an array of objects by an arbitrary sequence of keys.
 */
export function groupByMultipleKeys<
  T extends Record<PropertyKey, any>,
  const Keys extends readonly (keyof T)[]
>(array: readonly T[], keys: Keys): GroupByResult<T, Keys> {
  if (keys.length === 0) {
    return array as unknown as GroupByResult<T, Keys>;
  }

  const [currentKey, ...remainingKeys] = keys;
  const result: Record<PropertyKey, any> = {};

  for (const item of array) {
    const groupVal = item[currentKey];
    if (!result[groupVal]) {
      result[groupVal] = [];
    }
    result[groupVal].push(item);
  }

  // Recursively group deeper levels if more keys remain
  if (remainingKeys.length > 0) {
    for (const key of Object.keys(result)) {
      result[key] = groupByMultipleKeys(result[key], remainingKeys as any);
    }
  }

  return result as GroupByResult<T, Keys>;
}

```

---

### Usage Example

```typescript
const employees = [
  { id: 1, department: "Engineering", role: "Frontend", name: "Alice" },
  { id: 2, department: "Engineering", role: "Backend", name: "Bob" },
  { id: 3, department: "Engineering", role: "Frontend", name: "Charlie" },
  { id: 4, department: "HR", role: "Recruiter", name: "David" },
  { id: 5, department: "HR", role: "Recruiter", name: "Emma" },
] as const;

// Call with tuple of keys (const type parameter preserves exact tuple order)
const grouped = groupByMultipleKeys(employees, ["department", "role"]);

console.log(JSON.stringify(grouped, null, 2));

```

---

<details><summary>Show Output</summary>


```json
{
  "Engineering": {
    "Frontend": [
      { "id": 1, "department": "Engineering", "role": "Frontend", "name": "Alice" },
      { "id": 3, "department": "Engineering", "role": "Frontend", "name": "Charlie" }
    ],
    "Backend": [
      { "id": 2, "department": "Engineering", "role": "Backend", "name": "Bob" }
    ]
  },
  "HR": {
    "Recruiter": [
      { "id": 4, "department": "HR", "role": "Recruiter", "name": "David" },
      { "id": 5, "department": "HR", "role": "Recruiter", "name": "Emma" }
    ]
  }
}

```

---


</details>

### Type Inference Verification

TypeScript automatically infers the return type accurately with autocomplete and compile-time key checking:

```typescript
// Type of `grouped`:
// Record<"Engineering" | "HR", Record<"Frontend" | "Backend" | "Recruiter", typeof employees[number][]>>

grouped.Engineering.Frontend; // ✅ Fully typed as Employee[]
// @ts-expect-error
grouped.Engineering.InvalidRole; // ❌ Type error: Property 'InvalidRole' does not exist

```

Flatten Any Nested Object
Convert
{
  user: {
    profile: {
      name: "John"
    }
  }
}
into
{
  "user.profile.name": "John"
}
with proper TypeScript types.

Here is the fully type-safe implementation using TypeScript recursive template literal types and intersection mapping.

---

### Type Definition & Implementation

```typescript
// Helper to identify plain objects (and exclude primitives, functions, arrays, null, Date, etc.)
type IsPlainObject<T> = T extends object
  ? T extends Function | any[] | Date | RegExp | Set<any> | Map<any, any>
    ? false
    : true
  : false;

// Flattens nested keys into dot-separated paths mapped to their leaf values
type FlattenUnion<T, KeyPrefix extends string = ''> = {
  [K in keyof T & string]: IsPlainObject<T[K]> extends true
    ? FlattenUnion<T[K], KeyPrefix extends '' ? K : `${KeyPrefix}.${K}`>
    : { [P in KeyPrefix extends '' ? K : `${KeyPrefix}.${K}`]: T[K] };
}[keyof T & string];

// Converts union of single-property objects { 'a': 1 } | { 'b': 2 } into an intersection / single object { 'a': 1, 'b': 2 }
type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (
  k: infer I
) => void
  ? I
  : never;

// Prettify helper to collapse intersection types into a clean readable object type
type Id<T> = { [K in keyof T]: T[K] } & {};

export type FlattenObject<T> = Id<UnionToIntersection<FlattenUnion<T>>>;

/**
 * Recursively flattens a nested object into dot-notation paths.
 */
export function flattenObject<T extends Record<string, any>>(
  obj: T,
  prefix = ''
): FlattenObject<T> {
  const result: Record<string, any> = {};

  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}.${key}` : key;

    if (
      value !== null &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      !(value instanceof Date) &&
      !(value instanceof RegExp)
    ) {
      Object.assign(result, flattenObject(value, newKey));
    } else {
      result[newKey] = value;
    }
  }

  return result as FlattenObject<T>;
}

```

---

### Usage & Type Testing

```typescript
const input = {
  user: {
    profile: {
      name: "John",
      age: 30,
    },
    isActive: true,
  },
} as const;

const flattened = flattenObject(input);

console.log(flattened);
// Output:
// {
//   "user.profile.name": "John",
//   "user.profile.age": 30,
//   "user.isActive": true
// }

```

---

### Inferred Type Verification

TypeScript precisely infers the leaf types and keys:

```typescript
// Type of `flattened`:
// {
//   "user.profile.name": "John";
//   "user.profile.age": 30;
//   "user.isActive": true;
// }

const name = flattened['user.profile.name']; // string ("John")
const age = flattened['user.profile.age'];   // number (30)

// @ts-expect-error
flattened['user.invalid.path']; // ❌ Type error: Property does not exist

```

Using TypeScript, convert the above array into the following nested structure by country → city, preserving full type safety with generics and utility types.
const orders = [
 {
  id: 1,
  customer: "Alice",
  country: "USA",
  city: "New York",
  product: "Laptop",
  amount: 1200,
 },
 {
  id: 2,
  customer: "Bob",
  country: "USA",
  city: "Chicago",
  product: "Phone",
  amount: 800,
 },
 {
  id: 3,
  customer: "Charlie",
  country: "India",
  city: "Delhi",
  product: "Tablet",
  amount: 500,
 },
 {
  id: 4,
  customer: "David",
  country: "India",
  city: "Mumbai",
  product: "Monitor",
  amount: 300,
 },
 {
  id: 5,
  customer: "Emma",
  country: "USA",
  city: "New York",
  product: "Keyboard",
  amount: 100,
 },
];

Here is the fully type-safe, generic solution tailored for two-level grouping (`country` $\rightarrow$ `city`), complete with autocomplete and leaf-array inference.

---

### Type Definition & Implementation

```typescript
type PropertyKey = string | number | symbol;

/**
 * Computes a nested Record type: Record<T[K1], Record<T[K2], T[]>>
 */
export type GroupByTwoKeys<
  T,
  K1 extends keyof T,
  K2 extends keyof T
> = Record<
  T[K1] extends PropertyKey ? T[K1] : string,
  Record<
    T[K2] extends PropertyKey ? T[K2] : string,
    T[]
  >
>;

/**
 * Groups an array of objects by two specified keys into a two-level nested object.
 */
export function groupByTwoKeys<
  T extends Record<PropertyKey, any>,
  K1 extends keyof T,
  K2 extends keyof T
>(
  array: readonly T[],
  primaryKey: K1,
  secondaryKey: K2
): GroupByTwoKeys<T, K1, K2> {
  const result: Record<PropertyKey, Record<PropertyKey, T[]>> = {};

  for (const item of array) {
    const primaryVal = item[primaryKey];
    const secondaryVal = item[secondaryKey];

    if (!result[primaryVal]) {
      result[primaryVal] = {};
    }

    if (!result[primaryVal][secondaryVal]) {
      result[primaryVal][secondaryVal] = [];
    }

    result[primaryVal][secondaryVal].push(item);
  }

  return result as GroupByTwoKeys<T, K1, K2>;
}

```

---

### Usage with the `orders` Array

```typescript
const orders = [
  { id: 1, customer: "Alice", country: "USA", city: "New York", product: "Laptop", amount: 1200 },
  { id: 2, customer: "Bob", country: "USA", city: "Chicago", product: "Phone", amount: 800 },
  { id: 3, customer: "Charlie", country: "India", city: "Delhi", product: "Tablet", amount: 500 },
  { id: 4, customer: "David", country: "India", city: "Mumbai", product: "Monitor", amount: 300 },
  { id: 5, customer: "Emma", country: "USA", city: "New York", product: "Keyboard", amount: 100 },
] as const;

const groupedOrders = groupByTwoKeys(orders, "country", "city");

console.log(JSON.stringify(groupedOrders, null, 2));

```

---

<details><summary>Show Output</summary>


```json
{
  "USA": {
    "New York": [
      { "id": 1, "customer": "Alice", "country": "USA", "city": "New York", "product": "Laptop", "amount": 1200 },
      { "id": 5, "customer": "Emma", "country": "USA", "city": "New York", "product": "Keyboard", "amount": 100 }
    ],
    "Chicago": [
      { "id": 2, "customer": "Bob", "country": "USA", "city": "Chicago", "product": "Phone", "amount": 800 }
    ]
  },
  "India": {
    "Delhi": [
      { "id": 3, "customer": "Charlie", "country": "India", "city": "Delhi", "product": "Tablet", "amount": 500 }
    ],
    "Mumbai": [
      { "id": 4, "customer": "David", "country": "India", "city": "Mumbai", "product": "Monitor", "amount": 300 }
    ]
  }
}

```

---


</details>

### Inferred Type Verification

TypeScript extracts literal types when passing `as const`, giving strict autocompletion:

```typescript
// Type of `groupedOrders`:
// Record<"USA" | "India", Record<"New York" | "Chicago" | "Delhi" | "Mumbai", (typeof orders)[number][]>>

const nyOrders = groupedOrders.USA["New York"]; // ✅ (typeof orders)[number][]

// @ts-expect-error
groupedOrders.Germany; // ❌ Error: Property 'Germany' does not exist on type 'Record<"USA" | "India", ...>'

// @ts-expect-error
groupedOrders.USA.Tokyo; // ❌ Error: Property 'Tokyo' does not exist on type 'Record<"New York" | "Chicago" | "Delhi" | "Mumbai", ...>'

```

**6) Creating a `readonly` Property Inside an Interface**

Use the `readonly` modifier prefix before the property name. Once assigned during object initialization, the property cannot be reassigned:

```typescript
interface User {
  readonly id: string;
  name: string;
}

const user: User = { id: "usr_101", name: "Alice" };
user.name = "Bob";     // Allowed
user.id = "usr_102";   // ❌ Cannot assign to 'id' because it is a read-only property.

```

---

**7) Defining a Generic Interface**

Add type parameters inside angle brackets (`<T>`) after the interface name:

```typescript
interface ApiResponse<TData, TMeta = Record<string, any>> {
  status: number;
  message: string;
  data: TData;
  meta?: TMeta;
}

interface Product {
  id: number;
  title: string;
}

// Usage
const response: ApiResponse<Product[]> = {
  status: 200,
  message: "Success",
  data: [{ id: 1, title: "Desk Lamp" }],
};

```

---

**8) Key Differences: `interface` vs. `type**`

| Feature                 | `interface`                                                              | `type`                                                   |
| ----------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------- |
| **Declaration Merging** | **Supported** (Multiple declarations with the same name merge into one). | **Not supported** (Duplicate identifier error).          |
| **Primitives & Unions** | Cannot name primitive types or union types directly.                     | Can define unions (`type ID = string                     | number`), tuples, and primitives. |
| **Extension Syntax**    | Uses `extends` keyword (`interface B extends A`).                        | Uses intersection operator `&` (`type B = A & { ... }`). |
| **Computed Properties** | Limited in older versions, standard in modern TS.                        | Fully supported via mapped types (`[K in Keys]: ...`).   |
| **Primary Use Case**    | Object shapes, OOP contracts, public library APIs.                       | Unions, complex transforms, mapped types, utility types. |

---

**9) Creating a Type-Safe Reusable Utility Function Using Generics**

Use generic type parameters with constraints (`extends`) to infer and preserve exact types:

```typescript
/**
 * Plucks a specific property from every object in an array type-safely.
 */
function pluck<T, K extends keyof T>(array: readonly T[], key: K): T[K][] {
  return array.map((item) => item[key]);
}

const users = [
  { id: 1, name: "Alice", age: 30 },
  { id: 2, name: "Bob", age: 25 },
];

const names = pluck(users, "name"); // Type inferred as string[]
const ages = pluck(users, "age");   // Type inferred as number[]

// @ts-expect-error
pluck(users, "invalidKey");        // ❌ Error: Argument of type '"invalidKey"' is not assignable to parameter of type '"id" | "name" | "age"'.

```

---

**10) Call Stack vs. Web APIs vs. Callback Queue vs. Event Loop**

```
┌─────────────────────────────────────────────────────────────┐
│ 1. CALL STACK (Single-threaded execution)                   │
│    Executes synchronous code frames (LIFO)                  │
└──────────────────────────────┬──────────────────────────────┘
                               │ (Calls async API like setTimeout/fetch)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. WEB APIs (Browser / C++ threads)                         │
│    Handles timers, network I/O, DOM events concurrently     │
└──────────────────────────────┬──────────────────────────────┘
                               │ (Timer expires / request completes)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. TASK QUEUES (FIFO)                                       │
│    • Microtask Queue: Promises (.then), MutationObserver    │
│    • Macrotask / Callback Queue: setTimeout, setInterval, UI│
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. EVENT LOOP                                               │
│    Continuously checks if the Call Stack is empty.          │
│    Flushes ALL Microtasks -> Flushes ONE Macrotask -> Paint │
└─────────────────────────────────────────────────────────────┘

```

* **Call Stack:** The LIFO (Last In, First Out) stack provided by the JS engine (like V8) where current execution contexts run synchronously.
* **Web APIs:** Browser-provided background threads (DOM, `fetch`, `setTimeout`, indexedDB) that execute tasks outside the single JS thread.
* **Callback / Task Queue:** The FIFO (First In, First Out) holding areas where completed Web API callbacks wait to run.
* **Microtask Queue:** Highest priority (Promises, `queueMicrotask`). Emptied completely after every stack execution.
* **Macrotask Queue:** Lower priority (`setTimeout`, `setInterval`, I/O).

* **Event Loop:** The coordination mechanism that continuously checks if the Call Stack is empty. Once empty, it drains all microtasks, executes the next available macrotask, and allows the browser to paint.
