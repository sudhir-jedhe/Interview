***index.md***

```js
const gridSize = 8;
const board = document.querySelector('.board');

function createBoard(element, rows, cols = rows) {
  var gridDocFragment = document.createDocumentFragment();
  for (let i = 0; i < rows; i++) {
    var row = document.createElement('div');
    for (let j = 0; j < cols; j++) {
      var col = document.createElement('button');
      col.dataset.x = i;
      col.dataset.y = j;
      col.classList.add('box');
      row.appendChild(col);
    }
    gridDocFragment.appendChild(row);
  }
  element.appendChild(gridDocFragment);
}

function onClick(event) {
  resetChessGrid();

  const element = event.target;
  if (element.classList.contains('box')) {
    setColor(element);
    let x = +element.dataset.x;
    let y = +element.dataset.y;

    for (let i = x - 1, offset = 1, col = y; i >= 0; i--, offset++) {
      setColor(board.querySelector(`[data-x='${i}'][data-y='${col - offset}']`));
      setColor(board.querySelector(`[data-x='${i}'][data-y='${col + offset}']`));
    }

    for (let i = x + 1, offset = 1, col = y; i < gridSize; i++, offset++) {
      setColor(board.querySelector(`[data-x='${i}'][data-y='${col - offset}']`));
      setColor(board.querySelector(`[data-x='${i}'][data-y='${col + offset}']`));
    }
  }
}

function setColor(element) {
  if (element) element.classList.add('selected');
}

function resetChessGrid() {
  const elements = document.querySelector('.board').getElementsByClassName('selected');
  while (elements.length !== 0) elements[0].classList.remove('selected');
}

createBoard(board, gridSize);
document.addEventListener('click', onClick);
```

This is a **Chess Queen Diagonal Highlighting Grid** implemented using vanilla JavaScript.

Let's understand the existing implementation, convert it into React, and then explore senior-level interview scenarios.

# **1. Understand the existing JavaScript**

[Mô Phỏng Thuật Toán N Quân Hậu | CodeLearn](https://images.openai.com/static-rsc-4/_q9XfpWkc6-I-WuSSjoByNLIjkajvlB_nOO0aKghuM1NFqwsZ27m82llhRkf8gH26wxuJwxzAKgElOUF9DpraP19l6F3uLBA3VK0DRj9RnpKhlD1bvEMziO_7chXFI6pXeaVWnXvaZo0-f4n6mhLhPRhzWrqXjsC1Dqj5vyg5z0?purpose=inline)

[codelearn.io](https://codelearn.io/sharing/mo-phong-thuat-toan-n-quan-hau?utm_source=chatgpt.com)

The application creates an 8 × 8 grid.

When a user clicks a square:

1. Remove previous highlights.
2. Highlight the clicked square.
3. Highlight all diagonal squares in four directions.
4. Stop highlighting when the board boundary is reached.

For example, clicking row `3`, column `3` highlights:

- Upper-left diagonal.
- Upper-right diagonal.
- Lower-left diagonal.
- Lower-right diagonal.

**Important:** This demonstrates diagonal movement only. It does not implement complete chess queen movement, which also includes horizontal and vertical directions.

## **2. Understand the diagonal algorithm**

There are four directions:

| Direction   | Row change | Column change |
| ----------- | ---------- | ------------- |
| Upper-left  | -1         | -1            |
| Upper-right | -1         | +1            |
| Lower-left  | +1         | -1            |
| Lower-right | +1         | +1            |

A cleaner algorithm uses direction vectors:

```javascript
const directions = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1]
];

function getDiagonalCells(row, col, size) {
  const selected = [[row, col]];

  for (const [dx, dy] of directions) {
    let x = row + dx;
    let y = col + dy;

    while (
      x >= 0 &&
      x < size &&
      y >= 0 &&
      y < size
    ) {
      selected.push([x, y]);

      x += dx;
      y += dy;
    }
  }

  return selected;
}
```

This avoids repeating four separate loops.

# **3. Convert vanilla JavaScript into React**

In React, we should not create buttons manually with `document.createElement()` or change classes using `classList`.

Instead:

- `useState` stores the selected square.
- `useMemo` calculates diagonal positions.
- JSX renders the grid.
- Conditional classes highlight squares.

```javascript

import React, { useMemo, useState } from "react";
import "./ChessGrid.css";

const GRID_SIZE = 8;

const DIRECTIONS = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1]
];

function getDiagonalCells(row, col) {
  const cells = new Set();

  cells.add(`${row}-${col}`);

  for (const [dx, dy] of DIRECTIONS) {
    let x = row + dx;
    let y = col + dy;

    while (
      x >= 0 &&
      x < GRID_SIZE &&
      y >= 0 &&
      y < GRID_SIZE
    ) {
      cells.add(`${x}-${y}`);

      x += dx;
      y += dy;
    }
  }

  return cells;
}

export default function ChessGrid() {
  const [selectedCell, setSelectedCell] =
    useState(null);

  const highlightedCells = useMemo(() => {
    if (!selectedCell) return new Set();

    return getDiagonalCells(
      selectedCell.row,
      selectedCell.col
    );
  }, [selectedCell]);

  function handleCellClick(row, col) {
    setSelectedCell({ row, col });
  }

  return (
    <div className="board">
      {Array.from(
        { length: GRID_SIZE },
        (_, row) => (
          <div className="board-row" key={row}>
            {Array.from(
              { length: GRID_SIZE },
              (_, col) => {
                const key = `${row}-${col}`;

                const isHighlighted =
                  highlightedCells.has(key);

                const isDark = (row + col) % 2 === 1;

                return (
                  <button
                    key={key}
                    type="button"
                    className={[
                      "box",
                      isDark ? "dark" : "light",
                      isHighlighted ? "selected" : ""
                    ].join(" ")}
                    onClick={() =>
                      handleCellClick(row, col)
                    }
                    aria-label={`Row ${row + 1}, column ${col + 1}`}
                    aria-pressed={selectedCell?.row === row &&
                      selectedCell?.col === col}
                  />
                );
              }
            )}
          </div>
        )
      )}
    </div>
  );
}

```

### **CSS**

```css

.board {
  display: inline-flex;
  flex-direction: column;
  border: 2px solid #333;
}

.board-row {
  display: flex;
}

.box {
  width: 55px;
  height: 55px;
  border: 1px solid #999;
  cursor: pointer;
}

.box.light {
  background: #f0d9b5;
}

.box.dark {
  background: #b58863;
}

.box.selected {
  background: #75c96b;
  outline: 2px solid #256d1b;
  outline-offset: -2px;
}

```

## **4. How the React implementation works**

**Example: Click row 4, column 4**

[object Set][object Set][object Set][object Set][object Set][object Set][object Set][object Set][object Set][object Set][object Set][object Set][object Set]

Q

Green squares show the selected square and its diagonals. Select any square to try another position.

- `selectedCell` stores the selected row and column.
- `getDiagonalCells` calculates the highlighted coordinates.
- `useMemo` recalculates highlights when the selection changes.
- React automatically updates the relevant rendered UI.
- A `Set` gives efficient membership checks.

# **5. Senior React interview questions**

Here are 10 practical questions based on this implementation.

| #   | Interview question                                                     | Main concept              |
| --- | ---------------------------------------------------------------------- | ------------------------- |
| 1   | Why replace direct DOM manipulation with React state?                  | Declarative rendering     |
| 2   | Why use `useMemo` here?                                                | Derived state             |
| 3   | Why use a Set instead of an array?                                     | Lookup performance        |
| 4   | What happens if grid size changes dynamically?                         | Dynamic rendering         |
| 5   | How would you support multiple selected squares?                       | State modeling            |
| 6   | How would you support undo/redo?                                       | State history             |
| 7   | How would you optimize a 100 × 100 grid?                               | Rendering performance     |
| 8   | How would you support keyboard navigation?                             | Accessibility             |
| 9   | How would you add actual chess pieces and movement rules?              | Domain modeling           |
| 10  | How would you support multiple users editing the board simultaneously? | Real-time synchronization |

## **6. Advanced challenge: Senior-level scenario**

Imagine this is no longer a simple chess grid.

You are building a collaborative chess analysis application.

Requirements:

1. Multiple users can open the same chessboard.
2. Users can select different squares.
3. One user moves a chess piece.
4. Other users receive updates through WebSockets.
5. Network messages can arrive out of order.
6. Two users may attempt to move the same piece simultaneously.
7. Users can undo and redo moves.
8. The board must never display an invalid chess position.
9. A disconnected user must recover the latest board state.
10. The application must support thousands of concurrent chess analysis sessions.

**Interview question:**

How would you design the React state architecture, chess move validation, WebSocket synchronization, conflict resolution, undo/redo, and backend consistency?

This is a much stronger senior-level problem because it tests React architecture alongside distributed systems and concurrent state management.
