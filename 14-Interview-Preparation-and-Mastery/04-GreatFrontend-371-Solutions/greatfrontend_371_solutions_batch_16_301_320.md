# GreatFrontEnd 371 Solutions — Batch 16 (Questions 301–320)

This file covers questions **301 to 320** with their title, question description, input/output examples, and JavaScript / React implementations.

## 301. Accordion III

**Meta:** Premium · UI coding · Medium

### Question Description

Build a fully accessible Accordion component that supports ARIA attributes and keyboard navigation (`ArrowDown`, `ArrowUp`, `Home`, `End`) between accordion headers.

### Input / Output

- **Input:** `sections: Array<{ value, title, contents }>`
- **Output:** Fully accessible React Accordion with keyboard support.

### Solution (React)

```js
import { useId, useRef, useState } from "react";

export function AccordionIII({ sections }) {
  const baseId = useId();
  const [openSections, setOpenSections] = useState(new Set());
  const headerRefs = useRef([]);

  function toggle(value) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });
  }

  function onKeyDown(e, index) {
    const count = sections.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      headerRefs.current[(index + 1) % count]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      headerRefs.current[(index - 1 + count) % count]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      headerRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      headerRefs.current[count - 1]?.focus();
    }
  }

  return (
    <div>
      {sections.map(({ value, title, contents }, index) => {
        const isOpen = openSections.has(value);
        const headerId = `${baseId}-header-${value}`;
        const panelId = `${baseId}-panel-${value}`;

        return (
          <div key={value}>
            <h3>
              <button
                ref={(el) => (headerRefs.current[index] = el)}
                id={headerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(value)}
                onKeyDown={(e) => onKeyDown(e, index)}
              >
                {title}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
            >
              {contents}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

## 302. Progress Bars

**Meta:** Free · UI coding · Easy

### Question Description

Build an app with an "Add" button that spawns a new progress bar each time it is clicked. Each progress bar fills smoothly from 0% to 100% over 2 seconds immediately upon mounting.

### Input / Output

- **Input:** User clicks "Add".
- **Output:** List of animated progress bars filling independently.

### Solution (React)

```js
import { useEffect, useState } from "react";

function Bar() {
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setFilled(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: 12,
        background: "#e5e7eb",
        overflow: "hidden",
        margin: "8px 0",
      }}
    >
      <div
        style={{
          height: "100%",
          background: "#22c55e",
          transformOrigin: "left",
          transform: filled ? "scaleX(1)" : "scaleX(0)",
          transition: "transform 2000ms linear",
        }}
      />
    </div>
  );
}

export function ProgressBars() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Add</button>
      {Array.from({ length: count }, (_, i) => (
        <Bar key={i} />
      ))}
    </div>
  );
}
```

## 303. Progress Bars II

**Meta:** Premium · UI coding · Medium

### Question Description

Build a list of progress bars that fill up gradually **in sequence**, one at a time. When one finishes, the next begins.

### Input / Output

- **Input:** User clicks "Add".
- **Output:** Sequentially animated React progress bars.

### Solution (React)

```js
import { useEffect, useState } from "react";

function SequentialBar({ isActive, isDone, onComplete }) {
  useEffect(() => {
    if (!isActive) return;
    const timer = setTimeout(onComplete, 2000);
    return () => clearTimeout(timer);
  }, [isActive, onComplete]);

  return (
    <div
      style={{
        width: "100%",
        height: 12,
        background: "#e5e7eb",
        margin: "8px 0",
      }}
    >
      <div
        style={{
          height: "100%",
          background: "#22c55e",
          transformOrigin: "left",
          transform: isActive || isDone ? "scaleX(1)" : "scaleX(0)",
          transition: isActive ? "transform 2000ms linear" : "none",
        }}
      />
    </div>
  );
}

export function ProgressBarsII() {
  const [total, setTotal] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  return (
    <div>
      <button onClick={() => setTotal((t) => t + 1)}>Add</button>
      {Array.from({ length: total }, (_, i) => (
        <SequentialBar
          key={i}
          isDone={i < completedCount}
          isActive={i === completedCount}
          onComplete={() => setCompletedCount((c) => c + 1)}
        />
      ))}
    </div>
  );
}
```

## 304. Progress Bars III

**Meta:** Premium · UI coding · Medium

### Question Description

Build a list of progress bars that fill up gradually and **concurrently**, up to a maximum limit of **3** active bars at a time.

### Input / Output

- **Input:** User clicks "Add".
- **Output:** Progress bars filling with concurrency limit of 3.

### Solution (React)

```js
import { useEffect, useState } from "react";

const CONCURRENCY = 3;

function ConcurrentBar({ progress }) {
  return (
    <div
      style={{
        width: "100%",
        height: 12,
        background: "#e5e7eb",
        margin: "8px 0",
      }}
    >
      <div
        style={{
          height: "100%",
          background: "#22c55e",
          width: `${Math.min(100, progress)}%`,
          transition: "width 50ms linear",
        }}
      />
    </div>
  );
}

export function ProgressBarsIII() {
  const [bars, setBars] = useState([]);

  useEffect(() => {
    const id = setInterval(() => {
      setBars((prev) => {
        let active = 0;
        return prev.map((val) => {
          if (val >= 100) return 100;
          if (active < CONCURRENCY) {
            active++;
            return Math.min(100, val + 2.5);
          }
          return val;
        });
      });
    }, 50);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <button onClick={() => setBars((b) => [...b, 0])}>Add</button>
      {bars.map((val, i) => (
        <ConcurrentBar key={i} progress={val} />
      ))}
    </div>
  );
}
```

## 305. Progress Bars IV

**Meta:** Premium · UI coding · Hard

### Question Description

Extend Progress Bars III (concurrency limit of 3) to support **pausing and resuming** all active progress bars.

### Input / Output

- **Input:** User clicks "Add", "Pause"/"Start", or "Reset".
- **Output:** Pausable concurrent React progress bars.

### Solution (React)

```js
import { useEffect, useState } from "react";

const CONCURRENCY = 3;

export function ProgressBarsIV() {
  const [bars, setBars] = useState([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setBars((prev) => {
        let active = 0;
        return prev.map((val) => {
          if (val >= 100) return 100;
          if (active < CONCURRENCY) {
            active++;
            return Math.min(100, val + 2.5);
          }
          return val;
        });
      });
    }, 50);
    return () => clearInterval(id);
  }, [isPaused]);

  return (
    <div>
      <button onClick={() => setBars((b) => [...b, 0])}>Add</button>
      <button onClick={() => setIsPaused((p) => !p)}>
        {isPaused ? "Resume" : "Pause"}
      </button>
      <button onClick={() => setBars([])}>Reset</button>
      {bars.map((val, i) => (
        <div
          key={i}
          style={{
            width: "100%",
            height: 12,
            background: "#e5e7eb",
            margin: "8px 0",
          }}
        >
          <div
            style={{ height: "100%", background: "#22c55e", width: `${val}%` }}
          />
        </div>
      ))}
    </div>
  );
}
```

## 306. Grid Lights

**Meta:** Premium · UI coding · Medium

### Question Description

Build a 3×3 grid of lights (with the center cell empty). Clicking lights activates them green. Once all 8 lights are activated, they automatically deactivate in the **reverse order** they were clicked at 300ms intervals.

### Input / Output

- **Input:** Clicks on the 8 outer cells.
- **Output:** Interactive React Grid Lights widget.

### Solution (React)

```js
import { useState } from "react";

const CONFIG = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];
const TOTAL_LIGHTS = 8;

export function GridLights() {
  const [order, setOrder] = useState([]);
  const [isDeactivating, setIsDeactivating] = useState(false);

  function startDeactivating() {
    setIsDeactivating(true);
    const timer = setInterval(() => {
      setOrder((prev) => {
        const next = prev.slice(0, -1);
        if (next.length === 0) {
          clearInterval(timer);
          setIsDeactivating(false);
        }
        return next;
      });
    }, 300);
  }

  function activateCell(index) {
    if (isDeactivating || order.includes(index)) return;
    const nextOrder = [...order, index];
    setOrder(nextOrder);
    if (nextOrder.length === TOTAL_LIGHTS) startDeactivating();
  }

  return (
    <div
      style={{
        display: "inline-grid",
        gridTemplateColumns: "repeat(3, 64px)",
        gap: 8,
      }}
    >
      {CONFIG.flat().map((active, i) =>
        active ? (
          <button
            key={i}
            onClick={() => activateCell(i)}
            style={{
              width: 64,
              height: 64,
              border: "1px solid #333",
              background: order.includes(i) ? "#22c55e" : "#fff",
              cursor: "pointer",
            }}
          />
        ) : (
          <div key={i} />
        ),
      )}
    </div>
  );
}
```

## 307. Tabs III

**Meta:** Premium · UI coding · Medium

### Question Description

Build a fully accessible Tabs component with ARIA roles (`tablist`, `tab`, `tabpanel`) and keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).

### Input / Output

- **Input:** `items: Array<{ value, label, panel }>`
- **Output:** Accessible React Tabs with keyboard support.

### Solution (React)

```js
import { useId, useRef, useState } from "react";

export function TabsIII({ items }) {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  function onKeyDown(e, index) {
    const count = items.length;
    let next = null;
    if (e.key === "ArrowRight") next = (index + 1) % count;
    else if (e.key === "ArrowLeft") next = (index - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;

    if (next !== null) {
      e.preventDefault();
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <div>
      <div role="tablist" style={{ display: "flex", gap: 8 }}>
        {items.map((item, i) => (
          <button
            key={item.value}
            ref={(el) => (tabRefs.current[i] = el)}
            role="tab"
            id={`${baseId}-tab-${item.value}`}
            aria-selected={i === activeIndex}
            aria-controls={`${baseId}-panel-${item.value}`}
            tabIndex={i === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.value}
          role="tabpanel"
          id={`${baseId}-panel-${item.value}`}
          aria-labelledby={`${baseId}-tab-${item.value}`}
          hidden={i !== activeIndex}
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
```

## 308. Tabs

**Meta:** Free · UI coding · Medium

### Question Description

Build a basic Tabs component that displays a list of tab buttons and renders the panel associated with the active tab.

### Input / Output

- **Input:** `items: Array<{ value, label, panel }>`
- **Output:** Interactive React Tabs component.

### Solution (React)

```js
import { useState } from "react";

export function Tabs({ items }) {
  const [value, setValue] = useState(items[0]?.value);
  const activeItem = items.find((item) => item.value === value);

  return (
    <div>
      <div style={{ display: "flex", gap: 8 }}>
        {items.map((item) => (
          <button
            key={item.value}
            onClick={() => setValue(item.value)}
            style={{ fontWeight: item.value === value ? "bold" : "normal" }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div style={{ marginTop: 12 }}>{activeItem?.panel}</div>
    </div>
  );
}
```

## 309. Tabs II

**Meta:** Premium · UI coding · Medium

### Question Description

Build a semi-accessible Tabs component with proper ARIA roles (`tablist`, `tab`, `tabpanel`), `aria-selected`, `aria-controls`, and `aria-labelledby`.

### Input / Output

- **Input:** `items: Array<{ value, label, panel }>`
- **Output:** Semi-accessible React Tabs component.

### Solution (React)

```js
import { useId, useState } from "react";

export function TabsII({ items }) {
  const baseId = useId();
  const [value, setValue] = useState(items[0]?.value);

  return (
    <div>
      <div role="tablist" style={{ display: "flex", gap: 8 }}>
        {items.map((item) => {
          const isSelected = item.value === value;
          return (
            <button
              key={item.value}
              role="tab"
              id={`${baseId}-tab-${item.value}`}
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${item.value}`}
              onClick={() => setValue(item.value)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.value}
          role="tabpanel"
          id={`${baseId}-panel-${item.value}`}
          aria-labelledby={`${baseId}-tab-${item.value}`}
          hidden={item.value !== value}
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
```

## 310. Like Button

**Meta:** Free · UI coding · Medium

### Question Description

Build a Like button that toggles between default and liked states, shows a loading state while making a simulated/real API request, and displays an error message on failure.

### Input / Output

- **Input:** User clicks the Like button.
- **Output:** Stateful React Like button with error handling.

### Solution (React)

```js
import { useState } from "react";

export function LikeButton({ apiUrl }) {
  const [liked, setLiked] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  async function handleClick() {
    if (isPending) return;
    setIsPending(true);
    setError(null);
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: liked ? "unlike" : "like" }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.message || "Request failed");
        return;
      }
      setLiked((prev) => !prev);
    } catch {
      setError("Network error");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div>
      <button
        disabled={isPending}
        onClick={handleClick}
        style={{
          color: liked ? "#fff" : "#333",
          background: liked ? "#ef4444" : "#fff",
          border: `1px solid ${liked ? "#ef4444" : "#999"}`,
          padding: "6px 14px",
          borderRadius: 16,
        }}
      >
        {isPending ? "Loading..." : liked ? "♥ Liked" : "♡ Like"}
      </button>
      {error && <p style={{ color: "#ef4444", margin: "4px 0 0" }}>{error}</p>}
    </div>
  );
}
```

## 311. Stopwatch

**Meta:** Free · UI coding · Medium

### Question Description

Build a stopwatch widget that measures elapsed time with millisecond precision and provides Start/Stop and Reset buttons.

### Input / Output

- **Input:** User clicks Start/Stop or Reset.
- **Output:** Live updating stopwatch display (`MM:SS.ms`).

### Solution (React)

```js
import { useEffect, useRef, useState } from "react";

export function Stopwatch() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const lastTickRef = useRef(0);

  useEffect(() => {
    if (!isRunning) return;
    lastTickRef.current = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      setElapsedMs((prev) => prev + (now - lastTickRef.current));
      lastTickRef.current = now;
    }, 10);
    return () => clearInterval(id);
  }, [isRunning]);

  const seconds = Math.floor(elapsedMs / 1000);
  const ms = Math.floor((elapsedMs % 1000) / 10);

  return (
    <div>
      <h2>
        {seconds}.{String(ms).padStart(2, "0")}s
      </h2>
      <button onClick={() => setIsRunning((r) => !r)}>
        {isRunning ? "Stop" : "Start"}
      </button>
      <button
        onClick={() => {
          setIsRunning(false);
          setElapsedMs(0);
        }}
      >
        Reset
      </button>
    </div>
  );
}
```

## 312. Limit

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `limit(func, n)` that restricts `func` to be invoked at most `n` times. Subsequent calls return the result of the `n`-th invocation.

### Input / Output

- **Input:** `const fn = limit((x) => x * 2, 2); fn(2); fn(3); fn(4);`
- **Output:** `4`, `6`, `6`

### Solution (JS)

```js
export function limit(func, n) {
  let count = 0;
  let value;

  return function (...args) {
    if (count < n) {
      value = func.apply(this, args);
      count++;
    }
    return value;
  };
}
```

## 313. Once

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `once(func)` that restricts `func` to be invoked at most once. Subsequent calls return the cached result from the first invocation.

### Input / Output

- **Input:** `const init = once(() => 42); init(); init();`
- **Output:** `42`, `42` (original function executes only once)

### Solution (JS)

```js
export function once(func) {
  let ranOnce = false;
  let value;

  return function (...args) {
    if (!ranOnce) {
      value = func.apply(this, args);
      ranOnce = true;
    }
    return value;
  };
}
```

## 314. Traffic Light

**Meta:** Free · UI coding · Medium

### Question Description

Build a traffic light component where lights cycle from green (3s) to yellow (0.5s) to red (4s) and loop indefinitely.

### Input / Output

- **Input:** None (automatic timer cycle).
- **Output:** Visual React Traffic Light.

### Solution (React)

```js
import { useEffect, useState } from "react";

const CONFIG = {
  red: { duration: 4000, next: "green" },
  yellow: { duration: 500, next: "red" },
  green: { duration: 3000, next: "yellow" },
};

export function TrafficLight() {
  const [color, setColor] = useState("green");

  useEffect(() => {
    const { duration, next } = CONFIG[color];
    const timer = setTimeout(() => setColor(next), duration);
    return () => clearTimeout(timer);
  }, [color]);

  return (
    <div
      style={{
        display: "inline-grid",
        gap: 8,
        background: "#111",
        padding: 12,
        borderRadius: 12,
      }}
    >
      {["red", "yellow", "green"].map((light) => (
        <div
          key={light}
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: color === light ? light : "#333",
          }}
        />
      ))}
    </div>
  );
}
```

## 315. Debounce II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a `debounce(func, wait)` function that includes `.cancel()` to cancel delayed invocations and `.flush()` to immediately execute any pending invocation.

### Input / Output

- **Input:** `const d = debounce(fn, 100); d(); d.flush(); d.cancel();`
- **Output:** Debounced function with `.cancel` and `.flush`.

### Solution (JS)

```js
export function debounceII(func, wait) {
  let timeoutId = null;
  let lastArgs = null;
  let lastThis = null;

  function invoke() {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    const args = lastArgs;
    const ctx = lastThis;
    lastArgs = null;
    lastThis = null;
    return func.apply(ctx, args);
  }

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;
    if (timeoutId !== null) clearTimeout(timeoutId);
    timeoutId = setTimeout(invoke, wait);
  }

  debounced.cancel = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    lastArgs = null;
    lastThis = null;
  };

  debounced.flush = () => {
    if (timeoutId !== null) return invoke();
  };

  return debounced;
}
```

## 316. Curry III

**Meta:** Premium · JS functions · Hard

### Question Description

Implement `curry(func)` for a **variadic** function so the returned function can be repeatedly called with any number of arguments and evaluates via `valueOf` / `toString` coercion.

### Input / Output

- **Input:** `const curriedAdd = curry((...args) => args.reduce((a, b) => a + b, 0)); Number(curriedAdd(1)(2, 3)(4));`
- **Output:** `10`

### Solution (JS)

```js
export function curryIII(func) {
  return function curried(...args) {
    const next = (...moreArgs) => curried.apply(this, args.concat(moreArgs));
    next[Symbol.toPrimitive] = () => func.apply(this, args);
    return next;
  };
}
```

## 317. Queue

**Meta:** Free · Algo coding · Medium

### Question Description

Implement a FIFO `Queue` data structure with `enqueue`, `dequeue`, `front`, `back`, `isEmpty`, and `length`.

### Input / Output

- **Input:** `const q = new Queue(); q.enqueue(1); q.enqueue(2); q.dequeue();`
- **Output:** `1`

### Solution (JS)

```js
export class Queue {
  constructor() {
    this._items = [];
  }

  enqueue(item) {
    return this._items.push(item);
  }

  dequeue() {
    return this._items.shift();
  }

  isEmpty() {
    return this._items.length === 0;
  }

  front() {
    return this._items[0];
  }

  back() {
    return this._items[this._items.length - 1];
  }

  length() {
    return this._items.length;
  }
}
```

## 318. Analog Clock

**Meta:** Premium · UI coding · Medium

### Question Description

Build an analog clock whose hour, minute, and second hands update in real time like a physical clock.

### Input / Output

- **Input:** Current system time.
- **Output:** Live updating analog clock UI.

### Solution (React)

```js
import { useEffect, useState } from "react";

export function AnalogClock() {
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const seconds = date.getSeconds();
  const minutes = date.getMinutes() + seconds / 60;
  const hours = (date.getHours() % 12) + minutes / 60;

  const handStyle = (deg, height, width, color) => ({
    position: "absolute",
    bottom: "50%",
    left: "50%",
    width,
    height,
    background: color,
    transformOrigin: "bottom center",
    transform: `translateX(-50%) rotate(${deg}deg)`,
  });

  return (
    <div
      style={{
        position: "relative",
        width: 160,
        height: 160,
        borderRadius: "50%",
        border: "4px solid #111",
      }}
    >
      <div style={handStyle(hours * 30, 42, 5, "#111")} />
      <div style={handStyle(minutes * 6, 58, 3, "#333")} />
      <div style={handStyle(seconds * 6, 66, 1.5, "#ef4444")} />
    </div>
  );
}
```

## 319. Stack

**Meta:** Free · Algo coding · Easy

### Question Description

Implement a LIFO `Stack` data structure with `push`, `pop`, `peek`, `isEmpty`, and `length`.

### Input / Output

- **Input:** `const s = new Stack(); s.push(1); s.push(2); s.pop();`
- **Output:** `2`

### Solution (JS)

```js
export class Stack {
  constructor() {
    this._items = [];
  }

  push(item) {
    return this._items.push(item);
  }

  pop() {
    return this._items.pop();
  }

  isEmpty() {
    return this._items.length === 0;
  }

  peek() {
    return this._items[this._items.length - 1];
  }

  length() {
    return this._items.length;
  }
}
```

## 320. Event Emitter II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement an `EventEmitter` class where `.on(eventName, listener)` returns a subscription object with an `.off()` method to unsubscribe itself.

### Input / Output

- **Input:** `const sub = emitter.on('foo', fn); emitter.emit('foo', 1); sub.off();`
- **Output:** Subscription object `{ off() }`.

### Solution (JS)

```js
export class EventEmitterII {
  constructor() {
    this._events = new Map();
  }

  on(eventName, listener) {
    if (!this._events.has(eventName)) {
      this._events.set(eventName, []);
    }
    const listeners = this._events.get(eventName);
    listeners.push(listener);

    return {
      off: () => {
        const idx = listeners.indexOf(listener);
        if (idx !== -1) listeners.splice(idx, 1);
      },
    };
  }

  emit(eventName, ...args) {
    const listeners = this._events.get(eventName);
    if (!listeners || listeners.length === 0) return false;
    listeners.slice().forEach((fn) => fn(...args));
    return true;
  }
}
```
