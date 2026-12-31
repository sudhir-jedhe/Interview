# GreatFrontEnd 371 Solutions — Batch 2 (Questions 21–40)

This file covers questions **21 to 40** with their title, question description, input/output examples, and JavaScript implementations.

## 21. Superjson

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `serialize` and `deserialize` functions that can stringify and restore values `JSON.stringify()` cannot handle natively (e.g., `undefined`, `Date`, `RegExp`, `BigInt`, `NaN`, `Infinity`, `-Infinity`).

### Input / Output

* **Input:** `serialize(value: any)` / `deserialize(str: string)`
* **Output:** JSON string / reconstructed original JavaScript value.

### Solution (JS)

```javascript
export function serialize(value) {
  return JSON.stringify(value, (_key, val) => {
    if (val === undefined) return { __type: 'undefined' };
    if (typeof val === 'bigint') return { __type: 'bigint', value: val.toString() };
    if (typeof val === 'number') {
      if (Number.isNaN(val)) return { __type: 'number', value: 'NaN' };
      if (val === Infinity) return { __type: 'number', value: 'Infinity' };
      if (val === -Infinity) return { __type: 'number', value: '-Infinity' };
    }
    if (val instanceof Date) return { __type: 'Date', value: val.toISOString() };
    if (val instanceof RegExp) {
      return { __type: 'RegExp', source: val.source, flags: val.flags };
    }
    return val;
  });
}

export function deserialize(str) {
  return JSON.parse(str, (_key, val) => {
    if (val && typeof val === 'object' && '__type' in val) {
      switch (val.__type) {
        case 'undefined':
          return undefined;
        case 'bigint':
          return BigInt(val.value);
        case 'number':
          return Number(val.value);
        case 'Date':
          return new Date(val.value);
        case 'RegExp':
          return new RegExp(val.source, val.flags);
      }
    }
    return val;
  });
}
```

## 22. Template Engine

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a basic templating engine with Mustache-like `{{key}}` placeholders that substitutes values from a data object.

### Input / Output

* **Input:** `render('Hello, {{name}}!', { name: 'Ada' })`
* **Output:** `'Hello, Ada!'`

### Solution (JS)

```javascript
export function render(template, data = {}) {
  return template.replace(/\{\{\s*([^}\s]+)\s*\}\}/g, (_match, key) => {
    return key in data ? String(data[key]) : '';
  });
}
```

## 23. localStorage With Expiry

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a class that wraps `localStorage` and adds key expiration (TTL in milliseconds). Expired keys should be removed and return `null` when accessed.

### Input / Output

* **Input:** `store.setItem(key, value, ttlMs)` / `store.getItem(key)`
* **Output:** Stored value if unexpired, otherwise `null`.

### Solution (JS)

```javascript
export class ExpiringStorage {
  setItem(key, value, maxAgeMs) {
    const entry = {
      value,
      expiry: maxAgeMs != null ? Date.now() + maxAgeMs : null,
    };
    localStorage.setItem(key, JSON.stringify(entry));
  }

  getItem(key) {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    try {
      const entry = JSON.parse(raw);
      if (entry.expiry !== null && Date.now() > entry.expiry) {
        localStorage.removeItem(key);
        return null;
      }
      return entry.value;
    } catch {
      return null;
    }
  }

  removeItem(key) {
    localStorage.removeItem(key);
  }

  clear() {
    localStorage.clear();
  }
}
```

## 24. Superjson II

**Meta:** Premium · JS functions · Hard

### Question Description

Extend the `serialize` and `deserialize` APIs to support `Map` and `Set` while preserving insertion order (including nested structures).

### Input / Output

* **Input:** `serialize(new Map([['a', new Set([1, 2])]]))`
* **Output:** Reconstructed `Map` / `Set` with exact insertion order.

### Solution (JS)

```javascript
export function serializeII(value) {
  function encode(val) {
    if (val instanceof Map) {
      return {
        __type: 'Map',
        entries: Array.from(val.entries()).map(([k, v]) => [encode(k), encode(v)]),
      };
    }
    if (val instanceof Set) {
      return {
        __type: 'Set',
        values: Array.from(val.values()).map((v) => encode(v)),
      };
    }
    if (val instanceof Date) return { __type: 'Date', value: val.toISOString() };
    if (val instanceof RegExp) {
      return { __type: 'RegExp', source: val.source, flags: val.flags };
    }
    if (typeof val === 'bigint') return { __type: 'bigint', value: val.toString() };
    if (val === undefined) return { __type: 'undefined' };
    if (Array.isArray(val)) return val.map(encode);
    if (val && typeof val === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(val)) out[k] = encode(v);
      return out;
    }
    return val;
  }
  return JSON.stringify(encode(value));
}

export function deserializeII(str) {
  function decode(val) {
    if (Array.isArray(val)) return val.map(decode);
    if (val && typeof val === 'object') {
      if (val.__type === 'Map') {
        return new Map(val.entries.map(([k, v]) => [decode(k), decode(v)]));
      }
      if (val.__type === 'Set') {
        return new Set(val.values.map(decode));
      }
      if (val.__type === 'Date') return new Date(val.value);
      if (val.__type === 'RegExp') return new RegExp(val.source, val.flags);
      if (val.__type === 'bigint') return BigInt(val.value);
      if (val.__type === 'undefined') return undefined;
      const out = {};
      for (const [k, v] of Object.entries(val)) out[k] = decode(v);
      return out;
    }
    return val;
  }
  return decode(JSON.parse(str));
}
```

## 25. Corresponding Node Across Pages

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a function that finds the corresponding DOM node in `rootB` given a target node inside an identically structured `rootA`.

### Input / Output

* **Input:** `(rootA: Node, rootB: Node, target: Node)`
* **Output:** Corresponding `Node` in `rootB`, or `null` if not found.

### Solution (JS)

```javascript
export function findCorrespondingNode(rootA, rootB, target) {
  const path = [];
  let curr = target;

  while (curr && curr !== rootA) {
    const parent = curr.parentNode;
    if (!parent) return null;
    path.push(Array.prototype.indexOf.call(parent.childNodes, curr));
    curr = parent;
  }

  if (curr !== rootA) return null;

  let result = rootB;
  while (path.length > 0 && result) {
    result = result.childNodes[path.pop()] ?? null;
  }
  return result;
}
```

## 26. HTML Sanitizer

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a simplified HTML sanitizer that removes unsafe elements (e.g., `<script>`, `<iframe>`, `<style>`) and unsafe attributes (e.g., `on*` event handlers and `javascript:` URLs).

### Input / Output

* **Input:** `sanitizeHTML('<div onclick="alert(1)"><script>bad()</script>Hello</div>')`
* **Output:** `'<div>Hello</div>'`

### Solution (JS)

```javascript
const UNSAFE_TAGS = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED']);

export function sanitizeHTML(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  function clean(node) {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        if (UNSAFE_TAGS.has(child.tagName)) {
          child.remove();
          continue;
        }
        for (const attr of Array.from(child.attributes)) {
          const name = attr.name.toLowerCase();
          const val = attr.value.trim().toLowerCase();
          if (
            name.startsWith('on') ||
            ((name === 'href' || name === 'src') && val.startsWith('javascript:'))
          ) {
            child.removeAttribute(attr.name);
          }
        }
        clean(child);
      }
    }
  }

  clean(doc.body);
  return doc.body.innerHTML;
}
```

## 27. HTML Sanitizer II

**Meta:** Premium · JS functions · Hard

### Question Description

Implement a configurable HTML sanitizer that supports both **removable** elements (removed with their children) and **unwrappable** elements (element removed, children kept).

### Input / Output

* **Input:** `sanitizeHTMLII(html, { removeTags: ['script'], unwrapTags: ['span', 'font'] })`
* **Output:** Sanitized HTML string.

### Solution (JS)

```javascript
export function sanitizeHTMLII(html, { removeTags = ['script'], unwrapTags = [] } = {}) {
  const removeSet = new Set(removeTags.map((t) => t.toUpperCase()));
  const unwrapSet = new Set(unwrapTags.map((t) => t.toUpperCase()));

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  function walk(node) {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType !== Node.ELEMENT_NODE) continue;
      if (removeSet.has(child.tagName)) {
        child.remove();
        continue;
      }
      walk(child);
      if (unwrapSet.has(child.tagName)) {
        child.replaceWith(...child.childNodes);
      } else {
        for (const attr of Array.from(child.attributes)) {
          if (attr.name.toLowerCase().startsWith('on')) {
            child.removeAttribute(attr.name);
          }
        }
      }
    }
  }

  walk(doc.body);
  return doc.body.innerHTML;
}
```

## 28. Map With History

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a `TimeMap` class that stores key-value pairs with timestamps and returns the latest value at or before a queried timestamp.

### Input / Output

* **Input:** `map.set(key, value, timestamp)` / `map.get(key, timestamp)`
* **Output:** Latest value with `storedTimestamp <= timestamp`, or `undefined`.

### Solution (JS)

```javascript
export class MapWithHistory {
  constructor() {
    this.store = new Map();
  }

  set(key, value, timestamp) {
    if (!this.store.has(key)) this.store.set(key, []);
    this.store.get(key).push({ timestamp, value });
  }

  get(key, timestamp) {
    const entries = this.store.get(key);
    if (!entries || entries.length === 0) return undefined;

    let left = 0;
    let right = entries.length - 1;
    let result = undefined;

    while (left <= right) {
      const mid = (left + right) >> 1;
      if (entries[mid].timestamp <= timestamp) {
        result = entries[mid].value;
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return result;
  }
}
```

## 29. Styled Text Ranges

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a function that slices styled text represented as `{ text, ranges }` and adjusts range offsets to fit the sliced substring.

### Input / Output

* **Input:** `sliceStyledText({ text, ranges }, start, end)`
* **Output:** `{ text: slicedText, ranges: adjustedRanges }`

### Solution (JS)

```javascript
export function sliceStyledText({ text, ranges = [] }, start = 0, end = text.length) {
  const s = Math.max(0, start);
  const e = Math.min(text.length, end);
  const sliced = text.slice(s, e);

  const nextRanges = [];
  for (const r of ranges) {
    const rs = Math.max(r.start, s);
    const re = Math.min(r.end, e);
    if (rs < re) {
      nextRanges.push({ ...r, start: rs - s, end: re - s });
    }
  }

  return { text: sliced, ranges: nextRanges };
}
```

## 30. Styled Text Ranges II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a function that overwrites the style of a text range `[start, end)` and normalizes (sorts and merges adjacent identical) style ranges.

### Input / Output

* **Input:** `applyStyle(ranges, start, end, style)`
* **Output:** Normalized array of `{ start, end, style }`.

### Solution (JS)

```javascript
export function applyStyle(ranges, start, end, style) {
  const next = [];
  for (const r of ranges) {
    if (r.end <= start || r.start >= end) {
      next.push(r);
    } else {
      if (r.start < start) next.push({ ...r, end: start });
      if (r.end > end) next.push({ ...r, start: end });
    }
  }
  if (start < end && style != null) {
    next.push({ start, end, style });
  }
  next.sort((a, b) => a.start - b.start || a.end - b.end);

  const merged = [];
  for (const r of next) {
    const last = merged[merged.length - 1];
    if (last && last.end === r.start && last.style === r.style) {
      last.end = r.end;
    } else {
      merged.push({ ...r });
    }
  }
  return merged;
}
```

## 31. Text Between Nodes

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a function that collects all text content appearing between two DOM nodes (`nodeA` and `nodeB`) in document order.

### Input / Output

* **Input:** `(nodeA: Node, nodeB: Node)`
* **Output:** Array of text strings or concatenated string between the nodes.

### Solution (JS)

```javascript
export function textBetweenNodes(nodeA, nodeB) {
  const texts = [];
  const root = nodeA.ownerDocument.body;
  const walker = nodeA.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);

  let collecting = false;
  let curr;
  while ((curr = walker.nextNode())) {
    if (nodeA.contains(curr)) {
      collecting = true;
      continue;
    }
    if (nodeB.contains(curr)) break;
    if (collecting) texts.push(curr.textContent);
  }
  return texts.join('');
}
```

## 32. Console Log History

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a function that intercepts `console.log()` calls, records the arguments they were invoked with, and returns helpers to read/clear history and restore the original `console.log`.

### Input / Output

* **Input:** `captureConsoleLog()`
* **Output:** `{ getLogs(), clear(), restore() }`

### Solution (JS)

```javascript
export function captureConsoleLog() {
  const originalLog = console.log;
  const history = [];

  console.log = (...args) => {
    history.push(args);
    originalLog.apply(console, args);
  };

  return {
    getLogs: () => history.map((entry) => [...entry]),
    clear: () => {
      history.length = 0;
    },
    restore: () => {
      console.log = originalLog;
    },
  };
}
```

## 33. Lowest Hiding Element

**Meta:** Free · JS functions · Medium

### Question Description

Given a list of DOM elements, find the deepest common ancestor DOM element (lowest ancestor that contains all of them).

### Input / Output

* **Input:** `(elements: Element[])`
* **Output:** Deepest common ancestor `Element`, or `null`.

### Solution (JS)

```javascript
export function lowestHidingElement(elements) {
  if (!elements || elements.length === 0) return null;
  let common = elements[0];

  for (let i = 1; i < elements.length; i++) {
    while (common && !common.contains(elements[i])) {
      common = common.parentElement;
    }
    if (!common) return null;
  }
  return common;
}
```

## 34. Node Registry

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a registry (`NodeStore`) that stores values keyed by DOM nodes without mutating them or leaking memory.

### Input / Output

* **Input:** `store.set(node, value)`, `store.get(node)`, `store.has(node)`, `store.delete(node)`
* **Output:** Stored value / boolean.

### Solution (JS)

```javascript
export class NodeRegistry {
  constructor() {
    this._map = new WeakMap();
  }

  set(node, value) {
    this._map.set(node, value);
  }

  get(node) {
    return this._map.get(node);
  }

  has(node) {
    return this._map.has(node);
  }

  delete(node) {
    return this._map.delete(node);
  }
}
```

## 35. Reading Order

**Meta:** Free · JS functions · Easy

### Question Description

Sort 2D canvas elements `{ id, x, y, width, height }` in top-to-bottom, left-to-right reading order.

### Input / Output

* **Input:** Array of element rectangles
* **Output:** Sorted array in reading order.

### Solution (JS)

```javascript
export function sortReadingOrder(elements) {
  return [...elements].sort((a, b) => a.y - b.y || a.x - b.x);
}
```

## 36. Reading Order II

**Meta:** Premium · JS functions · Medium

### Question Description

Group slightly misaligned 2D canvas elements into horizontal rows using a vertical `tolerance`, then sort rows top-to-bottom and items within each row left-to-right.

### Input / Output

* **Input:** `(elements, tolerance = 10)`
* **Output:** Sorted array grouped by row.

### Solution (JS)

```javascript
export function sortReadingOrderII(elements, tolerance = 10) {
  const byY = [...elements].sort((a, b) => a.y - b.y);
  const rows = [];

  for (const el of byY) {
    const lastRow = rows[rows.length - 1];
    if (lastRow && Math.abs(el.y - lastRow.baseY) <= tolerance) {
      lastRow.items.push(el);
    } else {
      rows.push({ baseY: el.y, items: [el] });
    }
  }

  return rows.flatMap((row) => row.items.sort((a, b) => a.x - b.x));
}
```

## 37. Styled Text Ranges III

**Meta:** Premium · JS functions · Hard

### Question Description

Replace text in range `[start, end)` with `replacement` string and update/shift style ranges accordingly so they stay normalized.

### Input / Output

* **Input:** `replaceStyledText({ text, ranges }, start, end, replacement)`
* **Output:** `{ text, ranges }`

### Solution (JS)

```javascript
export function replaceStyledText({ text, ranges }, start, end, replacement) {
  const nextText = text.slice(0, start) + replacement + text.slice(end);
  const delta = replacement.length - (end - start);

  const nextRanges = [];
  for (const r of ranges) {
    if (r.end <= start) {
      nextRanges.push({ ...r });
    } else if (r.start >= end) {
      nextRanges.push({ ...r, start: r.start + delta, end: r.end + delta });
    } else {
      if (r.start < start) nextRanges.push({ ...r, end: start });
      if (r.end > end) {
        nextRanges.push({ ...r, start: start + replacement.length, end: r.end + delta });
      }
    }
  }
  return { text: nextText, ranges: nextRanges };
}
```

## 38. Styled Text Ranges IV

**Meta:** Premium · JS functions · Hard

### Question Description

Patch shallow style objects (e.g., `{ bold: true }`) over a text range `[start, end)` without wiping out existing unrelated style properties.

### Input / Output

* **Input:** `patchStyle(ranges, start, end, stylePatch)`
* **Output:** Updated normalized array of `{ start, end, style }`.

### Solution (JS)

```javascript
export function patchStyle(ranges, start, end, patch) {
  const result = [];
  for (const r of ranges) {
    if (r.end <= start || r.start >= end) {
      result.push(r);
    } else {
      if (r.start < start) result.push({ ...r, end: start });
      const os = Math.max(r.start, start);
      const oe = Math.min(r.end, end);
      result.push({ start: os, end: oe, style: { ...r.style, ...patch } });
      if (r.end > end) result.push({ ...r, start: end });
    }
  }
  return result.sort((a, b) => a.start - b.start);
}
```

## 39. Test Runner

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a tiny test runner that registers tests with `test(name, fn)`, executes them, and returns a summary `{ passed, failed, results }`.

### Input / Output

* **Input:** `runner.test('adds', () => { ... })` then `runner.run()`
* **Output:** `{ passed, failed, results: Array<{ name, status, error? }> }`

### Solution (JS)

```javascript
export function createTestRunner() {
  const tests = [];

  function test(name, fn) {
    tests.push({ name, fn });
  }

  function run() {
    let passed = 0;
    let failed = 0;
    const results = [];

    for (const t of tests) {
      try {
        t.fn();
        passed++;
        results.push({ name: t.name, status: 'passed' });
      } catch (error) {
        failed++;
        results.push({ name: t.name, status: 'failed', error });
      }
    }
    return { passed, failed, results };
  }

  return { test, run };
}
```

## 40. Test Runner II

**Meta:** Premium · JS functions · Medium

### Question Description

Extend the test runner to support nested `describe(name, fn)` suites and produce full spec names joined by spaces.

### Input / Output

* **Input:** `describe('Math', () => { it('adds', () => {}); })`
* **Output:** Full spec name `'Math adds'` in results.

### Solution (JS)

```javascript
export function createTestRunnerII() {
  const specs = [];
  const suiteStack = [];

  function describe(name, fn) {
    suiteStack.push(name);
    fn();
    suiteStack.pop();
  }

  function it(name, fn) {
    const fullName = [...suiteStack, name].join(' ');
    specs.push({ name: fullName, fn });
  }

  function run() {
    return specs.map((spec) => {
      try {
        spec.fn();
        return { name: spec.name, status: 'passed' };
      } catch (error) {
        return { name: spec.name, status: 'failed', error };
      }
    });
  }

  return { describe, it, run };
}
```
