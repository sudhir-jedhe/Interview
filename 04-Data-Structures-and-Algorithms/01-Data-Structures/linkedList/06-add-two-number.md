# **Add Two Numbers — Linked List (LeetCode 2)**

Your two implementations use the correct approach: **digit-by-digit addition with a carry**, using a dummy head to construct the result.

Both represent numbers in reverse digit order.

For example:

```plaintext
l1 = 2 → 4 → 3  represents 342
l2 = 5 → 6 → 4  represents 465

342 + 465 = 807

Result = 7 → 0 → 8
```

## **1. Problem Statement**

You are given two non-empty linked lists representing two non-negative integers.

- Each node contains a single digit (`0–9`).
- Digits are stored in reverse order.
- Add the two numbers.
- Return the sum as a linked list, also in reverse order.

You must handle different list lengths and any final carry.

## **2. Input and Output**

**Input:**

```plaintext
l1 = 2 → 4 → 3
l2 = 5 → 6 → 4
```

**Output:**

```plaintext
7 → 0 → 8
```

**Explanation:**

```plaintext
342 + 465 = 807
```

The output is reversed, so `807` becomes `7 → 0 → 8`.

## **3. Code review**

### **Implementation 1**

Your first implementation:

```javascript
while (l1 !== null || l2 !== null) {
  // addition
}

if (carry > 0) {
  current.next = new ListNode(carry);
}
```

This is correct for valid non-negative single-digit nodes.

One improvement: include `carry` in the loop condition. This makes the implementation more consistent and handles the final carry in the same place as ordinary digits.

### **Implementation 2**

Your second implementation:

```javascript
while (l1 || l2 || carry) {
```

This is my preferred version.

It handles all three conditions in one loop:

1. First list still has digits.
2. Second list still has digits.
3. A carry remains.

It also avoids a separate final carry block.

Recommended implementation

## **4. Optimized JavaScript implementation**

```javascript
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0);

  let current = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

    carry = Math.floor(sum / 10);

    current.next = new ListNode(sum % 10);
    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
}
```

This implementation does not modify the original lists. It creates a new result list.

## **5. Dry run**

Input:

```plaintext
l1 = 2 → 4 → 3
l2 = 5 → 6 → 4
```

Initially:

```javascript
carry = 0;
current = dummy;
```

| Iteration | l1 digit | l2 digit | Carry in | Sum | Output digit | Carry out |
| --------- | -------- | -------- | -------- | --- | ------------ | --------- |
| 1         | 2        | 5        | 0        | 7   | 7            | 0         |
| 2         | 4        | 6        | 0        | 10  | 0            | 1         |
| 3         | 3        | 4        | 1        | 8   | 8            | 0         |

Result construction:

```plaintext
Iteration 1: 7
Iteration 2: 7 → 0
Iteration 3: 7 → 0 → 8
```

Final result:

```plaintext
7 → 0 → 8
```

## **6. Important edge cases**

**Case 1: Different list lengths**

```plaintext
Input:
l1 = 9 → 9
l2 = 1

Output:
0 → 0 → 1

Explanation:
99 + 1 = 100
```

**Case 2: Final carry**

```plaintext
Input:
l1 = 5
l2 = 5

Output:
0 → 1

Explanation:
5 + 5 = 10
```

**Case 3: One list is empty**

```plaintext
Input:
l1 = null
l2 = 1 → 2

Output:
1 → 2
```

**Case 4: Both lists are empty**

```plaintext
Input:
l1 = null
l2 = null

Output:
null
```

**Case 5: Carry continues across multiple digits**

```plaintext
Input:
l1 = 9 → 9 → 9
l2 = 1

Output:
0 → 0 → 0 → 1

Explanation:
999 + 1 = 1000
```

## **7. Time and space complexity**

Let:

- `m` = length of first linked list.
- `n` = length of second linked list.

| Complexity      | Value            | Reason                       |
| --------------- | ---------------- | ---------------------------- |
| Time            | O(max(m, n))     | Each digit is processed once |
| Auxiliary space | O(1)             | Only pointers and carry      |
| Output space    | O(max(m, n) + 1) | New result nodes             |

The output space is separate from auxiliary space.

## **8. Why use a dummy node?**

Without a dummy node, we need special handling for the first result node.

For example:

```javascript
let head = null;
let current = null;
```

Every insertion would need to check whether `head` is null.

With a dummy node:

```javascript
const dummy = new ListNode(0);
let current = dummy;

current.next = new ListNode(digit);
current = current.next;

return dummy.next;
```

We get a consistent insertion process without special handling for the first digit.

## **9. Alternative approaches**

| Approach                 | Time                  | Space                  | Trade-off                             |
| ------------------------ | --------------------- | ---------------------- | ------------------------------------- |
| Digit-by-digit addition  | O(max(m,n))           | O(1) auxiliary         | Best general approach                 |
| Convert lists to numbers | Depends on conversion | Depends on number size | Unsafe for very large integers        |
| Stack-based addition     | O(m+n)                | O(m+n)                 | Useful when digits are stored forward |
| Recursive addition       | O(max(m,n))           | O(max(m,n))            | Uses call stack                       |

**Interview recommendation:** Use digit-by-digit addition for reverse-order linked lists. Avoid converting the entire number to a JavaScript `Number`, because large integers can exceed `Number.MAX_SAFE_INTEGER`.

## **10. Senior-level interview follow-up questions**

Try solving these variations:

1. How would you add two numbers when digits are stored in **forward order**?
2. How would you subtract two linked-list numbers?
3. How would you multiply two numbers represented by linked lists?
4. How would you support numbers with bases other than 10?
5. How would you add two numbers without modifying either input list?
6. How would you implement this recursively?
7. How would you handle negative numbers?
8. How would you add two extremely large numbers without converting them into JavaScript numbers?
9. How would you validate that every node contains a valid digit?
10. How would you implement addition when the lists contain digits in forward order and you cannot use extra stacks?

**Key interview takeaway:** This problem tests linked-list traversal, carry propagation, dummy nodes, handling unequal lengths, and careful loop termination. Your second implementation is the cleaner solution.

# **Add Two Numbers — 10 Advanced Linked List Variations**

We'll use the same convention as the original problem unless a question says otherwise:

- Each node stores one digit.
- The linked list represents a number.
- The original problem stores digits in reverse order.
- We will not modify input lists unless explicitly stated.
- Leading zeros and negative numbers will be discussed separately.

## **1. How would you add two numbers when digits are stored in forward order?**

Example:

```plaintext
l1 = 7 → 2 → 4 → 3  represents 7243
l2 = 5 → 6 → 4      represents 564

7243 + 564 = 7807

Output: 7 → 8 → 0 → 7
```

### **Approach: Two stacks**

Since the most significant digit comes first, we cannot directly add from the head.

We need to process digits from right to left.

Push each digit into a stack, then pop and add.

```javascript
function addForward(l1, l2) {
  const stack1 = [];
  const stack2 = [];

  while (l1) {
    stack1.push(l1.val);
    l1 = l1.next;
  }

  while (l2) {
    stack2.push(l2.val);
    l2 = l2.next;
  }

  let carry = 0;
  let head = null;

  while (stack1.length || stack2.length || carry) {
    const sum =
      (stack1.length ? stack1.pop() : 0) +
      (stack2.length ? stack2.pop() : 0) +
      carry;

    carry = Math.floor(sum / 10);

    const node = new ListNode(sum % 10, head);
    head = node;
  }

  return head;
}
```

### **Dry run**

```plaintext
7243
 564
----
7807
```

Process:

| Step | Digit 1 | Digit 2 | Carry | Result digit |
| ---- | ------- | ------- | ----- | ------------ |
| 1    | 3       | 4       | 0     | 7            |
| 2    | 4       | 6       | 0     | 0            |
| 3    | 2       | 5       | 1     | 8            |
| 4    | 7       | 0       | 0     | 7            |

**Complexity:**

- Time: O(M + N)
- Auxiliary space: O(M + N)

## **2. How would you subtract two linked-list numbers?**

For subtraction, we need to handle borrowing.

Example:

```plaintext
l1 = 5 → 2 → 3  (523)
l2 = 2 → 1 → 4  (214)

523 - 214 = 309

Output: 3 → 0 → 9
```

For simplicity, use reverse-order lists, as in the original problem.

### **Algorithm**

For each digit:

1. Subtract the second digit and the borrow from the first.
2. If the result is negative, add 10 and set borrow to 1.
3. Otherwise, set borrow to 0.
4. Append the result digit.

We also need to handle which number is larger.

```javascript
function compareNumbers(l1, l2) {
  const a = [];
  const b = [];

  while (l1) {
    a.push(l1.val);
    l1 = l1.next;
  }

  while (l2) {
    b.push(l2.val);
    l2 = l2.next;
  }

  if (a.length !== b.length) {
    return a.length > b.length ? 1 : -1;
  }

  for (let i = a.length - 1; i >= 0; i--) {
    if (a[i] !== b[i]) {
      return a[i] > b[i] ? 1 : -1;
    }
  }

  return 0;
}

function subtractTwoNumbers(l1, l2) {
  const comparison = compareNumbers(l1, l2);

  if (comparison === 0) {
    return new ListNode(0);
  }

  // Always subtract smaller from larger.
  if (comparison < 0) {
    [l1, l2] = [l2, l1];
  }

  const dummy = new ListNode(0);
  let current = dummy;
  let borrow = 0;

  while (l1) {
    let diff = l1.val - (l2 ? l2.val : 0) - borrow;

    borrow = diff < 0 ? 1 : 0;

    if (borrow) diff += 10;

    current.next = new ListNode(diff);
    current = current.next;

    l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  // Remove unnecessary trailing zeros in reverse order.
  let lastNonZero = dummy;

  for (let node = dummy.next; node; node = node.next) {
    if (node.val !== 0) {
      lastNonZero = node;
    }
  }

  lastNonZero.next = null;

  return dummy.next;
}
```

For example:

```plaintext
523 - 214 = 309

Reverse representation:
9 → 0 → 3
```

**Complexity:** O(M + N) time and O(M + N) auxiliary space for comparison arrays.

This implementation assumes valid reverse-order digits and non-negative inputs. It returns the absolute difference; signed subtraction is covered in question 7.

## **3. How would you multiply two numbers represented by linked lists?**

We can use the grade-school multiplication algorithm.

Example:

```plaintext
l1 = 2 → 3  represents 32
l2 = 3 → 4  represents 43

32 × 43 = 1376

Output: 6 → 7 → 3 → 1
```

Assume reverse-order digits.

### **Approach**

For every digit in the first number:

1. Multiply it by every digit in the second number.
2. Add the existing result digit and carry.
3. Store the remainder modulo 10.
4. Carry the quotient to the next position.

```javascript
function multiplyTwoNumbers(l1, l2) {
  if (!l1 || !l2) return new ListNode(0);

  const a = [];
  const b = [];

  while (l1) {
    a.push(l1.val);
    l1 = l1.next;
  }

  while (l2) {
    b.push(l2.val);
    l2 = l2.next;
  }

  const result = new Array(a.length + b.length).fill(0);

  for (let i = 0; i < a.length; i++) {
    let carry = 0;

    for (let j = 0; j < b.length; j++) {
      const sum = result[i + j] + a[i] * b[j] + carry;

      result[i + j] = sum % 10;
      carry = Math.floor(sum / 10);
    }

    result[i + b.length] = carry;
  }

  // Remove unnecessary leading zeros
  // in the normal number representation.
  while (result.length > 1 && result[result.length - 1] === 0) {
    result.pop();
  }

  const dummy = new ListNode(0);
  let current = dummy;

  for (const digit of result) {
    current.next = new ListNode(digit);
    current = current.next;
  }

  return dummy.next;
}
```

### **Dry run**

```plaintext
32 × 43

       32
    ×  43
    -----
       96
     1280
    -----
     1376
```

Reverse-order result:

```plaintext
6 → 7 → 3 → 1
```

**Complexity:**

- Time: O(M × N)
- Auxiliary space: O(M + N)
- Output space: O(M + N)

The multiplication uses small digit values, so it avoids converting the complete numbers into JavaScript numeric values.

## **4. How would you support numbers with bases other than 10?**

The addition algorithm is almost identical.

The only difference is the base used for carry and remainder.

For base \\(B\\):

\\[ \text{digit} = sum \bmod B \\]

\\[ \text{carry} = \lfloor sum / B \rfloor \\]

For example, binary addition:

```plaintext
101 (5)
011 (3)
-------
1000 (8)
```

### **Generic implementation**

```javascript
function addNumbersInBase(l1, l2, base) {
  if (!Number.isInteger(base) || base < 2 || base > 36) {
    throw new Error("Base must be between 2 and 36");
  }

  const dummy = new ListNode(0);
  let current = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

    current.next = new ListNode(sum % base);
    current = current.next;

    carry = Math.floor(sum / base);

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
}
```

Example:

```javascript
// 101 in binary
const l1 = new ListNode(1, new ListNode(0, new ListNode(1)));

// 011 in binary
const l2 = new ListNode(1, new ListNode(1, new ListNode(0)));

const result = addNumbersInBase(l1, l2, 2);
```

Output:

```plaintext
0 → 0 → 0 → 1
```

**Important:** This implementation assumes reverse-order digits and numeric digit values from `0` to `base - 1`.

For hexadecimal, you could use numeric values `0–15`, or convert characters such as `A` and `F` into their numeric values before addition.

**Complexity:** O(max(M,N)) time and O(1) auxiliary space.

## **5. How would you add two numbers without modifying either input list?**

Your original implementation already satisfies this requirement.

Why?

```javascript
while (l1) {
  l1 = l1.next;
}
```

This only changes the local variable `l1`. It does not modify the original node's `next` property.

Likewise:

```javascript
current.next = new ListNode(sum % 10);
```

Creates a new result node.

### **Example**

```javascript
const l1 = new ListNode(2, new ListNode(4, new ListNode(3)));

const l2 = new ListNode(5, new ListNode(6, new ListNode(4)));

const result = addTwoNumbers(l1, l2);
```

After addition:

```plaintext
Original l1: 2 → 4 → 3
Original l2: 5 → 6 → 4

New result:  7 → 0 → 8
```

We can verify the node identities:

```javascript
const originalL1Head = l1;
const originalL2Head = l2;

const result = addTwoNumbers(l1, l2);

console.log(l1 === originalL1Head); // true
console.log(l2 === originalL2Head); // true
console.log(result === l1); // false
```

**Complexity:**

- Time: O(max(M,N)).
- Auxiliary space: O(1).
- Output space: O(max(M,N) + 1).

This is an important distinction: changing a local pointer variable is not the same as modifying the linked list.

## **6. How would you implement this recursively?**

For reverse-order lists, recursion can process one digit at a time.

Each recursive call:

1. Adds the current digits.
2. Calculates the carry.
3. Recursively processes the next nodes.
4. Builds the result.

### **Implementation**

```javascript
function addTwoNumbersRecursive(l1, l2, carry = 0) {
  if (!l1 && !l2 && carry === 0) {
    return null;
  }

  const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

  const digit = sum % 10;
  const nextCarry = Math.floor(sum / 10);

  const node = new ListNode(digit);

  node.next = addTwoNumbersRecursive(
    l1 ? l1.next : null,
    l2 ? l2.next : null,
    nextCarry,
  );

  return node;
}
```

### **Dry run**

```plaintext
l1 = 2 → 4 → 3
l2 = 5 → 6 → 4
```

The recursive calls process:

```plaintext
2 + 5 = 7
4 + 6 = 10 → digit 0, carry 1
3 + 4 + 1 = 8
```

Result:

```plaintext
7 → 0 → 8
```

**Complexity:**

- Time: O(max(M,N)).
- Auxiliary space: O(max(M,N)) due to the recursion call stack.
- Output space: O(max(M,N) + 1).

**Interview note:** The iterative approach is generally safer for very long lists because JavaScript does not guarantee tail-call optimization in ordinary execution environments.

## **7. How would you handle negative numbers?**

A linked list of digits alone does not tell us whether the represented number is positive or negative.

We need to store a sign separately.

One possible representation:

```javascript
const number1 = {
    sign: 1,
    head: /* linked list */
};

const number2 = {
    sign: -1,
    head: /* linked list */
};
```

Where:

- `1` represents positive.
- `-1` represents negative.
- Zero should always have sign `1` for normalization.

### **Addition rules**

| First number | Second number | Operation                       |
| ------------ | ------------- | ------------------------------- |
| Positive     | Positive      | Add magnitudes                  |
| Negative     | Negative      | Add magnitudes, negative result |
| Positive     | Negative      | Subtract magnitudes             |
| Negative     | Positive      | Subtract magnitudes             |

Examples:

```plaintext
 25 + 15 = 40
-25 + -15 = -40
 25 + -15 = 10
-25 +  15 = -10
```

### **Recommended architecture**

Separate the implementation into reusable operations:

```javascript
function addSignedNumbers(a, b) {
  if (a.sign === b.sign) {
    return {
      sign: a.sign,
      head: addMagnitudes(a.head, b.head),
    };
  }

  const comparison = compareMagnitudes(a.head, b.head);

  if (comparison === 0) {
    return {
      sign: 1,
      head: new ListNode(0),
    };
  }

  if (comparison > 0) {
    return {
      sign: a.sign,
      head: subtractMagnitudes(a.head, b.head),
    };
  }

  return {
    sign: b.sign,
    head: subtractMagnitudes(b.head, a.head),
  };
}
```

Here, `addMagnitudes`, `subtractMagnitudes`, and `compareMagnitudes` are reusable helpers. They must use the same digit ordering and normalization convention.

**Complexity:** O(M + N) time for addition/subtraction and comparison, with the corresponding result allocation.

## **8. How would you add extremely large numbers without converting them into JavaScript numbers?**

This is one of the main advantages of linked-list arithmetic.

Consider:

```plaintext
999999999999999999999999999999
+
111111111111111111111111111111
```

Converting these entire numbers into JavaScript `Number` values loses integer precision.

Instead, process one digit at a time.

### **Implementation**

The original iterative implementation already solves this problem.

```javascript
function addLargeNumbers(l1, l2) {
  const dummy = new ListNode(0);
  let current = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

    const digit = sum % 10;
    carry = Math.floor(sum / 10);

    current.next = new ListNode(digit);
    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
}
```

### **Why is this safe?**

Each individual addition is bounded:

```javascript
9 + 9 + 1 = 19
```

Therefore, JavaScript's numeric precision is not an issue.

We never calculate the entire number.

**Complexity:**

- Time: O(max(M,N)).
- Auxiliary space: O(1).
- Output space: O(max(M,N) + 1).

This approach can handle numbers with millions of digits, subject to available memory and execution time.

## **9. How would you validate that every node contains a valid digit?**

For decimal numbers, every node must contain an integer between 0 and 9.

We should also detect cycles. Otherwise, traversal might never terminate.

### **Implementation**

```javascript
function validateNumberList(head, base = 10) {
  if (!Number.isInteger(base) || base < 2 || base > 36) {
    return {
      valid: false,
      error: "Invalid base",
    };
  }

  const visited = new Set();

  let current = head;

  while (current) {
    if (visited.has(current)) {
      return {
        valid: false,
        error: "Cycle detected",
      };
    }

    visited.add(current);

    if (
      !Number.isInteger(current.val) ||
      current.val < 0 ||
      current.val >= base
    ) {
      return {
        valid: false,
        error: `Invalid digit: ${current.val}`,
      };
    }

    current = current.next;
  }

  return {
    valid: true,
    error: null,
  };
}
```

### **Examples**

Valid:

```plaintext
2 → 4 → 3
```

Invalid:

```plaintext
2 → 4 → 12
```

Because 12 is not a valid decimal digit.

Invalid:

```plaintext
2 → 4 → 3
    ↑     |
    └─────┘
```

Because the list contains a cycle.

### **Complexity**

| Metric          | Complexity |
| --------------- | ---------- |
| Time            | O(N)       |
| Auxiliary space | O(N)       |

**Optimization:** Floyd's cycle detection algorithm can detect cycles using O(1) auxiliary space. You can combine that with a separate digit-validation traversal.

For production code, also define whether an empty list is valid and whether leading zeros are allowed.

## **10. How would you add forward-order numbers without using extra stacks?**

This is an interesting interview problem.

Example:

```plaintext
l1 = 7 → 2 → 4 → 3
l2 = 5 → 6 → 4

Output = 7 → 8 → 0 → 7
```

We cannot directly add from the head because addition must start at the least significant digit.

We also cannot use explicit stacks.

### **Approach: Recursion + length alignment**

We can use recursion to reach the end of both lists, then calculate the sum while returning from recursive calls.

First, calculate the lengths.

Then align the lists by treating the extra leading digits of the longer list separately.

### **Implementation**

```javascript
function addForwardWithoutStacks(l1, l2) {
  function getLength(node) {
    let length = 0;

    while (node) {
      length++;
      node = node.next;
    }

    return length;
  }

  function addAligned(a, b, lenA, lenB) {
    if (!a && !b) {
      return {
        head: null,
        carry: 0,
      };
    }

    let next;

    if (lenA > lenB) {
      next = addAligned(a.next, b, lenA - 1, lenB);
    } else if (lenB > lenA) {
      next = addAligned(a, b.next, lenA, lenB - 1);
    } else {
      next = addAligned(a.next, b.next, lenA - 1, lenB - 1);
    }

    const digitA = lenA > lenB ? a.val : lenA === lenB ? a.val : 0;

    const digitB = lenB > lenA ? b.val : lenA === lenB ? b.val : 0;

    const sum = digitA + digitB + next.carry;

    const node = new ListNode(sum % 10);
    node.next = next.head;

    return {
      head: node,
      carry: Math.floor(sum / 10),
    };
  }

  const lenA = getLength(l1);
  const lenB = getLength(l2);

  const result = addAligned(l1, l2, lenA, lenB);

  if (result.carry) {
    return new ListNode(result.carry, result.head);
  }

  return result.head;
}
```

### **Dry run**

```plaintext
l1 = 7 → 2 → 4 → 3
l2 = 5 → 6 → 4
```

Lengths:

```plaintext
lenA = 4
lenB = 3
```

The first digit `7` is aligned with zero:

```plaintext
  7 2 4 3
+ 0 5 6 4
---------
  7 8 0 7
```

Recursion reaches the end and calculates:

```plaintext
3 + 4 = 7

4 + 6 = 10 → 0, carry 1

2 + 5 + 1 = 8

7 + 0 = 7
```

Result:

```plaintext
7 → 8 → 0 → 7
```

**Complexity:**

- Time: O(M + N).
- Auxiliary space: O(max(M,N)) due to recursion.
- Output space: O(max(M,N) + 1).

The important distinction is that we avoid explicit stacks and do not modify the original lists, but recursion still consumes call-stack memory.

# **Final comparison: All 10 variations**

| #   | Problem                      | Approach                    | Time        | Auxiliary space           |
| --- | ---------------------------- | --------------------------- | ----------- | ------------------------- |
| 1   | Forward-order addition       | Two stacks                  | O(M+N)      | O(M+N)                    |
| 2   | Subtraction                  | Compare + borrow            | O(M+N)      | O(M+N)                    |
| 3   | Multiplication               | Grade-school multiplication | O(M×N)      | O(M+N)                    |
| 4   | Different bases              | Modulo and division by base | O(max(M,N)) | O(1)                      |
| 5   | Preserve inputs              | Create new result nodes     | O(max(M,N)) | O(1)                      |
| 6   | Recursive addition           | Recursive carry propagation | O(max(M,N)) | O(max(M,N))               |
| 7   | Negative numbers             | Sign + magnitude arithmetic | O(M+N)      | Depends on implementation |
| 8   | Extremely large numbers      | Digit-by-digit arithmetic   | O(max(M,N)) | O(1)                      |
| 9   | Validate digits              | Traversal + cycle detection | O(N)        | O(N), or O(1) with Floyd  |
| 10  | Forward order without stacks | Recursion + alignment       | O(M+N)      | O(max(M,N))               |

_Auxiliary space excludes the newly created result list._

## **Senior interview questions to remember**

These are the most important concepts interviewers may explore:

1. Why does a dummy node simplify linked-list construction?
2. Why is `while (l1 || l2 || carry)` safer than checking only the two lists?
3. Why should we avoid converting large linked-list numbers into JavaScript `Number`?
4. Why does forward-order addition need stacks or recursion?
5. How does carry propagation work across multiple digits?
6. Why does recursion consume O(N) stack space?
7. How do we preserve input linked-list identity?
8. How would you generalize arithmetic to hexadecimal or binary?
9. How would you normalize leading zeros?
10. How would you test arithmetic with empty lists, unequal lengths, and repeated carry propagation?

**Key takeaway:** Master reverse-order addition first. Forward-order addition, subtraction, multiplication, arbitrary-base arithmetic, and signed arithmetic are extensions of the same core ideas: digit processing, carry/borrow propagation, and careful linked-list construction.

# **Add Two Numbers — 10 Important Interview Concepts**

These questions test more than linked-list traversal. They check your understanding of pointers, memory, recursion, numerical precision, and edge cases.

## **1. Why does a dummy node simplify linked-list construction?**

A dummy node provides a permanent starting point for building the result list.

Without a dummy node, we need special handling for the first node.

**Without dummy node:**

```javascript
let head = null;
let current = null;

const node = new ListNode(digit);

if (!head) {
  head = node;
  current = node;
} else {
  current.next = node;
  current = node;
}
```

**With dummy node:**

```javascript
const dummy = new ListNode(0);
let current = dummy;

current.next = new ListNode(digit);
current = current.next;

return dummy.next;
```

O(1)

O(log n)

O(n)

O(n log n)

O(n²)

O(2ⁿ)

10203040506050100150200Input size nGrowth

\\(O(1):\\;\text{1},\quad O(\log_2 n):\\;\text{4}\\)

\\(O(n):\\;\text{16},\quad O(n\log_2 n):\\;\text{64}\\)

\\(O(n^2):\\;\text{256},\quad O(2^n):\\;\text{65,536}\\)

View

\\(\text{All curves}\\)\\(O(1)\\)\\(O(\log_2 n)\\)\\(O(n)\\)\\(O(n\log_2 n)\\)\\(O(n^2)\\)\\(O(2^n)\\)

\\(n\\)

48163264

Give feedback

The dummy node removes the special case for the first insertion.

Example:

```plaintext
dummy → 7 → 0 → 8
          ↑
        current

Return: dummy.next
```

**Interview takeaway:** Dummy nodes simplify insertion, deletion, merging, and linked-list construction.

## **2. Why is&#x20;**`while (l1 || l2 || carry)`**&#x20;safer than checking only the two lists?**

Because the final carry may produce an additional digit after both lists are exhausted.

Consider:

```plaintext
l1 = 9
l2 = 1
```

Addition:

```plaintext
9 + 1 = 10
```

The result requires two digits:

```plaintext
0 → 1
```

After processing the first digit:

```javascript
l1 = null;
l2 = null;
carry = 1;
```

If we use:

```javascript
while (l1 || l2)
```

The loop terminates and loses the carry.

If we use:

```javascript
while (l1 || l2 || carry)
```

The loop runs again and creates the final node.

**Interview takeaway:** The loop condition must include every source of pending work.

## **3. Why should we avoid converting large linked-list numbers into JavaScript&#x20;**`Number`**?**

JavaScript `Number` uses IEEE 754 double-precision floating-point representation.

Its maximum safe integer is:

```javascript
Number.MAX_SAFE_INTEGER;
// 9007199254740991
```

Beyond this limit, not every integer can be represented exactly.

Example:

```javascript
console.log(9007199254740992 === 9007199254740993);
// true
```

This demonstrates precision loss.

### **Better approach: Digit-by-digit addition**

```javascript
const sum = digit1 + digit2 + carry;

const digit = sum % 10;
carry = Math.floor(sum / 10);
```

Each operation involves only small integers.

For decimal digits:

```plaintext
Maximum sum = 9 + 9 + 1 = 19
```

So the arithmetic remains exact.

**Alternative:** JavaScript `BigInt` can represent arbitrarily large integers exactly, but converting an entire linked list into a `BigInt` defeats the purpose of practicing digit-by-digit linked-list arithmetic.

## **4. Why does forward-order addition need stacks or recursion?**

Compare the representations.

**Reverse order:**

```plaintext
2 → 4 → 3
```

Represents 342.

We start at the least significant digit, so ordinary traversal works.

**Forward order:**

```plaintext
3 → 4 → 2
```

Represents 342.

We encounter the most significant digit first, but addition must begin at the least significant digit.

For example:

```plaintext
  7243
+  0564
------
  7807
```

We need to calculate from right to left.

Three common solutions:

| Approach      | Technique                            | Auxiliary space |
| ------------- | ------------------------------------ | --------------- |
| Stack         | Push digits and pop                  | O(N)            |
| Recursion     | Reach end, calculate while returning | O(N)            |
| Reverse links | Reverse lists, add, restore links    | O(1)            |

**Interview takeaway:** The challenge is processing order, not the addition itself.

## **5. How does carry propagation work across multiple digits?**

Carry is the value transferred to the next digit when the current sum exceeds the base.

For decimal addition:

\\[ digit = sum \bmod 10 \\]

\\[ carry = \lfloor sum / 10 \rfloor \\]

Example:

```plaintext
  999
+ 001
-----
 1000
```

| Position | Calculation    | Digit | Carry |
| -------- | -------------- | ----- | ----- |
| 1        | 9 + 1 + 0 = 10 | 0     | 1     |
| 2        | 9 + 0 + 1 = 10 | 0     | 1     |
| 3        | 9 + 0 + 1 = 10 | 0     | 1     |
| 4        | 0 + 0 + 1 = 1  | 1     | 0     |

Result:

```plaintext
0 → 0 → 0 → 1
```

The final carry creates a new node.

This is why carry must be included in the loop condition.

## **6. Why does recursion consume O(N) stack space?**

Every recursive function call creates a new execution frame.

Consider:

```javascript
function addRecursive(l1, l2, carry = 0) {
  if (!l1 && !l2 && !carry) {
    return null;
  }

  const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

  const node = new ListNode(sum % 10);

  node.next = addRecursive(
    l1 ? l1.next : null,
    l2 ? l2.next : null,
    Math.floor(sum / 10),
  );

  return node;
}
```

For lists of length N:

```plaintext
Call 1
  Call 2
    Call 3
      Call 4
        ...
          Base case
```

The calls must return before their parent calls can finish.

Therefore:

- Maximum call-stack depth: O(N).
- Auxiliary space: O(N).
- Result allocation: O(N).

JavaScript engines have finite call-stack limits, so extremely long linked lists can cause a stack overflow.

**Interview takeaway:** Prefer iteration when the input size may be very large.

## **7. How do we preserve input linked-list identity?**

JavaScript passes arguments by value. For objects, the value being passed is a reference to the object.

Consider:

```javascript
function addTwoNumbers(l1, l2) {
  l1 = l1.next;
}
```

This changes the local variable `l1`, not the original node's `next` property.

However:

```javascript
function modifyList(l1) {
  l1.next = null;
}
```

This modifies the shared object and therefore changes the original list.

### **Safe implementation**

```javascript
function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0);
  let current = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

    carry = Math.floor(sum / 10);

    current.next = new ListNode(sum % 10);
    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
}
```

We only move local pointers and allocate new nodes.

### **Verify identity**

```javascript
const originalHead = l1;

const result = addTwoNumbers(l1, l2);

console.log(l1 === originalHead); // true
console.log(result === l1); // false
```

**Interview takeaway:** Traversing through a reference is safe; mutating an object through that reference affects all references to that object.

## **8. How would you generalize arithmetic to hexadecimal or binary?**

The algorithm works for any base.

The only change is the base used for carry and remainder.

For base B:

\\[ digit = sum \bmod B \\]

\\[ carry = \lfloor sum / B \rfloor \\]

### **Examples**

**Binary (base 2)**

```plaintext
  101
+ 011
-----
 1000
```

**Decimal (base 10)**

```plaintext
  342
+ 465
-----
  807
```

**Hexadecimal (base 16)**

```plaintext
   A
+  7
----
  11
```

Hexadecimal result 11 represents decimal 17.

### **Generic implementation**

```javascript
function addInBase(l1, l2, base) {
  if (!Number.isInteger(base) || base < 2 || base > 36) {
    throw new Error("Invalid base");
  }

  const dummy = new ListNode(0);
  let current = dummy;
  let carry = 0;

  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

    current.next = new ListNode(sum % base);
    carry = Math.floor(sum / base);

    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
}
```

Each node stores a numeric digit:

- Binary: 0–1
- Decimal: 0–9
- Hexadecimal: 0–15

**Complexity:** O(max(M,N)) time and O(1) auxiliary space.

## **9. How would you normalize leading zeros?**

The representation depends on the direction of the linked list.

For reverse-order lists, unnecessary zeros appear at the tail.

```plaintext
0 → 0 → 3 → 0 → 0
```

Represents 300, but should be normalized to:

```plaintext
0 → 0 → 3
```

For forward-order lists, unnecessary zeros appear at the head.

```plaintext
0 → 0 → 3 → 0 → 0
```

Represents 300, but should be normalized to:

```plaintext
3 → 0 → 0
```

### **Reverse-order normalization**

```javascript
function normalizeReverse(head) {
  if (!head) return new ListNode(0);

  let lastNonZero = null;
  let current = head;

  while (current) {
    if (current.val !== 0) {
      lastNonZero = current;
    }

    current = current.next;
  }

  if (!lastNonZero) {
    head.next = null;
    return head;
  }

  lastNonZero.next = null;

  return head;
}
```

### **Forward-order normalization**

```javascript
function normalizeForward(head) {
  while (head && head.val === 0 && head.next) {
    head = head.next;
  }

  return head || new ListNode(0);
}
```

**Important:** These functions modify links or change the returned head. If input immutability is required, rebuild the normalized list instead.

## **10. How would you test arithmetic with empty lists, unequal lengths, and repeated carry propagation?**

A good interview solution should be tested beyond the normal example.

### **Test cases**

| Test           | l1    | l2    | Expected result                    |
| -------------- | ----- | ----- | ---------------------------------- |
| Both empty     | null  | null  | null, based on the chosen contract |
| First empty    | null  | 1→2   | 1→2                                |
| Second empty   | 1→2   | null  | 1→2                                |
| Equal length   | 2→4→3 | 5→6→4 | 7→0→8                              |
| Unequal length | 9→9   | 1     | 0→0→1                              |
| Final carry    | 5     | 5     | 0→1                                |
| Repeated carry | 9→9→9 | 1     | 0→0→0→1                            |
| Zero values    | 0     | 0     | 0                                  |

Note: The standard LeetCode problem requires non-empty lists, so empty-list handling is an extension of the contract.

### **Automated JavaScript test helper**

```javascript
function fromArray(values) {
  const dummy = new ListNode(0);
  let current = dummy;

  for (const value of values) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}

function toArray(head) {
  const result = [];

  while (head) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

function testAdd(name, a, b, expected) {
  const result = addTwoNumbers(fromArray(a), fromArray(b));

  const actual = toArray(result);

  const passed = JSON.stringify(actual) === JSON.stringify(expected);

  console.log(`${passed ? "PASS" : "FAIL"}: ${name}`, actual);
}

testAdd("Normal addition", [2, 4, 3], [5, 6, 4], [7, 0, 8]);

testAdd("Unequal lengths", [9, 9], [1], [0, 0, 1]);

testAdd("Repeated carry", [9, 9, 9], [1], [0, 0, 0, 1]);

testAdd("Final carry", [5], [5], [0, 1]);

testAdd("Zero", [0], [0], [0]);
```

### **Additional senior-level tests**

Beyond the output, verify:

- Original input nodes and their `next` pointers remain unchanged.
- Output nodes are newly allocated.
- No unexpected cycle exists in the result.
- Every output digit is valid for the selected base.
- Leading zeros follow the specified normalization policy.
- Very long inputs don't trigger recursion or precision issues.

# **Final interview revision sheet**

| Concept                | Remember                                        |
| ---------------------- | ----------------------------------------------- |
| Dummy node             | Simplifies first insertion                      |
| Carry                  | Must be included in loop condition              |
| JavaScript Number      | Unsafe for arbitrarily large integers           |
| Forward-order addition | Requires reverse processing                     |
| Carry propagation      | Modulo and integer division                     |
| Recursion              | O(N) call-stack space                           |
| Input identity         | Avoid modifying original node links             |
| Arbitrary base         | Replace 10 with the selected base               |
| Normalization          | Remove redundant zeros in the correct direction |
| Testing                | Include carry, length, zero, and identity cases |

**Most important senior-level insight:** A correct algorithm is not just about getting the arithmetic result. It must also define its input contract, preserve or mutate input intentionally, handle large values, and account for memory and object identity.
