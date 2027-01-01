# Architecture & State Modeling

### Architecture & State Modeling

The key architectural principle for this problem is separating the grid data model from the view rendering: **the grid is pure state; the DOM merely projects it**.

```text
┌────────────────────────────────────────────────────────┐
│                      State Model                       │
│  • robot: { row, col }      • candy: { row, col }      │
│  • score: number            • grid size: N x N         │
└───────────────────────────┬────────────────────────────┘
                            │
               Keydown Event (Arrow Keys)
                            │
                            ▼
              ┌───────────────────────────┐
              │ Clamp Move (0 to SIZE - 1)│
              │ Wall Hit -> No-Op         │
              └─────────────┬─────────────┘
                            │
                            ▼
              ┌───────────────────────────┐
              │     Collision Check       │
              │  robot.row === candy.row  │
              │  && robot.col === candy.col│
              └──────┬─────────────┬──────┘
                     │ Match       │ No Match
                     ▼             ▼
       ┌────────────────────────┐  Update robot position
       │  • score + 1           │
       │  • Respawn Candy       │
       │    (Random unoccupied) │
       └────────────────────────┘

```

---

### Implementation Breakdown

1. **State Shape**: Keep the coordinate positions `{ row, col }` and score in state rather than maintaining a 2D array.

2. **Boundary Clamping**: Bound moves to `[0, SIZE - 1]` using `Math.max(0, Math.min(val, SIZE - 1))`. Moving into a perimeter boundary is a safe no-op.

3. **Collision & Respawn Invariant**: When coordinates match, increment the score and respawn the candy onto an unoccupied cell.

4. **Window Event Listener**: Attach the key listener inside a `useEffect` with appropriate cleanup and `e.preventDefault()` to prevent arrow keys from scrolling the viewport.

---

### Production-Ready React Implementation

```js
import React, { useState, useEffect, useCallback } from 'react';

interface Position {
  row: number;
  col: number;
}

const GRID_SIZE = 5;

// Coordinate helper to check equality
const isSamePosition = (a: Position, b: Position): boolean =>
  a.row === b.row && a.col === b.col;

// Random unoccupied cell generator
const getRandomEmptyCell = (occupied: Position[]): Position => {
  const emptyCells: Position[] = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const cell = { row: r, col: c };
      if (!occupied.some((p) => isSamePosition(p, cell))) {
        emptyCells.push(cell);
      }
    }
  }
  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[randomIndex];
};

export const GridGame: React.FC = () => {
  const [robot, setRobot] = useState<Position>({ row: 1, col: 1 });
  const [candy, setCandy] = useState<Position>(() =>
    getRandomEmptyCell([{ row: 1, col: 1 }])
  );
  const [score, setScore] = useState<number>(0);

  const moveRobot = useCallback((dRow: number, dCol: number) => {
    setRobot((prevRobot) => {
      // 1. Clamp boundary check
      const nextRow = Math.max(0, Math.min(GRID_SIZE - 1, prevRobot.row + dRow));
      const nextCol = Math.max(0, Math.min(GRID_SIZE - 1, prevRobot.col + dCol));
      const nextRobot = { row: nextRow, col: nextCol };

      // No-op if bumping into walls
      if (isSamePosition(prevRobot, nextRobot)) {
        return prevRobot;
      }

      // 2. Collision detection against candy
      setCandy((prevCandy) => {
        if (isSamePosition(nextRobot, prevCandy)) {
          setScore((s) => s + 1);
          return getRandomEmptyCell([nextRobot]);
        }
        return prevCandy;
      });

      return nextRobot;
    });
  }, []);

  // Keyboard navigation listener with cleanup
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          moveRobot(-1, 0);
          break;
        case 'ArrowDown':
          e.preventDefault();
          moveRobot(1, 0);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          moveRobot(0, -1);
          break;
        case 'ArrowRight':
          e.preventDefault();
          moveRobot(0, 1);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveRobot]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ fontSize: 20, fontWeight: 600 }}>Score: {score}</div>

      <div
        role="grid"
        aria-label="Candy Grid Game"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 64px)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 64px)`,
          gap: 8,
          background: '#f4f4f5',
          padding: 12,
          borderRadius: 16,
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
          const row = Math.floor(index / GRID_SIZE);
          const col = index % GRID_SIZE;
          const currentCell = { row, col };

          const isRobot = isSamePosition(robot, currentCell);
          const isCandy = isSamePosition(candy, currentCell);

          return (
            <div
              key={`${row}-${col}`}
              role="gridcell"
              style={{
                width: 64,
                height: 64,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                borderRadius: 12,
                backgroundColor: isRobot ? '#e0f2fe' : '#ffffff',
                border: isRobot ? '2px solid #38bdf8' : '1px solid #e2e8f0',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                transition: 'background-color 100ms ease',
              }}
            >
              {isRobot ? '🤖' : isCandy ? '🍬' : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

```

---

### Interview Extensions & Edge Cases

When interviewers add complexity during follow-up rounds:

- **Obstacles / Impassable Tiles**:
  Store an array of blocked coordinates `obstacles: Position[]`. In `moveRobot`, check if `nextRobot` matches any obstacle coordinate before updating; if it matches, treat it as a wall collision (no-op).

- **Multiple Candies**:
  Transform `candy` state into an array `candies: Position[]`. In collision detection, filter out the collected candy, increment score, and append a new random candy avoiding all current occupied cells (robot + remaining candies + obstacles).

- **Timer / Move Limits**:
  Add an active game status flag (`status: 'idle' | 'playing' | 'gameover'`) and a tick counter decremented via a managed timer. Ensure keyboard handlers ignore inputs once the countdown hits zero.
  [text](../../Interview/career-and-guides/1793777251895.pdf)
