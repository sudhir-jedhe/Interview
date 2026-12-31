# Side-by-Side Comparison

JavaScript provides three built-in mechanisms for preserving multiple errors without losing stack traces or original root causes. While they look similar on the surface, each models a distinct failure topology: **sequential/cascading cleanup**, **parallel/concurrent rejection**, and **layered abstraction wrapping**.

---

### 1. Side-by-Side Comparison

| Dimension                  | `Error.cause` (ES2022)                                                          | `AggregateError` (ES2021)                                                        | `SuppressedError` (ES2025 / ES2026)                                                      |
| -------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Failure Topology**       | **Vertical / Layered** (Low-level error wrapped by a higher-level domain error) | **Horizontal / Parallel** (Multiple independent operations failing concurrently) | **LIFO Cleanup / Cascading** (Primary operation fails, then cleanup/disposer also fails) |
| **Primary Producer**       | Manual (`new Error(msg, { cause })`) in `catch` blocks & `Result` mappers       | `Promise.any()` (when all promises reject) or batch validation libraries         | `using` / `await using` & `DisposableStack` when both body and disposer throw            |
| **Error Storage Property** | `err.cause` (`unknown`)                                                         | `err.errors` (`any[]` flat array)                                                | `err.error` (latest disposal error) + `err.suppressed` (prior error)                     |
| **Structure Shape**        | Singly-linked chain (`A -> cause: B -> cause: C`)                               | Flat array of sibling errors (`[E1, E2, E3]`)                                    | Nested linked chain (`Disposer2 -> suppressed: Disposer1 -> suppressed: BodyErr`)        |
| **Standard Inheritance**   | Property on `Error.prototype` (works on `TypeError`, custom `Error` subclasses) | Subclass of `Error` (`err instanceof AggregateError`)                            | Subclass of `Error` (`err instanceof SuppressedError`)                                   |

---

### 2. When Each Mechanism Is Produced

#### A. `Error.cause` — Translating Low-Level Faults Across Architectural Layers

Use `Error.cause` when catching an infrastructure error (network timeout, SQL constraint violation, JSON parse failure) and re-throwing a domain-specific error without discarding the original stack trace:

```typescript
class RepositoryError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'RepositoryError';
  }
}

async function getUserById(id: string) {
  try {
    const res = await fetch(`/api/users/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status} from upstream`);
    return await res.json();
  } catch (err) {
    // Wraps low-level fetch/parse failure while preserving `err` in `.cause`
    throw new RepositoryError(`Failed to load user ${id}`, { cause: err });
  }
}

```

#### B. `AggregateError` — Multiple Concurrent or Sibling Failures

Produced automatically by **`Promise.any()`** when every input promise rejects, or constructed manually when running parallel tasks / multi-field form validations where you want all failures reported together rather than failing fast on the first one:

```typescript
const mirrors = [
  'https://cdn1.example.com/bundle.js',
  'https://cdn2.example.com/bundle.js',
];

try {
  // Rejects with AggregateError ONLY if all mirrors fail
  const response = await Promise.any(mirrors.map((url) => fetch(url)));
} catch (err) {
  if (err instanceof AggregateError) {
    // err.errors contains every individual rejection reason in input order
    console.error(`All ${err.errors.length} mirrors failed:`, err.errors);
  }
}

```

#### C. `SuppressedError` — Cleanup Failure Colliding with an Active Exception

Produced automatically by **`using`**, **`await using`**, **`DisposableStack`**, and **`AsyncDisposableStack`** when a block exits with an exception *and* one or more `[Symbol.dispose]()` / `[Symbol.asyncDispose]()` methods also throw during LIFO teardown:

```typescript
function executeTransaction() {
  using conn = {
    [Symbol.dispose]() {
      throw new Error('Socket close failed'); // Secondary cleanup failure
    },
  };

  throw new Error('SQL syntax error'); // Primary body failure
}

try {
  executeTransaction();
} catch (err) {
  if (err instanceof SuppressedError) {
    console.log(err.error.message);      // "Socket close failed" (the interrupting error)
    console.log(err.suppressed.message); // "SQL syntax error" (the original suppressed error)
  }
}

```

---

### 3. Unified Recursive Error Inspector (Node.js / Browser Telemetry)

Because real-world applications can combine all three (e.g., a `RepositoryError` whose `.cause` is an `AggregateError` containing a `SuppressedError`), production loggers need a unified traversal utility to flatten the full error tree without hitting circular references:

```typescript
interface FlattenedError {
  depth: number;
  relation: 'root' | 'cause' | 'aggregate-item' | 'suppressed' | 'disposal-error';
  name: string;
  message: string;
  stack?: string;
}

export function flattenErrorTree(
  rootError: unknown,
  seen = new WeakSet<object>(),
  depth = 0,
  relation: FlattenedError['relation'] = 'root'
): FlattenedError[] {
  if (typeof rootError !== 'object' || rootError === null) {
    return [{ depth, relation, name: 'NonErrorValue', message: String(rootError) }];
  }

  // Guard against circular .cause chains
  if (seen.has(rootError)) {
    return [{ depth, relation, name: 'CircularErrorRef', message: '[Circular Reference]' }];
  }
  seen.add(rootError);

  const err = rootError as Error & {
    cause?: unknown;
    errors?: unknown[];
    error?: unknown;
    suppressed?: unknown;
  };

  const results: FlattenedError[] = [
    {
      depth,
      relation,
      name: err.name ?? 'Error',
      message: err.message ?? String(rootError),
      stack: err.stack,
    },
  ];

  // 1. Inspect SuppressedError branches (Explicit Resource Management)
  if (err instanceof SuppressedError) {
    results.push(...flattenErrorTree(err.error, seen, depth + 1, 'disposal-error'));
    results.push(...flattenErrorTree(err.suppressed, seen, depth + 1, 'suppressed'));
  }

  // 2. Inspect AggregateError sibling branches (Promise.any / batch errors)
  if (err instanceof AggregateError && Array.isArray(err.errors)) {
    for (const subErr of err.errors) {
      results.push(...flattenErrorTree(subErr, seen, depth + 1, 'aggregate-item'));
    }
  }

  // 3. Walk Error.cause chain
  if ('cause' in err && err.cause !== undefined) {
    results.push(...flattenErrorTree(err.cause, seen, depth + 1, 'cause'));
  }

  return results;
}

```

*(Note: Node.js's built-in `util.inspect(err)` and Chrome DevTools automatically traverse `.cause`, `AggregateError.errors`, and `SuppressedError.error`/`.suppressed` when printing to stdout/console, whereas `JSON.stringify(err)` still serializes `{}` unless you map non-enumerable `message`/`stack`/`cause` fields explicitly.)*
