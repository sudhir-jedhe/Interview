# Explanation of the Code

The code you've written is a function `sumOfMultiples` that calculates the sum of all numbers up to `upperLimit` which are divisible by 3, 5, or 7.

### Explanation of the Code

```javascript
export function sumOfMultiples(upperLimit) {
  let totalSum = 0;

  for (let currentNumber = 1; currentNumber <= upperLimit; currentNumber++) {
    if (currentNumber % 3 === 0 || currentNumber % 5 === 0 || currentNumber % 7 === 0) {
      totalSum += currentNumber;
    }
  }

  return totalSum;
}
```

#### **How the Function Works**

1. **Initialize a variable `totalSum`**:
   - This variable will keep track of the cumulative sum of all numbers up to `upperLimit` that are divisible by 3, 5, or 7.

2. **Loop through numbers from 1 to `upperLimit`**:
   - A `for` loop iterates from `currentNumber = 1` to `currentNumber = upperLimit`.

3. **Check divisibility**:
   - Inside the loop, it checks whether the current number `currentNumber` is divisible by 3, 5, or 7 using the modulo (`%`) operator.
   - If any of the conditions are true (i.e., `currentNumber % 3 === 0`, `currentNumber % 5 === 0`, or `currentNumber % 7 === 0`), it adds the number `currentNumber` to `totalSum`.

4. **Return the sum**:
   - After the loop ends, the function returns the total sum of all valid multiples.

### Example Walkthrough

For `upperLimit = 20`, the numbers from `1` to `20` that are divisible by 3, 5, or 7 are:

- **Multiples of 3**: 3, 6, 9, 12, 15, 18
- **Multiples of 5**: 5, 10, 15, 20
- **Multiples of 7**: 7, 14

If we combine all the unique numbers divisible by 3, 5, or 7:

- **Unique numbers**: 3, 5, 6, 7, 9, 10, 12, 14, 15, 18, 20

Now, let's calculate the sum:

```text
3 + 5 + 6 + 7 + 9 + 10 + 12 + 14 + 15 + 18 + 20 = 98
```

So, the output of `sumOfMultiples(20)` will be `98`.

### Example Code Execution

```javascript
const upperLimit = 20;
console.log(sumOfMultiples(upperLimit)); // Output: 98
```

This call will output:

```text
98
```

### Time Complexity

- **Time Complexity**: `O(n)`
  - The function iterates through each number from 1 to `upperLimit`, performing constant time operations for each iteration. Therefore, the time complexity is linear with respect to `upperLimit`.

- **Space Complexity**: `O(1)`
  - The function uses a constant amount of space, only storing `totalSum` and the loop variable `currentNumber`.

### Optimizing the Function (Using Inclusion-Exclusion Principle)

Currently, the function calculates the sum by iterating through all numbers from 1 to `upperLimit`. However, this can be inefficient for large values of `upperLimit`. A more optimized approach would be to use the **Inclusion-Exclusion Principle** to avoid counting overlapping multiples (such as numbers divisible by both 3 and 5, like 15).

Here's an optimized version:

```javascript
export function sumOfMultiples(upperLimit) {
  const sumDivisibleBy = (divisor) => {
    const multipleCount = Math.floor(upperLimit / divisor); // The largest integer less than or equal to upperLimit/divisor
    return (divisor * (multipleCount * (multipleCount + 1))) / 2; // Sum of first multipleCount multiples of divisor
  };

  return (
    sumDivisibleBy(3) +
    sumDivisibleBy(5) +
    sumDivisibleBy(7) -
    sumDivisibleBy(15) -
    sumDivisibleBy(21) -
    sumDivisibleBy(35) +
    sumDivisibleBy(105)
  ); // 3*5*7
}
```

This approach calculates the sum of multiples of 3, 5, and 7, and then adjusts for overlap using the Inclusion-Exclusion principle.

#### **Key Points of the Optimized Version**

- **`sumDivisibleBy(divisor)`**: Calculates the sum of multiples of `divisor` up to `upperLimit`.
- **Inclusion-Exclusion**: It accounts for numbers divisible by both 3, 5, and 7 by subtracting the sums of their pairwise multiples, and adding back the sum of numbers divisible by 3 *5* 7 (i.e., 105).

The performance improvement comes from directly computing the sum of multiples without having to iterate through every number up to `upperLimit`.

### Conclusion

The original function works fine for small values of `upperLimit`, but for large `upperLimit`, using the Inclusion-Exclusion principle can drastically improve performance. This is an example of how mathematical principles can be applied to optimize simple iterative solutions.
