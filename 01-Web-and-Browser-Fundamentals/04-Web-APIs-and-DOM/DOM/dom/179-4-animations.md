# 4. Animations

## Slow Approach

```jsx
setState({
  x: x + 1,
});
```

Every frame:

```text
60 FPS
↓
60 React Renders
↓
60 Diffs
```

---

## Better Approach

```javascript
element.style.transform = `translateX(${x}px)`;
```

inside:

```javascript
requestAnimationFrame();
```

Direct DOM updates can avoid unnecessary React work and align changes with the browser's rendering cycle.

---

## Examples

```text
Drag and Drop
Parallax Effects
Particle Systems
Cursor Tracking
Physics Engines
```

---

