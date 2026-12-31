# 1. Canvas Rendering

## Why Direct Manipulation Wins

Canvas is:

```text
Immediate Mode Rendering
```

React cannot efficiently diff:

```text
Pixels
```

because Canvas is not a DOM tree.

Example:

```javascript
ctx.clearRect(0, 0, width, height);

ctx.fillRect(x, y, 100, 100);
```

The browser simply redraws pixels.

Using React for every frame would involve:

```text
State Update
↓
Virtual DOM Creation
↓
Diffing
↓
Canvas Render
```

which adds unnecessary work.

---

## Real-World Examples

### Games

```text
Chess Boards
Racing Games
Strategy Games
```

### Financial Trading

```text
Tick-by-tick Charts
Order Book Heatmaps
```

### Mapping Systems

```text
Google Maps Layers
GIS Viewers
```

### Whiteboards

```text
Miro
Excalidraw
Figma Canvas Areas
```

In these scenarios, drawing directly to Canvas is usually preferable because the primary workload is pixel rendering rather than DOM tree updates.

---

