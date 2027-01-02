# Problem 1: Maximum Product of Two Numbers (Pair)

The solution depends on whether you need the **maximum product of any pair (two numbers)** or the **maximum product of a contiguous subarray**.

---

### Problem 1: Maximum Product of Two Numbers (Pair)

The maximum product of two numbers comes from either:

1. The **two largest positive numbers**, or
2. The **two smallest (most negative) numbers** (since negative $\times$ negative = positive).

#### Single-Pass Solution ($O(n)$ Time, $O(1)$ Space)

```javascript
function findMaxPairProduct(numbers) {
  if (numbers.length < 2) return null;

  let largestNumber = -Infinity,
    secondLargestNumber = -Infinity;
  let smallestNumber = Infinity,
    secondSmallestNumber = Infinity;

  for (const currentNumber of numbers) {
    // Track two largest numbers
    if (currentNumber > largestNumber) {
      secondLargestNumber = largestNumber;
      largestNumber = currentNumber;
    } else if (currentNumber > secondLargestNumber) {
      secondLargestNumber = currentNumber;
    }

    // Track two smallest numbers (for negative * negative)
    if (currentNumber < smallestNumber) {
      secondSmallestNumber = smallestNumber;
      smallestNumber = currentNumber;
    } else if (currentNumber < secondSmallestNumber) {
      secondSmallestNumber = currentNumber;
    }
  }

  return Math.max(
    largestNumber * secondLargestNumber,
    smallestNumber * secondSmallestNumber
  );
}

// Examples:
console.log(findMaxPairProduct([1, 10, -5, 1, -100])); // 500  (-5 * -100)
console.log(findMaxPairProduct([5, 20, 2, 4, 30]));     // 600  (20 * 30)
console.log(findMaxPairProduct([-1, -2, -3, -4]));     // 12   (-3 * -4)

```

---

### Problem 2: Maximum Product Subarray (Contiguous)

For a contiguous slice of an array, a negative number can flip a small minimum into a large maximum. We maintain both the **running maximum** and **running minimum** at each position.

#### Dynamic Programming Solution ($O(n)$ Time, $O(1)$ Space)

```javascript
function findMaxSubarrayProduct(numbers) {
  if (numbers.length === 0) return 0;

  let runningMaxProduct = numbers[0];
  let runningMinProduct = numbers[0];
  let globalMaxProduct = numbers[0];

  for (let index = 1; index < numbers.length; index++) {
    const currentNumber = numbers[index];

    // If negative, multiplying by it swaps max and min
    if (currentNumber < 0) {
      const previousMaxProduct = runningMaxProduct;
      runningMaxProduct = runningMinProduct;
      runningMinProduct = previousMaxProduct;
    }

    runningMaxProduct = Math.max(
      currentNumber,
      runningMaxProduct * currentNumber
    );
    runningMinProduct = Math.min(
      currentNumber,
      runningMinProduct * currentNumber
    );

    globalMaxProduct = Math.max(globalMaxProduct, runningMaxProduct);
  }

  return globalMaxProduct;
}

// Examples:
console.log(findMaxSubarrayProduct([2, 3, -2, 4]));       // 6   ([2, 3])
console.log(findMaxSubarrayProduct([-2, 0, -1]));         // 0   ([0])
console.log(findMaxSubarrayProduct([-2, 3, -4]));         // 24  ([-2, 3, -4])
console.log(findMaxSubarrayProduct([-1, -2, -3, 0]));     // 6   ([-2, -3])

```

---

### Complexity Summary

| Variation                | Time Complexity | Space Complexity |
| ------------------------ | --------------- | ---------------- |
| **Max Pair Product**     | $O(n)$          | $O(1)$           |
| **Max Subarray Product** | $O(n)$          | $O(1)$           |
