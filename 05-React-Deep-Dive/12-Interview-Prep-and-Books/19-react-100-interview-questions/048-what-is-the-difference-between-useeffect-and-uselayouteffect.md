# Question 48: What is the difference between useEffect and useLayoutEffect?

### Question 48: What is the difference between `useEffect` and `useLayoutEffect`?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `useEffect` runs asynchronously **after** the browser paints the screen, whereas `useLayoutEffect` runs synchronously after DOM mutations **before** the browser paints—allowing DOM measurements and visual adjustments without flicker.
- **Detailed Comparison:**

| Concern              | `useEffect`                       | `useLayoutEffect`                                                              |
| -------------------- | --------------------------------- | ------------------------------------------------------------------------------ |
| **Execution Timing** | Asynchronous, after browser paint | Synchronous, after DOM update & before paint                                   |
| **Blocks Painting?** | No                                | Yes (can degrade INP/frame rate if slow)                                       |
| **Primary Use Case** | Data sync, subscriptions, timers  | Measuring DOM geometry (`getBoundingClientRect`) to position tooltips/popovers |
| **Default Choice?**  | Yes (99% of cases)                | Only when preventing visual layout flicker                                     |

- **Example:**

```js
function Tooltip({ targetRef }) {
  const tipRef = useRef(null);

  useLayoutEffect(() => {
    const { bottom } = targetRef.current.getBoundingClientRect();
    tipRef.current.style.top = `${bottom + 8}px`; // Positioned before user sees frame
  }, [targetRef]);

  return <div ref={tipRef}>Tooltip</div>;
}
```

- **Performance Caution:** Never use `useLayoutEffect` by default—it blocks browser painting and triggers warnings during SSR.

---
