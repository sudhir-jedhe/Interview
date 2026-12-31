# 1. What is Memoization?

Without memoization:

```javascript
calculate(5);
calculate(5);
calculate(5);
```

```text
Calculation happens 3 times
```

With memoization:

```javascript
calculate(5);
calculate(5);
calculate(5);
```

```text
Calculation happens once
Cached result returned
```

***

