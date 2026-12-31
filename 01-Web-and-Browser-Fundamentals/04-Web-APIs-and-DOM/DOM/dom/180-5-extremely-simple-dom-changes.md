# 5. Extremely Simple DOM Changes

Sometimes:

```javascript
button.textContent = "Saved";
```

is faster than:

```jsx
setSaved(true);
```

because React must still:

```text
Create VDOM
Diff
Commit
```

whereas direct DOM performs one update immediately. React's reconciliation process intentionally performs extra work in memory to minimise future DOM mutations.

---

