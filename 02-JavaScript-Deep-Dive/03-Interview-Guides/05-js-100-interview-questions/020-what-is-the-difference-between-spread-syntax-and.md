# Question 20: What is the difference between spread syntax and rest syntax in JavaScript?

### Question 20: What is the difference between spread syntax and rest syntax in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** Both use `...`, but **spread** unpacks/expands elements into individual items, while **rest** collects multiple remaining elements or properties into a single array or object.
- **Detailed Explanation:**
- **Spread (`...`):** Used in array literals (`[...a, ...b]`), object literals (`{ ...obj }`), and function calls (`Math.max(...nums)`).
- **Rest (`...`):** Used in function parameter lists (`function fn(first, ...others)`) and destructuring patterns (`const [head, ...tail] = arr`).

- **Example:**

```javascript
// Spread: expands array into arguments
const nums = [3, 7, 2];
console.log(Math.max(...nums)); // 7

// Rest: collects remaining arguments into an array
function logScores(winner, ...runnersUp) {
  console.log(winner, runnersUp); // "Ada", ["Grace", "Linus"]
}
logScores("Ada", "Grace", "Linus");
```

- **Common Trap:** Object and array spread create **shallow copies**—nested objects still share references with the original.

---

