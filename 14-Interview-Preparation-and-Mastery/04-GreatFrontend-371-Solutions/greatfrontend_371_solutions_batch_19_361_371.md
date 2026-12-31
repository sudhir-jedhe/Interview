# GreatFrontEnd 371 Solutions — Batch 19 (Questions 361–371)

This final file covers questions **361 to 371** with their title, question description, input/output examples, and JavaScript implementations.

## 361. Array.prototype.reduce

**Meta:** Free · JS functions · Easy

### Question Description

Implement a polyfill `myReduce(callbackFn, initialValue)` on `Array.prototype`. It should handle sparse arrays, optional `initialValue`, and throw a `TypeError` when called on an empty array with no `initialValue`.

### Input / Output

* **Input:** `[1, 2, 3, 4].myReduce((acc, curr) => acc + curr, 0)`

* **Output:** `10`

### Solution (JS)

```javascript
Array.prototype.myReduce = function (callbackFn, initialValue) {
  const noInitialValue = initialValue === undefined;
  const len = this.length;

  if (noInitialValue && len === 0) {
    throw new TypeError('Reduce of empty array with no initial value');
  }

  let acc = noInitialValue ? this[0] : initialValue;
  const startingIndex = noInitialValue ? 1 : 0;

  for (let i = startingIndex; i < len; i++) {
    if (Object.hasOwn(this, i)) {
      acc = callbackFn(acc, this[i], i, this);
    }
  }

  return acc;
};
```

## 362. Classnames

**Meta:** Free · JS functions · Medium

### Question Description

Implement `classNames(...args)` to conditionally join CSS class names together. Supports strings, numbers, arrays (nested), and objects (keys included when values are truthy).

### Input / Output

* **Input:** `classNames('foo', { bar: true, duck: false }, ['baz', { qux: true }])`

* **Output:** `'foo bar baz qux'`

### Solution (JS)

```javascript
export function classNames(...args) {
  const classes = [];

  for (const arg of args) {
    if (!arg) continue;
    const argType = typeof arg;

    if (argType === 'string' || argType === 'number') {
      classes.push(arg);
    } else if (Array.isArray(arg)) {
      if (arg.length) {
        const inner = classNames(...arg);
        if (inner) classes.push(inner);
      }
    } else if (argType === 'object') {
      for (const [key, value] of Object.entries(arg)) {
        if (value) classes.push(key);
      }
    }
  }

  return classes.join(' ');
}
```

## 363. Flatten

**Meta:** Free · JS functions · Medium

### Question Description

Implement `flatten(value)` that recursively flattens a nested array into a single-level array.

### Input / Output

* **Input:** `flatten([1, [2, [3, [4]], 5]])`

* **Output:** `[1, 2, 3, 4, 5]`

### Solution (JS)

```javascript
export function flatten(value) {
  const result = [];
  const stack = [...value];

  while (stack.length > 0) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      stack.push(...item);
    } else {
      result.push(item);
    }
  }

  return result.reverse();
}
```

## 364. Debounce

**Meta:** Free · JS functions · Medium

### Question Description

Implement `debounce(func, wait)` that delays invoking `func` until after `wait` milliseconds have elapsed since the last time the debounced function was invoked. Preserves `this` context and arguments.

### Input / Output

* **Input:** `const debounced = debounce(fn, 100);`

* **Output:** Debounced function.

### Solution (JS)

```javascript
export function debounce(func, wait) {
  let timeoutId = null;

  return function (...args) {
    const context = this;
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      timeoutId = null;
      func.apply(context, args);
    }, wait);
  };
}
```

## 365. Throttle

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `throttle(func, wait)` that limits the execution of `func` to at most once every `wait` milliseconds.

### Input / Output

* **Input:** `const throttled = throttle(fn, 100);`

* **Output:** Throttled function.

### Solution (JS)

```javascript
export function throttle(func, wait) {
  let shouldThrottle = false;

  return function (...args) {
    if (shouldThrottle) return;

    shouldThrottle = true;
    setTimeout(() => {
      shouldThrottle = false;
    }, wait);

    func.apply(this, args);
  };
}
```

## 366. Type Utilities

**Meta:** Free · JS functions · Easy

### Question Description

Implement utility functions to determine primitive variable types in JavaScript: `isBoolean`, `isNumber`, `isNull`, `isString`, `isSymbol`, and `isUndefined`.

### Input / Output

* **Input:** Any JavaScript value.

* **Output:** `boolean`

### Solution (JS)

```javascript
export function isBoolean(value) {
  return value === true || value === false;
}

export function isNumber(value) {
  return typeof value === 'number';
}

export function isNull(value) {
  return value === null;
}

export function isString(value) {
  return typeof value === 'string';
}

export function isSymbol(value) {
  return typeof value === 'symbol';
}

export function isUndefined(value) {
  return value === undefined;
}
```

## 367. Table of Contents

**Meta:** Premium · JS functions · Hard

### Question Description

Implement `tableOfContents(doc)` that takes a DOM `Document` (or container element) and constructs a nested HTML table of contents string (`<ul>` / `<li>`) from all heading tags (`<h1>`–`<h6>`) in document order.

### Input / Output

* **Input:** `<h1>Title</h1><h2>Section 1</h2><h3>Sub 1.1</h3><h2>Section 2</h2>`

* **Output:** `'<ul><li>Title<ul><li>Section 1<ul><li>Sub 1.1</li></ul></li><li>Section 2</li></ul></li></ul>'`

### Solution (JS)

```javascript
export function tableOfContents(doc) {
  const headings = Array.from(doc.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  if (headings.length === 0) return '';

  const root = { level: 0, text: '', children: [] };
  const stack = [root];

  for (const heading of headings) {
    const level = Number(heading.tagName.slice(1));
    const node = { level, text: heading.textContent.trim(), children: [] };

    while (stack.length > 1 && stack[stack.length - 1].level >= level) {
      stack.pop();
    }

    stack[stack.length - 1].children.push(node);
    stack.push(node);
  }

  function render(nodes) {
    if (nodes.length === 0) return '';
    const items = nodes
      .map((n) => `<li>${n.text}${render(n.children)}</li>`)
      .join('');
    return `<ul>${items}</ul>`;
  }

  return render(root.children);
}
```

## 368. Get

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `get(objectParam, pathParam, defaultValue)` to safely access a nested property value in an object using either a dot-delimited string path or an array of keys.

### Input / Output

* **Input:** `get({ a: { b: { c: 42 } } }, 'a.b.c')` → `42` | `get({ a: 1 }, 'a.b', 'fallback')` → `'fallback'`

* **Output:** Resolved value or `defaultValue`.

### Solution (JS)

```javascript
export function get(objectParam, pathParam, defaultValue) {
  const path = Array.isArray(pathParam) ? pathParam : pathParam.split('.');
  let index = 0;
  let current = objectParam;

  while (current != null && index < path.length) {
    current = current[String(path[index])];
    index++;
  }

  const value = index && index === path.length ? current : undefined;
  return value !== undefined ? value : defaultValue;
}
```

## 369. Identical DOM Trees

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `isSameTree(nodeA, nodeB)` to determine whether two DOM trees are structurally identical with the same tag names, attributes, text content, and children in the exact same order.

### Input / Output

* **Input:** `(nodeA: Node, nodeB: Node)`

* **Output:** `boolean`

### Solution (JS)

```javascript
export function isSameTree(nodeA, nodeB) {
  if (nodeA === nodeB) return true;
  if (!nodeA || !nodeB) return false;
  if (nodeA.nodeType !== nodeB.nodeType) return false;

  if (nodeA.nodeType === Node.TEXT_NODE || nodeA.nodeType === Node.COMMENT_NODE) {
    return nodeA.textContent === nodeB.textContent;
  }

  if (nodeA.tagName !== nodeB.tagName) return false;

  const attrsA = nodeA.attributes;
  const attrsB = nodeB.attributes;
  if (attrsA.length !== attrsB.length) return false;

  for (let i = 0; i < attrsA.length; i++) {
    const name = attrsA[i].name;
    if (!nodeB.hasAttribute(name) || nodeA.getAttribute(name) !== nodeB.getAttribute(name)) {
      return false;
    }
  }

  if (nodeA.childNodes.length !== nodeB.childNodes.length) return false;
  for (let i = 0; i < nodeA.childNodes.length; i++) {
    if (!isSameTree(nodeA.childNodes[i], nodeB.childNodes[i])) {
      return false;
    }
  }

  return true;
}
```

## 370. Type Utilities II

**Meta:** Free · JS functions · Easy

### Question Description

Implement utility functions to determine non-primitive variable types in JavaScript: `isArray`, `isFunction`, `isObject`, and `isPlainObject`.

### Input / Output

* **Input:** Any JavaScript value.

* **Output:** `boolean`

### Solution (JS)

```javascript
export function isArray(value) {
  return Array.isArray(value);
}

export function isFunction(value) {
  return typeof value === 'function';
}

export function isObject(value) {
  if (value == null) return false;
  const type = typeof value;
  return type === 'object' || type === 'function';
}

export function isPlainObject(value) {
  if (value == null || typeof value !== 'object') return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === null || prototype === Object.prototype;
}
```

## 371. Matrix Spiral Traversal

**Meta:** Free · Algo coding · Medium

### Question Description

Given an `m x n` 2D matrix, implement a function to traverse and return all elements of the matrix in clockwise spiral order.

### Input / Output

* **Input:** `spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]])`

* **Output:** `[1, 2, 3, 6, 9, 8, 7, 4, 5]`

### Solution (JS)

```javascript
export function spiralOrder(matrix) {
  if (!matrix || matrix.length === 0 || matrix[0].length === 0) {
    return [];
  }

  const result = [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let col = left; col <= right; col++) {
      result.push(matrix[top][col]);
    }
    top++;

    for (let row = top; row <= bottom; row++) {
      result.push(matrix[row][right]);
    }
    right--;

    if (top <= bottom) {
      for (let col = right; col >= left; col--) {
        result.push(matrix[bottom][col]);
      }
      bottom--;
    }

    if (left <= right) {
      for (let row = bottom; row >= top; row--) {
        result.push(matrix[row][left]);
      }
      left++;
    }
  }

  return result;
}
```
