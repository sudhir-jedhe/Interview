# 3. Common Memoization Interview Questions

### Q1. What is Memoization?

> **Answer:**

```text
Caching previously computed results
to avoid unnecessary recalculation.
```

***

### Q2. Difference Between useMemo and useCallback?

> **Answer:**

```text
useMemo → Memoizes a Value

useCallback → Memoizes a Function
```

***

### Q3. Difference Between React.memo and useMemo?

> **Answer:**

```text
React.memo
→ Component-level memoization

useMemo
→ Value-level memoization
```

***

### Q4. Difference Between React.memo and useCallback?

> **Answer:**

```text
React.memo
→ Prevents Child Re-render

useCallback
→ Prevents Function Re-creation
```

***

### Q5. Can useMemo Improve Everything?

❌ No.

Bad:

```jsx
const value =
  useMemo(
    () => count + 1,
    [count]
  );
```

Reason:

```text
Calculation is cheap.
Memoization overhead > benefit.
```

***

### Q6. Real-world useMemo Example?

```text
Product Filtering
Sorting
Cart Total
Analytics Dashboard
Large Table Processing
```

***

### Q7. Real-world React.memo Example?

```text
User Card
Product Card
Navigation Menu
Large Data Table Row
Dashboard Widgets
```

***

### Q8. How to Verify Memoization Worked?

Use:

```text
React DevTools
↓
Profiler
↓
Flame Graph
```

The interview evaluations specifically mention using React DevTools Profiler and flame graphs to identify unnecessary re-renders and verify optimisation effectiveness. [\[ManviShahResume 6 \| PDF\]](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ManviShahResume%206.pdf?web=1)

***

