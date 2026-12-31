# Explanation of the Code

### Explanation of the Code

In both versions of the `sum` function, we're using **nested functions** to create a **curried function**. Each of these inner functions "remembers" the values of the variables from their outer scopes, which is an example of how **closures** work in JavaScript.

#### Key Concepts

1. **Closure**: A closure is a function that "remembers" its lexical environment, even when the function is executed outside of that environment.
2. **Currying**: This is a technique in functional programming where a function returns another function to take one argument at a time until all arguments are provided.

Let's break down both versions of the code:

### Version 1: Chained Function Calls (Implicit Execution)

```javascript
// global scope
const e = 10;
function sum(a) {
  return function (b) {
    return function (c) {
      // outer functions scope
      return function (d) {
        // local scope
        return a + b + c + d + e;
      };
    };
  };
}

console.log(sum(1)(2)(3)(4)); // 20
```

1. **Global Scope**:
   - A constant `e` is defined globally with the value `10`.

2. **sum Function**:
   - The `sum` function takes an argument `a` and returns another function that takes an argument `b`. This pattern continues, returning functions that each take one more argument (`c`, `d`, etc.).
   - The final returned function adds the values of `a`, `b`, `c`, `d`, and `e` together and returns the result.

3. **Flow**:
   - The function call `sum(1)(2)(3)(4)` is equivalent to:
     - `sum(1)` returns a function that takes `b`.
     - `sum(1)(2)` returns a function that takes `c`.
     - `sum(1)(2)(3)` returns a function that takes `d`.
     - `sum(1)(2)(3)(4)` computes `1 + 2 + 3 + 4 + 10`, which equals `20`.

4. **Output**:
   - `console.log(sum(1)(2)(3)(4));` prints `20`.

### Version 2: Step-by-step Function Calls (Explicit Execution)

```javascript
// global scope
function sum(a) {
  return function sum2(b) {
    return function sum3(c) {
      // outer functions scope
      return function sum4(d) {
        // local scope
        return a + b + c + d + e;
      };
    };
  };
}

const sum2 = sum(1);
const sum3 = sum2(2);
const sum4 = sum3(3);
const result = sum4(4);
console.log(result); // 20
```

1. **Global Scope**:
   - `e` is assumed to be globally defined as `10`, though it's missing in the given code snippet. If `e` is not defined globally, this would result in a `ReferenceError` at runtime. Let's assume `e` exists globally as `10`.

2. **sum Function**:
   - The `sum` function is very similar to the first version, but the function calls are made explicitly step by step.
   - Each call (`sum(1)`, `sum2(2)`, `sum3(3)`, and `sum4(4)`) returns a new function, and the final result is computed when the last function (`sum4`) is called with `4`.

3. **Flow**:
   - `const sum2 = sum(1);` calls `sum` with `a = 1`, returning a function `sum2` that expects `b`.
   - `const sum3 = sum2(2);` calls the returned function from `sum2` with `b = 2`, returning another function `sum3` that expects `c`.
   - `const sum4 = sum3(3);` calls the returned function from `sum3` with `c = 3`, returning another function `sum4` that expects `d`.
   - `const result = sum4(4);` calls the returned function from `sum4` with `d = 4`, computing `1 + 2 + 3 + 4 + 10`, which equals `20`.

4. **Output**:
   - `console.log(result);` prints `20`.

### Key Points

1. **Function Currying**:
   - Both versions of the code use currying, which means each function returns another function that takes a single argument until all arguments are provided.

2. **Closures**:
   - Each inner function retains access to variables from its outer functions, including the argument values (`a`, `b`, `c`, etc.) and any global variables (`e` in this case).

3. **Both Methods**:
   - Both methods eventually lead to the same result (`20`), but the first method uses an implicit chain of function calls, while the second method calls each function explicitly and stores intermediate results in variables (`sum2`, `sum3`, `sum4`).

### Output of Both Examples

```text
20
20
```

**Method chaining** in JavaScript is a pattern where multiple methods are called sequentially on the same object in a single statement (`obj.stepOne().stepTwo().stepThree()`). It works whenever each method returns either **`this`** (mutating/fluent builder style) or a **new instance/value** of a compatible type (immutable/functional pipeline style).

---

### 1. Fluent Builder Pattern (Returning `this`)

Classic OOP chaining works by returning `this` from every mutating method, terminating with a finalizer method (like `.build()` or `.execute()`).

```typescript
class QueryBuilder<T extends Record<string, unknown>> {
  private tableName: string;
  private conditions: string[] = [];
  private limitCount?: number;

  constructor(tableName: string) {
    this.tableName = tableName;
  }

  where(clause: string): this {
    this.conditions.push(clause);
    return this; // Enables chaining on subclasses too via polymorphic `this`
  }

  limit(count: number): this {
    this.limitCount = count;
    return this;
  }

  build(): string {
    const whereSql = this.conditions.length ? ` WHERE ${this.conditions.join(' AND ')}` : '';
    const limitSql = this.limitCount !== undefined ? ` LIMIT ${this.limitCount}` : '';
    return `SELECT * FROM ${this.tableName}${whereSql}${limitSql};`;
  }
}

const sql = new QueryBuilder('users')
  .where('active = true')
  .where('role = "admin"')
  .limit(10)
  .build();
// "SELECT * FROM users WHERE active = true AND role = "admin" LIMIT 10;"

```

*(TypeScript tip: Returning `: this` instead of `: QueryBuilder<T>` is **polymorphic `this` typing**—if another class extends `QueryBuilder`, inherited methods still return the subclass type rather than breaking the chain.)*

---

### 2. Closure / Factory Chaining (No `class` or `this`)

You can implement chaining using closures by returning the public API object from every method—eliminating `this`-binding issues if a method is detached.

```typescript
function createCalculator(initial = 0) {
  let total = initial;

  const api = {
    add(n: number) {
      total += n;
      return api;
    },
    multiply(n: number) {
      total *= n;
      return api;
    },
    value() {
      return total;
    },
  };

  return api;
}

const result = createCalculator(5).add(3).multiply(4).value(); // 32

```

---

### 3. Immutable Data Pipeline Chaining (Returning New Values)

Built-in JavaScript APIs (`Array`, `Promise`, `String`, `Iterator` helpers) achieve chaining by returning a **brand-new instance** on every step rather than mutating `this`.

```typescript
interface Order {
  id: string;
  status: 'paid' | 'pending';
  amount: number;
}

const orders: Order[] = [
  { id: '1', status: 'paid', amount: 120 },
  { id: '2', status: 'pending', amount: 80 },
  { id: '3', status: 'paid', amount: 250 },
];

// Each step returns a fresh Array (or ES2025 lazy Iterator via .values())
const highValuePaidIds = orders
  .values()                              // Lazy iterator (avoids intermediate arrays)
  .filter((o) => o.status === 'paid')
  .filter((o) => o.amount > 100)
  .map((o) => o.id)
  .toArray();                            // ['1', '3']

```

---

### 4. Other "Chaining" Mechanisms in Modern JS

- **Optional Chaining (`?.`):** Short-circuits property/method/index access to `undefined` when an intermediate reference is `null` or `undefined` (`user?.profile?.getAvatar?.()`).
- **Promise Chaining (`.then().catch().finally()`):** Each `.then()` wraps its return value in a new `Promise`, allowing flat sequential async flows without nested callbacks.
- **Async / Queue Chaining:** Queuing asynchronous tasks inside a builder so `.stepA().stepB().run()` executes promises sequentially when `.run()` is awaited.

---

### Quick Trade-Off Guide

| Chaining Style               | State Behavior                      | Best Use Case                                        | Watch-Out                                                           |
| ---------------------------- | ----------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| **Mutable (`return this`)**  | Mutates internal fields in place    | SQL/HTTP request builders, DOM/canvas APIs           | Reusing a partially built chain mutates shared state unless cloned  |
| **Immutable (new instance)** | Leaves original untouched           | Data transformations, state reducers, lazy iterators | Eager array chains allocate intermediate arrays on large datasets   |
| **Async / Deferred Queue**   | Records tasks, executes on `.run()` | Animation timelines, test runners, batch pipelines   | Forgetting the terminal `.run()` / `await` silently skips execution |

**Function currying** is a functional programming technique where a function that takes multiple arguments is transformed into a sequence of nested unary (single-argument) functions: `f(a, b, c)` becomes `f(a)(b)(c)`.

It relies directly on **first-class functions** and **closures**: each intermediate function captures its argument in its lexical scope and returns the next function until all expected arguments are supplied.

---

### 1. Manual Currying vs. Partial Application

- **Currying** strictly decomposes an $N$-argument function into $N$ single-argument calls (`fn(a)(b)(c)`).
- **Partial Application** fixes *some* number of arguments upfront and returns a function taking the remaining arguments (`fn(a, b)(c)` or `fn(a)(b, c)`).

```typescript
// Standard multi-argument function
const buildUrl = (protocol: string, domain: string, path: string) =>
  `${protocol}://${domain}/${path}`;

// Curried version (nested arrow functions)
const curriedBuildUrl =
  (protocol: string) =>
  (domain: string) =>
  (path: string): string =>
    `${protocol}://${domain}/${path}`;

// Specializing step-by-step via closures
const httpsUrl = curriedBuildUrl('https');
const apiUrl = httpsUrl('api.example.com');

console.log(apiUrl('v1/users')); // "https://api.example.com/v1/users"
console.log(apiUrl('v1/posts')); // "https://api.example.com/v1/posts"

```

---

### 2. Generic `curry()` Utility in TypeScript

In real-world utilities (like Lodash/Ramda), `curry` allows calling the wrapped function either one argument at a time *or* in batches until `fn.length` (the function's declared arity) is satisfied.

```typescript
type Curried<Args extends unknown[], Return> = Args extends [infer First, ...infer Rest]
  ? (arg: First) => Curried<Rest, Return>
  : Return;

function curry<Args extends unknown[], Return>(
  fn: (...args: Args) => Return
): Curried<Args, Return> {
  return function curried(...args: unknown[]): unknown {
    if (args.length >= fn.length) {
      return fn(...(args as Args));
    }
    return (...nextArgs: unknown[]) => curried(...args, ...nextArgs);
  } as Curried<Args, Return>;
}

// --- Usage with full TypeScript inference ---
const calculateTotal = (taxRate: number, discount: number, price: number) =>
  price * (1 - discount) * (1 + taxRate);

const curriedTotal = curry(calculateTotal);

const withGst = curriedTotal(0.18);          // (discount: number) => (price: number) => number
const withGstAndPromo = withGst(0.10);       // (price: number) => number

console.log(withGstAndPromo(1000));          // 1062
console.log(curriedTotal(0.18)(0.10)(1000)); // 1062

```

*(Note: Because `fn.length` only counts parameters before the first default parameter or `...rest` parameter, generic `curry()` works best on functions with fixed positional parameters.)*

---

### 3. Practical Real-World Use Cases

#### A. Reusable Event Handlers in React

Instead of creating inline arrow functions inside `.map()` loops—or writing separate handlers per field—currying binds the field key cleanly:

```tsx
function RegistrationForm() {
  const [form, setForm] = useState({ name: '', email: '' });

  // Curried change handler: (field) => (event) => void
  const handleFieldChange =
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  return (
    <form>
      <input value={form.name} onChange={handleFieldChange('name')} />
      <input value={form.email} onChange={handleFieldChange('email')} />
    </form>
  );
}

```

#### B. Configurable Express / API Middleware

Currying lets you configure policies (roles, rate limits, schemas) at route definition time while deferring `(req, res, next)` until request execution:

```typescript
const requireRole =
  (allowedRole: 'admin' | 'editor') =>
  (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== allowedRole) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };

app.delete('/api/users/:id', requireRole('admin'), deleteUserController);

```

#### C. Point-Free Array Pipelines

Unary functions slot directly into `.map()`, `.filter()`, and `pipe()` without wrapper callbacks:

```typescript
const hasMinAmount = (min: number) => (order: { amount: number }) => order.amount >= min;
const multiplyBy = (factor: number) => (n: number) => n * factor;

const orders = [{ amount: 50 }, { amount: 250 }, { amount: 400 }];

const scaled = orders
  .filter(hasMinAmount(100))
  .map((o) => o.amount)
  .map(multiplyBy(1.18)); // [295, 472]

```

---

### 4. Classic Interview Question: Infinite Currying (`sum(1)(2)(3)()`)

When an interviewer asks for infinite currying that terminates on an empty call `()` or coerces to a primitive value:

```typescript
function sum(a: number) {
  let currentTotal = a;

  function next(b?: number): any {
    if (b === undefined) {
      return currentTotal;
    }
    currentTotal += b;
    return next;
  }

  // Optional: allows implicit numeric coercion (+sum(1)(2)(3) === 6) without trailing ()
  next[Symbol.toPrimitive] = () => currentTotal;

  return next;
}

console.log(sum(1)(2)(3)(4)()); // 10
console.log(+sum(1)(2)(3)(4));  // 10

```

Implementing `curry()` with **placeholder support** (`curry._`) requires two coordinated layers:

1. **Runtime argument merging:** Scanning accumulated arguments from left to right and filling each `PLACEHOLDER` slot with incoming arguments before appending any remaining arguments.
2. **Type-level tuple manipulation:** Recursively zipping the expected parameter tuple against the passed argument tuple so TypeScript knows which positional types remain unfilled.

---

### Complete TypeScript Implementation

```typescript
// Unique symbol guarantees no user argument can ever collide with the placeholder
const PLACEHOLDER = Symbol('curry.placeholder');
type Placeholder = typeof PLACEHOLDER;

/**
 * Computes the remaining parameter tuple after applying `Applied` arguments
 * (including `Placeholder` slots) to `Expected`.
 */
type RemainingArgs<
  Expected extends unknown[],
  Applied extends unknown[]
> = Expected extends [infer EFirst, ...infer ERest]
  ? Applied extends [infer AFirst, ...infer ARest]
    ? AFirst extends Placeholder
      ? [EFirst, ...RemainingArgs<ERest, ARest>] // Slot skipped: keep EFirst in remaining args
      : RemainingArgs<ERest, ARest>              // Slot filled: drop EFirst
    : Expected                                   // No more applied args: return rest of Expected
  : [];

/**
 * Generates valid argument prefixes so callers can pass 1..N arguments
 * (or placeholders) in a single call.
 */
type ValidCallArgs<Expected extends unknown[]> = Expected extends [
  infer First,
  ...infer Rest
]
  ?
      | [First | Placeholder]
      | [First | Placeholder, ...ValidCallArgs<Rest>]
  : [];

/**
 * Recursive curried function signature.
 * Resolves to `Return` once `RemainingArgs` becomes empty (`[]`).
 */
type CurriedWithPlaceholders<Expected extends unknown[], Return> = <
  Applied extends ValidCallArgs<Expected>
>(
  ...args: Applied
) => RemainingArgs<Expected, Applied> extends []
  ? Return
  : CurriedWithPlaceholders<RemainingArgs<Expected, Applied>, Return>;

/**
 * Merges previously accumulated arguments with newly passed arguments,
 * replacing `PLACEHOLDER` slots left-to-right.
 */
function mergeArgs(prevArgs: unknown[], nextArgs: unknown[]): unknown[] {
  const merged: unknown[] = [];
  let nextIdx = 0;

  for (const prev of prevArgs) {
    if (prev === PLACEHOLDER && nextIdx < nextArgs.length) {
      merged.push(nextArgs[nextIdx++]);
    } else {
      merged.push(prev);
    }
  }

  // Append any remaining incoming arguments after all prior slots are processed
  while (nextIdx < nextArgs.length) {
    merged.push(nextArgs[nextIdx++]);
  }

  return merged;
}

export function curry<Args extends unknown[], Return>(
  fn: (...args: Args) => Return
): CurriedWithPlaceholders<Args, Return> & { _: Placeholder } {
  function curried(...applied: unknown[]): unknown {
    // Check if we have enough total arguments AND none of the required slots are still placeholders
    const hasEnoughArgs = applied.length >= fn.length;
    const hasNoPlaceholders = !applied.slice(0, fn.length).includes(PLACEHOLDER);

    if (hasEnoughArgs && hasNoPlaceholders) {
      return fn(...(applied as Args));
    }

    return (...nextArgs: unknown[]) => {
      const combined = mergeArgs(applied, nextArgs);
      return curried(...combined);
    };
  }

  return Object.assign(curried, { _: PLACEHOLDER }) as CurriedWithPlaceholders<
    Args,
    Return
  > & { _: Placeholder };
}

export const _ = PLACEHOLDER;

```

---

### Real-World Usage & Type Inference Verification

Notice how TypeScript narrows the remaining parameter types accurately regardless of which positions were skipped:

```typescript
const formatLog = (level: 'INFO' | 'WARN' | 'ERROR', timestamp: number, message: string): string =>
  `[${level}] (${timestamp}) ${message}`;

const curriedLog = curry(formatLog);
const { _ } = curriedLog;

// 1. Skip `level` (pos 0) and `timestamp` (pos 1), supply `message` (pos 2) first:
const logDiskFull = curriedLog(_, _, 'Disk capacity at 95%');
// Type of `logDiskFull`:
// <Applied extends ValidCallArgs<[level: 'INFO' | 'WARN' | 'ERROR', timestamp: number]>>(...)

// 2. Skip `level` (pos 0) again, fill `timestamp` (pos 1):
const logDiskFullAtTime = logDiskFull(_, 1731740000);
// Type of `logDiskFullAtTime`:
// <Applied extends ValidCallArgs<[level: 'INFO' | 'WARN' | 'ERROR']>>(...)

// 3. Fill the final remaining slot (`level`):
const result = logDiskFullAtTime('ERROR');
// result: "[ERROR] (1731740000) Disk capacity at 95%"

```

---

### Key Design Mechanics & Edge Cases

- **Why `Symbol()` Is Essential for `PLACEHOLDER`:** Using a string token like `'_'` fails if a user ever passes the literal string `'_'` as a real argument. A private `Symbol('curry.placeholder')` guarantees referential uniqueness at runtime and distinct nominal typing (`unique symbol`) at compile time.
- **Slicing `applied.slice(0, fn.length)`:** If a caller passes extra trailing arguments beyond `fn.length` (e.g., `curriedFn(1, 2, 3, _)` for a 3-argument function), slicing to `fn.length` prevents a trailing placeholder in position 4 from blocking execution when positions 0–2 are already concrete values.
- **Nested Placeholder Chaining:** Because `mergeArgs` preserves any `PLACEHOLDER` that didn't have a matching argument in `nextArgs` (`if (prev === PLACEHOLDER && nextIdx < nextArgs.length)`), skipping the same slot across multiple calls (`fn(_, _)(_, 2)(1)`) resolves cleanly in order.
- **Arity Limitation (`fn.length`):** Just like standard auto-currying, `fn.length` only counts parameters before the first default parameter or `...rest` parameter. For functions with optional/default parameters, explicitly pass a wrapper with fixed arity or pass an explicit arity argument (`curryN(3, fn)`).
