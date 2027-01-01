# GreatFrontEnd 371 Solutions — Batch 15 (Questions 281–300)

This file covers questions **281 to 300** with their title, question description, input/output examples, and JavaScript / React implementations.

## 281. Difference

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `difference(array, values)` that creates an array of values from `array` that are not present in `values` (using SameValueZero equality).

### Input / Output

- **Input:** `difference([1, 2, 3], [2, 3])`
- **Output:** `[1]`

### Solution (JS)

```javascript
export function difference(array, values) {
  const excluded = new Set(values);
  return array.filter((item) => !excluded.has(item));
}
```

## 282. Drop Right While

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `dropRightWhile(array, predicate)` that creates a slice of `array` excluding elements dropped from the end until `predicate` returns falsy.

### Input / Output

- **Input:** `dropRightWhile([1, 2, 3, 4, 5], (n) => n > 3)`
- **Output:** `[1, 2, 3]`

### Solution (JS)

```javascript
export function dropRightWhile(array, predicate) {
  let index = array.length - 1;
  while (index >= 0 && predicate(array[index], index, array)) {
    index--;
  }
  return array.slice(0, index + 1);
}
```

## 283. Drop While

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `dropWhile(array, predicate)` that creates a slice of `array` excluding elements dropped from the beginning until `predicate` returns falsy.

### Input / Output

- **Input:** `dropWhile([1, 2, 3, 4, 5], (n) => n < 3)`
- **Output:** `[3, 4, 5]`

### Solution (JS)

```javascript
export function dropWhile(array, predicate) {
  let index = 0;
  while (index < array.length && predicate(array[index], index, array)) {
    index++;
  }
  return array.slice(index);
}
```

## 284. Fill

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `fill(array, value, start = 0, end = array.length)` that mutates and returns `array` with elements from `start` up to (not including) `end` replaced by `value`.

### Input / Output

- **Input:** `fill([1, 2, 3, 4], '*', 1, 3)`
- **Output:** `[1, '*', '*', 4]`

### Solution (JS)

```javascript
export function fill(array, value, start = 0, end = array.length) {
  const len = array.length;
  const actualStart =
    start < 0 ? Math.max(len + start, 0) : Math.min(start, len);
  const actualEnd = end < 0 ? Math.max(len + end, 0) : Math.min(end, len);

  for (let i = actualStart; i < actualEnd; i++) {
    array[i] = value;
  }
  return array;
}
```

## 285. Transfer List

**Meta:** Free · UI coding · Medium

### Question Description

Build a component that allows transferring selected or all items between two lists with checkboxes and arrow buttons (`<<`, `<`, `>`, `>>`).

### Input / Output

- **Input:** Initial left and right string arrays.
- **Output:** Interactive React Transfer List component.

### Solution (React)

```js
import { useState } from "react";

export function TransferList({
  initialLeft = ["HTML", "JavaScript", "CSS", "TypeScript"],
  initialRight = ["React", "Angular", "Vue", "Svelte"],
}) {
  const [left, setLeft] = useState(
    initialLeft.map((label) => ({ label, checked: false })),
  );
  const [right, setRight] = useState(
    initialRight.map((label) => ({ label, checked: false })),
  );

  const toggle = (setter, index) =>
    setter((items) =>
      items.map((item, i) =>
        i === index ? { ...item, checked: !item.checked } : item,
      ),
    );

  const move = (source, setSource, setTarget, all = false) => {
    const moving = source
      .filter((item) => all || item.checked)
      .map((item) => ({ ...item, checked: false }));
    setSource(source.filter((item) => !(all || item.checked)));
    setTarget((items) => [...items, ...moving]);
  };

  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div>
        {left.map((item, i) => (
          <label key={item.label} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => toggle(setLeft, i)}
            />
            {item.label}
          </label>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <button
          disabled={right.length === 0}
          onClick={() => move(right, setRight, setLeft, true)}
        >
          {"<<"}
        </button>
        <button
          disabled={!right.some((i) => i.checked)}
          onClick={() => move(right, setRight, setLeft)}
        >
          {"<"}
        </button>
        <button
          disabled={!left.some((i) => i.checked)}
          onClick={() => move(left, setLeft, setRight)}
        >
          {">"}
        </button>
        <button
          disabled={left.length === 0}
          onClick={() => move(left, setLeft, setRight, true)}
        >
          {">>"}
        </button>
      </div>
      <div>
        {right.map((item, i) => (
          <label key={item.label} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => toggle(setRight, i)}
            />
            {item.label}
          </label>
        ))}
      </div>
    </div>
  );
}
```

## 286. Flight Booker

**Meta:** Premium · UI coding · Easy

### Question Description

Build a flight booking form allowing users to select one-way or return flights, pick departure/return dates, validate that return date is not before departure, and submit.

### Input / Output

- **Input:** Flight type dropdown, date inputs, and Book button.
- **Output:** Alert / confirmation message on valid submission.

### Solution (React)

```js
import { useState } from "react";

const today = new Date().toISOString().split("T")[0];

export function FlightBooker() {
  const [flightType, setFlightType] = useState("one-way");
  const [departureDate, setDepartureDate] = useState(today);
  const [returnDate, setReturnDate] = useState(today);

  function handleSubmit(e) {
    e.preventDefault();
    if (flightType === "one-way") {
      alert(`You have booked a one-way flight on ${departureDate}.`);
    } else {
      alert(
        `You have booked a return flight, departing on ${departureDate} and returning on ${returnDate}.`,
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "grid", gap: 8, maxWidth: 260 }}
    >
      <select
        value={flightType}
        onChange={(e) => setFlightType(e.target.value)}
      >
        <option value="one-way">One-way flight</option>
        <option value="return">Return flight</option>
      </select>
      <input
        type="date"
        min={today}
        value={departureDate}
        onChange={(e) => setDepartureDate(e.target.value)}
        required
      />
      {flightType === "return" && (
        <input
          type="date"
          min={departureDate}
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          required
        />
      )}
      <button type="submit">Book</button>
    </form>
  );
}
```

## 287. Mortgage Calculator

**Meta:** Free · UI coding · Easy

### Question Description

Build a calculator that computes the monthly mortgage payment, total payment, and total interest given loan amount, annual interest rate (%), and loan term (years).

### Input / Output

- **Input:** Loan amount, APR %, and term in years.
- **Output:** Formatted monthly payment, total payment, and total interest.

### Solution (React)

```js
import { useState } from "react";

export function MortgageCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  function calculate(e) {
    e.preventDefault();
    const P = Number(amount);
    const r = Number(rate) / 100 / 12;
    const n = Number(years) * 12;
    if (!P || !r || !n) return;

    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthly * n;
    setResult({
      monthly: monthly.toFixed(2),
      total: total.toFixed(2),
      interest: (total - P).toFixed(2),
    });
  }

  return (
    <form
      onSubmit={calculate}
      style={{ display: "grid", gap: 8, maxWidth: 300 }}
    >
      <input
        type="number"
        placeholder="Loan Amount ($)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <input
        type="number"
        step="0.01"
        placeholder="Interest Rate (%)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Loan Term (years)"
        value={years}
        onChange={(e) => setYears(e.target.value)}
        required
      />
      <button type="submit">Calculate</button>
      {result && (
        <div>
          <p>Monthly Payment: ${result.monthly}</p>
          <p>Total Payment: ${result.total}</p>
          <p>Total Interest: ${result.interest}</p>
        </div>
      )}
    </form>
  );
}
```

## 288. Undoable Counter

**Meta:** Premium · UI coding · Medium

### Question Description

Build a counter with operations (`/2`, `-1`, `+1`, `x2`), a history table recording each operation (`old -> new`), and `Undo` / `Redo` / `Reset` buttons.

### Input / Output

- **Input:** Operation and history control button clicks.
- **Output:** Interactive React Undoable Counter with history log.

### Solution (React)

```js
import { useState } from "react";

const OPS = {
  "/2": (n) => n / 2,
  "-1": (n) => n - 1,
  "+1": (n) => n + 1,
  x2: (n) => n * 2,
};

export function UndoableCounter() {
  const [counter, setCounter] = useState(0);
  const [history, setHistory] = useState([]);
  const [redoList, setRedoList] = useState([]);

  function applyOp(op) {
    const next = OPS[op](counter);
    setHistory([{ op, oldVal: counter, newVal: next }, ...history]);
    setRedoList([]);
    setCounter(next);
  }

  function undo() {
    if (history.length === 0) return;
    const [latest, ...rest] = history;
    setHistory(rest);
    setRedoList([latest, ...redoList]);
    setCounter(latest.oldVal);
  }

  function redo() {
    if (redoList.length === 0) return;
    const [latest, ...rest] = redoList;
    setRedoList(rest);
    setHistory([latest, ...history]);
    setCounter(latest.newVal);
  }

  return (
    <div>
      <div>
        <button disabled={history.length === 0} onClick={undo}>
          Undo
        </button>
        <button disabled={redoList.length === 0} onClick={redo}>
          Redo
        </button>
        <button
          onClick={() => {
            setCounter(0);
            setHistory([]);
            setRedoList([]);
          }}
        >
          Reset
        </button>
      </div>
      <h2>{counter}</h2>
      <div>
        {Object.keys(OPS).map((op) => (
          <button key={op} onClick={() => applyOp(op)}>
            {op}
          </button>
        ))}
      </div>
      <ul>
        {history.map((h, i) => (
          <li key={i}>
            {h.op}: {h.oldVal} → {h.newVal}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## 289. Breadth-first Search

**Meta:** Free · Algo coding · Medium

### Question Description

Implement a breadth-first search (BFS) algorithm that traverses a directed graph represented as an adjacency list starting from `source`.

### Input / Output

- **Input:** `breadthFirstSearch({ A: ['B', 'C'], B: ['D'], C: [], D: [] }, 'A')`
- **Output:** `['A', 'B', 'C', 'D']`

### Solution (JS)

```javascript
export function breadthFirstSearch(graph, source) {
  if (Object.keys(graph).length === 0) return [];
  const visited = new Set([source]);
  const queue = [source];
  const order = [];

  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);

    for (const neighbor of graph[node] ?? []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return order;
}
```

## 290. Generate Table

**Meta:** Premium · UI coding · Easy

### Question Description

Build a form that accepts `rows` and `columns` and renders an HTML table filled with numbers `1` to `rows * columns` snaking top-to-bottom in alternating columns.

### Input / Output

- **Input:** `rows = 4`, `columns = 3`
- **Output:** Interactive React table generator.

### Solution (React)

```js
import { useState } from "react";

export function GenerateTable() {
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(3);

  return (
    <div>
      <div>
        <label>
          Rows:{" "}
          <input
            type="number"
            min={1}
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
          />
        </label>
        <label>
          Cols:{" "}
          <input
            type="number"
            min={1}
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
          />
        </label>
      </div>
      <table
        border="1"
        cellPadding="8"
        style={{ marginTop: 12, borderCollapse: "collapse" }}
      >
        <tbody>
          {Array.from({ length: rows }, (_, r) => (
            <tr key={r}>
              {Array.from({ length: cols }, (_, c) => {
                const value =
                  c % 2 === 0 ? c * rows + r + 1 : (c + 1) * rows - r;
                return <td key={c}>{value}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

## 291. Heap Sort

**Meta:** Free · Algo coding · Medium

### Question Description

Implement `heapSort(arr)` to sort an array of numbers in ascending order using a binary max-heap.

### Input / Output

- **Input:** `heapSort([9, 3, 6, 2, 1, 11])`
- **Output:** `[1, 2, 3, 6, 9, 11]`

### Solution (JS)

```javascript
export function heapSort(arr) {
  const result = [...arr];
  const n = result.length;

  function heapify(size, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < size && result[left] > result[largest]) largest = left;
    if (right < size && result[right] > result[largest]) largest = right;

    if (largest !== i) {
      [result[i], result[largest]] = [result[largest], result[i]];
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    [result[0], result[i]] = [result[i], result[0]];
    heapify(i, 0);
  }

  return result;
}
```

## 292. Topological Sort

**Meta:** Free · Algo coding · Medium

### Question Description

Implement `topologicalSort(graph)` using Kahn's Algorithm (in-degree queue) to return a topological ordering of a directed acyclic graph (DAG), or `[]` if a cycle exists.

### Input / Output

- **Input:** `topologicalSort({ A: ['B', 'C'], B: ['D'], C: ['D'], D: [] })`
- **Output:** `['A', 'B', 'C', 'D']`

### Solution (JS)

```javascript
export function topologicalSort(graph) {
  const inDegree = new Map();
  const nodes = Object.keys(graph);

  for (const node of nodes) {
    if (!inDegree.has(node)) inDegree.set(node, 0);
    for (const neighbor of graph[node]) {
      inDegree.set(neighbor, (inDegree.get(neighbor) || 0) + 1);
    }
  }

  const queue = [];
  for (const [node, deg] of inDegree.entries()) {
    if (deg === 0) queue.push(node);
  }

  const order = [];
  while (queue.length > 0) {
    const curr = queue.shift();
    order.push(curr);

    for (const neighbor of graph[curr] ?? []) {
      inDegree.set(neighbor, inDegree.get(neighbor) - 1);
      if (inDegree.get(neighbor) === 0) queue.push(neighbor);
    }
  }

  return order.length === inDegree.size ? order : [];
}
```

## 293. Binary Search

**Meta:** Free · Algo coding · Medium

### Question Description

Implement `binarySearch(arr, target)` on a sorted array of numbers, returning the index of `target` or `-1` if not found.

### Input / Output

- **Input:** `binarySearch([1, 2, 3, 6, 9, 11], 6)`
- **Output:** `3`

### Solution (JS)

```javascript
export function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = (left + right) >> 1;
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}
```

## 294. Depth-first Search

**Meta:** Free · Algo coding · Medium

### Question Description

Implement a depth-first search (DFS) algorithm that traverses a directed graph represented as an adjacency list starting from `source`.

### Input / Output

- **Input:** `depthFirstSearch({ A: ['B', 'C'], B: ['D'], C: [], D: [] }, 'A')`
- **Output:** `['A', 'B', 'D', 'C']`

### Solution (JS)

```javascript
export function depthFirstSearch(graph, source) {
  if (Object.keys(graph).length === 0) return [];
  const visited = new Set();
  const order = [];

  function dfs(node) {
    if (visited.has(node)) return;
    visited.add(node);
    order.push(node);

    for (const neighbor of graph[node] ?? []) {
      dfs(neighbor);
    }
  }

  dfs(source);
  return order;
}
```

## 295. Insertion Sort

**Meta:** Free · Algo coding · Easy

### Question Description

Implement `insertionSort(arr)` to sort an array of numbers in ascending order.

### Input / Output

- **Input:** `insertionSort([9, 3, 6, 2, 1, 11])`
- **Output:** `[1, 2, 3, 6, 9, 11]`

### Solution (JS)

```javascript
export function insertionSort(arr) {
  const result = [...arr];

  for (let i = 1; i < result.length; i++) {
    const curr = result[i];
    let j = i - 1;
    while (j >= 0 && result[j] > curr) {
      result[j + 1] = result[j];
      j--;
    }
    result[j + 1] = curr;
  }

  return result;
}
```

## 296. Merge Sort

**Meta:** Free · Algo coding · Medium

### Question Description

Implement recursive `mergeSort(arr)` to sort an array of numbers in ascending order.

### Input / Output

- **Input:** `mergeSort([9, 3, 6, 2, 1, 11])`
- **Output:** `[1, 2, 3, 6, 9, 11]`

### Solution (JS)

```javascript
export function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  const merged = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) merged.push(left[i++]);
    else merged.push(right[j++]);
  }

  return merged.concat(left.slice(i), right.slice(j));
}
```

## 297. Quick Sort

**Meta:** Free · Algo coding · Medium

### Question Description

Implement recursive `quickSort(arr)` to sort an array of numbers in ascending order.

### Input / Output

- **Input:** `quickSort([9, 3, 6, 2, 1, 11])`
- **Output:** `[1, 2, 3, 6, 9, 11]`

### Solution (JS)

```javascript
export function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}
```

## 298. Selection Sort

**Meta:** Free · Algo coding · Easy

### Question Description

Implement `selectionSort(arr)` to sort an array of numbers in ascending order.

### Input / Output

- **Input:** `selectionSort([9, 3, 6, 2, 1, 11])`
- **Output:** `[1, 2, 3, 6, 9, 11]`

### Solution (JS)

```javascript
export function selectionSort(arr) {
  const result = [...arr];
  const n = result.length;

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (result[j] < result[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [result[i], result[minIdx]] = [result[minIdx], result[i]];
    }
  }

  return result;
}
```

## 299. Accordion

**Meta:** Free · UI coding · Easy

### Question Description

Build an accordion component displaying vertically stacked sections, each with a clickable title that expands/collapses its content snippet.

### Input / Output

- **Input:** `sections: Array<{ value, title, contents }>`
- **Output:** Interactive React Accordion component.

### Solution (React)

```js
import { useState } from "react";

export function Accordion({ sections }) {
  const [openSections, setOpenSections] = useState(new Set());

  function toggle(value) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });
  }

  return (
    <div>
      {sections.map(({ value, title, contents }) => {
        const isOpen = openSections.has(value);
        return (
          <div
            key={value}
            style={{ borderBottom: "1px solid #e5e7eb", padding: "8px 0" }}
          >
            <button
              onClick={() => toggle(value)}
              style={{ width: "100%", textAlign: "left", fontWeight: "bold" }}
            >
              {title} {isOpen ? "▲" : "▼"}
            </button>
            {isOpen && <div style={{ marginTop: 6 }}>{contents}</div>}
          </div>
        );
      })}
    </div>
  );
}
```

## 300. Accordion II

**Meta:** Premium · UI coding · Medium

### Question Description

Enhance the Accordion component with proper ARIA attributes (`aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`).

### Input / Output

- **Input:** `sections: Array<{ value, title, contents }>`
- **Output:** Accessible React Accordion component.

### Solution (React)

```js
import { useId, useState } from "react";

export function AccordionII({ sections }) {
  const baseId = useId();
  const [openSections, setOpenSections] = useState(new Set());

  function toggle(value) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });
  }

  return (
    <div>
      {sections.map(({ value, title, contents }) => {
        const isOpen = openSections.has(value);
        const headerId = `${baseId}-header-${value}`;
        const panelId = `${baseId}-panel-${value}`;

        return (
          <div key={value}>
            <h3>
              <button
                id={headerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(value)}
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
