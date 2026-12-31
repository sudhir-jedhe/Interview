# 12. Interview Follow-up Questions

### Q1. Difference between Controlled and Uncontrolled Accordion?

**Uncontrolled**:

Accordion manages its own open state.

**Controlled**:

Parent manages `isOpen`.

---

### Q2. How would you animate open/close?

```txt
max-height transition
```

or use:

```txt
framer-motion
```

Example:

```jsx
<motion.div
  initial={{
    height: 0,
  }}
  animate={{
    height: isOpen ? "auto" : 0,
  }}
/>
```

---

### Q3. What happens for very large content?

`max-height` should be dynamic.

Use `ref` to measure real height.

Example:

```js
contentRef.current.scrollHeight;
```

Then apply:

```jsx
style={{
  maxHeight: `${height}px`
}}
```

---

### Q4. How to make it Server-Component friendly?

Use CSS-only accordion:

&lt;details&gt;&nbsp; &lt;summary&gt;Title&lt;/summary&gt;&nbsp; Content&lt;/details&gt;![Visualization](../../../../Assets/images/extracted/12-12-interview-follow-up-questions-c05085ba-01.png)

No JS required.

---

