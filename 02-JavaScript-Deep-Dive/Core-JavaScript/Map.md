***Map.md***

A Map in JavaScript is a built-in data structure that stores key-value pairs and remembers the exact insertion order of its keys. Unlike plain JavaScript objects ({}), a Map allows any data type—including objects, functions, and primitives—to be used as a key.

```js


const userRoles = new Map();

// 1. Add entries (.set)
userRoles.set("Sudhir", "Lead");
userRoles.set(101, "Admin");

const objKey = { id: 1 };
userRoles.set(objKey, "Guest");

// 2. Retrieve values (.get)
console.log(userRoles.get("Sudhir")); // "Lead"
console.log(userRoles.get(objKey));   // "Guest"

// 3. Check existence & size (.has / .size)
console.log(userRoles.has(101));      // true
console.log(userRoles.size);          // 3

// 4. Remove entries (.delete / .clear)
userRoles.delete(101);


let stones = new Map();

stones.set(0, "citrine");
stones.set(1, "garnet");
stones.set(2, "topaz");
stones.set(3, "opal");
stones.set(4, "amethyst");

console.log(stones);

console.log(stones.get(0));
console.log(stones.get(3));
console.log(stones.get(9));

/********************\*\********************* \*/

let stones = new Map();

stones.set(0, "citrine");
stones.set(1, "garnet");
stones.set(2, "topaz");

let stones2 = new Map(stones);

console.log(stones);
console.log(stones2);

let items = new Map([
    ["coin", 3],
    ["pen", 4],
    ["cup", 3]
]);
console.log(items);

/**************************\*************************** \*/
let stones = new Map();

console.log(`The size is ${stones.size}`);

stones.set(0, "citrine");
stones.set(1, "garnet");
stones.set(2, "topaz");

console.log(`The size is ${stones.size}`);

stones.set(3, "opal");
stones.set(4, "amethyst");

console.log(`The size is ${stones.size}`);

stones.clear();

console.log(`The size is ${stones.size}`);

/**********************************\*\*\*********************************** \*/
let stones = new Map();

stones.set(0, "citrine");
stones.set(1, "garnet");
stones.set(2, "topaz");
stones.set(3, "opal");
stones.set(4, "amethyst");

for (const entry of stones)) {
    console.log(entry);
}

console.log('-------------------------------');

for (const [k, v] of stones.entries()) {
    console.log(`${k}: ${v}`);
}

console.log('-------------------------------');

for (const val of stones.values()) {
    console.log(val);
}

console.log('-------------------------------');

for (const key of stones.keys()) {
    console.log(key);
}

/********************\*\********************* \*/
let stones = new Map();

stones.set(0, "citrine");
stones.set(1, "garnet");
stones.set(2, "topaz");
stones.set(3, "opal");
stones.set(4, "amethyst");

stones.forEach((v, k) => {
    console.log(`${k} has value ${v}`);
});

/******************\******************* \*/
let stones = new Map();

stones.set(0, "citrine");
stones.set(1, "garnet");
stones.set(2, "topaz");
stones.set(3, "opal");
stones.set(4, "amethyst");

let stones2d = Array.from(stones);
let keys = Array.from(stones.keys());
let values = Array.from(stones.values());

console.log(stones2d);
console.log([...stones]);

console.log('--------------------');

console.log(keys);
console.log(values);

/****************\*\*\***************** \*/
const assert = require('assert');

let stones1 = new Map();

stones1.set(0, "citrine");
stones1.set(1, "garnet");
stones1.set(2, "topaz");

let stones2 = new Map();
stones2.set(3, "opal");
stones2.set(4, "amethyst");

let stones = new Map([...stones1, ...stones2])

console.log(stones);

class CustomMap {
    constructor() {
        this.items = {};
    }

    set(key, value) {
        this.items[key] = value;
    }

    get(key) {
        return this.has(key) ? this.items[key] : undefined;
    }

    has(key) {
        return this.items.hasOwnProperty(key);
    }

    delete(key) {
        if (this.has(key)) {
            delete this.items[key];
            return true;
        }
        return false;
    }

    clear() {
        this.items = {};
    }

    size() {
        return Object.keys(this.items).length;
    }

    keys() {
        return Object.keys(this.items);
    }

    values() {
        return Object.values(this.items);
    }

    entries() {
        return Object.entries(this.items);
    }

    forEach(callback) {
        Object.entries(this.items).forEach(([key, value]) => {
            callback(value, key, this);
        });
    }
}

// Example usage:
let map = new CustomMap();

map.set("name", "John");
map.set("age", 30);

console.log("Map size:", map.size());
console.log("Map keys:", map.keys());
console.log("Map values:", map.values());
console.log("Map entries:", map.entries());

map.forEach((value, key) => {
    console.log(`Key: ${key}, Value: ${value}`);
});

map.delete("age");

console.log("Map size after deleting:", map.size());
console.log("Map has 'age' key:", map.has("age"));
```

### 1. Extending the Quiz Code

To turn your single-question snippet into an interactive multi-question quiz with score tracking, store each question as its own `Map` inside an array:

```javascript
const questions = [
  new Map([
    ['question', 'In which year was ES6 released?'],
    [1, 2013],
    [2, 2015],
    [3, 2016],
    [4, 2020],
    ['correct', 2],
    [true, 'Correct Answer!'],
    [false, 'Wrong Answer!']
  ]),
  new Map([
    ['question', 'Which method adds a new element to a Map?'],
    [1, 'add()'],
    [2, 'push()'],
    [3, 'set()'],
    [4, 'insert()'],
    ['correct', 3],
    [true, 'Correct Answer!'],
    [false, 'Wrong Answer!']
  ])
];

function runQuiz(quizQuestions) {
  let score = 0;

  quizQuestions.forEach((qMap, index) => {
    console.log(`\nMCQ Question ${index + 1}`);
    console.log('*************************************');
    console.log(`Q${index + 1}. ${qMap.get('question')}`);

    // Display options 1-4
    for (const [key, value] of qMap) {
      if (typeof key === 'number') {
        console.log(`${key}. ${value}`);
      }
    }

    // Prompt user in browser and convert string input to Number
    const userAnswer = Number(prompt(`Q${index + 1}: Enter option number (1-4):`));
    const isCorrect = userAnswer === qMap.get('correct');

    if (isCorrect) score++;
    console.log(qMap.get(isCorrect));
  });

  console.log(`\nFinal Score: ${score} / ${quizQuestions.length}`);
}

runQuiz(questions);

```

*Note: `prompt()` returns a `string` (e.g., `'2'`). Because `Map` keys are strictly typed, `qMap.get('correct')` returns the number `2`, so `Number()` conversion is mandatory before comparing.*

---

### 2. Core ES6 `Map` Concepts

* **`Map` vs. Plain `Object`:**
| Feature          | `Map`                                          | Plain `Object`                                                     |
| ---------------- | ---------------------------------------------- | ------------------------------------------------------------------ |
| **Key Types**    | Any value (objects, functions, primitives)     | `String` or `Symbol` only (numbers coerce to strings)              |
| **Key Order**    | Strictly preserved in insertion order          | Complex (integer keys sort ascending first, then insertion order)  |
| **Size Lookup**  | $O(1)$ via `map.size`                          | $O(n)$ via `Object.keys(obj).length`                               |
| **Iteration**    | Directly iterable (`for...of`, `.forEach()`)   | Requires `Object.keys()`, `Object.values()`, or `Object.entries()` |
| **Default Keys** | None (completely clean)                        | Inherits prototype keys (`toString`, `constructor`, etc.)          |
| **Performance**  | Optimized for frequent additions and deletions | Optimized for static structures and JSON serialization             |

* **Key Equality (`SameValueZero`):**
`Map` compares keys using the `SameValueZero` algorithm—identical to `===` except that **`NaN` is considered equal to `NaN**` (so `myMap.set(NaN, 'val')` can be retrieved with `myMap.get(NaN)`), and `+0` equals `-0`. Objects are compared by **reference**, meaning two separate `{ id: 1 }` literals are distinct keys.
* **`WeakMap`:**
A variant where keys **must be objects** (or non-registered symbols) and are held *weakly*. If there are no other references to a key object in memory, JavaScript's garbage collector automatically removes the entry, preventing memory leaks. Because of this, `WeakMap` is not iterable and has no `.size` property—making it ideal for private instance data or DOM node metadata.

---

### 3. Refactoring Your `script.js` Snippet

In your screenshot, the `showQuestion` function manually builds strings and retrieves only the first option:

```javascript
// Original[cite: 1]
const q = myMap.get('question');
console.log('Q1. ' + q);
console.log('' + myMap.get(1));

```

You can clean this up using **template literals** (which automatically coerce numbers to strings without needing `'' +`) and **destructuring** during iteration:

```javascript
// Refactored
function showQuestion(questionMap) {
  console.log('MCQ Question');
  console.log('*************************************');
  console.log(`Q1. ${questionMap.get('question')}`);

  for (const [key, optionText] of questionMap) {
    if (typeof key === 'number') {
      console.log(`${key}. ${optionText}`);
    }
  }
}

showQuestion(myMap);

```

Passing `myMap` as a parameter instead of relying on an outer global variable also makes `showQuestion` pure and reusable across different question maps.

Would you like to build a DOM-based UI for this quiz instead of using the browser console, or dive into another ES6 data structure like `Set`?

### 1. DOM-Based Quiz UI (`index.html` + `script.js`)

Replacing `console.log()` and `prompt()` with real DOM elements creates an interactive browser interface that reads directly from your `Map` structures:

**`index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>ES6 Map Quiz</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 500px; margin: 40px auto; }
    .option-btn { display: block; width: 100%; margin: 8px 0; padding: 10px; text-align: left; cursor: pointer; }
    .feedback { font-weight: bold; margin-top: 12px; }
  </style>
</head>
<body>
  <div id="quiz-container">
    <h3 id="question-text"></h3>
    <div id="options-container"></div>
    <p id="feedback" class="feedback"></p>
    <button id="next-btn" style="display: none;">Next Question</button>
  </div>
  <script src="script.js"></script>
</body>
</html>

```

**`script.js`**

```javascript
const questions = [
  new Map([
    ['question', 'In which year was ES6 released?'],
    [1, 2013],
    [2, 2015],
    [3, 2016],
    [4, 2020],
    ['correct', 2],
    [true, 'Correct Answer!'],
    [false, 'Wrong Answer!']
  ]),
  new Map([
    ['question', 'Which method removes all entries from a Map?'],
    [1, 'deleteAll()'],
    [2, 'reset()'],
    [3, 'clear()'],
    [4, 'remove()'],
    ['correct', 3],
    [true, 'Correct Answer!'],
    [false, 'Wrong Answer!']
  ])
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById('question-text');
const optionsEl = document.getElementById('options-container');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');

function renderQuestion() {
  const qMap = questions[currentIndex];
  questionEl.textContent = `Q${currentIndex + 1}. ${qMap.get('question')}`;
  optionsEl.innerHTML = '';
  feedbackEl.textContent = '';
  nextBtn.style.display = 'none';

  for (const [key, value] of qMap) {
    if (typeof key === 'number') {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = `${key}. ${value}`;
      btn.addEventListener('click', () => handleAnswer(key, qMap));
      optionsEl.appendChild(btn);
    }
  }
}

function handleAnswer(selectedKey, qMap) {
  const isCorrect = selectedKey === qMap.get('correct');
  if (isCorrect) score++;

  feedbackEl.textContent = qMap.get(isCorrect);
  feedbackEl.style.color = isCorrect ? 'green' : 'crimson';

  // Disable option buttons after selection
  Array.from(optionsEl.children).forEach(btn => (btn.disabled = true));
  nextBtn.style.display = 'inline-block';
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    questionEl.textContent = `Quiz Complete! Final Score: ${score} / ${questions.length}`;
    optionsEl.innerHTML = '';
    feedbackEl.textContent = '';
    nextBtn.style.display = 'none';
  }
});

renderQuestion();

```

---

### 2. ES6 `Set` & `WeakSet` Essentials

While `Map` stores **key-value pairs**, `Set` stores **unique values** of any type with $O(1)$ average lookup time:

* **Core `Set` Methods:**

```javascript
const tags = new Set(['js', 'es6', 'js']); // Duplicates automatically ignored -> {'js', 'es6'}
tags.add('map');          // Adds 'map'
tags.has('es6');          // true (O(1) lookup vs Array.includes() O(n))
tags.delete('js');        // true
console.log(tags.size);   // 2

```

* **Common Real-World Patterns:**
* **Array Deduplication:**

```javascript
const uniqueNumbers = [...new Set([1, 2, 2, 3, 4, 4])]; // [1, 2, 3, 4]

```

* **Modern Set Operations (ES2025+):** Built-in methods allow mathematical set operations directly without manual loops:

```javascript
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

setA.intersection(setB); // Set { 3 }
setA.union(setB);        // Set { 1, 2, 3, 4, 5 }
setA.difference(setB);   // Set { 1, 2 }

```

* **`WeakSet`:** Like `WeakMap`, it holds **object references only** and allows garbage collection when an object is no longer referenced elsewhere—commonly used to track visited DOM nodes or mark object instances as validated without mutating them.

Would you like to add a countdown timer to this DOM quiz, or explore React state patterns using `Map` and `Set`?

### 1. Adding a Countdown Timer to the DOM Quiz

To give each question a 10-second countdown that automatically locks out options when time runs out, add a timer display element (`<p id="timer"></p>`) in `index.html` and track the interval ID in `script.js`:

```javascript
const timerEl = document.getElementById('timer');
let timerId = null;
const TIME_LIMIT = 10;

function startTimer(qMap) {
  let timeLeft = TIME_LIMIT;
  timerEl.textContent = `Time left: ${timeLeft}s`;

  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      handleTimeout(qMap);
    }
  }, 1000);
}

function handleTimeout(qMap) {
  feedbackEl.textContent = `Time's up! ${qMap.get(false)}`;
  feedbackEl.style.color = 'crimson';
  Array.from(optionsEl.children).forEach(btn => (btn.disabled = true));
  nextBtn.style.display = 'inline-block';
}

```

* **Wiring it up:** Call `startTimer(qMap)` at the end of `renderQuestion()`, and call `clearInterval(timerId)` as the very first line inside `handleAnswer()` (and when the quiz completes) so background intervals never leak or fire after a user clicks an option.

---

### 2. Using `Map` and `Set` in React State

Because React compares state by **reference** (`Object.is`), mutating an existing `Map` or `Set` in place (`map.set(...)` or `set.add(...)`) will **not** trigger a re-render. Always clone the collection inside the state updater function:

```tsx
import { useState } from 'react';

export function QuizTracker() {
  // Using Set to track answered question IDs in O(1) lookup time
  const [answeredIds, setAnsweredIds] = useState<Set<number>>(() => new Set());
  // Using Map to store questionId -> selectedOption
  const [selections, setSelections] = useState>(() => new Map());

  const recordAnswer = (questionId: number, option: number) => {
    setAnsweredIds(prev => {
      const next = new Set(prev);
      next.add(questionId);
      return next;
    });

    setSelections(prev => {
      const next = new Map(prev);
      next.set(questionId, option);
      return next;
    });
  };

  const resetProgress = () => {
    setAnsweredIds(new Set());
    setSelections(new Map());
  };

  return (
    <div>
      <p>Answered: {answeredIds.size}</p>
      <button onClick={() => recordAnswer(1, 2)}>Select Option 2 for Q1</button>
      <button onClick={resetProgress}>Reset</button>
    </div>
  );
}

```

* **Key React Rules for `Map` & `Set`:**
* **Lazy Initialization:** Pass `() => new Map()` to `useState` so a new instance isn't allocated on every render.
* **Immutable Updates:** `new Map(prev)` and `new Set(prev)` perform shallow copies in $O(n)$ time, giving React a fresh object reference to schedule a re-render cleanly.
* **Serialization:** `JSON.stringify()` turns a `Map` or `Set` into `{}`. If persisting to `localStorage`, convert with `JSON.stringify([...myMap])` and restore via `new Map(JSON.parse(raw))`.

Would you like to convert the entire quiz into a complete React + TypeScript component, or move on to another ES6+ topic like `WeakRef`, `FinalizationRegistry`, or iterators/generators?

### 1. Complete React + TypeScript Quiz Component (`QuizApp.tsx`)

This component encapsulates the multi-type `Map` question structure, countdown timer, immutable state updates, and score summary in a single self-contained TSX file:

```tsx
import React, { useState, useEffect, useCallback } from 'react';

type QuestionKey = 'question' | 'correct' | number | boolean;
type QuestionValue = string | number;
type QuestionMap = Map<QuestionKey, QuestionValue>;

const INITIAL_QUESTIONS: QuestionMap[] = [
  new Map<QuestionKey, QuestionValue>([
    ['question', 'In which year was ES6 released?'],
    [1, 2013],
    [2, 2015],
    [3, 2016],
    [4, 2020],
    ['correct', 2],
    [true, 'Correct Answer!'],
    [false, 'Wrong Answer!']
  ]),
  new Map<QuestionKey, QuestionValue>([
    ['question', 'Which equality algorithm does Map use for key lookups?'],
    [1, 'Abstract Equality (==)'],
    [2, 'Strict Equality (===)'],
    [3, 'SameValueZero'],
    [4, 'Object.is()'],
    ['correct', 3],
    [true, 'Correct Answer!'],
    [false, 'Wrong Answer!']
  ])
];

const TIME_LIMIT = 10;

export default function QuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selections, setSelections] = useState>(() => new Map());
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [isFinished, setIsFinished] = useState(false);

  const currentMap = INITIAL_QUESTIONS[currentIndex];
  const hasAnsweredCurrent = selections.has(currentIndex);
  const selectedOption = selections.get(currentIndex) ?? null;

  const recordAnswer = useCallback((optionKey: number | null) => {
    setSelections(prev => {
      if (prev.has(currentIndex)) return prev;
      const next = new Map(prev);
      next.set(currentIndex, optionKey);
      return next;
    });
  }, [currentIndex]);

  useEffect(() => {
    if (isFinished || hasAnsweredCurrent) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          recordAnswer(null); // null marks a timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex, isFinished, hasAnsweredCurrent, recordAnswer]);

  const handleNext = () => {
    if (currentIndex + 1 < INITIAL_QUESTIONS.length) {
      setCurrentIndex(prev => prev + 1);
      setTimeLeft(TIME_LIMIT);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelections(new Map());
    setTimeLeft(TIME_LIMIT);
    setIsFinished(false);
  };

  const score = Array.from(selections.entries()).reduce((total, [qIdx, chosen]) => {
    return chosen === INITIAL_QUESTIONS[qIdx].get('correct') ? total + 1 : total;
  }, 0);

  if (isFinished) {
    return (
      <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
        <h2>Quiz Complete!</h2>
        <p>Final Score: <strong>{score} / {INITIAL_QUESTIONS.length}</strong></p>
        <button onClick={handleRestart}>Restart Quiz</button>
      </div>
    );
  }

  // Extract numeric option entries cleanly
  const options = Array.from(currentMap.entries()).filter(
    (entry): entry is [number, QuestionValue] => typeof entry[0] === 'number'
  );

  const isCorrect = selectedOption === currentMap.get('correct');
  const feedbackText = selectedOption === null
    ? `Time's up! ${currentMap.get(false)}`
    : String(currentMap.get(isCorrect));

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <span>Question {currentIndex + 1} of {INITIAL_QUESTIONS.length}</span>
        <span>Time left: <strong>{timeLeft}s</strong></span>
      </div>

      <h3>Q{currentIndex + 1}. {currentMap.get('question')}</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {options.map(([key, label]) => (
          <button
            key={key}
            disabled={hasAnsweredCurrent}
            onClick={() => recordAnswer(key)}
            style={{
              padding: '10px 14px',
              textAlign: 'left',
              cursor: hasAnsweredCurrent ? 'default' : 'pointer',
              fontWeight: selectedOption === key ? 'bold' : 'normal'
            }}
          >
            {key}. {label}
          </button>
        ))}
      </div>

      {hasAnsweredCurrent && (
        <div style={{ marginTop: 16 }}>
          <p style={{ color: isCorrect ? 'green' : 'crimson', fontWeight: 'bold' }}>
            {feedbackText}
          </p>
          <button onClick={handleNext}>
            {currentIndex + 1 < INITIAL_QUESTIONS.length ? 'Next Question' : 'See Results'}
          </button>
        </div>
      )}
    </div>
  );
}

```

---

### 2. Custom Iterators, Generators, `WeakRef` & `FinalizationRegistry`

* **The Iteration Protocol (`Symbol.iterator`):**
Collections like `Map`, `Set`, and `Array` work in `for...of` loops and spread syntax (`[...myMap]`) because they implement a `[Symbol.iterator]()` method returning an object with a `.next()` method (`{ value, done }`). You can make any custom class iterable by defining `[Symbol.iterator]` as a **generator function (`*`)**:

```javascript
class QuizDeck {
  constructor(maps) {
    this.maps = maps;
  }

  *[Symbol.iterator]() {
    for (const map of this.maps) {
      yield map.get('question');
    }
  }
}

const deck = new QuizDeck(INITIAL_QUESTIONS);
console.log([...deck]); // ['In which year was ES6 released?', 'Which equality algorithm...']

```

* **`WeakRef` & `FinalizationRegistry` (ES2021):**
While `WeakMap` and `WeakSet` hold weak *keys*, **`WeakRef`** holds a weak reference directly to a target object without preventing garbage collection—useful for large in-memory caches (e.g., parsed assets or API payloads):

```javascript
const registry = new FinalizationRegistry((heldValue) => {
  console.log(`Cleanup triggered: ${heldValue} was garbage collected.`);
});

function createCachedAsset(data) {
  const asset = { payload: data };
  const weakRef = new WeakRef(asset);
  registry.register(asset, 'LargeAssetCache');
  return weakRef; // Calling weakRef.deref() returns the object if still alive, or undefined
}

```

*Caveat:* Never rely on `FinalizationRegistry` callbacks for critical business logic or resource release (like closing file handles), as garbage collection timing is non-deterministic across JS engines.

Would you like to dive into asynchronous generators (`for await...of`) for streaming data, or explore JavaScript memory profiling and leak debugging in Chrome DevTools?

### 1. Asynchronous Generators & `for await...of`

While synchronous generators (`function*`) pull values immediately, **async generators (`async function*`)** combine `async/await` with `yield` to stream asynchronous data chunks on demand—ideal for paginated APIs, server-sent events, or reading large files without loading everything into memory at once.

```javascript
// Paginated API fetcher using an async generator
async function* fetchPaginatedQuestions(baseUrl) {
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const response = await fetch(`${baseUrl}?page=${page}`);
    const data = await response.json();

    for (const item of data.items) {
      yield new Map(Object.entries(item)); // Yields one Map per question as it arrives
    }

    hasMore = Boolean(data.nextPage);
    page++;
  }
}

// Consuming the stream lazily with for await...of
async function loadQuizStream() {
  const questionStream = fetchPaginatedQuestions('https://api.example.com/questions');

  for await (const questionMap of questionStream) {
    console.log('Loaded:', questionMap.get('question'));
    // Breaking out of the loop early stops further network page requests automatically
    if (questionMap.get('id') === 5) break;
  }
}

```

* **Backpressure Built In:** The generator pauses at every `yield` until the consumer finishes processing the current item and requests the next iteration—preventing fast producers from overwhelming slow consumers.
* **Streams Integration:** In modern browsers and Node.js, `ReadableStream` implements `[Symbol.asyncIterator]`, meaning you can iterate directly over `response.body` from `fetch()` using `for await (const chunk of response.body)`.

---

### 2. Memory Profiling & Leak Debugging in Chrome DevTools

When working with long-lived `Map`/`Set` caches, closures, event listeners, or `setInterval` timers (like the quiz countdown), Chrome DevTools' **Memory** panel lets you pinpoint retained objects that fail to garbage-collect.

1. **Take Baseline & Comparison Heap Snapshots:**

* Open DevTools (`Cmd+Opt+I` / `Ctrl+Shift+I`) → **Memory** tab → select **Heap snapshot** → click **Take snapshot** (Snapshot 1).
* Trigger the suspected leaky workflow in your app (e.g., mount and unmount a quiz component or start/reset a timer several times), then click the **Collect garbage** (trash can) icon.
* Take **Snapshot 2**, select it, and switch the top filter dropdown from *Summary* to **Comparison** (comparing against Snapshot 1).
* Sort by **# Delta** or **Size Delta** to see objects allocated between snapshots that were never freed.

1. **Trace the Retaining Tree:**

* Click any leaked constructor (such as `(closure)`, `Map`, `HTMLButtonElement`, or `Detached HTMLElement`).
* Inspect the **Retainers** pane at the bottom: read from top to bottom to see the exact chain of references keeping the object alive in memory (e.g., a global `Map`, an uncleaned `setInterval` callback, or an orphaned `addEventListener`).

1. **Common Leak Patterns & Fixes:**

* **Unbounded `Map` / `Set` Caches:** Storing DOM nodes or request objects in a strong `Map` prevents garbage collection even after elements leave the DOM. Switch to `WeakMap` / `WeakSet` when keying by object identity, or enforce an LRU size cap.
* **Detached DOM Trees:** Removing a node via `element.remove()` while a JavaScript variable or closure still references it keeps the entire DOM subtree in memory. Filter snapshots by typing `Detached` in the *Class filter* box to catch these immediately.
* **Dangling Timers & Listeners:** Always pair `setInterval` with `clearInterval` and `addEventListener` with `removeEventListener` (or pass an `AbortController` signal: `el.addEventListener('click', fn, { signal })` and call `controller.abort()` on teardown).

Would you like to build a custom LRU (Least Recently Used) cache class leveraging `Map`'s insertion-order guarantee, or explore another JavaScript performance topic like Web Workers or `structuredClone`?

### 1. $O(1)$ LRU Cache Using ES6 `Map`

Because ES6 `Map` preserves insertion order and provides $O(1)$ lookup, insertion, and deletion, you can build an $O(1)$ Least Recently Used (LRU) cache without writing a doubly linked list manually:

```javascript
class LRUCache {
  constructor(capacity) {
    if (capacity <= 0) throw new Error('Capacity must be greater than 0');
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return undefined;

    // Refresh recency: delete and re-insert to move key to the end (most recent)
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Map.prototype.keys().next().value returns the oldest (first-inserted) key
      const leastRecentlyUsedKey = this.cache.keys().next().value;
      this.cache.delete(leastRecentlyUsedKey);
    }

    this.cache.set(key, value);
  }
}

// Usage
const cache = new LRUCache(2);
cache.put('q1', 'ES6 Release Year');
cache.put('q2', 'Map Methods');
cache.get('q1');               // Marks 'q1' as most recently used; 'q2' becomes oldest
cache.put('q3', 'WeakMap GC'); // Evicts 'q2' automatically
console.log([...cache.cache.keys()]); // ['q1', 'q3']

```

* **Why it works:** The front of the `Map` iterator (`this.cache.keys().next().value`) always holds the least recently touched entry, while newly inserted or recently read entries sit at the tail.

---

### 2. `structuredClone` vs. Deep Cloning Pitfalls & Web Workers

* **Deep Cloning with `structuredClone()`:**
Unlike `JSON.parse(JSON.stringify(obj))`—which silently turns `Map` and `Set` into `{}` and strips `Date`, `RegExp`, `undefined`, and circular references—the native `structuredClone()` API natively preserves `Map`, `Set`, `Date`, `ArrayBuffer`, `Error`, and cyclic object graphs:

```javascript
const original = new Map([
  ['createdAt', new Date()],
  ['tags', new Set(['es6', 'performance'])]
]);
original.set('self', original); // Circular reference

const cloned = structuredClone(original);
console.log(cloned instanceof Map);              // true
console.log(cloned.get('tags') instanceof Set);  // true
console.log(cloned.get('self') === cloned);      // true (cycle preserved)

```

*Limitation:* `structuredClone()` throws a `DataCloneError` if the structure contains functions, DOM nodes, or `WeakMap`/`WeakSet` instances.

* **Offloading Heavy Work with Web Workers:**
`structuredClone()` is the exact algorithm browsers use under the hood when passing messages via `worker.postMessage()`. Moving CPU-intensive tasks (such as indexing large `Map` datasets, fuzzy searching, or parsing large payloads) to a Web Worker keeps the main UI thread responsive at 60fps:

```javascript
// main.js
const worker = new Worker('worker.js', { type: 'module' });
worker.postMessage({ action: 'INDEX_QUESTIONS', payload: largeQuestionMap });

worker.onmessage = (event) => {
  console.log('Indexed result from worker:', event.data);
};

// worker.js
self.onmessage = (event) => {
  const { action, payload } = event.data; // payload arrives as a true Map instance
  if (action === 'INDEX_QUESTIONS') {
    const summary = `Processed ${payload.size} entries off the main thread`;
    self.postMessage(summary);
  }
};

```

*Zero-Copy Tip:* When transferring binary buffers (`ArrayBuffer`, `MessagePort`), pass a transfer list as the second argument (`worker.postMessage(buffer, [buffer])`) to transfer ownership in $O(1)$ time without cloning bytes.

Would you like to implement a `SharedArrayBuffer` + `Atomics` example for multi-threaded shared state, or wrap up here?

### Multi-Threaded Shared State with `SharedArrayBuffer` & `Atomics`

Unlike standard `postMessage()`—which copies data using `structuredClone()`—`SharedArrayBuffer` allocates a block of raw binary memory that both the main thread and Web Workers read and write simultaneously. To prevent race conditions when two threads modify the same memory address at the same time, you wrap the buffer in a `TypedArray` (like `Int32Array`) and coordinate access with the global **`Atomics`** object.

#### Example: Thread-Safe Score & Progress Counter Across Workers

**1. `main.js` (Allocates shared memory and spawns workers)**

```javascript
// Allocate 8 bytes (space for two 32-bit integers: [totalScore, completedTasks])
const sharedBuffer = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT * 2);
const sharedState = new Int32Array(sharedBuffer);

const workerA = new Worker('worker.js');
const workerB = new Worker('worker.js');

// Pass the SharedArrayBuffer reference (no copying occurs)
workerA.postMessage({ buffer: sharedBuffer, pointsToAdd: 10 });
workerB.postMessage({ buffer: sharedBuffer, pointsToAdd: 25 });

setTimeout(() => {
  // Atomics.load guarantees reading the latest committed value across CPU caches
  const finalScore = Atomics.load(sharedState, 0);
  const finishedCount = Atomics.load(sharedState, 1);
  console.log(`Final Score: ${finalScore}, Workers Finished: ${finishedCount}`);
  // Output: Final Score: 35, Workers Finished: 2
}, 200);

```

**2. `worker.js` (Mutates shared memory atomically)**

```javascript
self.onmessage = (event) => {
  const { buffer, pointsToAdd } = event.data;
  const sharedState = new Int32Array(buffer);

  // Atomics.add performs a single indivisible read-modify-write CPU instruction
  Atomics.add(sharedState, 0, pointsToAdd);
  const completed = Atomics.add(sharedState, 1, 1) + 1;

  // Wake up any thread parked via Atomics.wait() once both workers finish
  if (completed === 2) {
    Atomics.notify(sharedState, 1, 1);
  }
};

```

#### Key Rules & Browser Requirements

* **Why `Atomics` is Mandatory:** Writing `sharedState[0] += 10` is *not* thread-safe—it compiles into separate read, add, and write steps, meaning concurrent workers can overwrite each other's updates. `Atomics.add()`, `Atomics.sub()`, `Atomics.exchange()`, and `Atomics.compareExchange()` execute as single indivisible hardware operations.
* **Blocking Synchronization (`Atomics.wait` / `Atomics.notify`):** A Web Worker can pause execution with zero CPU usage via `Atomics.wait(sharedState, index, expectedValue)` until another thread calls `Atomics.notify(sharedState, index)`. *(Note: `Atomics.wait()` is forbidden on the browser's main UI thread to prevent freezing the page; use `Atomics.waitAsync()` on the main thread instead.)*
* **Cross-Origin Isolation Requirement:** Because of Spectre-class side-channel mitigations, browsers only expose `SharedArrayBuffer` when the document is served with both of these HTTP headers:

```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp

```

We've covered the full journey from your initial ES6 `Map` snippet all the way to multi-threaded shared memory—feel free to jump back to any specific topic or bring up a new JavaScript problem whenever you're ready!

You can write a single reusable `countFrequency` function using an ES6 `Map` that works seamlessly for **strings** (characters) as well as **arrays** (numbers, strings, or mixed types), because `Map` preserves exact data types (`1` vs `'1'`) and insertion order.

### Implementation

```javascript
function countFrequency(input) {
  const freqMap = new Map();

  for (const item of input) {
    freqMap.set(item, (freqMap.get(item) || 0) + 1);
  }

  return freqMap;
}

```

---

### Usage Examples

**1. Counting Characters in a String:**

```javascript
const charCounts = countFrequency('javascript');
console.log(charCounts);
// Map(9) { 'j' => 1, 'a' => 2, 'v' => 1, 's' => 1, 'c' => 1, 'r' => 1, 'i' => 1, 'p' => 1, 't' => 1 }

console.log(charCounts.get('a')); // 2

```

*(Note: `for...of` iterates over Unicode code points properly, so emojis or multi-byte characters like `'🚀'` won't split into broken surrogate pairs.)*

**2. Counting Numbers in an Array:**

```javascript
const numCounts = countFrequency([10, 20, 10, 30, 20, 10]);
console.log(numCounts);
// Map(3) { 10 => 3, 20 => 2, 30 => 1 }

console.log(numCounts.get(10)); // 3

```

**3. Mixed Numbers and Numeric Strings (Type-Safe):**
Unlike a plain object `{}`—which coerces numeric keys to strings and merges `1` and `'1'`—`Map` keeps them distinct:

```javascript
const mixedCounts = countFrequency([1, '1', 1, 2]);
console.log(mixedCounts);
// Map(3) { 1 => 2, '1' => 1, 2 => 1 }

```

---

### Optional: Ignoring Case or Spaces for Characters

If you want case-insensitive character counting while skipping spaces:

```javascript
function countCharFrequency(str) {
  const freqMap = new Map();

  for (const char of str.toLowerCase()) {
    if (char === ' ') continue;
    freqMap.set(char, (freqMap.get(char) || 0) + 1);
  }

  return freqMap;
}

console.log(countCharFrequency('Hello World'));
// Map(7) { 'h' => 1, 'e' => 1, 'l' => 3, 'o' => 2, 'w' => 1, 'r' => 1, 'd' => 1 }

```

In JavaScript / TypeScript, you can create a `Map` directly from an array of key-value pairs or from a plain object using `Object.entries()`.

---

### 1. Create a `Map` from an Array

The `Map` constructor accepts any iterable of `[key, value]` pairs:

```javascript
const entries = [
  ["name", "Arvind"],
  ["role", "Founder"],
  ["village", "Velang"],
];

const userMap = new Map(entries);

console.log(userMap.get("name")); // "Arvind"
console.log(userMap.size);        // 3

```

#### Creating a `Map` from two separate arrays (keys & values)

If you have separate keys and values arrays, use `.map()` or `zip`-style indexing:

```javascript
const keys = ["a", "b", "c"];
const values = [10, 20, 30];

const pairedMap = new Map(keys.map((key, index) => [key, values[index]]));

```

---

### 2. Create a `Map` from an Object

A plain object isn't directly iterable as `[key, value]` pairs, so convert it first with `Object.entries()`:

```javascript
const locationObj = {
  taluka: "Wai",
  district: "Satara",
  state: "Maharashtra",
};

const locationMap = new Map(Object.entries(locationObj));

console.log(locationMap.get("taluka")); // "Wai"
console.log(locationMap.has("state"));  // true

```

---

### 3. Converting Back (When Needed)

* **Map → Object:** `Object.fromEntries(myMap)` *(works best when keys are strings/symbols)*
* **Map → Array of `[key, value]` pairs:** `Array.from(myMap)` or `[...myMap]`

---

### Quick Notes on `Map` vs. Plain Object

* **`Map` preserves insertion order** and supports **any data type as a key** (objects, functions, numbers), whereas object keys are coerced to strings or symbols.
* Use `.get()`, `.set()`, `.has()`, and `.delete()` on a `Map`—bracket notation (`map["key"]`) adds a regular property instead of a `Map` entry.

Are you working in JavaScript or TypeScript, and do you have a specific data structure (like an array of objects) you want to convert into a `Map`?

In JavaScript / TypeScript, you can convert a `Map` into an array of `[key, value]` pairs, keys only, or values only using `Array.from()` or the spread syntax (`...`).

```javascript
const userMap = new Map([
  ["name", "Sudhir"],
  ["role", "Lead"],
  ["city", "Pune"],
]);

```

### 1. Array of `[key, value]` Pairs (Entries)

```javascript
// Using spread syntax (most common)
const entriesArray = [...userMap];
// Output: [["name", "Sudhir"], ["role", "Lead"], ["city", "Pune"]]

// Or using Array.from()
const entriesArray2 = Array.from(userMap);

```

### 2. Array of Keys Only

```javascript
const keysArray = [...userMap.keys()];
// Output: ["name", "role", "city"]

```

### 3. Array of Values Only

```javascript
const valuesArray = [...userMap.values()];
// Output: ["Sudhir", "Lead", "Pune"]

```

### 4. Array of Custom Objects (Transforming During Conversion)

Pass a mapping function as the second argument to `Array.from()`:

```javascript
const objectsArray = Array.from(userMap, ([key, value]) => ({ key, value }));
// Output: [{ key: "name", value: "Sudhir" }, { key: "role", value: "Lead" }, { key: "city", value: "Pune" }]

```

Use `Object.fromEntries()` to convert a `Map` into a plain JavaScript object:

```javascript
const userMap = new Map([
  ["name", "Sudhir"],
  ["role", "Lead"],
  ["city", "Pune"],
]);

const userObj = Object.fromEntries(userMap);
// Output: { name: "Sudhir", role: "Lead", city: "Pune" }

```

### Edge Cases to Keep in Mind

* **Non-string keys:** Plain object keys can only be strings or symbols. If your `Map` uses numbers or objects as keys, `Object.fromEntries()` will coerce them into strings (e.g., `1` becomes `"1"`, `{}` becomes `"[object Object]"`).
* **Nested Maps:** `Object.fromEntries()` only performs a shallow conversion. If values inside the `Map` are also `Map` instances, convert them recursively or map over the entries first:

```javascript
const deepObj = Object.fromEntries(
  Array.from(nestedMap, ([k, v]) => [k, v instanceof Map ? Object.fromEntries(v) : v])
);

```
