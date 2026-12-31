# GreatFrontEnd 371 Solutions — Batch 18 (Questions 341–360)

This file covers questions **341 to 360** with their title, question description, input/output examples, and JavaScript implementations.

## 341. Data Selection

**Meta:** Premium · JS functions · Hard

### Question Description

Implement `selectData(sessions, options)` to filter, merge, and select user workout session rows based on `user`, `minDuration`, `equipment` (at least one matching item), and `merge` (combining rows for the same user while preserving order of the latest appearance).

### Input / Output

* **Input:** `selectData([{ user: 8, duration: 50, equipment: ['bench'] }, { user: 7, duration: 150, equipment: ['dumbbell'] }], { minDuration: 100 })`
* **Output:** `[{ user: 7, duration: 150, equipment: ['dumbbell'] }]`

### Solution (JS)

```javascript
export function selectData(sessions, options = {}) {
  const reversedSessions = sessions.slice().reverse();
  const sessionsForUser = new Map();
  const sessionsProcessed = [];

  reversedSessions.forEach((session) => {
    if (options.merge && sessionsForUser.has(session.user)) {
      const userSession = sessionsForUser.get(session.user);
      userSession.duration += session.duration;
      session.equipment.forEach((eq) => userSession.equipment.add(eq));
    } else {
      const cloned = {
        ...session,
        equipment: new Set(session.equipment),
      };
      if (options.merge) sessionsForUser.set(session.user, cloned);
      sessionsProcessed.push(cloned);
    }
  });

  sessionsProcessed.reverse();

  return sessionsProcessed
    .filter((session) => {
      if (options.user != null && session.user !== options.user) return false;
      if (options.minDuration != null && session.duration < options.minDuration) return false;
      if (
        options.equipment != null &&
        !options.equipment.some((eq) => session.equipment.has(eq))
      ) {
        return false;
      }
      return true;
    })
    .map((session) => ({
      ...session,
      equipment: Array.from(session.equipment).sort(),
    }));
}
```

## 342. Curry

**Meta:** Free · JS functions · Medium

### Question Description

Implement `curry(func)` that converts a multi-argument function into a chain of single-argument (unary) calls until all expected arguments are collected.

### Input / Output

* **Input:** `const curriedJoin = curry((a, b, c) => `${a}_${b}_${c}`); curriedJoin(1)(2)(3);`
* **Output:** `'1_2_3'`

### Solution (JS)

```javascript
export function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    }
    return function (arg) {
      return curried.apply(this, args.concat(arg));
    };
  };
}
```

## 343. Curry II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `curryII(func)` that transforms a multi-argument function into a function that can be repeatedly called with **any number of arguments** at a time until all required parameters are supplied.

### Input / Output

* **Input:** `const add = curryII((a, b, c) => a + b + c); add(1, 2)(3); add(1)(2, 3);`
* **Output:** `6`, `6`

### Solution (JS)

```javascript
export function curryII(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    }
    return function (...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
}
```

## 344. jQuery Class Manipulation

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a jQuery-like `$(selector)` utility returning chainable methods `addClass`, `removeClass`, and `toggleClass` to manipulate CSS classes on a matched DOM element.

### Input / Output

* **Input:** `$('button').addClass('active').toggleClass('hidden').removeClass('old')`
* **Output:** Chainable object operating on the element's `classList`.

### Solution (JS)

```javascript
export function $(selector) {
  const element = document.querySelector(selector);

  const splitClasses = (className) =>
    className.trim().split(/\s+/).filter(Boolean);

  return {
    addClass(className) {
      if (element) element.classList.add(...splitClasses(className));
      return this;
    },
    removeClass(className) {
      if (element) element.classList.remove(...splitClasses(className));
      return this;
    },
    toggleClass(className, state) {
      if (element) {
        splitClasses(className).forEach((cls) => {
          element.classList.toggle(cls, state);
        });
      }
      return this;
    },
  };
}
```

## 345. Promise.all

**Meta:** Free · JS functions · Medium

### Question Description

Implement `promiseAll(iterable)` that resolves to an array of results in input order when all promises fulfill, or rejects immediately when any promise rejects.

### Input / Output

* **Input:** `await promiseAll([Promise.resolve(1), 2, Promise.resolve(3)])`
* **Output:** `[1, 2, 3]`

### Solution (JS)

```javascript
export function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const items = Array.from(iterable);
    if (items.length === 0) return resolve([]);

    const results = new Array(items.length);
    let unresolved = items.length;

    items.forEach((item, index) => {
      Promise.resolve(item).then((value) => {
        results[index] = value;
        unresolved--;
        if (unresolved === 0) resolve(results);
      }, reject);
    });
  });
}
```

## 346. getElementsByClassName

**Meta:** Free · JS functions · Medium

### Question Description

Implement `getElementsByClassName(element, classNames)` to return all descendant elements of `element` that contain **all** specified space-separated class names.

### Input / Output

* **Input:** `getElementsByClassName(document.body, 'foo bar')`
* **Output:** `Element[]`

### Solution (JS)

```javascript
export function getElementsByClassName(element, classNames) {
  const result = [];
  const targetClasses = classNames.trim().split(/\s+/).filter(Boolean);
  if (targetClasses.length === 0) return result;

  function traverse(el) {
    for (const child of el.children) {
      if (targetClasses.every((cls) => child.classList.contains(cls))) {
        result.push(child);
      }
      traverse(child);
    }
  }

  traverse(element);
  return result;
}
```

## 347. Promise.allSettled

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `promiseAllSettled(iterable)` that resolves to an array of outcome objects (`{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }`) once every input promise has settled.

### Input / Output

* **Input:** `await promiseAllSettled([Promise.resolve(1), Promise.reject('err')])`
* **Output:** `[{ status: 'fulfilled', value: 1 }, { status: 'rejected', reason: 'err' }]`

### Solution (JS)

```javascript
export function promiseAllSettled(iterable) {
  const items = Array.from(iterable);
  if (items.length === 0) return Promise.resolve([]);

  return new Promise((resolve) => {
    const results = new Array(items.length);
    let pending = items.length;

    items.forEach((item, index) => {
      Promise.resolve(item)
        .then(
          (value) => {
            results[index] = { status: 'fulfilled', value };
          },
          (reason) => {
            results[index] = { status: 'rejected', reason };
          }
        )
        .finally(() => {
          pending--;
          if (pending === 0) resolve(results);
        });
    });
  });
}
```

## 348. getElementsByTagName

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `getElementsByTagName(el, tagName)` to return all descendant elements of `el` matching `tagName` (case-insensitive).

### Input / Output

* **Input:** `getElementsByTagName(document.body, 'div')`
* **Output:** `Element[]`

### Solution (JS)

```javascript
export function getElementsByTagName(el, tagName) {
  const result = [];
  const targetTag = tagName.toUpperCase();

  function traverse(node) {
    for (const child of node.children) {
      if (child.tagName === targetTag) {
        result.push(child);
      }
      traverse(child);
    }
  }

  traverse(el);
  return result;
}
```

## 349. Sum

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `sum(number)` that can be called repeatedly with numbers and returns the running total when called with no arguments.

### Input / Output

* **Input:** `sum(1)(2)(3)()`
* **Output:** `6`

### Solution (JS)

```javascript
export function sum(value) {
  return function (next) {
    if (next === undefined) return value;
    return sum(value + next);
  };
}
```

## 350. Unique Array

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `uniqueArray(array)` to remove all duplicate values from an array while preserving order of first appearance.

### Input / Output

* **Input:** `uniqueArray([1, 2, 1, 3, 2])`
* **Output:** `[1, 2, 3]`

### Solution (JS)

```javascript
export function uniqueArray(array) {
  return Array.from(new Set(array));
}
```

## 351. jQuery.css

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a jQuery-like `$(selector)` function with a `.css(prop, value)` method that gets the computed style when `value` is omitted, or sets the inline style and returns `this` for chaining when `value` is provided.

### Input / Output

* **Input:** `$('button').css('color', 'red').css('color')`
* **Output:** `'red'`

### Solution (JS)

```javascript
export function $(selector) {
  const element = document.querySelector(selector);

  return {
    css(prop, value) {
      if (value === undefined) {
        if (!element) return undefined;
        const val = element.style[prop];
        return val === '' ? undefined : val;
      }
      if (element) {
        element.style[prop] = value;
      }
      return this;
    },
  };
}
```

## 352. Squash Object

**Meta:** Free · JS functions · Medium

### Question Description

Implement `squashObject(obj)` that flattens a nested object into a single-level object with dot-delimited keys (skipping empty string keys).

### Input / Output

* **Input:** `squashObject({ a: 5, b: { c: 6, d: { e: 7 } } })`
* **Output:** `{ a: 5, 'b.c': 6, 'b.d.e': 7 }`

### Solution (JS)

```javascript
export function squashObject(obj) {
  function squashImpl(current, path, output) {
    for (const [key, value] of Object.entries(current)) {
      if (typeof value !== 'object' || value === null) {
        output[path.concat(key).filter(Boolean).join('.')] = value;
      } else {
        squashImpl(value, path.concat(key), output);
      }
    }
    return output;
  }

  return squashImpl(obj, [], {});
}
```

## 353. HTML Serializer

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `serializeHTML(element)` to convert a nested JS object representing an HTML tree `{ tag, children }` into a formatted, indented HTML string (using `\t` per nesting level).

### Input / Output

* **Input:** `serializeHTML({ tag: 'div', children: [{ tag: 'span', children: ['Hello'] }] })`
* **Output:** `'<div>\n\t<span>\n\t\tHello\n\t</span>\n</div>'`

### Solution (JS)

```javascript
export function serializeHTML(element, indent = '\t') {
  function traverse(el, depth = 0) {
    const pad = indent.repeat(depth);
    if (typeof el === 'string') {
      return `${pad}${el}`;
    }
    const children = el.children
      .map((child) => traverse(child, depth + 1))
      .join('\n');
    return `${pad}<${el.tag}>\n${children}\n${pad}</${el.tag}>`;
  }

  return traverse(element, 0);
}
```

## 354. JSON.stringify

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `jsonStringify(value)` that converts a JSON-serializable JavaScript value (primitives, arrays, plain objects) into a JSON string.

### Input / Output

* **Input:** `jsonStringify({ foo: 'bar', arr: [1, true, null] })`
* **Output:** `'{"foo":"bar","arr":[1,true,null]}'`

### Solution (JS)

```javascript
export function jsonStringify(value) {
  if (Array.isArray(value)) {
    const items = value.map((item) => jsonStringify(item));
    return `[${items.join(',')}]`;
  }

  if (typeof value === 'object' && value !== null) {
    const entries = Object.entries(value).map(
      ([k, v]) => `"${k}":${jsonStringify(v)}`
    );
    return `{${entries.join(',')}}`;
  }

  if (typeof value === 'string') {
    return `"${value}"`;
  }

  return String(value);
}
```

## 355. JSON.stringify II

**Meta:** Premium · JS functions · Hard

### Question Description

Extend `jsonStringify` to handle edge cases like `undefined`, functions, `Symbol`, `NaN`, `Infinity`, `Date` (via `toJSON`), string escaping, and circular reference detection (throwing `TypeError`).

### Input / Output

* **Input:** `jsonStringifyII({ a: undefined, b: NaN, c: Infinity, d: 'hi' })`
* **Output:** `'{"b":null,"c":null,"d":"hi"}'`

### Solution (JS)

```javascript
export function jsonStringifyII(value) {
  const seen = new Set();

  function stringify(val) {
    if (val === null) return 'null';
    const type = typeof val;

    if (type === 'number') {
      return Number.isFinite(val) ? String(val) : 'null';
    }
    if (type === 'boolean') return String(val);
    if (type === 'string') return `"${val.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
    if (type === 'undefined' || type === 'function' || type === 'symbol') {
      return undefined;
    }

    if (typeof val.toJSON === 'function') {
      return stringify(val.toJSON());
    }

    if (seen.has(val)) {
      throw new TypeError('Converting circular structure to JSON');
    }
    seen.add(val);

    let result;
    if (Array.isArray(val)) {
      const items = val.map((item) => {
        const res = stringify(item);
        return res === undefined ? 'null' : res;
      });
      result = `[${items.join(',')}]`;
    } else {
      const pairs = [];
      for (const [k, v] of Object.entries(val)) {
        const res = stringify(v);
        if (res !== undefined) {
          pairs.push(`"${k}":${res}`);
        }
      }
      result = `{${pairs.join(',')}}`;
    }

    seen.delete(val);
    return result;
  }

  return stringify(value);
}
```

## 356. Deep Clone II

**Meta:** Premium · JS functions · Hard

### Question Description

Implement `deepCloneII(value)` to perform a deep copy of JavaScript values including objects, arrays, `Date`, `RegExp`, `Map`, `Set`, and safely handle **circular references**.

### Input / Output

* **Input:** `const a = {}; a.self = a; const b = deepCloneII(a);`
* **Output:** `b !== a` and `b.self === b`

### Solution (JS)

```javascript
export function deepCloneII(value, cache = new WeakMap()) {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (cache.has(value)) {
    return cache.get(value);
  }
  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) return new RegExp(value.source, value.flags);

  if (value instanceof Map) {
    const clone = new Map();
    cache.set(value, clone);
    value.forEach((v, k) => clone.set(deepCloneII(k, cache), deepCloneII(v, cache)));
    return clone;
  }

  if (value instanceof Set) {
    const clone = new Set();
    cache.set(value, clone);
    value.forEach((v) => clone.add(deepCloneII(v, cache)));
    return clone;
  }

  const clone = Array.isArray(value) ? [] : {};
  cache.set(value, clone);

  for (const key of Object.keys(value)) {
    clone[key] = deepCloneII(value[key], cache);
  }

  return clone;
}
```

## 357. Deep Clone

**Meta:** Free · JS functions · Medium

### Question Description

Implement `deepClone(value)` to perform a deep copy of a JSON-serializable JavaScript value (primitives, arrays, and plain objects).

### Input / Output

* **Input:** `deepClone({ user: { role: 'admin' }, tags: ['a', 'b'] })`
* **Output:** Deeply copied independent object.

### Solution (JS)

```javascript
export function deepClone(value) {
  if (typeof value !== 'object' || value === null) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => deepClone(item));
  }

  const cloned = {};
  for (const [key, val] of Object.entries(value)) {
    cloned[key] = deepClone(val);
  }
  return cloned;
}
```

## 358. Array.prototype.map

**Meta:** Easy · JS functions · Easy

### Question Description

Implement a polyfill `myMap(callbackFn, thisArg)` on `Array.prototype`.

### Input / Output

* **Input:** `[1, 2, 3].myMap((x) => x * 2)`
* **Output:** `[2, 4, 6]`

### Solution (JS)

```javascript
Array.prototype.myMap = function (callbackFn, thisArg) {
  const len = this.length;
  const result = new Array(len);

  for (let i = 0; i < len; i++) {
    if (Object.hasOwn(this, i)) {
      result[i] = callbackFn.call(thisArg, this[i], i, this);
    }
  }

  return result;
};
```

## 359. List Format

**Meta:** Free · JS functions · Medium

### Question Description

Implement `listFormat(items, options)` to format an array of strings into a readable list with options for `sorted`, `unique`, and `length` (truncating remaining items as `"N other(s)"`).

### Input / Output

* **Input:** `listFormat(['Bob', 'Ben', 'Tim', 'Jane'], { length: 3 })`
* **Output:** `'Bob, Ben, Tim and 1 other'`

### Solution (JS)

```javascript
export function listFormat(itemsParam, options = {}) {
  let items = itemsParam.filter((item) => !!item);

  if (options.unique) {
    items = Array.from(new Set(items));
  }

  if (options.sorted) {
    items = [...items].sort();
  }

  if (items.length === 0) return '';
  if (items.length === 1) return items[0];

  if (options.length && options.length > 0 && options.length < items.length) {
    const firstSection = items.slice(0, options.length).join(', ');
    const count = items.length - options.length;
    const secondSection = `${count} ${count === 1 ? 'other' : 'others'}`;
    return `${firstSection} and ${secondSection}`;
  }

  const firstSection = items.slice(0, -1).join(', ');
  const last = items[items.length - 1];
  return `${firstSection} and ${last}`;
}
```

## 360. Array.prototype.square

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a custom `Array.prototype.square()` method that returns a new array with every element squared, without mutating the original array.

### Input / Output

* **Input:** `[1, 2, 3, 4].square()`
* **Output:** `[1, 4, 9, 16]`

### Solution (JS)

```javascript
Array.prototype.square = function () {
  return this.map((el) => el * el);
};
```
