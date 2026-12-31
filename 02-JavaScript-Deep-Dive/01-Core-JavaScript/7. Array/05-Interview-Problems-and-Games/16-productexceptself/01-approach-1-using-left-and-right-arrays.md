# Approach 1: Using Left and Right Arrays

### Approach 1: Using Left and Right Arrays

The first solution uses two auxiliary arrays (`left` and `right`) to store the cumulative product of elements to the left and right of the current element, respectively.

#### Steps

1. **Create two auxiliary arrays** (`left` and `right`), both initialized with 1.
2. **Calculate the left products**: For each element, calculate the product of all elements to its left and store it in the `left` array.
3. **Calculate the right products**: For each element, calculate the product of all elements to its right and store it in the `right` array.
4. **Multiply left and right products** for each index to get the final result.

#### Code

```javascript
function productExceptSelf(nums) {
    const n = nums.length;
    const left = new Array(n).fill(1);  // Left product array
    const right = new Array(n).fill(1); // Right product array
    const result = new Array(n);

    // Calculate left products
    for (let i = 1; i < n; i++) {
        left[i] = left[i - 1] * nums[i - 1];
    }

    // Calculate right products
    for (let i = n - 2; i >= 0; i--) {
        right[i] = right[i + 1] * nums[i + 1];
    }

    // Calculate final result
    for (let i = 0; i < n; i++) {
        result[i] = left[i] * right[i];
    }

    return result;
}

// Example usage:
console.log(productExceptSelf([1, 2, 3, 4])); // Output: [24, 12, 8, 6]
console.log(productExceptSelf([-1, 1, 0, -3, 3])); // Output: [0, 0, 9, 0, 0]
```

<details><summary>Show Output</summary>


```javascript
[24, 12, 8, 6]
[0, 0, 9, 0, 0]
```


</details>

