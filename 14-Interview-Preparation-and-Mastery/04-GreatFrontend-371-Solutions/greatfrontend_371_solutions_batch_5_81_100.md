# GreatFrontEnd 371 Solutions — Batch 5 (Questions 81–100)

This file covers questions **81 to 100** with their title, question description, input/output examples, and JavaScript / React implementations.

## 81. Dijkstra's Algorithm

**Meta:** Free · Algo coding · Medium

### Question Description

Implement Dijkstra's algorithm to find the shortest paths from a source vertex in a weighted graph represented as an adjacency list (`{ node: [[neighbor, weight], ...] }`).

### Input / Output

* **Input:** `dijkstra({ A: [['B', 1], ['C', 4]], B: [['C', 2]], C: [] }, 'A')`

* **Output:** `{ A: 0, B: 1, C: 3 }`

### Solution (JS)

```javascript
export function dijkstra(graph, source) {
  const distances = {};
  const visited = new Set();

  for (const node of Object.keys(graph)) {
    distances[node] = Infinity;
  }
  distances[source] = 0;

  while (visited.size < Object.keys(graph).length) {
    let closest = null;
    let minDist = Infinity;

    for (const [node, dist] of Object.entries(distances)) {
      if (!visited.has(node) && dist < minDist) {
        minDist = dist;
        closest = node;
      }
    }

    if (closest === null) break;
    visited.add(closest);

    for (const [neighbor, weight] of graph[closest] ?? []) {
      const nextDist = distances[closest] + weight;
      if (nextDist < distances[neighbor]) {
        distances[neighbor] = nextDist;
      }
    }
  }

  return distances;
}
```

## 82. Heap

**Meta:** Free · Algo coding · Hard

### Question Description

Implement a generic `Heap` (min-heap by default, configurable via comparator) supporting `push`, `pop`, `peek`, and `size`.

### Input / Output

* **Input:** `const h = new Heap(); h.push(5); h.push(2); h.pop();`

* **Output:** `2`

### Solution (JS)

```javascript
export class Heap {
  constructor(compare = (a, b) => a - b) {
    this.data = [];
    this.compare = compare;
  }

  size() {
    return this.data.length;
  }

  peek() {
    return this.data[0];
  }

  push(val) {
    this.data.push(val);
    this._siftUp(this.data.length - 1);
  }

  pop() {
    if (this.data.length === 0) return undefined;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      this._siftDown(0);
    }
    return top;
  }

  _siftUp(i) {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(this.data[i], this.data[parent]) < 0) {
        [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
        i = parent;
      } else {
        break;
      }
    }
  }

  _siftDown(i) {
    const n = this.data.length;
    while (true) {
      let best = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.compare(this.data[left], this.data[best]) < 0) best = left;
      if (right < n && this.compare(this.data[right], this.data[best]) < 0) best = right;
      if (best !== i) {
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      } else {
        break;
      }
    }
  }
}
```

## 83. Linked List

**Meta:** Free · Algo coding · Medium

### Question Description

Implement a singly `LinkedList` data structure with `append`, `prepend`, `get`, `remove`, and `toArray`.

### Input / Output

* **Input:** `list.append(1); list.append(2); list.prepend(0); list.toArray();`

* **Output:** `[0, 1, 2]`

### Solution (JS)

```javascript
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  prepend(val) {
    this.head = new ListNode(val, this.head);
    this.size++;
  }

  append(val) {
    const node = new ListNode(val);
    if (!this.head) {
      this.head = node;
    } else {
      let curr = this.head;
      while (curr.next) curr = curr.next;
      curr.next = node;
    }
    this.size++;
  }

  get(index) {
    if (index < 0 || index >= this.size) return undefined;
    let curr = this.head;
    for (let i = 0; i < index; i++) curr = curr.next;
    return curr.val;
  }

  remove(val) {
    if (!this.head) return false;
    if (this.head.val === val) {
      this.head = this.head.next;
      this.size--;
      return true;
    }
    let curr = this.head;
    while (curr.next && curr.next.val !== val) curr = curr.next;
    if (!curr.next) return false;
    curr.next = curr.next.next;
    this.size--;
    return true;
  }

  toArray() {
    const res = [];
    let curr = this.head;
    while (curr) {
      res.push(curr.val);
      curr = curr.next;
    }
    return res;
  }
}
```

## 84. Middlewares

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a `compose(middlewares)` function that composes asynchronous middleware functions in the style of Koa.js (onion model using `next()`).

### Input / Output

* **Input:** `compose([async (ctx, next) => { ctx.log.push(1); await next(); ctx.log.push(2); }])`

* **Output:** Function `(ctx) => Promise<void>`

### Solution (JS)

```javascript
export function compose(middlewares) {
  return function (context) {
    let lastIndex = -1;

    function dispatch(i) {
      if (i <= lastIndex) {
        return Promise.reject(new Error('next() called multiple times'));
      }
      lastIndex = i;
      const fn = middlewares[i];
      if (!fn) return Promise.resolve();
      try {
        return Promise.resolve(fn(context, () => dispatch(i + 1)));
      } catch (err) {
        return Promise.reject(err);
      }
    }

    return dispatch(0);
  };
}
```

## 85. useQuery

**Meta:** Free · JS functions · Medium

### Question Description

Implement a React hook `useQuery(fn, deps)` that manages asynchronous request state (`status`, `data`, `error`).

### Input / Output

* **Input:** `useQuery(() => fetch('/api').then(r => r.json()), [])`

* **Output:** `{ status: 'loading' | 'success' | 'error', data, error }`

### Solution (React)

```javascript
import { useEffect, useState } from 'react';

export function useQuery(fn, deps = []) {
  const [state, setState] = useState({ status: 'loading', data: undefined, error: undefined });

  useEffect(() => {
    let ignore = false;
    setState({ status: 'loading', data: undefined, error: undefined });

    Promise.resolve()
      .then(() => fn())
      .then((data) => {
        if (!ignore) setState({ status: 'success', data, error: undefined });
      })
      .catch((error) => {
        if (!ignore) setState({ status: 'error', data: undefined, error });
      });

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
```

## 86. useBoolean

**Meta:** Free · JS functions · Easy

### Question Description

Implement a React hook that manages boolean state with convenience helpers: `setTrue`, `setFalse`, and `toggle`.

### Input / Output

* **Input:** `useBoolean(initialValue = false)`

* **Output:** `{ value, setTrue, setFalse, setValue, toggle }`

### Solution (React)

```javascript
import { useState } from 'react';

export function useBoolean(initialValue = false) {
  const [value, setValue] = useState(Boolean(initialValue));
  const setTrue = () => setValue(true);
  const setFalse = () => setValue(false);
  const toggle = () => setValue((v) => !v);

  return { value, setTrue, setFalse, setValue, toggle };
}
```

## 87. useDefault

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a React hook that behaves like `useState`, but returns `defaultValue` whenever state is `null` or `undefined`.

### Input / Output

* **Input:** `useDefault(defaultValue, initialValue)`

* **Output:** `[value, setValue]`

### Solution (React)

```javascript
import { useState } from 'react';

export function useDefault(defaultValue, initialValue) {
  const [value, setValue] = useState(initialValue);
  return [value == null ? defaultValue : value, setValue];
}
```

## 88. useArray

**Meta:** Free · JS functions · Medium

### Question Description

Implement a React hook that manages an array of items with helper methods: `push`, `update`, `remove`, `filter`, and `clear`.

### Input / Output

* **Input:** `useArray(defaultValue = [])`

* **Output:** `{ array, set, push, update, remove, filter, clear }`

### Solution (React)

```javascript
import { useCallback, useState } from 'react';

export function useArray(defaultValue = []) {
  const [array, setArray] = useState(defaultValue);

  const push = useCallback((item) => {
    setArray((arr) => [...arr, item]);
  }, []);

  const update = useCallback((index, newItem) => {
    setArray((arr) => arr.map((item, i) => (i === index ? newItem : item)));
  }, []);

  const remove = useCallback((index) => {
    setArray((arr) => arr.filter((_, i) => i !== index));
  }, []);

  const filter = useCallback((predicate) => {
    setArray((arr) => arr.filter(predicate));
  }, []);

  const clear = useCallback(() => setArray([]), []);

  return { array, set: setArray, push, update, remove, filter, clear };
}
```

## 89. useCounter

**Meta:** Free · JS functions · Easy

### Question Description

Implement a React hook that manages counter state with `increment`, `decrement`, `reset`, and `setCount`.

### Input / Output

* **Input:** `useCounter(initialValue = 0)`

* **Output:** `{ count, increment, decrement, reset, setCount }`

### Solution (React)

```javascript
import { useState } from 'react';

export function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset, setCount };
}
```

## 90. useCounter II

**Meta:** Free · JS functions · Easy

### Question Description

Implement an optimized version of `useCounter` whose returned action callbacks keep stable references across renders.

### Input / Output

* **Input:** `useCounterII(initialValue = 0)`

* **Output:** `{ count, increment, decrement, reset, setCount }`

### Solution (React)

```javascript
import { useCallback, useState } from 'react';

export function useCounterII(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => setCount((c) => c + 1), []);
  const decrement = useCallback(() => setCount((c) => c - 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);

  return { count, increment, decrement, reset, setCount };
}
```

## 91. useCycle

**Meta:** Free · JS functions · Easy

### Question Description

Implement a React hook that cycles through a sequence of values each time `cycle()` is called.

### Input / Output

* **Input:** `useCycle('low', 'medium', 'high')`

* **Output:** `[currentValue, cycle]`

### Solution (React)

```javascript
import { useCallback, useState } from 'react';

export function useCycle(...args) {
  const [index, setIndex] = useState(0);

  const cycle = useCallback(() => {
    setIndex((i) => (i + 1) % args.length);
  }, [args.length]);

  return [args[index], cycle];
}
```

## 92. useStateWithReset

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a hook similar to `useState` that also returns a `reset()` function to restore the state to its initial value.

### Input / Output

* **Input:** `useStateWithReset(initialValue)`

* **Output:** `[value, setValue, resetValue]`

### Solution (React)

```javascript
import { useCallback, useMemo, useState } from 'react';

export function useStateWithReset(initialStateOrInitializer) {
  const initialValue = useMemo(
    () =>
      typeof initialStateOrInitializer === 'function'
        ? initialStateOrInitializer()
        : initialStateOrInitializer,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [value, setValue] = useState(initialValue);
  const resetValue = useCallback(() => setValue(initialValue), [initialValue]);

  return [value, setValue, resetValue];
}
```

## 93. useMap

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a React hook that manages a JavaScript `Map` with `set`, `setAll`, `remove`, and `reset` actions.

### Input / Output

* **Input:** `useMap(initialEntries = [])`

* **Output:** `{ map, set, setAll, remove, reset }`

### Solution (React)

```javascript
import { useCallback, useState } from 'react';

export function useMap(initialState = new Map()) {
  const [map, setMap] = useState(() => new Map(initialState));

  const set = useCallback((key, value) => {
    setMap((prev) => {
      const next = new Map(prev);
      next.set(key, value);
      return next;
    });
  }, []);

  const setAll = useCallback((entries) => {
    setMap(new Map(entries));
  }, []);

  const remove = useCallback((key) => {
    setMap((prev) => {
      const next = new Map(prev);
      next.delete(key);
      return next;
    });
  }, []);

  const reset = useCallback(() => setMap(new Map()), []);

  return { map, set, setAll, remove, reset };
}
```

## 94. useTimeout

**Meta:** Free · JS functions · Medium

### Question Description

Implement a React hook that invokes a callback function after a specified delay (passing `null` disables the timeout).

### Input / Output

* **Input:** `useTimeout(callback, delay)`

* **Output:** `void`

### Solution (React)

```javascript
import { useEffect, useRef } from 'react';

export function useTimeout(callback, delay) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay == null) return;
    const id = setTimeout(() => callbackRef.current(), delay);
    return () => clearTimeout(id);
  }, [delay]);
}
```

## 95. useCountdown

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a React hook that manages a countdown timer with `start`, `stop`, and `reset` controls.

### Input / Output

* **Input:** `useCountdown({ countStart, intervalMs = 1000, countStop = 0 })`

* **Output:** `{ count, start, stop, reset }`

### Solution (React)

```javascript
import { useCallback, useEffect, useState } from 'react';

export function useCountdown({ countStart, intervalMs = 1000, countStop = 0 }) {
  const [count, setCount] = useState(countStart);
  const [isRunning, setIsRunning] = useState(false);

  const start = useCallback(() => setIsRunning(true), []);
  const stop = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    setIsRunning(false);
    setCount(countStart);
  }, [countStart]);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setCount((c) => {
        if (c <= countStop) {
          setIsRunning(false);
          return c;
        }
        return c - 1;
      });
    }, intervalMs);
    return () => clearInterval(id);
  }, [isRunning, intervalMs, countStop]);

  return { count, start, stop, reset };
}
```

## 96. useBoolean II

**Meta:** Premium · JS functions · Easy

### Question Description

Implement an optimized version of `useBoolean` whose helper functions (`setTrue`, `setFalse`, `toggle`) maintain stable references across renders.

### Input / Output

* **Input:** `useBooleanII(initialValue = false)`

* **Output:** `{ value, setTrue, setFalse, setValue, toggle }`

### Solution (React)

```javascript
import { useCallback, useState } from 'react';

export function useBooleanII(initialValue = false) {
  const [value, setValue] = useState(Boolean(initialValue));
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue((v) => !v), []);

  return { value, setTrue, setFalse, setValue, toggle };
}
```

## 97. useBreakpoint

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a React hook that returns the current breakpoint name based on the window width.

### Input / Output

* **Input:** `createBreakpoint({ mobile: 0, tablet: 768, desktop: 1024 })`

* **Output:** Current breakpoint key (e.g., `'desktop'`).

### Solution (React)

```javascript
import { useEffect, useState } from 'react';

export function createBreakpoint(breakpoints) {
  const sorted = Object.entries(breakpoints).sort((a, b) => a[1] - b[1]);

  return function useBreakpoint() {
    const getMatch = () => {
      const width = typeof window === 'undefined' ? 0 : window.innerWidth;
      let match = sorted[0][0];
      for (const [name, minWidth] of sorted) {
        if (width >= minWidth) match = name;
      }
      return match;
    };

    const [bp, setBp] = useState(getMatch);

    useEffect(() => {
      const onResize = () => setBp(getMatch());
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }, []);

    return bp;
  };
}
```

## 98. useClickAnywhere

**Meta:** Free · JS functions · Easy

### Question Description

Implement a React hook that handles click events occurring anywhere in the window.

### Input / Output

* **Input:** `useClickAnywhere((event) => { ... })`

* **Output:** `void`

### Solution (React)

```javascript
import { useEffect, useRef } from 'react';

export function useClickAnywhere(handler) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    const listener = (event) => handlerRef.current(event);
    window.addEventListener('click', listener);
    return () => window.removeEventListener('click', listener);
  }, []);
}
```

## 99. useClickOutside

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a React hook that detects clicks outside of a specified element ref and invokes a handler.

### Input / Output

* **Input:** `useClickOutside(ref, handler)`

* **Output:** `void`

### Solution (React)

```javascript
import { useEffect, useRef } from 'react';

export function useClickOutside(ref, handler) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) return;
      handlerRef.current(event);
    };
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref]);
}
```

## 100. useDebounce

**Meta:** Free · JS functions · Medium

### Question Description

Implement a React hook that debounces a rapidly changing value by a given delay in milliseconds.

### Input / Output

* **Input:** `useDebounce(value, delay)`

* **Output:** Debounced `value`.

### Solution (React)

```javascript
import { useEffect, useState } from 'react';

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```
