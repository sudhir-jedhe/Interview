# Direct Array Comparison: arr1 > arr2

When comparing arrays with `>` in JavaScript, the behavior depends on whether you compare arrays directly (coercion) or compare their individual elements.

---

### 1. Direct Array Comparison: `arr1 > arr2`

When comparing two arrays using `>`, JavaScript **converts both arrays to strings** by calling `.toString()` (joining elements with commas) and then performs a **lexicographical (alphabetical) comparison**.

```javascript
console.log([20] > [3]);        // false ('20' comes before '3' alphabetically)
console.log([3] > [20]);        // true  ('3' comes after '2' alphabetically)
console.log([1, 10] > [1, 2]);  // false ('1,10' vs '1,2' -> '1' < '2' at 3rd char)
console.log([5] > [4, 9, 9]);   // true  ('5' > '4,9,9')

```

Because string coercion produces counter-intuitive results for numbers, **direct comparison with `>` should be avoided for numerical data**.

---

### 2. Element-by-Element Comparison (Index vs. Index)

To check if elements of one array are greater than corresponding elements in another:

```javascript
const firstArray = [10, 20, 30];
const secondArray = [5, 15, 25];

// Returns an array of booleans: [true, true, true]
const elementComparisons = firstArray.map(
  (firstValue, index) => firstValue > secondArray[index]
);

// Check if EVERY element in 'firstArray' is greater than in 'secondArray'
const isAllGreater = firstArray.every(
  (firstValue, index) => firstValue > secondArray[index]
); // true

// Check if AT LEAST ONE element in 'firstArray' is greater than in 'secondArray'
const isSomeGreater = firstArray.some(
  (firstValue, index) => firstValue > secondArray[index]
); // true

```

---

### 3. Filter Elements Greater Than a Threshold

```javascript
const numbers = [12, 4, 55, 3, 19, 8];

const greaterThanTen = numbers.filter((currentNumber) => currentNumber > 10);
// [12, 55, 19]

```

---

### 4. Sort Array in Descending Order Using `>`

```javascript
const scores = [40, 100, 1, 5, 25];

// Using comparison logic
scores.sort((firstScore, secondScore) =>
  secondScore > firstScore ? 1 : secondScore < firstScore ? -1 : 0
);
// Output: [100, 40, 25, 5, 1]

```
