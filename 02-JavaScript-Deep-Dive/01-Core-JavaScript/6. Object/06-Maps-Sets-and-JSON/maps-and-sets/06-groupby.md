# Quick Comparison: Object.groupBy vs. Map.groupBy vs. reduce

`Object.groupBy()` and `Map.groupBy()` (standardized in ES2024) replace verbose `Array.prototype.reduce()` boilerplate with single-pass, readable grouping operations. Both accept an iterable and a callback `(element, index) => groupKey`, returning a grouped collection of arrays.

### Quick Comparison: `Object.groupBy` vs. `Map.groupBy` vs. `reduce`

| Feature                 | `Object.groupBy(items, cb)`                                  | `Map.groupBy(items, cb)`                                       | `Array.prototype.reduce()`                                 |
| ----------------------- | ------------------------------------------------------------ | -------------------------------------------------------------- | ---------------------------------------------------------- |
| **Return Type**         | Null-prototype plain object (`Object.create(null)`)          | Standard `Map<K, T[]>` instance                                | Any custom accumulator shape                               |
| **Allowed Keys**        | `string` or `symbol` (other types coerced to string)         | **Any value** (objects, booleans, numbers, `NaN`, `undefined`) | `string` / `symbol` (for objects) or any (for `Map`)       |
| **Prototype Pollution** | Safe (`null` prototype—keys like `'toString'` won't collide) | Safe (`Map` keys never collide with prototype properties)      | Unsafe unless initialized with `Object.create(null)`       |
| **JSON Serialization**  | Works directly with `JSON.stringify()`                       | Requires conversion (`Object.fromEntries(map)`)                | Works directly if returning a plain object                 |
| **Aggregations**        | Only groups items into arrays (`T[]`)                        | Only groups items into arrays (`T[]`)                          | Can compute sums, counts, or nested structures in one pass |

---

### 1. `Object.groupBy()`: Grouping by String or Categorical Keys

Use `Object.groupBy()` when your keys are strings (or values safely coerced to strings) and you want a lightweight object ready for JSON serialization or property lookup.

```javascript
const orders = [
  { id: 'ord_1', status: 'shipped', total: 120 },
  { id: 'ord_2', status: 'pending', total: 45 },
  { id: 'ord_3', status: 'shipped', total: 80 },
  { id: 'ord_4', status: 'cancelled', total: 30 },
];

// Group by an existing string property
const byStatus = Object.groupBy(orders, (order) => order.status);

/* Result (null-prototype object):
{
  shipped: [
    { id: 'ord_1', status: 'shipped', total: 120 },
    { id: 'ord_3', status: 'shipped', total: 80 }
  ],
  pending: [{ id: 'ord_2', status: 'pending', total: 45 }],
  cancelled: [{ id: 'ord_4', status: 'cancelled', total: 30 }]
}
*/

// Group by a derived bucket
const byTier = Object.groupBy(orders, ({ total }) =>
  total >= 100 ? 'highValue' : 'standard'
);

```

**Why the `null` prototype matters:**
Because `Object.groupBy()` returns an object with `null` as its prototype, grouping user-supplied strings like `"constructor"` or `"toString"` will never accidentally collide with `Object.prototype` properties. However, calling `byStatus.hasOwnProperty(...)` directly will throw a `TypeError`—use `Object.hasOwn(byStatus, 'shipped')` instead.

---

### 2. `Map.groupBy()`: Grouping by Non-String or Object Keys

Use `Map.groupBy()` when you want to preserve key types (numbers, booleans, `null`/`undefined`) or group items by **object reference** without serializing keys into strings.

```javascript
const highPriority = { level: 1, label: 'Urgent' };
const lowPriority = { level: 2, label: 'Backlog' };

const tasks = [
  { title: 'Fix auth outage', priority: highPriority },
  { title: 'Update README', priority: lowPriority },
  { title: 'Patch memory leak', priority: highPriority },
];

// Group directly by object reference
const tasksByPriority = Map.groupBy(tasks, (task) => task.priority);

tasksByPriority.get(highPriority);
// [{ title: 'Fix auth outage', ... }, { title: 'Patch memory leak', ... }]

// Preserve primitive key types (booleans stay booleans, not "true"/"false")
const numbers = [10, 15, 22, 33, 40];
const byParity = Map.groupBy(numbers, (n) => (n % 2 === 0 ? 'even' : 'odd'));

```

---

### 3. Comparing Directly Against `Array.prototype.reduce()`

#### Before (`reduce`)

With `reduce()`, you must initialize the accumulator, check if each key exists, initialize empty arrays, mutate or spread arrays, and return the accumulator on every iteration:

```javascript
// Verbose and easy to accidentally trigger O(n²) copies if using spread syntax
const groupedWithReduce = orders.reduce((acc, order) => {
  const key = order.status;
  if (!acc[key]) {
    acc[key] = [];
  }
  acc[key].push(order);
  return acc;
}, Object.create(null));

```

#### After (`Object.groupBy`)

```javascript
const groupedCleanly = Object.groupBy(orders, ({ status }) => status);

```

#### When to Still Use `reduce()`

`Object.groupBy()` and `Map.groupBy()` always produce arrays of the original items (`Record<K, T[]>` or `Map<K, T[]>`). Stick with `reduce()` (or a `for...of` loop) when you want to **aggregate while grouping** in a single pass without creating intermediate arrays:

```javascript
// Calculating total revenue per status directly without storing item arrays
const revenueByStatus = orders.reduce((acc, { status, total }) => {
  acc[status] = (acc[status] ?? 0) + total;
  return acc;
}, Object.create(null));
// { shipped: 200, pending: 45, cancelled: 30 }

```

### TypeScript Note

In TypeScript (`"lib": ["ES2024"]` or `"ESNext"`), `Object.groupBy()` types every property as `T[] | undefined` (`Partial<Record<K, T[]>>`) because TypeScript cannot know at compile time which keys exist in the runtime array. Always handle potential `undefined` buckets with optional chaining (`byStatus.shipped?.length ?? 0`).
