# GreatFrontEnd 371 Solutions — Batch 14 (Questions 261–280)

This file covers questions **261 to 280** with their title, question description, input/output examples, and JavaScript / React implementations.

## 261. Whack-A-Mole

**Meta:** Premium · UI coding · Medium

### Question Description

Build a Whack-A-Mole arcade game with a 3×3 grid where moles randomly pop up during a countdown round. Clicking a visible mole increments the score and hides it.

### Input / Output

- **Input:** User clicks "Start Game" and whacks appearing moles.
- **Output:** Interactive React game showing score, remaining time, and reset/start button.

### Solution (React)

```js
import { useEffect, useState } from "react";

const HOLES = 9;
const GAME_DURATION = 15;

export function WhackAMole() {
  const [activeHole, setActiveHole] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setIsPlaying(false);
          setActiveHole(null);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    const moleTimer = setInterval(() => {
      setActiveHole(Math.floor(Math.random() * HOLES));
    }, 750);

    return () => {
      clearInterval(timer);
      clearInterval(moleTimer);
    };
  }, [isPlaying]);

  function startGame() {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setActiveHole(Math.floor(Math.random() * HOLES));
    setIsPlaying(true);
  }

  function whack(index) {
    if (!isPlaying || index !== activeHole) return;
    setScore((s) => s + 1);
    setActiveHole(null);
  }

  return (
    <div>
      <div>
        <span>Score: {score}</span> | <span>Time: {timeLeft}s</span>
      </div>
      <button onClick={startGame}>
        {isPlaying ? "Restart" : "Start Game"}
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 80px)",
          gap: 8,
          marginTop: 12,
        }}
      >
        {Array.from({ length: HOLES }, (_, i) => (
          <button
            key={i}
            onClick={() => whack(i)}
            style={{ width: 80, height: 80, fontSize: 32, cursor: "pointer" }}
          >
            {activeHole === i ? "🐹" : "🕳️"}
          </button>
        ))}
      </div>
    </div>
  );
}
```

## 262. Memory Game

**Meta:** Premium · UI coding · Medium

### Question Description

Build a card-matching Memory Game where players flip two cards at a time to find all matching pairs. Mismatched cards flip back after a short delay.

### Input / Output

- **Input:** `symbols: string[]` (e.g., `['🍎', '🍌', '🍇', '🍒']`)
- **Output:** Interactive React memory board with move counter and win message.

### Solution (React)

```js
import { useEffect, useState } from "react";

function createDeck(symbols) {
  return [...symbols, ...symbols]
    .map((symbol, idx) => ({ id: idx, symbol, key: Math.random() }))
    .sort((a, b) => a.key - b.key);
}

export function MemoryGame({ symbols = ["🍎", "🍌", "🍇", "🍒", "🍓", "🍑"] }) {
  const [deck, setDeck] = useState(() => createDeck(symbols));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState(new Set());
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [first, second] = flipped;
    setMoves((m) => m + 1);

    if (deck[first].symbol === deck[second].symbol) {
      setMatched((prev) => new Set(prev).add(deck[first].symbol));
      setFlipped([]);
    } else {
      const timer = setTimeout(() => setFlipped([]), 800);
      return () => clearTimeout(timer);
    }
  }, [flipped, deck]);

  function handleFlip(index) {
    if (
      flipped.length === 2 ||
      flipped.includes(index) ||
      matched.has(deck[index].symbol)
    ) {
      return;
    }
    setFlipped((prev) => [...prev, index]);
  }

  function reset() {
    setDeck(createDeck(symbols));
    setFlipped([]);
    setMatched(new Set());
    setMoves(0);
  }

  const isWon = matched.size === symbols.length;

  return (
    <div>
      <div>
        Moves: {moves} {isWon && "— You won!"}
      </div>
      <button onClick={reset}>Reset</button>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 64px)",
          gap: 8,
          marginTop: 12,
        }}
      >
        {deck.map((card, i) => {
          const isOpen = flipped.includes(i) || matched.has(card.symbol);
          return (
            <button
              key={card.id}
              onClick={() => handleFlip(i)}
              style={{ width: 64, height: 64, fontSize: 24, cursor: "pointer" }}
            >
              {isOpen ? card.symbol : "?"}
            </button>
          );
        })}
      </div>
    </div>
  );
}
```

## 263. Wordle

**Meta:** Premium · UI coding · Hard

### Question Description

Build a Wordle word-guessing game where players have 6 attempts to guess a 5-letter target word. Color each guessed letter green (correct spot), yellow (present, wrong spot), or gray (absent).

### Input / Output

- **Input:** `answer: string` (5-letter uppercase word, e.g., `'REACT'`)
- **Output:** Interactive React Wordle board with submit/reset controls.

### Solution (React)

```js
import { useState } from "react";

function scoreGuess(guess, answer) {
  const result = Array(guess.length).fill("gray");
  const counts = {};
  for (const ch of answer) counts[ch] = (counts[ch] || 0) + 1;

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === answer[i]) {
      result[i] = "green";
      counts[guess[i]]--;
    }
  }
  for (let i = 0; i < guess.length; i++) {
    if (result[i] === "gray" && counts[guess[i]] > 0) {
      result[i] = "yellow";
      counts[guess[i]]--;
    }
  }
  return result;
}

const COLORS = { green: "#22c55e", yellow: "#eab308", gray: "#9ca3af" };

export function Wordle({ answer = "REACT" }) {
  const target = answer.toUpperCase();
  const [guesses, setGuesses] = useState([]);
  const [input, setInput] = useState("");

  const won = guesses.includes(target);
  const lost = !won && guesses.length >= 6;

  function submitGuess(e) {
    e.preventDefault();
    const word = input.trim().toUpperCase();
    if (won || lost || word.length !== 5) return;
    setGuesses((prev) => [...prev, word]);
    setInput("");
  }

  return (
    <div>
      <form onSubmit={submitGuess}>
        <input
          value={input}
          maxLength={5}
          disabled={won || lost}
          onChange={(e) => setInput(e.target.value.toUpperCase())}
          placeholder="5-letter word"
        />
        <button type="submit" disabled={won || lost || input.length !== 5}>
          Guess
        </button>
      </form>
      <div style={{ display: "grid", gap: 6, marginTop: 12 }}>
        {Array.from({ length: 6 }, (_, row) => {
          const word = guesses[row] ?? "";
          const scores = word ? scoreGuess(word, target) : [];
          return (
            <div key={row} style={{ display: "flex", gap: 6 }}>
              {Array.from({ length: 5 }, (_, col) => (
                <div
                  key={col}
                  style={{
                    width: 40,
                    height: 40,
                    border: "1px solid #d1d5db",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: "bold",
                    color: word ? "#fff" : "#000",
                    background: word ? COLORS[scores[col]] : "#fff",
                  }}
                >
                  {word[col] ?? ""}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {won && <p>You guessed it!</p>}
      {lost && <p>Game over! Word was {target}.</p>}
    </div>
  );
}
```

## 264. Job Board

**Meta:** Premium · UI coding · Medium

### Question Description

Build a job board that fetches job IDs from the Hacker News API (`jobstories.json`), loads details in pages of 6, and displays a "Load more jobs" button.

### Input / Output

- **Input:** None (fetches from Hacker News Firebase API).
- **Output:** Interactive React job listing with pagination.

### Solution (React)

```js
import { useEffect, useState } from "react";

const PAGE_SIZE = 6;
const API = "https://hacker-news.firebaseio.com/v0";

export function JobBoard() {
  const [jobIds, setJobIds] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API}/jobstories.json`)
      .then((res) => res.json())
      .then((ids) => setJobIds(ids));
  }, []);

  useEffect(() => {
    if (jobIds.length === 0) return;
    const slice = jobIds.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    if (slice.length === 0) return;

    setLoading(true);
    Promise.all(
      slice.map((id) => fetch(`${API}/item/${id}.json`).then((r) => r.json())),
    )
      .then((items) => setJobs((prev) => [...prev, ...items]))
      .finally(() => setLoading(false));
  }, [jobIds, page]);

  const hasMore = (page + 1) * PAGE_SIZE < jobIds.length;

  return (
    <div>
      <h2>Hacker News Jobs Board</h2>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>
            {job.url ? (
              <a href={job.url} target="_blank" rel="noreferrer">
                {job.title}
              </a>
            ) : (
              <span>{job.title}</span>
            )}
            <div>
              <small>By {job.by}</small>
            </div>
          </li>
        ))}
      </ul>
      {hasMore && (
        <button disabled={loading} onClick={() => setPage((p) => p + 1)}>
          {loading ? "Loading..." : "Load more jobs"}
        </button>
      )}
    </div>
  );
}
```

## 265. Tic-tac-toe

**Meta:** Free · UI coding · Medium

### Question Description

Build a classic 3×3 Tic-Tac-Toe game playable by two players (`X` and `O`) with win/draw detection and a reset button.

### Input / Output

- **Input:** Player clicks on empty cells.
- **Output:** Interactive React Tic-Tac-Toe board.

### Solution (React)

```js
import { useState } from "react";

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(board) {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  function handleClick(i) {
    if (board[i] || winner) return;
    const next = [...board];
    next[i] = isXNext ? "X" : "O";
    setBoard(next);
    setIsXNext((prev) => !prev);
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  }

  return (
    <div>
      <div>
        {winner
          ? `Winner: ${winner}`
          : isDraw
            ? "Draw!"
            : `Next: ${isXNext ? "X" : "O"}`}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 60px)",
          gap: 4,
          margin: "8px 0",
        }}
      >
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            style={{ width: 60, height: 60, fontSize: 24, fontWeight: "bold" }}
          >
            {cell}
          </button>
        ))}
      </div>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

## 266. Tic-tac-toe II

**Meta:** Premium · UI coding · Hard

### Question Description

Build a generalized $N \times N$ Tic-Tac-Toe game that requires $M$ consecutive marks (horizontally, vertically, or diagonally) to win.

### Input / Output

- **Input:** `{ n = 5, m = 4 }`
- **Output:** Interactive React $N \times N$ board checking for $M$-in-a-row.

### Solution (React)

```js
import { useState } from "react";

function checkWinnerNM(board, n, m, r, c, player) {
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];
  for (const [dr, dc] of dirs) {
    let count = 1;
    for (const sign of [1, -1]) {
      let nr = r + dr * sign;
      let nc = c + dc * sign;
      while (
        nr >= 0 &&
        nr < n &&
        nc >= 0 &&
        nc < n &&
        board[nr][nc] === player
      ) {
        count++;
        nr += dr * sign;
        nc += dc * sign;
      }
    }
    if (count >= m) return player;
  }
  return null;
}

export function TicTacToeII({ n = 5, m = 4 }) {
  const makeBoard = () => Array.from({ length: n }, () => Array(n).fill(null));
  const [board, setBoard] = useState(makeBoard);
  const [player, setPlayer] = useState("X");
  const [winner, setWinner] = useState(null);

  function handleMove(r, c) {
    if (board[r][c] || winner) return;
    const next = board.map((row) => [...row]);
    next[r][c] = player;
    setBoard(next);

    const w = checkWinnerNM(next, n, m, r, c, player);
    if (w) setWinner(w);
    else setPlayer(player === "X" ? "O" : "X");
  }

  return (
    <div>
      <div>
        {winner ? `Winner: ${winner}` : `Turn: ${player} (Need ${m} in a row)`}
      </div>
      <div
        style={{
          display: "inline-grid",
          gridTemplateColumns: `repeat(${n}, 44px)`,
          gap: 4,
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              onClick={() => handleMove(r, c)}
              style={{ width: 44, height: 44, fontSize: 18 }}
            >
              {cell}
            </button>
          )),
        )}
      </div>
      <div>
        <button
          onClick={() => {
            setBoard(makeBoard());
            setPlayer("X");
            setWinner(null);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
```

## 267. Promise Merge

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `promiseMerge(p1, p2)` that resolves two promises and merges their results (adds numbers, concatenates strings/arrays, shallow-merges plain objects). Rejects if types mismatch or are unsupported.

### Input / Output

- **Input:** `await promiseMerge(Promise.resolve(1), Promise.resolve(2))`
- **Output:** `3`

### Solution (JS)

```javascript
function isPlainObject(v) {
  if (v == null || typeof v !== "object") return false;
  const proto = Object.getPrototypeOf(v);
  return proto === null || proto === Object.prototype;
}

export async function promiseMerge(p1, p2) {
  const [a, b] = await Promise.all([p1, p2]);
  if (typeof a === "number" && typeof b === "number") return a + b;
  if (typeof a === "string" && typeof b === "string") return a + b;
  if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
  if (isPlainObject(a) && isPlainObject(b)) return { ...a, ...b };
  throw new Error("Unsupported data types");
}
```

## 268. Clamp

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `clamp(value, lower, upper)` that restricts a number within the inclusive `lower` and `upper` bounds.

### Input / Output

- **Input:** `clamp(-10, -5, 5)` → `-5` | `clamp(10, -5, 5)` → `5`
- **Output:** `number`

### Solution (JS)

```javascript
export function clamp(value, lower, upper) {
  return Math.min(upper, Math.max(lower, value));
}
```

## 269. Function Length

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `functionLength(fn)` to return the number of parameters expected by `fn` (excluding default and rest parameters).

### Input / Output

- **Input:** `functionLength((a, b, c) => {})`
- **Output:** `3`

### Solution (JS)

```javascript
export function functionLength(fn) {
  return fn.length;
}
```

## 270. In Range

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `inRange(value, start, end)` to check whether `value` is between `start` and up to (but not including) `end`. If `end` is omitted, `start` defaults to `0`.

### Input / Output

- **Input:** `inRange(3, 2, 4)` → `true` | `inRange(4, 8)` → `true`
- **Output:** `boolean`

### Solution (JS)

```javascript
export function inRange(value, start, end) {
  if (end === undefined) {
    end = start;
    start = 0;
  }
  const min = Math.min(start, end);
  const max = Math.max(start, end);
  return value >= min && value < max;
}
```

## 271. Is Empty

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `isEmpty(value)` to check if a value is an empty object, array, string, `Map`, `Set`, or `null`/`undefined`/primitive.

### Input / Output

- **Input:** `isEmpty(null)` → `true` | `isEmpty([])` → `true` | `isEmpty({ a: 1 })` → `false`
- **Output:** `boolean`

### Solution (JS)

```javascript
export function isEmpty(value) {
  if (value == null) return true;
  if (Array.isArray(value) || typeof value === "string") {
    return value.length === 0;
  }
  if (value instanceof Map || value instanceof Set) {
    return value.size === 0;
  }
  if (typeof value === "object") {
    return Object.keys(value).length === 0;
  }
  return true;
}
```

## 272. Make Counter

**Meta:** Free · JS functions · Easy

### Question Description

Implement `makeCounter(initialValue = 0)` that returns a function returning `initialValue` on the first call and incrementing by `1` on each subsequent call.

### Input / Output

- **Input:** `const count = makeCounter(5); count(); count();`
- **Output:** `5`, then `6`

### Solution (JS)

```javascript
export function makeCounter(initialValue = 0) {
  let count = initialValue;
  return () => count++;
}
```

## 273. Make Counter II

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `makeCounterII(initialValue = 0)` returning an object with `get()`, `increment()`, `decrement()`, and `reset()` methods.

### Input / Output

- **Input:** `const c = makeCounterII(5); c.increment(); c.get(); c.reset();`
- **Output:** `6`, then `5`

### Solution (JS)

```javascript
export function makeCounterII(initialValue = 0) {
  let count = initialValue;
  return {
    get: () => count,
    increment: () => ++count,
    decrement: () => --count,
    reset: () => (count = initialValue),
  };
}
```

## 274. Number of Arguments

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `numberOfArguments(...args)` to return the total number of arguments passed to it.

### Input / Output

- **Input:** `numberOfArguments(1, 'a', true)`
- **Output:** `3`

### Solution (JS)

```javascript
export function numberOfArguments(...args) {
  return args.length;
}
```

## 275. Sleep

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `sleep(duration)` that returns a `Promise` resolving after `duration` milliseconds.

### Input / Output

- **Input:** `await sleep(1000)`
- **Output:** Resolves with `undefined` after 1000ms.

### Solution (JS)

```javascript
export function sleep(duration) {
  return new Promise((resolve) => setTimeout(resolve, duration));
}
```

## 276. Transfer List II

**Meta:** Premium · UI coding · Hard

### Question Description

Build a dual transfer list allowing users to transfer selected or all items between two lists, bulk select/deselect items, and add new items to either list.

### Input / Output

- **Input:** Two initial item arrays (`leftItems`, `rightItems`).
- **Output:** Interactive React Transfer List II widget.

### Solution (React)

```js
import { useState } from "react";

export function TransferListII({
  initialLeft = ["HTML", "CSS", "JavaScript"],
  initialRight = ["React", "Vue", "Angular"],
}) {
  const [left, setLeft] = useState(
    initialLeft.map((label) => ({ label, checked: false })),
  );
  const [right, setRight] = useState(
    initialRight.map((label) => ({ label, checked: false })),
  );
  const [newItem, setNewItem] = useState("");

  const toggle = (setter, idx) =>
    setter((list) =>
      list.map((item, i) =>
        i === idx ? { ...item, checked: !item.checked } : item,
      ),
    );

  const transfer = (from, setFrom, setTo, all = false) => {
    const moving = from
      .filter((item) => all || item.checked)
      .map((item) => ({ ...item, checked: false }));
    const staying = from.filter((item) => !(all || item.checked));
    setFrom(staying);
    setTo((list) => [...list, ...moving]);
  };

  const addLeft = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    setLeft((list) => [...list, { label: newItem.trim(), checked: false }]);
    setNewItem("");
  };

  return (
    <div>
      <form onSubmit={addLeft}>
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add item..."
        />
        <button type="submit">Add to Left</button>
      </form>
      <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
        <div>
          {left.map((item, i) => (
            <label key={item.label + i} style={{ display: "block" }}>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggle(setLeft, i)}
              />
              {item.label}
            </label>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <button onClick={() => transfer(left, setLeft, setRight, true)}>
            {">>"}
          </button>
          <button onClick={() => transfer(left, setLeft, setRight, false)}>
            {">"}
          </button>
          <button onClick={() => transfer(right, setRight, setLeft, false)}>
            {"<"}
          </button>
          <button onClick={() => transfer(right, setRight, setLeft, true)}>
            {"<<"}
          </button>
        </div>
        <div>
          {right.map((item, i) => (
            <label key={item.label + i} style={{ display: "block" }}>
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
    </div>
  );
}
```

## 277. Find Index

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `findIndex(array, predicate, fromIndex = 0)` to return the index of the first element matching `predicate`, or `-1`.

### Input / Output

- **Input:** `findIndex([4, 12, 8, 130], (n) => n > 10)`
- **Output:** `1`

### Solution (JS)

```javascript
export function findIndex(array, predicate, fromIndex = 0) {
  const start =
    fromIndex < 0 ? Math.max(array.length + fromIndex, 0) : fromIndex;
  for (let i = start; i < array.length; i++) {
    if (predicate(array[i], i, array)) return i;
  }
  return -1;
}
```

## 278. Find Last Index

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `findLastIndex(array, predicate, fromIndex)` to return the index of the last element matching `predicate`, searching from right to left.

### Input / Output

- **Input:** `findLastIndex([4, 12, 8, 130], (n) => n > 10)`
- **Output:** `3`

### Solution (JS)

```javascript
export function findLastIndex(array, predicate, fromIndex = array.length - 1) {
  const start =
    fromIndex < 0
      ? Math.max(array.length + fromIndex, 0)
      : Math.min(fromIndex, array.length - 1);

  for (let i = start; i >= 0; i--) {
    if (predicate(array[i], i, array)) return i;
  }
  return -1;
}
```

## 279. Chunk

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `chunk(array, size = 1)` that splits `array` into groups of length `size`.

### Input / Output

- **Input:** `chunk(['a', 'b', 'c', 'd'], 2)`
- **Output:** `[['a', 'b'], ['c', 'd']]`

### Solution (JS)

```javascript
export function chunk(array, size = 1) {
  if (!Array.isArray(array) || size < 1) return [];
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}
```

## 280. Compact

**Meta:** Premium · JS functions · Easy

### Question Description

Implement `compact(array)` that returns a new array with all falsy values (`false`, `null`, `0`, `''`, `undefined`, `NaN`) removed.

### Input / Output

- **Input:** `compact([0, 1, false, 2, '', 3])`
- **Output:** `[1, 2, 3]`

### Solution (JS)

```javascript
export function compact(array) {
  return array.filter(Boolean);
}
```
