# GreatFrontEnd 371 Solutions — Batch 4 (Questions 61–80)

This file covers questions **61 to 80** with their title, question description, input/output examples, and JavaScript implementations.

## 61. Unsquash Object

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a function that reconstructs a nested object from an object with dot-delimited keys (the inverse of `squashObject`).

### Input / Output

* **Input:** `unsquashObject({ 'a.b.c': 1, 'a.d': 2, 'e.0': 'x' })`

* **Output:** `{ a: { b: { c: 1 }, d: 2 }, e: ['x'] }`

### Solution (JS)

```javascript
export function unsquashObject(obj) {
  const result = {};

  for (const [flatKey, value] of Object.entries(obj)) {
    const keys = flatKey.split('.');
    let curr = result;

    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      const nextKey = keys[i + 1];
      if (!(key in curr)) {
        curr[key] = /^\d+$/.test(nextKey) ? [] : {};
      }
      curr = curr[key];
    }

    curr[keys[keys.length - 1]] = value;
  }

  return result;
}
```

## 62. API Client

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a chainable `fetch`-based API client with request builders (`.baseUrl()`, `.header()`, `.query()`, `.get()`, `.post()`).

### Input / Output

* **Input:** `client.header('Authorization', 'Bearer token').query('page', 1).get('/users')`

* **Output:** `Promise<any>` resolving to parsed JSON response.

### Solution (JS)

```javascript
export class ApiClient {
  constructor(baseUrl = '') {
    this._baseUrl = baseUrl;
    this._headers = {};
    this._params = new URLSearchParams();
  }

  header(key, value) {
    this._headers[key] = value;
    return this;
  }

  query(key, value) {
    this._params.set(key, String(value));
    return this;
  }

  async _request(method, path, body) {
    const qs = this._params.toString();
    const url = `${this._baseUrl}${path}${qs ? `?${qs}` : ''}`;
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...this._headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  get(path) {
    return this._request('GET', path);
  }

  post(path, body) {
    return this._request('POST', path, body);
  }
}
```

## 63. Assert Lite

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a tiny assertion library with truthy (`ok`), strict equality (`strictEqual`), and deep equality (`deepEqual`) checks that throw descriptive `Error`s on failure.

### Input / Output

* **Input:** `assert.strictEqual(1 + 1, 2)`

* **Output:** Returns `undefined` on pass, throws `Error` on failure.

### Solution (JS)

```javascript
export const assert = {
  ok(value, message = 'Expected value to be truthy') {
    if (!value) throw new Error(message);
  },
  strictEqual(actual, expected, message) {
    if (!Object.is(actual, expected)) {
      throw new Error(message ?? `Expected ${actual} to strictly equal ${expected}`);
    }
  },
  deepEqual(actual, expected, message) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      throw new Error(message ?? `Expected ${JSON.stringify(actual)} to equal ${JSON.stringify(expected)}`);
    }
  },
};
```

## 64. Focus Trap

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a simplified focus trap that keeps `Tab` and `Shift+Tab` keyboard navigation cycling inside a given container element.

### Input / Output

* **Input:** `const release = createFocusTrap(modalElement)`

* **Output:** Cleanup function `release()` to detach listeners.

### Solution (JS)

```javascript
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function createFocusTrap(container) {
  function onKeyDown(e) {
    if (e.key !== 'Tab') return;
    const focusables = Array.from(container.querySelectorAll(FOCUSABLE));
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  container.addEventListener('keydown', onKeyDown);
  return () => container.removeEventListener('keydown', onKeyDown);
}
```

## 65. Focus Trap II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a configurable focus trap with `activate()` and `deactivate()` methods that saves and restores the previously focused element.

### Input / Output

* **Input:** `const trap = createFocusTrapII(container, { initialFocus })`

* **Output:** `{ activate(), deactivate() }`

### Solution (JS)

```javascript
export function createFocusTrapII(container, { initialFocus } = {}) {
  let prevFocused = null;
  let release = null;

  function activate() {
    prevFocused = document.activeElement;
    release = createFocusTrap(container);
    const target = initialFocus ?? container;
    target?.focus?.();
  }

  function deactivate() {
    if (release) {
      release();
      release = null;
    }
    prevFocused?.focus?.();
    prevFocused = null;
  }

  return { activate, deactivate };
}
```

## 66. Rate Limiter

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a sliding-window rate limiter over a batch of task timestamps, returning a boolean array indicating whether each task is allowed (`<= maxRequests` within `windowMs`).

### Input / Output

* **Input:** `rateLimit([100, 200, 300, 1200], 2, 1000)`

* **Output:** `[true, true, false, true]`

### Solution (JS)

```javascript
export function rateLimit(timestamps, maxRequests, windowMs) {
  const accepted = [];
  const results = [];

  for (const ts of timestamps) {
    while (accepted.length > 0 && ts - accepted[0] >= windowMs) {
      accepted.shift();
    }
    if (accepted.length < maxRequests) {
      accepted.push(ts);
      results.push(true);
    } else {
      results.push(false);
    }
  }

  return results;
}
```

## 67. Redux Store

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a basic Redux-style store with `getState()` and `dispatch(action)` driven by a reducer function.

### Input / Output

* **Input:** `createStore(reducer, initialState)`

* **Output:** `{ getState(), dispatch(action) }`

### Solution (JS)

```javascript
export function createStore(reducer, initialState) {
  let state = reducer(initialState, { type: '@@INIT' });

  return {
    getState() {
      return state;
    },
    dispatch(action) {
      state = reducer(state, action);
      return action;
    },
  };
}
```

## 68. Redux Store II

**Meta:** Premium · JS functions · Medium

### Question Description

Extend the Redux-style `createStore` with `subscribe(listener)` and snapshot-based listener invocation semantics (so subscribing/unsubscribing during a dispatch doesn't break iteration).

### Input / Output

* **Input:** `const unsubscribe = store.subscribe(listener)`

* **Output:** Unsubscribe function.

### Solution (JS)

```javascript
export function createStoreII(reducer, initialState) {
  let state = reducer(initialState, { type: '@@INIT' });
  let listeners = [];

  return {
    getState() {
      return state;
    },
    dispatch(action) {
      state = reducer(state, action);
      const snapshot = listeners.slice();
      for (const listener of snapshot) listener();
      return action;
    },
    subscribe(listener) {
      listeners.push(listener);
      let active = true;
      return () => {
        if (!active) return;
        active = false;
        listeners = listeners.filter((l) => l !== listener);
      };
    },
  };
}
```

## 69. Template Engine II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a templating engine supporting nested dot-path lookups (`{{user.name}}`), HTML-escaped output (`{{...}}`), and raw unescaped output (`{{{...}}}`).

### Input / Output

* **Input:** `renderII('Hi {{user.name}} {{{raw}}}', { user: { name: '<b>A</b>' }, raw: '<i>ok</i>' })`

* **Output:** `'Hi &lt;b&gt;A&lt;/b&gt; <i>ok</i>'`

### Solution (JS)

```javascript
const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const lookup = (obj, path) =>
  path.split('.').reduce((acc, key) => (acc != null ? acc[key] : undefined), obj);

export function renderII(template, data = {}) {
  return template
    .replace(/\{\{\{\s*([^}\s]+)\s*\}\}\}/g, (_m, path) => {
      const val = lookup(data, path);
      return val != null ? String(val) : '';
    })
    .replace(/\{\{\s*([^}\s]+)\s*\}\}/g, (_m, path) => {
      const val = lookup(data, path);
      return val != null ? escapeHtml(val) : '';
    });
}
```

## 70. URLSearchParams

**Meta:** Free · JS functions · Medium

### Question Description

Implement a partial `URLSearchParams` polyfill supporting read APIs: `get`, `getAll`, `has`, `keys`, `values`, `entries`, and `toString`.

### Input / Output

* **Input:** `const p = new MyURLSearchParams('?a=1&b=2&a=3')`

* **Output:** `p.get('a')` → `'1'`, `p.getAll('a')` → `['1', '3']`

### Solution (JS)

```javascript
export class MyURLSearchParams {
  constructor(init = '') {
    this._entries = [];
    const str = init.startsWith('?') ? init.slice(1) : init;
    if (str) {
      for (const pair of str.split('&')) {
        if (!pair) continue;
        const [k, v = ''] = pair.split('=');
        this._entries.push([decodeURIComponent(k), decodeURIComponent(v)]);
      }
    }
  }

  get(name) {
    const found = this._entries.find(([k]) => k === name);
    return found ? found[1] : null;
  }

  getAll(name) {
    return this._entries.filter(([k]) => k === name).map(([, v]) => v);
  }

  has(name) {
    return this._entries.some(([k]) => k === name);
  }

  entries() {
    return this._entries[Symbol.iterator]();
  }

  keys() {
    return this._entries.map(([k]) => k)[Symbol.iterator]();
  }

  values() {
    return this._entries.map(([, v]) => v)[Symbol.iterator]();
  }

  toString() {
    return this._entries
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join('&');
  }
}
```

## 71. URLSearchParams II

**Meta:** Premium · JS functions · Medium

### Question Description

Extend `MyURLSearchParams` with mutation methods: `append(name, value)`, `set(name, value)`, `delete(name)`, and `sort()`.

### Input / Output

* **Input:** `params.append('a', '1')`, `params.set('b', '2')`, `params.delete('a')`, `params.sort()`

* **Output:** Mutates internal entries in-place.

### Solution (JS)

```javascript
export class MyURLSearchParamsII extends MyURLSearchParams {
  append(name, value) {
    this._entries.push([String(name), String(value)]);
  }

  set(name, value) {
    const key = String(name);
    const val = String(value);
    let updated = false;
    this._entries = this._entries.filter(([k]) => {
      if (k === key) {
        if (!updated) {
          updated = true;
          return true;
        }
        return false;
      }
      return true;
    });
    if (updated) {
      const idx = this._entries.findIndex(([k]) => k === key);
      this._entries[idx][1] = val;
    } else {
      this._entries.push([key, val]);
    }
  }

  delete(name) {
    this._entries = this._entries.filter(([k]) => k !== name);
  }

  sort() {
    this._entries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  }
}
```

## 72. Circular Buffer

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a fixed-size `CircularBuffer` class that overwrites the oldest value when full and returns items in insertion order.

### Input / Output

* **Input:** `const buf = new CircularBuffer(2); buf.push(1); buf.push(2); buf.push(3);`

* **Output:** `buf.toArray()` → `[2, 3]`

### Solution (JS)

```javascript
export class CircularBuffer {
  constructor(capacity) {
    this.capacity = capacity;
    this.buffer = new Array(capacity);
    this.head = 0;
    this.size = 0;
  }

  push(value) {
    const idx = (this.head + this.size) % this.capacity;
    if (this.size === this.capacity) {
      this.buffer[this.head] = value;
      this.head = (this.head + 1) % this.capacity;
    } else {
      this.buffer[idx] = value;
      this.size++;
    }
  }

  toArray() {
    const res = [];
    for (let i = 0; i < this.size; i++) {
      res.push(this.buffer[(this.head + i) % this.capacity]);
    }
    return res;
  }
}
```

## 73. Class Variance Authority II

**Meta:** Premium · JS functions · Hard

### Question Description

Extend `cva` with support for `compoundVariants`—additional class names applied when multiple variant conditions match simultaneously.

### Input / Output

* **Input:** `cva('btn', { variants, compoundVariants: [{ intent: 'primary', size: 'lg', class: 'font-bold' }] })`

* **Output:** Function `(props) => string`

### Solution (JS)

```javascript
export function cvaII(base = '', config = {}) {
  const { variants = {}, defaultVariants = {}, compoundVariants = [] } = config;

  return (props = {}) => {
    const classes = base ? [base] : [];
    const merged = { ...defaultVariants, ...props };

    for (const [key, map] of Object.entries(variants)) {
      const val = merged[key];
      if (val != null && map[val]) classes.push(map[val]);
    }

    for (const compound of compoundVariants) {
      const { class: cls, className, ...conds } = compound;
      const matches = Object.entries(conds).every(([k, v]) => merged[k] === v);
      if (matches) {
        if (cls) classes.push(cls);
        if (className) classes.push(className);
      }
    }

    if (props.className) classes.push(props.className);
    return classes.filter(Boolean).join(' ');
  };
}
```

## 74. JSON Patch

**Meta:** Free · JS functions · Medium

### Question Description

Implement a function that applies RFC 6902-style JSON patch operations (`add`, `remove`, `replace`) to an object.

### Input / Output

* **Input:** `applyPatch({ a: 1 }, [{ op: 'replace', path: '/a', value: 2 }])`

* **Output:** `{ a: 2 }`

### Solution (JS)

```javascript
export function applyPatch(doc, ops) {
  const result = structuredClone(doc);

  for (const { op, path, value } of ops) {
    const parts = path.split('/').filter(Boolean);
    const last = parts.pop();
    let curr = result;
    for (const p of parts) curr = curr[p];

    if (op === 'add' || op === 'replace') {
      if (Array.isArray(curr) && op === 'add') {
        curr.splice(Number(last), 0, value);
      } else {
        curr[last] = value;
      }
    } else if (op === 'remove') {
      if (Array.isArray(curr)) curr.splice(Number(last), 1);
      else delete curr[last];
    }
  }

  return result;
}
```

## 75. Undo / Redo Manager

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a class that manages value history with `set`, `undo`, `redo`, and `get` operations.

### Input / Output

* **Input:** `const m = new UndoRedoManager(0); m.set(1); m.undo(); m.redo();`

* **Output:** `m.get()` → `1`

### Solution (JS)

```javascript
export class UndoRedoManager {
  constructor(initialValue) {
    this.past = [];
    this.present = initialValue;
    this.future = [];
  }

  get() {
    return this.present;
  }

  set(next) {
    this.past.push(this.present);
    this.present = next;
    this.future = [];
  }

  undo() {
    if (this.past.length === 0) return this.present;
    this.future.unshift(this.present);
    this.present = this.past.pop();
    return this.present;
  }

  redo() {
    if (this.future.length === 0) return this.present;
    this.past.push(this.present);
    this.present = this.future.shift();
    return this.present;
  }
}
```

## 76. Undo / Redo Manager II

**Meta:** Premium · JS functions · Hard

### Question Description

Extend the undo/redo manager to support draft updates and batch-based `commit()` checkpoints so multiple updates undo as one step.

### Input / Output

* **Input:** `m.update(1); m.update(2); m.commit(); m.undo();`

* **Output:** Reverts back to state before the batch started.

### Solution (JS)

```javascript
export class UndoRedoManagerII {
  constructor(initialValue) {
    this.past = [];
    this.committed = initialValue;
    this.draft = initialValue;
    this.future = [];
  }

  get() {
    return this.draft;
  }

  update(next) {
    this.draft = next;
  }

  commit() {
    if (Object.is(this.draft, this.committed)) return;
    this.past.push(this.committed);
    this.committed = this.draft;
    this.future = [];
  }

  undo() {
    if (this.past.length === 0) return this.draft;
    this.future.unshift(this.committed);
    this.committed = this.past.pop();
    this.draft = this.committed;
    return this.draft;
  }

  redo() {
    if (this.future.length === 0) return this.draft;
    this.past.push(this.committed);
    this.committed = this.future.shift();
    this.draft = this.committed;
    return this.draft;
  }
}
```

## 77. Undoable Database

**Meta:** Premium · JS functions · Medium

### Question Description

Implement an in-memory user database supporting CRUD (`addUser`, `removeUser`, `getUser`) with `undo()` and `redo()` history.

### Input / Output

* **Input:** `db.addUser({ id: 1, name: 'Ada' }); db.undo();`

* **Output:** `db.getUser(1)` → `undefined`

### Solution (JS)

```javascript
export class UndoableDatabase {
  constructor() {
    this.history = new UndoRedoManager({});
  }

  addUser(user) {
    const next = { ...this.history.get(), [user.id]: user };
    this.history.set(next);
  }

  removeUser(id) {
    const next = { ...this.history.get() };
    delete next[id];
    this.history.set(next);
  }

  getUser(id) {
    return this.history.get()[id];
  }

  undo() {
    this.history.undo();
  }

  redo() {
    this.history.redo();
  }
}
```

## 78. Undoable Database II

**Meta:** Premium · JS functions · Hard

### Question Description

Extend the undoable database with draft user state and batch-based `commit()` checkpoints.

### Input / Output

* **Input:** `db.addUser(u1); db.addUser(u2); db.commit(); db.undo();`

* **Output:** Undoes both `u1` and `u2` additions in a single step.

### Solution (JS)

```javascript
export class UndoableDatabaseII {
  constructor() {
    this.history = new UndoRedoManagerII({});
  }

  addUser(user) {
    this.history.update({ ...this.history.get(), [user.id]: user });
  }

  removeUser(id) {
    const next = { ...this.history.get() };
    delete next[id];
    this.history.update(next);
  }

  getUser(id) {
    return this.history.get()[id];
  }

  commit() {
    this.history.commit();
  }

  undo() {
    this.history.undo();
  }

  redo() {
    this.history.redo();
  }
}
```

## 79. Binary Search Tree

**Meta:** Free · Algo coding · Medium

### Question Description

Implement a `BinarySearchTree` data structure supporting `insert`, `search`, `min`, and `max`.

### Input / Output

* **Input:** `bst.insert(5); bst.insert(3); bst.insert(7); bst.search(3);`

* **Output:** `true`

### Solution (JS)

```javascript
class BSTNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(val) {
    const node = new BSTNode(val);
    if (!this.root) {
      this.root = node;
      return;
    }
    let curr = this.root;
    while (true) {
      if (val < curr.val) {
        if (!curr.left) { curr.left = node; return; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = node; return; }
        curr = curr.right;
      }
    }
  }

  search(val) {
    let curr = this.root;
    while (curr) {
      if (val === curr.val) return true;
      curr = val < curr.val ? curr.left : curr.right;
    }
    return false;
  }

  min() {
    let curr = this.root;
    while (curr?.left) curr = curr.left;
    return curr?.val ?? null;
  }

  max() {
    let curr = this.root;
    while (curr?.right) curr = curr.right;
    return curr?.val ?? null;
  }
}
```

## 80. Bubble Sort

**Meta:** Free · Algo coding · Easy

### Question Description

Implement a function that performs bubble sort on an array of numbers in ascending order.

### Input / Output

* **Input:** `bubbleSort([9, 3, 6, 2, 1, 11])`

* **Output:** `[1, 2, 3, 6, 9, 11]`

### Solution (JS)

```javascript
export function bubbleSort(arr) {
  const result = [...arr];
  const n = result.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (result[j] > result[j + 1]) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }

  return result;
}
```
