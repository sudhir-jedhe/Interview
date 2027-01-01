# **Linked List – Remove Middle Points from Horizontal and Vertical Line Segments**

## **1. Problem Statement**

You are given a singly linked list of coordinate points `(x, y)`.

Every pair of adjacent points represents either:

- A horizontal line: both points have the same `y` coordinate.
- A vertical line: both points have the same `x` coordinate.

Remove all intermediate points that lie on the same continuous horizontal or vertical line.

Keep only the endpoints of each line segment, including turning points.

## **2. Example 1**

**Input:**

```plaintext
(0,10) → (1,10) → (5,10) → (7,10)
                                  |
                                (7,5) → (20,5) → (40,5)
```

**Output:**

```plaintext
(0,10) → (7,10)
              |
            (7,5) → (40,5)
```

**Explanation:**

- `(1,10)` and `(5,10)` are intermediate horizontal points.
- `(20,5)` is an intermediate horizontal point.
- Keep `(0,10)`, `(7,10)`, `(7,5)` and `(40,5)`.

## **3. Optimized JavaScript Solution – Iterative**

I recommend an iterative solution instead of the recursive implementation in the question.

```javascript
class Node {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.next = null;
  }
}

function deleteMiddle(head) {
  if (!head) return null;

  let current = head;

  while (current && current.next && current.next.next) {
    const next = current.next;
    const nextNext = next.next;

    // Vertical segment
    if (current.x === next.x && next.x === nextNext.x) {
      current.next = nextNext;
    }

    // Horizontal segment
    else if (current.y === next.y && next.y === nextNext.y) {
      current.next = nextNext;
    }

    // Turn or direction change: keep the middle node
    else {
      current = next;
    }
  }

  return head;
}

function printList(head) {
  const result = [];

  while (head) {
    result.push(`(${head.x},${head.y})`);
    head = head.next;
  }

  console.log(result.join(" -> "));
}
```

## **4. Dry Run**

Input:

```plaintext
(0,10) → (1,10) → (3,10) → (10,10)
                                  |
                                (10,8)
                                  |
                                (10,5) → (20,5) → (40,5)
```

| Current | Next    | NextNext | Action             |
| ------- | ------- | -------- | ------------------ |
| (0,10)  | (1,10)  | (3,10)   | Remove (1,10)      |
| (0,10)  | (3,10)  | (10,10)  | Remove (3,10)      |
| (0,10)  | (10,10) | (10,8)   | Keep turning point |
| (10,10) | (10,8)  | (10,5)   | Remove (10,8)      |
| (10,10) | (10,5)  | (20,5)   | Keep turning point |
| (10,5)  | (20,5)  | (40,5)   | Remove (20,5)      |

**Final output:**

```plaintext
(0,10) → (10,10) → (10,5) → (40,5)
```

## **5. Why does this algorithm work?**

We examine three consecutive nodes:

```plaintext
current → next → nextNext
```

There are three possibilities:

**Case 1: Horizontal line**

```plaintext
(0,10) → (5,10) → (10,10)
```

All three have the same Y coordinate.

Remove the middle node:

```plaintext
(0,10) → (10,10)
```

**Case 2: Vertical line**

```plaintext
(10,10)
    |
 (10,5)
    |
 (10,0)
```

All three have the same X coordinate.

Remove the middle node.

**Case 3: Direction changes**

```plaintext
(0,10) → (10,10)
              |
            (10,5)
```

The middle point is a turning point. Preserve it.

## **6. Complexity Analysis**

| Complexity      | Value | Explanation                                      |
| --------------- | ----- | ------------------------------------------------ |
| Time            | O(N)  | Each node is examined a constant number of times |
| Auxiliary space | O(1)  | Only pointers are used                           |

The iterative solution avoids recursive call-stack overhead.

## **7. Alternative: Recursive Solution**

Your original code uses recursion. Here is a cleaner recursive implementation:

```javascript
function deleteMiddleRecursive(head) {
  if (!head || !head.next || !head.next.next) {
    return head;
  }

  const next = head.next;
  const nextNext = next.next;

  const horizontal = head.y === next.y && next.y === nextNext.y;

  const vertical = head.x === next.x && next.x === nextNext.x;

  if (horizontal || vertical) {
    head.next = nextNext;
  } else {
    head = next;
  }

  head.next = deleteMiddleRecursive(head.next);

  return head;
}
```

**Complexity:**

- Time: O(N)
- Auxiliary space: O(N) worst case due to recursion.

The iterative solution is preferable for production code and large linked lists.

## **8. Important Edge Cases**

| Input condition          | Expected behavior                      |
| ------------------------ | -------------------------------------- |
| Empty list               | Return `null`                          |
| Single node              | Return unchanged                       |
| Two nodes                | Return unchanged                       |
| All horizontal points    | Keep first and last                    |
| All vertical points      | Keep first and last                    |
| Horizontal then vertical | Preserve turning point                 |
| Vertical then horizontal | Preserve turning point                 |
| Negative coordinates     | Work normally                          |
| Duplicate coordinates    | Handle according to segment validation |
| Invalid diagonal segment | Reject or report invalid input         |

**Important assumption:** The input must contain valid horizontal or vertical adjacent segments. A diagonal segment is invalid.

## **9. Senior-Level Interview Follow-up Questions**

1. How would you solve this without modifying the original linked list?
2. How would you remove middle points from a doubly linked list?
3. How would you handle circular linked lists?
4. How would you validate that every adjacent pair forms a horizontal or vertical segment?
5. How would you handle diagonal segments?
6. How would you solve this iteratively using a stack?
7. How would you remove points when coordinates are floating-point numbers?
8. How would you handle consecutive duplicate coordinates?
9. How would you process millions of coordinate points efficiently?
10. How would you preserve the original list while returning a new compressed list?

**One important observation about your original implementation:** It uses a global `head`, recursively moves that global reference, and uses `document.write`. This makes it harder to reuse and test. Passing `head` as a function argument and returning the updated head, as in the solutions above, is cleaner and safer.

# **Remove Middle Points from Linked List – 10 Advanced Follow-ups**

We will use the same rule throughout:

- Keep the first and last point of each straight-line segment.
- Remove intermediate points on horizontal or vertical segments.
- Preserve turning points.
- Do not change the order of points.

Example:

```plaintext
Input:
(0,10) → (1,10) → (5,10) → (7,10)
                                  |
                                (7,5) → (20,5) → (40,5)

Output:
(0,10) → (7,10)
              |
            (7,5) → (40,5)
```

## **1. Solve without modifying the original linked list**

Create a new linked list and copy only the required points.

**JavaScript implementation**

```javascript
class Node {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.next = null;
  }
}

function appendNode(head, tail, x, y) {
  const node = new Node(x, y);

  if (!head) {
    return { head: node, tail: node };
  }

  tail.next = node;

  return { head, tail: node };
}

function compressWithoutModifyingOriginal(head) {
  if (!head) return null;

  let newHead = null;
  let newTail = null;

  let current = head;

  while (current) {
    const prev = current;
    const next = current.next;

    // Keep the first point
    if (!next || !next.next) {
      const result = appendNode(newHead, newTail, prev.x, prev.y);

      newHead = result.head;
      newTail = result.tail;

      if (!next) break;

      current = next;
      continue;
    }

    const horizontal = current.y === next.y && next.y === next.next.y;

    const vertical = current.x === next.x && next.x === next.next.x;

    if (!horizontal && !vertical) {
      const result = appendNode(newHead, newTail, current.x, current.y);

      newHead = result.head;
      newTail = result.tail;
    }

    current = next;
  }

  return newHead;
}
```

The implementation above illustrates copying, but a simpler and more reliable implementation is to first collect the required points and then build the new list. Here is that recommended version:

```javascript
function compressCopy(head) {
  const kept = [];

  let current = head;

  while (current) {
    const next = current.next;

    if (
      !next ||
      !next.next ||
      !(
        (current.x === next.x && next.x === next.next.x) ||
        (current.y === next.y && next.y === next.next.y)
      )
    ) {
      kept.push([current.x, current.y]);
    }

    current = next;
  }

  let newHead = null;
  let tail = null;

  for (const [x, y] of kept) {
    const node = new Node(x, y);

    if (!newHead) {
      newHead = node;
    } else {
      tail.next = node;
    }

    tail = node;
  }

  return newHead;
}
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(N)

The original linked list remains unchanged.

## **2. Remove middle points from a doubly linked list**

A doubly linked list contains:

```plaintext
prev ← node → next
```

When removing a middle point, update both pointers.

```javascript
class DoublyNode {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.prev = null;
    this.next = null;
  }
}

function removeMiddleDoubly(head) {
  let current = head;

  while (current && current.next && current.next.next) {
    const middle = current.next;
    const next = middle.next;

    const horizontal = current.y === middle.y && middle.y === next.y;

    const vertical = current.x === middle.x && middle.x === next.x;

    if (horizontal || vertical) {
      current.next = next;
      next.prev = current;

      middle.prev = null;
      middle.next = null;
    } else {
      current = middle;
    }
  }

  return head;
}
```

**Important:** When removing a node, update both `prev` and `next`. Otherwise, backward traversal may become incorrect.

Complexity: O(N) time, O(1) auxiliary space.

## **3. Handle circular linked lists**

A circular linked list does not terminate with `null`.

```plaintext
A → B → C → D → E
↑               |
└───────────────┘
```

We need to:

1. Count the nodes.
2. Temporarily break the circular link.
3. Apply the normal compression algorithm.
4. Restore circularity.

```javascript
function compressCircular(head) {
  if (!head || !head.next) return head;

  // Find the tail
  let tail = head;

  while (tail.next !== head) {
    tail = tail.next;
  }

  // Temporarily make the list linear
  tail.next = null;

  const result = deleteMiddle(head);

  // Find the new tail
  let newTail = result;

  while (newTail.next) {
    newTail = newTail.next;
  }

  // Restore circularity
  newTail.next = result;

  return result;
}
```

Here, `deleteMiddle` is the iterative implementation from the previous answer.

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)

The original head remains the first node.

## **4. Validate every adjacent pair**

Every pair of adjacent points must satisfy at least one condition:

\\[ (x_1=x_2)\quad \text{OR}\quad(y_1=y_2) \\]

Otherwise, the segment is diagonal.

```javascript
function validateList(head) {
  let current = head;

  while (current && current.next) {
    const next = current.next;

    const vertical = current.x === next.x;
    const horizontal = current.y === next.y;

    if (!vertical && !horizontal) {
      return {
        valid: false,
        message: `Invalid segment: (${current.x},${current.y}) → (${next.x},${next.y})`,
      };
    }

    current = next;
  }

  return {
    valid: true,
    message: "All segments are valid",
  };
}
```

Example:

```javascript
const result = validateList(head);

console.log(result);
```

**Complexity:** O(N) time and O(1) auxiliary space.

Note that identical consecutive coordinates satisfy both conditions. You may choose to allow them or reject them as duplicates.

## **5. Handle diagonal segments**

Suppose the input is:

```plaintext
(0,0) → (2,2) → (4,4) → (6,6)
```

All points lie on a diagonal line.

There are two possible requirements.

**Option A: Reject diagonal segments**

If the problem only permits horizontal and vertical lines, reject diagonal input.

```javascript
function isValidSegment(a, b) {
  return a.x === b.x || a.y === b.y;
}
```

**Option B: Remove intermediate diagonal points too**

Use the cross-product condition.

Three points are collinear when:

\\[ (x_2-x_1)(y_3-y_1) = (y_2-y_1)(x_3-x_1) \\]

```javascript
function areCollinear(a, b, c) {
  return (b.x - a.x) * (c.y - a.y) === (b.y - a.y) * (c.x - a.x);
}
```

Then:

```javascript
function compressCollinear(head) {
  if (!head) return null;

  let current = head;

  while (current && current.next && current.next.next) {
    if (areCollinear(current, current.next, current.next.next)) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }

  return head;
}
```

This removes intermediate collinear points, including diagonal ones.

**Important distinction:** This algorithm compresses consecutive collinear points. It does not validate that the entire original path consists only of horizontal and vertical segments.

## **6. Solve iteratively using a stack**

A stack can store the points that must be retained.

For every incoming point, inspect the last three points.

If the middle point is collinear with the other two, remove it.

```javascript
function compressUsingStack(head) {
  const stack = [];

  let current = head;

  while (current) {
    stack.push(current);

    while (stack.length >= 3) {
      const n = stack.length;

      const a = stack[n - 3];
      const b = stack[n - 2];
      const c = stack[n - 1];

      const horizontal = a.y === b.y && b.y === c.y;

      const vertical = a.x === b.x && b.x === c.x;

      if (horizontal || vertical) {
        stack.splice(n - 2, 1);
      } else {
        break;
      }
    }

    current = current.next;
  }

  // Build a new list
  let newHead = null;
  let tail = null;

  for (const point of stack) {
    const node = new Node(point.x, point.y);

    if (!newHead) newHead = node;
    else tail.next = node;

    tail = node;
  }

  return newHead;
}
```

**Complexity**

- Time: O(N) under the intended straight-segment input assumptions.
- Auxiliary space: O(N).

The stack is useful when processing points incrementally, but it uses more memory than the in-place two-pointer solution.

## **7. Handle floating-point coordinates**

Direct equality can be unreliable with floating-point calculations.

For example:

```javascript
0.1 + 0.2 === 0.3; // false
```

Use a tolerance.

```javascript
function nearlyEqual(a, b, epsilon = 1e-9) {
  return Math.abs(a - b) <= epsilon;
}
```

Update the segment checks:

```javascript
function isHorizontal(a, b, c) {
  return nearlyEqual(a.y, b.y) && nearlyEqual(b.y, c.y);
}

function isVertical(a, b, c) {
  return nearlyEqual(a.x, b.x) && nearlyEqual(b.x, c.x);
}
```

**Important:** Floating-point tolerance should depend on the coordinate scale and measurement precision. For very large or very small coordinates, a fixed epsilon may not be appropriate.

## **8. Handle consecutive duplicate coordinates**

Example:

```plaintext
(0,10) → (0,10) → (5,10) → (10,10)
```

The duplicate points represent the same location.

We can remove consecutive duplicates before compression.

```javascript
function removeDuplicates(head) {
  let current = head;

  while (current && current.next) {
    const next = current.next;

    if (current.x === next.x && current.y === next.y) {
      current.next = next.next;
      next.next = null;
    } else {
      current = current.next;
    }
  }

  return head;
}
```

Combine both operations:

```javascript
function normalizeAndCompress(head) {
  head = removeDuplicates(head);
  return deleteMiddle(head);
}
```

**Complexity:** O(N) time, O(1) auxiliary space.

If using floating-point coordinates, use `nearlyEqual` for duplicate detection too.

## **9. Process millions of coordinate points efficiently**

For millions of nodes, focus on memory, traversal, and allocation overhead.

Recommended strategies:

1. Use an iterative algorithm rather than recursion.
2. Avoid converting the entire linked list into an array unless necessary.
3. Modify pointers directly when the original list may be changed.
4. Avoid creating temporary objects for every node.
5. Validate input while traversing when possible.
6. If input comes from a file or stream, process points incrementally.

The basic in-place algorithm is already efficient:

```javascript
function compressLargeList(head) {
  let current = head;

  while (current && current.next && current.next.next) {
    const middle = current.next;
    const last = middle.next;

    const sameX = current.x === middle.x && middle.x === last.x;

    const sameY = current.y === middle.y && middle.y === last.y;

    if (sameX || sameY) {
      current.next = last;
    } else {
      current = middle;
    }
  }

  return head;
}
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)

For millions of nodes, this is generally preferable to a stack or recursive solution.

## **10. Preserve original list and return a new compressed list**

This is a common interview requirement.

We can use a dummy node and append copies of the retained coordinates.

```javascript
function compressToNewList(head) {
  const dummy = new Node(0, 0);
  let tail = dummy;

  let current = head;

  while (current) {
    const next = current.next;

    const shouldKeep =
      !next ||
      !next.next ||
      !(
        (current.x === next.x && next.x === next.next.x) ||
        (current.y === next.y && next.y === next.next.y)
      );

    if (shouldKeep) {
      const copy = new Node(current.x, current.y);

      tail.next = copy;
      tail = copy;
    }

    current = next;
  }

  return dummy.next;
}
```

This is a clean implementation for the problem's valid horizontal/vertical path assumption.

**Complexity**

- Time: O(N)
- Auxiliary space: O(N) for the returned list.

The original nodes and pointers remain unchanged.

## **Final comparison**

| Approach             | Time | Auxiliary space | Original list modified? |
| -------------------- | ---- | --------------- | ----------------------- |
| Two pointers         | O(N) | O(1)            | Yes                     |
| Copy into new list   | O(N) | O(N)            | No                      |
| Doubly linked list   | O(N) | O(1)            | Yes                     |
| Circular linked list | O(N) | O(1)            | Yes                     |
| Stack                | O(N) | O(N)            | No                      |
| Recursive            | O(N) | O(N)            | Yes                     |

## **Senior-level interview takeaways**

- **Best overall:** Iterative two-pointer approach, O(N) time and O(1) space.
- **Immutable input:** Create a new compressed list.
- **Doubly linked list:** Update both `prev` and `next`.
- **Circular list:** Establish a safe traversal boundary before processing.
- **Floating-point coordinates:** Use a suitable tolerance.
- **Diagonal lines:** Use cross products if general collinearity is required.
- **Large input:** Avoid recursion and unnecessary allocations.

**One subtle point:** The simple three-node compression algorithm assumes that each straight segment is represented by consecutive points and that the path changes direction only at segment endpoints. If arbitrary self-intersections or repeated coordinates are allowed, define whether compression should follow the original path or merge geometrically overlapping segments before implementing it.
