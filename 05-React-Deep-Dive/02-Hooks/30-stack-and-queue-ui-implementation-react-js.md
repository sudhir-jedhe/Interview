An interactive visualizer comparing **Stack (LIFO — Last In, First Out)** and **Queue (FIFO — First In, First Out)** side-by-side with animated insertion/removal, fixed capacity limits, and operation trackers.

### 1. Data Structures Visualizer (`DataStructures.jsx`)

```js
import React, { useState } from "react";

const MAX_CAPACITY = 6;

export default function StackAndQueue() {
  const [stack, setStack] = useState(["Item 1", "Item 2", "Item 3"]);
  const [queue, setQueue] = useState(["Item A", "Item B", "Item C"]);
  const [stackInput, setStackInput] = useState("");
  const [queueInput, setQueueInput] = useState("");
  const [log, setLog] = useState("Initialized data structures.");

  // --- Stack Operations (LIFO) ---
  const handlePush = () => {
    if (!stackInput.trim()) return;
    if (stack.length >= MAX_CAPACITY) {
      setLog("Stack Overflow! Maximum capacity reached.");
      return;
    }
    setStack((prev) => [...prev, stackInput.trim()]);
    setLog(`Stack: Pushed "${stackInput.trim()}" to top.`);
    setStackInput("");
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setLog("Stack Underflow! Stack is empty.");
      return;
    }
    const popped = stack[stack.length - 1];
    setStack((prev) => prev.slice(0, -1));
    setLog(`Stack: Popped "${popped}" from top.`);
  };

  const handleStackPeek = () => {
    if (stack.length === 0) return setLog("Stack is empty.");
    setLog(`Stack Peek (Top): "${stack[stack.length - 1]}"`);
  };

  // --- Queue Operations (FIFO) ---
  const handleEnqueue = () => {
    if (!queueInput.trim()) return;
    if (queue.length >= MAX_CAPACITY) {
      setLog("Queue Overflow! Maximum capacity reached.");
      return;
    }
    setQueue((prev) => [...prev, queueInput.trim()]);
    setLog(`Queue: Enqueued "${queueInput.trim()}" at rear.`);
    setQueueInput("");
  };

  const handleDequeue = () => {
    if (queue.length === 0) {
      setLog("Queue Underflow! Queue is empty.");
      return;
    }
    const dequeued = queue[0];
    setQueue((prev) => prev.slice(1));
    setLog(`Queue: Dequeued "${dequeued}" from front.`);
  };

  const handleQueuePeek = () => {
    if (queue.length === 0) return setLog("Queue is empty.");
    setLog(`Queue Peek (Front): "${queue[0]}"`);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={{ margin: 0 }}>Stack & Queue UI Visualizer</h2>
        <div style={styles.logBox}>
          <strong>Status:</strong> {log}
        </div>
      </header>

      <div style={styles.grid}>
        {/* STACK PANEL */}
        <section style={styles.card}>
          <div style={styles.structureHeader}>
            <h3>Stack (LIFO)</h3>
            <span style={styles.subtext}>Last In, First Out</span>
          </div>

          <div style={styles.controls}>
            <input
              type="text"
              placeholder="Value..."
              value={stackInput}
              onChange={(e) => setStackInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePush()}
              style={styles.input}
            />
            <div style={styles.btnGroup}>
              <button onClick={handlePush} style={styles.btnPrimary}>
                Push
              </button>
              <button onClick={handlePop} style={styles.btnDanger}>
                Pop
              </button>
              <button onClick={handleStackPeek} style={styles.btnSecondary}>
                Peek
              </button>
            </div>
          </div>

          {/* Vertical Stack Visual Container */}
          <div style={styles.stackVisual}>
            <div style={styles.stackTopMarker}>TOP ⬇</div>
            <div style={styles.stackContainer}>
              {stack.length === 0 ? (
                <div style={styles.emptyNotice}>Stack is Empty</div>
              ) : (
                [...stack].reverse().map((item, index) => {
                  const originalIndex = stack.length - 1 - index;
                  const isTop = index === 0;
                  return (
                    <div
                      key={originalIndex}
                      style={{
                        ...styles.element,
                        ...styles.stackElement,
                        backgroundColor: isTop ? "#2563eb" : "#3b82f6",
                        border: isTop ? "2px solid #60a5fa" : "none",
                      }}
                    >
                      <span>{item}</span>
                      <small style={styles.indexTag}>[{originalIndex}]</small>
                    </div>
                  );
                })
              )}
            </div>
            <div style={styles.stackBaseMarker}>STACK BASE</div>
          </div>
        </section>

        {/* QUEUE PANEL */}
        <section style={styles.card}>
          <div style={styles.structureHeader}>
            <h3>Queue (FIFO)</h3>
            <span style={styles.subtext}>First In, First Out</span>
          </div>

          <div style={styles.controls}>
            <input
              type="text"
              placeholder="Value..."
              value={queueInput}
              onChange={(e) => setQueueInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleEnqueue()}
              style={styles.input}
            />
            <div style={styles.btnGroup}>
              <button onClick={handleEnqueue} style={styles.btnPrimary}>
                Enqueue
              </button>
              <button onClick={handleDequeue} style={styles.btnDanger}>
                Dequeue
              </button>
              <button onClick={handleQueuePeek} style={styles.btnSecondary}>
                Peek
              </button>
            </div>
          </div>

          {/* Horizontal Queue Visual Container */}
          <div style={styles.queueVisualWrapper}>
            <div style={styles.queueMarkers}>
              <span>⬅ FRONT (Exit)</span>
              <span>REAR (Entry) ⬅</span>
            </div>
            <div style={styles.queueContainer}>
              {queue.length === 0 ? (
                <div style={styles.emptyNotice}>Queue is Empty</div>
              ) : (
                queue.map((item, index) => {
                  const isFront = index === 0;
                  return (
                    <div
                      key={index}
                      style={{
                        ...styles.element,
                        ...styles.queueElement,
                        backgroundColor: isFront ? "#059669" : "#10b981",
                        border: isFront ? "2px solid #34d399" : "none",
                      }}
                    >
                      <span>{item}</span>
                      <small style={styles.indexTag}>[{index}]</small>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "960px",
    margin: "30px auto",
    padding: "0 16px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    color: "#0f172a",
  },
  header: {
    textAlign: "center",
    marginBottom: "28px",
  },
  logBox: {
    marginTop: "12px",
    padding: "10px 16px",
    backgroundColor: "#f1f5f9",
    borderRadius: "8px",
    fontSize: "0.9rem",
    border: "1px solid #cbd5e1",
    color: "#334155",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "24px",
    alignItems: "start",
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
  },
  structureHeader: {
    borderBottom: "1px solid #f1f5f9",
    paddingBottom: "12px",
    marginBottom: "16px",
  },
  subtext: {
    fontSize: "0.8rem",
    color: "#64748b",
    fontWeight: "500",
  },
  controls: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "8px 12px",
    fontSize: "0.9rem",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    outline: "none",
  },
  btnGroup: {
    display: "flex",
    gap: "8px",
  },
  btnPrimary: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
  btnDanger: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#ef4444",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
  btnSecondary: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    backgroundColor: "#f8fafc",
    color: "#334155",
    fontWeight: "600",
    cursor: "pointer",
  },
  stackVisual: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
  },
  stackTopMarker: {
    fontSize: "0.75rem",
    fontWeight: "700",
    color: "#2563eb",
  },
  stackContainer: {
    width: "100%",
    minHeight: "260px",
    borderLeft: "4px solid #475569",
    borderRight: "4px solid #475569",
    borderBottom: "4px solid #475569",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    padding: "8px",
    gap: "6px",
    borderRadius: "0 0 6px 6px",
    backgroundColor: "#f8fafc",
  },
  stackBaseMarker: {
    fontSize: "0.7rem",
    color: "#94a3b8",
    fontWeight: "600",
  },
  queueVisualWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginTop: "16px",
  },
  queueMarkers: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "0.75rem",
    fontWeight: "700",
    color: "#059669",
  },
  queueContainer: {
    minHeight: "90px",
    borderTop: "4px dashed #475569",
    borderBottom: "4px dashed #475569",
    display: "flex",
    alignItems: "center",
    padding: "12px 8px",
    gap: "8px",
    backgroundColor: "#f8fafc",
    overflowX: "auto",
  },
  element: {
    color: "#ffffff",
    padding: "10px",
    borderRadius: "6px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontWeight: "500",
    fontSize: "0.85rem",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  stackElement: {
    width: "100%",
    boxSizing: "border-box",
  },
  queueElement: {
    minWidth: "90px",
    height: "45px",
    flexDirection: "column",
    justifyContent: "center",
    gap: "2px",
    flexShrink: 0,
  },
  indexTag: {
    fontSize: "0.7rem",
    opacity: 0.8,
  },
  emptyNotice: {
    margin: "auto",
    color: "#94a3b8",
    fontSize: "0.85rem",
    fontStyle: "italic",
  },
};
```

---

### Key Structural Concepts

- **Stack Orientation (LIFO):** Displayed vertically with open-top borders. Pushing appends to the array end, and `.reverse()` is rendered top-to-bottom so the most recent item is always visually at the **TOP**.
- **Queue Orientation (FIFO):** Displayed horizontally with dashed pipeline borders. Items enter from the **REAR** (array `.push`) and exit from the **FRONT** (array `[0]` via `.slice(1)`).
- **Bound Protection:** Built-in safeguards check against both **Overflow** (`MAX_CAPACITY = 6`) and **Underflow** (`length === 0`).

---

Your implementation is a good practical example of using **Stack (LIFO) and Queue (FIFO) with React state management**.

For a senior React developer interview, let's understand the data structures, how your code works, time complexity, potential improvements, and real-world applications.

# **1. Stack vs Queue**

**Stack – LIFO**

Last In, First Out

**Item 3 – TOP**

Item 2

Item 1 – BASE

Push and Pop happen at the top.

**Queue – FIFO**

First In, First Out

**A**

B

C

**FRONT ←**

**→ REAR**

Enqueue at rear; dequeue at front.

| Operation | Stack    | Queue      |
| --------- | -------- | ---------- |
| Insert    | Push     | Enqueue    |
| Remove    | Pop      | Dequeue    |
| Inspect   | Peek top | Peek front |
| Rule      | LIFO     | FIFO       |

# **2. Interactive Stack and Queue Visualizer**

Try the operations below. Both structures have a maximum capacity of six elements.

**Data Structures Playground**

Capacity: 6

OPERATION STATUS

Data structures initialized.

**Stack**

LIFO

3 / 6 elements

**TOP ↓**

Item 3

[2]

Item 2

[1]

Item 1

[0]

PushPopPeek

**Queue**

FIFO

3 / 6 elements

**FRONT**

**REAR**

Item A

[0]

Item B

[1]

Item C

[2]

EnqueueDequeuePeek

**Reset structures**

Reset

# **3. Understand your React implementation**

### **Stack operations**

**Push – Insert an element at the top**

```javascript
const handlePush = () => {
  if (!stackInput.trim()) return;

  if (stack.length >= MAX_CAPACITY) {
    setLog("Stack Overflow!");
    return;
  }

  setStack((prev) => [...prev, stackInput.trim()]);
};
```

Why use `[...prev, newItem]`?

Because React state should be updated immutably. It creates a new array instead of modifying the existing state array.

**Pop – Remove the top element**

```javascript
const handlePop = () => {
  if (stack.length === 0) {
    setLog("Stack Underflow!");
    return;
  }

  setStack((prev) => prev.slice(0, -1));
};
```

`slice(0, -1)` returns a new array without its last element.

**Peek – Read the top element without removing it**

```javascript
const handlePeek = () => {
  if (stack.length === 0) return;

  const topElement = stack[stack.length - 1];

  setLog(`Top element: ${topElement}`);
};
```

### **Queue operations**

**Enqueue – Insert at the rear**

```javascript
const handleEnqueue = () => {
  if (!queueInput.trim()) return;

  if (queue.length >= MAX_CAPACITY) {
    setLog("Queue Overflow!");
    return;
  }

  setQueue((prev) => [...prev, queueInput.trim()]);
};
```

**Dequeue – Remove from the front**

```javascript
const handleDequeue = () => {
  if (queue.length === 0) {
    setLog("Queue Underflow!");
    return;
  }

  setQueue((prev) => prev.slice(1));
};
```

**Peek – Read the front element**

```javascript
const handlePeek = () => {
  if (queue.length === 0) return;

  const frontElement = queue[0];

  setLog(`Front element: ${frontElement}`);
};
```

# **4. Time complexity – Important interview topic**

Your implementation uses JavaScript arrays.

| Operation                | Stack          | Queue          |
| ------------------------ | -------------- | -------------- |
| Push / Enqueue           | O(1) amortized | O(1) amortized |
| Pop                      | O(1)           | —              |
| Dequeue using `slice(1)` | —              | O(n)           |
| Peek                     | O(1)           | O(1)           |
| Length                   | O(1)           | O(1)           |

**Important senior-level observation:**

Your queue's `slice(1)` creates a new array and copies the remaining elements. Therefore, dequeue is O(n), not O(1).

For a small visualizer with capacity six, this is perfectly acceptable. For a production queue processing many elements, consider a head index or a circular buffer.

# **5. Improve queue performance with a circular buffer**

A circular buffer reuses a fixed-size array rather than shifting all remaining elements after every dequeue.

Conceptually:

**Circular queue – six slots**

**A**

0

**B**

1

**C**

2

**D**

3

**E**

4

**F**

5

FRONT → 0

REAR → 5

After removing A, the next front becomes index 1. The freed slot can be reused when the rear wraps around.

Core index calculation:

```javascript
const nextIndex = (currentIndex + 1) % capacity;
```

This allows the queue to wrap around to the beginning of the array.

# **6. Real-world applications**

| Data structure | Real-world use case       |
| -------------- | ------------------------- |
| Stack          | Browser back navigation   |
| Stack          | Undo/redo functionality   |
| Stack          | Function call management  |
| Stack          | Expression evaluation     |
| Queue          | Customer service requests |
| Queue          | Background job processing |
| Queue          | Print job scheduling      |
| Queue          | Message processing        |

**Banking application examples:**

- Stack: Undoing changes in a multi-step transaction form.
- Queue: Processing payment requests in the order they are accepted, subject to the system's business rules.

# **7. Improvements I would make to your code**

Your implementation is good for learning. For production-quality code, I would consider:

1. **Use unique IDs:** Instead of array indexes as React keys, assign each item a unique ID.
2. **Use **`useReducer`**:** Stack and queue operations can be managed through explicit actions such as `PUSH`, `POP`, `ENQUEUE`, and `DEQUEUE`.
3. **Separate components:** Create `StackPanel`, `QueuePanel`, and `OperationLog`.
4. **Add accessible labels:** Inputs and buttons should have descriptive labels.
5. **Add operation history:** Maintain a list of previous operations rather than only the latest message.
6. **Use CSS transitions:** Animate insertion and removal without making the data structure logic dependent on animation.
7. **Consider a circular buffer:** If queue operations need to scale beyond a small fixed capacity.

## **8. Senior React interview questions**

Q1. Why do we use the functional state updater in push and pop operations?Q2. Why should we not use stack.push() directly on React state?Q3. Why is queue dequeue O(n) in your implementation?Q4. How would you implement undo and redo functionality using a stack?Q5. Can you implement a queue using two stacks?Q6. Why might useReducer be better than multiple useState calls here?Q7. How would you animate push and pop without affecting React state correctness?Q8. How would you prevent duplicate React keys?

**Final interview takeaway:** Your React implementation demonstrates state management, immutable updates, event handling, conditional rendering, and array operations. The most important senior-level discussion points are the queue's O(n) dequeue complexity, circular buffers, stable keys, and when to use `useReducer` instead of multiple `useState` calls.

# **Senior React interview answers: Stack and Queue**

## **Q1. Why do we use the functional state updater in push and pop operations?**

Because React state updates may be **batched or scheduled**, and the value captured by the current render can become stale.

The functional updater receives the latest pending state.

```javascript
// Safer approach
setStack((prevStack) => [...prevStack, newItem]);

// Pop
setStack((prevStack) => prevStack.slice(0, -1));
```

Consider two push operations triggered before React renders:

```javascript
setStack([...stack, "A"]);
setStack([...stack, "B"]);
```

Both may use the same old `stack` value, so one update can overwrite the other.

Using functional updates:

```javascript
setStack((prev) => [...prev, "A"]);
setStack((prev) => [...prev, "B"]);
```

React applies each update to the result of the previous one.

**Interview point:** Use functional updates whenever the next state depends on the previous state.

## **Q2. Why should we not use **`stack.push()`** directly on React state?**

Because `push()` **mutates the existing array** and returns the new length. React state should be treated as immutable.

Incorrect:

```javascript
stack.push(newItem);
setStack(stack);
```

Problems:

- The original state array is modified.
- The same array reference is passed back.
- React may skip rendering because the reference has not changed.
- Previous state snapshots are no longer reliable.

Correct:

```javascript
setStack((prev) => [...prev, newItem]);
```

For removing the top item:

```javascript
setStack((prev) => prev.slice(0, -1));
```

**Interview point:** Create a new array or object instead of mutating existing state.

## **Q3. Why is queue dequeue O(n) in your implementation?**

In the implementation, dequeue uses:

```javascript
setQueue((prev) => prev.slice(1));
```

`slice(1)` creates a new array containing all remaining elements. If the queue contains `n` elements, approximately `n - 1` elements must be copied.

Therefore:

- Enqueue with `[...queue, item]`: O(n) because it copies the existing elements.
- Dequeue with `slice(1)`: O(n).
- Peek with `queue[0]`: O(1).

O(1)

O(log n)

O(n)

O(n log n)

O(n²)

O(2ⁿ)

10203040506050100150200Input size nGrowth

\\(O(1):\\;\text{1},\quad O(\log_2 n):\\;\text{4}\\)

\\(O(n):\\;\text{16},\quad O(n\log_2 n):\\;\text{64}\\)

\\(O(n^2):\\;\text{256},\quad O(2^n):\\;\text{65,536}\\)

View

\\(\text{All curves}\\)\\(O(1)\\)\\(O(\log_2 n)\\)\\(O(n)\\)\\(O(n\log_2 n)\\)\\(O(n^2)\\)\\(O(2^n)\\)

\\(n\\)

48163264

Give feedback

For a small visualizer, this is perfectly acceptable. For a high-volume queue, use a **circular buffer** or a queue implementation with front and rear pointers to achieve O(1) enqueue and dequeue.

## **Q4. How would you implement undo and redo functionality using a stack?**

Use two stacks:

- **Undo stack:** stores previous states.
- **Redo stack:** stores states that were undone.

Example:

```javascript
const [state, setState] = useState({
  past: [],
  present: "",
  future: [],
});

function updateValue(newValue) {
  setState((prev) => ({
    past: [...prev.past, prev.present],
    present: newValue,
    future: [],
  }));
}

function undo() {
  setState((prev) => {
    if (prev.past.length === 0) return prev;

    const previous = prev.past[prev.past.length - 1];

    return {
      past: prev.past.slice(0, -1),
      present: previous,
      future: [prev.present, ...prev.future],
    };
  });
}

function redo() {
  setState((prev) => {
    if (prev.future.length === 0) return prev;

    const next = prev.future[0];

    return {
      past: [...prev.past, prev.present],
      present: next,
      future: prev.future.slice(1),
    };
  });
}
```

Example flow:

**User edits**

A

B

C

**Undo**

A

B (current)

Redo: C

**Redo**

C (current)

Important: A new edit after undo should clear the redo stack because it creates a new branch of history.

This pattern is useful for text editors, form builders, drawing tools, and configuration screens.

## **Q5. Can you implement a queue using two stacks?**

Yes. Use two stacks:

- `inputStack`: handles enqueue operations.
- `outputStack`: handles dequeue operations.

When removing an item, transfer elements from the input stack to the output stack only when the output stack is empty.

```javascript
class QueueUsingStacks {
  constructor() {
    this.inputStack = [];
    this.outputStack = [];
  }

  enqueue(item) {
    this.inputStack.push(item);
  }

  dequeue() {
    if (this.outputStack.length === 0) {
      while (this.inputStack.length > 0) {
        this.outputStack.push(this.inputStack.pop());
      }
    }

    return this.outputStack.pop();
  }

  peek() {
    if (this.outputStack.length === 0) {
      while (this.inputStack.length > 0) {
        this.outputStack.push(this.inputStack.pop());
      }
    }

    return this.outputStack[this.outputStack.length - 1];
  }

  isEmpty() {
    return this.inputStack.length === 0 && this.outputStack.length === 0;
  }
}
```

**How it works:**

**Enqueue A, B, C**

Input stack (top at right)

**A · B · C**

**Transfer when dequeue is called**

Input stack

**Empty**

Output stack (top at right)

**C · B · A**

**Dequeue result**

A

**Time complexity:**

| Operation | Complexity     |
| --------- | -------------- |
| Enqueue   | O(1)           |
| Dequeue   | O(1) amortized |
| Peek      | O(1) amortized |

A single dequeue can take O(n) when transferring elements, but each element is transferred at most once. Therefore, the amortized cost per operation is O(1).

In React, keep these stacks in state or a reducer rather than using this class instance as the UI's source of truth.

## **Q6. Why might **`useReducer`** be better than multiple **`useState`** calls here?**

A stack and queue visualizer has related state:

- Stack items
- Queue items
- Operation history
- Input values
- Capacity and validation

With multiple `useState` calls, related updates can become spread across several handlers.

`useReducer` centralizes state transitions in one reducer function.

```js
const initialState = {
  stack: [],
  queue: [],
  logs: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "STACK_PUSH":
      return {
        ...state,
        stack: [...state.stack, action.payload],
        logs: [...state.logs, `Pushed ${action.payload}`],
      };

    case "STACK_POP":
      if (state.stack.length === 0) return state;

      return {
        ...state,
        stack: state.stack.slice(0, -1),
        logs: [...state.logs, "Popped item"],
      };

    case "QUEUE_ENQUEUE":
      return {
        ...state,
        queue: [...state.queue, action.payload],
        logs: [...state.logs, `Enqueued ${action.payload}`],
      };

    case "QUEUE_DEQUEUE":
      if (state.queue.length === 0) return state;

      return {
        ...state,
        queue: state.queue.slice(1),
        logs: [...state.logs, "Dequeued item"],
      };

    default:
      return state;
  }
}

function Visualizer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <button
      onClick={() =>
        dispatch({
          type: "STACK_PUSH",
          payload: "New Item",
        })
      }
    >
      Push
    </button>
  );
}
```

**Why useReducer helps:**

1. Related state updates happen together.
2. Business rules are centralized.
3. Easier to test individual actions.
4. Prevents inconsistent updates between data and operation logs.
5. Scales better as operations become more complex.

**Interview point:** `useState` is suitable for simple independent state. `useReducer` is useful when multiple related state values change together based on specific actions.

## **Q7. How would you animate push and pop without affecting React state correctness?**

Separate **data updates** from **visual animations**.

React state should remain the source of truth. CSS handles the animation.

Example:

```js
function StackView() {
  const [stack, setStack] = useState([
    { id: "1", value: "A" },
    { id: "2", value: "B" },
  ]);

  function pushItem() {
    const item = {
      id: crypto.randomUUID(),
      value: "New Item",
    };

    setStack((prev) => [...prev, item]);
  }

  function popItem() {
    setStack((prev) => prev.slice(0, -1));
  }

  return (
    <div>
      <button onClick={pushItem}>Push</button>
      <button onClick={popItem}>Pop</button>

      {stack.map((item) => (
        <div className="stack-item" key={item.id}>
          {item.value}
        </div>
      ))}
    </div>
  );
}
```

CSS:

```css
.stack-item {
  animation: pushAnimation 250ms ease-out;
}

@keyframes pushAnimation {
  from {
    opacity: 0;
    transform: translateY(-15px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

For a production implementation:

- Use CSS transitions or animations for visual effects.
- Use stable item IDs to track elements.
- Use `onTransitionEnd` only for visual cleanup, not to decide whether the data operation succeeds.
- Consider `prefers-reduced-motion` for accessibility.
- For exit animations, use an animation-presence approach that temporarily retains the removed element visually while keeping the actual stack state correct.

**Interview point:** Animation must never be responsible for updating or validating the underlying data structure.

## **Q8. How would you prevent duplicate React keys?**

Use a **unique, stable ID** for every item.

Incorrect:

```javascript
{
  stack.map((item, index) => <div key={index}>{item}</div>);
}
```

Index keys can cause incorrect component reuse when items are inserted, deleted, or reordered.

Also incorrect:

```javascript
{
  stack.map((item) => <div key={Math.random()}>{item}</div>);
}
```

A random key generated during rendering changes on every render, forcing React to recreate elements.

Correct:

```javascript
const newItem = {
  id: crypto.randomUUID(),
  value: "New Item",
};

setStack((prev) => [...prev, newItem]);
```

Render:

```javascript
{
  stack.map((item) => <div key={item.id}>{item.value}</div>);
}
```

For API data, use the backend's unique identifier where available.

**Important:** Generate IDs when creating the item, not inside `map()` during rendering. If an ID can come from external data, validate that it is unique within the rendered list.

## **Additional senior-level corrections**

There are two complexity details worth mentioning in an interview:

| Operation in the original array implementation | Complexity |
| ---------------------------------------------- | ---------- |
| Stack push using `[...prev, item]`             | O(n)       |
| Stack pop using `slice(0, -1)`                 | O(n)       |
| Queue enqueue using `[...prev, item]`          | O(n)       |
| Queue dequeue using `slice(1)`                 | O(n)       |
| Stack peek                                     | O(1)       |
| Queue peek                                     | O(1)       |

Although stack push and pop are conventionally O(1), **the specific immutable array implementations above copy elements**, making them O(n). For larger data structures, consider a different representation or a data structure designed for efficient updates.

## **Quick interview revision**

| Question | Key concept                                           |
| -------- | ----------------------------------------------------- |
| Q1       | Functional state updates prevent stale-state problems |
| Q2       | React state immutability                              |
| Q3       | Array copying makes dequeue O(n)                      |
| Q4       | Two stacks for undo and redo                          |
| Q5       | Two-stack queue, amortized O(1)                       |
| Q6       | Centralized state transitions with `useReducer`       |
| Q7       | Separate animation from application state             |
| Q8       | Stable, unique keys                                   |

**Senior-level takeaway:** These questions test more than stack and queue knowledge. They test React state management, immutability, algorithmic complexity, rendering behavior, and maintainable component design.
