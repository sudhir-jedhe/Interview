# Why is NaN not equal to itself?

## **40. Why is NaN not equal to itself?**

`NaN` represents an invalid or unrepresentable numeric result.

Its equality semantics are unusual:

```javascript
console.log(NaN === NaN); // false
```

Use:

```javascript
Number.isNaN(NaN); // true
```

Or:

```javascript
Object.is(NaN, NaN); // true
```

This behavior follows JavaScript's numeric equality rules.

