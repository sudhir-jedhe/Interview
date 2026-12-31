# GreatFrontEnd 371 Solutions — Batch 3 (Questions 41–60)

This file covers questions **41 to 60** with their title, question description, input/output examples, and JavaScript implementations.

## 41. Test Runner III

**Meta:** Premium · JS functions · Medium

### Question Description

Extend the test runner with inherited `beforeEach` and `afterEach` setup and cleanup hooks across nested `describe` suites.

### Input / Output

* **Input:** `describe('Suite', () => { beforeEach(fn); afterEach(fn); it('test', fn); })`

* **Output:** Array of `{ name, status, error? }` with hooks executed in outer-to-inner (`beforeEach`) and inner-to-outer (`afterEach`) order.

### Solution (JS)

```javascript
export function createTestRunnerIII() {
  const specs = [];
  const suiteStack = [];

  function describe(name, fn) {
    const suite = { name, beforeEach: [], afterEach: [] };
    suiteStack.push(suite);
    fn();
    suiteStack.pop();
  }

  function beforeEach(fn) {
    if (suiteStack.length) suiteStack[suiteStack.length - 1].beforeEach.push(fn);
  }

  function afterEach(fn) {
    if (suiteStack.length) suiteStack[suiteStack.length - 1].afterEach.push(fn);
  }

  function it(name, fn) {
    const fullName = [...suiteStack.map((s) => s.name), name].join(' ');
    const befores = suiteStack.flatMap((s) => s.beforeEach);
    const afters = [...suiteStack].reverse().flatMap((s) => s.afterEach);
    specs.push({ name: fullName, fn, befores, afters });
  }

  function run() {
    return specs.map((spec) => {
      let status = 'passed';
      let error;
      try {
        for (const h of spec.befores) h();
        spec.fn();
      } catch (err) {
        status = 'failed';
        error = err;
      } finally {
        for (const h of spec.afters) h();
      }
      return error ? { name: spec.name, status, error } : { name: spec.name, status };
    });
  }

  return { describe, beforeEach, afterEach, it, run };
}
```

## 42. Test Runner IV

**Meta:** Premium · JS functions · Hard

### Question Description

Extend the test runner to support `async` specs and `async` `beforeEach` / `afterEach` hooks, executing specs sequentially and awaiting each hook.

### Input / Output

* **Input:** `await runner.run()`

* **Output:** `Promise<Array<{ name, status, error? }>>`

### Solution (JS)

```javascript
export function createTestRunnerIV() {
  const specs = [];
  const suiteStack = [];

  function describe(name, fn) {
    suiteStack.push({ name, beforeEach: [], afterEach: [] });
    fn();
    suiteStack.pop();
  }

  function beforeEach(fn) {
    if (suiteStack.length) suiteStack[suiteStack.length - 1].beforeEach.push(fn);
  }

  function afterEach(fn) {
    if (suiteStack.length) suiteStack[suiteStack.length - 1].afterEach.push(fn);
  }

  function it(name, fn) {
    const fullName = [...suiteStack.map((s) => s.name), name].join(' ');
    const befores = suiteStack.flatMap((s) => s.beforeEach);
    const afters = [...suiteStack].reverse().flatMap((s) => s.afterEach);
    specs.push({ name: fullName, fn, befores, afters });
  }

  async function run() {
    const results = [];
    for (const spec of specs) {
      let status = 'passed';
      let error;
      try {
        for (const h of spec.befores) await h();
        await spec.fn();
      } catch (err) {
        status = 'failed';
        error = err;
      } finally {
        for (const h of spec.afters) await h();
      }
      results.push(error ? { name: spec.name, status, error } : { name: spec.name, status });
    }
    return results;
  }

  return { describe, beforeEach, afterEach, it, run };
}
```

## 43. Spreadsheet

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a `Spreadsheet` class supporting numeric cells and simple addition formulas referencing other cells (e.g., `'=A1+B1'`).

### Input / Output

* **Input:** `sheet.setCell('A1', 5)`, `sheet.setCell('B1', 10)`, `sheet.setCell('C1', '=A1+B1')`

* **Output:** `sheet.getCell('C1')` → `15`

### Solution (JS)

```javascript
export class Spreadsheet {
  constructor() {
    this.cells = new Map();
  }

  setCell(cell, value) {
    this.cells.set(cell, value);
  }

  getCell(cell) {
    const val = this.cells.get(cell);
    if (val === undefined) return 0;
    if (typeof val === 'number') return val;
    if (typeof val === 'string' && val.startsWith('=')) {
      const terms = val.slice(1).split('+');
      return terms.reduce((sum, term) => {
        const t = term.trim();
        const num = Number(t);
        return sum + (Number.isNaN(num) ? this.getCell(t) : num);
      }, 0);
    }
    return Number(val) || 0;
  }
}
```

## 44. Spreadsheet II

**Meta:** Premium · JS functions · Medium

### Question Description

Extend the `Spreadsheet` class to evaluate left-to-right arithmetic formulas (`+`, `-`, `*`, `/`) referencing numbers or cells.

### Input / Output

* **Input:** `sheet.setCell('C1', '=A1+B1*2')`

* **Output:** Evaluated left-to-right numeric result.

### Solution (JS)

```javascript
export class SpreadsheetII {
  constructor() {
    this.cells = new Map();
  }

  setCell(cell, value) {
    this.cells.set(cell, value);
  }

  _evalToken(token) {
    const t = token.trim();
    const num = Number(t);
    return Number.isNaN(num) ? this.getCell(t) : num;
  }

  getCell(cell) {
    const val = this.cells.get(cell);
    if (val === undefined) return 0;
    if (typeof val === 'number') return val;
    if (typeof val !== 'string' || !val.startsWith('=')) return Number(val) || 0;

    const tokens = val.slice(1).match(/([A-Za-z]+\d+|\d+(?:\.\d+)?|[+\-*/])/g);
    if (!tokens || tokens.length === 0) return 0;

    let result = this._evalToken(tokens[0]);
    for (let i = 1; i < tokens.length; i += 2) {
      const op = tokens[i];
      const rhs = this._evalToken(tokens[i + 1]);
      if (op === '+') result += rhs;
      else if (op === '-') result -= rhs;
      else if (op === '*') result *= rhs;
      else if (op === '/') result /= rhs;
    }
    return result;
  }
}
```

## 45. Spreadsheet III

**Meta:** Premium · JS functions · Hard

### Question Description

Extend the `Spreadsheet` class with dependency-aware memoized updates and cycle detection (throws an `Error` on circular references).

### Input / Output

* **Input:** `sheet.setCell('A1', '=B1+1')`, `sheet.setCell('B1', '=A1+1')`, `sheet.getCell('A1')`

* **Output:** Throws `Error('Circular dependency detected')`.

### Solution (JS)

```javascript
export class SpreadsheetIII {
  constructor() {
    this.raw = new Map();
    this.cache = new Map();
  }

  setCell(cell, value) {
    this.raw.set(cell, value);
    this.cache.clear();
  }

  getCell(cell, visiting = new Set()) {
    if (this.cache.has(cell)) return this.cache.get(cell);
    if (visiting.has(cell)) {
      throw new Error(`Circular dependency detected at ${cell}`);
    }

    const val = this.raw.get(cell);
    if (val === undefined) return 0;
    if (typeof val === 'number') {
      this.cache.set(cell, val);
      return val;
    }

    visiting.add(cell);
    let result = 0;
    if (typeof val === 'string' && val.startsWith('=')) {
      const terms = val.slice(1).split('+');
      for (const term of terms) {
        const t = term.trim();
        const num = Number(t);
        result += Number.isNaN(num) ? this.getCell(t, visiting) : num;
      }
    } else {
      result = Number(val) || 0;
    }
    visiting.delete(cell);

    this.cache.set(cell, result);
    return result;
  }
}
```

## 46. Immer

**Meta:** Premium · JS functions · Hard

### Question Description

Implement a simplified version of Immer's `produce(baseState, recipe)` API using `Proxy` to allow "mutating" a draft while producing an immutable next state with structural sharing.

### Input / Output

* **Input:** `produce({ a: { x: 1 }, b: 2 }, (draft) => { draft.a.x = 10; })`

* **Output:** `{ a: { x: 10 }, b: 2 }` (original state unchanged).

### Solution (JS)

```javascript
export function produce(baseState, recipe) {
  const copies = new Map();
  const proxies = new Map();

  function getCopy(obj) {
    if (!copies.has(obj)) {
      copies.set(obj, Array.isArray(obj) ? [...obj] : { ...obj });
    }
    return copies.get(obj);
  }

  function createDraft(target) {
    if (target === null || typeof target !== 'object') return target;
    if (proxies.has(target)) return proxies.get(target);

    const proxy = new Proxy(target, {
      get(obj, prop) {
        const source = copies.has(obj) ? copies.get(obj) : obj;
        const val = source[prop];
        return val && typeof val === 'object' ? createDraft(val) : val;
      },
      set(obj, prop, value) {
        const copy = getCopy(obj);
        copy[prop] = value;
        return true;
      },
    });

    proxies.set(target, proxy);
    return proxy;
  }

  const draft = createDraft(baseState);
  recipe(draft);

  function finalize(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    const copy = copies.get(obj);
    if (!copy) return obj;
    for (const key of Object.keys(copy)) {
      copy[key] = finalize(copy[key]);
    }
    return copy;
  }

  return finalize(baseState);
}
```

## 47. Immutability Utilities

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a simplified immutable `update(data, spec)` helper (like `immutability-helper`) supporting `$push`, `$set`, `$merge`, and `$apply` with structural sharing.

### Input / Output

* **Input:** `update({ a: [1, 2] }, { a: { $push: [3] } })`

* **Output:** `{ a: [1, 2, 3] }`

### Solution (JS)

```javascript
export function update(data, spec) {
  if ('$set' in spec) return spec.$set;
  if ('$push' in spec) return [...data, ...spec.$push];
  if ('$merge' in spec) return { ...data, ...spec.$merge };
  if ('$apply' in spec) return spec.$apply(data);

  const next = Array.isArray(data) ? [...data] : { ...data };
  for (const [key, subSpec] of Object.entries(spec)) {
    next[key] = update(data[key], subSpec);
  }
  return next;
}
```

## 48. MobX

**Meta:** Premium · JS functions · Hard

### Question Description

Implement a simplified MobX-style reactive engine with `observable(obj)` and `autorun(fn)` that automatically tracks accessed properties and re-runs `fn` when those properties change.

### Input / Output

* **Input:** `const state = observable({ count: 0 }); autorun(() => console.log(state.count)); state.count = 1;`

* **Output:** Logs `0` immediately, then logs `1` on mutation.

### Solution (JS)

```javascript
let activeReaction = null;

export function observable(obj) {
  const deps = new Map();

  return new Proxy(obj, {
    get(target, prop, receiver) {
      if (activeReaction) {
        if (!deps.has(prop)) deps.set(prop, new Set());
        deps.get(prop).add(activeReaction);
      }
      return Reflect.get(target, prop, receiver);
    },
    set(target, prop, value, receiver) {
      const oldValue = target[prop];
      const result = Reflect.set(target, prop, value, receiver);
      if (oldValue !== value && deps.has(prop)) {
        const reactions = [...deps.get(prop)];
        reactions.forEach((fn) => fn());
      }
      return result;
    },
  });
}

export function autorun(fn) {
  const reaction = () => {
    activeReaction = reaction;
    try {
      fn();
    } finally {
      activeReaction = null;
    }
  };
  reaction();
}
```

## 49. Array.prototype.with

**Meta:** Premium · JS functions · Easy

### Question Description

Implement the `Array.prototype.with(index, value)` method which returns a new array with the element at `index` (supporting negative indices) replaced by `value`.

### Input / Output

* **Input:** `[1, 2, 3].myWith(-1, 9)`

* **Output:** `[1, 2, 9]`

### Solution (JS)

```javascript
Array.prototype.myWith = function (index, value) {
  const len = this.length;
  const idx = index < 0 ? len + index : index;
  if (idx < 0 || idx >= len) {
    throw new RangeError(`Invalid index: ${index}`);
  }
  const copy = [...this];
  copy[idx] = value;
  return copy;
};
```

## 50. Deep Set

**Meta:** Free · JS functions · Medium

### Question Description

Implement a function `deepSet(obj, path, value)` that writes a value to a deeply nested path inside an object, creating intermediate objects or arrays as needed.

### Input / Output

* **Input:** `deepSet({}, 'a.b.c', 42)`

* **Output:** `{ a: { b: { c: 42 } } }`

### Solution (JS)

```javascript
export function deepSet(obj, path, value) {
  const keys = Array.isArray(path) ? path : path.split('.');
  let curr = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];
    if (curr[key] == null || typeof curr[key] !== 'object') {
      curr[key] = /^\d+$/.test(String(nextKey)) ? [] : {};
    }
    curr = curr[key];
  }

  curr[keys[keys.length - 1]] = value;
  return obj;
}
```

## 51. Deep Set II

**Meta:** Premium · JS functions · Medium

### Question Description

Extend `deepSet` so that when both the existing leaf and new value are objects or arrays, they are merged instead of overwritten.

### Input / Output

* **Input:** `deepSetII({ a: { b: { x: 1 } } }, 'a.b', { y: 2 })`

* **Output:** `{ a: { b: { x: 1, y: 2 } } }`

### Solution (JS)

```javascript
export function deepSetII(obj, path, value) {
  const keys = Array.isArray(path) ? path : path.split('.');
  let curr = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (curr[k] == null || typeof curr[k] !== 'object') curr[k] = {};
    curr = curr[k];
  }

  const last = keys[keys.length - 1];
  const existing = curr[last];
  if (Array.isArray(existing) && Array.isArray(value)) {
    curr[last] = [...existing, ...value];
  } else if (
    existing && typeof existing === 'object' && !Array.isArray(existing) &&
    value && typeof value === 'object' && !Array.isArray(value)
  ) {
    curr[last] = { ...existing, ...value };
  } else {
    curr[last] = value;
  }
  return obj;
}
```

## 52. Event Delegation

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a utility `delegate(container, selector, eventType, handler)` that listens once on `container` and invokes `handler` when an event originates from a matching descendant.

### Input / Output

* **Input:** `delegate(document.body, 'button.item', 'click', handler)`

* **Output:** Unsubscribe function to remove the listener.

### Solution (JS)

```javascript
export function delegate(container, selector, eventType, handler) {
  const listener = (event) => {
    const target = event.target.closest(selector);
    if (target && container.contains(target)) {
      handler.call(target, event);
    }
  };
  container.addEventListener(eventType, listener);
  return () => container.removeEventListener(eventType, listener);
}
```

## 53. Extract Anchor Elements

**Meta:** Free · JS functions · Medium

### Question Description

Implement a function that extracts all complete `<a>...</a>` anchor elements from an HTML string.

### Input / Output

* **Input:** `extractAnchors('<p>See <a href="/a">A</a> and <a href="/b">B</a></p>')`

* **Output:** `['<a href="/a">A</a>', '<a href="/b">B</a>']`

### Solution (JS)

```javascript
export function extractAnchors(html) {
  const regex = /<a\b[^>]*>[\s\S]*?<\/a>/gi;
  return html.match(regex) ?? [];
}
```

## 54. Immutable Array

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a reusable `ImmutableArray` wrapper with immutable `push`, `pop`, `set`, and `toArray` operations.

### Input / Output

* **Input:** `const a = new ImmutableArray([1, 2]); const b = a.push(3);`

* **Output:** `a.toArray()` → `[1, 2]`, `b.toArray()` → `[1, 2, 3]`

### Solution (JS)

```javascript
export class ImmutableArray {
  constructor(items = []) {
    this._items = Object.freeze([...items]);
  }

  get length() {
    return this._items.length;
  }

  get(index) {
    return this._items[index];
  }

  push(...values) {
    return new ImmutableArray([...this._items, ...values]);
  }

  pop() {
    return new ImmutableArray(this._items.slice(0, -1));
  }

  set(index, value) {
    const next = [...this._items];
    next[index] = value;
    return new ImmutableArray(next);
  }

  toArray() {
    return [...this._items];
  }
}
```

## 55. jQuery.contains

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a utility `contains(container, target)` that checks whether DOM element `container` contains DOM element `target` as a descendant.

### Input / Output

* **Input:** `(container: Element, target: Element)`

* **Output:** `boolean`

### Solution (JS)

```javascript
export function contains(container, target) {
  let curr = target ? target.parentNode : null;
  while (curr) {
    if (curr === container) return true;
    curr = curr.parentNode;
  }
  return false;
}
```

## 56. Object Update

**Meta:** Free · JS functions · Medium

### Question Description

Implement a function that updates a nested object path immutably while preserving structural sharing for untouched branches.

### Input / Output

* **Input:** `objectUpdate(state, ['a', 'b'], 99)`

* **Output:** New object with updated path and unchanged sibling references.

### Solution (JS)

```javascript
export function objectUpdate(obj, path, value) {
  if (path.length === 0) return value;
  const [key, ...rest] = path;
  return {
    ...obj,
    [key]: objectUpdate(obj?.[key], rest, value),
  };
}
```

## 57. Object Update II

**Meta:** Premium · JS functions · Hard

### Question Description

Extend immutable path updates to support arrays, updater callback functions `(prev) => next`, and creating missing intermediate objects/arrays.

### Input / Output

* **Input:** `objectUpdateII({}, ['items', 0, 'count'], (n = 0) => n + 1)`

* **Output:** `{ items: [{ count: 1 }] }`

### Solution (JS)

```javascript
export function objectUpdateII(target, path, valueOrFn) {
  if (path.length === 0) {
    return typeof valueOrFn === 'function' ? valueOrFn(target) : valueOrFn;
  }

  const [key, ...rest] = path;
  const isIndex = typeof key === 'number' || /^\d+$/.test(String(key));
  const current =
    target != null ? target : isIndex ? [] : {};
  const copy = Array.isArray(current) ? [...current] : { ...current };
  copy[key] = objectUpdateII(copy[key], rest, valueOrFn);
  return copy;
}
```

## 58. Observable

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a simplified cold `Observable` that supports `next`, `error`, `complete`, and unsubscribing.

### Input / Output

* **Input:** `new Observable((sub) => { sub.next(1); sub.complete(); }).subscribe(observer)`

* **Output:** Subscription object `{ unsubscribe() }`.

### Solution (JS)

```javascript
export class Observable {
  constructor(subscriber) {
    this._subscriber = subscriber;
  }

  subscribe(observer) {
    let closed = false;
    const obs =
      typeof observer === 'function' ? { next: observer } : observer;

    const safeObserver = {
      next: (val) => {
        if (!closed) obs.next?.(val);
      },
      error: (err) => {
        if (!closed) {
          closed = true;
          obs.error?.(err);
        }
      },
      complete: () => {
        if (!closed) {
          closed = true;
          obs.complete?.();
        }
      },
    };

    const teardown = this._subscriber(safeObserver);

    return {
      unsubscribe() {
        if (!closed) {
          closed = true;
          if (typeof teardown === 'function') teardown();
        }
      },
    };
  }
}
```

## 59. String.prototype.repeat

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a polyfill for `String.prototype.repeat(count)` using binary exponentiation for $O(\log n)$ time complexity.

### Input / Output

* **Input:** `'ab'.myRepeat(3)`

* **Output:** `'ababab'`

### Solution (JS)

```javascript
String.prototype.myRepeat = function (count) {
  const n = Math.floor(Number(count));
  if (n < 0 || !Number.isFinite(n)) {
    throw new RangeError('Invalid count value');
  }
  let res = '';
  let str = String(this);
  let remaining = n;

  while (remaining > 0) {
    if (remaining & 1) res += str;
    remaining >>= 1;
    if (remaining > 0) str += str;
  }
  return res;
};
```

## 60. Workspace Dependencies

**Meta:** Premium · JS functions · Medium

### Question Description

Given a dependency graph of workspace packages, collect all transitive dependencies for a target package in topological order (dependencies before dependents).

### Input / Output

* **Input:** `getWorkspaceDeps({ app: ['ui'], ui: ['utils'], utils: [] }, 'app')`

* **Output:** `['utils', 'ui']`

### Solution (JS)

```javascript
export function getWorkspaceDeps(graph, target) {
  const visited = new Set();
  const order = [];

  function dfs(pkg) {
    if (visited.has(pkg)) return;
    visited.add(pkg);
    for (const dep of graph[pkg] ?? []) {
      dfs(dep);
    }
    if (pkg !== target) order.push(pkg);
  }

  dfs(target);
  return order;
}
```
