# 4

**1. Quick Sort**

- **Prompt:** Implement a recursive quick sort function that sorts an array of numbers in ascending order.
- **Example:**

```javascript
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}

// Usage:
// quickSort([5, 3, 7, 6, 2, 9]); // [2, 3, 5, 6, 7, 9]
```

---

**2. Selection Sort**

- **Prompt:** Implement an in-place selection sort algorithm that iteratively finds the minimum element and places it at the sorted boundary.
- **Example:**

```javascript
function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
  return arr;
}

// Usage:
// selectionSort([64, 25, 12, 22, 11]); // [11, 12, 22, 25, 64]
```

---

**3. Accordion / Accordion II / Accordion III**

- **Prompt:** Build a collapsible accordion component featuring title/content sections with full ARIA accessibility roles and keyboard navigation (Arrow keys, Home, End).
- **Example:**

```js
import React, { useState } from "react";

function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="accordion-item">
            <h3>
              <button
                id={`accordion-header-${index}`}
                aria-expanded={isOpen}
                aria-controls={`accordion-panel-${index}`}
                onClick={() => toggle(index)}
              >
                {item.title}
              </button>
            </h3>
            <div
              id={`accordion-panel-${index}`}
              role="region"
              aria-labelledby={`accordion-header-${index}`}
              hidden={!isOpen}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

---

**4. Progress Bars (I, II, III, IV)**

- **Prompt:** Build progress bars with sequential/concurrent limits and pause/resume capabilities.
- **Example:**

```js
import React, { useState, useEffect } from "react";

function ProgressBar({ duration = 2000, onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const nextProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(nextProgress);
      if (nextProgress >= 100) {
        clearInterval(interval);
        onComplete?.();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [duration, onComplete]);

  return (
    <div
      style={{
        width: "100%",
        background: "#eee",
        height: "12px",
        borderRadius: "4px",
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          background: "#4caf50",
          height: "100%",
          transition: "width 50ms linear",
        }}
      />
    </div>
  );
}
```

---

**5. Grid Lights**

- **Prompt:** Build an interactive grid where clicked lights activate, and upon filling the target set, deactivate in the exact reverse order of activation.
- **Example:**

```js
import React, { useState } from "react";

function GridLights() {
  const [order, setOrder] = useState([]);
  const [isDeactivating, setIsDeactivating] = useState(false);
  const totalCells = 9;

  const handleClick = (index) => {
    if (order.includes(index) || isDeactivating) return;
    const nextOrder = [...order, index];
    setOrder(nextOrder);

    if (nextOrder.length === totalCells) {
      setIsDeactivating(true);
      const interval = setInterval(() => {
        setOrder((prev) => {
          const updated = [...prev];
          updated.pop();
          if (updated.length === 0) {
            clearInterval(interval);
            setIsDeactivating(false);
          }
          return updated;
        });
      }, 300);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 60px)",
        gap: "10px",
      }}
    >
      {Array.from({ length: totalCells }).map((_, idx) => (
        <button
          key={idx}
          onClick={() => handleClick(idx)}
          style={{
            width: "60px",
            height: "60px",
            background: order.includes(idx) ? "#00e676" : "#fff",
          }}
        />
      ))}
    </div>
  );
}
```

---

**6. Tabs / Tabs II / Tabs III**

- **Prompt:** Build an accessible tab panel switcher with appropriate `role="tablist"`, `role="tab"`, `aria-selected`, and keyboard navigation support.
- **Example:**

```js
import React, { useState } from "react";

function Tabs({ tabs }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div role="tablist" aria-label="Sample Tabs">
        {tabs.map((tab, idx) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={activeTab === idx}
            aria-controls={`panel-${idx}`}
            id={`tab-${idx}`}
            tabIndex={activeTab === idx ? 0 : -1}
            onClick={() => setActiveTab(idx)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {tabs[activeTab].content}
      </div>
    </div>
  );
}
```

---

**7. Like Button**

- **Prompt:** Build an interactive Like button with idle, hover, active, and loading/liked state management.
- **Example:**

```js
import React, { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const handleLike = async () => {
    setIsPending(true);
    // Simulate network request
    await new Promise((res) => setTimeout(res, 500));
    setLiked((prev) => !prev);
    setIsPending(false);
  };

  return (
    <button
      onClick={handleLike}
      disabled={isPending}
      style={{
        color: liked ? "#e91e63" : "#666",
        borderColor: liked ? "#e91e63" : "#ccc",
      }}
    >
      {isPending ? "Processing..." : liked ? "❤️ Liked" : "🤍 Like"}
    </button>
  );
}
```

---

**8. Stopwatch**

- **Prompt:** Build a stopwatch widget tracking elapsed time with Start, Stop/Pause, and Reset controls.
- **Example:**

```js
import React, { useState, useEffect } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;
    if (isRunning) {
      intervalId = setInterval(() => setTime((t) => t + 10), 10);
    }
    return () => clearInterval(intervalId);
  }, [isRunning]);

  return (
    <div>
      <h2>{(time / 1000).toFixed(2)}s</h2>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Stop</button>
      <button
        onClick={() => {
          setIsRunning(false);
          setTime(0);
        }}
      >
        Reset
      </button>
    </div>
  );
}
```

---

**9. Limit**

- **Prompt:** Implement `limit(fn, n)` to restrict execution of a target callback to at most $N$ times, returning the result of the last successful invocation thereafter.
- **Example:**

```javascript
function limit(fn, n) {
  let count = 0;
  let lastResult;

  return function (...args) {
    if (count < n) {
      count += 1;
      lastResult = fn.apply(this, args);
    }
    return lastResult;
  };
}

// Usage:
// const limitedLog = limit(x => x * 2, 2);
// limitedLog(2); // 4
// limitedLog(3); // 6
// limitedLog(4); // 6 (retains last result)
```

---

**10. Once**

- **Prompt:** Implement `once(fn)` ensuring that a callback executes only on the initial call and returns that cached return value on all subsequent calls.
- **Example:**

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

// Usage:
// const init = once(() => console.log('Init DB'));
// init(); // 'Init DB'
// init(); // No output
```

---

**11. Traffic Light**

- **Prompt:** Build a traffic light component cycling continuously between green, yellow, and red using timed intervals.
- **Example:**

```js
import React, { useState, useEffect } from "react";

const LIGHT_CONFIG = {
  red: { next: "green", duration: 4000 },
  yellow: { next: "red", duration: 1000 },
  green: { next: "yellow", duration: 3000 },
};

function TrafficLight() {
  const [currentLight, setCurrentLight] = useState("green");

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentLight(LIGHT_CONFIG[currentLight].next);
    }, LIGHT_CONFIG[currentLight].duration);

    return () => clearTimeout(timer);
  }, [currentLight]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "40px",
        gap: "8px",
        background: "#333",
        padding: "8px",
      }}
    >
      {["red", "yellow", "green"].map((color) => (
        <div
          key={color}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            backgroundColor: color,
            opacity: currentLight === color ? 1 : 0.2,
          }}
        />
      ))}
    </div>
  );
}
```

---

**12. Debounce II**

- **Prompt:** Implement a debounce utility with `.cancel()` and `.flush()` methods to abort pending executions or invoke them immediately.
- **Example:**

```javascript
function debounce(fn, delay) {
  let timerId = null;
  let lastArgs = null;
  let lastThis = null;

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn.apply(lastThis, lastArgs);
      timerId = null;
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timerId);
    timerId = null;
  };

  debounced.flush = () => {
    if (timerId) {
      clearTimeout(timerId);
      fn.apply(lastThis, lastArgs);
      timerId = null;
    }
  };

  return debounced;
}
```

---

**13. Curry / Curry II / Curry III**

- **Prompt:** Implement variadic and recursive currying functions that accumulate parameters across calls until evaluated.
- **Example:**

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function (...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
}

// Usage:
// const sum3 = (a, b, c) => a + b + c;
// const curriedSum = curry(sum3);
// curriedSum(1)(2)(3); // 6
// curriedSum(1, 2)(3); // 6
```

---

**14. Queue**

- **Prompt:** Implement a standard Queue data structure with `enqueue`, `dequeue`, `peek`, `isEmpty`, and `size` methods.
- **Example:**

```javascript
class Queue {
  constructor() {
    this.items = {};
    this.head = 0;
    this.tail = 0;
  }

  enqueue(item) {
    this.items[this.tail++] = item;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const item = this.items[this.head];
    delete this.items[this.head++];
    return item;
  }

  peek() {
    return this.items[this.head];
  }

  isEmpty() {
    return this.size() === 0;
  }

  size() {
    return this.tail - this.head;
  }
}
```

---

**15. Analog Clock**

- **Prompt:** Build an analog clock UI with rotating hour, minute, and second hands synced to the current system time.
- **Example:**

```js
import React, { useState, useEffect } from "react";

function AnalogClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const secDeg = time.getSeconds() * 6;
  const minDeg = time.getMinutes() * 6 + time.getSeconds() * 0.1;
  const hrDeg = (time.getHours() % 12) * 30 + time.getMinutes() * 0.5;

  return (
    <div
      style={{
        width: 150,
        height: 150,
        borderRadius: "50%",
        border: "2px solid #000",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "40%",
          height: "2px",
          background: "#000",
          transformOrigin: "0% 50%",
          transform: `rotate(${hrDeg - 90}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "48%",
          height: "2px",
          background: "#666",
          transformOrigin: "0% 50%",
          transform: `rotate(${minDeg - 90}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "48%",
          height: "1px",
          background: "#e91e63",
          transformOrigin: "0% 50%",
          transform: `rotate(${secDeg - 90}deg)`,
        }}
      />
    </div>
  );
}
```

---

**16. Stack**

- **Prompt:** Implement a Stack data structure with `push`, `pop`, `peek`, `isEmpty`, and `size` operations.
- **Example:**

```javascript
class Stack {
  constructor() {
    this.items = [];
  }

  push(item) {
    this.items.push(item);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }
}
```

---

**17. Event Emitter / Event Emitter II**

- **Prompt:** Implement an EventEmitter class supporting `on(eventName, listener)`, `emit(eventName, ...args)`, and an `unsubscribe()` method returned by subscription.
- **Example:**

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  subscribe(eventName, callback) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }
    const listeners = this.events.get(eventName);
    listeners.add(callback);

    return {
      unsubscribe: () => listeners.delete(callback),
    };
  }

  emit(eventName, ...args) {
    if (!this.events.has(eventName)) return [];
    const results = [];
    for (const callback of this.events.get(eventName)) {
      results.push(callback(...args));
    }
    return results;
  }
}
```

---

**18. Deep Equal**

- **Prompt:** Implement a function `deepEqual(a, b)` that deeply compares primitives, arrays, nested objects, and distinct reference types for equality.
- **Example:**

```javascript
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (
    typeof a !== "object" ||
    a === null ||
    typeof b !== "object" ||
    b === null
  )
    return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (
      !Object.prototype.hasOwnProperty.call(b, key) ||
      !deepEqual(a[key], b[key])
    ) {
      return false;
    }
  }

  return true;
}

// Usage:
// deepEqual({ x: [1, 2] }, { x: [1, 2] }); // true
```

---

**19. Contact Form & Signup Form**

- **Prompt:** Build an interactive form capturing inputs with local field validation and mock asynchronous API dispatch.
- **Example:**

```js
import React, { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setStatus("Please fill required fields.");
      return;
    }
    setStatus("Sending...");
    setTimeout(() => setStatus("Message sent successfully!"), 600);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <textarea
        placeholder="Message"
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
      />
      <button type="submit">Submit</button>
      <p>{status}</p>
    </form>
  );
}
```

---

**20. Holy Grail Layout**

- **Prompt:** Build the classic Holy Grail layout using CSS Grid or Flexbox featuring header, footer, and 3 fluid columns (left nav, center content, right sidebar).
- **Example:**

```js
function HolyGrail() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: "auto 1fr auto",
        minHeight: "100vh",
      }}
    >
      <header style={{ background: "#333", color: "#fff", padding: "1rem" }}>
        Header
      </header>
      <div style={{ display: "flex", flex: 1 }}>
        <nav style={{ width: "200px", background: "#f4f4f4", padding: "1rem" }}>
          Nav
        </nav>
        <main style={{ flex: 1, padding: "1rem" }}>Main Content</main>
        <aside
          style={{ width: "200px", background: "#f4f4f4", padding: "1rem" }}
        >
          Sidebar
        </aside>
      </div>
      <footer style={{ background: "#333", color: "#fff", padding: "1rem" }}>
        Footer
      </footer>
    </div>
  );
}
```

---

**21. Tweet Component**

- **Prompt:** Build a tweet card containing avatar, username, handle, timestamp, body text, and interactive action buttons (Reply, Retweet, Like).
- **Example:**

```js
function Tweet({ avatar, name, handle, date, content }) {
  return (
    <article
      style={{
        border: "1px solid #e1e8ed",
        borderRadius: "12px",
        padding: "12px",
        maxWidth: "400px",
      }}
    >
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <img
          src={avatar}
          alt={name}
          style={{ width: 40, height: 40, borderRadius: "50%" }}
        />
        <div>
          <strong>{name}</strong>{" "}
          <span style={{ color: "#657786" }}>
            @{handle} · {date}
          </span>
        </div>
      </div>
      <p style={{ margin: "8px 0" }}>{content}</p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "#657786",
        }}
      >
        <button>💬</button>
        <button>🔁</button>
        <button>❤️</button>
      </div>
    </article>
  );
}
```

---

**22. Array.prototype.at**

- **Prompt:** Implement polyfill `Array.prototype.at(index)` to support negative and zero-based array indexing.
- **Example:**

```javascript
Array.prototype.myAt = function (index) {
  const k = Math.trunc(index) || 0;
  const targetIndex = k >= 0 ? k : this.length + k;
  if (targetIndex < 0 || targetIndex >= this.length) return undefined;
  return this[targetIndex];
};

// Usage:
// [10, 20, 30].myAt(-1); // 30
```

---

**23. Star Rating**

- **Prompt:** Build an interactive 5-star rating widget supporting click-to-select, hover highlights, and reset.
- **Example:**

```js
import React, { useState } from "react";

function StarRating({ totalStars = 5 }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div>
      {Array.from({ length: totalStars }, (_, i) => {
        const starValue = i + 1;
        return (
          <button
            key={starValue}
            onClick={() => setRating(starValue)}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(0)}
            style={{
              cursor: "pointer",
              color: starValue <= (hover || rating) ? "#ffc107" : "#e4e5e9",
              fontSize: "24px",
              border: "none",
              background: "transparent",
            }}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
```

---

**24. Temperature Converter**

- **Prompt:** Build a bi-directional temperature converter updating Celsius and Fahrenheit synchronously ($F = C \times \frac{9}{5} + 32$).
- **Example:**

```js
import React, { useState } from "react";

function TemperatureConverter() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const handleCChange = (val) => {
    setCelsius(val);
    setFahrenheit(
      val === "" ? "" : String(((parseFloat(val) * 9) / 5 + 32).toFixed(2)),
    );
  };

  const handleFChange = (val) => {
    setFahrenheit(val);
    setCelsius(
      val === "" ? "" : String((((parseFloat(val) - 32) * 5) / 9).toFixed(2)),
    );
  };

  return (
    <div>
      <label>
        Celsius:
        <input
          type="number"
          value={celsius}
          onChange={(e) => handleCChange(e.target.value)}
        />
      </label>
      <span> = </span>
      <label>
        Fahrenheit:
        <input
          type="number"
          value={fahrenheit}
          onChange={(e) => handleFChange(e.target.value)}
        />
      </label>
    </div>
  );
}
```

---

**25. Digital Clock**

- **Prompt:** Build a digital clock component that displays time formatted in `HH:MM:SS`.
- **Example:**

```js
import React, { useState, useEffect } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (n) => String(n).padStart(2, "0");
  const hours = format(time.getHours());
  const minutes = format(time.getMinutes());
  const seconds = format(time.getSeconds());

  return (
    <div
      style={{ fontSize: "2rem", fontFamily: "monospace" }}
    >{`${hours}:${minutes}:${seconds}`}</div>
  );
}
```

---

**26. Todo List**

- **Prompt:** Build a todo list where items can be created, marked complete, and removed from state.
- **Example:**

```js
import React, { useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input }]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            {t.text} <button onClick={() => deleteTodo(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

**27. Camel Case Keys**

- **Prompt:** Implement a recursive helper `camelCaseKeys(obj)` converting snake_case or kebab-case keys into camelCase.
- **Example:**

```javascript
function camelCaseKeys(obj) {
  if (Array.isArray(obj)) return obj.map(camelCaseKeys);
  if (obj !== null && typeof obj === "object") {
    return Object.keys(obj).reduce((acc, key) => {
      const camelKey = key.replace(/([-_][a-z])/gi, ($1) =>
        $1.toUpperCase().replace("-", "").replace("_", ""),
      );
      acc[camelKey] = camelCaseKeys(obj[key]);
      return acc;
    }, {});
  }
  return obj;
}

// Usage:
// camelCaseKeys({ first_name: 'John', contact_details: { phone_number: '123' } });
// Output: { firstName: 'John', contactDetails: { phoneNumber: '123' } }
```

---

**28. Text Search / Text Search II**

- **Prompt:** Implement `textSearch(text, queries)` highlighting all matching query words within a text string by wrapping them with `<b>` tags.
- **Example:**

```javascript
function textSearch(text, queries) {
  if (!text || !queries || queries.length === 0) return text;
  const words = Array.isArray(queries) ? queries : [queries];
  const regex = new RegExp(`(${words.join("|")})`, "gi");
  return text.replace(regex, "<b>$1</b>");
}

// Usage:
// textSearch('The quick brown fox', ['quick', 'fox']);
// Output: "The <b>quick</b> brown <b>fox</b>"
```

---

**29. Array.prototype.filter**

- **Prompt:** Implement a custom `myFilter(callback, thisArg)` on the Array prototype.
- **Example:**

```javascript
Array.prototype.myFilter = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

// Usage:
// [1, 2, 3, 4].myFilter(x => x % 2 === 0); // [2, 4]
```

---

**30. Function.prototype.bind**

- **Prompt:** Implement a custom `myBind(thisArg, ...boundArgs)` polyfill on the Function prototype.
- **Example:**

```javascript
Function.prototype.myBind = function (thisArg, ...boundArgs) {
  const fn = this;
  return function (...args) {
    return fn.apply(thisArg, [...boundArgs, ...args]);
  };
};

// Usage:
// function greet(greeting) { return `${greeting}, ${this.name}`; }
// const bindGreet = greet.myBind({ name: 'Alex' }, 'Hello');
// bindGreet(); // "Hello, Alex"
```

---

**31. Counter (Warmup)**

- **Prompt:** Build a simple counter component incrementing and decrementing numerical state on button clicks.
- **Example:**

```js
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button onClick={() => setCount((c) => c - 1)}>Decrement</button>
    </div>
  );
}
```

---

**32. Promise.race**

- **Prompt:** Implement `promiseRace(iterable)` that settles immediately with the value or reason of the first resolving or rejecting promise.
- **Example:**

```javascript
function promiseRace(iterable) {
  return new Promise((resolve, reject) => {
    for (const item of iterable) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}

// Usage:
// promiseRace([new Promise(res => setTimeout(() => res('fast'), 100)), new Promise(res => setTimeout(() => res('slow'), 500))]).then(console.log);
// Output: 'fast'
```

---

**33. Promise.any**

- **Prompt:** Implement `promiseAny(iterable)` that resolves as soon as any promise fulfills, or rejects with an `AggregateError` if all reject.
- **Example:**

```javascript
function promiseAny(iterable) {
  return new Promise((resolve, reject) => {
    const promises = Array.from(iterable);
    if (promises.length === 0) {
      return reject(new AggregateError([], "All promises were rejected"));
    }

    const errors = [];
    let rejectedCount = 0;

    promises.forEach((p, idx) => {
      Promise.resolve(p)
        .then(resolve)
        .catch((err) => {
          errors[idx] = err;
          rejectedCount += 1;
          if (rejectedCount === promises.length) {
            reject(new AggregateError(errors, "All promises were rejected"));
          }
        });
    });
  });
}
```

---

**34. Data Selection**

- **Prompt:** Implement a query evaluation function `selectData(rows, criteria)` to filter an array of dataset objects matching various logical constraints.
- **Example:**

```javascript
function selectData(rows, { minAge, role } = {}) {
  return rows.filter((row) => {
    if (minAge !== undefined && row.age < minAge) return false;
    if (role !== undefined && row.role !== role) return false;
    return true;
  });
}

// Usage:
// const users = [{ age: 20, role: 'admin' }, { age: 30, role: 'user' }];
// selectData(users, { minAge: 25 }); // [{ age: 30, role: 'user' }]
```
