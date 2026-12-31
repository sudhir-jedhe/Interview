# GreatFrontEnd 371 Solutions — Batch 13 (Questions 241–260)

This file covers questions **241 to 260** with their title, question description, input/output examples, and JavaScript implementations.

## 241. Data Merging

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `mergeData(sessions)` to merge rows of data belonging to the same `user`, summing their `duration` and combining their `equipment` lists into sorted unique arrays while preserving order of first appearance.

### Input / Output

* **Input:** `mergeData([{ user: 8, duration: 50, equipment: ['bench'] }, { user: 8, duration: 30, equipment: ['bike', 'bench'] }])`

* **Output:** `[{ user: 8, duration: 80, equipment: ['bench', 'bike'] }]`

### Solution (JS)

```javascript
export function mergeData(sessions) {
  const results = [];
  const sessionsForUser = new Map();

  for (const session of sessions) {
    if (sessionsForUser.has(session.user)) {
      const existing = sessionsForUser.get(session.user);
      existing.duration += session.duration;
      for (const eq of session.equipment) {
        existing.equipment.add(eq);
      }
    } else {
      const cloned = {
        user: session.user,
        duration: session.duration,
        equipment: new Set(session.equipment),
      };
      sessionsForUser.set(session.user, cloned);
      results.push(cloned);
    }
  }

  return results.map((entry) => ({
    ...entry,
    equipment: Array.from(entry.equipment).sort(),
  }));
}
```

## 242. Group By

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `groupBy(array, iteratee)` that groups elements of `array` into an object keyed by the result of running each element through `iteratee`.

### Input / Output

* **Input:** `groupBy([6.1, 4.2, 6.3], Math.floor)`

* **Output:** `{ '4': [4.2], '6': [6.1, 6.3] }`

### Solution (JS)

```javascript
export function groupBy(array, iteratee) {
  const result = {};

  for (const item of array) {
    const key = iteratee(item);
    if (!Object.prototype.hasOwnProperty.call(result, key)) {
      result[key] = [];
    }
    result[key].push(item);
  }

  return result;
}
```

## 243. Size

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `size(collection)` to return the size of a collection (array, string, `Map`, `Set`, or plain object). Return `0` for `null`/`undefined`.

### Input / Output

* **Input:** `size([1, 2, 3])` → `3` | `size({ a: 1, b: 2 })` → `2` | `size(new Set([1]))` → `1`

* **Output:** `number`

### Solution (JS)

```javascript
export function size(collection) {
  if (collection == null) return 0;
  if (Array.isArray(collection) || typeof collection === 'string') {
    return collection.length;
  }
  if (collection instanceof Map || collection instanceof Set) {
    return collection.size;
  }
  if (typeof collection === 'object') {
    return Object.keys(collection).length;
  }
  return 0;
}
```

## 244. Count By

**Meta:** Free · JS functions · Medium

### Question Description

Implement `countBy(array, iteratee)` that returns an object mapping each computed key to the number of times it occurred in `array`.

### Input / Output

* **Input:** `countBy([6.1, 4.2, 6.3], Math.floor)`

* **Output:** `{ '4': 1, '6': 2 }`

### Solution (JS)

```javascript
export function countBy(array, iteratee) {
  const result = {};

  for (const item of array) {
    const key = String(iteratee(item));
    result[key] = (result[key] || 0) + 1;
  }

  return result;
}
```

## 245. Function.prototype.apply

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a polyfill `myApply(thisArg, argArray)` on `Function.prototype` that invokes the function with a given `this` value and arguments provided as an array.

### Input / Output

* **Input:** `fn.myApply({ x: 1 }, [2, 3])`

* **Output:** Return value of `fn` called with `this = { x: 1 }` and args `2, 3`.

### Solution (JS)

```javascript
Function.prototype.myApply = function (thisArg, argArray = []) {
  return this.bind(thisArg)(...argArray);
};
```

## 246. Function.prototype.call

**Meta:** Free · JS functions · Easy

### Question Description

Implement a polyfill `myCall(thisArg, ...args)` on `Function.prototype` that invokes the function with a given `this` value and arguments provided individually.

### Input / Output

* **Input:** `fn.myCall({ x: 1 }, 2, 3)`

* **Output:** Return value of `fn` called with `this = { x: 1 }` and args `2, 3`.

### Solution (JS)

```javascript
Function.prototype.myCall = function (thisArg, ...args) {
  return this.apply(thisArg, args);
};
```

## 247. Promise.reject

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `promiseReject(reason)` that returns a `Promise` object rejected with the given `reason`.

### Input / Output

* **Input:** `promiseReject('error!')`

* **Output:** Rejected `Promise` with reason `'error!'`.

### Solution (JS)

```javascript
export function promiseReject(reason) {
  return new Promise((_, reject) => reject(reason));
}
```

## 248. Promise.resolve

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `promiseResolve(value)` that resolves a given value to a `Promise`. If `value` is already a `Promise`, return it directly; if it is a thenable, adopt its state.

### Input / Output

* **Input:** `promiseResolve(42)`

* **Output:** Resolved `Promise<42>`

### Solution (JS)

```javascript
export function promiseResolve(value) {
  if (value instanceof Promise) return value;
  return new Promise((resolve, reject) => {
    if (value && typeof value.then === 'function') {
      value.then(resolve, reject);
    } else {
      resolve(value);
    }
  });
}
```

## 249. Promisify

**Meta:** Free · JS functions · Medium

### Question Description

Implement `promisify(func)` which converts a Node-style error-first callback function `(err, result) => void` into a function returning a `Promise`.

### Input / Output

* **Input:** `const asyncFn = promisify(callbackFn); await asyncFn(arg);`

* **Output:** `Promise` resolving to `result` or rejecting with `err`.

### Solution (JS)

```javascript
export function promisify(func) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      func.call(this, ...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}
```

## 250. Promisify II

**Meta:** Premium · JS functions · Medium

### Question Description

Extend `promisify` to respect a custom `[Symbol.for('util.promisify.custom')]` method attached to the original function if present.

### Input / Output

* **Input:** `promisifyII(fnWithCustomSymbol)`

* **Output:** Custom promisified function if symbol exists, otherwise standard promisified function.

### Solution (JS)

```javascript
const promisifyCustomSymbol = Symbol.for('util.promisify.custom');

export function promisifyII(func) {
  if (func[promisifyCustomSymbol]) {
    return func[promisifyCustomSymbol];
  }
  return function (...args) {
    return new Promise((resolve, reject) => {
      func.call(this, ...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}
```

## 251. Turtle

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a `Turtle` class on a 2D plane starting at `[0, 0]` facing north. Support chainable `forward(distance)`, `backward(distance)`, `left()`, `right()`, and `position()`.

### Input / Output

* **Input:** `new Turtle().forward(3).right().forward(4).position()`

* **Output:** `[4, 3]`

### Solution (JS)

```javascript
const DIRS = [
  [0, 1],  // North
  [1, 0],  // East
  [0, -1], // South
  [-1, 0], // West
];

export class Turtle {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.dir = 0;
  }

  forward(distance) {
    this.x += DIRS[this.dir][0] * distance;
    this.y += DIRS[this.dir][1] * distance;
    return this;
  }

  backward(distance) {
    return this.forward(-distance);
  }

  left() {
    this.dir = (this.dir + 3) % 4;
    return this;
  }

  right() {
    this.dir = (this.dir + 1) % 4;
    return this;
  }

  position() {
    return [this.x, this.y];
  }
}
```

## 252. Cancellable Interval

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `setCancellableInterval(callback, delay, ...args)` that behaves like `setInterval` but returns a zero-argument function to cancel the interval.

### Input / Output

* **Input:** `const cancel = setCancellableInterval(fn, 100); cancel();`

* **Output:** `() => void` cancel function.

### Solution (JS)

```javascript
export function setCancellableInterval(callback, delay, ...args) {
  const id = setInterval(callback, delay, ...args);
  return () => clearInterval(id);
}
```

## 253. Compose

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `compose(...fns)` that takes any number of functions and returns a new function applying them from right to left.

### Input / Output

* **Input:** `compose((x) => x + 1, (x) => x * 2)(5)`

* **Output:** `11` (`(5 * 2) + 1`)

### Solution (JS)

```javascript
export function compose(...fns) {
  return function (value) {
    return fns.reduceRight((acc, fn) => fn.call(this, acc), value);
  };
}
```

## 254. Cancellable Timeout

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `setCancellableTimeout(callback, delay, ...args)` that behaves like `setTimeout` but returns a zero-argument function to cancel the pending timeout.

### Input / Output

* **Input:** `const cancel = setCancellableTimeout(fn, 100); cancel();`

* **Output:** `() => void` cancel function.

### Solution (JS)

```javascript
export function setCancellableTimeout(callback, delay, ...args) {
  const id = setTimeout(callback, delay, ...args);
  return () => clearTimeout(id);
}
```

## 255. Promise Timeout

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `promiseTimeout(promise, duration)` that resolves with the promise's value if it settles within `duration` ms, or rejects with `'Promise timeout'` otherwise.

### Input / Output

* **Input:** `promiseTimeout(slowPromise, 500)`

* **Output:** `Promise`

### Solution (JS)

```javascript
export function promiseTimeout(promise, duration) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject('Promise timeout');
    }, duration);

    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}
```

## 256. Resumable Interval

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `createResumableInterval(callback, delay, ...args)` returning `{ start(), pause(), stop() }` controls. Calling `start()` invokes the callback immediately and begins the interval.

### Input / Output

* **Input:** `const interval = createResumableInterval(fn, 100); interval.start(); interval.pause(); interval.stop();`

* **Output:** `{ start, pause, stop }`

### Solution (JS)

```javascript
export function createResumableInterval(callback, delay, ...args) {
  let timerId = null;
  let stopped = false;

  function start() {
    if (stopped || timerId !== null) return;
    callback(...args);
    timerId = setInterval(() => callback(...args), delay);
  }

  function pause() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function stop() {
    stopped = true;
    pause();
  }

  return { start, pause, stop };
}
```

## 257. From Pairs

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `fromPairs(pairs)` to return an object composed from an array of `[key, value]` pairs.

### Input / Output

* **Input:** `fromPairs([['a', 1], ['b', 2]])`

* **Output:** `{ a: 1, b: 2 }`

### Solution (JS)

```javascript
export function fromPairs(pairs) {
  const result = {};
  for (const [key, value] of pairs) {
    result[key] = value;
  }
  return result;
}
```

## 258. Intersection

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `intersection(...arrays)` to return an array of unique values present in every provided array.

### Input / Output

* **Input:** `intersection([1, 2, 3], [2, 3, 4], [3, 4, 5])`

* **Output:** `[3]`

### Solution (JS)

```javascript
export function intersection(...arrays) {
  if (arrays.length === 0) return [];
  const sets = arrays.slice(1).map((arr) => new Set(arr));
  const seen = new Set();
  const result = [];

  for (const item of arrays[0]) {
    if (!seen.has(item) && sets.every((s) => s.has(item))) {
      seen.add(item);
      result.push(item);
    }
  }

  return result;
}
```

## 259. Intersection By

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `intersectionBy(iteratee, ...arrays)` returning unique elements from the first array whose `iteratee` value appears in all other arrays.

### Input / Output

* **Input:** `intersectionBy(Math.floor, [2.1, 1.2], [2.3, 3.4])`

* **Output:** `[2.1]`

### Solution (JS)

```javascript
export function intersectionBy(iteratee, ...arrays) {
  if (arrays.length === 0) return [];
  const keySets = arrays.slice(1).map((arr) => new Set(arr.map(iteratee)));
  const seen = new Set();
  const result = [];

  for (const item of arrays[0]) {
    const key = iteratee(item);
    if (!seen.has(key) && keySets.every((s) => s.has(key))) {
      seen.add(key);
      result.push(item);
    }
  }

  return result;
}
```

## 260. Intersection With

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `intersectionWith(comparator, ...arrays)` computing the intersection of arrays using a custom equality `comparator(a, b)`.

### Input / Output

* **Input:** `intersectionWith((a, b) => a.x === b.x, [{ x: 1 }, { x: 2 }], [{ x: 2 }, { x: 3 }])`

* **Output:** `[{ x: 2 }]`

### Solution (JS)

```javascript
export function intersectionWith(comparator, ...arrays) {
  if (arrays.length === 0) return [];
  const result = [];

  for (const item of arrays[0]) {
    const inAll = arrays
      .slice(1)
      .every((arr) => arr.some((other) => comparator(item, other)));
    const alreadyAdded = result.some((existing) => comparator(item, existing));
    if (inAll && !alreadyAdded) {
      result.push(item);
    }
  }

  return result;
}
```
