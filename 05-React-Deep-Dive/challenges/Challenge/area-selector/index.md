***index.md***

```js
const root = document.querySelector('.grid');
const rows = window.innerHeight / 60 - 3,
  cols = window.innerWidth / 60 - 3;
const state = [];

const fragment = document.createDocumentFragment();
for (let i = 0; i < rows; i++) {
  const row = document.createElement('div');
  row.classList.add('row');
  state.push([]);
  for (let j = 0; j < cols; j++) {
    const box = document.createElement('div');
    box.classList.add('box');
    box.dataset.x = i;
    box.dataset.y = j;
    state[i].push(box);
    row.appendChild(box);
  }
  fragment.appendChild(row);
}
root.appendChild(fragment);

let x1, y1;
root.addEventListener('mousedown', event => {
  if (event.target.classList.contains('box')) {
    x1 = event.target.dataset.x;
    y1 = event.target.dataset.y;
    markCells(x1, y1, x1, y1);
  }
});

root.addEventListener('mousemove', event => {
  if (x1 && y1) {
    if (event.target.classList.contains('box')) {
      const x2 = event.target.dataset.x;
      const y2 = event.target.dataset.y;
      unmarkCells();
      markCells(x2, y2);
    }
  }
});

root.addEventListener('mouseup', clearAction);

root.addEventListener('mouseleave', clearAction);

function clearAction() {
  x1 = null;
  y1 = null;
  unmarkCells();
}

function markCells(x2, y2) {
  if (x1 && x2 && y1 && y2) {
    const minRow = Math.min(x1, x2);
    const maxRow = Math.max(x1, x2);
    const minCol = Math.min(y1, y2);
    const maxCol = Math.max(y1, y2);

    for (let i = minRow; i <= maxRow; i++) {
      for (let j = minCol; j <= maxCol; j++) {
        state[i][j].style.backgroundColor = 'skyblue';
      }
    }
  }
}

function unmarkCells() {
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      state[i][j].style.backgroundColor = 'white';
    }
  }
}


```

This vanilla JavaScript code implements a **Grid Cell Selection / Drag-to-Select feature**, similar to selecting multiple cells in Excel or selecting files on a desktop.

Let's convert it into React using hooks and then explore senior-level interview scenarios.

# **1. Understand the existing functionality**

The application performs these operations:

1. Calculates the number of grid rows and columns based on browser dimensions.
2. Dynamically creates grid cells.
3. Starts selection when the user presses the mouse button.
4. Tracks mouse movement across cells.
5. Highlights the rectangular area between the starting and current cells.
6. Clears the selection when the mouse is released or leaves the grid.

Example:

**Example rectangular selection**

0,0

0,1

0,2

0,3

0,4

0,5

0,6

1,0

1,1

1,2

1,3

1,4

1,5

1,6

2,0

2,1

2,2

2,3

2,4

2,5

2,6

3,0

3,1

3,2

3,3

3,4

3,5

3,6

4,0

4,1

4,2

4,3

4,4

4,5

4,6

5,0

5,1

5,2

5,3

5,4

5,5

5,6

Selected region: rows 1–3 and columns 2–5.

# **2. React implementation**

Instead of directly manipulating DOM elements, we will use React state.

**Architecture:**

- `useState`: tracks selection coordinates.
- `useMemo`: generates the grid.
- `useRef`: stores the active drag operation without triggering unnecessary renders.
- `useEffect`: handles mouse release outside the grid.
- CSS classes: control selected cell styling.

```javascript

import React, {
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import "./Grid.css";

const CELL_SIZE = 60;

function Grid() {
  const gridRef = useRef(null);
  const dragStartRef = useRef(null);

  const [gridSize, setGridSize] = useState({
    rows: 5,
    cols: 8
  });

  const [selection, setSelection] = useState(null);

  // Calculate grid dimensions.
  useEffect(() => {
    const calculateGrid = () => {
      setGridSize({
        rows: Math.max(
          1,
          Math.floor(window.innerHeight / CELL_SIZE) - 3
        ),
        cols: Math.max(
          1,
          Math.floor(window.innerWidth / CELL_SIZE) - 3
        )
      });
    };

    calculateGrid();

    window.addEventListener("resize", calculateGrid);

    return () => {
      window.removeEventListener(
        "resize",
        calculateGrid
      );
    };
  }, []);

  // Generate grid.
  const cells = useMemo(() => {
    return Array.from(
      { length: gridSize.rows },
      (_, row) =>
        Array.from(
          { length: gridSize.cols },
          (_, col) => ({
            id: `${row}-${col}`,
            row,
            col
          })
        )
    );
  }, [gridSize]);

  const handlePointerDown = (event, row, col) => {
    if (event.button !== 0) return;

    dragStartRef.current = { row, col };

    setSelection({
      startRow: row,
      startCol: col,
      endRow: row,
      endCol: col
    });

    event.currentTarget.setPointerCapture(
      event.pointerId
    );
  };

  const handlePointerEnter = (row, col) => {
    if (!dragStartRef.current) return;

    setSelection({
      startRow: dragStartRef.current.row,
      startCol: dragStartRef.current.col,
      endRow: row,
      endCol: col
    });
  };

  const clearSelection = () => {
    dragStartRef.current = null;
    setSelection(null);
  };

  const isSelected = (row, col) => {
    if (!selection) return false;

    const minRow = Math.min(
      selection.startRow,
      selection.endRow
    );

    const maxRow = Math.max(
      selection.startRow,
      selection.endRow
    );

    const minCol = Math.min(
      selection.startCol,
      selection.endCol
    );

    const maxCol = Math.max(
      selection.startCol,
      selection.endCol
    );

    return (
      row >= minRow &&
      row <= maxRow &&
      col >= minCol &&
      col <= maxCol
    );
  };

  return (
    <div
      className="grid"
      ref={gridRef}
      onPointerUp={clearSelection}
      onPointerCancel={clearSelection}
    >
      {cells.map((row, rowIndex) => (
        <div className="row" key={rowIndex}>
          {row.map((cell) => (
            <div
              key={cell.id}
              className={`box ${
                isSelected(cell.row, cell.col)
                  ? "selected"
                  : ""
              }`}
              onPointerDown={(event) =>
                handlePointerDown(
                  event,
                  cell.row,
                  cell.col
                )
              }
              onPointerEnter={() =>
                handlePointerEnter(
                  cell.row,
                  cell.col
                )
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Grid;

```

# **3. CSS**

```css

.grid {
  display: flex;
  flex-direction: column;
  width: max-content;
  user-select: none;
  touch-action: none;
}

.row {
  display: flex;
}

.box {
  width: 60px;
  height: 60px;
  border: 1px solid #ddd;
  background: white;
  box-sizing: border-box;
}

.box.selected {
  background: skyblue;
}

```

**Implementation note:** This example uses Pointer Events instead of mouse events, allowing the same interaction model to support mouse, touch, and stylus input. For production, I would also handle pointer release outside the grid, pointer cancellation, and dragging across cells reliably.

# **4. Important improvements over vanilla JavaScript**

| Vanilla JavaScript         | React approach          |
| -------------------------- | ----------------------- |
| `document.createElement()` | JSX                     |
| `appendChild()`            | `.map()`                |
| `dataset.x` / `dataset.y`  | Component props         |
| `mousedown`                | `onPointerDown`         |
| `mousemove`                | `onPointerEnter`        |
| `style.backgroundColor`    | Conditional CSS class   |
| `unmarkCells()`            | Set selection to `null` |
| `window.innerHeight`       | Resize-aware state      |
| DOM-based state            | React state and refs    |

# **5. Senior React interview questions**

1. Why should we use `useRef` for drag-start coordinates instead of `useState`?
2. Why is `useMemo` useful when generating grid cells?
3. How would you prevent unnecessary re-renders when selecting 10,000 cells?
4. How would you support dragging outside the grid?
5. How would you implement touch and mobile selection?
6. How would you support selecting multiple non-contiguous regions?
7. How would you implement Ctrl+A to select all cells?
8. How would you implement keyboard-based selection?
9. How would you preserve selected cells after resizing the browser?
10. How would you implement undo/redo for selection operations?

# **6. Next advanced real-world scenario**

**Scenario: Banking spreadsheet with 10,000 cells**

Imagine you are building a banking transaction reconciliation application.

Requirements:

1. Display 10,000 cells.
2. Allow rectangular drag selection.
3. Allow multiple non-contiguous selections using Ctrl.
4. Support Shift-click range selection.
5. Support Ctrl+A to select all cells.
6. Support keyboard navigation.
7. Support copy/paste.
8. Support undo/redo.
9. Optimize rendering to avoid unnecessary re-renders.
10. Support virtualization for large datasets.

**Interview question:** How would you design the React component architecture and selection state management so that selecting 1,000 cells does not cause 10,000 components to re-render?

This is a strong senior-level React performance and state-management problem.

# **Senior React interview – Grid selection architecture**

For a banking reconciliation application with 10,000+ cells, I would separate **selection state, grid rendering, keyboard interactions, clipboard operations, and data management**.

The most important design decision is:

**Do not store selection state independently inside every cell. Store it centrally and render only the cells whose visual state actually changes.**

## **1. Proposed component architecture**

```plaintext

ReconciliationPage
│
├── Toolbar
│   ├── Copy
│   ├── Paste
│   ├── Undo
│   └── Redo
│
├── Spreadsheet
│   ├── VirtualizedGrid
│   │   ├── GridRow
│   │   │   └── GridCell
│   │   └── GridRow
│   │       └── GridCell
│   │
│   └── SelectionOverlay
│
├── useGridSelection
├── useKeyboardNavigation
├── useClipboard
└── useUndoRedo

```

Responsibilities:

| Component / hook      | Responsibility                        |
| --------------------- | ------------------------------------- |
| VirtualizedGrid       | Render visible rows and columns       |
| GridCell              | Render individual cell                |
| useGridSelection      | Manage selection ranges               |
| useKeyboardNavigation | Arrow keys, Shift, Ctrl+A             |
| useClipboard          | Copy and paste                        |
| useUndoRedo           | Maintain selection history            |
| SelectionOverlay      | Draw rectangular selection boundaries |

## **2. Selection state design**

I would represent selections as ranges rather than maintaining an array containing every selected cell.

```javascript
const selectionState = {
  ranges: [
    {
      startRow: 2,
      startCol: 3,
      endRow: 10,
      endCol: 8
    },
    {
      startRow: 15,
      startCol: 2,
      endRow: 20,
      endCol: 5
    }
  ],

  activeCell: {
    row: 10,
    col: 8
  },

  anchorCell: {
    row: 2,
    col: 3
  }
};
```

Why ranges?

Suppose the user selects 1,000 cells.

Instead of storing 1,000 individual cell objects, we store four coordinates describing the rectangular selection.

This reduces selection-state memory and makes range operations easier.

## **3. Prevent unnecessary re-renders**

This is the most important performance question.

A common mistake is:

```javascript
<GridCell
  selected={selectedCells.includes(cell.id)}
/>
```

If `selectedCells` is a large array, every lookup can be expensive. Also, if the parent renders all 10,000 cells whenever selection changes, the UI becomes slow.

### **Better approach**

Use:

1. Virtualization.
2. Memoized cell components.
3. Stable props.
4. Range-based selection.
5. Selection overlays where appropriate.

Example:

```javascript

import React, { memo, useCallback } from "react";

const GridCell = memo(function GridCell({
  row,
  col,
  value,
  selected,
  onPointerDown,
  onPointerEnter
}) {
  return (
    <div
      className={selected ? "cell selected" : "cell"}
      onPointerDown={(event) =>
        onPointerDown(event, row, col)
      }
      onPointerEnter={() =>
        onPointerEnter(row, col)
      }
    >
      {value}
    </div>
  );
});

export default GridCell;

```

`React.memo` skips rendering when the component's props are unchanged.

However, it does not automatically solve the problem. If every cell receives a new object, callback, or changed prop, memoization may not help.

### **More efficient selection rendering**

For a rectangular selection, use an overlay instead of changing the `selected` prop of every cell.

```plaintext

Spreadsheet viewport
│
├── Virtualized cells
│
└── Selection overlay
    └── One rectangular selection boundary

```

The overlay can use absolute positioning based on row and column coordinates.

For multiple non-contiguous ranges, render one overlay per visible range.

This can avoid triggering React renders across thousands of cell components just to display a selection rectangle.

For complex grids, use a dedicated selection store with per-cell subscriptions, such as a selector-based external store using `useSyncExternalStore`.

## **4. Drag selection**

Use Pointer Events and store the drag anchor in a ref.

```javascript
const dragAnchorRef = useRef(null);

const handlePointerDown = (row, col) => {
  dragAnchorRef.current = { row, col };

  updateSelection({
    startRow: row,
    startCol: col,
    endRow: row,
    endCol: col
  });
};

const handlePointerMove = (row, col) => {
  if (!dragAnchorRef.current) return;

  updateSelection({
    startRow: dragAnchorRef.current.row,
    startCol: dragAnchorRef.current.col,
    endRow: row,
    endCol: col
  });
};
```

For production, attach pointer movement and release handling to the grid container or use pointer capture so dragging continues outside the original cell.

## **5. Multiple non-contiguous selections**

Use an array of ranges.

```javascript
const ranges = [
  {
    startRow: 1,
    startCol: 1,
    endRow: 5,
    endCol: 5
  },
  {
    startRow: 10,
    startCol: 2,
    endRow: 15,
    endCol: 4
  }
];
```

On Ctrl-click:

- Preserve existing ranges.
- Add the newly selected cell or range.
- Apply a clear policy for removing an existing selection.
- Avoid overlapping or duplicate ranges where possible.

On Shift-click:

- Use the anchor cell as the starting point.
- Extend the active range to the clicked cell.

## **6. Ctrl+A and keyboard navigation**

Use a keyboard handler on the grid container.

```javascript
const handleKeyDown = (event) => {
  if ((event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "a") {
    event.preventDefault();

    selectAll();
    return;
  }

  switch (event.key) {
    case "ArrowUp":
      moveActiveCell(-1, 0);
      break;

    case "ArrowDown":
      moveActiveCell(1, 0);
      break;

    case "ArrowLeft":
      moveActiveCell(0, -1);
      break;

    case "ArrowRight":
      moveActiveCell(0, 1);
      break;
  }
};
```

For Shift+Arrow, extend the active range instead of replacing it.

Also account for input fields, text editing, and browser shortcuts so the grid doesn't intercept keys unnecessarily.

## **7. Copy and paste**

For spreadsheet-style copy, calculate the rectangular bounding range and serialize the underlying data.

```javascript
function copyRange(data, range) {
  const minRow = Math.min(
    range.startRow,
    range.endRow
  );

  const maxRow = Math.max(
    range.startRow,
    range.endRow
  );

  const minCol = Math.min(
    range.startCol,
    range.endCol
  );

  const maxCol = Math.max(
    range.startCol,
    range.endCol
  );

  return data
    .slice(minRow, maxRow + 1)
    .map(row =>
      row
        .slice(minCol, maxCol + 1)
        .join("\t")
    )
    .join("\n");
}
```

Production considerations:

- Use the Clipboard API where available.
- Validate pasted values and column types.
- Check user permissions before editing.
- Validate all changes on the backend.
- Avoid allowing pasted data to bypass transaction validation.

## **8. Undo and redo**

Use a history structure:

```javascript
const history = {
  past: [],
  present: selectionState,
  future: []
};
```

When a new selection operation occurs:

1. Push the previous state into `past`.
2. Set the new state as `present`.
3. Clear `future`.

Undo moves the previous state into `present`; redo restores the next state.

For large selections, store compact range snapshots rather than individual selected-cell objects.

For a banking application, distinguish selection history from actual transaction-edit history. They should not share the same undo mechanism.

## **9. Virtualization**

Even if there are 10,000 cells, the browser should not render all of them if only a small portion is visible.

Use a virtualization library such as TanStack Virtual or react-window.

[Smooth React virtual scroll with fixed rows, columns](https://images.openai.com/static-rsc-4/rCgOfpPrvqtVvtA0MTsSCYeQD3NDROuqyZl20RS8HAg6RTzSX6duX37hjzoOqUv5vmqR2kmJBSQcxx5Rv_6efl_YQnejOOJJDDUxhYTh3D9-UiZVH4sy0mJo9a0kk-OCnDgKIT_6EKECx6SmuNGitHBmWYqZi-6ScFzdoMrgVhA?purpose=inline)

[gearheart.io](https://gearheart.io/blog/smooth-react-virtual-scroll-with-fixed-rows-columns/?utm_source=chatgpt.com)

Virtualization means:

- Render only visible rows and columns.
- Render a small overscan region around the viewport.
- Keep selection coordinates independent of mounted DOM cells.
- Restore scroll position and active-cell visibility when navigating.

A selected cell may be outside the currently rendered viewport. Its selection must remain in application state.

## **10. Complete performance strategy**

| Problem                      | Solution                                 |
| ---------------------------- | ---------------------------------------- |
| 10,000 DOM cells             | Virtualization                           |
| Too many React renders       | React.memo and stable props              |
| Large selection arrays       | Range-based state                        |
| Selection visual updates     | Overlay or selector-based store          |
| Frequent pointer events      | Batch updates with requestAnimationFrame |
| Expensive cell calculations  | Memoization                              |
| Large clipboard operations   | Process bounded ranges                   |
| Stale selection after resize | Keep coordinates independent of viewport |
| Large undo history           | Compact snapshots and bounded history    |

# **11. Interview-ready architecture answer**

A strong senior-level answer would be:

> I would separate the grid's data model from its selection model. Selection would be represented as coordinate-based ranges, with an active cell and anchor cell, rather than maintaining selected state inside every cell.
>
> I would use virtualization to render only visible cells. For performance, I would use memoized cell components with stable props and a selection overlay or selector-based external store to avoid updating every cell during drag operations.
>
> Keyboard navigation, clipboard operations, and undo/redo would be implemented as separate hooks. Selection would remain independent of the rendered DOM, so virtualization and scrolling would not destroy selection state.
>
> For banking data, I would additionally enforce editing permissions and transaction validation on the backend. Frontend selection is only a UI concern, not an authorization boundary.

# **12. Next senior-level challenge**

**Scenario: Performance degradation during drag selection**

Your banking grid has 100,000 rows and 30 columns.

The user drags across 5,000 cells.

You notice:

1. React renders hundreds of cells repeatedly.
2. The browser becomes unresponsive.
3. Pointer events arrive faster than React can update the UI.
4. The user releases the mouse before the last selection update is rendered.
5. Virtualization unmounts some cells during the drag.

**Interview question:** How would you redesign drag selection using `requestAnimationFrame`, `useRef`, `useSyncExternalStore`, and virtualization so that selection remains accurate without blocking the main thread?

# **Senior React solution: High-performance drag selection**

For a grid containing **100,000 rows × 30 columns (3 million cells)**, I would avoid updating React state for every pointer event.

I would use four key techniques:

1. `useRef` to track the drag operation without triggering renders.
2. `requestAnimationFrame` to batch pointer updates to at most one visual update per browser frame.
3. `useSyncExternalStore` to subscribe only components that need selection updates.
4. Virtualization to render only visible cells.

The most important principle is:

**The selection model must be independent of the DOM. A cell being unmounted by virtualization must not affect whether it is selected.**

## **1. Proposed architecture**

```plaintext

ReconciliationGrid
│
├── VirtualizedGrid
│   ├── VisibleRows
│   │   └── MemoizedCell
│   │
│   └── SelectionOverlay
│
├── SelectionController
│   ├── Pointer Events
│   ├── requestAnimationFrame
│   └── Drag State (useRef)
│
└── SelectionStore
    ├── Current ranges
    ├── Active cell
    ├── Anchor cell
    ├── Version
    └── Subscribers

```

### **Responsibilities**

| Technology              | Responsibility                                     |
| ----------------------- | -------------------------------------------------- |
| `useRef`                | Store pointer coordinates and drag state           |
| `requestAnimationFrame` | Batch visual updates                               |
| `useSyncExternalStore`  | Subscribe React components to selection changes    |
| Virtualization          | Render only visible cells                          |
| Selection store         | Maintain authoritative selection ranges            |
| Pointer capture         | Continue tracking a drag outside the original cell |

## **2. Keep selection outside React component state**

A conventional implementation might do this:

```javascript
const [selection, setSelection] = useState(null);

function handlePointerMove(event) {
  setSelection(calculateSelection(event));
}
```

This can cause excessive rendering because pointer events may arrive many times between browser frames.

Instead, maintain a dedicated selection store.

```javascript

function createSelectionStore() {
  let state = {
    ranges: [],
    activeCell: null,
    anchorCell: null,
    version: 0
  };

  const listeners = new Set();

  return {
    getSnapshot() {
      return state;
    },

    subscribe(listener) {
      listeners.add(listener);

      return () => listeners.delete(listener);
    },

    update(nextState) {
      state = {
        ...nextState,
        version: state.version + 1
      };

      listeners.forEach(listener => listener());
    },

    getState() {
      return state;
    }
  };
}

```

Create the store once, outside the component or through a stable provider. Do not recreate it on every render.

## **3. Subscribe using useSyncExternalStore**

React components can subscribe to the external selection store.

```javascript

import { useSyncExternalStore } from "react";

function useSelection(store) {
  return useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot
  );
}

```

A cell can read the selection snapshot and calculate whether its coordinates are selected.

However, there is an important optimization:

**If all 10,000 currently mounted cells subscribe to the same snapshot, all of them may still re-render when that snapshot changes.**

Therefore, for a large grid, I would use per-cell or per-region subscriptions, or subscribe only the selection overlay to the complete range state.

## **4. Avoid re-rendering every cell**

I would use two subscription strategies.

**Strategy A: Selection overlay subscription**

The overlay subscribes to the complete selection ranges. It renders the selection rectangle independently of individual cells.

**Strategy B: Per-cell subscriptions**

If selected cells need individual background styling, each visible cell subscribes to its own selected status.

For example:

```javascript
function useCellSelected(store, row, col) {
  const subscribe = useCallback(
    (notify) => store.subscribeCell(row, col, notify),
    [store, row, col]
  );

  const getSnapshot = useCallback(
    () => store.isSelected(row, col),
    [store, row, col]
  );

  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot
  );
}
```

The store's `subscribeCell` implementation should register subscribers by cell coordinate. When a range changes, it should notify only subscribers whose selected status actually changed.

For example:

- Cell A changes from unselected to selected: notify A.
- Cell B remains selected: do not notify B.
- Cell C remains unselected: do not notify C.

Since virtualization mounts only visible cells, the store only needs to notify subscribed visible cells.

One important implementation detail: `getSnapshot` must return a stable value when the cell's selected status has not changed. A boolean is suitable. Returning a newly created object on every call can cause unnecessary renders.

## **5. Batch pointer movement with requestAnimationFrame**

Instead of updating selection for every `pointermove`, keep the latest pointer position in a ref.

```javascript
const dragRef = useRef({
  active: false,
  startRow: 0,
  startCol: 0,
  latestX: 0,
  latestY: 0,
  rafId: null
});
```

The flow:

```plaintext

Pointer Move 1 ─┐
Pointer Move 2 ─┤
Pointer Move 3 ─┼── Store latest coordinates
Pointer Move 4 ─┘
                      │
                      ▼
               requestAnimationFrame
                      │
                      ▼
              Calculate selection range
                      │
                      ▼
                Update selection store
                      │
                      ▼
              Notify affected subscribers

```

Example:

```javascript

const scheduleSelectionUpdate = useCallback(
  (clientX, clientY) => {
    const drag = dragRef.current;

    if (!drag.active) return;

    drag.latestX = clientX;
    drag.latestY = clientY;

    if (drag.rafId !== null) return;

    drag.rafId = requestAnimationFrame(() => {
      drag.rafId = null;

      if (!drag.active) return;

      const cell = getCellFromCoordinates(
        drag.latestX,
        drag.latestY
      );

      if (!cell) return;

      selectionStore.updateRange({
        startRow: drag.startRow,
        startCol: drag.startCol,
        endRow: cell.row,
        endCol: cell.col
      });
    });
  },
  [selectionStore]
);

```

The important part is that multiple pointer events are combined into one update per animation frame.

This reduces redundant work and keeps the interface responsive.

## **6. Handle pointer release before the final animation frame**

This is a critical edge case in the interview scenario.

Suppose:

1. Pointer movement schedules an animation frame.
2. The user releases the mouse immediately.
3. The animation frame has not executed yet.
4. The last selection coordinates have not been committed.

If we simply clear the drag state, the final selection may be incorrect.

The solution is to flush the pending coordinates before ending the drag.

```javascript
function handlePointerUp(event) {
  const drag = dragRef.current;

  if (!drag.active) return;

  // Use the final pointer position.
  drag.latestX = event.clientX;
  drag.latestY = event.clientY;

  // Cancel the pending frame.
  if (drag.rafId !== null) {
    cancelAnimationFrame(drag.rafId);
    drag.rafId = null;
  }

  // Commit the final selection synchronously.
  commitSelectionAt(
    drag.latestX,
    drag.latestY,
    drag.startRow,
    drag.startCol
  );

  drag.active = false;
}
```

This ensures that the final pointer position is committed before the drag operation ends.

The pointer-up handler should be attached to the grid viewport, which retains pointer capture, rather than relying on the original cell remaining mounted.

## **7. Virtualization must not control selection state**

A common mistake is attaching all drag logic to individual cell elements.

For example, if the user starts dragging on row 10 and scrolls to row 500, virtualization may unmount row 10.

The drag operation should continue.

I would attach pointer handlers to the **grid viewport**, not individual cells.

```javascript
<div
  ref={gridViewportRef}
  onPointerDown={handlePointerDown}
  onPointerMove={handlePointerMove}
  onPointerUp={handlePointerUp}
  onPointerCancel={handlePointerCancel}
  className="grid-viewport"
>
  <VirtualizedGrid />
  <SelectionOverlay />
</div>
```

On pointer down:

```javascript
function handlePointerDown(event) {
  if (event.button !== 0) return;

  event.currentTarget.setPointerCapture(event.pointerId);

  const cell = getCellFromCoordinates(
    event.clientX,
    event.clientY
  );

  if (!cell) return;

  dragRef.current = {
    ...dragRef.current,
    active: true,
    startRow: cell.row,
    startCol: cell.col,
    latestX: event.clientX,
    latestY: event.clientY
  };
}
```

`getCellFromCoordinates()` converts the pointer's viewport position into logical grid coordinates.

For fixed-size cells, the calculation is straightforward:

```javascript
const col = Math.floor(
  (clientX - gridRect.left + scrollLeft) / cellWidth
);

const row = Math.floor(
  (clientY - gridRect.top + scrollTop) / rowHeight
);
```

For variable-height rows or variable-width columns, use the virtualizer's measured item positions instead of this simple division.

**Important:** If dragging near the viewport edge should automatically scroll the grid, implement edge-based auto-scrolling and recalculate the logical cell position after scrolling.

## **8. Selection overlay**

For a rectangular selection, I would render one overlay rather than individually updating thousands of cell backgrounds.

```javascript
function SelectionOverlay({ range, metrics }) {
  if (!range) return null;

  const top = range.startRow * metrics.rowHeight;
  const left = range.startCol * metrics.colWidth;

  const height =
    (range.endRow - range.startRow + 1) *
    metrics.rowHeight;

  const width =
    (range.endCol - range.startCol + 1) *
    metrics.colWidth;

  return (
    <div
      className="selection-overlay"
      style={{
        top,
        left,
        width,
        height
      }}
    />
  );
}
```

```css
.selection-overlay {
  position: absolute;
  border: 2px solid #1685d8;
  background: rgb(30 144 255 / 12%);
  pointer-events: none;
  z-index: 5;
}
```

In a virtualized grid, the overlay must use the grid's logical scroll coordinates and visible viewport offset. The example above assumes fixed cell dimensions and a full logical grid coordinate system.

For multiple ranges, render one overlay per visible range.

## **9. Cleanup and lifecycle management**

I would cancel pending animation frames and release drag state on:

- Pointer up.
- Pointer cancellation.
- Component unmount.
- Window blur, if the interaction should terminate when the browser loses focus.

```javascript
useEffect(() => {
  return () => {
    const rafId = dragRef.current.rafId;

    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }

    dragRef.current.active = false;
  };
}, []);
```

Also ensure that pointer capture is released or automatically cleaned up when the pointer interaction ends.

## **10. Important performance considerations**

For 3 million logical cells, I would optimize at three levels:

| Operation               | Optimization                                                     |
| ----------------------- | ---------------------------------------------------------------- |
| Pointer events          | One update per animation frame                                   |
| Selection calculation   | Store rectangular ranges, not individual cell objects            |
| React rendering         | Notify only affected visible cell subscribers                    |
| Grid rendering          | Virtualize rows and columns                                      |
| Selection visualization | Draw overlay instead of changing thousands of cell styles        |
| Coordinate calculation  | Use virtualizer measurements and cached geometry                 |
| Large range processing  | Avoid iterating over every selected cell during pointer movement |

For a single rectangular selection, calculating whether a cell is selected is \\(O(1)\\):

\\[ selected = r\_{min}\leq row\leq r\_{max} \land c\_{min}\leq col\leq c\_{max} \\]

The range itself takes constant space, regardless of whether it contains 10 or 5,000 cells.

For multiple ranges, the cost depends on the number of ranges. If that number becomes large, I would consider range normalization or a spatial indexing strategy.

### **One important distinction**

`requestAnimationFrame` reduces the number of updates, but it does not automatically make an expensive update cheap.

For example, if every animation frame loops through 150,000 cells, the browser can still become unresponsive.

The store should therefore:

- Maintain the logical selection ranges.
- Compare old and new selection status only for subscribed visible cells.
- Notify only cells whose selected status changed.
- Let the overlay handle the larger rectangular selection visually.

## **11. Final architecture**

**Pointer Events**

Pointer down / move / up

**useRef + requestAnimationFrame**

Keep latest coordinates and batch updates

**Selection Store**

Ranges, anchor, active cell, version

**useSyncExternalStore**

Notify affected visible cells

**Selection Overlay**

Render selection boundaries

**Virtualized Grid**

Only visible rows and columns are mounted

## **12. Interview-ready answer**

You can explain it like this:

> I would separate selection management from grid rendering. The selection model would live in an external store and represent selected areas as coordinate-based ranges.
>
> I would use refs to track pointer coordinates and drag state without triggering React renders. Pointer movements would be batched using requestAnimationFrame, ensuring that only the latest pointer position is processed in each browser frame.
>
> I would use useSyncExternalStore for subscription-based updates, notifying only visible cells whose selected status changes. For rectangular selections, I would prefer a selection overlay rather than updating thousands of cell components.
>
> Pointer events would be handled at the grid viewport level, so virtualization unmounting individual cells would not interrupt dragging. On pointer release, I would synchronously commit the final pointer coordinates before clearing the drag state.
>
> Finally, virtualization would render only visible rows and columns, keeping selection state independent of mounted DOM elements.

## **13. Next challenge: Concurrent selection and data updates**

**Scenario:**

Your banking reconciliation application has two users working on the same transaction grid.

1. User A selects 5,000 cells.
2. User B updates transaction values in some of those cells.
3. User A copies the selected range.
4. The backend returns updated transaction data.
5. Some rows are inserted or deleted.
6. User A's previous selection now points to different transactions.

**Interview question:** How would you maintain correct selection when rows are inserted, deleted, reordered, or updated by another user?

Consider stable row IDs, column IDs, server-side versions, optimistic updates, and selection reconciliation.

# **Senior React solution: Maintaining selection during concurrent data updates**

The main problem is that **row indexes are not reliable identifiers**.

Suppose User A selects rows 10–20. Meanwhile, User B inserts three transactions before row 10.

The original selection now points to the wrong transactions if we store only row indexes.

My approach would be to maintain selection using **stable transaction IDs and column IDs**, independently of the current row positions.

## **1. Use stable IDs instead of row indexes**

Avoid this selection model:

```javascript
const selection = {
  startRow: 10,
  endRow: 20,
  startCol: 2,
  endCol: 5
};
```

Use stable identifiers:

```javascript
const selection = {
  rowIds: [
    "txn-101",
    "txn-102",
    "txn-103"
  ],

  columnIds: [
    "transactionDate",
    "amount",
    "status"
  ],

  anchor: {
    rowId: "txn-101",
    columnId: "transactionDate"
  },

  activeCell: {
    rowId: "txn-103",
    columnId: "status"
  }
};
```

Now inserting or reordering rows does not change the identity of the selected transactions.

## **2. Separate data state from selection state**

I would maintain two independent stores.

```plaintext

Reconciliation Application
│
├── Transaction Data Store
│   ├── Transaction records
│   ├── Stable transaction IDs
│   ├── Server versions
│   └── Optimistic updates
│
└── Selection Store
    ├── Selected transaction IDs
    ├── Selected column IDs
    ├── Anchor cell
    ├── Active cell
    └── Selection version

```

This separation ensures that updating transaction data does not automatically reset selection.

## **3. Handle row insertion, deletion and reordering**

| Backend change           | Selection behavior                   |
| ------------------------ | ------------------------------------ |
| Insert row               | Preserve existing selected IDs       |
| Delete selected row      | Remove deleted ID from selection     |
| Delete unselected row    | Preserve selection                   |
| Reorder rows             | Preserve selection by ID             |
| Update transaction value | Preserve selection                   |
| Change column order      | Preserve selection by column ID      |
| Remove a column          | Remove that column ID from selection |

Example:

```javascript
function reconcileSelection(selection, transactions) {
  const availableIds = new Set(
    transactions.map(transaction => transaction.id)
  );

  return {
    ...selection,

    rowIds: selection.rowIds.filter(
      id => availableIds.has(id)
    )
  };
}
```

For large datasets, I would not rebuild this set unnecessarily. I would maintain an ID index as part of the data store.

**Important:** If a selected transaction is deleted, remove it from the active selection and update the active cell to a valid remaining cell.

## **4. Use stable range anchors for large selections**

Storing 5,000 IDs is possible, but for large rectangular selections, I would use stable boundary identifiers.

```javascript
const selection = {
  type: "range",

  start: {
    rowId: "txn-100",
    columnId: "date"
  },

  end: {
    rowId: "txn-600",
    columnId: "amount"
  },

  rowOrderVersion: 25
};
```

Here, `rowOrderVersion` identifies the ordering snapshot used to interpret the range.

Why is this important?

Suppose transactions are reordered. The start and end IDs still exist, but the rows between them may have changed.

There are two possible product semantics:

- **Identity-based selection:** Keep the originally selected transactions.
- **Position-based selection:** Recalculate the range between the two anchor transactions in the new ordering.

For a banking reconciliation tool, I would generally preserve identity-based selection because users expect the same transactions to remain selected.

For 5,000 selected transactions, use a compact ID set or a server-side selection snapshot if the selection must be retained across pagination or large data refreshes.

## **5. Handle concurrent updates with server versions**

Every transaction should have a version.

```javascript
const transaction = {
  id: "txn-101",
  amount: 50000,
  status: "PENDING",
  version: 12
};
```

Suppose User A loads version 12.

User B updates the transaction, creating version 13.

When User A submits an edit based on version 12, the backend checks the expected version.

```javascript
const result = await Transaction.updateOne(
  {
    _id: transactionId,
    version: expectedVersion
  },
  {
    $set: { status: "APPROVED" },
    $inc: { version: 1 }
  }
);
```

If no document matches, the update is stale and should return a conflict response, such as HTTP 409.

The frontend should fetch the latest record and reconcile the user's pending edit rather than silently overwriting User B's update.

Selection and transaction versions are separate concepts:

- Selection identifies what the user selected.
- Transaction version identifies which revision of the data the user saw or edited.

## **6. Handle copy when data changes concurrently**

This is a particularly important scenario.

User A selects 5,000 transactions. User B changes some transaction values. User A presses Copy.

Which values should be copied?

I would define an explicit consistency policy.

**Recommended policy: Copy a consistent snapshot.**

At the time the copy operation begins:

1. Capture the selected transaction IDs and column IDs.
2. Capture the relevant data revision or snapshot token.
3. Fetch the selected records from the backend using that snapshot.
4. Validate that the user still has permission to read the data.
5. Serialize the returned records into clipboard format.

Example request:

```http
POST /api/reconciliation/export-selection
```

```json
{
  "transactionIds": [
    "txn-101",
    "txn-102",
    "txn-103"
  ],
  "columnIds": [
    "amount",
    "status"
  ],
  "snapshotVersion": "snapshot-450"
}
```

The backend should either return a consistent snapshot or explicitly report that the requested snapshot is no longer available.

Do not assume that fetching 5,000 records through multiple independent requests automatically produces a consistent snapshot.

Also, for sensitive banking data, recheck authorization on the backend when generating the export.

## **7. Handle optimistic updates**

Suppose User A changes a transaction status.

The frontend immediately displays the new value while waiting for the backend.

```javascript
const optimisticTransaction = {
  ...transaction,
  status: "APPROVED",
  pending: true
};
```

If the backend accepts the update:

- Replace optimistic data with the authoritative response.
- Update the transaction version.
- Preserve selection.

If the backend returns 409:

- Fetch the latest transaction.
- Remove or resolve the optimistic change.
- Inform the user about the conflict.
- Preserve selection by transaction ID.

Never rollback the entire grid snapshot if that would overwrite unrelated concurrent updates.

## **8. React architecture**

I would organize the application like this:

```plaintext

ReconciliationPage
│
├── TransactionDataProvider
│   ├── Normalized transaction cache
│   ├── Row ID index
│   └── Version management
│
├── SelectionProvider
│   ├── Selected row IDs
│   ├── Selected column IDs
│   └── Active cell
│
├── VirtualizedGrid
│   ├── GridHeader
│   ├── GridRows
│   └── GridCell
│
├── ClipboardManager
│
└── ConflictResolver
    ├── Version validation
    ├── Optimistic update reconciliation
    └── Deleted row handling

```

Use React Query or RTK Query for server state, with normalized entities and stable query keys. Keep selection in a separate state store.

For cross-tab or multi-user updates, WebSockets or server-sent events can notify the client about changes. These notifications should trigger reconciliation or data refetching, not be treated as the authoritative transaction record.

## **9. Final decision table**

| Situation          | Recommended approach                               |
| ------------------ | -------------------------------------------------- |
| Row insertion      | Preserve selected IDs                              |
| Row deletion       | Remove deleted IDs                                 |
| Row reordering     | Resolve positions from stable IDs                  |
| Transaction update | Preserve selection                                 |
| Concurrent edit    | Optimistic concurrency control                     |
| Copy operation     | Consistent server snapshot                         |
| Large selection    | Compact ID set or snapshot reference               |
| Permission revoked | Cancel requests and clear inaccessible cached data |
| Virtualization     | Keep selection independent of mounted cells        |

## **10. Interview-ready answer**

> I would never use row indexes as the permanent identity of a selected transaction. Every row and column would have a stable identifier.
>
> I would separate transaction data from selection state so that incoming API updates do not reset the user's selection.
>
> For large selections, I would maintain selected transaction IDs or stable range boundaries. If rows are inserted or reordered, I would resolve their current positions using the stable IDs. If a selected transaction is deleted, I would remove it from the selection.
>
> For concurrent edits, I would use optimistic concurrency control with transaction versions or ETags. A stale update would return a conflict, and the frontend would reconcile the latest server data without losing the user's selection.
>
> For copy operations, I would use a consistent data snapshot rather than combining values from different revisions. Authorization would be checked by the backend.
>
> This architecture keeps selection stable, supports virtualization, and prevents concurrent data changes from silently changing what the user selected.

# **11. Next challenge: Real-time permission revocation during selection**

**Scenario:**

User A selects 5,000 banking transactions.

While the user is copying the selected records:

1. An administrator revokes `transaction:read`.
2. The backend sends a permission-revocation event.
3. The frontend receives the event.
4. The copy API response arrives almost simultaneously.
5. Some transaction data is already present in the React Query cache.
6. Another browser tab still has the reconciliation grid open.

**Interview question:** How would you guarantee that revoked transaction data is not displayed, copied, or reintroduced into the cache by a late API response?

Think about authorization versions, query cancellation, cache removal, clipboard race conditions, cross-tab synchronization, and backend enforcement.
