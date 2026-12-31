# 3

**1. jQuery Class Manipulation**

* **Prompt:** Implement a set of jQuery-like functions (`addClass`, `removeClass`, `toggleClass`) to manipulate CSS classes on a DOM element.
* **Example:**

```javascript
function $(el) {
  return {
    addClass(cls) {
      el.classList.add(cls);
      return this;
    },
    removeClass(cls) {
      el.classList.remove(cls);
      return this;
    },
    toggleClass(cls) {
      el.classList.toggle(cls);
      return this;
    }
  };
}

// Usage:
// const btn = document.querySelector('button');
// $(btn).addClass('primary').toggleClass('active');

```

---

**2. Promise.all**

* **Prompt:** Implement `promiseAll(iterable)` that resolves to an array of results if all input promises resolve, or rejects immediately if any promise rejects.
* **Example:**

```javascript
function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const promises = Array.from(iterable);
    if (promises.length === 0) return resolve([]);
    
    const results = [];
    let completed = 0;
    
    promises.forEach((p, index) => {
      Promise.resolve(p).then((val) => {
        results[index] = val;
        completed += 1;
        if (completed === promises.length) resolve(results);
      }).catch(reject);
    });
  });
}

// Usage:
// promiseAll([Promise.resolve(1), 2, Promise.resolve(3)]).then(console.log); // [1, 2, 3]

```

---

**3. getElementsByClassName**

* **Prompt:** Implement a recursive DOM traversal function that returns all elements containing a specified class name.
* **Example:**

```javascript
function getElementsByClassName(root, className) {
  const elements = [];
  
  function traverse(node) {
    if (!node) return;
    if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains(className)) {
      elements.push(node);
    }
    for (const child of node.children) {
      traverse(child);
    }
  }
  
  traverse(root);
  return elements;
}

// Usage:
// const cards = getElementsByClassName(document.body, 'card');

```

---

**4. Promise.allSettled**

* **Prompt:** Implement `promiseAllSettled(iterable)` that returns a promise resolving after all input promises settle, returning objects with status and value/reason.
* **Example:**

```javascript
function promiseAllSettled(iterable) {
  return Promise.all(
    Array.from(iterable).map((item) =>
      Promise.resolve(item)
        .then((value) => ({ status: 'fulfilled', value }))
        .catch((reason) => ({ status: 'rejected', reason }))
    )
  );
}

// Usage:
// promiseAllSettled([Promise.resolve(1), Promise.reject('error')]).then(console.log);
// Output: [{ status: 'fulfilled', value: 1 }, { status: 'rejected', reason: 'error' }]

```

---

**5. getElementsByTagName**

* **Prompt:** Implement a DOM traversal function that returns all descendant elements matching a given tag name (case-insensitive).
* **Example:**

```javascript
function getElementsByTagName(root, tagName) {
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

  traverse(root);
  return result;
}

// Usage:
// const buttons = getElementsByTagName(document.body, 'button');

```

---

**6. Sum (Currying)**

* **Prompt:** Implement an accumulator function `sum(a)(b)...()` that adds numbers continuously and returns the final sum when called without arguments.
* **Example:**

```javascript
function sum(a) {
  if (a === undefined) return 0;
  return function next(b) {
    if (b === undefined) return a;
    a += b;
    return next;
  };
}

// Usage:
// sum(1)(2)(3)(); // 6
// sum();          // 0

```

---

**7. Unique Array**

* **Prompt:** Implement `uniqueArray(arr)` to remove all duplicate elements from an array while preserving original order.
* **Example:**

```javascript
function uniqueArray(arr) {
  return Array.from(new Set(arr));
}

// Usage:
// uniqueArray([1, 2, 2, 3, 4, 4, 1]); // [1, 2, 3, 4]

```

---

**8. jQuery.css**

* **Prompt:** Implement a helper function `css(el, prop, val)` that gets or sets style properties on a DOM element.
* **Example:**

```javascript
function css(el, prop, val) {
  if (typeof prop === 'object') {
    Object.entries(prop).forEach(([key, value]) => {
      el.style[key] = value;
    });
    return;
  }
  if (val === undefined) {
    return window.getComputedStyle(el)[prop];
  }
  el.style[prop] = val;
}

// Usage:
// css(el, 'color', 'red');
// css(el, { fontSize: '16px', margin: '0' });

```

---

**9. Squash Object**

* **Prompt:** Implement `squashObject(obj)` to flatten a deeply nested object into a single-depth object using dot-separated keys.
* **Example:**

```javascript
function squashObject(obj, prefix = '', res = {}) {
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
    const path = prefix ? (key ? `${prefix}.${key}` : prefix) : key;
    
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      squashObject(obj[key], path, res);
    } else {
      res[path] = obj[key];
    }
  }
  return res;
}

// Usage:
// squashObject({ a: { b: { c: 1 } }, d: 2 }); // { "a.b.c": 1, "d": 2 }

```

---

**10. HTML Serializer**

* **Prompt:** Implement a function that converts a nested JavaScript object tree representing HTML into an indented string.
* **Example:**

```javascript
function serializeHTML(node, indent = 0) {
  const spaces = ' '.repeat(indent);
  if (typeof node === 'string') return `${spaces}${node}`;
  
  const { tag, children = [] } = node;
  if (!children.length) return `${spaces}<${tag}></${tag}>`;

  const childStr = children.map(c => serializeHTML(c, indent + 2)).join('\n');
  return `${spaces}<${tag}>\n${childStr}\n${spaces}</${tag}>`;
}

// Usage:
// serializeHTML({ tag: 'div', children: [{ tag: 'p', children: ['Hi'] }] });
// Output:
// <div>
//   <p>
//     Hi
//   </p>
// </div>

```

---

**11. JSON.stringify / JSON.stringify II**

* **Prompt:** Implement a custom `customStringify(value)` that converts JS values to a valid JSON string (handling recursion, arrays, objects, strings, and circular references for II).
* **Example:**

```javascript
function customStringify(value, seen = new WeakSet()) {
  if (value === null) return 'null';
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (typeof value === 'string') return `"${value}"`;
  
  if (typeof value === 'object') {
    if (seen.has(value)) throw new TypeError('Converting circular structure to JSON');
    seen.add(value);

    if (Array.isArray(value)) {
      const items = value.map(item => customStringify(item, seen) || 'null');
      return `[${items.join(',')}]`;
    }

    const entries = Object.entries(value)
      .filter(([_, v]) => typeof v !== 'function' && typeof v !== 'undefined')
      .map(([k, v]) => `"${k}":${customStringify(v, seen)}`);
    return `{${entries.join(',')}}`;
  }
  return undefined;
}

// Usage:
// customStringify({ name: "Alex", scores: [10, 20] }); // '{"name":"Alex","scores":[10,20]}'

```

---

**12. Deep Clone / Deep Clone II**

* **Prompt:** Implement `deepClone(value)` to clone nested objects, arrays, and primitive values, with support for circular references using a cache map.
* **Example:**

```javascript
function deepClone(value, map = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (map.has(value)) return map.get(value);

  const clone = Array.isArray(value) ? [] : {};
  map.set(value, clone);

  for (const key of Object.keys(value)) {
    clone[key] = deepClone(value[key], map);
  }
  return clone;
}

// Usage:
// const obj = { a: 1 }; obj.self = obj;
// const copy = deepClone(obj); // Handles circular link safely

```

---

**13. Array.prototype.map**

* **Prompt:** Implement `myMap(callback, thisArg)` on the Array prototype to transform array items without using the built-in `.map`.
* **Example:**

```javascript
Array.prototype.myMap = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }
  return result;
};

// Usage:
// [1, 2, 3].myMap(x => x * 2); // [2, 4, 6]

```

---

**14. List Format**

* **Prompt:** Implement a function `listFormat(items, options)` that joins a list of strings into natural readable text with conjunctions (e.g., "A, B, and C").
* **Example:**

```javascript
function listFormat(items, { conjunction = 'and', unique = false } = {}) {
  let list = items.filter(Boolean);
  if (unique) list = [...new Set(list)];
  if (list.length === 0) return '';
  if (list.length === 1) return list[0];
  if (list.length === 2) return `${list[0]} ${conjunction} ${list[1]}`;
  
  return `${list.slice(0, -1).join(', ')}, ${conjunction} ${list[list.length - 1]}`;
}

// Usage:
// listFormat(['Apple', 'Banana', 'Orange']); // "Apple, Banana, and Orange"

```

---

**15. Array.prototype.square**

* **Prompt:** Implement a custom prototype method `square()` that returns a new array with every element squared.
* **Example:**

```javascript
Array.prototype.square = function () {
  return this.map(num => num * num);
};

// Usage:
// [1, 2, 3, 4].square(); // [1, 4, 9, 16]

```

---

**16. Array.prototype.reduce**

* **Prompt:** Implement `myReduce(callback, initialValue)` on the Array prototype.
* **Example:**

```javascript
Array.prototype.myReduce = function (callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;

  if (accumulator === undefined) {
    if (this.length === 0) throw new TypeError('Reduce of empty array with no initial value');
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }
  return accumulator;
};

// Usage:
// [1, 2, 3, 4].myReduce((sum, x) => sum + x, 0); // 10

```

---

**17. Classnames**

* **Prompt:** Implement the `classNames(...args)` utility to conditionally join class name strings, objects, and nested arrays.
* **Example:**

```javascript
function classNames(...args) {
  const classes = [];

  for (const arg of args) {
    if (!arg) continue;
    if (typeof arg === 'string' || typeof arg === 'number') {
      classes.push(arg);
    } else if (Array.isArray(arg)) {
      const inner = classNames(...arg);
      if (inner) classes.push(inner);
    } else if (typeof arg === 'object') {
      for (const [key, value] of Object.entries(arg)) {
        if (value) classes.push(key);
      }
    }
  }
  return classes.join(' ');
}

// Usage:
// classNames('foo', { bar: true, duck: false }, ['baz', { nested: true }]);
// Output: "foo bar baz nested"

```

---

**18. Flatten**

* **Prompt:** Implement `flatten(arr)` to recursively flatten an arbitrarily deep nested array into a single dimension.
* **Example:**

```javascript
function flatten(arr) {
  return arr.reduce((acc, item) => {
    return acc.concat(Array.isArray(item) ? flatten(item) : item);
  }, []);
}

// Usage:
// flatten([1, [2, [3, [4]], 5]]); // [1, 2, 3, 4, 5]

```

---

**19. Debounce**

* **Prompt:** Implement a `debounce(fn, delay)` function that postpones execution until after `delay` milliseconds have elapsed since the last time it was invoked.
* **Example:**

```javascript
function debounce(fn, delay) {
  let timerId = null;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// Usage:
// const log = debounce(() => console.log('Typed!'), 300);
// window.addEventListener('input', log);

```

---

**20. Throttle**

* **Prompt:** Implement a `throttle(fn, interval)` wrapper ensuring the target function runs at most once per every specified interval.
* **Example:**

```javascript
function throttle(fn, interval) {
  let shouldWait = false;
  return function (...args) {
    if (shouldWait) return;
    fn.apply(this, args);
    shouldWait = true;
    setTimeout(() => {
      shouldWait = false;
    }, interval);
  };
}

// Usage:
// const onScroll = throttle(() => console.log('Scrolled!'), 200);
// window.addEventListener('scroll', onScroll);

```

---

**21. Type Utilities**

* **Prompt:** Implement helper functions (e.g., `isNumber`, `isObject`, `isPlainObject`, `isNull`, `isBoolean`) that reliably check JavaScript variable types.
* **Example:**

```javascript
const isType = {
  isObject: (val) => val !== null && typeof val === 'object',
  isPlainObject: (val) => Object.prototype.toString.call(val) === '[object Object]',
  isNumber: (val) => typeof val === 'number' && !isNaN(val),
  isNull: (val) => val === null,
  isUndefined: (val) => val === undefined
};

// Usage:
// isType.isPlainObject({}); // true
// isType.isNumber(NaN);     // false

```

---

**22. Table of Contents**

* **Prompt:** Implement a parser that scans heading elements (`h1`–`h6`) in a document and returns a nested table of contents object list.
* **Example:**

```javascript
function getTableOfContents(root) {
  const headings = root.querySelectorAll('h1, h2, h3, h4, h5, h6');
  return Array.from(headings).map(h => ({
    level: parseInt(h.tagName[1], 10),
    text: h.textContent.trim()
  }));
}

// Usage:
// getTableOfContents(document.body);
// Output: [{ level: 1, text: "Introduction" }, { level: 2, text: "Background" }]

```

---

**23. Get (Lodash _.get)**

* **Prompt:** Implement a utility `get(object, path, defaultValue)` to safely access a deeply nested property using dot-paths or array paths without throwing errors.
* **Example:**

```javascript
function get(object, path, defaultValue) {
  const keys = Array.isArray(path) ? path : path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let result = object;

  for (const key of keys) {
    if (result == null) return defaultValue;
    result = result[key];
  }
  return result === undefined ? defaultValue : result;
}

// Usage:
// get({ a: [{ b: { c: 3 } }] }, 'a[0].b.c');      // 3
// get({ a: { b: 2 } }, 'a.c.d', 'fallback');      // "fallback"

```

---

**24. Identical DOM Trees**

* **Prompt:** Implement a function `isSameTree(nodeA, nodeB)` that compares two DOM trees and returns `true` if they share identical node types, attributes, tag names, text content, and child hierarchies.
* **Example:**

```javascript
function isSameTree(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) return false;
  
  if (a.nodeType === Node.TEXT_NODE) {
    return a.textContent === b.textContent;
  }
  
  if (a.attributes.length !== b.attributes.length) return false;
  for (const attr of a.attributes) {
    if (b.getAttribute(attr.name) !== attr.value) return false;
  }

  if (a.children.length !== b.children.length) return false;
  for (let i = 0; i < a.children.length; i++) {
    if (!isSameTree(a.children[i], b.children[i])) return false;
  }

  return true;
}

// Usage:
// isSameTree(document.getElementById('tree1'), document.getElementById('tree2'));

```
