# Approach 1: Using XOR Operation (For Problem 1 - Single Number Appears Once)

### **Approach 1: Using XOR Operation (For Problem 1 - Single Number Appears Once)**

The first case you're showing (`[4, 1, 2, 1, 2]`) is a variation of a typical problem where every element appears twice except one, which appears once. This can be solved using **XOR** since XOR has properties that help eliminate pairs:

#### XOR Properties

1. \( x \oplus x = 0 \) (XOR of a number with itself is 0)
2. \( x \oplus 0 = x \) (XOR of a number with 0 is the number itself)
3. XOR is **commutative** and **associative**, so the order of operations doesn't matter.

With the above properties, if you XOR all the elements in the array, the result will be the element that appears once, because all the pairs will cancel out (XORing a number with itself results in 0).

<details><summary>Show Solution</summary>


```javascript
function singleNumber(nums) {
  let result = 0;
  for (let num of nums) {
    result ^= num; // XOR each number
  }
  return result;
}

const nums = [4, 1, 2, 1, 2];
console.log(singleNumber(nums)); // Output: 4
```


</details>

