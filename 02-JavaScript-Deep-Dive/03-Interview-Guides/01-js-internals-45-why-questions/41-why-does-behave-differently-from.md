# Why does == behave differently from ===?

## **41. Why does == behave differently from ===?**

`==` performs type coercion when comparing values of different types.

`===` compares without coercing types.

```javascript
console.log(5 == "5"); // true
console.log(5 === "5"); // false
```

Another example:

```javascript
console.log(false == 0); // true
console.log(false === 0); // false
```

Prefer `===` for predictable comparisons.

One useful exception is intentional nullish comparison:

```javascript
if (value == null) {
  // Matches null or undefined
}
```

