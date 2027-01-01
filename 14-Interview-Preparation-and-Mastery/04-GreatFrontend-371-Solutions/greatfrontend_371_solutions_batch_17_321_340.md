# GreatFrontEnd 371 Solutions — Batch 17 (Questions 321–340)

This file covers questions **321 to 340** with their title, question description, input/output examples, and JavaScript / React implementations.

## 321. Event Emitter

**Meta:** Free · JS functions · Medium

### Question Description

Implement an `EventEmitter` class with `on(eventName, listener)`, `off(eventName, listener)`, and `emit(eventName, ...args)`.

### Input / Output

- **Input:** `emitter.on('foo', fn); emitter.emit('foo', 1, 2); emitter.off('foo', fn);`
- **Output:** `emit` returns `true` if the event had listeners, `false` otherwise.

### Solution (JS)

```javascript
export class EventEmitter {
  constructor() {
    this._events = new Map();
  }

  on(eventName, listener) {
    if (!this._events.has(eventName)) {
      this._events.set(eventName, []);
    }
    this._events.get(eventName).push(listener);
    return this;
  }

  off(eventName, listener) {
    const listeners = this._events.get(eventName);
    if (!listeners) return this;
    const idx = listeners.indexOf(listener);
    if (idx !== -1) listeners.splice(idx, 1);
    return this;
  }

  emit(eventName, ...args) {
    const listeners = this._events.get(eventName);
    if (!listeners || listeners.length === 0) return false;
    listeners.slice().forEach((fn) => fn(...args));
    return true;
  }
}
```

## 322. Deep Equal

**Meta:** Free · JS functions · Medium

### Question Description

Implement `deepEqual(valueA, valueB)` to determine whether two values (primitives, arrays, or plain objects) are deeply equal.

### Input / Output

- **Input:** `deepEqual({ a: [1, 2] }, { a: [1, 2] })`
- **Output:** `true`

### Solution (JS)

```javascript
export function deepEqual(valueA, valueB) {
  if (Object.is(valueA, valueB)) return true;

  if (
    valueA === null ||
    valueB === null ||
    typeof valueA !== "object" ||
    typeof valueB !== "object"
  ) {
    return false;
  }

  const isArrA = Array.isArray(valueA);
  const isArrB = Array.isArray(valueB);
  if (isArrA !== isArrB) return false;

  if (isArrA) {
    if (valueA.length !== valueB.length) return false;
    return valueA.every((item, i) => deepEqual(item, valueB[i]));
  }

  const keysA = Object.keys(valueA);
  const keysB = Object.keys(valueB);
  if (keysA.length !== keysB.length) return false;

  return keysA.every(
    (key) =>
      Object.prototype.hasOwnProperty.call(valueB, key) &&
      deepEqual(valueA[key], valueB[key]),
  );
}
```

## 323. Contact Form

**Meta:** Free · UI coding · Easy

### Question Description

Build a contact form with `name`, `email`, and `message` fields that submits user feedback to a backend API via `POST`.

### Input / Output

- **Input:** User fills out form fields and clicks "Send".
- **Output:** Submits JSON payload and displays a success/error alert.

### Solution (React)

```js
import { useState } from "react";

export function ContactForm({ apiUrl }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("Thank you! Your message has been sent.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("Error submitting form. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "grid", gap: 8, maxWidth: 320 }}
    >
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <textarea
        name="message"
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <button type="submit">Send</button>
      {status && <p>{status}</p>}
    </form>
  );
}
```

## 324. Signup Form

**Meta:** Premium · UI coding · Medium

### Question Description

Build a signup form with client-side validation for `username`, `email`, `password`, and `confirmPassword`, submitting valid data to a backend API.

### Input / Output

- **Input:** Form fields (`username`, `email`, `password`, `confirmPassword`).
- **Output:** Displays validation errors or submits to API.

### Solution (React)

```js
import { useState } from "react";

export function SignupForm({ apiUrl }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (form.username.length < 4) errs.username = "Min 4 characters";
    if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
    if (form.password.length < 6) errs.password = "Min 6 characters";
    if (form.password !== form.confirmPassword) {
      errs.confirmPassword = "Passwords do not match";
    }
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
  }

  const onChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "grid", gap: 8, maxWidth: 320 }}
    >
      <input
        placeholder="Username"
        value={form.username}
        onChange={onChange("username")}
      />
      {errors.username && (
        <small style={{ color: "red" }}>{errors.username}</small>
      )}
      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={onChange("email")}
      />
      {errors.email && <small style={{ color: "red" }}>{errors.email}</small>}
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={onChange("password")}
      />
      {errors.password && (
        <small style={{ color: "red" }}>{errors.password}</small>
      )}
      <input
        type="password"
        placeholder="Confirm Password"
        value={form.confirmPassword}
        onChange={onChange("confirmPassword")}
      />
      {errors.confirmPassword && (
        <small style={{ color: "red" }}>{errors.confirmPassword}</small>
      )}
      <button type="submit">Sign Up</button>
    </form>
  );
}
```

## 325. Holy Grail

**Meta:** Free · UI coding · Easy

### Question Description

Build the classic Holy Grail layout consisting of a full-width header, a 3-column middle section (navigation sidebar, main content, right sidebar), and a full-width footer.

### Input / Output

- **Input:** None.
- **Output:** Full-viewport responsive flexbox/grid layout.

### Solution (React)

```js
export function HolyGrail() {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <header style={{ background: "#fb923c", height: 60, padding: 12 }}>
        Header
      </header>
      <div style={{ display: "flex", flex: 1 }}>
        <nav style={{ background: "#f87171", width: 120, padding: 12 }}>
          Navigation
        </nav>
        <main style={{ background: "#fef08a", flex: 1, padding: 12 }}>
          Main Content
        </main>
        <aside style={{ background: "#f87171", width: 120, padding: 12 }}>
          Sidebar
        </aside>
      </div>
      <footer style={{ background: "#9ca3af", height: 80, padding: 12 }}>
        Footer
      </footer>
    </div>
  );
}
```

## 326. Tweet

**Meta:** Premium · UI coding · Easy

### Question Description

Build a social post card component displaying the author's avatar, name, handle, timestamp, message body, and interaction counts (replies, retweets, likes).

### Input / Output

- **Input:** `{ avatar, name, handle, date, message, replyCount, retweetCount, likeCount }`
- **Output:** Styled social post card.

### Solution (React)

```js
export function Tweet({
  avatar,
  name,
  handle,
  date,
  message,
  replyCount = 0,
  retweetCount = 0,
  likeCount = 0,
}) {
  return (
    <article
      style={{
        display: "flex",
        gap: 12,
        padding: 16,
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        maxWidth: 480,
      }}
    >
      <img
        src={avatar}
        alt={name}
        style={{ width: 48, height: 48, borderRadius: "50%" }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", gap: 6, alignItems: "baseline" }}>
          <strong>{name}</strong>
          <span style={{ color: "#6b7280" }}>@{handle}</span>
          <span style={{ color: "#6b7280" }}>· {date}</span>
        </div>
        <p style={{ margin: "6px 0" }}>{message}</p>
        <div
          style={{ display: "flex", gap: 24, color: "#6b7280", fontSize: 14 }}
        >
          <span>💬 {replyCount}</span>
          <span>🔁 {retweetCount}</span>
          <span>❤️ {likeCount}</span>
        </div>
      </div>
    </article>
  );
}
```

## 327. Array.prototype.at

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a polyfill `myAt(index)` on `Array.prototype` that returns the element at `index`, supporting negative indices counted from the end of the array.

### Input / Output

- **Input:** `[10, 20, 30].myAt(-1)`
- **Output:** `30`

### Solution (JS)

```javascript
Array.prototype.myAt = function (index) {
  const len = this.length;
  const idx = index < 0 ? len + index : index;
  if (idx < 0 || idx >= len) return undefined;
  return this[idx];
};
```

## 328. Star Rating

**Meta:** Free · UI coding · Medium

### Question Description

Build a star rating component showing a row of star icons where users can hover to preview and click to select a rating.

### Input / Output

- **Input:** `{ max = 5, value, onChange }`
- **Output:** Interactive React Star Rating widget.

### Solution (React)

```js
import { useState } from "react";

export function StarRating({ max = 5, value = 0, onChange }) {
  const [hovered, setHovered] = useState(null);
  const displayRating = hovered ?? value;

  return (
    <div style={{ display: "flex", gap: 4 }}>
      {Array.from({ length: max }, (_, i) => {
        const starVal = i + 1;
        return (
          <button
            key={starVal}
            type="button"
            aria-label={`Rate ${starVal} out of ${max}`}
            onClick={() => onChange(starVal)}
            onMouseEnter={() => setHovered(starVal)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 28,
              color: starVal <= displayRating ? "#eab308" : "#d1d5db",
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

## 329. Temperature Converter

**Meta:** Premium · UI coding · Easy

### Question Description

Build a temperature converter widget that converts bidirectionally between Celsius and Fahrenheit as the user types.

### Input / Output

- **Input:** Numeric input in either Celsius or Fahrenheit field.
- **Output:** Corresponding converted value rounded to 4 decimal places.

### Solution (React)

```js
import { useState } from "react";

export function TemperatureConverter() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  function format(num) {
    return /\.\d{5}/.test(String(num)) ? Number(num.toFixed(4)) : num;
  }

  function onCelsiusChange(e) {
    const val = e.target.value;
    setCelsius(val);
    if (val === "" || Number.isNaN(Number(val))) {
      setFahrenheit("");
    } else {
      setFahrenheit(String(format((Number(val) * 9) / 5 + 32)));
    }
  }

  function onFahrenheitChange(e) {
    const val = e.target.value;
    setFahrenheit(val);
    if (val === "" || Number.isNaN(Number(val))) {
      setCelsius("");
    } else {
      setCelsius(String(format(((Number(val) - 32) * 5) / 9)));
    }
  }

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <label>
        Celsius:{" "}
        <input type="number" value={celsius} onChange={onCelsiusChange} />
      </label>
      <span>=</span>
      <label>
        Fahrenheit:{" "}
        <input type="number" value={fahrenheit} onChange={onFahrenheitChange} />
      </label>
    </div>
  );
}
```

## 330. Digital Clock

**Meta:** Free · UI coding · Medium

### Question Description

Build a live digital clock that displays the current time in `HH:MM:SS` format using 24-hour notation and updates every second.

### Input / Output

- **Input:** System clock.
- **Output:** Live `HH:MM:SS` digital clock component.

### Solution (React)

```js
import { useEffect, useState } from "react";

function pad(n) {
  return String(n).padStart(2, "0");
}

export function DigitalClock() {
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());

  return (
    <time
      dateTime={`${hours}:${minutes}:${seconds}`}
      style={{
        display: "inline-block",
        fontFamily: "monospace",
        fontSize: 36,
        padding: "12px 24px",
        background: "#111827",
        color: "#22c55e",
        borderRadius: 8,
      }}
    >
      {hours}:{minutes}:{seconds}
    </time>
  );
}
```

## 331. Progress Bar

**Meta:** Premium · UI coding · Easy

### Question Description

Build a Progress Bar component that displays the percentage completion of an operation, clamped between `0` and `100`.

### Input / Output

- **Input:** `{ value: number }` (0 to 100)
- **Output:** Accessible progress bar (`role="progressbar"`).

### Solution (React)

```js
const MIN = 0;
const MAX = 100;

export function ProgressBar({ value = 0 }) {
  const clamped = Math.min(Math.max(value, MIN), MAX);

  return (
    <div
      style={{
        width: "100%",
        height: 20,
        background: "#e5e7eb",
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        style={{
          width: `${clamped}%`,
          height: "100%",
          background: "#2563eb",
          color: "#fff",
          textAlign: "center",
          fontSize: 12,
          lineHeight: "20px",
          transition: "width 200ms ease",
        }}
      >
        {clamped}%
      </div>
    </div>
  );
}
```

## 332. Todo List

**Meta:** Free · UI coding · Medium

### Question Description

Build a Todo List component allowing users to add new tasks and delete existing tasks.

### Input / Output

- **Input:** Text input for new task + Submit / Delete button clicks.
- **Output:** Interactive React Todo List.

### Solution (React)

```js
import { useState } from "react";

export function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, label: "Walk the dog" },
    { id: 2, label: "Water the plants" },
  ]);
  const [newTask, setNewTask] = useState("");

  function addTask(e) {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setTasks((prev) => [...prev, { id: Date.now(), label: trimmed }]);
    setNewTask("");
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <div>
      <h1>Todo List</h1>
      <form onSubmit={addTask}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add your task"
        />
        <button type="submit">Submit</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.label}</span>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## 333. Camel Case Keys

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `camelCaseKeys(object)` to recursively convert all `snake_case` keys in an object (or array of objects) to `camelCase`.

### Input / Output

- **Input:** `camelCaseKeys({ foo_bar: true, nested_obj: { hello_world: 1 } })`
- **Output:** `{ fooBar: true, nestedObj: { helloWorld: 1 } }`

### Solution (JS)

```javascript
function toCamelCase(str) {
  return str.toLowerCase().replace(/_([a-z])/g, (_, ch) => ch.toUpperCase());
}

export function camelCaseKeys(object) {
  if (Array.isArray(object)) {
    return object.map((item) => camelCaseKeys(item));
  }
  if (object !== null && typeof object === "object") {
    const result = {};
    for (const [key, value] of Object.entries(object)) {
      result[toCamelCase(key)] = camelCaseKeys(value);
    }
    return result;
  }
  return object;
}
```

## 334. Text Search

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `textSearch(text, query)` to wrap all case-insensitive occurrences of `query` in `text` with `<b>...</b>` tags, merging adjacent/overlapping matches.

### Input / Output

- **Input:** `textSearch('The Quick Brown Fox', 'fox')`
- **Output:** `'The Quick Brown <b>Fox</b>'`

### Solution (JS)

```javascript
export function textSearch(text, query) {
  if (!text.trim() || !query.trim()) return text;

  const boldChars = new Array(text.length).fill(false);
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();

  let i = 0;
  while (i < text.length) {
    const idx = lowerText.indexOf(lowerQuery, i);
    if (idx === -1) break;
    boldChars.fill(true, idx, idx + query.length);
    i = idx + query.length;
  }

  let result = "";
  for (let j = 0; j < text.length; j++) {
    const isBold = boldChars[j];
    const prevBold = j > 0 && boldChars[j - 1];
    if (isBold && !prevBold) result += "<b>";
    if (!isBold && prevBold) result += "</b>";
    result += text[j];
  }
  if (boldChars[text.length - 1]) result += "</b>";

  return result;
}
```

## 335. Text Search II

**Meta:** Premium · JS functions · Medium

### Question Description

Extend `textSearch` to accept an array of `queries`, highlighting all case-insensitive occurrences and merging overlapping/adjacent `<b>...</b>` tags.

### Input / Output

- **Input:** `textSearchII('The quick brown fox', ['quick', 'fox'])`
- **Output:** `'The <b>quick</b> brown <b>fox</b>'`

### Solution (JS)

```javascript
export function textSearchII(text, queries) {
  if (!text.trim() || !queries || queries.length === 0) return text;

  const boldChars = new Array(text.length).fill(false);
  const lowerText = text.toLowerCase();

  for (const query of queries) {
    if (!query) continue;
    const lowerQuery = query.toLowerCase();
    let i = 0;
    while (i < text.length) {
      const idx = lowerText.indexOf(lowerQuery, i);
      if (idx === -1) break;
      boldChars.fill(true, idx, idx + query.length);
      i = idx + 1;
    }
  }

  let result = "";
  for (let j = 0; j < text.length; j++) {
    const isBold = boldChars[j];
    const prevBold = j > 0 && boldChars[j - 1];
    if (isBold && !prevBold) result += "<b>";
    if (!isBold && prevBold) result += "</b>";
    result += text[j];
  }
  if (boldChars[text.length - 1]) result += "</b>";

  return result;
}
```

## 336. Array.prototype.filter

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a polyfill `myFilter(callbackFn, thisArg)` on `Array.prototype`.

### Input / Output

- **Input:** `[1, 2, 3, 4].myFilter((n) => n % 2 === 0)`
- **Output:** `[2, 4]`

### Solution (JS)

```javascript
Array.prototype.myFilter = function (callbackFn, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (Object.hasOwn(this, i) && callbackFn.call(thisArg, this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};
```

## 337. Function.prototype.bind

**Meta:** Premium · JS functions · Easy

### Question Description

Implement a polyfill `myBind(thisArg, ...boundArgs)` on `Function.prototype` that returns a new function with `this` and optional leading arguments bound.

### Input / Output

- **Input:** `const bound = fn.myBind({ x: 10 }, 1); bound(2);`
- **Output:** Invokes `fn` with `this = { x: 10 }` and args `(1, 2)`.

### Solution (JS)

```javascript
Function.prototype.myBind = function (thisArg, ...boundArgs) {
  const originalFn = this;
  return function (...callArgs) {
    return originalFn.apply(thisArg, [...boundArgs, ...callArgs]);
  };
};
```

## 338. Counter

**Meta:** Free · UI coding · Easy

### Question Description

Build a simple Counter component that displays the current count and increments it whenever the button is clicked.

### Input / Output

- **Input:** Button click.
- **Output:** Updated count text (`Clicks: N`).

### Solution (React)

```js
import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((c) => c + 1)}>Clicks: {count}</button>
  );
}
```

## 339. Promise.race

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `promiseRace(iterable)` returning a `Promise` that fulfills or rejects as soon as any promise in `iterable` settles.

### Input / Output

- **Input:** `await promiseRace([slowPromise, fastPromise])`
- **Output:** Result (or rejection) of the first settled promise.

### Solution (JS)

```javascript
export function promiseRace(iterable) {
  return new Promise((resolve, reject) => {
    for (const item of iterable) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}
```

## 340. Promise.any

**Meta:** Free · JS functions · Medium

### Question Description

Implement `promiseAny(iterable)` returning a `Promise` that resolves as soon as any input promise fulfills, or rejects with an `AggregateError` if all reject.

### Input / Output

- **Input:** `await promiseAny([Promise.reject('e'), Promise.resolve(42)])`
- **Output:** `42`

### Solution (JS)

```javascript
export function promiseAny(iterable) {
  const items = Array.from(iterable);
  return new Promise((resolve, reject) => {
    if (items.length === 0) {
      reject(new AggregateError([], "All promises were rejected"));
      return;
    }

    const errors = new Array(items.length);
    let rejectedCount = 0;

    items.forEach((item, i) => {
      Promise.resolve(item).then(resolve, (err) => {
        errors[i] = err;
        rejectedCount++;
        if (rejectedCount === items.length) {
          reject(new AggregateError(errors, "All promises were rejected"));
        }
      });
    });
  });
}
```
