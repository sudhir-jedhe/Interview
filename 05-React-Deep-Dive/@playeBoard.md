***@playeBoard.md***

For the **Devtools Tech: Build a Two-Player Line Board Game** challenge, the publicly available description indicates that it's a board-game UI challenge focused on implementing game logic, state transitions, component architecture, and UX on a **12×12 board**. [\[devtools.tech\]](https://devtools.tech/questions/s/build-a-two-player-line-board-game---qid---lIas2ZwR8dMHDjbpxICA), [\[linkedin.com\]](https://www.linkedin.com/posts/yomeshgupta_devtools-tech-added-this-interesting-ui-challenge-activity-7330817051638358016-qkHM)

Since the full problem statement is behind the challenge page and isn't available in the search results, I can only describe a solution based on the information explicitly visible:

## Likely Requirements

```text
Board Size: 12 x 12

Players:
P1 = X
P2 = O

Turns:
Alternate turns

Goal:
Create a continuous line
```

The exact win condition (5-in-a-row, connect-all, longest line, etc.) is **not specified** in the accessible source, so I won't invent it. [\[devtools.tech\]](https://devtools.tech/questions/s/build-a-two-player-line-board-game---qid---lIas2ZwR8dMHDjbpxICA)

***

# Recommended React Design

## State Model

```ts
type Player = "X" | "O";

interface GameState {
  board: Player[][];
  currentPlayer: Player;
  winner: Player | null;
}
```

***

# Board Initialization

```js
const createBoard = () =>
  Array(12)
    .fill(null)
    .map(() =>
      Array(12).fill(null)
    );
```

***

# Component Structure

```text
App
 │
 ▼
Game
 │
 ├── ScoreBoard
 ├── CurrentTurn
 │
 ▼
Board
 │
 └── Cell
```

***

# Board Rendering

```tsx
function Board({
  board,
  onCellClick,
}) {
  return (
    <div className="board">
      {board.map(
        (
          row,
          rowIndex
        ) =>
          row.map(
            (
              cell,
              colIndex
            ) => (
              <Cell
                key={`${rowIndex}-${colIndex}`}
                value={cell}
                onClick={() =>
                  onCellClick(
                    rowIndex,
                    colIndex
                  )
                }
              />
            )
          )
      )}
    </div>
  );
}
```

***

# Move Logic

```js
function handleMove(
  row,
  col
) {
  if (
    board[row][col] ||
    winner
  ) {
    return;
  }

  const updated =
    board.map(r => [...r]);

  updated[row][col] =
    currentPlayer;

  setBoard(updated);

  setCurrentPlayer(
    currentPlayer ===
      "X"
      ? "O"
      : "X"
  );
}
```

***

# Winning Pattern Detection

For any "line board game", you'll usually check:

```text
Horizontal
Vertical
Diagonal ↘
Diagonal ↗
```

Example directions:

```js
const directions = [
  [0, 1],     // horizontal
  [1, 0],     // vertical
  [1, 1],     // diagonal
  [1, -1],    // reverse diagonal
];
```

***

# Generic Line Counter

```js
function countLine(
  board,
  row,
  col,
  dx,
  dy,
  player
) {
  let count = 0;

  let r = row;
  let c = col;

  while (
    board[r]?.[c] === player
  ) {
    count++;
    r += dx;
    c += dy;
  }

  return count;
}
```

***

# UI Grid

```css
.board {
  display: grid;

  grid-template-columns:
    repeat(12, 40px);

  gap: 2px;
}

.cell {
  width: 40px;
  height: 40px;

  border: 1px solid #ccc;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;
}
```

***

# What Interviewers Usually Evaluate

The challenge author explicitly mentions evaluating:

* Clean, modular code
* Correct game logic
* State management
* Component architecture
* Responsive UI/UX [\[linkedin.com\]](https://www.linkedin.com/posts/yomeshgupta_devtools-tech-added-this-interesting-ui-challenge-activity-7330817051638358016-qkHM)

***

# Senior-Level Enhancements

If time permits:

✅ Undo Move

✅ Restart Game

✅ Move History

✅ Highlight Winning Path

✅ Timer Per Player

✅ Keyboard Navigation

✅ Persistent Game State

✅ Responsive Mobile Layout

***

## Interview Strategy

For a 60–90 minute machine coding round:

1. Build the 12×12 grid first.
2. Implement turn switching.
3. Implement move validation.
4. Implement line detection.
5. Show winner state.
6. Add UX polish (hover, highlight, reset).

That sequence usually gets the maximum score because it demonstrates both functional correctness and good React architecture. [\[linkedin.com\]](https://www.linkedin.com/posts/yomeshgupta_devtools-tech-added-this-interesting-ui-challenge-activity-7330817051638358016-qkHM)

If you can paste the **full challenge statement**, I can provide the **complete React solution with game logic, win detection, and optimised component structure** tailored to the exact rules.

**********************************

Your proposed design is a good starting point for a **Senior React Developer machine-coding round**. It covers the board, component structure, immutable updates, turn switching, and directional win detection.

However, there are a few important improvements I would make before treating it as an interview-ready solution.

## **1. Important corrections**

| Area              | Current approach                           | Recommended improvement                       |
| ----------------- | ------------------------------------------ | --------------------------------------------- |
| Board state       | `Player[][]`                               | Use `(Player \\| null)[][]`                   |
| State updates     | Separate `setBoard` and `setCurrentPlayer` | Use `useReducer` for atomic game transitions  |
| Move validation   | Check occupied cell and winner             | Also validate coordinates and draw state      |
| Win detection     | Count in one direction                     | Count in both directions around the last move |
| Winning condition | Not specified                              | Keep the target configurable                  |
| Move history      | Optional enhancement                       | Store moves to support undo and replay        |

**Most important bug in the current win-detection outline:** `countLine()` only counts in one direction. For a line passing through the latest move, you must count both directions.

For example, horizontal detection should combine left and right:

```plaintext
← ← X → →
```

The total is five connected cells, not just the cells to the right.

## **2. Correct winning-path detection**

Use the last move to check four directions. Count matching cells in both positive and negative directions.

```typescript
type Player = "X" | "O";
type Cell = Player | null;
type Board = Cell[][];

const DIRECTIONS = [
  [0, 1],   // Horizontal
  [1, 0],   // Vertical
  [1, 1],   // Diagonal \
  [1, -1],  // Diagonal /
];

function countDirection(
  board: Board,
  row: number,
  col: number,
  dx: number,
  dy: number,
  player: Player
): number {
  let count = 0;

  let r = row + dx;
  let c = col + dy;

  while (
    r >= 0 &&
    r < 12 &&
    c >= 0 &&
    c < 12 &&
    board[r][c] === player
  ) {
    count++;
    r += dx;
    c += dy;
  }

  return count;
}

function checkWinner(
  board: Board,
  row: number,
  col: number,
  player: Player,
  target: number
): boolean {
  return DIRECTIONS.some(([dx, dy]) => {
    const forward = countDirection(
      board, row, col, dx, dy, player
    );

    const backward = countDirection(
      board, row, col, -dx, -dy, player
    );

    return forward + backward + 1 >= target;
  });
}
```

The `target` parameter is deliberately configurable because the exact winning condition isn't established by the description you shared.

## **3. Use&#x20;**`useReducer`**&#x20;for game state**

A game has related state transitions: placing a move, switching players, detecting a winner, and detecting a draw. `useReducer` keeps these transitions together.

```typescript
type GameState = {
  board: Board;
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
};

type GameAction = {
  type: "MOVE";
  row: number;
  col: number;
};

const BOARD_SIZE = 12;
const WIN_LENGTH = 5; // Configure only if confirmed by requirements.

function createBoard(): Board {
  return Array.from(
    { length: BOARD_SIZE },
    () => Array<Cell>(BOARD_SIZE).fill(null)
  );
}

const initialState: GameState = {
  board: createBoard(),
  currentPlayer: "X",
  winner: null,
  isDraw: false,
};

function gameReducer(
  state: GameState,
  action: GameAction
): GameState {
  if (action.type === "MOVE") {
    const { row, col } = action;

    // Validate coordinates.
    if (
      row < 0 || row >= BOARD_SIZE ||
      col < 0 || col >= BOARD_SIZE
    ) {
      return state;
    }

    // Prevent invalid moves.
    if (
      state.winner ||
      state.isDraw ||
      state.board[row][col] !== null
    ) {
      return state;
    }

    const board = state.board.map(
      currentRow => [...currentRow]
    );

    board[row][col] = state.currentPlayer;

    const won = checkWinner(
      board,
      row,
      col,
      state.currentPlayer,
      WIN_LENGTH
    );

    const isDraw = !won &&
      board.every(currentRow =>
        currentRow.every(cell => cell !== null)
      );

    return {
      board,
      currentPlayer: won || isDraw
        ? state.currentPlayer
        : state.currentPlayer === "X" ? "O" : "X",
      winner: won ? state.currentPlayer : null,
      isDraw,
    };
  }

  return state;
}
```

Usage:

```typescript
const [game, dispatch] = useReducer(
  gameReducer,
  initialState
);

function handleCellClick(row: number, col: number) {
  dispatch({
    type: "MOVE",
    row,
    col,
  });
}
```

This gives you one predictable state transition for every move.

## **4. Recommended component architecture**

**Game**

Owns game state and dispatch

**GameInfo**

Current player, winner, draw

**GameControls**

Restart, undo

**Board**

Renders 12 rows and 12 columns

**Cell**

One clickable square

**Cell**

One clickable square

**Cell**

One clickable square

Keep `Cell` presentational. It should receive its value, click handler, and any visual state through props. The parent owns the game rules.

## **5. Senior-level edge cases interviewers may test**

1. Clicking an already occupied cell must not change the game.
2. Clicking after a winner has been declared must do nothing.
3. A winning line can extend in both directions from the latest move.
4. A line can touch the board boundary.
5. A full board without a winner should produce a draw.
6. Restart should reset the board, current player, winner, and draw status.
7. Undo should restore the previous board and current player.
8. Two rapid clicks should not cause stale-state problems.
9. Cell keys should remain stable when the board changes.
10. The board should remain usable on smaller screens.

## **6. Performance and testing**

For a 12×12 board, there are only 144 cells. You generally don't need `React.memo`, `useMemo`, or `useCallback` initially.

Focus on correctness first.

Useful test cases:

| Test                                | Expected result           |
| ----------------------------------- | ------------------------- |
| Place X in empty cell               | X appears                 |
| Place O in occupied cell            | Board unchanged           |
| Five consecutive horizontal X cells | X wins, if target is five |
| Five consecutive vertical O cells   | O wins, if target is five |
| Diagonal winning sequence           | Correct player wins       |
| Full board without a winning line   | Draw                      |
| Move after game ends                | Board unchanged           |
| Restart                             | Initial state restored    |

## **7. Suggested machine-coding implementation order**

1. Create the 12×12 board.
2. Render cells using nested `map()`.
3. Implement player alternation.
4. Prevent invalid moves.
5. Implement configurable win detection.
6. Implement winner and draw states.
7. Add restart and undo.
8. Add responsive styling and accessibility.
9. Test boundary cases.

**One important interview point:** Don't assume that the game is Connect Five just because the description mentions a continuous line. Confirm the actual winning condition before implementing it.

For this challenge, the strongest design is a small, predictable `useReducer` state machine, a reusable `Board`/`Cell` UI, and a separately testable win-detection function.

Let's implement this as a **complete React + TypeScript machine-coding project**, following your nine steps.

Since the original challenge's exact winning rule is unknown, I'll make the winning length configurable and use **5 consecutive cells as a temporary default**, not an assumed requirement.

## **1. Project structure**

```plaintext
src/
├── components/
│   ├── Board.tsx
│   ├── Cell.tsx
│   └── GameInfo.tsx
├── game/
│   ├── gameReducer.ts
│   ├── gameUtils.ts
│   └── gameTypes.ts
├── App.tsx
└── App.css
```

## **2. Game types**

**gameTypes.ts**

```typescript
export type Player = "X" | "O";
export type CellValue = Player | null;
export type Board = CellValue[][];

export interface Move {
  row: number;
  col: number;
  player: Player;
}

export interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
  history: Move[];
}

export type GameAction =
  | { type: "MOVE"; row: number; col: number }
  | { type: "UNDO" }
  | { type: "RESTART" };
```

## **3. Board and win-detection utilities**

**gameUtils.ts**

```typescript
import type { Board, Player } from "./gameTypes";

export const BOARD_SIZE = 12;
export const WIN_LENGTH = 5;

export function createBoard(): Board {
  return Array.from(
    { length: BOARD_SIZE },
    () => Array(BOARD_SIZE).fill(null)
  );
}

const DIRECTIONS = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

function countDirection(
  board: Board,
  row: number,
  col: number,
  dx: number,
  dy: number,
  player: Player
): number {
  let count = 0;

  let r = row + dx;
  let c = col + dy;

  while (
    r >= 0 &&
    r < BOARD_SIZE &&
    c >= 0 &&
    c < BOARD_SIZE &&
    board[r][c] === player
  ) {
    count++;
    r += dx;
    c += dy;
  }

  return count;
}

export function checkWinner(
  board: Board,
  row: number,
  col: number,
  player: Player,
  winLength: number
): boolean {
  return DIRECTIONS.some(([dx, dy]) => {
    const forward = countDirection(
      board, row, col, dx, dy, player
    );

    const backward = countDirection(
      board, row, col, -dx, -dy, player
    );

    return forward + backward + 1 >= winLength;
  });
}

export function isBoardFull(board: Board): boolean {
  return board.every(row =>
    row.every(cell => cell !== null)
  );
}
```

## **4. Game reducer**

**gameReducer.ts**

```typescript
import type {
  GameState,
  GameAction,
  Player,
} from "./gameTypes";

import {
  createBoard,
  checkWinner,
  isBoardFull,
  WIN_LENGTH,
} from "./gameUtils";

export const initialState: GameState = {
  board: createBoard(),
  currentPlayer: "X",
  winner: null,
  isDraw: false,
  history: [],
};

function getNextPlayer(player: Player): Player {
  return player === "X" ? "O" : "X";
}

export function gameReducer(
  state: GameState,
  action: GameAction
): GameState {
  switch (action.type) {
    case "MOVE": {
      const { row, col } = action;

      if (
        row < 0 || row >= state.board.length ||
        col < 0 || col >= state.board[row]?.length
      ) {
        return state;
      }

      if (
        state.winner ||
        state.isDraw ||
        state.board[row][col] !== null
      ) {
        return state;
      }

      const player = state.currentPlayer;

      const board = state.board.map(
        currentRow => [...currentRow]
      );

      board[row][col] = player;

      const won = checkWinner(
        board,
        row,
        col,
        player,
        WIN_LENGTH
      );

      const draw = !won && isBoardFull(board);

      return {
        board,
        currentPlayer: won || draw
          ? player
          : getNextPlayer(player),
        winner: won ? player : null,
        isDraw: draw,
        history: [
          ...state.history,
          { row, col, player },
        ],
      };
    }

    case "UNDO": {
      if (state.history.length === 0) {
        return state;
      }

      const history = state.history.slice(0, -1);
      const lastMove = state.history[state.history.length - 1];

      const board = state.board.map(
        currentRow => [...currentRow]
      );

      board[lastMove.row][lastMove.col] = null;

      return {
        board,
        currentPlayer: lastMove.player,
        winner: null,
        isDraw: false,
        history,
      };
    }

    case "RESTART":
      return {
        ...initialState,
        board: createBoard(),
        history: [],
      };

    default:
      return state;
  }
}
```

**Why undo works:** Each move is recorded in history. Undo removes the most recent move, clears its cell, and restores the player who made that move.

The reducer also remains immutable, so React can correctly detect state changes.

## **5. Cell component**

**Cell.tsx**

```typescript
import type { CellValue } from "../game/gameTypes";

interface CellProps {
  value: CellValue;
  row: number;
  col: number;
  disabled: boolean;
  onClick: (row: number, col: number) => void;
}

export default function Cell({
  value,
  row,
  col,
  disabled,
  onClick,
}: CellProps) {
  return (
    <button
      type="button"
      className={`cell ${value ? `cell-${value}` : ""}`}
      disabled={disabled || value !== null}
      onClick={() => onClick(row, col)}
      aria-label={`Row ${row + 1}, column ${col + 1}, ${
        value ?? "empty"
      }`}
    >
      {value}
    </button>
  );
}
```

Using a native button provides keyboard accessibility automatically.

## **6. Board component**

**Board.tsx**

```typescript
import type { Board as BoardType } from "../game/gameTypes";
import Cell from "./Cell";

interface BoardProps {
  board: BoardType;
  disabled: boolean;
  onCellClick: (row: number, col: number) => void;
}

export default function Board({
  board,
  disabled,
  onCellClick,
}: BoardProps) {
  return (
    <div
      className="board"
      role="group"
      aria-label="12 by 12 game board"
    >
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            key={`${rowIndex}-${colIndex}`}
            value={cell}
            row={rowIndex}
            col={colIndex}
            disabled={disabled}
            onClick={onCellClick}
          />
        ))
      )}
    </div>
  );
}
```

## **7. Game information**

**GameInfo.tsx**

```typescript
import type { Player } from "../game/gameTypes";

interface GameInfoProps {
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
}

export default function GameInfo({
  currentPlayer,
  winner,
  isDraw,
}: GameInfoProps) {
  return (
    <div className="game-info" aria-live="polite">
      {winner
        ? `Player ${winner} wins!`
        : isDraw
          ? "Game ended in a draw!"
          : `Player ${currentPlayer}'s turn`}
    </div>
  );
}
```

## **8. Main application**

**App.tsx**

```typescript
import { useReducer } from "react";

import Board from "./components/Board";
import GameInfo from "./components/GameInfo";

import {
  gameReducer,
  initialState,
} from "./game/gameReducer";

import "./App.css";

export default function App() {
  const [game, dispatch] = useReducer(
    gameReducer,
    initialState
  );

  const gameOver = Boolean(game.winner) || game.isDraw;

  return (
    <main className="game-container">
      <h1>Two Player Line Board Game</h1>

      <GameInfo
        currentPlayer={game.currentPlayer}
        winner={game.winner}
        isDraw={game.isDraw}
      />

      <Board
        board={game.board}
        disabled={gameOver}
        onCellClick={(row, col) =>
          dispatch({ type: "MOVE", row, col })
        }
      />

      <div className="game-controls">
        <button
          type="button"
          onClick={() => dispatch({ type: "UNDO" })}
          disabled={game.history.length === 0}
        >
          Undo
        </button>

        <button
          type="button"
          onClick={() => dispatch({ type: "RESTART" })}
        >
          Restart
        </button>
      </div>

      <p>Moves played: {game.history.length}</p>
    </main>
  );
}
```

## **9. Responsive styling**

**App.css**

```css
* {
  box-sizing: border-box;
}

.game-container {
  width: min(95%, 650px);
  margin: 30px auto;
  text-align: center;
  padding: 16px;
}

.game-info {
  margin: 20px 0;
  font-size: 20px;
  font-weight: 600;
}

.board {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 3px;
  width: 100%;
  aspect-ratio: 1;
}

.cell {
  min-width: 0;
  min-height: 0;
  border: 1px solid #999;
  background: #f5f5f5;
  border-radius: 4px;
  font-size: clamp(12px, 3vw, 24px);
  font-weight: bold;
  cursor: pointer;
}

.cell:disabled {
  cursor: not-allowed;
}

.cell-X {
  color: #2563eb;
  background: #dbeafe;
}

.cell-O {
  color: #dc2626;
  background: #fee2e2;
}

.cell:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}

.game-controls {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin: 20px 0;
}

.game-controls button {
  padding: 10px 20px;
  cursor: pointer;
}

@media (max-width: 480px) {
  .game-container {
    padding: 6px;
  }

  .board {
    gap: 2px;
  }

  .cell {
    border-radius: 2px;
  }
}
```

## **10. Boundary test cases**

Here are the important scenarios to test.

| Scenario                  | Expected result         |
| ------------------------- | ----------------------- |
| First move at (0,0)       | X placed                |
| Move at (0,0) again       | No change               |
| Horizontal five           | Winner detected         |
| Vertical five             | Winner detected         |
| Diagonal five             | Winner detected         |
| Reverse diagonal five     | Winner detected         |
| Winning line reaches edge | Winner detected         |
| Full board without winner | Draw                    |
| Undo after a move         | Previous state restored |
| Restart after winning     | Fresh board             |

### **Important improvements before submitting**

There are three things I would refine in a production-quality interview solution:

1. **Configurable win length:** Currently `WIN_LENGTH` is a constant. If the requirement allows the user to select the target, move it into game configuration.
2. **Undo after game completion:** The current reducer supports undoing a winning move and restoring play, which is intentional.
3. **Winning path highlighting:** `checkWinner` currently returns a boolean. If the UI must highlight the winning cells, change it to return the coordinates of the winning line.

## **11. What to explain to the interviewer**

A good explanation:

> I used useReducer because the game has multiple related state transitions. Each move is validated and processed atomically. The board is updated immutably, and the win-detection algorithm checks four directions around the latest move. I maintain move history to support undo. The UI is separated into reusable Board and Cell components, while the game rules remain independent of the presentation layer.

**Complexity analysis:**

| Operation              | Complexity |
| ---------------------- | ---------- |
| Initialize board       | O(12²)     |
| Render board           | O(12²)     |
| Update immutable board | O(12²)     |
| Win detection          | O(12)      |
| Check draw             | O(12²)     |
| Undo                   | O(12²)     |

The next useful improvement would be to return the actual winning coordinates rather than a boolean, so the UI can highlight the completed line and you can demonstrate stronger separation between game logic and rendering.
