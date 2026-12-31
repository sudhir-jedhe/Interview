# Gallery Performance Optimisation with Virtualization

Suppose:

```txt
10,000 images
```

Current gallery renders:

```txt
10,000 DOM nodes
```

Problem:

```txt
Slow scrolling
High memory
Long render times
```

---

## Solution: Virtualization

Use:

```bash
npm install react-window
```

Instead of:

```jsx
images.map(...)
```

Use:

```jsx
import { FixedSizeGrid } from "react-window";
```

### Concept

Without Virtualization:

```txt
10,000 images
↓
10,000 DOM Nodes
```

With Virtualization:

```txt
10,000 images
↓
Only 20–50 visible DOM Nodes
```

---

## Example

```jsx
import { FixedSizeGrid } from "react-window";

<FixedSizeGrid
  columnCount={4}
  columnWidth={250}
  rowCount={Math.ceil(images.length / 4)}
  rowHeight={250}
  width={1000}
  height={600}
>
  {Cell}
</FixedSizeGrid>;
```

---

