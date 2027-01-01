A complete, responsive Classic Snake Game built in React with grid rendering, directional controls, self-collision and wall-collision detection, high scores, and food generation.

---

### 1. Snake Game Component (`SnakeGame.jsx`)

```js
import React, { useState, useEffect, useCallback, useRef } from "react";

const GRID_SIZE = 20; // 20x20 grid
const INITIAL_SPEED = 130; // ms per tick
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving UP initially

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem("snake_high_score") || "0", 10);
  });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Store current direction in a ref to prevent 180-degree self-turn bugs
  const dirRef = useRef(INITIAL_DIRECTION);
  dirRef.current = direction;

  // Generate food that doesn't overlap the snake body
  const generateFood = useCallback((currentSnake) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const collidesWithSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y,
      );
      if (!collidesWithSnake) break;
    }
    return newFood;
  }, []);

  // Reset Game
  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    dirRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)
      ) {
        e.preventDefault(); // Prevent page scrolling
      }

      if (e.key === " " || e.key.toLowerCase() === "p") {
        if (!isGameOver) setIsPaused((prev) => !prev);
        return;
      }

      if (isGameOver || isPaused) return;

      const current = dirRef.current;
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          if (current.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case "ArrowDown":
        case "s":
        case "S":
          if (current.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          if (current.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case "ArrowRight":
        case "d":
        case "D":
          if (current.x === 0) setDirection({ x: 1, y: 0 });
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGameOver, isPaused]);

  // Main Game Loop
  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + dirRef.current.x,
          y: head.y + dirRef.current.y,
        };

        // 1. Check Wall Collisions
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prevSnake;
        }

        // 2. Check Self Collisions
        const hitSelf = prevSnake.some(
          (seg) => seg.x === newHead.x && seg.y === newHead.y,
        );
        if (hitSelf) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // 3. Check Food Consumption
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((prev) => {
            const nextScore = prev + 10;
            if (nextScore > highScore) {
              setHighScore(nextScore);
              localStorage.setItem("snake_high_score", nextScore.toString());
            }
            return nextScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    const handleGameOver = () => {
      setIsGameOver(true);
    };

    const interval = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(interval);
  }, [food, isGameOver, isPaused, highScore, generateFood]);

  return (
    <div style={styles.container}>
      {/* Score Header */}
      <div style={styles.header}>
        <div>
          Score: <strong>{score}</strong>
        </div>
        <div>
          High Score: <strong>{highScore}</strong>
        </div>
      </div>

      {/* Board */}
      <div style={styles.boardWrapper}>
        <div style={styles.board}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
            const x = index % GRID_SIZE;
            const y = Math.floor(index / GRID_SIZE);

            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody =
              !isHead && snake.some((seg) => seg.x === x && seg.y === y);
            const isFood = food.x === x && food.y === y;

            let cellBg = "#1e293b"; // Default empty tile
            if (isHead)
              cellBg = "#22c55e"; // Bright green head
            else if (isBody)
              cellBg = "#15803d"; // Green body
            else if (isFood) cellBg = "#ef4444"; // Red food

            return (
              <div
                key={index}
                style={{
                  ...styles.cell,
                  backgroundColor: cellBg,
                  borderRadius: isFood || isHead ? "50%" : "3px",
                  boxShadow: isFood
                    ? "0 0 8px #ef4444"
                    : isHead
                      ? "0 0 6px #22c55e"
                      : "none",
                }}
              />
            );
          })}
        </div>

        {/* Overlay for Game Over / Pause */}
        {(isGameOver || isPaused) && (
          <div style={styles.overlay}>
            {isGameOver ? (
              <>
                <h2 style={{ color: "#ef4444", margin: "0 0 8px 0" }}>
                  Game Over!
                </h2>
                <p style={{ margin: "0 0 16px 0", color: "#cbd5e1" }}>
                  Final Score: {score}
                </p>
                <button onClick={resetGame} style={styles.actionBtn}>
                  Play Again
                </button>
              </>
            ) : (
              <>
                <h2 style={{ color: "#e2e8f0", margin: "0 0 8px 0" }}>
                  Paused
                </h2>
                <button
                  onClick={() => setIsPaused(false)}
                  style={styles.actionBtn}
                >
                  Resume
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* On-Screen Mobile / Arrow Controls */}
      <div style={styles.controlGrid}>
        <div />
        <button
          onClick={() =>
            dirRef.current.y === 0 && setDirection({ x: 0, y: -1 })
          }
          style={styles.dirBtn}
        >
          ▲
        </button>
        <div />

        <button
          onClick={() =>
            dirRef.current.x === 0 && setDirection({ x: -1, y: 0 })
          }
          style={styles.dirBtn}
        >
          ◀
        </button>
        <button
          onClick={() => !isGameOver && setIsPaused((prev) => !prev)}
          style={{
            ...styles.dirBtn,
            backgroundColor: "#334155",
            fontSize: "0.8rem",
          }}
        >
          {isPaused ? "▶" : "⏸"}
        </button>
        <button
          onClick={() => dirRef.current.x === 0 && setDirection({ x: 1, y: 0 })}
          style={styles.dirBtn}
        >
          ▶
        </button>

        <div />
        <button
          onClick={() => dirRef.current.y === 0 && setDirection({ x: 0, y: 1 })}
          style={styles.dirBtn}
        >
          ▼
        </button>
        <div />
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    backgroundColor: "#0f172a",
    color: "#f8fafc",
    fontFamily: "system-ui, -apple-system, sans-serif",
    userSelect: "none",
    padding: "16px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    width: "320px",
    marginBottom: "12px",
    fontSize: "1rem",
    color: "#94a3b8",
  },
  boardWrapper: {
    position: "relative",
    padding: "6px",
    backgroundColor: "#334155",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.4)",
  },
  board: {
    display: "grid",
    gridTemplateColumns: `repeat(${GRID_SIZE}, 16px)`,
    gridTemplateRows: `repeat(${GRID_SIZE}, 16px)`,
    gap: "1px",
    backgroundColor: "#0f172a",
  },
  cell: {
    width: "16px",
    height: "16px",
    transition: "background-color 0.05s ease",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(15, 23, 42, 0.85)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
  },
  actionBtn: {
    padding: "10px 20px",
    backgroundColor: "#22c55e",
    color: "#0f172a",
    border: "none",
    borderRadius: "6px",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "0.95rem",
  },
  controlGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 48px)",
    gridTemplateRows: "repeat(3, 48px)",
    gap: "8px",
    marginTop: "20px",
  },
  dirBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1e293b",
    border: "1px solid #475569",
    borderRadius: "8px",
    color: "#f8fafc",
    fontSize: "1.1rem",
    cursor: "pointer",
  },
};
```

---

### Core Mechanics

- **Direction Guarding via `useRef`:** Fast double-clicks (e.g., pressing `Right` then `Down` in the same tick) are checked against `dirRef.current` rather than stale closure state, preventing the snake from turning 180 degrees into itself.
- **Collision Math:** Boundary bounds check $0 \le x < \text{GRID\_SIZE}$ and $0 \le y < \text{GRID\_SIZE}$, and array `.some()` tracks self-intersections.
- **O(1) Tail Progression:** Instead of updating every segment manually, a new head is placed at index `0` and `.pop()` removes the tail unless food was consumed.

A real-time, 2-player multiplayer Snake game using **WebSockets (`ws`)** and a **Node.js** backend authoritative server to synchronize game states and handle collisions.

---

### 1. Backend Server (`server.js`)

Run this Node.js authoritative game loop to manage rooms, detect multi-snake collisions, and broadcast coordinates.

```bash
# Setup backend dependencies
mkdir snake-server && cd snake-server
npm init -y
npm install ws

```

```javascript
// server.js
const { WebSocketServer } = require("ws");

const wss = new WebSocketServer({ port: 8080 });
const GRID_SIZE = 25;
const TICK_RATE = 100; // ms per frame

let rooms = {}; // roomId -> roomState

function createInitialState() {
  return {
    players: {},
    food: { x: 12, y: 12 },
    isStarted: false,
  };
}

function spawnFood(players) {
  while (true) {
    const food = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    const collides = Object.values(players).some((p) =>
      p.snake.some((s) => s.x === food.x && s.y === food.y),
    );
    if (!collides) return food;
  }
}

wss.on("connection", (ws) => {
  let currentRoom = "default";
  let playerId = Math.random().toString(36).substring(2, 9);

  if (!rooms[currentRoom]) {
    rooms[currentRoom] = createInitialState();
  }

  const room = rooms[currentRoom];
  const playerCount = Object.keys(room.players).length;

  if (playerCount >= 2) {
    ws.send(JSON.stringify({ type: "ROOM_FULL" }));
    ws.close();
    return;
  }

  // Setup player coordinates
  const isPlayer1 = playerCount === 0;
  room.players[playerId] = {
    ws,
    snake: isPlayer1
      ? [
          { x: 5, y: 5 },
          { x: 5, y: 6 },
          { x: 5, y: 7 },
        ]
      : [
          { x: 19, y: 19 },
          { x: 19, y: 18 },
          { x: 19, y: 17 },
        ],
    dir: isPlayer1 ? { x: 0, y: -1 } : { x: 0, y: 1 },
    score: 0,
    alive: true,
    color: isPlayer1 ? "#3b82f6" : "#ef4444",
  };

  ws.send(JSON.stringify({ type: "INIT", playerId, gridSize: GRID_SIZE }));

  // Handle Input Commands
  ws.on("message", (data) => {
    try {
      const msg = JSON.parse(data);
      if (msg.type === "CHANGE_DIR" && room.players[playerId]?.alive) {
        const current = room.players[playerId].dir;
        // Prevent 180° turns
        if (msg.dir.x !== -current.x && msg.dir.y !== -current.y) {
          room.players[playerId].dir = msg.dir;
        }
      }
    } catch (e) {
      console.error(e);
    }
  });

  // Start loop once 2 players enter
  if (Object.keys(room.players).length === 2 && !room.isStarted) {
    room.isStarted = true;
    startGameLoop(currentRoom);
  }

  ws.on("close", () => {
    delete room.players[playerId];
    if (Object.keys(room.players).length === 0) {
      clearInterval(room.interval);
      delete rooms[currentRoom];
    }
  });
});

function startGameLoop(roomId) {
  const room = rooms[roomId];

  room.interval = setInterval(() => {
    const pKeys = Object.keys(room.players);
    if (pKeys.length < 2) return;

    // 1. Move active snakes
    pKeys.forEach((id) => {
      const p = room.players[id];
      if (!p.alive) return;

      const head = p.snake[0];
      const newHead = { x: head.x + p.dir.x, y: head.y + p.dir.y };

      // Wall bounds collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        p.alive = false;
        return;
      }

      // Self & Opponent collision
      pKeys.forEach((otherId) => {
        const otherSnake = room.players[otherId].snake;
        if (
          otherSnake.some((seg) => seg.x === newHead.x && seg.y === newHead.y)
        ) {
          p.alive = false;
        }
      });

      if (!p.alive) return;

      p.snake.unshift(newHead);

      // Food check
      if (newHead.x === room.food.x && newHead.y === room.food.y) {
        p.score += 10;
        room.food = spawnFood(room.players);
      } else {
        p.snake.pop();
      }
    });

    // 2. Broadcast State
    const snapshot = {
      type: "TICK",
      food: room.food,
      players: Object.fromEntries(
        Object.entries(room.players).map(([id, p]) => [
          id,
          { snake: p.snake, score: p.score, alive: p.alive, color: p.color },
        ]),
      ),
    };

    pKeys.forEach((id) => {
      if (room.players[id].ws.readyState === 1) {
        room.players[id].ws.send(JSON.stringify(snapshot));
      }
    });
  }, TICK_RATE);
}

console.log("Multiplayer Snake Server running on ws://localhost:8080");
```

---

### 2. React Multiplayer Client (`MultiplayerSnake.jsx`)

```js
import React, { useState, useEffect, useRef } from "react";

const SERVER_URL = "ws://localhost:8080";
const GRID_SIZE = 25;

export default function MultiplayerSnake() {
  const [playerId, setPlayerId] = useState(null);
  const [gameState, setGameState] = useState(null);
  const [status, setStatus] = useState("Connecting to server...");
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(SERVER_URL);
    wsRef.current = ws;

    ws.onopen = () => setStatus("Connected. Waiting for Player 2...");

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      if (msg.type === "INIT") {
        setPlayerId(msg.playerId);
      } else if (msg.type === "ROOM_FULL") {
        setStatus("Room is currently full. Try again later.");
      } else if (msg.type === "TICK") {
        setGameState(msg);
        setStatus("Game Live!");
      }
    };

    ws.onclose = () => setStatus("Disconnected from server.");

    const handleKeyDown = (e) => {
      if (
        ![
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "w",
          "a",
          "s",
          "d",
        ].includes(e.key)
      ) {
        return;
      }
      e.preventDefault();

      let dir = null;
      if (e.key === "ArrowUp" || e.key === "w") dir = { x: 0, y: -1 };
      if (e.key === "ArrowDown" || e.key === "s") dir = { x: 0, y: 1 };
      if (e.key === "ArrowLeft" || e.key === "a") dir = { x: -1, y: 0 };
      if (e.key === "ArrowRight" || e.key === "d") dir = { x: 1, y: 0 };

      if (dir && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: "CHANGE_DIR", dir }));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      ws.close();
    };
  }, []);

  const players = gameState?.players || {};
  const isPlaying = Object.keys(players).length === 2;

  return (
    <div style={styles.container}>
      <h2>Multiplayer Snake (Real-Time)</h2>
      <div style={styles.statusBar}>{status}</div>

      {/* Scoreboard */}
      <div style={styles.scoreRow}>
        {Object.entries(players).map(([id, p], index) => (
          <div
            key={id}
            style={{
              ...styles.scoreBadge,
              borderColor: p.color,
              color: p.color,
              fontWeight: id === playerId ? "bold" : "normal",
            }}
          >
            Player {index + 1} {id === playerId ? "(You)" : ""}: {p.score} pts
            {!p.alive && " [ELIMINATED]"}
          </div>
        ))}
      </div>

      {/* Grid Canvas */}
      <div style={styles.gridWrapper}>
        <div style={styles.board}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
            const x = index % GRID_SIZE;
            const y = Math.floor(index / GRID_SIZE);

            const isFood = gameState?.food?.x === x && gameState?.food?.y === y;
            let cellBg = "#1e293b";

            // Check snakes
            Object.values(players).forEach((p) => {
              if (p.snake.some((seg) => seg.x === x && seg.y === y)) {
                cellBg = p.color;
              }
            });

            if (isFood) cellBg = "#eab308"; // Food token

            return (
              <div
                key={index}
                style={{
                  ...styles.cell,
                  backgroundColor: cellBg,
                  borderRadius: isFood ? "50%" : "2px",
                  boxShadow: isFood ? "0 0 8px #eab308" : "none",
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "24px",
    backgroundColor: "#0f172a",
    color: "#f8fafc",
    minHeight: "100vh",
    fontFamily: "system-ui, sans-serif",
  },
  statusBar: {
    fontSize: "0.9rem",
    color: "#94a3b8",
    marginBottom: "16px",
  },
  scoreRow: {
    display: "flex",
    gap: "16px",
    marginBottom: "16px",
  },
  scoreBadge: {
    padding: "6px 14px",
    border: "2px solid",
    borderRadius: "8px",
    backgroundColor: "#1e293b",
    fontSize: "0.85rem",
  },
  gridWrapper: {
    padding: "8px",
    backgroundColor: "#334155",
    borderRadius: "12px",
  },
  board: {
    display: "grid",
    gridTemplateColumns: `repeat(${GRID_SIZE}, 14px)`,
    gridTemplateRows: `repeat(${GRID_SIZE}, 14px)`,
    gap: "1px",
    backgroundColor: "#0f172a",
  },
  cell: {
    width: "14px",
    height: "14px",
  },
};
```

---

### Core Mechanics

- **Server Authoritative Architecture:** Game logic (movement ticks, collision checks, score increments) lives exclusively on the Node backend. Clients act solely as input controllers and render viewports.
- **Synchronous Frame Broadcasts:** The server loops at $100\text{ms}$ ticks, sending full synchronized coordinate frames over WebSocket payloads (`TICK`), preventing player de-sync.
- **Mutual Head-to-Body Collision:** Player 1 dies if their head touches any segment of Player 2's body, and vice versa.

---

# **Classic Snake Game in React – Senior Developer Code Review**

Your notes cover two useful implementations:

1. **Single-player Snake:** React manages the game state, movement, collision detection, scoring, and controls.
2. **Multiplayer Snake:** A Node.js WebSocket server manages game logic, while React clients receive game-state updates.

The overall architecture is a good learning project. However, there are several important bugs and scalability concerns that a senior React developer should identify.

I'll review the single-player implementation first, then the multiplayer architecture.

## **1. Single-player Snake: What is good?**

| Feature                   | Assessment                       |
| ------------------------- | -------------------------------- |
| Grid-based rendering      | Good                             |
| `useState` for game state | Appropriate                      |
| `useRef` for direction    | Useful                           |
| Functional state updates  | Correct approach                 |
| Food generation           | Avoids existing snake segments   |
| Wall collision            | Correct                          |
| Self-collision            | Needs a tail-movement correction |
| Timer cleanup             | Good                             |
| Keyboard controls         | Needs input queue improvement    |
| High-score persistence    | Needs error handling             |

## **2. Critical bugs and improvements**

### **A. Self-collision incorrectly detects the moving tail**

Your current implementation:

```javascript
const hitSelf = prevSnake.some(
  (seg) => seg.x === newHead.x && seg.y === newHead.y,
);
```

There is an important edge case.

Suppose the snake moves into the cell currently occupied by its tail, and it is not eating food.

The tail will move away during this tick, so entering that cell should be allowed.

Your current code checks collision before removing the tail, incorrectly treating this as a collision.

**Improved implementation:**

```javascript
const willEat = newHead.x === food.x && newHead.y === food.y;

const bodyToCheck = willEat ? prevSnake : prevSnake.slice(0, -1);

const hitSelf = bodyToCheck.some(
  (segment) => segment.x === newHead.x && segment.y === newHead.y,
);
```

Why?

- If food is eaten, the tail stays, so every segment is checked.
- If food is not eaten, the tail moves, so the last segment is excluded.

This is a good senior-level edge case.

### **B. Direction handling has a race condition**

Your implementation:

```javascript
const dirRef = useRef(INITIAL_DIRECTION);

dirRef.current = direction;
```

The issue is that `dirRef.current` is synchronized during rendering.

If a user presses two direction keys quickly before React commits the next render, both inputs may be checked against the same old direction.

A more reliable approach is to update the ref synchronously when accepting an input:

```javascript
const directionRef = useRef(INITIAL_DIRECTION);

const changeDirection = (nextDirection) => {
  const current = directionRef.current;

  const isReverse =
    nextDirection.x === -current.x && nextDirection.y === -current.y;

  if (isReverse) return;

  directionRef.current = nextDirection;
  setDirection(nextDirection);
};
```

This handles the immediate direction check better.

For a more advanced implementation, maintain an input queue so the game loop consumes at most one valid direction change per tick.

### **C. Food generation can enter an infinite loop**

Your implementation:

```javascript
while (true) {
  // Generate random food
}
```

What happens if the snake occupies every cell?

There is no available food position, so this loop never finishes.

Use a bounded strategy:

```javascript
function generateFood(currentSnake) {
  const occupied = new Set(
    currentSnake.map((segment) => `${segment.x},${segment.y}`),
  );

  const available = [];

  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!occupied.has(`${x},${y}`)) {
        available.push({ x, y });
      }
    }
  }

  if (available.length === 0) {
    return null;
  }

  return available[Math.floor(Math.random() * available.length)];
}
```

Now the game can detect a win when the board is completely filled.

### **D. Side effects inside a state updater**

Your current implementation calls:

```javascript
setSnake(prevSnake => {
  // ...
  setScore(...);
  setFood(...);
  return newSnake;
});
```

This is a design problem.

A React state updater should be pure. It may be evaluated more than once in development Strict Mode to detect impure behavior.

Calling other setters and performing side effects inside it can lead to confusing behavior.

**Better architecture:** Calculate the next game state in a pure function, then update the game state once.

For example:

```javascript
function calculateNextState(gameState) {
  const { snake, direction, food, score } = gameState;

  // Calculate next head.
  // Check wall and self collisions.
  // Check food consumption.
  // Calculate next snake and score.

  return {
    ...gameState,
    // updated values
  };
}
```

For a game with multiple related state values, `useReducer` is a particularly good choice.

### **E. The game interval restarts more often than necessary**

Your effect depends on:

```javascript
[food, isGameOver, isPaused, highScore, generateFood];
```

Every time the snake eats food or the high score changes, React cleans up and recreates the interval.

This isn't necessarily incorrect, but it makes the game loop harder to reason about and can introduce inconsistent tick timing.

For a more stable game loop:

- Keep the interval lifecycle separate from changing game data.
- Keep the latest game state in a ref, or use a reducer-driven tick.
- Use a fixed scheduling strategy.
- Clean up the timer when paused, game over, or unmounted.

For a simple game, a reducer is a clean option:

```javascript
const initialState = {
  snake: INITIAL_SNAKE,
  direction: INITIAL_DIRECTION,
  food: { x: 5, y: 5 },
  score: 0,
  status: "playing",
};

function gameReducer(state, action) {
  switch (action.type) {
    case "TICK":
      return calculateNextState(state);

    case "PAUSE":
      return { ...state, status: "paused" };

    case "RESUME":
      return { ...state, status: "playing" };

    case "RESET":
      return createInitialGameState();

    default:
      return state;
  }
}
```

The `calculateNextState` and `createInitialGameState` functions should be pure, with random food positions supplied through an action or generated outside the reducer.

### **F. High-score storage needs defensive handling**

Your code:

```javascript
localStorage.getItem("snake_high_score");
```

Works in a normal browser environment, but can fail when storage is unavailable or access is restricted. It also makes the component unsuitable for some server-rendered environments if accessed during initialization.

A safer helper:

```javascript
function readHighScore() {
  try {
    return Number(localStorage.getItem("snake_high_score")) || 0;
  } catch {
    return 0;
  }
}
```

For SSR, initialize browser-only storage after mounting or use a hydration-safe persistence strategy.

## **3. Multiplayer Snake: Architecture review**

## **Recommended architecture**

**Player 1 – React client**

Keyboard input and game rendering

WebSocket connection

**Node.js authoritative game server**

Room management · Input validation · Game ticks · Collision detection · Scoring

WebSocket connection

**Player 2 – React client**

Keyboard input and game rendering

Your architectural decision is correct: the server should be authoritative.

The browser should send player inputs, not decide whether a player has collided, scored, or won.

However, the supplied multiplayer code has several critical issues.

## **4. Critical multiplayer bugs**

### **A. All players join the same room**

Currently:

```javascript
let currentRoom = "default";
```

This means every connection attempts to join the same room.

A production implementation should support room IDs:

```plaintext
/ws?roomId=ROOM123
/ws?roomId=ROOM456
```

The server should validate the room ID and manage each room independently.

### **B. Room does not restart after a player disconnects**

Your close handler deletes the player:

```javascript
ws.on("close", () => {
  delete room.players[playerId];
});
```

But it doesn't reset:

```javascript
room.isStarted;
```

Consequently, if one player disconnects, a replacement player can join, but the game may never start again because `isStarted` remains `true`.

A better disconnect handler should:

1. Mark the room as stopped.
2. Clear the game interval.
3. Notify the remaining player.
4. Decide whether the remaining player waits or the room is deleted.
5. Reset the room before accepting another match.

For example:

```javascript
function stopRoom(room) {
  if (room.interval) {
    clearInterval(room.interval);
    room.interval = null;
  }

  room.isStarted = false;
}
```

The full room lifecycle should be managed centrally rather than independently in several connection handlers.

### **C. Direction validation is insufficient**

Your current validation:

```javascript
if (msg.dir.x !== -current.x && msg.dir.y !== -current.y) {
  room.players[playerId].dir = msg.dir;
}
```

This checks reversal, but it does not validate that the incoming direction is actually one of the four permitted directions.

A client could send:

```javascript
{
  x: 5,
  y: 5
}
```

The server must validate input before accepting it.

```javascript
function isValidDirection(dir) {
  return (
    dir &&
    ((dir.x === 0 && dir.y === -1) ||
      (dir.x === 0 && dir.y === 1) ||
      (dir.x === -1 && dir.y === 0) ||
      (dir.x === 1 && dir.y === 0))
  );
}

function canChangeDirection(current, next) {
  return (
    isValidDirection(next) && !(next.x === -current.x && next.y === -current.y)
  );
}
```

Then:

```javascript
if (msg.type === "CHANGE_DIR") {
  const player = room.players[playerId];

  if (player?.alive && canChangeDirection(player.dir, msg.dir)) {
    player.dir = msg.dir;
  }
}
```

For a production game, also validate message size, message frequency, room membership, and connection identity.

### **D. Multiplayer collision detection is order-dependent**

This is one of the most important problems in your server.

Your code updates Player 1 and then Player 2 sequentially.

```javascript
pKeys.forEach((id) => {
  // Move snake
});
```

Player 2 may be checked against Player 1's already-updated position, while Player 1 was checked against Player 2's old position.

This creates asymmetric collision results.

**Better approach:**

Use a two-phase tick:

1. Calculate proposed next heads for every player.
2. Evaluate collisions using a consistent snapshot of the previous state and all proposed movements.
3. Resolve head-on collisions, body collisions, and tail movement.
4. Apply all movements together.
5. Update food and scores.
6. Broadcast the new snapshot.

Conceptually:

```javascript
function processGameTick(room) {
  const proposedMoves = calculateProposedMoves(room);

  const collisionResults = detectAllCollisions(room, proposedMoves);

  applyGameTick(room, proposedMoves, collisionResults);

  broadcastGameState(room);
}
```

This is much more reliable than mutating each snake while checking the next player.

The collision rules should explicitly define:

- Head-to-head collision.
- Head-to-body collision.
- Two heads swapping positions.
- Moving into a tail cell that is vacated on the same tick.
- Simultaneous food consumption.
- Multiple players reaching the same food.

### **E. Food generation can also get stuck on the server**

Your server uses:

```javascript
while (true) {
  // Generate random food
}
```

This has the same full-board problem as the single-player implementation.

Use a bounded available-cell search and handle the case where no cells remain:

```javascript
function spawnFood(players) {
  const occupied = new Set();

  for (const player of Object.values(players)) {
    for (const segment of player.snake) {
      occupied.add(`${segment.x},${segment.y}`);
    }
  }

  const available = [];

  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!occupied.has(`${x},${y}`)) {
        available.push({ x, y });
      }
    }
  }

  if (available.length === 0) {
    return null; // Server should end the game as a draw/win.
  }

  return available[Math.floor(Math.random() * available.length)];
}
```

This example assumes the food must not overlap any player's snake.

### **F. The client renders the entire grid on every update**

Your multiplayer board contains:

```javascript
Array.from({
  length: GRID_SIZE * GRID_SIZE,
});
```

For a 25 × 25 board, that is 625 cells.

Every server tick updates `gameState`, causing the board to render again.

For this small board, it may be acceptable. But the rendering work can grow quickly with larger grids and more players.

A better approach is to build an occupancy map once per render:

```javascript
const occupiedCells = useMemo(() => {
  const cells = new Map();

  Object.values(players).forEach((player) => {
    player.snake.forEach((segment, index) => {
      const key = `${segment.x},${segment.y}`;

      cells.set(key, {
        color: player.color,
        isHead: index === 0,
      });
    });
  });

  return cells;
}, [players]);
```

Then each grid cell performs a constant-time lookup:

```javascript
const key = `${x},${y}`;
const snakeCell = occupiedCells.get(key);

const backgroundColor = isFood
  ? "#eab308"
  : snakeCell
    ? snakeCell.color
    : "#1e293b";
```

For substantially larger boards or high-frequency rendering, consider Canvas rather than hundreds or thousands of DOM elements.

### **G. Client connection handling needs improvement**

Your client handles `onopen`, `onmessage`, and `onclose`, but production code should also consider:

- `onerror` handling.
- Invalid JSON messages.
- Unexpected server messages.
- Reconnection with backoff.
- Rejoining a room after reconnect.
- Reconciliation with an authoritative snapshot.
- Avoiding duplicate connections.
- Handling a full or unavailable room.

Also, don't assume reconnecting a WebSocket automatically restores the player's game session. The server needs a session or reconnection strategy.

## **5. Server-authoritative game: important production considerations**

| Concern             | Recommended approach                           |
| ------------------- | ---------------------------------------------- |
| Player identity     | Server-issued ID tied to a session             |
| Room management     | Independent room state and lifecycle           |
| Game movement       | Server-controlled fixed ticks                  |
| Direction changes   | Validate input and prevent reversal            |
| Collision detection | Calculate all movements before applying them   |
| Disconnect          | Stop, pause, or resolve the match              |
| Reconnection        | Reauthenticate and restore player session      |
| Food generation     | Bounded available-cell search                  |
| Message validation  | Validate message type and payload schema       |
| Abuse prevention    | Rate-limit input messages                      |
| Network failures    | Snapshot reconciliation and reconnect handling |
| Game completion     | Server-authoritative result                    |

### **A note about the 100 ms game loop**

Your server uses:

```javascript
const TICK_RATE = 100;
```

That targets 10 game updates per second.

It is reasonable for a basic Snake game, but `setInterval` is not a real-time guarantee. Node.js can run a tick late when the event loop is busy.

For a more robust server:

- Track the intended tick time.
- Measure actual tick delay.
- Avoid allowing delayed ticks to produce unlimited catch-up work.
- Keep game simulation independent of WebSocket broadcasting.
- Monitor event-loop delay and outbound message queues.

You can also separate simulation frequency from broadcast frequency. The server can simulate at one rate and send snapshots at another.

## **6. Suggested React project structure**

For a larger implementation, I would organize it like this:

```plaintext
snake-game/
│
├── client/
│   └── src/
│       ├── components/
│       │   ├── GameBoard.jsx
│       │   ├── GameControls.jsx
│       │   ├── ScoreBoard.jsx
│       │   ├── GameOverlay.jsx
│       │   └── PlayerStatus.jsx
│       │
│       ├── hooks/
│       │   ├── useSnakeGame.js
│       │   ├── useGameKeyboard.js
│       │   └── useWebSocket.js
│       │
│       ├── game/
│       │   ├── gameReducer.js
│       │   ├── gameEngine.js
│       │   ├── collision.js
│       │   └── food.js
│       │
│       └── MultiplayerSnake.jsx
│
└── server/
    ├── server.js
    ├── rooms/
    │   ├── roomManager.js
    │   └── room.js
    ├── game/
    │   ├── gameLoop.js
    │   ├── collision.js
    │   └── movement.js
    └── websocket/
        ├── messageHandler.js
        └── validation.js
```

The main architectural principle is to separate the game engine from React rendering and WebSocket communication.

## **7. Senior-level interview scenarios**

These are the questions I would prepare after implementing this project.

| #   | Scenario                                               | What the interviewer expects                        |
| --- | ------------------------------------------------------ | --------------------------------------------------- |
| 1   | Two players move into the same cell simultaneously.    | Deterministic collision resolution                  |
| 2   | Player disconnects for five seconds and reconnects.    | Session restoration and state reconciliation        |
| 3   | A client sends 100 direction messages per second.      | Input rate limiting and tick-based input processing |
| 4   | Server sends duplicate game-state messages.            | Sequence numbers and stale snapshot rejection       |
| 5   | Food spawns inside a snake.                            | Occupancy tracking                                  |
| 6   | Two players eat the same food simultaneously.          | Atomic server-side food consumption                 |
| 7   | Server event loop becomes delayed.                     | Tick scheduling and monitoring                      |
| 8   | A player changes direction twice before the next tick. | Input queue and direction validation                |
| 9   | Board size increases to 200 × 200.                     | Canvas rendering and efficient collision lookup     |
| 10  | React component unmounts while WebSocket is connected. | Connection cleanup                                  |
| 11  | Server restarts during an active match.                | Match recovery or explicit termination              |
| 12  | Two rooms run simultaneously.                          | Room isolation and independent game loops           |

## **8. Additional questions about React concepts**

| Interview question                        | React concept                             |
| ----------------------------------------- | ----------------------------------------- |
| Why use `useRef` for direction?           | Mutable values without triggering renders |
| Why use `useReducer` for game state?      | Coordinated state transitions             |
| Why use functional state updates?         | Avoid stale state                         |
| Why use `useCallback` for event handlers? | Stable function identity when needed      |
| Why clean up `setInterval`?               | Effect lifecycle and resource cleanup     |
| Why use `useMemo` for occupancy maps?     | Avoid repeated derived calculations       |
| Why use Canvas instead of DOM?            | High-frequency rendering                  |
| Why use WebSockets instead of polling?    | Persistent, bidirectional communication   |
| Why keep game logic on the server?        | Authoritative state and fairness          |
| Why use sequence numbers?                 | Detect stale or missing updates           |

## **9. Interview-ready explanation**

If an interviewer asks you to design a Snake game in React, you can explain it like this:

"I would separate the game engine from the React UI. For a single-player game, I would use `useReducer` to manage the snake, direction, food, score, and game status. A timer would dispatch game ticks, and pure functions would calculate movement and collision detection.

For multiplayer, I would introduce a Node.js WebSocket server as the authoritative source of truth. Clients would send direction commands, while the server would validate inputs, calculate movement, resolve collisions, update scores, and broadcast snapshots.

For performance, I would minimize unnecessary calculations, use an occupancy map for collision checks, and consider Canvas for larger boards. I would also handle reconnection, duplicate messages, room isolation, and cleanup."

**Most important senior-level lesson:** A working Snake game is primarily a game-state problem, not just a React rendering problem. Correct state transitions, deterministic collision resolution, network reliability, and clean separation of responsibilities matter more than the number of React hooks used.
