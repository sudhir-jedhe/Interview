# **Reverse Linked List by Reducing Segment Size from Both Ends**

This is an interesting linked-list problem because the required operation is not a normal reversal. It repeatedly reverses the remaining middle segment while preserving the elements removed from its two ends.

## **1. Problem statement**

Given an even-length singly linked list:

1. Reverse the entire linked list.
2. Remove the first and last elements from the remaining segment.
3. Reverse the remaining middle segment.
4. Repeat until no elements remain.

Return the resulting linked list.

### **Example 1**

**Input**

```plaintext
1 → 5 → 2 → 7 → 8 → 3 → null
```

**Output**

```plaintext
3 → 5 → 7 → 2 → 8 → 1 → null
```

**Explanation**

```plaintext
Original:
1 → 5 → 2 → 7 → 8 → 3

Step 1: Reverse all 6 elements
3 → 8 → 7 → 2 → 5 → 1

Step 2: Reverse middle 4 elements
3 → 5 → 2 → 7 → 8 → 1

Step 3: Reverse middle 2 elements
3 → 5 → 7 → 2 → 8 → 1
```

### **Example 2**

**Input**

```plaintext
3 → 4 → 7 → 8
```

**Output**

```plaintext
8 → 4 → 7 → 3
```

Explanation:

```plaintext
Original:
3 → 4 → 7 → 8

Reverse all:
8 → 7 → 4 → 3

Reverse middle:
8 → 4 → 7 → 3
```

## **2. Review of your implementation**

Your implementation uses an interesting approach:

- `fast` and `slow` pointers to locate the middle.
- A `length` variable to calculate the number of pairs.
- A `node` pointer to traverse from the beginning.
- A temporary pointer to find the corresponding node from the right.
- Swapping node values rather than changing links.

The main idea is correct for the stated even-length input.

However, there are some important limitations.

**1. It swaps values, not nodes**

```javascript
let val = node.val;
node.val = temp.val;
temp.val = val;
```

This produces the required value sequence, but it does not physically reverse the linked-list connections.

If an interviewer expects node relinking, this implementation does not satisfy that requirement.

**2. Repeated traversal makes it inefficient**

```javascript
while (count > 0) {
  temp = temp.next;
  count--;
}
```

This repeatedly traverses the right-side segment.

The overall time complexity is O(N²).

**3. Even-length assumption**

Your code assumes an even-length list. It does not explicitly validate that assumption.

**4. The variable&#x20;**`length`**&#x20;is actually a node count**

It is calculated in increments of two:

```javascript
length += 2;
```

This works for even-length lists, but using a normal length counter would be clearer.

## **3. Understand the actual transformation**

The important observation is that the repeated reversals produce a simpler pattern.

For an even-length list, the final result is equivalent to:

- Swap the first and last nodes.
- Leave the second node unchanged.
- Swap the third and third-last nodes.
- Leave the fourth node unchanged.
- Continue alternating.

For example:

```plaintext
Original:
1 → 5 → 2 → 7 → 8 → 3

Swap positions 0 and 5:
3 → 5 → 2 → 7 → 8 → 1

Swap positions 2 and 3:
3 → 5 → 7 → 2 → 8 → 1

Final:
3 → 5 → 7 → 2 → 8 → 1
```

This explains why your implementation swaps only when `i % 2 === 0`.

## **4. Optimized solution – O(N) time**

We can store node references in an array, rearrange their order, and reconnect the nodes.

This physically rearranges the linked list rather than swapping values.

```javascript
function reverseByReducingSegments(head) {
  if (!head) return null;

  const nodes = [];
  let current = head;

  // Store node references.
  while (current) {
    nodes.push(current);
    current = current.next;
  }

  const n = nodes.length;

  if (n % 2 !== 0) {
    throw new RangeError("List length must be even");
  }

  // Swap alternating symmetric node positions.
  for (let left = 0; left < n / 2; left += 2) {
    const right = n - 1 - left;

    [nodes[left], nodes[right]] = [nodes[right], nodes[left]];
  }

  // Reconnect nodes in the new order.
  for (let i = 0; i < n - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  nodes[n - 1].next = null;

  return nodes[0];
}
```

### **Dry run**

Input:

```plaintext
1 → 5 → 2 → 7 → 8 → 3
```

Initial node references:

```plaintext
Index:  0  1  2  3  4  5
Value:  1  5  2  7  8  3
```

First swap:

```plaintext
Swap index 0 and 5

3  5  2  7  8  1
```

Second swap:

```plaintext
Swap index 2 and 3

3  5  7  2  8  1
```

Reconnect:

```plaintext
3 → 5 → 7 → 2 → 8 → 1 → null
```

O(N) time

- Time complexity: O(N).
- Auxiliary space: O(N) for storing node references.
- Node values are not changed.
- Existing nodes are reused.

## **5. Optimized value-swapping solution**

If the interviewer allows swapping node values rather than physically moving nodes, we can use an array of values.

```javascript
function reverseByReducingSegmentsValues(head) {
  if (!head) return null;

  const values = [];
  let current = head;

  while (current) {
    values.push(current.val);
    current = current.next;
  }

  const n = values.length;

  if (n % 2 !== 0) {
    throw new RangeError("List length must be even");
  }

  for (let left = 0; left < n / 2; left += 2) {
    const right = n - 1 - left;

    [values[left], values[right]] = [values[right], values[left]];
  }

  current = head;
  let index = 0;

  while (current) {
    current.val = values[index++];
    current = current.next;
  }

  return head;
}
```

**Complexity:** O(N) time and O(N) auxiliary space.

This approach preserves the original node connections but changes their values.

## **6. Compare all three approaches**

| Approach                     | Time  | Auxiliary space | Changes       |
| ---------------------------- | ----- | --------------- | ------------- |
| Your original implementation | O(N²) | O(1)            | Swaps values  |
| Array of node references     | O(N)  | O(N)            | Relinks nodes |
| Array of values              | O(N)  | O(N)            | Swaps values  |

## **7. Important interview follow-up questions**

1. Can you solve this without using an auxiliary array?
2. Can you physically rearrange nodes instead of swapping values?
3. How would you handle an odd-length linked list?
4. How would you solve this for a doubly linked list?
5. Can you implement it recursively?
6. How would you prove the resulting node order mathematically?
7. What happens if the linked list contains duplicate values?
8. Can you preserve the original linked list?
9. Can you perform the operation on a circular linked list?
10. Can you optimize the algorithm for a very large linked list?

**Key interview insight:** The repeated segment reversals are equivalent to swapping every alternate pair of symmetric positions. Recognizing this pattern reduces the original O(N²) approach to O(N) time.

# **Reverse Linked List by Reducing Segment Size – 10 Advanced Variations**

First, let's establish the key observation that makes all these variations easier.

The repeated reversal operation is equivalent to swapping symmetric nodes at alternating positions.

For an even-length list:

```plaintext
Original:
1 → 5 → 2 → 7 → 8 → 3

Swap positions 0 and 5:
3 → 5 → 2 → 7 → 8 → 1

Swap positions 2 and 3:
3 → 5 → 7 → 2 → 8 → 1
```

For a list of length N, the transformation is:

\\[ result[i] = \begin{cases} original[N-1-i], & i \text{ even and } i < N/2\\\ original[i], & \text{otherwise} \end{cases} \\]

For odd-length lists, the middle node remains unchanged.

This observation is the foundation for the following solutions.

## **1. Solve without an auxiliary array**

**Problem:** Transform the linked list without storing its nodes or values in an array.

One simple approach is to repeatedly find and swap symmetric nodes using pointers.

This uses O(1) auxiliary space, but takes O(N²) time because finding each node requires traversal.

### **Implementation**

```javascript
function reverseReducingNoArray(head) {
  if (!head) return null;

  // Find list length.
  let n = 0;
  let current = head;

  while (current) {
    n++;
    current = current.next;
  }

  if (n % 2 !== 0) {
    throw new RangeError("Expected an even-length list");
  }

  // Swap nodes at positions left and right.
  function swapNodes(head, left, right) {
    if (left === right) return head;

    const dummy = new Node(0);
    dummy.next = head;

    let prevA = dummy;
    let prevB = dummy;

    for (let i = 0; i < left; i++) {
      prevA = prevA.next;
    }

    for (let i = 0; i < right; i++) {
      prevB = prevB.next;
    }

    const a = prevA.next;
    const b = prevB.next;

    if (a.next === b) {
      prevA.next = b;
      a.next = b.next;
      b.next = a;
    } else {
      const nextA = a.next;
      const nextB = b.next;

      prevA.next = b;
      b.next = nextA;

      prevB.next = a;
      a.next = nextB;
    }

    return dummy.next;
  }

  for (let left = 0; left < n / 2; left += 2) {
    const right = n - 1 - left;
    head = swapNodes(head, left, right);
  }

  return head;
}
```

**Complexity**

- Time: O(N²).
- Auxiliary space: O(1).

This is a space-efficient approach, but not the best choice for very large lists.

## **2. Physically rearrange nodes instead of swapping values**

**Problem:** Preserve the actual node objects and change their `next` connections.

This is important when nodes contain additional data, references, or external identity.

We can use the node-reference array approach from the previous explanation.

```javascript
function reverseReducingNodes(head) {
  if (!head) return null;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  const n = nodes.length;

  for (let left = 0; left < Math.floor(n / 2); left += 2) {
    const right = n - 1 - left;

    [nodes[left], nodes[right]] = [nodes[right], nodes[left]];
  }

  // Reconnect the actual nodes.
  for (let i = 0; i < n - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  nodes[n - 1].next = null;

  return nodes[0];
}
```

**Example**

```plaintext
Original node references:
A → B → C → D → E → F

After rearrangement:
F → B → D → C → E → A
```

Notice that no node values are exchanged. The same six node objects are reused.

**Complexity:** O(N) time, O(N) auxiliary space.

## **3. Handle an odd-length linked list**

**Problem:** Support both even and odd lengths.

For an odd-length list, the center element remains in its original position.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5
```

**Output**

```plaintext
5 → 2 → 3 → 4 → 1
```

For seven elements:

```plaintext
Original:
1 → 2 → 3 → 4 → 5 → 6 → 7

Swap positions 0 and 6:
7 → 2 → 3 → 4 → 5 → 6 → 1

Swap positions 2 and 4:
7 → 2 → 5 → 4 → 3 → 6 → 1

Final:
7 → 2 → 5 → 4 → 3 → 6 → 1
```

### **Implementation**

```javascript
function reverseReducingOddEven(head) {
  if (!head) return null;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  const n = nodes.length;

  for (let left = 0; left < Math.floor(n / 2); left += 2) {
    const right = n - 1 - left;

    [nodes[left], nodes[right]] = [nodes[right], nodes[left]];
  }

  for (let i = 0; i < n - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  nodes[n - 1].next = null;

  return nodes[0];
}
```

**Complexity:** O(N) time, O(N) auxiliary space.

Notice that this also handles even-length lists. The odd-length center is automatically left untouched.

## **4. Solve for a doubly linked list**

**Problem:** Rearrange a doubly linked list while maintaining both `next` and `prev` pointers.

### **Node class**

```javascript
class DoublyNode {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}
```

### **Implementation**

```javascript
function reverseReducingDoubly(head) {
  if (!head) return null;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  const n = nodes.length;

  for (let left = 0; left < Math.floor(n / 2); left += 2) {
    const right = n - 1 - left;

    [nodes[left], nodes[right]] = [nodes[right], nodes[left]];
  }

  for (let i = 0; i < n; i++) {
    nodes[i].prev = i > 0 ? nodes[i - 1] : null;
    nodes[i].next = i < n - 1 ? nodes[i + 1] : null;
  }

  return nodes[0];
}
```

**Example**

```plaintext
Original:
1 ⇄ 2 ⇄ 3 ⇄ 4 ⇄ 5 ⇄ 6

Result:
6 ⇄ 2 ⇄ 4 ⇄ 3 ⇄ 5 ⇄ 1
```

**Important:** Both directions must be updated. Updating only `next` can leave an invalid doubly linked list.

**Complexity:** O(N) time, O(N) auxiliary space.

## **5. Implement recursively**

**Problem:** Use recursion to perform the transformation without an auxiliary array.

We can use recursion to reach the middle while maintaining a pointer to the node from the beginning.

The recursive calls retain the corresponding nodes on the call stack. During unwinding, we swap the values of alternating symmetric nodes.

```javascript
function reverseReducingRecursive(head) {
  let left = head;
  let index = 0;

  function process(right) {
    if (!right) return 0;

    const n = process(right.next);

    // During unwinding, n is the current right-side index.
    if (index < n / 2 && index % 2 === 0) {
      const temp = left.val;
      left.val = right.val;
      right.val = temp;
    }

    left = left.next;
    index++;

    return n + 1;
  }

  const length = process(head);

  if (length % 2 !== 0) {
    // Odd length is also supported.
  }

  return head;
}
```

### **Dry run**

```plaintext
Original:
1 → 5 → 2 → 7 → 8 → 3

Recursive calls reach:
3 → 8 → 7 → 2 → 5 → 1

Unwinding:

Swap 1 and 3:
3 → 5 → 2 → 7 → 8 → 1

Swap 2 and 7:
3 → 5 → 7 → 2 → 8 → 1
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(N) recursion stack.

This version swaps values. To physically rearrange nodes, the recursive frames can instead return updated sublist connections, but that requires more involved pointer management.

## **6. Prove the resulting node order mathematically**

This is a useful senior-level interview question.

Let the original list be:

\\[ L = [a_0,a_1,a_2,\ldots,a\_{N-1}] \\]

After the repeated operations, the resulting list is:

\\[ R = [a\_{N-1},a_1,a\_{N-3},a_3,\ldots] \\]

More generally:

\\[ R_i = \begin{cases} a\_{N-1-i}, & 0 \leq i < \lfloor N/2 \rfloor,\ i \text{ even}\\\ a_i, & \text{otherwise} \end{cases} \\]

For example, N = 8:

## **Original positions**

**0**

**1**

**2**

**3**

**4**

**5**

**6**

**7**

## **Resulting original positions**

**7**

**1**

**5**

**3**

**4**

**2**

**6**

**0**

Each output position identifies the original node index.

### **Why is this correct?**

Consider each reversal operation.

1. The first reversal puts the original last node at the beginning.
2. The next reversal acts only on the remaining middle segment, placing the original third-last node next.
3. The next reversal places the original fifth-last node next.
4. The process continues until the middle is reached.
5. The untouched alternating nodes retain their relative positions.

Therefore, the transformation is equivalent to swapping:

\\[ (0,N-1), (2,N-3), (4,N-5), \ldots \\]

This proves the array-based algorithm implements the required transformation.

## **7. What happens with duplicate values?**

**Problem:** Handle repeated values without losing node identity.

Consider:

```plaintext
Input:
10 → 20 → 10 → 30 → 20 → 10
```

The expected result is:

```plaintext
10 → 20 → 30 → 10 → 20 → 10
```

The important point is that duplicate values do not affect the algorithm.

We operate on node positions, not value equality.

For example:

```javascript
const a = new Node(10);
const b = new Node(10);

console.log(a.val === b.val); // true
console.log(a === b); // false
```

The two nodes have equal values but different identities.

**Recommended:** Use node references and never use `indexOf(value)` to identify nodes when duplicate values are possible.

**Complexity:** O(N) time, O(N) auxiliary space with the node-array implementation.

## **8. Preserve the original linked list**

**Problem:** Return a transformed copy while leaving all original nodes and connections unchanged.

### **Implementation**

```javascript
function reverseReducingCopy(head) {
  if (!head) return null;

  const nodes = [];
  let current = head;

  // Create new nodes.
  while (current) {
    nodes.push(new Node(current.val));
    current = current.next;
  }

  const n = nodes.length;

  // Rearrange copied node references.
  for (let left = 0; left < Math.floor(n / 2); left += 2) {
    const right = n - 1 - left;

    [nodes[left], nodes[right]] = [nodes[right], nodes[left]];
  }

  // Reconnect the copied nodes.
  for (let i = 0; i < n - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  nodes[n - 1].next = null;

  return nodes[0];
}
```

### **Example**

```javascript
const original = createLinkedList([1, 5, 2, 7, 8, 3]);

const result = reverseReducingCopy(original);

printList(original);
// 1 → 5 → 2 → 7 → 8 → 3

printList(result);
// 3 → 5 → 7 → 2 → 8 → 1
```

**Complexity:**

- Time: O(N).
- Auxiliary/output space: O(N).

The original list is unchanged. This is a shallow copy of the values; nested objects inside `val` remain shared.

## **9. Perform the operation on a circular linked list**

**Problem:** Apply the same transformation while preserving the circular connection.

**Input**

```plaintext
1 → 5 → 2 → 7 → 8 → 3
↑                   |
└───────────────────┘
```

**Output**

```plaintext
3 → 5 → 7 → 2 → 8 → 1
↑                   |
└───────────────────┘
```

### **Implementation**

The easiest approach is to temporarily make the circular list linear, perform the transformation, and restore circularity.

```javascript
function reverseReducingCircular(head) {
  if (!head || head.next === head) return head;

  // Find the original tail.
  let tail = head;

  while (tail.next !== head) {
    tail = tail.next;
  }

  // Temporarily break the circle.
  tail.next = null;

  // Perform the transformation.
  const newHead = reverseReducingNodes(head);

  // Find the new tail.
  let newTail = newHead;

  while (newTail.next) {
    newTail = newTail.next;
  }

  // Restore circularity.
  newTail.next = newHead;

  return newHead;
}
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(N), because `reverseReducingNodes` uses an array.
- Circular structure is restored before returning.

## **10. Optimize for a very large linked list**

**Problem:** Process a very large linked list where allocating an array of N node references may consume too much memory.

There are two main trade-offs.

### **Approach A: O(1) auxiliary space**

Use the no-array implementation from question 1.

- Time: O(N²).
- Auxiliary space: O(1).
- No additional node-reference storage.

This is useful when memory is extremely constrained and the list is relatively small.

### **Approach B: O(N) time with O(N) auxiliary space**

Use the node-reference array implementation from question 2.

- Time: O(N).
- Auxiliary space: O(N).
- Each node is visited a constant number of times.

This is generally preferable for large lists when memory is available.

### **Approach C: Process nodes in chunks**

If the linked list is too large to fit into available memory, node references can be processed in bounded-size chunks.

However, this requires additional passes or external storage because the algorithm needs to identify symmetric nodes.

A chunk-based approach can reduce peak memory usage, but it does not automatically guarantee O(N) time. Its performance depends on how the chunks are indexed and accessed.

**Important interview distinction:** You cannot assume that a singly linked list supports O(1) access to its Nth node. Avoid claiming that chunking alone gives O(N) time and O(1) space.

## **11. Correction to the recursive implementation**

One important correction to question 5: the recursive implementation should use the known list length to determine which symmetric nodes to swap.

Here is the corrected version:

```javascript
function reverseReducingRecursive(head) {
  if (!head) return null;

  let length = 0;
  let current = head;

  while (current) {
    length++;
    current = current.next;
  }

  let left = head;
  let leftIndex = 0;

  function traverse(right) {
    if (!right) return;

    traverse(right.next);

    if (leftIndex < Math.floor(length / 2) && leftIndex % 2 === 0) {
      const temp = left.val;
      left.val = right.val;
      right.val = temp;
    }

    left = left.next;
    leftIndex++;
  }

  traverse(head);

  return head;
}
```

This version supports both odd and even lengths.

**Complexity:** O(N) time, O(N) recursion stack, and O(1) additional iterative storage.

# **12. Final comparison**

| #   | Variation                   | Time            | Auxiliary space           |
| --- | --------------------------- | --------------- | ------------------------- |
| 1   | No auxiliary array          | O(N²)           | O(1)                      |
| 2   | Physical node rearrangement | O(N)            | O(N)                      |
| 3   | Odd-length support          | O(N)            | O(N)                      |
| 4   | Doubly linked list          | O(N)            | O(N)                      |
| 5   | Recursive implementation    | O(N)            | O(N)                      |
| 6   | Mathematical proof          | O(N) to execute | Depends on implementation |
| 7   | Duplicate values            | O(N)            | O(N)                      |
| 8   | Preserve original list      | O(N)            | O(N)                      |
| 9   | Circular linked list        | O(N)            | O(N)                      |
| 10  | Large-list approaches       | O(N²) or O(N)   | O(1) or O(N)              |

# **13. Interview questions to test your understanding**

**Quick interview quiz**

5/5 revealed

**1. For a list of length 10, which original positions are swapped?**

(0,9), (2,7), and (4,5). Positions 1, 3, 6, 7? No: position 7 is already paired with position 2, and position 9 with position 0. The untouched positions are 1, 3, 6, and 8.

**2. Does the algorithm change node values?**

Not necessarily. The array-of-node-references implementation changes node connections. The recursive implementation above swaps values.

**3. What happens to the middle node in an odd-length list?**

It remains in its original position because it is never part of a symmetric pair.

**4. Can an O(1)-space solution also achieve O(N) time?**

It may be possible with more sophisticated pointer rearrangement, but the simple no-array symmetric-node approach takes O(N²). Do not claim O(N) without presenting and proving a concrete algorithm.

**5. Why does the circular implementation temporarily break the circle?**

The linear transformation expects a null-terminated list. Breaking the circle prevents traversal from looping indefinitely; circularity is restored afterward.

**My recommendation for interview preparation:** Master the mathematical position-swap pattern, the O(N) node-reference implementation, and the O(1)-space pointer-based trade-off. Those three concepts demonstrate that you understand both the transformation and its implementation costs.
