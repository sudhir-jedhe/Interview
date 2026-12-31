# 2. How to Optimise React for Animation-Heavy UIs

Architects rarely choose:

```text
React OR Canvas
```

They combine them.

---

## Strategy #1: Keep React Out of Animation Loops

Bad:

```jsx
setX(x + 1);
```

60 times per second.

Good:

```javascript
requestAnimationFrame(update);
```

Use refs:

```jsx
const boxRef = useRef();
```

```javascript
boxRef.current.style.transform = `translateX(${x}px)`;
```

No React render required.

---

## Strategy #2: Animate with CSS Transforms

Prefer:

```css
transform
opacity
```

instead of:

```css
top
left
width
height
```

Benefits:

✅ GPU accelerated

✅ Less layout work

✅ Smoother rendering

---

## Strategy #3: React.memo()

```jsx
const Particle = React.memo(Component);
```

Prevents unnecessary renders.

React's rendering performance guidance highlights built-in optimisation mechanisms such as memoisation. [1](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)

---

## Strategy #4: useMemo()

```jsx
const data = useMemo(computeData, [input]);
```

Avoid expensive recalculations.

---

## Strategy #5: useCallback()

```jsx
const handleMove = useCallback(() => {}, []);
```

Reduces handler recreation.

---

## Strategy #6: Virtualisation

For:

```text
100,000 rows
```

Use:

```text
react-window
react-virtualized
AG Grid
```

Render only visible items.

---

## Strategy #7: Concurrent Features

Modern React supports:

```jsx
startTransition();
```

and

```jsx
useTransition();
```

to mark non-urgent updates.

React's internal Fiber architecture supports prioritised rendering and concurrent scheduling. [1](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/00-executive-summary-ReactCodeBase.pdf?web=1)

Example:

```jsx
startTransition(() => {
   setFilteredRows(...)
});
```

The UI remains responsive while React processes lower-priority work.

---

## Strategy #8: Move Graphics to Canvas/WebGL

Best practice:

```text
React
 ├─ Toolbar
 ├─ Settings
 ├─ Filters
 └─ Layout

Canvas/WebGL
 └─ Graphics Engine
```

This is how many high-performance products are architected.

---

