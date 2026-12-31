# **10. BigInt and Type Coercion**

BigInt has special rules.

JavaScript does not allow implicit mixing of BigInt and Number in arithmetic operations.

```js
console.log(10n + 20n);
// 30n

console.log(10n + 20);
// TypeError
```

Explicit conversion is possible:

```js
console.log(10n + BigInt(20));
// 30n

console.log(Number(10n) + 20);
// 30
```

Equality has different rules:

```js
console.log(10n == 10);
// true

console.log(10n === 10);
// false

console.log(10n < 20);
// true
```

**Interview takeaway:** BigInt and Number can be compared using relational operators and loose equality in appropriate cases, but they cannot be mixed directly in arithmetic addition.

