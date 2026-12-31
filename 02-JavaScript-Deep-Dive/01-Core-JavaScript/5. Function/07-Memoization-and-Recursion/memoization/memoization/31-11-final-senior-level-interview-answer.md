# **11. Final senior-level interview answer**

A strong interview response would be:

> Memoization is a performance optimization technique where we cache the results of expensive function calls and reuse them when the same inputs are provided.
>
> In JavaScript, I can implement memoization using closures and a cache such as a Map. For functions with multiple arguments, I need a reliable cache-key strategy.
>
> In React, I use `useMemo` to cache expensive computed values, `useCallback` to preserve function references, and `React.memo` to skip unnecessary child component renders when props are unchanged.
>
> In real-world applications, I might use these techniques for large product lists, dashboard calculations, data tables, and expensive child components.
>
> However, I don't apply memoization everywhere. I first identify performance bottlenecks using React DevTools Profiler and optimize only where it provides measurable benefits.

