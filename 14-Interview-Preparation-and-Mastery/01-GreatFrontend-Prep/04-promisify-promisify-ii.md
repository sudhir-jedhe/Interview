# 5

**1. Promisify / Promisify II**

- **Prompt:** Implement a function `promisify(fn)` that converts a Node.js-style error-first callback function `(err, result)` into a function that returns a Promise.
- **Example:**

```javascript
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  };
}

// Usage:
// const readFileAsync = promisify(fs.readFile);
// readFileAsync('test.txt', 'utf-8').then(console.log).catch(console.error);
```

---

**2. Turtle**

- **Prompt:** Implement a `Turtle` class that simulates movement on a 2D plane with chainable methods (`forward`, `backward`, `left`, `right`, `position`).
- **Example:**

```javascript
class Turtle {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.angle = 0; // facing +X (East)
  }

  forward(dist) {
    const rad = (this.angle * Math.PI) / 180;
    this.x += Math.round(dist * Math.cos(rad));
    this.y += Math.round(dist * Math.sin(rad));
    return this;
  }

  backward(dist) {
    return this.forward(-dist);
  }

  left(deg) {
    this.angle = (this.angle + deg) % 360;
    return this;
  }

  right(deg) {
    this.angle = (this.angle - deg + 360) % 360;
    return this;
  }

  position() {
    return [this.x, this.y];
  }
}

// Usage:
// const t = new Turtle();
// t.forward(10).left(90).forward(5).position(); // [10, 5]
```

---

**3. Cancellable Interval**

- **Prompt:** Implement a custom interval function `setCustomInterval(callback, delay, ...args)` that returns a cancel function instead of an ID.
- **Example:**

```javascript
function setCancellableInterval(callback, delay, ...args) {
  const timerId = setInterval(callback, delay, ...args);
  return function cancel() {
    clearInterval(timerId);
  };
}

// Usage:
// const cancel = setCancellableInterval(() => console.log('Tick'), 1000);
// setTimeout(cancel, 3500); // Cancels interval after 3 ticks
```

---

**4. Compose**

- **Prompt:** Implement `compose(...fns)` that chains functions from right to left, passing the output of each function to the next.
- **Example:**

```javascript
function compose(...fns) {
  return function (initialValue) {
    return fns.reduceRight((acc, fn) => fn(acc), initialValue);
  };
}

// Usage:
// const add2 = x => x + 2;
// const square = x => x * x;
// const addThenSquare = compose(square, add2);
// addThenSquare(3); // (3 + 2)^2 = 25
```

---

**5. Cancellable Timeout**

- **Prompt:** Implement `setCancellableTimeout(callback, delay, ...args)` that acts like `setTimeout` but returns a cancel cleanup function.
- **Example:**

```javascript
function setCancellableTimeout(callback, delay, ...args) {
  const timerId = setTimeout(callback, delay, ...args);
  return function cancel() {
    clearTimeout(timerId);
  };
}

// Usage:
// const cancel = setCancellableTimeout(() => console.log('Done'), 5000);
// cancel(); // Callback never fires
```

---

**6. Promise Timeout**

- **Prompt:** Implement `promiseTimeout(promise, duration)` that rejects with a timeout error if the given promise does not settle within `duration` milliseconds.
- **Example:**

```javascript
function promiseTimeout(promise, duration) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Promise timed out"));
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

// Usage:
// promiseTimeout(fetch('/api/data'), 2000).catch(console.error);
```

---

**7. Resumable Interval**

- **Prompt:** Implement `createResumableInterval(callback, delay)` returning an object with `start()`, `pause()`, and `stop()` methods.
- **Example:**

```javascript
function createResumableInterval(callback, delay) {
  let timerId = null;

  return {
    start() {
      if (timerId === null) {
        timerId = setInterval(callback, delay);
      }
    },
    pause() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    },
    stop() {
      this.pause();
    },
  };
}
```

---

**8. From Pairs**

- **Prompt:** Implement `fromPairs(pairs)` that transforms an array of key-value pair tuples into an object.
- **Example:**

```javascript
function fromPairs(pairs) {
  const result = {};
  for (const [key, value] of pairs) {
    result[key] = value;
  }
  return result;
}

// Usage:
// fromPairs([['a', 1], ['b', 2]]); // { a: 1, b: 2 }
```

---

**9. Intersection / Intersection By / Intersection With**

- **Prompt:** Implement `intersection(...arrays)` to return unique elements present in all supplied arrays, supporting custom iteratee or comparator functions.
- **Example:**

```javascript
function intersection(...arrays) {
  if (arrays.length === 0) return [];
  const [first, ...rest] = arrays;
  return Array.from(new Set(first)).filter((item) =>
    rest.every((arr) => arr.includes(item)),
  );
}

// Usage:
// intersection([1, 2, 3], [2, 3, 4], [3, 2, 5]); // [2, 3]
```

---

**10. Whack-A-Mole**

- **Prompt:** Build the arcade game Whack-A-Mole where moles pop up from holes randomly and score points when clicked.
- **Example:**

```js
import React, { useState, useEffect } from "react";

function WhackAMole() {
  const [activeHole, setActiveHole] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHole(Math.floor(Math.random() * 9));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const whack = (idx) => {
    if (idx === activeHole) {
      setScore((s) => s + 1);
      setActiveHole(null);
    }
  };

  return (
    <div>
      <h3>Score: {score}</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 80px)",
          gap: 8,
        }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <button
            key={i}
            onClick={() => whack(i)}
            style={{ width: 80, height: 80, fontSize: 24 }}
          >
            {activeHole === i ? "🐹" : "🕳️"}
          </button>
        ))}
      </div>
    </div>
  );
}
```

---

**11. Memory Game**

- **Prompt:** Build a card-matching game where players flip pairs of cards to match duplicate values.
- **Example:**

```js
import React, { useState } from "react";

const INITIAL_CARDS = ["🍎", "🍌", "🍇", "🍎", "🍌", "🍇"];

function MemoryGame() {
  const [cards] = useState(() => INITIAL_CARDS.sort(() => Math.random() - 0.5));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  const handleCardClick = (index) => {
    if (
      flipped.length === 2 ||
      flipped.includes(index) ||
      matched.includes(index)
    )
      return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        setMatched((prev) => [...prev, first, second]);
      }
      setTimeout(() => setFlipped([]), 800);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 60px)",
        gap: 8,
      }}
    >
      {cards.map((card, idx) => {
        const isRevealed = flipped.includes(idx) || matched.includes(idx);
        return (
          <button
            key={idx}
            onClick={() => handleCardClick(idx)}
            style={{ width: 60, height: 60, fontSize: 20 }}
          >
            {isRevealed ? card : "❓"}
          </button>
        );
      })}
    </div>
  );
}
```

---

**12. Wordle**

- **Prompt:** Build a 5-letter word guessing game indicating correct positions (green), wrong positions (yellow), and incorrect letters (gray).
- **Example:**

```js
import React, { useState } from "react";

const TARGET_WORD = "REACT";

function Wordle() {
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");

  const submitGuess = (e) => {
    e.preventDefault();
    if (currentGuess.length === 5 && guesses.length < 6) {
      setGuesses([...guesses, currentGuess.toUpperCase()]);
      setCurrentGuess("");
    }
  };

  const getCellColor = (char, idx) => {
    if (TARGET_WORD[idx] === char) return "#6aaa64"; // Green
    if (TARGET_WORD.includes(char)) return "#c9b458"; // Yellow
    return "#787c7e"; // Gray
  };

  return (
    <div>
      {guesses.map((guess, gIdx) => (
        <div key={gIdx} style={{ display: "flex", gap: 4, marginBottom: 4 }}>
          {guess.split("").map((char, cIdx) => (
            <span
              key={cIdx}
              style={{
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: getCellColor(char, cIdx),
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              {char}
            </span>
          ))}
        </div>
      ))}
      <form onSubmit={submitGuess}>
        <input
          maxLength={5}
          value={currentGuess}
          onChange={(e) => setCurrentGuess(e.target.value)}
        />
        <button type="submit">Guess</button>
      </form>
    </div>
  );
}
```

---

**13. Job Board**

- **Prompt:** Build a job board component that fetches and renders latest job posts with a "Load More" pagination handler.
- **Example:**

```js
import React, { useState, useEffect } from "react";

function JobBoard() {
  const [jobIds, setJobIds] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 4;

  useEffect(() => {
    // Mock fetching top story IDs
    setJobIds([101, 102, 103, 104, 105, 106, 107, 108]);
  }, []);

  useEffect(() => {
    const nextIds = jobIds.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    const newItems = nextIds.map((id) => ({ id, title: `Job Posting #${id}` }));
    setJobs((prev) => [...prev, ...newItems]);
  }, [jobIds, page]);

  return (
    <div>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>{job.title}</li>
        ))}
      </ul>
      {jobs.length < jobIds.length && (
        <button onClick={() => setPage((p) => p + 1)}>Load More</button>
      )}
    </div>
  );
}
```

---

**14. Tic-tac-toe / Tic-tac-toe II**

- **Prompt:** Build a two-player Tic-Tac-Toe grid with turn indicators, winning checks, and reset functionality.
- **Example:**

```js
import React, { useState } from "react";

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const winner = calculateWinner(board);

  const handleClick = (idx) => {
    if (board[idx] || winner) return;
    const next = [...board];
    next[idx] = isXNext ? "X" : "O";
    setBoard(next);
    setIsXNext(!isXNext);
  };

  return (
    <div>
      <p>
        {winner ? `Winner: ${winner}` : `Next Player: ${isXNext ? "X" : "O"}`}
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 50px)",
          gap: 4,
        }}
      >
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            style={{ width: 50, height: 50 }}
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
}
```

---

**15. Promise Merge**

- **Prompt:** Implement `promiseMerge(p1, p2)` to resolve both promises and combine their outputs according to their types (numbers add, strings concatenate, arrays join, objects merge).
- **Example:**

```javascript
async function promiseMerge(p1, p2) {
  const [res1, res2] = await Promise.all([p1, p2]);

  if (typeof res1 === "number" && typeof res2 === "number") return res1 + res2;
  if (typeof res1 === "string" && typeof res2 === "string") return res1 + res2;
  if (Array.isArray(res1) && Array.isArray(res2)) return [...res1, ...res2];
  if (
    typeof res1 === "object" &&
    typeof res2 === "object" &&
    res1 !== null &&
    res2 !== null
  ) {
    return { ...res1, ...res2 };
  }

  throw new TypeError("Unsupported types for merging");
}

// Usage:
// promiseMerge(Promise.resolve(2), Promise.resolve(3)); // 5
// promiseMerge(Promise.resolve([1]), Promise.resolve([2])); // [1, 2]
```

---

**16. Clamp**

- **Prompt:** Implement `clamp(number, lower, upper)` to restrict a numeric value within an inclusive range bounded by lower and upper limits.
- **Example:**

```javascript
function clamp(number, lower, upper) {
  return Math.min(Math.max(number, lower), upper);
}

// Usage:
// clamp(-10, -5, 5); // -5
// clamp(12, -5, 5);  // 5
```

---

**17. Function Length**

- **Prompt:** Implement `functionLength(fn)` returning the number of parameters declared by a function before default values or rest parameters.
- **Example:**

```javascript
function functionLength(fn) {
  return fn.length;
}

// Usage:
// functionLength((a, b, c = 1) => {}); // 2
```

---

**18. In Range**

- **Prompt:** Implement `inRange(value, start, end)` to check if a number falls within a range $[start, end)$.
- **Example:**

```javascript
function inRange(value, start, end) {
  if (end === undefined) {
    end = start;
    start = 0;
  }
  if (start > end) {
    [start, end] = [end, start];
  }
  return value >= start && value < end;
}

// Usage:
// inRange(3, 2, 4); // true
// inRange(4, 8);    // true (start=0, end=8)
```

---

**19. Is Empty**

- **Prompt:** Implement `isEmpty(val)` returning `true` for empty collections (empty arrays, maps, sets, objects, or strings).
- **Example:**

```javascript
function isEmpty(val) {
  if (val == null) return true;
  if (typeof val === "string" || Array.isArray(val)) return val.length === 0;
  if (val instanceof Map || val instanceof Set) return val.size === 0;
  if (typeof val === "object") return Object.keys(val).length === 0;
  return true;
}

// Usage:
// isEmpty({});  // true
// isEmpty([1]); // false
```

---

**20. Make Counter / Make Counter II**

- **Prompt:** Implement `makeCounter(initialValue)` returning an incrementing function, or an object with `get()`, `increment()`, `decrement()`, and `reset()` methods.
- **Example:**

```javascript
function makeCounter(initialValue = 0) {
  let count = initialValue;
  return {
    get() {
      return count;
    },
    increment() {
      return ++count;
    },
    decrement() {
      return --count;
    },
    reset() {
      count = initialValue;
      return count;
    },
  };
}

// Usage:
// const counter = makeCounter(5);
// counter.increment(); // 6
// counter.reset();     // 5
```

---

**21. Number of Arguments**

- **Prompt:** Implement `numberOfArguments(...args)` returning the exact count of arguments passed to it.
- **Example:**

```javascript
function numberOfArguments(...args) {
  return args.length;
}

// Usage:
// numberOfArguments(1, 'a', {}, null); // 4
```

---

**22. Sleep**

- **Prompt:** Implement `sleep(duration)` that returns a Promise resolving after `duration` milliseconds.
- **Example:**

```javascript
function sleep(duration) {
  return new Promise((resolve) => setTimeout(resolve, duration));
}

// Usage:
// async function demo() {
//   await sleep(1000);
//   console.log('1 second passed');
// }
```

---

**23. Transfer List / Transfer List II**

- **Prompt:** Build a dual-list component allowing users to transfer items between left and right lists with checkboxes and transfer controls.
- **Example:**

```js
import React, { useState } from "react";

function TransferList() {
  const [left, setLeft] = useState(["Item 1", "Item 2", "Item 3"]);
  const [right, setRight] = useState(["Item 4", "Item 5"]);
  const [selectedLeft, setSelectedLeft] = useState([]);
  const [selectedRight, setSelectedRight] = useState([]);

  const transferToRight = () => {
    setRight([...right, ...selectedLeft]);
    setLeft(left.filter((i) => !selectedLeft.includes(i)));
    setSelectedLeft([]);
  };

  const transferToLeft = () => {
    setLeft([...left, ...selectedRight]);
    setRight(right.filter((i) => !selectedRight.includes(i)));
    setSelectedRight([]);
  };

  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div>
        {left.map((item) => (
          <label key={item} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={selectedLeft.includes(item)}
              onChange={(e) =>
                setSelectedLeft(
                  e.target.checked
                    ? [...selectedLeft, item]
                    : selectedLeft.filter((i) => i !== item),
                )
              }
            />
            {item}
          </label>
        ))}
      </div>
      <div>
        <button onClick={transferToRight}>&gt;</button>
        <br />
        <button onClick={transferToLeft}>&lt;</button>
      </div>
      <div>
        {right.map((item) => (
          <label key={item} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={selectedRight.includes(item)}
              onChange={(e) =>
                setSelectedRight(
                  e.target.checked
                    ? [...selectedRight, item]
                    : selectedRight.filter((i) => i !== item),
                )
              }
            />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}
```

---

**24. Find Index & Find Last Index**

- **Prompt:** Implement `findIndex(arr, predicate)` and `findLastIndex(arr, predicate)` returning the first or last index satisfying a predicate function.
- **Example:**

```javascript
function findIndex(arr, predicate) {
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) return i;
  }
  return -1;
}

function findLastIndex(arr, predicate) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (predicate(arr[i], i, arr)) return i;
  }
  return -1;
}

// Usage:
// findLastIndex([1, 2, 3, 4], x => x % 2 === 0); // 3 (value 4)
```

---

**25. Chunk**

- **Prompt:** Implement `chunk(arr, size)` to split an array into groups of elements of length `size`.
- **Example:**

```javascript
function chunk(arr, size = 1) {
  if (!arr.length || size < 1) return [];
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

// Usage:
// chunk(['a', 'b', 'c', 'd'], 2); // [['a', 'b'], ['c', 'd']]
```

---

**26. Compact**

- **Prompt:** Implement `compact(arr)` that filters out all falsy values (`false`, `null`, `0`, `""`, `undefined`, `NaN`).
- **Example:**

```javascript
function compact(arr) {
  return arr.filter(Boolean);
}

// Usage:
// compact([0, 1, false, 2, '', 3, null, undefined, NaN]); // [1, 2, 3]
```

---

**27. Difference**

- **Prompt:** Implement `difference(array, values)` returning an array of elements in `array` not included in other provided arrays.
- **Example:**

```javascript
function difference(array, values) {
  const excludeSet = new Set(values);
  return array.filter((item) => !excludeSet.has(item));
}

// Usage:
// difference([1, 2, 3, 4], [2, 4]); // [1, 3]
```

---

**28. Drop While & Drop Right While**

- **Prompt:** Implement `dropWhile` (from start) and `dropRightWhile` (from end) dropping elements until a predicate returns false.
- **Example:**

```javascript
function dropWhile(arr, predicate) {
  let index = 0;
  while (index < arr.length && predicate(arr[index], index, arr)) {
    index++;
  }
  return arr.slice(index);
}

function dropRightWhile(arr, predicate) {
  let index = arr.length - 1;
  while (index >= 0 && predicate(arr[index], index, arr)) {
    index--;
  }
  return arr.slice(0, index + 1);
}

// Usage:
// dropWhile([1, 2, 3, 4, 5], x => x < 3); // [3, 4, 5]
```

---

**29. Fill**

- **Prompt:** Implement `fill(array, value, start=0, end=array.length)` mutating an array by filling elements from start up to end.
- **Example:**

```javascript
function fill(array, value, start = 0, end = array.length) {
  const len = array.length;
  let s = start < 0 ? Math.max(len + start, 0) : Math.min(start, len);
  let e = end < 0 ? Math.max(len + end, 0) : Math.min(end, len);

  for (let i = s; i < e; i++) {
    array[i] = value;
  }
  return array;
}

// Usage:
// fill([1, 2, 3, 4], '*', 1, 3); // [1, '*', '*', 4]
```

---

**30. Flight Booker**

- **Prompt:** Build a flight booking form with one-way/return toggle and date validation.
- **Example:**

```js
import React, { useState } from "react";

function FlightBooker() {
  const [flightType, setFlightType] = useState("one-way");
  const [departure, setDeparture] = useState("2026-09-01");
  const [returnDate, setReturnDate] = useState("2026-09-05");

  const isValid = flightType === "one-way" || departure <= returnDate;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Booked ${flightType} flight for ${departure}${flightType === "return" ? ` to ${returnDate}` : ""}`,
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <select
        value={flightType}
        onChange={(e) => setFlightType(e.target.value)}
      >
        <option value="one-way">One-way flight</option>
        <option value="return">Return flight</option>
      </select>
      <input
        type="date"
        value={departure}
        onChange={(e) => setDeparture(e.target.value)}
      />
      <input
        type="date"
        value={returnDate}
        disabled={flightType === "one-way"}
        onChange={(e) => setReturnDate(e.target.value)}
      />
      <button type="submit" disabled={!isValid}>
        Book
      </button>
    </form>
  );
}
```

---

**31. Mortgage Calculator**

- **Prompt:** Build a mortgage calculator computing monthly payments using the formula $M = P \frac{r(1+r)^n}{(1+r)^n - 1}$.
- **Example:**

```js
import React, { useState } from "react";

function MortgageCalculator() {
  const [principal, setPrincipal] = useState(300000);
  const [rate, setRate] = useState(3.5);
  const [years, setYears] = useState(30);

  const calculateMonthly = () => {
    const monthlyRate = rate / 100 / 12;
    const totalPayments = years * 12;
    if (monthlyRate === 0) return (principal / totalPayments).toFixed(2);

    const monthly =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) /
      (Math.pow(1 + monthlyRate, totalPayments) - 1);
    return monthly.toFixed(2);
  };

  return (
    <div>
      <input
        type="number"
        value={principal}
        onChange={(e) => setPrincipal(+e.target.value)}
      />
      <input
        type="number"
        step="0.1"
        value={rate}
        onChange={(e) => setRate(+e.target.value)}
      />
      <input
        type="number"
        value={years}
        onChange={(e) => setYears(+e.target.value)}
      />
      <p>Monthly Payment: ${calculateMonthly()}</p>
    </div>
  );
}
```

---

**32. Undoable Counter**

- **Prompt:** Build a numerical counter that records history steps and supports undo and redo operations.
- **Example:**

```js
import React, { useState } from "react";

function UndoableCounter() {
  const [history, setHistory] = useState([0]);
  const [index, setIndex] = useState(0);

  const update = (delta) => {
    const nextVal = history[index] + delta;
    const nextHistory = [...history.slice(0, index + 1), nextVal];
    setHistory(nextHistory);
    setIndex(nextHistory.length - 1);
  };

  return (
    <div>
      <h2>Count: {history[index]}</h2>
      <button onClick={() => update(1)}>+1</button>
      <button onClick={() => update(-1)}>-1</button>
      <button
        onClick={() => setIndex((i) => Math.max(i - 1, 0))}
        disabled={index === 0}
      >
        Undo
      </button>
      <button
        onClick={() => setIndex((i) => Math.min(i + 1, history.length - 1))}
        disabled={index === history.length - 1}
      >
        Redo
      </button>
    </div>
  );
}
```

---

**33. Breadth-First Search (BFS)**

- **Prompt:** Implement a BFS algorithm to traverse a directed graph from a start node and return visited nodes in traversal order.
- **Example:**

```javascript
function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];

  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);

    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return order;
}

// Usage:
// bfs({ A: ['B', 'C'], B: ['D'], C: ['E'], D: [], E: [] }, 'A'); // ['A', 'B', 'C', 'D', 'E']
```

---

**34. Generate Table**

- **Prompt:** Build a dynamic table UI generated from specified row and column numbers.
- **Example:**

```js
import React, { useState } from "react";

function GenerateTable() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);

  return (
    <div>
      <input
        type="number"
        min="1"
        value={rows}
        onChange={(e) => setRows(+e.target.value)}
      />
      <input
        type="number"
        min="1"
        value={cols}
        onChange={(e) => setCols(+e.target.value)}
      />
      <table border="1" style={{ marginTop: 8 }}>
        <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r}>
              {Array.from({ length: cols }).map((_, c) => (
                <td key={c} style={{ padding: 8 }}>
                  {r * cols + c + 1}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

**35. Heap Sort**

- **Prompt:** Implement heap sort by constructing a max-heap and iteratively extracting the maximum element.
- **Example:**

```javascript
function heapSort(arr) {
  const n = arr.length;

  function heapify(size, rootIdx) {
    let largest = rootIdx;
    const left = 2 * rootIdx + 1;
    const right = 2 * rootIdx + 2;

    if (left < size && arr[left] > arr[largest]) largest = left;
    if (right < size && arr[right] > arr[largest]) largest = right;

    if (largest !== rootIdx) {
      [arr[rootIdx], arr[largest]] = [arr[largest], arr[rootIdx]];
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(i, 0);
  }

  return arr;
}

// Usage:
// heapSort([12, 11, 13, 5, 6, 7]); // [5, 6, 7, 11, 12, 13]
```

---

**36. Topological Sort**

- **Prompt:** Implement topological sort on a Directed Acyclic Graph (DAG) using Kahn's algorithm or DFS.
- **Example:**

```javascript
function topologicalSort(numNodes, edges) {
  const inDegree = Array(numNodes).fill(0);
  const adj = Array.from({ length: numNodes }, () => []);

  for (const [src, dst] of edges) {
    adj[src].push(dst);
    inDegree[dst]++;
  }

  const queue = [];
  for (let i = 0; i < numNodes; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const order = [];
  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);

    for (const neighbor of adj[node]) {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) queue.push(neighbor);
    }
  }

  return order.length === numNodes ? order : []; // Empty if cycle exists
}
```

---

**37. Binary Search**

- **Prompt:** Implement binary search on a sorted array returning the target index or `-1` if not found.
- **Example:**

```javascript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}

// Usage:
// binarySearch([1, 3, 5, 7, 9], 5); // 2
```

---

**38. Depth-First Search (DFS)**

- **Prompt:** Implement a DFS graph traversal algorithm visiting all connected nodes.
- **Example:**

```javascript
function dfs(graph, start, visited = new Set(), order = []) {
  visited.add(start);
  order.push(start);

  for (const neighbor of graph[start] || []) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited, order);
    }
  }

  return order;
}

// Usage:
// dfs({ A: ['B', 'C'], B: ['D'], C: [], D: [] }, 'A'); // ['A', 'B', 'D', 'C']
```

---

**39. Insertion Sort**

- **Prompt:** Implement in-place insertion sort by placing each element into its proper position in the sorted prefix.
- **Example:**

```javascript
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const current = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = current;
  }
  return arr;
}

// Usage:
// insertionSort([12, 11, 13, 5, 6]); // [5, 6, 11, 12, 13]
```

---

**40. Merge Sort**

- **Prompt:** Implement a recursive divide-and-conquer merge sort.
- **Example:**

```javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let l = 0;
  let r = 0;

  while (l < left.length && r < right.length) {
    if (left[l] < right[r]) result.push(left[l++]);
    else result.push(right[r++]);
  }

  return result.concat(left.slice(l)).concat(right.slice(r));
}

// Usage:
// mergeSort([38, 27, 43, 3, 9, 82, 10]); // [3, 9, 10, 27, 38, 43, 82]
```
