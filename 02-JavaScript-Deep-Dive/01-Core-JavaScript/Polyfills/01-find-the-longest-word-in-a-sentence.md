# Find the Longest Word in a Sentence

Here are JavaScript solutions to each of your problems:

### 1. **Find the Longest Word in a Sentence**

```javascript
function longestWord(sentence) {
  const words = sentence.split(' ');
  let longest = '';
  words.forEach(word => {
    if (word.length > longest.length) {
      longest = word;
    }
  });
  return longest;
}
```

### 2. **Check if a String is a Palindrome**

```javascript
function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}
```

### 3. **Remove Duplicates from an Array**

```javascript
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
```

### 4. **Reverse a String Without Using Built-in Methods**

```javascript
function reverseString(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
```

### 5. **Count the Maximum Consecutive 1's in an Array**

```javascript
function maxConsecutiveOnes(arr) {
  let maxCount = 0;
  let currentCount = 0;
  
  arr.forEach(num => {
    if (num === 1) {
      currentCount++;
      maxCount = Math.max(maxCount, currentCount);
    } else {
      currentCount = 0;
    }
  });
  
  return maxCount;
}
```

### 6. **Calculate the Factorial of a Number**

```javascript
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
```

### 7. **Merge and Sort Two Sorted Arrays**

```javascript
function mergeAndSort(arr1, arr2) {
  return arr1.concat(arr2).sort((a, b) => a - b);
}
```

### 8. **Check if the Squared Values of One Array Exist in Another**

```javascript
function checkSquaredExist(arr1, arr2) {
  return arr1.every(num => arr2.includes(num * num));
}
```

### 9. **Determine if One String Can be Rearranged into Another**

```javascript
function canBeRearranged(str1, str2) {
  const sorted1 = str1.split('').sort().join('');
  const sorted2 = str2.split('').sort().join('');
  return sorted1 === sorted2;
}
```

### 10. **Extract Unique Objects from an Array of Objects**

```javascript
function uniqueObjects(arr) {
  const seen = new Set();
  return arr.filter(item => {
    const key = JSON.stringify(item);
    if (!seen.has(key)) {
      seen.add(key);
      return true;
    }
    return false;
  });
}
```

### 11. **Find the Maximum Number in an Array**

```javascript
function findMax(arr) {
  return Math.max(...arr);
}
```

### 12. **Return Even Numbers from an Array**

```javascript
function evenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}
```

### 13. **Check if a Number is Prime**

```javascript
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
```

### 14. **Identify the Largest Number in a Nested Array**

```javascript
function largestInNestedArray(arr) {
  let max = -Infinity;
  arr.forEach(innerArr => {
    const innerMax = Math.max(...innerArr);
    if (innerMax > max) max = innerMax;
  });
  return max;
}
```

### 15. **Generate a Fibonacci Sequence Up to N Terms**

```javascript
function fibonacci(n) {
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}
```

### 16. **Count the Occurrences of Each Character in a String**

```javascript
function countCharacters(str) {
  const count = {};
  str.split('').forEach(char => {
    count[char] = (count[char] || 0) + 1;
  });
  return count;
}
```

### 17. **Sort an Array of Numbers in Ascending Order**

```javascript
function sortAscending(arr) {
  return arr.sort((a, b) => a - b);
}
```

### 18. **Sort an Array of Numbers in Descending Order**

```javascript
function sortDescending(arr) {
  return arr.sort((a, b) => b - a);
}
```

### 20. **Flatten a Deeply Nested Array**

```javascript
function flattenArray(arr) {
  return arr.reduce((flat, item) => {
    return flat.concat(Array.isArray(item) ? flattenArray(item) : item);
  }, []);
}
```

Here are JavaScript solutions to the problems you've mentioned:

### 21. **Convert a String Input into a Nested Object**

```javascript
function stringToNestedObject(str, value) {
  const keys = str.split('.');
  return keys.reverse().reduce((acc, key) => {
    return { [key]: acc };
  }, value);
}

console.log(stringToNestedObject("a.b.c", "someValue")); // { a: { b: { c: 'someValue' } } }
```

### 22. **Write a Function that Converts an Object into a Query String**

```javascript
function objectToQueryString(obj) {
  return Object.entries(obj)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
}

console.log(objectToQueryString({name: "John", age: 30})); // "name=John&age=30"
```

### 23. **Implement a Function to Deep Clone an Object**

```javascript
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const original = { name: "John", address: { city: "New York" } };
const cloned = deepClone(original);
console.log(cloned); // { name: "John", address: { city: "New York" } }
```

Note: This method works well for simple objects but will not handle functions, `undefined`, or special objects like `Date`, `RegExp`, etc. For a more comprehensive deep clone, you can use libraries like Lodash.

### 24. **Write a Function to Find the Index of the First Non-Repeating Character in a String**

```javascript
function firstNonRepeatingCharacter(str) {
  const count = {};
  for (let i = 0; i < str.length; i++) {
    count[str[i]] = (count[str[i]] || 0) + 1;
  }
  for (let i = 0; i < str.length; i++) {
    if (count[str[i]] === 1) return i;
  }
  return -1; // If no non-repeating character is found
}

console.log(firstNonRepeatingCharacter("swiss")); // 0 ('s' is the first non-repeating character)
```

### 25. **Check if a Number is an Armstrong Number**

```javascript
function isArmstrongNumber(num) {
  const digits = num.toString().split('');
  const numDigits = digits.length;
  const sum = digits.reduce((acc, digit) => acc + Math.pow(Number(digit), numDigits), 0);
  return sum === num;
}

console.log(isArmstrongNumber(153)); // true (153 = 1³ + 5³ + 3³)
console.log(isArmstrongNumber(370)); // true (370 = 3³ + 7³ + 0³)
console.log(isArmstrongNumber(123)); // false
```

These implementations cover common object manipulation and string operations in JavaScript. Let me know if you need further clarification or modifications!
