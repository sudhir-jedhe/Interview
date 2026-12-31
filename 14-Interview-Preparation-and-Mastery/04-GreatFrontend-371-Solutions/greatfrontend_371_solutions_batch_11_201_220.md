# GreatFrontEnd 371 Solutions — Batch 11 (Questions 201–220)

This file covers questions **201 to 220** with their title, question description, input/output examples, and JavaScript implementations.

## 201. Bit Counting

**Meta:** Free · Algo coding · Easy

### Question Description

Given an integer `n`, return an array `ans` of length `n + 1` where `ans[i]` is the number of `1` bits in the binary representation of `i`.

### Input / Output

* **Input:** `countBits(5)`
* **Output:** `[0, 1, 1, 2, 1, 2]`

### Solution (JS)

```javascript
export function countBits(n) {
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    dp[i] = dp[i >> 1] + (i & 1);
  }
  return dp;
}
```

## 202. Bit Reversal

**Meta:** Free · Algo coding · Easy

### Question Description

Reverse the bits of a given 32-bit unsigned integer.

### Input / Output

* **Input:** `reverseBits(43261596)`
* **Output:** `964176192`

### Solution (JS)

```javascript
export function reverseBits(n) {
  let result = 0;
  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1);
    n >>>= 1;
  }
  return result >>> 0;
}
```

## 203. Count Set Bits in a Binary Number

**Meta:** Free · Algo coding · Easy

### Question Description

Given an unsigned integer `n`, return the number of `1` bits (Hamming weight) in its binary representation.

### Input / Output

* **Input:** `countSetBits(11)` (binary `1011`)
* **Output:** `3`

### Solution (JS)

```javascript
export function countSetBits(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;
    count++;
  }
  return count;
}
```

## 204. Find Element in Rotated Array

**Meta:** Free · Algo coding · Medium

### Question Description

Given a rotated sorted array of unique integers `nums` and a `target`, return the index of `target`, or `-1` if it is not found, in $O(\log n)$ time.

### Input / Output

* **Input:** `searchRotated([4, 5, 6, 7, 0, 1, 2], 0)`
* **Output:** `4`

### Solution (JS)

```javascript
export function searchRotated(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = (left + right) >> 1;
    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) {
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}
```

## 205. Find Missing Number in Sequence

**Meta:** Free · Algo coding · Easy

### Question Description

Given an array containing `n` distinct numbers taken from `[0, n]`, find and return the one number missing from the array.

### Input / Output

* **Input:** `missingNumber([3, 0, 1])`
* **Output:** `2`

### Solution (JS)

```javascript
export function missingNumber(nums) {
  let result = nums.length;
  for (let i = 0; i < nums.length; i++) {
    result ^= i ^ nums[i];
  }
  return result;
}
```

## 206. Linked List Detect Cycle

**Meta:** Free · Algo coding · Easy

### Question Description

Given the `head` of a singly linked list, determine if the linked list contains a cycle using $O(1)$ extra space.

### Input / Output

* **Input:** `head` of linked list (with or without a cycle)
* **Output:** `boolean`

### Solution (JS)

```javascript
export function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }

  return false;
}
```

## 207. Smallest Element in Rotated Sorted Array

**Meta:** Free · Algo coding · Medium

### Question Description

Given a rotated sorted array of unique integers `nums`, find and return the minimum element in $O(\log n)$ time.

### Input / Output

* **Input:** `findMin([3, 4, 5, 1, 2])`
* **Output:** `1`

### Solution (JS)

```javascript
export function findMin(nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = (left + right) >> 1;
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return nums[left];
}
```

## 208. Sum Without Addition

**Meta:** Free · Algo coding · Medium

### Question Description

Calculate the sum of two integers `a` and `b` without using the `+` or `-` operators.

### Input / Output

* **Input:** `getSum(5, 7)`
* **Output:** `12`

### Solution (JS)

```javascript
export function getSum(a, b) {
  while (b !== 0) {
    const carry = (a & b) << 1;
    a = a ^ b;
    b = carry;
  }
  return a;
}
```

## 209. Triplet Sum

**Meta:** Free · Algo coding · Medium

### Question Description

Given an integer array `nums`, return all unique triplets `[nums[i], nums[j], nums[k]]` with distinct indices such that their sum is `0`.

### Input / Output

* **Input:** `threeSum([-1, 0, 1, 2, -1, -4])`
* **Output:** `[[-1, -1, 2], [-1, 0, 1]]`

### Solution (JS)

```javascript
export function threeSum(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < sorted.length - 2; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;

    let left = i + 1;
    let right = sorted.length - 1;

    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];
      if (sum === 0) {
        result.push([sorted[i], sorted[left], sorted[right]]);
        while (left < right && sorted[left] === sorted[left + 1]) left++;
        while (left < right && sorted[right] === sorted[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}
```

## 210. Maximum Sum in Contiguous Array

**Meta:** Free · Algo coding · Medium

### Question Description

Find the contiguous subarray with the largest sum and return its sum (Kadane's Algorithm).

### Input / Output

* **Input:** `maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])`
* **Output:** `6` (`[4, -1, 2, 1]`)

### Solution (JS)

```javascript
export function maxSubArray(nums) {
  let currSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currSum = Math.max(nums[i], currSum + nums[i]);
    maxSum = Math.max(maxSum, currSum);
  }

  return maxSum;
}
```

## 211. Optimal Stock Trading

**Meta:** Free · Algo coding · Easy

### Question Description

Given an array `prices` where `prices[i]` is the stock price on day `i`, find the maximum profit achievable from one buy followed by one sell.

### Input / Output

* **Input:** `maxProfit([7, 1, 5, 3, 6, 4])`
* **Output:** `5` (buy at `1`, sell at `6`)

### Solution (JS)

```javascript
export function maxProfit(prices) {
  let minPrice = Infinity;
  let bestProfit = 0;

  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    bestProfit = Math.max(bestProfit, price - minPrice);
  }

  return bestProfit;
}
```

## 212. Array Product Excluding Current

**Meta:** Free · Algo coding · Medium

### Question Description

Given an integer array `nums`, return an array `res` where `res[i]` equals the product of all elements of `nums` except `nums[i]`, without using division.

### Input / Output

* **Input:** `productExceptSelf([1, 2, 3, 4])`
* **Output:** `[24, 12, 8, 6]`

### Solution (JS)

```javascript
export function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;
}
```

## 213. Find Duplicates in Array

**Meta:** Free · Algo coding · Easy

### Question Description

Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every element is distinct.

### Input / Output

* **Input:** `containsDuplicate([1, 2, 3, 1])`
* **Output:** `true`

### Solution (JS)

```javascript
export function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}
```

## 214. Maximum Product in Contiguous Array

**Meta:** Free · Algo coding · Medium

### Question Description

Find the contiguous subarray within `nums` that has the largest product and return that product.

### Input / Output

* **Input:** `maxProduct([2, 3, -2, 4])`
* **Output:** `6` (`[2, 3]`)

### Solution (JS)

```javascript
export function maxProduct(nums) {
  let result = Math.max(...nums);
  let curMin = 1;
  let curMax = 1;

  for (const n of nums) {
    const temp = curMax * n;
    curMax = Math.max(n * curMax, n * curMin, n);
    curMin = Math.min(temp, n * curMin, n);
    result = Math.max(result, curMax);
  }

  return result;
}
```

## 215. Maximum Water Trapped Between Walls

**Meta:** Free · Algo coding · Medium

### Question Description

Given an array `height` representing vertical lines, find two lines that together with the x-axis form a container holding the most water.

### Input / Output

* **Input:** `maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])`
* **Output:** `49`

### Solution (JS)

```javascript
export function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    best = Math.max(best, area);
    if (height[left] < height[right]) left++;
    else right--;
  }

  return best;
}
```

## 216. Pair Sum

**Meta:** Free · Algo coding · Easy

### Question Description

Given an array of integers `nums` and a `target`, return the indices of the two numbers that add up to `target`.

### Input / Output

* **Input:** `pairSum([2, 7, 11, 15], 9)`
* **Output:** `[0, 1]`

### Solution (JS)

```javascript
export function pairSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}
```

## 217. Binary Tree

**Meta:** Free · Algo coding · Medium

### Question Description

Implement a `BinaryTree` data structure supporting level-order insertion, inorder traversal, preorder traversal, and postorder traversal.

### Input / Output

* **Input:** `tree.insert(1); tree.insert(2); tree.insert(3); tree.inorder();`
* **Output:** `[2, 1, 3]`

### Solution (JS)

```javascript
class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

export class BinaryTree {
  constructor() {
    this.root = null;
  }

  insert(val) {
    const node = new TreeNode(val);
    if (!this.root) {
      this.root = node;
      return;
    }
    const queue = [this.root];
    while (queue.length > 0) {
      const curr = queue.shift();
      if (!curr.left) {
        curr.left = node;
        return;
      }
      if (!curr.right) {
        curr.right = node;
        return;
      }
      queue.push(curr.left, curr.right);
    }
  }

  inorder(node = this.root, res = []) {
    if (!node) return res;
    this.inorder(node.left, res);
    res.push(node.val);
    this.inorder(node.right, res);
    return res;
  }

  preorder(node = this.root, res = []) {
    if (!node) return res;
    res.push(node.val);
    this.preorder(node.left, res);
    this.preorder(node.right, res);
    return res;
  }

  postorder(node = this.root, res = []) {
    if (!node) return res;
    this.postorder(node.left, res);
    this.postorder(node.right, res);
    res.push(node.val);
    return res;
  }
}
```

## 218. Negate

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a function `negate(func)` that returns a new function which invokes `func` with the same arguments and `this` context and returns the logical negation of its result.

### Input / Output

* **Input:** `const isOdd = negate((n) => n % 2 === 0); isOdd(3);`
* **Output:** `true`

### Solution (JS)

```javascript
export function negate(func) {
  return function (...args) {
    return !func.apply(this, args);
  };
}
```

## 219. Conforms To

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `conformsTo(object, source)` to check if `object` conforms to `source` by invoking the predicate properties of `source` with the corresponding property values of `object`.

### Input / Output

* **Input:** `conformsTo({ a: 1, b: 2 }, { b: (n) => n > 1 })`
* **Output:** `true`

### Solution (JS)

```javascript
export function conformsTo(object, source) {
  return Object.keys(source).every((key) => {
    const predicate = source[key];
    return typeof predicate === 'function' ? Boolean(predicate(object[key])) : false;
  });
}
```

## 220. Union By

**Meta:** Premium · JS functions · Medium

### Question Description

Implement `unionBy(iteratee, ...arrays)` to create an array of unique values, in order of first appearance, from all given arrays using `iteratee` to generate the uniqueness criterion.

### Input / Output

* **Input:** `unionBy(Math.floor, [2.1], [1.2, 2.3])`
* **Output:** `[2.1, 1.2]`

### Solution (JS)

```javascript
export function unionBy(iteratee, ...arrays) {
  const seen = new Set();
  const result = [];

  for (const arr of arrays) {
    for (const item of arr) {
      const key = iteratee(item);
      if (!seen.has(key)) {
        seen.add(key);
        result.push(item);
      }
    }
  }

  return result;
}
```
