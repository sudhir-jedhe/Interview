# Solution 1: Row Virtualization (Most Important)

## Core Idea

Render only visible rows.

Example:

```text
Total Rows: 50,000

Visible Rows: 30
Overscan: 10

DOM Rows:
≈ 40
```

instead of:

```text
DOM Rows:
50,000
```

Virtualization libraries render only rows inside the viewport and dynamically add/remove rows as the user scrolls. [1](https://www.ag-grid.com/angular-data-grid/dom-virtualisation/)[3](https://mui.com/x/react-data-grid/virtualization/)

---

## Visual Example

### Without Virtualization

```text
DOM
├── Row 1
├── Row 2
├── Row 3
...
├── Row 50000
```

### With Virtualization

```text
DOM
├── Row 2050
├── Row 2051
├── Row 2052
...
├── Row 2080
```

Only visible rows exist.

---

