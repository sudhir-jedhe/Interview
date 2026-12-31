# 7. List Virtualization

## Purpose

Only render visible list items.

Reduces:

- DOM nodes
- Reflows
- Memory

---

## Example — react-window

```jsx
import { FixedSizeList } from "react-window";

<FixedSizeList height={400} itemSize={40} itemCount={10000}>
  {({ index, style }) => <div style={style}>Row {index}</div>}
</FixedSizeList>;
```

---

## Used In

- Table libraries
- Chat apps
- Datagrids
- Financial dashboards
- Excel-like apps

---

