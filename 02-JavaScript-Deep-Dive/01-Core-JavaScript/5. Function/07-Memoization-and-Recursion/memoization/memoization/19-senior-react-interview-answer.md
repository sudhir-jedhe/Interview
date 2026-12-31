# Senior React Interview Answer

> `useMemo` memoizes expensive computed values and recalculates them only when dependencies change. `useCallback` memoizes function references to avoid unnecessary function recreation. `React.memo` memoizes a component and prevents re-rendering when props remain unchanged. In production React applications, these techniques are used together—`React.memo` for child components, `useCallback` for event handlers, and `useMemo` for expensive calculations such as filtering, sorting, aggregation, and large dataset transformations. [\[ManviShahResume 6 \| PDF\]](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ManviShahResume%206.pdf?web=1), [\[ManviShahResume \| PDF\]](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/Shared%20Documents/General/ManviShahResume.pdf?web=1)

### 19. How do you implement memoization in JavaScript?

**Memoization** is a technique to optimize performance by caching function results and returning the cached result when the same inputs are encountered.

Example:

```javascript
const memoize = (func) => {
  const cache = {};
  return (arg) => {
    if (cache[arg]) return cache[arg];
    const result = func(arg);
    cache[arg] = result;
    return result;
  };
};
```

************************

