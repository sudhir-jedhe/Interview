# Productexceptself

```js
function calculateProductExceptSelf(numbers) {
    const arrayLength = numbers.length;
    const productsExceptSelf = new Array(arrayLength).fill(1);

    // Calculate the prefix products
    let prefixProduct = 1;
    for (let index = 0; index < arrayLength; index++) {
        productsExceptSelf[index] = prefixProduct; // Set the prefix product
        prefixProduct *= numbers[index];          // Update the prefix product
    }

    // Calculate the suffix products and multiply with prefix products
    let suffixProduct = 1;
    for (let index = arrayLength - 1; index >= 0; index--) {
        productsExceptSelf[index] *= suffixProduct; // Multiply with the suffix product
        suffixProduct *= numbers[index];            // Update the suffix product
    }

    return productsExceptSelf;
}

// Example usage:
const sampleNumbers = [1, 2, 3, 4];
console.log(calculateProductExceptSelf(sampleNumbers)); // Output: [24, 12, 8, 6]



To solve the **Product of Array Except Self** problem in **$O(n)$ time** without using the division operator, calculate the prefix (left) products and suffix (right) products for each position.

---

### Optimal Solution: $O(n)$ Time, $O(1)$ Extra Space

Instead of creating separate prefix and suffix arrays, use the output array to store the prefix products, then use a single variable to multiply the suffix products in reverse.

```javascript
function calculateProductExceptSelf(numbers) {
  const arrayLength = numbers.length;
  const productsExceptSelf = new Array(arrayLength);

  // Step 1: Compute prefix products directly into productsExceptSelf array
  // productsExceptSelf[index] will contain the product of all elements to the left of index
  productsExceptSelf[0] = 1;
  for (let index = 1; index < arrayLength; index++) {
    productsExceptSelf[index] =
      productsExceptSelf[index - 1] * numbers[index - 1];
  }

  // Step 2: Compute suffix products on the fly from right to left
  // Multiply productsExceptSelf[index] with the product of all elements to the right of index
  let suffixProduct = 1;
  for (let index = arrayLength - 1; index >= 0; index--) {
    productsExceptSelf[index] = productsExceptSelf[index] * suffixProduct;
    suffixProduct *= numbers[index];
  }

  return productsExceptSelf;
}

// Examples:
console.log(calculateProductExceptSelf([1, 2, 3, 4]));
// Output: [24, 12, 8, 6]

console.log(calculateProductExceptSelf([-1, 1, 0, -3, 3]));
// Output: [0, 0, 9, 0, 0]

```

---

### Step-by-Step Dry Run for `[1, 2, 3, 4]`

1. **Left Pass (Prefix Products):**

* Index 0: `productsExceptSelf[0] = 1`
* Index 1: `productsExceptSelf[1] = 1 * numbers[0] = 1`
* Index 2: `productsExceptSelf[2] = 1 * numbers[1] = 2`
* Index 3: `productsExceptSelf[3] = 2 * numbers[2] = 6`
* Intermediate `productsExceptSelf`: `[1, 1, 2, 6]`

1. **Right Pass (Suffix Products):**

* `suffixProduct = 1`
* Index 3: `productsExceptSelf[3] = 6 * 1 = 6`, then `suffixProduct = 1 * 4 = 4`
* Index 2: `productsExceptSelf[2] = 2 * 4 = 8`, then `suffixProduct = 4 * 3 = 12`
* Index 1: `productsExceptSelf[1] = 1 * 12 = 12`, then `suffixProduct = 12 * 2 = 24`
* Index 0: `productsExceptSelf[0] = 1 * 24 = 24`, then `suffixProduct = 24 * 1 = 24`
* Final `productsExceptSelf`: `[24, 12, 8, 6]`

---

### Complexity Analysis

* **Time Complexity:** $O(n)$ — Two separate passes through the array of length $n$.
* **Auxiliary Space Complexity:** $O(1)$ — Only a single variable (`suffixProduct`) is used; the output array does not count toward auxiliary space complexity.
* **Handles Zeroes Automatically:** Works without crashing or branching logic even if the array contains one or multiple zeroes.
