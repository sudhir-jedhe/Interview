***shuffle.md***

### Explanation of Shuffling Techniques in JavaScript

You provided several implementations of array shuffling. Let's go through each of the methods and break down their behavior and logic. We'll also touch on how they perform shuffling and any potential improvements that could be made.

---

### **1. Fisher-Yates (Knuth) Shuffle (Best Practice)**

The **Fisher-Yates shuffle** (also known as the **Knuth shuffle**) is a widely used and efficient algorithm to randomly shuffle an array.

Here’s your version of it:

```javascript
function shuffleArray(array) {
  if (!Array.isArray(array)) {
    throw new Error("Input must be an array.");
  }

  const shuffledArray = [...array];  // Create a copy to avoid mutating the original array.

  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));  // Random index from 0 to i.
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];  // Swap elements.
  }

  return shuffledArray;
}
```

#### **How It Works:**

- **Step 1**: A copy of the original array is created to avoid mutating the input array.
- **Step 2**: The loop iterates backward from the last index to the second element.
- **Step 3**: For each index `i`, a random index `j` is chosen from `0` to `i`, and the elements at indices `i` and `j` are swapped.

#### **Why It's Efficient:**

- **Time Complexity**: **O(n)**, where `n` is the length of the array. Each element is swapped exactly once.
- **Space Complexity**: **O(n)** (due to the copied array). If mutating the original array, it would be **O(1)**.

#### **Example:**

```javascript
const originalArray = [1, 2, 3, 4, 5];
const shuffledArray = shuffleArray(originalArray);
console.log(shuffledArray); // Random permutation of [1, 2, 3, 4, 5]
```

---

### **2. Another Fisher-Yates Shuffle (In-place)**

In your second example, you implemented the Fisher-Yates shuffle **in-place** (without copying the array):

```javascript
function shuffle(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    const rand = Math.floor(Math.random() * (i + 1));  // Random index from 0 to i.
    [arr[i], arr[rand]] = [arr[rand], arr[i]];  // Swap elements.
  }
}
```

#### **How It Works:**

- **Step 1**: The loop iterates backward from the last index to the first.
- **Step 2**: A random index `rand` is chosen for each element `i`, and the elements at indices `i` and `rand` are swapped.

#### **Why It's Efficient:**

- **Time Complexity**: **O(n)**, where `n` is the length of the array.
- **Space Complexity**: **O(1)** (since no extra space is used).

#### **Example:**

```javascript
const arr = [1, 2, 3, 4];
shuffle(arr);  // Array is shuffled in-place
console.log(arr);  // Random permutation of [1, 2, 3, 4]
```

---

### **3. Random Index Shuffle**

This is another variation where elements are swapped randomly in the array, but instead of directly using a loop, you generate random indices:

```javascript
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const randIdx = Math.floor(Math.random() * (i + 1));
    const storedItem = arr[i];
    arr[i] = arr[randIdx];
    arr[randIdx] = storedItem;
  }

  return arr;
}
```

This method is very similar to the in-place Fisher-Yates shuffle, just with a different style of variable usage for the swap operation.

---

### **4. Shuffle Using Array `splice()`**

Here’s another approach using a temporary array and `splice()` to remove elements as they are shuffled:

```javascript
function shuffle(arr) {
  const op = [...arr];  // Make a copy of the array

  while (op.length) {
    const randomIndex = Math.floor(Math.random() * op.length);
    [arr[op.length - 1], arr[randomIndex]] = [
      arr[randomIndex],
      arr[op.length - 1],
    ];
    op.splice(0, 1);  // Remove the shuffled element
  }

  return arr;
}
```

#### **How It Works:**

- **Step 1**: A copy of the original array is made to avoid mutation.
- **Step 2**: Elements are removed one-by-one from the `op` array, with random swaps performed each time.

#### **Why It’s Less Efficient:**

- **Time Complexity**: **O(n²)** due to the `splice()` operation, which has a time complexity of **O(n)**.
- **Space Complexity**: **O(n)** for the copied array `op`.

---

### **5. Card Shuffle Example**

Here’s an example of how you can use the Fisher-Yates algorithm to shuffle a deck of cards:

```javascript
const cardTypes = ["Spades", "Diamonds", "Club", "Heart"];
const cardValues = [
  "Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King"
];

// Create a deck of cards (52 cards)
let deck = [];
for (let i = 0; i < cardTypes.length; i++) {
  for (let x = 0; x < cardValues.length; x++) {
    let card = { value: cardValues[x], type: cardTypes[i] };
    deck.push(card);
  }
}

// Shuffle the cards using Fisher-Yates
for (let i = deck.length - 1; i > 0; i--) {
  let j = Math.floor(Math.random() * i);
  let temp = deck[i];
  deck[i] = deck[j];
  deck[j] = temp;
}

// Display 3 random cards
for (let i = 0; i < 3; i++) {
  console.log(`${deck[i].value} of ${deck[i].type}`);
}
```

#### **Output Example:**

```plaintext
Jack of Spades
3 of Diamonds
4 of Spades
```

This creates a deck of 52 cards, shuffles them using the Fisher-Yates algorithm, and displays 3 shuffled cards.

---

### **Summary of Shuffling Methods:**

1. **Fisher-Yates Shuffle (Knuth Shuffle)**:
   - **Best Practice** for shuffling.
   - **Time Complexity**: O(n).
   - **Space Complexity**: O(1) if done in-place.

2. **Shuffle with `splice()`**:
   - Less efficient due to higher time complexity (**O(n²)**).
   - Suitable for small arrays but not recommended for large datasets.

3. **Card Shuffling Example**:
   - A practical example using the Fisher-Yates shuffle for a deck of cards.
   - The deck is shuffled, and a few cards are drawn.

In most cases, you should prefer the **Fisher-Yates shuffle** as it’s efficient, both in time and space, and it’s the industry standard for randomizing arrays.

# `shuffle.md`**&#x20;– Shuffle an Array in JavaScript**

Your notes cover the right algorithms, especially **Fisher-Yates Shuffle**, which is the recommended approach.

However, there are two important corrections:

1. Your in-place Fisher-Yates implementation performs an unnecessary swap at index `0`. It still works, but that final swap cannot change the array.
2. Your card-shuffle example uses `Math.floor(Math.random() * i)`, which is incorrect because it excludes index `i`. It should use `Math.floor(Math.random() * (i + 1))`.

Let's review the approaches, their correctness, and alternatives.

## **1. Fisher-Yates shuffle – Recommended**

Best approach

```javascript
function shuffleArray(array) {
  if (!Array.isArray(array)) {
    throw new TypeError("Input must be an array");
  }

  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

const original = [1, 2, 3, 4, 5];

const shuffled = shuffleArray(original);

console.log(shuffled); // Random permutation
console.log(original); // [1, 2, 3, 4, 5]
```

### **How does it work?**

The algorithm:

1. Starts from the last element.
2. Selects a random index between `0` and `i`, inclusive.
3. Swaps the selected element with the current element.
4. Moves backwards and repeats.

### **Dry run**

Input:

```javascript
[1, 2, 3, 4, 5]
```

One possible random sequence:

| Iteration | i   | j   | Array after swap  |
| --------- | --- | --- | ----------------- |
| 1         | 4   | 1   | `[1, 5, 3, 4, 2]` |
| 2         | 3   | 0   | `[4, 5, 3, 1, 2]` |
| 3         | 2   | 1   | `[4, 3, 5, 1, 2]` |
| 4         | 1   | 0   | `[3, 4, 5, 1, 2]` |

**Original array**

**1**

**2**

**3**

**4**

**5**

**One possible shuffled result**

**3**

**4**

**5**

**1**

**2**

Every original element appears exactly once.

### **Why is it uniformly random?**

At each iteration, the current position selects uniformly from the remaining unshuffled positions.

The probability of generating any particular permutation is:

\\[ \frac{1}{n}\times\frac{1}{n-1}\times\cdots\times\frac{1}{2} =\frac{1}{n!} \\]

This assumes each random index is selected uniformly.

**Complexity:**

- Time: O(n)
- Extra space: O(n) for the copied array.
- In-place version: O(1) auxiliary space.

## **2. Fisher-Yates – In-place implementation**

If modifying the original array is acceptable:

```javascript
function shuffleInPlace(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array");
  }

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

const numbers = [1, 2, 3, 4, 5];

shuffleInPlace(numbers);

console.log(numbers);
```

Your original implementation starts with `i >= 0`. Starting with `i > 0` is cleaner because the final remaining element does not need to be swapped.

## **3. Alternative approaches**

### **Approach A – Using a temporary variable**

This is the same Fisher-Yates algorithm, but without destructuring.

```javascript
function shuffleArray(arr) {
  const result = [...arr];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }

  return result;
}
```

Useful when explaining swapping fundamentals.

### **Approach B – Using&#x20;**`sort()`**&#x20;with random comparator**

```javascript
function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}
```

This is short, but **not recommended**.

Why?

- It does not produce uniformly distributed permutations.
- The comparator is inconsistent and does not define a valid ordering.
- Results can depend on the JavaScript engine's sorting implementation.

Interview takeaway: Avoid random comparators for shuffling.

### **Approach C – Using&#x20;**`splice()`**&#x20;and a new array**

```javascript
function shuffleArray(arr) {
  const remaining = [...arr];
  const result = [];

  while (remaining.length > 0) {
    const randomIndex = Math.floor(
      Math.random() * remaining.length
    );

    result.push(remaining.splice(randomIndex, 1)[0]);
  }

  return result;
}
```

How it works:

1. Create a copy.
2. Select a random element.
3. Remove it from the remaining array.
4. Add it to the result.
5. Repeat until empty.

Complexity:

- Time: O(n²) because removing elements from arbitrary positions requires shifting.
- Space: O(n).

This is useful for understanding random selection without replacement, but Fisher-Yates is more efficient.

### **Approach D – Using recursion**

```javascript
function shuffleRecursive(arr) {
  const result = [...arr];

  function shuffle(index) {
    if (index <= 0) return;

    const j = Math.floor(Math.random() * (index + 1));

    [result[index], result[j]] = [
      result[j],
      result[index]
    ];

    shuffle(index - 1);
  }

  shuffle(result.length - 1);

  return result;
}
```

- Time: O(n).
- Space: O(n) for the copied array plus O(n) call-stack space.
- Not recommended for large arrays because of recursion depth.

### **Approach comparison**

| Approach               | Time             | Extra space       | Recommendation             |
| ---------------------- | ---------------- | ----------------- | -------------------------- |
| Fisher-Yates copied    | O(n)             | O(n)              | Best for immutable input   |
| Fisher-Yates in-place  | O(n)             | O(1)              | Best for in-place mutation |
| Random sort comparator | Engine-dependent | Engine-dependent  | Avoid                      |
| Splice-based           | O(n²)            | O(n)              | Educational                |
| Recursive Fisher-Yates | O(n)             | O(n) stack + copy | Avoid for large input      |

## **4. Correct card shuffle implementation**

Your card example has a small random-index bug.

Incorrect:

```javascript
const j = Math.floor(Math.random() * i);
```

Correct:

```javascript
const j = Math.floor(Math.random() * (i + 1));
```

Complete example:

```javascript
const suits = [
  "Spades",
  "Diamonds",
  "Clubs",
  "Hearts"
];

const values = [
  "Ace", "2", "3", "4", "5", "6", "7",
  "8", "9", "10", "Jack", "Queen", "King"
];

const deck = [];

for (const suit of suits) {
  for (const value of values) {
    deck.push({ suit, value });
  }
}

function shuffleDeck(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
}

shuffleDeck(deck);

console.log(deck.slice(0, 3));
```

This creates a 52-card deck, shuffles it, and selects three cards.

## **5. Advanced: Cryptographically secure shuffling**

`Math.random()` is suitable for ordinary non-security-sensitive randomization, but it is not cryptographically secure.

For security-sensitive applications, use `crypto.getRandomValues()` and rejection sampling to avoid modulo bias.

```javascript
function secureRandomInt(max) {
  if (!Number.isSafeInteger(max) || max <= 0) {
    throw new RangeError("max must be a positive safe integer");
  }

  const range = 2 ** 32;
  const limit = range - (range % max);
  const values = new Uint32Array(1);

  let value;

  do {
    crypto.getRandomValues(values);
    value = values[0];
  } while (value >= limit);

  return value % max;
}

function secureShuffle(arr) {
  const result = [...arr];

  for (let i = result.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}
```

This example assumes a browser environment or a compatible environment exposing the Web Crypto API.

## **6. Real-world React scenario**

**Scenario: Shuffle questions in an online examination application.**

Requirements:

- Display questions in random order.
- Preserve the original question list.
- Do not shuffle again on every component render.

```javascript
import { useMemo } from "react";

function Exam({ questions }) {
  const shuffledQuestions = useMemo(
    () => shuffleArray(questions),
    [questions]
  );

  return (
    <div>
      {shuffledQuestions.map(question => (
        <div key={question.id}>
          {question.title}
        </div>
      ))}
    </div>
  );
}
```

`useMemo` prevents a new shuffle on every render when the `questions` reference remains unchanged.

For an examination requiring a stable question order across refreshes or devices, generate and persist the shuffled order rather than relying only on component memoization.

## **7. Edge cases**

| Input                  | Expected behavior                                 |
| ---------------------- | ------------------------------------------------- |
| `[]`                   | Returns `[]`                                      |
| `[1]`                  | Returns `[1]`                                     |
| `[1, 2]`               | Either `[1, 2]` or `[2, 1]`                       |
| `[1, 1, 2]`            | Preserves both occurrences of `1`                 |
| `[null, undefined, 3]` | Preserves all values                              |
| Array of objects       | Preserves object references                       |
| Sparse array           | Spread-copy version converts holes to `undefined` |

**Important:** Fisher-Yates shuffles array positions, not unique values. If duplicate values exist, each occurrence is still treated as a separate element.

## **8. Senior JavaScript interview questions**

Try answering before revealing the answers.

**Interview practice**

15/15 revealed

1.What is the Fisher-Yates shuffle algorithm?

It is an algorithm that generates a random permutation by selecting an index from the remaining unshuffled portion and swapping it with the current position.

2.Why does Fisher-Yates start from the last index?

It fixes one position at a time, selecting uniformly from all positions that have not yet been fixed.

3.Why do we use Math.random() \* (i + 1)?

Because the valid random index must include both zero and i.

4.What happens if we use Math.random() \* i instead?

Index i is excluded, so the shuffle is biased and cannot generate every permutation with equal probability.

5.Why is Fisher-Yates O(n)?

It performs one iteration for each position except the first, with constant-time random selection and swapping.

6.What is the difference between in-place and immutable shuffling?

In-place shuffling modifies the original array and uses O(1) auxiliary space. Immutable shuffling first copies the array and uses O(n) additional space.

7.Why is sort(() => Math.random() - 0.5) not recommended?

The comparator is inconsistent and does not guarantee uniformly distributed permutations.

8.Why is splice-based shuffling O(n²)?

Removing an element from an arbitrary index shifts subsequent elements, potentially requiring O(n) work per removal.

9.How do you shuffle an array without modifying the original?

Copy it with [...arr], then apply Fisher-Yates to the copy.

10.Does Fisher-Yates guarantee unique values in the result?

No. It preserves every occurrence and shuffles positions. Duplicate input values remain duplicated.

11.How would you shuffle a large array efficiently?

Use in-place Fisher-Yates to achieve O(n) time and O(1) auxiliary space.

12.Why is Math.random() not suitable for security-sensitive randomization?

It is not a cryptographically secure random number generator. Use a cryptographic API and unbiased bounded-integer generation instead.

13.What is modulo bias in random number generation?

It occurs when the number of possible random source values is not evenly divisible by the desired range, making some results more likely.

14.How would you shuffle only the first K elements of an array?

Run the Fisher-Yates selection for K positions, selecting each index from the remaining unselected portion. This gives a uniformly random ordered sample of K elements.

15.How would you test whether a shuffle implementation is correct?

Verify length, frequency of every value, and preservation of the input for immutable implementations. Statistical tests over many runs can help detect distribution problems, but cannot prove uniformity.

Hide all answers

## **9. Final interview takeaway**

Remember these three points:

1. **Fisher-Yates:** Best algorithm for uniformly shuffling an array when the random index is uniformly generated.
2. **In-place:** O(n) time and O(1) auxiliary space.
3. **Immutable:** Copy first, then shuffle; O(n) extra space.

The most important formula:

```javascript
const j = Math.floor(Math.random() * (i + 1));
```

**Senior-level insight:** A correct shuffle must generate every possible permutation with equal probability. Random swaps alone do not guarantee an unbiased shuffle; the Fisher-Yates selection range is what makes the algorithm work.
