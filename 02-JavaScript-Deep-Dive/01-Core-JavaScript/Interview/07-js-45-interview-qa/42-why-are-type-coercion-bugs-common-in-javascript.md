# Why are type coercion bugs common in JavaScript?

#### 42. Why are type coercion bugs common in JavaScript?

JavaScript is dynamically and weakly typed. When binary operators (`+`, `-`, `==`) encounter mismatched types, JS follows complex implicit coercion rules (e.g., preference for string concatenation with `+` over numeric addition).

```javascript
console.log('5' + 3); // "53" (String concatenation wins!)
console.log('5' - 3); // 2    (Numeric subtraction wins!)
console.log([] + []); // ""   (Arrays coerced to empty strings)

```

---

