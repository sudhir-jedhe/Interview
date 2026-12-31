# 21 Quick Questions That Will Trick You

### 11. 21 Quick Questions That Will Trick You

```javascript
1.  typeof NaN                      // "number"
2.  typeof null                     // "object"
3.  typeof (() => {})               // "function"
4.  typeof (class {})               // "function"
5.  0.1 + 0.2 === 0.3               // false (IEEE 754 precision: 0.30000000000000004)
6.  [1, 2, 3] + [4, 5, 6]           // "1,2,34,5,6" (arrays coerce to strings)
7.  {} + []                         // 0 (in raw REPL, {} is treated as an empty block, +[] is 0)
8.  [] + {}                         // "[object Object]"
9.  true + false                    // 1 (1 + 0)
10. +true                           // 1
11. !"false"                        // false (non-empty strings are truthy)
12. 1 < 2 < 3                       // true  ((1 < 2) -> true -> 1 < 3 -> true)
13. 3 > 2 > 1                       // false ((3 > 2) -> true -> 1 > 1 -> false)
14. Math.min() > Math.max()         // true  (Infinity > -Infinity)
15. parseInt(0.0000005)             // 5     (scientific notation "5e-7" -> parses leading '5')
16. [10, 1, 5].sort()               // [1, 10, 5] (default sort is lexicographical)
17. [] == ![]                       // true
18. Array(3)                        // [empty x 3] (sparse array with no indices)
19. (function(){ return typeof arguments; })() // "object"
20. [1, 2, 3].map(parseInt)         // [1, NaN, NaN] (passes element, index, array as args)
21. null instanceof Object          // false

```

---

