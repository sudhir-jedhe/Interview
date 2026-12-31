# 3. Common Memoization Interview Questions

### Q1. What is Memoization?

<details><summary>Show Answer</summary>


```text
Caching previously computed results
to avoid unnecessary recalculation.
```


</details>

***

### Q2. Difference Between useMemo and useCallback?

<details><summary>Show Answer</summary>


```text
useMemo → Memoizes a Value

useCallback → Memoizes a Function
```


</details>

***

### Q3. Difference Between React.memo and useMemo?

<details><summary>Show Answer</summary>


```text
React.memo
→ Component-level memoization

useMemo
→ Value-level memoization
```


</details>

***

### Q4. Difference Between React.memo and useCallback?

<details><summary>Show Answer</summary>


```text
React.memo
→ Prevents Child Re-render

useCallback
→ Prevents Function Re-creation
```


</details>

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

