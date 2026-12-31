***index.md***

```js
const rowsEl = document.querySelector('#rows');
const columnsEl = document.querySelector('#columns');
const tableBodyEl = document.querySelector('.table-body');

let rows = +rowsEl.value;
let columns = +columnsEl.value;

function createMatrix(rows, columns) {
  const matrix = Array.from(Array(rows), () => []);

  let count = 1;
  let direction = 1;
  let rowIndex = 0;
  let columnIndex = 0;

  while (columnIndex < columns) {
    while (rowIndex >= 0 && rowIndex < rows) {
      matrix[rowIndex][columnIndex] = count++;
      rowIndex += direction;
    }

    direction *= -1;
    rowIndex += direction;
    columnIndex += 1;
  }

  return matrix;
}

function generateTable(rows, columns) {
  const matrix = createMatrix(rows, columns);
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < rows; i++) {
    const row = document.createElement('tr');
    for (let j = 0; j < columns; j++) {
      const cell = document.createElement('td');
      cell.textContent = matrix[i][j];
      cell.classList.add('cell');
      row.appendChild(cell);
    }
    fragment.appendChild(row);
  }

  return fragment;
}

function updateTable() {
  tableBodyEl.replaceChildren(generateTable(rows, columns));
}

rowsEl.addEventListener('change', () => {
  rows = +rowsEl.value;
  updateTable();
});

columnsEl.addEventListener('change', () => {
  columns = +columnsEl.value;
  updateTable();
});

updateTable();



```

# **React interview preparation: Zigzag Matrix Generator**

This vanilla JavaScript application generates a matrix filled with sequential numbers in a vertical zigzag pattern.

When the number of rows or columns changes, it regenerates the matrix and updates the HTML table.

Let's understand the algorithm, convert it into React, and then explore senior-level interview scenarios.

## **1. Understand the output**

For example, with 4 rows and 5 columns:

## **Zigzag matrix · 4 × 5**

| **1** | **8** | **9**  | **16** | **17** |
| ----- | ----- | ------ | ------ | ------ |
| **2** | **7** | **10** | **15** | **18** |
| **3** | **6** | **11** | **14** | **19** |
| **4** | **5** | **12** | **13** | **20** |

Numbers move down one column, then up the next, alternating direction.

The pattern is:

- Column 1: top to bottom.
- Column 2: bottom to top.
- Column 3: top to bottom.
- Column 4: bottom to top.
- Continue alternating.

## **2. Understand the algorithm**

The important variables are:

```javascript
let count = 1;
let direction = 1;
let rowIndex = 0;
let columnIndex = 0;
```

| Variable      | Responsibility                |
| ------------- | ----------------------------- |
| `count`       | Sequential number             |
| `direction`   | `1` means down, `-1` means up |
| `rowIndex`    | Current row                   |
| `columnIndex` | Current column                |

The main logic:

```javascript
while (columnIndex < columns) {
  while (rowIndex >= 0 && rowIndex < rows) {
    matrix[rowIndex][columnIndex] = count++;

    rowIndex += direction;
  }

  direction *= -1;
  rowIndex += direction;
  columnIndex++;
}
```

**Why&#x20;**`rowIndex += direction`**&#x20;after changing direction?**

When the first column reaches the bottom boundary, the row index becomes `rows`. The direction changes to `-1`, and subtracting one moves the next column's starting position back to the last valid row.

This avoids skipping a row at the beginning of the next column.

### **Complexity**

For an `R × C` matrix:

- Time complexity: \\(O(R \times C)\\)
- Space complexity: \\(O(R \times C)\\)

Every matrix cell is assigned exactly once.

# **3. Convert vanilla JavaScript into React**

In React:

- `useState` stores rows and columns.
- `useMemo` generates the matrix.
- JSX renders the table.
- Controlled inputs replace direct DOM event listeners.

```javascript

import React, { useMemo, useState } from "react";

function createMatrix(rows, columns) {
  const matrix = Array.from(
    { length: rows },
    () => Array(columns).fill(0)
  );

  let count = 1;
  let direction = 1;
  let rowIndex = 0;
  let columnIndex = 0;

  while (columnIndex < columns) {
    while (
      rowIndex >= 0 &&
      rowIndex < rows
    ) {
      matrix[rowIndex][columnIndex] = count++;

      rowIndex += direction;
    }

    direction *= -1;
    rowIndex += direction;
    columnIndex++;
  }

  return matrix;
}

export default function ZigzagMatrix() {
  const [rows, setRows] = useState(4);
  const [columns, setColumns] = useState(5);

  const matrix = useMemo(() => {
    return createMatrix(rows, columns);
  }, [rows, columns]);

  return (
    <div>
      <h2>Zigzag Matrix Generator</h2>

      <div className="controls">
        <label>
          Rows:
          <input
            type="number"
            min="1"
            max="100"
            value={rows}
            onChange={event =>
              setRows(Number(event.target.value))
            }
          />
        </label>

        <label>
          Columns:
          <input
            type="number"
            min="1"
            max="100"
            value={columns}
            onChange={event =>
              setColumns(Number(event.target.value))
            }
          />
        </label>
      </div>

      <table className="matrix">
        <tbody>
          {matrix.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((value, columnIndex) => (
                <td key={columnIndex}>
                  {value}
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

### **CSS**

```css

.controls {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.controls label {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.matrix {
  border-collapse: collapse;
}

.matrix td {
  border: 1px solid #888;
  width: 55px;
  height: 45px;
  text-align: center;
  font-weight: 600;
}

```

## **4. Important React concepts tested**

**Why&#x20;**`useMemo`**?**

The matrix is derived from `rows` and `columns`.

```javascript
const matrix = useMemo(
  () => createMatrix(rows, columns),
  [rows, columns]
);
```

It avoids recalculating the matrix on unrelated renders. For small matrices, it is optional; use it when computation or profiling justifies it.

**Why controlled inputs?**

React owns the row and column values. The displayed input values always reflect component state.

**Why use stable keys?**

```javascript
<tr key={rowIndex}>
  <td key={columnIndex}>
```

These indexes are acceptable for this particular generated matrix because positions have fixed identities during a render. If rows or columns become reorderable entities, use stable IDs instead.

## **5. An important production improvement: Input validation**

The original code converts input values directly to numbers:

```javascript
rows = +rowsEl.value;
```

But what if the user enters:

- Empty input.
- Zero.
- Negative numbers.
- Decimal numbers.
- Extremely large dimensions.

Validate before generating the matrix.

```javascript
function isValidDimension(value) {
  return (
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 100
  );
}
```

For a production application, also impose a maximum total cell count:

```javascript
const MAX_CELLS = 10000;

const isValid =
  isValidDimension(rows) &&
  isValidDimension(columns) &&
  rows * columns <= MAX_CELLS;
```

This protects against accidental excessive memory consumption.

# **6. Senior React interview questions**

| #   | Scenario-based question                                         | Concept tested          |
| --- | --------------------------------------------------------------- | ----------------------- |
| 1   | Why use `useMemo` for matrix generation?                        | Memoization             |
| 2   | What happens when rows change but columns don't?                | React rendering         |
| 3   | How would you support dynamic matrix dimensions?                | State management        |
| 4   | How would you highlight a selected cell?                        | Derived UI state        |
| 5   | How would you implement cell editing?                           | Controlled components   |
| 6   | How would you implement undo/redo?                              | Immutable state history |
| 7   | How would you optimize a 1000 × 1000 matrix?                    | Virtualization          |
| 8   | How would you support keyboard navigation?                      | Accessibility           |
| 9   | How would you export the matrix to CSV or Excel?                | Data processing         |
| 10  | How would you synchronize matrix changes across multiple users? | Distributed state       |

## **7. Advanced scenario: Matrix editor for a banking application**

Imagine this matrix is now used in a banking application's financial allocation module.

The application supports:

1. 1000 rows and 500 columns.
2. Users can edit individual cells.
3. Row and column totals are calculated automatically.
4. Multiple users can edit the same matrix.
5. Updates arrive through WebSockets.
6. Users can undo and redo changes.
7. API responses can arrive out of order.
8. Users can export the matrix.
9. Some cells are read-only based on permissions.
10. The application must remain responsive.

### **Proposed architecture**

```plaintext
MatrixEditor
│
├── MatrixToolbar
│   ├── AddRow
│   ├── AddColumn
│   ├── Undo
│   ├── Redo
│   └── Export
│
├── MatrixViewport
│   └── VirtualizedMatrix
│       └── MatrixCell
│
├── MatrixSummary
│   ├── RowTotals
│   └── ColumnTotals
│
├── useMatrixState
├── useMatrixHistory
├── useMatrixPermissions
└── useMatrixSync
```

### **Important design decisions**

| Challenge           | Solution                                   |
| ------------------- | ------------------------------------------ |
| 500,000 cells       | Two-dimensional virtualization             |
| Frequent cell edits | Fine-grained state subscriptions           |
| Row/column totals   | Incremental calculations                   |
| Concurrent edits    | Cell-level versioning and OCC              |
| Undo/redo           | Operation-based history                    |
| WebSocket updates   | Versioned events                           |
| Permission changes  | Backend authorization + cache invalidation |
| Large exports       | Background processing                      |
| Stale responses     | Request ID + revision checks               |

## **8. How would you optimize 500,000 cells?**

Rendering all 500,000 cells simultaneously is not practical.

I would use **two-dimensional virtualization**.

For example:

- Total matrix: 1000 × 500.
- Visible viewport: 20 × 15.
- Render approximately 300 visible cells, plus overscan.
- Render additional cells only when scrolling.

[Systems Design Challenge Google Sheets 1 of 2.](https://images.openai.com/static-rsc-4/71x4hBmwIMQkvTn4J0rZZPfhahgE9isyY25JAErSPScPIA8xYvnJIEHL2yLdCdioLIxdEf3Yz6w7DWPYTsHrKo9SBOTxywlYLjAlGPn7BydJNNSjXalL6YmDU-_AGnkRFTTMdV5Jngv5ZxNIGJZrIAInI5p013LQKaFTgS83fig?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/systems-design-challenge-google-sheets-1-2-ricardo-a-morales?utm_source=chatgpt.com)

Other optimizations:

1. Keep matrix data outside individual cell components.
2. Use stable row and column IDs.
3. Update only the changed cell.
4. Use `React.memo` where profiling shows benefit.
5. Avoid recalculating every row and column total after every edit.
6. Use a worker for expensive calculations and large exports.

## **9. How would you handle concurrent cell editing?**

Consider two users editing the same cell.

Initial state:

```javascript
{
  cellId: "R10-C5",
  value: 1000,
  version: 5
}
```

User A changes it to 1200.

User B changes it to 1500.

Both started from version 5.

The backend should use optimistic concurrency control:

```plaintext
User A:
Expected version = 5
New value = 1200
Result = Accepted
New version = 6

User B:
Expected version = 5
New value = 1500
Result = Conflict (409)
```

User B must fetch the latest value and resolve the conflict. Do not silently overwrite User A's change.

For independent cells, updates can succeed independently. For operations affecting row totals, column totals, or financial constraints, the backend must enforce the relevant invariants transactionally.

## **10. Advanced interview challenge**

Now imagine the application has 1000 rows and 500 columns, and multiple users are editing it simultaneously.

**Scenario:**

1. User A edits cell R10-C5.
2. User B edits cell R10-C6.
3. User C changes the entire R10 row.
4. User A goes offline.
5. User B's update reaches the server first.
6. User C's row update reaches the server second.
7. User A reconnects and submits the old cell update.
8. A delayed WebSocket event arrives containing an older matrix revision.

**Your interview question:**

How would you design conflict resolution so that:

- Independent cell edits are preserved.
- Row-level changes do not silently overwrite newer cell edits.
- Offline updates are reconciled safely.
- Older WebSocket events cannot overwrite newer state.
- Undo/redo works correctly across multiple users.
- Row and column totals remain consistent?

This is a strong senior-level exercise because it combines React rendering optimization, immutable state, optimistic concurrency, event ordering, and distributed data consistency.
