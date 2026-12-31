# 5. Data Flow Diagram

## Compound Pattern

```txt
Parent Component
      ↓
Provides Context
      ↓
Children Read Context
      ↓
Consumer Composes Freely
```

## Render Props

```txt
Parent Component
      ↓
Passes state to function
      ↓
Consumer renders based on args
      ↓
Manual layout
```

---

# 6. Complexity Analysis

## Compound Pattern

- Time: O(children)
- State: O(1)
- Great for scaling

## Render Props

- Time: O(children)
- State: Same
- Hard to scale API

---

