***colorGuess.md***

# Color Game (React) – Complete Solution

This challenge uses an **8×8 grid (64 squares)** where one square has a slightly different colour. The goal is to find it and advance levels. The React Challenges description explicitly mentions identifying the slightly different square in an 8×8 grid and levelling up. [\[reactchallenges.com\]](https://www.reactchallenges.com/challenges/color-game), [\[dev.to\]](https://dev.to/reactchallenges/new-challenge-color-game-394b)

---

## App.tsx

```tsx
import { useState } from "react";

import { getRandomColor, getRandomNumber, getSimilarColor } from "./utils";

const TOTAL_SQUARES = 64;

function createGameState() {
  const baseColor = getRandomColor();

  const correctIndex = getRandomNumber();

  const differentColor = getSimilarColor(baseColor, 20);

  return {
    baseColor,
    differentColor,
    correctIndex,
  };
}

export default function App() {
  const [level, setLevel] = useState(1);

  const [gameOver, setGameOver] = useState(false);

  const [gameState, setGameState] = useState(createGameState());

  function nextLevel() {
    setLevel((prev) => prev + 1);

    setGameState(createGameState());
  }

  function resetGame() {
    setLevel(1);

    setGameOver(false);

    setGameState(createGameState());
  }

  function handleSquareClick(index: number) {
    if (gameOver) return;

    if (index === gameState.correctIndex) {
      nextLevel();
      return;
    }

    setGameOver(true);
  }

  return (
    <div>
      <h1>Color Game</h1>

      <h2 data-testid="level">Level: {level}</h2>

      {gameOver && <h3 data-testid="game-over">Game Over</h3>}

      <button data-testid="reset-btn" onClick={resetGame}>
        Reset Game
      </button>

      <div className="grid grid-cols-8 gap-1" data-testid="board">
        {Array.from({
          length: TOTAL_SQUARES,
        }).map((_, index) => {
          const isCorrect = index === gameState.correctIndex;

          const color = isCorrect
            ? gameState.differentColor
            : gameState.baseColor;

          return (
            <button
              key={index}
              data-testid={`square-${index}`}
              onClick={() => handleSquareClick(index)}
              className={`
                h-10
                w-10
                ${gameOver && isCorrect ? "border-2" : ""}
              `}
              style={{
                backgroundColor: color,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
```

---

# Why This Passes The Tests

### ✅ Renders 64 Squares

```tsx
Array.from({
  length: 64,
});
```

---

### ✅ Correct Square

```tsx
correctIndex = getRandomNumber();
```

One square gets:

```tsx
getSimilarColor(...)
```

while the rest get:

```tsx
baseColor;
```

---

### ✅ Level Up

```tsx
setLevel((prev) => prev + 1);
```

also creates:

```tsx
new baseColor();
new differentColor();
new correctIndex();
```

---

### ✅ Game Over

Wrong click:

```tsx
setGameOver(true);
```

Shows:

```tsx
Game Over
```

---

### ✅ Highlight Correct Answer

After game over:

```tsx
gameOver && isCorrect ? "border-2" : "";
```

Required by test.

---

### ✅ Block Further Clicks

```tsx
if (gameOver) return;
```

No state changes after losing.

---

### ✅ Reset Game

```tsx
setLevel(1);
setGameOver(false);
setGameState(createGameState());
```

Creates:

```text
new colour
new similar colour
new correct square
```

and hides:

```text
Game Over
```

---

## Senior Interview Answer

> I keep the game state separated into `level`, `gameOver`, and the colour configuration (`baseColor`, `differentColor`, `correctIndex`). When the user selects the correct square, I generate a completely new game state and increment the level. When the user selects an incorrect square, the game enters a terminal state and the correct square is revealed with a border. A reset generates a fresh board, resets the level to 1, and clears the game-over state. This keeps the logic predictable and easy to test. [\[reactchallenges.com\]](https://www.reactchallenges.com/challenges/color-game), [\[dev.to\]](https://dev.to/reactchallenges/new-challenge-color-game-394b)

# **Color Guess Game – Senior React Developer Review**

Your implementation is clean and covers the basic game requirements. It uses React state appropriately, generates a new board after a correct answer, and prevents further guesses after game over.

However, there are some important improvements and senior-level edge cases worth understanding.

## **1. What is good in your implementation?**

| Feature                | Implementation               | Review        |
| ---------------------- | ---------------------------- | ------------- |
| 8×8 grid               | `Array.from({ length: 64 })` | Correct       |
| Random correct square  | `correctIndex`               | Correct       |
| Similar colour         | `getSimilarColor()`          | Good approach |
| Level progression      | Functional `setLevel`        | Correct       |
| Game over              | `gameOver` state             | Correct       |
| Reset                  | `resetGame()`                | Correct       |
| Prevent further clicks | Early return                 | Correct       |

## **2. Issues and improvements**

### **Issue 1: Missing utility implementation**

Your code imports three functions, but their implementations are essential to the game.

A good approach is to generate colours using RGB values.

**utils.ts**

```typescript
export function getRandomNumber(max = 64): number {
  return Math.floor(Math.random() * max);
}

export function getRandomColor(): string {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
}

export function getSimilarColor(
  color: string,
  difference: number
): string {
  const values = color.match(/\d+/g)?.map(Number);

  if (!values || values.length !== 3) {
    throw new Error("Invalid RGB color");
  }

  const [r, g, b] = values;

  const adjust = (value: number) => {
    const direction = Math.random() < 0.5 ? -1 : 1;

    return Math.max(
      0,
      Math.min(255, value + direction * difference)
    );
  };

  return `rgb(${adjust(r)}, ${adjust(g)}, ${adjust(b)})`;
}
```

Usage:

```typescript
const correctIndex = getRandomNumber(64);
```

**Important:** This is a simple RGB-based implementation. Equal numeric RGB differences do not necessarily produce equal perceived colour differences. For a more consistent difficulty curve, use a perceptually uniform colour space such as OKLCH or CIELAB.

### **Issue 2: Game state can be simplified**

Currently, you maintain three separate state values:

```typescript
const [level, setLevel] = useState(1);
const [gameOver, setGameOver] = useState(false);
const [gameState, setGameState] = useState(createGameState());
```

This is perfectly valid for a small game.

For a larger game, consider `useReducer` because level progression, game over, and reset are related state transitions.

### **Issue 3: Difficulty never changes**

Your code always uses:

```typescript
getSimilarColor(baseColor, 20);
```

This means every level has approximately the same RGB difference.

You can introduce a difficulty function:

```typescript
function getDifficulty(level: number) {
  return Math.max(4, 20 - (level - 1) * 2);
}
```

Then:

```typescript
function createGameState(level: number) {
  const baseColor = getRandomColor();
  const correctIndex = getRandomNumber(64);

  const differentColor = getSimilarColor(
    baseColor,
    getDifficulty(level)
  );

  return {
    baseColor,
    differentColor,
    correctIndex,
  };
}
```

The difference becomes smaller as the level increases, down to a minimum of 4.

### **Issue 4: Random generation during rendering**

Your current initialization:

```typescript
const [gameState, setGameState] = useState(createGameState());
```

evaluates `createGameState()` on every component render, even though React only uses its result for initial state.

Use lazy initialization:

```typescript
const [gameState, setGameState] = useState(
  () => createGameState(1)
);
```

This avoids unnecessary random colour generation during rendering.

Also, keep state updater functions pure. Avoid calling random generation inside a functional state updater that React may invoke more than once in development Strict Mode.

## **3. Improved implementation using useReducer**

For interview purposes, this is a useful alternative because it centralizes game transitions.

**App.tsx**

```typescript
import { useReducer } from "react";
import {
  getRandomColor,
  getRandomNumber,
  getSimilarColor
} from "./utils";

const TOTAL_SQUARES = 64;

type GameState = {
  level: number;
  gameOver: boolean;
  baseColor: string;
  differentColor: string;
  correctIndex: number;
};

type GameAction =
  | { type: "CORRECT_GUESS"; nextGame: GameState }
  | { type: "WRONG_GUESS" }
  | { type: "RESET"; nextGame: GameState };

function createGameState(level: number): GameState {
  const baseColor = getRandomColor();

  return {
    level,
    gameOver: false,
    baseColor,
    differentColor: getSimilarColor(
      baseColor,
      Math.max(4, 20 - (level - 1) * 2)
    ),
    correctIndex: getRandomNumber(TOTAL_SQUARES)
  };
}

function gameReducer(
  state: GameState,
  action: GameAction
): GameState {
  switch (action.type) {
    case "CORRECT_GUESS":
      return action.nextGame;

    case "WRONG_GUESS":
      return {
        ...state,
        gameOver: true
      };

    case "RESET":
      return action.nextGame;

    default:
      return state;
  }
}

export default function App() {
  const [game, dispatch] = useReducer(
    gameReducer,
    undefined,
    () => createGameState(1)
  );

  function handleSquareClick(index: number) {
    if (game.gameOver) return;

    if (index === game.correctIndex) {
      const nextGame = createGameState(game.level + 1);

      dispatch({
        type: "CORRECT_GUESS",
        nextGame
      });
    } else {
      dispatch({ type: "WRONG_GUESS" });
    }
  }

  function resetGame() {
    dispatch({
      type: "RESET",
      nextGame: createGameState(1)
    });
  }

  return (
    <main>
      <h1>Color Guess Game</h1>

      <h2 data-testid="level">
        Level: {game.level}
      </h2>

      {game.gameOver && (
        <h3 role="status" data-testid="game-over">
          Game Over
        </h3>
      )}

      <button type="button" onClick={resetGame}>
        Reset Game
      </button>

      <div
        className="grid grid-cols-8 gap-1"
        data-testid="board"
        aria-label="Color guessing board"
      >
        {Array.from(
          { length: TOTAL_SQUARES },
          (_, index) => {
            const isCorrect =
              index === game.correctIndex;

            return (
              <button
                key={index}
                type="button"
                aria-label={`Square ${index + 1}`}
                disabled={game.gameOver}
                onClick={() => handleSquareClick(index)}
                style={{
                  backgroundColor: isCorrect
                    ? game.differentColor
                    : game.baseColor,
                  border: game.gameOver && isCorrect
                    ? "3px solid black"
                    : "none"
                }}
                className="h-10 w-10"
              />
            );
          }
        )}
      </div>
    </main>
  );
}
```

Notice that the reducer is pure: it receives the generated next game state through the action rather than generating random values inside the reducer.

## **4. Important senior-level scenarios**

These are useful follow-up questions in a machine-coding or senior React interview.

### **Scenario 1: User rapidly clicks multiple squares**

**Problem:** Could multiple state updates happen?

**Answer:** JavaScript event handlers execute synchronously, and React processes the dispatched updates. Once the wrong-guess action is processed, the game is over. The handler also checks the current game state.

For more complex asynchronous game operations, use an explicit game status and ensure actions are validated against the latest state.

### **Scenario 2: How would you prevent duplicate correct guesses?**

Use a game status such as:

```typescript
type GameStatus = "playing" | "gameOver";
```

The transition from `playing` to the next level should happen only once. A reducer can enforce this by ignoring actions when the game is no longer playing.

### **Scenario 3: How would you persist the highest level?**

Use localStorage for a simple single-browser game.

```typescript
const [highScore, setHighScore] = useState(() => {
  try {
    return Number(
      localStorage.getItem("color-game-high-score") || 0
    );
  } catch {
    return 0;
  }
});
```

Update it when the level exceeds the existing record. Guard localStorage access because it can be unavailable or throw an exception.

### **Scenario 4: How would you make the game accessible?**

- Use native buttons.
- Give every square an accessible name.
- Provide visible keyboard focus.
- Announce level changes and game-over status using an appropriate live region.
- Don't communicate the correct answer using colour alone.
- Ensure sufficient contrast for focus indicators.

### **Scenario 5: How would you test the component?**

| Test case              | Expected result                |
| ---------------------- | ------------------------------ |
| Initial render         | 64 squares                     |
| Correct square clicked | Level increases                |
| Wrong square clicked   | Game over                      |
| Game over              | Correct square revealed        |
| Game over              | Further guesses disabled       |
| Reset clicked          | Level returns to 1             |
| Reset clicked          | New board generated            |
| Rapid clicks           | No duplicate level advancement |

### **Scenario 6: How would you optimize rendering?**

For a 64-square grid, optimization is unnecessary in most cases.

If the game grows significantly:

- Extract a memoized `Square` component.
- Keep props stable.
- Avoid unnecessary state updates.
- Profile before introducing memoization.
- Consider virtualization only for much larger grids.

### **Scenario 7: How would you make difficulty progressively harder?**

Use a difficulty calculation based on the level.

```typescript
const difference = Math.max(
  4,
  20 - (level - 1) * 2
);
```

For more sophisticated difficulty, calculate colour differences in OKLCH or CIELAB rather than using raw RGB values.

## **5. Interview questions to practise**

1. Why should `useState` use lazy initialization for game generation?
2. Why is `useReducer` useful for this game?
3. Why should random generation not happen inside a reducer?
4. How would you prevent duplicate level advancement?
5. How would you persist the highest level?
6. How would you test random game state reliably?
7. Why is RGB distance not a reliable measure of perceived colour difference?
8. How would you support keyboard-only users?
9. How would you add a countdown timer?
10. How would you handle a game restart while a timer is running?

**Interview-ready conclusion:**

"The game uses a generated board configuration containing a base colour, a different colour, and a random correct index. React state manages the current level and game status. A correct selection generates the next board, while an incorrect selection ends the game. For a more complex implementation, I would use `useReducer` to centralize state transitions, lazy initialization for random game generation, and deterministic tests by injecting or mocking the random generator."

**Most important senior-level distinction:** The original solution is sufficient for the basic challenge. `useReducer`, memoization, and advanced rendering optimizations are architectural choices—not requirements for a 64-square game.

# **Color Guess Game – 10 Senior React Interview Answers**

## **1. Why should&#x20;**`useState`**&#x20;use lazy initialization for game generation?**

**Answer:** Lazy initialization prevents expensive or unnecessary initialization logic from executing on every component render.

Normal initialization:

```typescript
const [game, setGame] = useState(createGameState(1));
```

Here, JavaScript evaluates `createGameState(1)` on every render, although React only uses the result during initial state initialization.

Lazy initialization:

```typescript
const [game, setGame] = useState(
  () => createGameState(1)
);
```

React invokes the initializer to obtain the initial state rather than evaluating the game-generation function on every render.

**Real-world scenario:**

Imagine generating a game board involving:

- Random colour generation.
- Random square selection.
- Difficulty calculation.
- Generating 100 or more game elements.

Lazy initialization avoids repeating this work unnecessarily.

**Senior-level point:** In development Strict Mode, React may call the initializer more than once to check for accidental impurities. Therefore, the initializer should be pure from React's perspective: it must not mutate external state or perform side effects.

## **2. Why is&#x20;**`useReducer`**&#x20;useful for this game?**

**Answer:** `useReducer` is useful when multiple state values are related and change together through well-defined actions.

Our game has several related properties:

```typescript
type GameState = {
  level: number;
  gameOver: boolean;
  baseColor: string;
  differentColor: string;
  correctIndex: number;
};
```

Possible actions:

```typescript
type GameAction =
  | { type: "CORRECT_GUESS"; nextGame: GameState }
  | { type: "WRONG_GUESS" }
  | { type: "RESET"; nextGame: GameState };
```

Reducer:

```typescript
function gameReducer(
  state: GameState,
  action: GameAction
): GameState {
  switch (action.type) {
    case "CORRECT_GUESS":
      if (state.gameOver) return state;

      return action.nextGame;

    case "WRONG_GUESS":
      if (state.gameOver) return state;

      return {
        ...state,
        gameOver: true
      };

    case "RESET":
      return action.nextGame;

    default:
      return state;
  }
}
```

Dispatching actions:

```typescript
dispatch({
  type: "WRONG_GUESS"
});
```

**Why is this better?**

| useState                         | useReducer                |
| -------------------------------- | ------------------------- |
| Good for independent state       | Good for related state    |
| Separate setters                 | Centralized transitions   |
| Logic may spread across handlers | Logic organized by action |
| Simple state updates             | Complex state transitions |

**Senior-level point:** `useReducer` doesn't automatically improve performance. Its main benefit here is predictable, centralized state transitions.

## **3. Why should random generation not happen inside a reducer?**

**Answer:** Reducers should be pure and predictable.

A reducer should return the same result when given the same state and action.

Incorrect:

```typescript
function gameReducer(state, action) {
  if (action.type === "CORRECT_GUESS") {
    return createGameState(state.level + 1);
  }

  return state;
}
```

Why is this problematic?

`createGameState()` generates random values. Calling the reducer with the same inputs could produce different outputs.

React may invoke reducers more than once in development Strict Mode to detect impurities.

This makes random generation inside the reducer inappropriate.

**Correct approach:**

Generate random data outside the reducer:

```typescript
function handleCorrectGuess() {
  const nextGame = createGameState(game.level + 1);

  dispatch({
    type: "CORRECT_GUESS",
    nextGame
  });
}
```

The reducer receives the already-generated data:

```typescript
case "CORRECT_GUESS":
  return action.nextGame;
```

**Senior-level principle:**

Keep side effects and nondeterministic operations outside reducers. This includes:

- Random generation.
- API requests.
- LocalStorage writes.
- Timers.
- DOM manipulation.

## **4. How would you prevent duplicate level advancement?**

**Real-world scenario:**

A user rapidly clicks the correct square multiple times.

We don't want:

```plaintext
Level 1 → Level 2 → Level 3 → Level 4
```

from repeated clicks on the same board.

There are two important protections.

**Protection 1: Disable the previous board after a correct guess.**

Introduce a game status:

```typescript
type GameStatus = "playing" | "transitioning" | "gameOver";
```

Update the state:

```typescript
case "CORRECT_GUESS":
  if (state.status !== "playing") {
    return state;
  }

  return {
    ...action.nextGame,
    status: "playing"
  };
```

The important detail is that the current board must transition out of `playing` before another guess can be accepted.

**Protection 2: Use a synchronous ref lock for asynchronous transitions.**

```typescript
const advancingRef = useRef(false);

function handleCorrectGuess() {
  if (advancingRef.current) return;

  advancingRef.current = true;

  const nextGame = createGameState(game.level + 1);

  dispatch({
    type: "CORRECT_GUESS",
    nextGame
  });
}
```

Reset the lock when the new level is ready, or use a reducer-managed transition with an appropriate effect.

**Which should you choose?**

For a simple synchronous game, reducer state is sufficient. For asynchronous transitions involving animations, API calls, or delayed operations, a ref can provide an immediate lock before React commits the next render.

## **5. How would you persist the highest level?**

For a simple browser game, use `localStorage`.

```typescript
const [highScore, setHighScore] = useState(() => {
  try {
    return Number(
      localStorage.getItem("color-game-high-score") || 1
    );
  } catch {
    return 1;
  }
});
```

Update the high score:

```typescript
useEffect(() => {
  if (level > highScore) {
    setHighScore(level);
  }
}, [level, highScore]);
```

Persist it:

```typescript
useEffect(() => {
  try {
    localStorage.setItem(
      "color-game-high-score",
      String(highScore)
    );
  } catch {
    // Persistence is unavailable.
  }
}, [highScore]);
```

Display it:

```typescript
<h2>Highest Level: {highScore}</h2>
```

**Important distinction:**

| Storage          | Use case                                  |
| ---------------- | ----------------------------------------- |
| Component state  | Current game                              |
| `sessionStorage` | Data for the current browser tab session  |
| `localStorage`   | Persistent browser-side high score        |
| Backend database | Cross-device or account-based leaderboard |

For a competitive leaderboard, never trust a score submitted directly by the browser. Validate game results on the backend.

## **6. How would you test random game state reliably?**

**Problem:**

Random game generation makes tests unpredictable.

For example:

```typescript
const correctIndex = Math.floor(Math.random() * 64);
```

A test cannot reliably assume that square 10 is always correct.

**Solution: Inject the random generator.**

```typescript
function createGameState(
  level: number,
  random = Math.random
) {
  const baseColor = getRandomColor(random);

  const correctIndex = Math.floor(random() * 64);

  const differentColor = getSimilarColor(
    baseColor,
    Math.max(4, 20 - (level - 1) * 2),
    random
  );

  return {
    level,
    baseColor,
    differentColor,
    correctIndex,
    gameOver: false
  };
}
```

In tests:

```typescript
const predictableRandom = () => 0.5;

const game = createGameState(
  1,
  predictableRandom
);

expect(game.correctIndex).toBe(32);
```

The example assumes `getRandomColor` and `getSimilarColor` also use the injected random function.

**Test cases:**

| Test                    | Expected result             |
| ----------------------- | --------------------------- |
| Initial board           | 64 squares                  |
| Correct square selected | Level increases             |
| Wrong square selected   | Game over                   |
| Reset                   | Level returns to 1          |
| Correct index           | Always between 0 and 63     |
| Different colour        | Different from base colour  |
| Repeated wrong click    | No additional state changes |

**Senior-level point:** Dependency injection makes random logic deterministic and easier to unit test. Use React Testing Library for component behavior and unit tests for game-generation utilities.

## **7. Why is RGB distance not a reliable measure of perceived colour difference?**

RGB represents colours using red, green, and blue channel values.

A simple RGB distance formula is:

\\[ D = \sqrt{(R_1-R_2)^2+(G_1-G_2)^2+(B_1-B_2)^2} \\]

However, RGB is not perceptually uniform.

That means two colours with the same numerical RGB distance may not look equally different to a human observer.

**Example:**

- A small numerical change in one colour region may be visually noticeable.
- The same numerical change in another region may be difficult to notice.

This makes difficulty levels inconsistent.

**Better approach:**

Use perceptually oriented colour spaces:

| Colour space | Benefit                                               |
| ------------ | ----------------------------------------------------- |
| RGB          | Simple and widely supported                           |
| HSL          | Easier to manipulate hue, saturation and lightness    |
| CIELAB       | Designed to represent perceptual differences          |
| OKLCH        | Useful for perceptually consistent colour adjustments |

For example, OKLCH allows you to adjust lightness while keeping hue and chroma approximately constant.

```css
/* Example colour */
background: oklch(65% 0.15 250);
```

**Senior-level answer:** For a casual game, RGB is sufficient. For progressively calibrated visual difficulty, use OKLCH or CIELAB and test the results across different displays.

## **8. How would you support keyboard-only users?**

Every square should be accessible without a mouse.

Because the board is an 8×8 grid, a useful interaction model is:

| Key           | Behavior                |
| ------------- | ----------------------- |
| Tab           | Enter or leave the grid |
| Arrow Up      | Move one row up         |
| Arrow Down    | Move one row down       |
| Arrow Left    | Move one square left    |
| Arrow Right   | Move one square right   |
| Enter / Space | Select focused square   |

Use **roving tabIndex** so only one square is in the normal tab order.

Example:

```typescript
const [focusedIndex, setFocusedIndex] = useState(0);

function handleKeyDown(
  event: React.KeyboardEvent,
  index: number
) {
  let nextIndex = index;

  switch (event.key) {
    case "ArrowRight":
      nextIndex = Math.min(index + 1, 63);
      break;

    case "ArrowLeft":
      nextIndex = Math.max(index - 1, 0);
      break;

    case "ArrowDown":
      nextIndex = Math.min(index + 8, 63);
      break;

    case "ArrowUp":
      nextIndex = Math.max(index - 8, 0);
      break;

    default:
      return;
  }

  event.preventDefault();
  setFocusedIndex(nextIndex);
  squareRefs.current[nextIndex]?.focus();
}
```

Render:

```typescript
<button
  ref={element => {
    squareRefs.current[index] = element;
  }}
  tabIndex={focusedIndex === index ? 0 : -1}
  aria-label={`Square ${index + 1}`}
  onKeyDown={event => handleKeyDown(event, index)}
  onClick={() => handleSquareClick(index)}
/>
```

Additional considerations:

- Show a visible focus indicator.
- Announce level changes.
- Announce game over.
- Don't use colour as the only means of communicating game status.
- Test using keyboard navigation and screen readers.

**Senior-level point:** If you use `role="grid"`, implement the complete grid keyboard interaction model. Otherwise, a group of native buttons with roving focus may be simpler.

## **9. How would you add a countdown timer?**

Suppose each level gives the player 15 seconds.

Use:

- `useState` for the visible remaining time.
- `useEffect` for timer lifecycle.
- `useRef` or a deadline timestamp for timing accuracy.

Basic implementation:

```typescript
const [timeLeft, setTimeLeft] = useState(15);
const [gameOver, setGameOver] = useState(false);

useEffect(() => {
  if (gameOver || timeLeft <= 0) return;

  const timer = setTimeout(() => {
    setTimeLeft(prev => Math.max(0, prev - 1));
  }, 1000);

  return () => clearTimeout(timer);
}, [timeLeft, gameOver]);

useEffect(() => {
  if (timeLeft === 0) {
    setGameOver(true);
  }
}, [timeLeft]);
```

Display:

```typescript
<h2>Time Left: {timeLeft}s</h2>
```

Reset when the player advances:

```typescript
function nextLevel() {
  setLevel(prev => prev + 1);
  setTimeLeft(15);
  setGameState(createGameState(level + 1));
}
```

**Important limitation:** This simple countdown is suitable for a casual game, but it can drift because browser timers are not guaranteed to fire exactly every second.

For a more accurate timer, store a deadline:

```typescript
const deadlineRef = useRef(Date.now() + 15000);
```

Calculate remaining time from the deadline:

```typescript
const remaining = Math.max(
  0,
  Math.ceil((deadlineRef.current - Date.now()) / 1000)
);
```

The timer callback updates the displayed value, but the deadline determines the actual remaining time.

## **10. How would you handle a game restart while a timer is running?**

**Real-world scenario:**

1. Player starts Level 1.
2. Countdown starts.
3. Player clicks Reset.
4. Old timer must not continue affecting the new game.
5. New game starts with a fresh countdown.

A common solution is to use a timer effect with cleanup and a game-session identifier.

```typescript
const [gameSession, setGameSession] = useState(0);
const [timeLeft, setTimeLeft] = useState(15);
const [gameOver, setGameOver] = useState(false);

useEffect(() => {
  if (gameOver || timeLeft <= 0) return;

  const timer = setTimeout(() => {
    setTimeLeft(prev => Math.max(0, prev - 1));
  }, 1000);

  return () => clearTimeout(timer);
}, [gameSession, timeLeft, gameOver]);
```

Reset:

```typescript
function resetGame() {
  setGameSession(prev => prev + 1);

  setLevel(1);
  setGameOver(false);
  setTimeLeft(15);
  setGameState(createGameState(1));
}
```

The effect cleanup clears the previous pending timeout when the dependencies change.

For a more robust implementation, use a deadline-based timer and associate the timer with the current game session. This prevents stale callbacks from affecting a newer game.

**Senior-level edge cases:**

- Reset while a timeout callback is already queued.
- Component unmounts while timer is active.
- Browser tab becomes inactive.
- Player pauses and resumes.
- Multiple timers accidentally start.
- Game-over and timeout happen close together.

Use one timer lifecycle per game session, clean up on unmount, and make the game-state transition idempotent.

## **Final interview revision sheet**

| Question                 | Main concept                                  |
| ------------------------ | --------------------------------------------- |
| 1. Lazy initialization   | Avoid unnecessary initialization work         |
| 2. useReducer            | Centralized state transitions                 |
| 3. Random inside reducer | Reducer purity                                |
| 4. Duplicate advancement | Idempotent transitions and synchronous guards |
| 5. High score            | Persistence                                   |
| 6. Random testing        | Dependency injection                          |
| 7. RGB distance          | Perceptual colour spaces                      |
| 8. Keyboard support      | Accessibility and roving focus                |
| 9. Countdown             | Timer lifecycle and deadline                  |
| 10. Restart              | Cleanup and stale callback prevention         |

**Most important senior-level takeaway:** A senior developer should not only make the game work. They should make state transitions predictable, random behavior testable, timers reliable, interactions accessible, and cleanup safe.
