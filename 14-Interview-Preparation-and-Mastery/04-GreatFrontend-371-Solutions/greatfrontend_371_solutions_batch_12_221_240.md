# GreatFrontEnd 371 Solutions — Batch 12 (Questions 221–240)

This file covers questions **221 to 240** with their title, question description, input/output examples, and JavaScript implementations.

## 221. Mean By

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `meanBy(array, iteratee)` to compute the mean of values returned by invoking `iteratee` for each element in `array`.

### Input / Output

* **Input:** `meanBy([{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }], (o) => o.n)`
* **Output:** `5`

### Solution (JS)

```javascript
export function meanBy(array, iteratee) {
  if (!array || array.length === 0) return NaN;
  const total = array.reduce((sum, item) => sum + iteratee(item), 0);
  return total / array.length;
}
```

## 222. Max By

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `maxBy(array, iteratee)` to find the element in `array` that produces the maximum value when passed to `iteratee`. Ignore `null` and `undefined` computed values.

### Input / Output

* **Input:** `maxBy([{ n: 1 }, { n: 2 }], (o) => o.n)`
* **Output:** `{ n: 2 }`

### Solution (JS)

```javascript
export function maxBy(array, iteratee) {
  let result;
  let computed;

  for (const value of array) {
    const current = iteratee(value);
    if (current != null && (computed === undefined || current > computed)) {
      computed = current;
      result = value;
    }
  }

  return result;
}
```

## 223. Min By

**Meta:** Free · JS functions · Easy

### Question Description

Implement `minBy(array, iteratee)` to find the element in `array` that produces the minimum value when passed to `iteratee`. Ignore `null` and `undefined` computed values.

### Input / Output

* **Input:** `minBy([{ n: 1 }, { n: 2 }], (o) => o.n)`
* **Output:** `{ n: 1 }`

### Solution (JS)

```javascript
export function minBy(array, iteratee) {
  let result;
  let computed;

  for (const value of array) {
    const current = iteratee(value);
    if (current != null && (computed === undefined || current < computed)) {
      computed = current;
      result = value;
    }
  }

  return result;
}
```

## 224. Mean

**Meta:** Free · JS functions · Easy

### Question Description

Implement `mean(array)` to find the arithmetic mean of all numbers in `array`. Return `NaN` for an empty array.

### Input / Output

* **Input:** `mean([4, 2, 8, 6])`
* **Output:** `5`

### Solution (JS)

```javascript
export function mean(array) {
  if (!array || array.length === 0) return NaN;
  return array.reduce((sum, num) => sum + num, 0) / array.length;
}
```

## 225. Range

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `range(start, end, step)` to return a sequence of numbers progressing from `start` up to, but not including, `end`.

### Input / Output

* **Input:** `range(4)` → `[0, 1, 2, 3]` | `range(0, 20, 5)` → `[0, 5, 10, 15]`
* **Output:** `number[]`

### Solution (JS)

```javascript
export function range(start = 0, end, step = 1) {
  if (end === undefined) {
    end = start;
    start = 0;
  }

  const result = [];
  if (step === 0) {
    const len = Math.max(0, Math.ceil(end - start));
    return new Array(len).fill(start);
  }

  const actualStep = start < end ? Math.abs(step) : -Math.abs(step);
  if (start < end) {
    for (let i = start; i < end; i += actualStep) result.push(i);
  } else {
    for (let i = start; i > end; i += actualStep) result.push(i);
  }

  return result;
}
```

## 226. Range Right

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `rangeRight(start, end, step)` which is like `range`, except that it populates values in descending order.

### Input / Output

* **Input:** `rangeRight(4)` → `[3, 2, 1, 0]` | `rangeRight(0, 20, 5)` → `[15, 10, 5, 0]`
* **Output:** `number[]`

### Solution (JS)

```javascript
import { range } from './range';

export function rangeRight(start = 0, end, step = 1) {
  return range(start, end, step).reverse();
}
```

## 227. Classnames II

**Meta:** Premium · JS functions · Hard

### Question Description

Implement `classNamesII(...args)` to conditionally join CSS class names together, supporting strings, numbers, arrays, objects, function values, and de-duplication (last occurrence wins for falsey overrides).

### Input / Output

* **Input:** `classNamesII('foo', { foo: false, bar: true }, () => 'baz', ['bar', 'qux'])`
* **Output:** `'bar baz qux'`

### Solution (JS)

```javascript
export function classNamesII(...args) {
  const classes = new Map();

  function process(arg) {
    if (!arg) return;
    const type = typeof arg;

    if (type === 'string' || type === 'number') {
      classes.set(String(arg), true);
    } else if (type === 'function') {
      process(arg());
    } else if (Array.isArray(arg)) {
      for (const item of arg) process(item);
    } else if (type === 'object') {
      for (const [key, value] of Object.entries(arg)) {
        if (value) classes.set(key, true);
        else classes.delete(key);
      }
    }
  }

  for (const arg of args) process(arg);
  return Array.from(classes.keys()).join(' ');
}
```

## 228. Singleton

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a `GlobalMap` Singleton module/class that ensures only a single shared `Map` instance is created and returned globally.

### Input / Output

* **Input:** `const a = GlobalMap.getInstance(); const b = GlobalMap.getInstance();`
* **Output:** `a === b` is `true`

### Solution (JS)

```javascript
let instance = null;

export const GlobalMap = {
  getInstance() {
    if (instance === null) {
      instance = new Map();
    }
    return instance;
  },
};
```

## 229. Backbone Model

**Meta:** Premium · JS functions · Hard

### Question Description

Implement a class resembling `Backbone.Model` that stores attributes and lets listeners subscribe to `'change'` or `'unset'` events for specific attributes.

### Input / Output

* **Input:** `const m = new BackboneModel({ name: 'Ada' }); m.on('change', 'name', cb); m.set('name', 'Grace');`
* **Output:** Invokes `cb('name', 'Grace', 'Ada')`

### Solution (JS)

```javascript
export class BackboneModel {
  constructor(initialValues = {}) {
    this._attributes = new Map(Object.entries(initialValues));
    this._listeners = { change: new Map(), unset: new Map() };
  }

  get(attribute) {
    return this._attributes.get(attribute);
  }

  has(attribute) {
    return this._attributes.has(attribute);
  }

  set(attribute, value) {
    const prev = this._attributes.get(attribute);
    this._attributes.set(attribute, value);
    if (!Object.is(prev, value)) {
      const cbs = this._listeners.change.get(attribute) ?? [];
      for (const { callback, context } of cbs) {
        callback.call(context, attribute, value, prev);
      }
    }
  }

  unset(attribute) {
    if (!this._attributes.has(attribute)) return;
    this._attributes.delete(attribute);
    const cbs = this._listeners.unset.get(attribute) ?? [];
    for (const { callback, context } of cbs) {
      callback.call(context, attribute);
    }
  }

  on(event, attribute, callback, context) {
    const map = this._listeners[event];
    if (!map) return;
    if (!map.has(attribute)) map.set(attribute, []);
    map.get(attribute).push({ callback, context });
  }

  off(event, attribute, callback) {
    const map = this._listeners[event];
    if (!map || !map.has(attribute)) return;
    map.set(
      attribute,
      map.get(attribute).filter((entry) => entry.callback !== callback)
    );
  }
}
```

## 230. Array.prototype.concat

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a polyfill for `Array.prototype.concat()` that concatenates arrays and/or values onto a new shallow-copied array.

### Input / Output

* **Input:** `[1, 2].myConcat([3, 4], 5)`
* **Output:** `[1, 2, 3, 4, 5]`

### Solution (JS)

```javascript
Array.prototype.myConcat = function (...items) {
  const result = [...this];
  for (const item of items) {
    if (Array.isArray(item)) {
      result.push(...item);
    } else {
      result.push(item);
    }
  }
  return result;
};
```

## 231. Cycle

**Meta:** Free · JS functions · Easy

### Question Description

Implement `cycle(...values)` which returns a function that cycles through the provided values each time it is called.

### Input / Output

* **Input:** `const onOff = cycle('on', 'off'); onOff(); onOff(); onOff();`
* **Output:** `'on'`, `'off'`, `'on'`

### Solution (JS)

```javascript
export function cycle(...values) {
  let index = 0;
  return () => {
    const value = values[index];
    index = (index + 1) % values.length;
    return value;
  };
}
```

## 232. Map Async

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `mapAsync(iterable, callbackFn)` that maps an array of items using an async callback function and resolves to an array of results in original order.

### Input / Output

* **Input:** `await mapAsync([1, 2, 3], async (x) => x * 2)`
* **Output:** `[2, 4, 6]`

### Solution (JS)

```javascript
export function mapAsync(iterable, callbackFn) {
  return Promise.all(iterable.map((item, i) => callbackFn(item, i, iterable)));
}
```

## 233. Map Async Limit

**Meta:** Free · JS functions · Medium

### Question Description

Implement `mapAsyncLimit(iterable, callbackFn, size)` that maps items with an async function while ensuring at most `size` callbacks run concurrently.

### Input / Output

* **Input:** `await mapAsyncLimit(['a', 'b', 'c'], asyncFn, 2)`
* **Output:** Array of resolved results in original order.

### Solution (JS)

```javascript
export function mapAsyncLimit(iterable, callbackFn, size = Infinity) {
  return new Promise((resolve, reject) => {
    const results = new Array(iterable.length);
    if (iterable.length === 0) return resolve(results);

    let nextIndex = 0;
    let resolvedCount = 0;

    function runNext() {
      if (nextIndex >= iterable.length) return;
      const current = nextIndex++;
      Promise.resolve(callbackFn(iterable[current]))
        .then((val) => {
          results[current] = val;
          resolvedCount++;
          if (resolvedCount === iterable.length) resolve(results);
          else runNext();
        })
        .catch(reject);
    }

    const limit = Math.min(size, iterable.length);
    for (let i = 0; i < limit; i++) runNext();
  });
}
```

## 234. Memoize

**Meta:** Free · JS functions · Medium

### Question Description

Implement `memoize(func)` that returns a memoized version of a single-argument function, caching results by argument.

### Input / Output

* **Input:** `const fastFn = memoize(expensiveFn); fastFn(5); fastFn(5);`
* **Output:** Computes once, returns cached value on second call.

### Solution (JS)

```javascript
export function memoize(func) {
  const cache = new Map();
  return function (arg) {
    if (cache.has(arg)) return cache.get(arg);
    const result = func.call(this, arg);
    cache.set(arg, result);
    return result;
  };
}
```

## 235. Deep Merge

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `deepMerge(valA, valB)` that recursively merges two objects (or arrays) together without mutating the inputs.

### Input / Output

* **Input:** `deepMerge({ a: 1, b: { x: 1 } }, { b: { y: 2 }, c: 3 })`
* **Output:** `{ a: 1, b: { x: 1, y: 2 }, c: 3 }`

### Solution (JS)

```javascript
function isPlainObject(val) {
  if (val == null || typeof val !== 'object') return false;
  const proto = Object.getPrototypeOf(val);
  return proto === null || proto === Object.prototype;
}

export function deepMerge(valA, valB) {
  if (Array.isArray(valA) && Array.isArray(valB)) {
    return [...valA, ...valB];
  }
  if (isPlainObject(valA) && isPlainObject(valB)) {
    const result = { ...valA };
    for (const [key, val] of Object.entries(valB)) {
      result[key] = key in result ? deepMerge(result[key], val) : val;
    }
    return result;
  }
  return valB;
}
```

## 236. Memoize II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `memoizeII(func)` that returns a memoized version of a function accepting **any number of arguments**.

### Input / Output

* **Input:** `const add = memoizeII((a, b) => a + b); add(1, 2); add(1, 2);`
* **Output:** `3` (cached on second call)

### Solution (JS)

```javascript
export function memoizeII(func) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = func.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
```

## 237. Deep Omit

**Meta:** Free · JS functions · Medium

### Question Description

Implement `deepOmit(val, keys)` that recursively removes all specified keys and their corresponding values from objects and nested arrays.

### Input / Output

* **Input:** `deepOmit({ a: 1, b: { c: 2, d: 3 } }, ['b.c', 'c'])` (keys by property name)
* **Output:** `{ a: 1, b: { d: 3 } }`

### Solution (JS)

```javascript
export function deepOmit(val, keys) {
  if (Array.isArray(val)) {
    return val.map((item) => deepOmit(item, keys));
  }
  if (val && typeof val === 'object') {
    const keySet = new Set(keys);
    const result = {};
    for (const [k, v] of Object.entries(val)) {
      if (!keySet.has(k)) {
        result[k] = deepOmit(v, keys);
      }
    }
    return result;
  }
  return val;
}
```

## 238. Compact II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `compactII(value)` that recursively removes all falsy values (`false`, `null`, `0`, `''`, `undefined`, `NaN`) from an object or array.

### Input / Output

* **Input:** `compactII({ a: null, b: [false, 1, 0, 'hi'], c: { d: '', e: 2 } })`
* **Output:** `{ b: [1, 'hi'], c: { e: 2 } }`

### Solution (JS)

```javascript
export function compactII(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean).map(compactII);
  }
  if (value && typeof value === 'object') {
    const result = {};
    for (const [k, v] of Object.entries(value)) {
      if (v) result[k] = compactII(v);
    }
    return result;
  }
  return value;
}
```

## 239. Deep Map

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `deepMap(value, fn)` that recursively transforms all primitive leaf values in an object or array using `fn`.

### Input / Output

* **Input:** `deepMap({ a: 1, b: [2, { c: 3 }] }, (x) => x * 2)`
* **Output:** `{ a: 2, b: [4, { c: 6 }] }`

### Solution (JS)

```javascript
export function deepMap(value, fn) {
  if (Array.isArray(value)) {
    return value.map((item) => deepMap(item, fn));
  }
  if (value && typeof value === 'object') {
    const result = {};
    for (const [k, v] of Object.entries(value)) {
      result[k] = deepMap(v, fn);
    }
    return result;
  }
  return fn(value);
}
```

## 240. Object Map

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `objectMap(obj, fn)` to transform every value in an object using `fn` while preserving its keys.

### Input / Output

* **Input:** `objectMap({ foo: 1, bar: 2 }, (x) => x * 2)`
* **Output:** `{ foo: 2, bar: 4 }`

### Solution (JS)

```javascript
export function objectMap(obj, fn) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    result[key] = fn.call(obj, value);
  }
  return result;
}
```
