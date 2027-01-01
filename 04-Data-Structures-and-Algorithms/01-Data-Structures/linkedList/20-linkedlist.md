# **JavaScript Linked List – Implementation and Code Review**

Your implementation uses an **array to store linked-list nodes**, while each node also maintains a `next` pointer.

This is a hybrid approach:

- The array provides direct index access.
- The `next` property maintains linked-list relationships.
- Array operations such as `splice()` manage insertion and deletion.

Let's implement it correctly and cover the important edge cases.

## **1. Complete JavaScript implementation**

```javascript
class LinkedList {
  constructor() {
    this.nodes = [];
  }

  // Number of nodes
  get size() {
    return this.nodes.length;
  }

  // First node
  get head() {
    return this.nodes[0] || null;
  }

  // Last node
  get tail() {
    return this.nodes[this.size - 1] || null;
  }

  // Insert at a specific index
  insertAt(index, value) {
    if (!Number.isInteger(index) || index < 0 || index > this.size) {
      throw new RangeError("Invalid index");
    }

    const previousNode = this.nodes[index - 1] || null;
    const nextNode = this.nodes[index] || null;

    const node = {
      value,
      next: nextNode,
    };

    if (previousNode) {
      previousNode.next = node;
    }

    this.nodes.splice(index, 0, node);

    return node;
  }

  // Insert at beginning
  insertFirst(value) {
    return this.insertAt(0, value);
  }

  // Insert at end
  insertLast(value) {
    return this.insertAt(this.size, value);
  }

  // Retrieve node at index
  getAt(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.size) {
      return null;
    }

    return this.nodes[index];
  }

  // Remove node at index
  removeAt(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.size) {
      return null;
    }

    const previousNode = this.nodes[index - 1] || null;

    const [removedNode] = this.nodes.splice(index, 1);

    if (previousNode) {
      previousNode.next = this.nodes[index] || null;
    }

    // Detach removed node
    removedNode.next = null;

    return removedNode;
  }

  // Remove all nodes
  clear() {
    for (const node of this.nodes) {
      node.next = null;
    }

    this.nodes = [];
  }

  // Reverse linked list
  reverse() {
    const reversed = this.nodes.reduce((acc, node) => {
      const copy = {
        value: node.value,
        next: acc[0] || null,
      };

      acc.unshift(copy);

      return acc;
    }, []);

    this.nodes = reversed;

    return this;
  }

  // Iterable support
  *[Symbol.iterator]() {
    yield* this.nodes;
  }

  // Optional map method
  map(callback) {
    return this.nodes.map(callback);
  }
}
```

## **2. Example usage**

```javascript
const list = new LinkedList();

list.insertFirst(1);
list.insertFirst(2);
list.insertFirst(3);
list.insertLast(4);
list.insertAt(3, 5);

console.log(list.size); // 5
console.log(list.head.value); // 3
console.log(list.head.next.value); // 2
console.log(list.tail.value); // 4

console.log([...list.map((e) => e.value)]);
// [3, 2, 1, 5, 4]

// Remove index 1
const removed = list.removeAt(1);

console.log(removed.value); // 2
console.log(list.getAt(1).value); // 1
console.log(list.head.next.value); // 1

console.log([...list.map((e) => e.value)]);
// [3, 1, 5, 4]

// Reverse
list.reverse();

console.log([...list.map((e) => e.value)]);
// [4, 5, 1, 3]

// Clear
list.clear();

console.log(list.size); // 0
console.log(list.head); // null
console.log(list.tail); // null
```

## **3. Visual explanation**

**Initial insertion**

```plaintext
insertFirst(1)
1 → null

insertFirst(2)
2 → 1 → null

insertFirst(3)
3 → 2 → 1 → null

insertLast(4)
3 → 2 → 1 → 4 → null

insertAt(3, 5)
3 → 2 → 1 → 5 → 4 → null
```

**Array representation**

# **3**

Index 0

# **2**

Index 1

# **1**

Index 2

# **5**

Index 3

# **4**

Index 4

Each array element stores a node object with value and next.

**Linked-list representation**

**3**

**2**

**1**

**5**

**4**

→ null

**After reverse():**

```plaintext
4 → 5 → 1 → 3 → null
```

## **4. Important implementation issues in your original code**

| Issue               | Explanation                                                         | Correction                           |
| ------------------- | ------------------------------------------------------------------- | ------------------------------------ |
| Invalid index       | Negative or oversized indices can produce incorrect pointer updates | Validate indices                     |
| `removeAt()` return | `splice()` returns an array, not the removed node directly          | Destructure the result               |
| Removed node        | Its old `next` reference remains connected                          | Set `removedNode.next = null`        |
| `reverse()`         | Creates new node objects                                            | Consider in-place reversal           |
| `map()`             | Not provided by the original class                                  | Add `map()` or use `[...list].map()` |
| `clear()`           | Drops array references but doesn't detach nodes                     | Optionally clear each `next` pointer |

**One important correction:** The implementation above includes an optional `map()` method because your example uses `list.map()`. Without it, use:

```javascript
[...list].map((node) => node.value);
```

## **5. Complexity analysis**

Your implementation is array-backed, so its complexity differs from a traditional linked list.

| Operation     | Array-backed implementation | Traditional singly linked list |
| ------------- | --------------------------- | ------------------------------ |
| `size`        | O(1)                        | O(1) with size property        |
| `head`        | O(1)                        | O(1)                           |
| `tail`        | O(1)                        | O(1) with tail property        |
| `insertFirst` | O(N)                        | O(1)                           |
| `insertLast`  | O(1) amortized              | O(1) with tail                 |
| `insertAt`    | O(N)                        | O(N)                           |
| `getAt`       | O(1)                        | O(N)                           |
| `removeAt`    | O(N)                        | O(N)                           |
| `clear`       | O(N) if detaching nodes     | O(1) if dropping references    |
| `reverse`     | O(N)                        | O(N)                           |

Why is `insertFirst()` O(N)?

Because `Array.prototype.splice(0, 0, node)` shifts all existing array elements to the right.

## **6. Interview follow-up questions**

For senior JavaScript interviews, these are useful extensions:

1. Implement the linked list without using an array.
2. Implement `insertFirst()` and `removeFirst()` in O(1).
3. Implement `insertLast()` and `removeLast()`.
4. Maintain both `head` and `tail` without an array.
5. Implement an in-place reverse without creating new nodes.
6. Implement `find(value)` and `contains(value)`.
7. Implement `remove(value)` to delete the first matching node.
8. Implement `removeAll(value)` to delete every matching node.
9. Implement a doubly linked list.
10. Implement a circular linked list.
11. Detect and remove a cycle using Floyd's algorithm.
12. Implement a custom iterator that traverses using `next`, not the array.
13. Implement `forEach()`, `map()`, and `filter()`.
14. Make the linked list compatible with `for...of`.
15. Implement a generic linked-list-based Queue and Stack.

## **7. Important senior-level distinction**

There are actually two different implementations worth knowing:

**Array-backed linked list**

- Stores nodes in an array.
- Provides O(1) index access.
- Insertion at the beginning requires shifting array elements.
- Useful for understanding the supplied implementation.

**True singly linked list**

- Stores only `head`, `tail`, and `size`.
- Nodes connect through `next`.
- No array is used.
- Supports O(1) insertion at the beginning and end.
- Better demonstrates linked-list pointer manipulation.

**My recommendation for interview preparation:** Learn both, but prioritize the true singly linked list. It tests pointer manipulation, node references, edge cases, and algorithmic complexity much more effectively.

1. Implement the linked list without using an array.
2. Implement insertFirst() and removeFirst() in O(1).
3. Implement insertLast() and removeLast().
4. Maintain both head and tail without an array.
5. Implement an in-place reverse without creating new nodes.
6. Implement find(value) and contains(value).
7. Implement remove(value) to delete the first matching node.
8. Implement removeAll(value) to delete every matching node.
9. Implement a doubly linked list.
10. Implement a circular linked list.
11. Detect and remove a cycle using Floyd's algorithm.
12. Implement a custom iterator that traverses using next, not the array.
13. Implement forEach(), map(), and filter().
14. Make the linked list compatible with for...of.
15. Implement a generic linked-list-based Queue and Stack.

# **Linked List – 10 Advanced JavaScript Interview Problems**

These questions cover advanced linked-list operations, pointer manipulation, caching, asynchronous processing, and data-structure design.

For each problem, we'll cover:

- Problem statement and example.
- Optimized JavaScript implementation.
- Step-by-step explanation.
- Time and auxiliary space complexity.
- Important edge cases and interview considerations.

# **1. Doubly linked list –&#x20;**`insertAt()`**&#x20;and&#x20;**`removeAt()`**&#x20;using the nearest end**

## **Problem statement**

Implement insertion and removal at a given index in a doubly linked list.

Instead of always traversing from `head`, choose the closest end:

- If the index is closer to `head`, traverse forward using `next`.
- If it is closer to `tail`, traverse backward using `prev`.

**Example**

Input:

```plaintext
10 ⇄ 20 ⇄ 30 ⇄ 40 ⇄ 50
```

Insert `25` at index `2`:

```plaintext
10 ⇄ 20 ⇄ 25 ⇄ 30 ⇄ 40 ⇄ 50
```

Remove index `3`:

```plaintext
10 ⇄ 20 ⇄ 25 ⇄ 40 ⇄ 50
```

## **Implementation**

```javascript
class DoublyNode {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  getNode(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.size) {
      return null;
    }

    // Traverse from nearest end
    if (index <= this.size / 2) {
      let current = this.head;

      for (let i = 0; i < index; i++) {
        current = current.next;
      }

      return current;
    }

    let current = this.tail;

    for (let i = this.size - 1; i > index; i--) {
      current = current.prev;
    }

    return current;
  }

  insertAt(index, value) {
    if (!Number.isInteger(index) || index < 0 || index > this.size) {
      throw new RangeError("Invalid index");
    }

    const node = new DoublyNode(value);

    if (index === 0) {
      node.next = this.head;

      if (this.head) {
        this.head.prev = node;
      } else {
        this.tail = node;
      }

      this.head = node;
    } else if (index === this.size) {
      node.prev = this.tail;

      if (this.tail) {
        this.tail.next = node;
      } else {
        this.head = node;
      }

      this.tail = node;
    } else {
      const nextNode = this.getNode(index);
      const previousNode = nextNode.prev;

      node.prev = previousNode;
      node.next = nextNode;

      previousNode.next = node;
      nextNode.prev = node;
    }

    this.size++;
    return node;
  }

  removeAt(index) {
    const node = this.getNode(index);

    if (!node) return null;

    const previousNode = node.prev;
    const nextNode = node.next;

    if (previousNode) {
      previousNode.next = nextNode;
    } else {
      this.head = nextNode;
    }

    if (nextNode) {
      nextNode.prev = previousNode;
    } else {
      this.tail = previousNode;
    }

    node.prev = null;
    node.next = null;

    this.size--;

    return node;
  }

  *[Symbol.iterator]() {
    let current = this.head;

    while (current) {
      yield current.value;
      current = current.next;
    }
  }
}
```

**Complexity**

| Operation           | Complexity    |
| ------------------- | ------------- |
| Find nearest node   | O(N/2) = O(N) |
| Insert at index     | O(N)          |
| Remove at index     | O(N)          |
| Insert at head/tail | O(1)          |
| Remove at head/tail | O(1)          |

**Interview insight:** Choosing the nearest end reduces the maximum traversal distance to approximately half the list length. Big-O remains O(N), but the constant factor improves.

# **2. Queue using a circular linked list**

## **Problem statement**

Implement FIFO queue operations using a circular singly linked list.

Maintain a `tail` pointer. The head can always be accessed through `tail.next`.

```plaintext
       ┌──────────────────────┐
       ↓                      |
10 → 20 → 30 ─────────────────┘
↑         ↑
Head      Tail
```

Operations:

- `enqueue()`: insert at tail.
- `dequeue()`: remove from head.
- `peek()`: read head value.

## **Implementation**

```javascript
class CircularQueue {
  constructor() {
    this.tail = null;
    this.size = 0;
  }

  enqueue(value) {
    const node = new Node(value);

    if (!this.tail) {
      node.next = node;
      this.tail = node;
    } else {
      node.next = this.tail.next;
      this.tail.next = node;
      this.tail = node;
    }

    this.size++;
    return this;
  }

  dequeue() {
    if (!this.tail) return undefined;

    const head = this.tail.next;

    if (head === this.tail) {
      this.tail = null;
    } else {
      this.tail.next = head.next;
    }

    head.next = null;
    this.size--;

    return head.value;
  }

  peek() {
    return this.tail ? this.tail.next.value : undefined;
  }

  isEmpty() {
    return this.size === 0;
  }

  get length() {
    return this.size;
  }

  *[Symbol.iterator]() {
    if (!this.tail) return;

    let current = this.tail.next;

    for (let i = 0; i < this.size; i++) {
      yield current.value;
      current = current.next;
    }
  }
}
```

**Example**

```javascript
const queue = new CircularQueue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log([...queue]); // [10, 20, 30]

console.log(queue.dequeue()); // 10
console.log(queue.peek()); // 20

console.log([...queue]); // [20, 30]
```

**Complexity**

| Operation | Time |
| --------- | ---- |
| Enqueue   | O(1) |
| Dequeue   | O(1) |
| Peek      | O(1) |
| isEmpty   | O(1) |

**Edge cases:** Empty queue, one-node queue, removing the final node, and repeated enqueue/dequeue operations.

# **3. Deque – Double-ended queue**

## **Problem statement**

A Deque allows insertion and removal at both ends.

Operations:

- `addFront()`
- `addRear()`
- `removeFront()`
- `removeRear()`
- `peekFront()`
- `peekRear()`

A doubly linked list is ideal because all four insertion/removal operations can be O(1).

## **Implementation**

```javascript
class Deque {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  addFront(value) {
    const node = new DoublyNode(value);

    if (!this.head) {
      this.head = this.tail = node;
    } else {
      node.next = this.head;
      this.head.prev = node;
      this.head = node;
    }

    this.size++;
  }

  addRear(value) {
    const node = new DoublyNode(value);

    if (!this.tail) {
      this.head = this.tail = node;
    } else {
      node.prev = this.tail;
      this.tail.next = node;
      this.tail = node;
    }

    this.size++;
  }

  removeFront() {
    if (!this.head) return undefined;

    const removed = this.head;
    this.head = removed.next;

    if (this.head) {
      this.head.prev = null;
    } else {
      this.tail = null;
    }

    removed.next = null;
    this.size--;

    return removed.value;
  }

  removeRear() {
    if (!this.tail) return undefined;

    const removed = this.tail;
    this.tail = removed.prev;

    if (this.tail) {
      this.tail.next = null;
    } else {
      this.head = null;
    }

    removed.prev = null;
    this.size--;

    return removed.value;
  }

  peekFront() {
    return this.head?.value;
  }

  peekRear() {
    return this.tail?.value;
  }

  isEmpty() {
    return this.size === 0;
  }

  get length() {
    return this.size;
  }
}
```

**Example**

```javascript
const deque = new Deque();

deque.addFront(20);
deque.addFront(10);
deque.addRear(30);
deque.addRear(40);

console.log(deque.peekFront()); // 10
console.log(deque.peekRear()); // 40

console.log(deque.removeFront()); // 10
console.log(deque.removeRear()); // 40
```

**Complexity**

All six operations are O(1).

**Interview follow-up:** How would you implement a Deque using a circular array? Compare resizing, memory overhead, and cache locality against the linked-list approach.

# **4. LRU Cache using Hash Map and doubly linked list**

## **Problem statement**

Implement a Least Recently Used (LRU) Cache.

When the cache reaches its capacity, remove the least recently used entry.

Operations:

- `get(key)`: return the value and mark it recently used.
- `put(key, value)`: insert/update and mark it recently used.

Both should be O(1) average time.

**Example**

Capacity = 2.

```plaintext
put(1, "A")
put(2, "B")
get(1)
put(3, "C")
```

After `get(1)`, key `1` becomes most recently used.

When inserting key `3`, key `2` is evicted.

## **Design**

Use two structures:

1. `Map`: key → node.
2. Doubly linked list: tracks usage order.

```plaintext
Most Recent                  Least Recent
     ↓                            ↓
   [1] ⇄ [3] ⇄ [2]
```

We will use sentinel head and tail nodes to simplify pointer updates.

## **Implementation**

```javascript
class LRUNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new RangeError("Capacity must be positive");
    }

    this.capacity = capacity;
    this.cache = new Map();

    this.head = new LRUNode(null, null);
    this.tail = new LRUNode(null, null);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // Remove a node from its current position
  detach(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  // Insert immediately after head
  addToFront(node) {
    node.next = this.head.next;
    node.prev = this.head;

    this.head.next.prev = node;
    this.head.next = node;
  }

  // Mark node as most recently used
  moveToFront(node) {
    this.detach(node);
    this.addToFront(node);
  }

  get(key) {
    const node = this.cache.get(key);

    if (!node) return -1;

    this.moveToFront(node);

    return node.value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      const node = this.cache.get(key);

      node.value = value;
      this.moveToFront(node);

      return;
    }

    const node = new LRUNode(key, value);

    this.cache.set(key, node);
    this.addToFront(node);

    if (this.cache.size > this.capacity) {
      const lru = this.tail.prev;

      this.detach(lru);
      this.cache.delete(lru.key);
    }
  }

  getLeastRecentlyUsed() {
    return this.tail.prev === this.head ? null : this.tail.prev.key;
  }

  get size() {
    return this.cache.size;
  }
}
```

**Example**

```javascript
const lru = new LRUCache(2);

lru.put(1, "A");
lru.put(2, "B");

console.log(lru.get(1)); // A

lru.put(3, "C");

console.log(lru.get(2)); // -1
console.log(lru.get(1)); // A
console.log(lru.get(3)); // C
```

**Complexity**

| Operation | Complexity   |
| --------- | ------------ |
| Get       | O(1) average |
| Put       | O(1) average |
| Eviction  | O(1)         |
| Space     | O(capacity)  |

**Senior interview considerations**

- Updating an existing key must move it to the front.
- Reading a key must update its recency.
- Capacity 1 must work.
- Missing keys need a clearly defined return contract.
- `Map` provides average O(1) lookup, not a strict worst-case guarantee.

# **5. Merge two sorted linked lists without creating new nodes**

## **Problem statement**

Given two sorted singly linked lists, merge them into one sorted list by rearranging the existing node pointers.

**Input**

```plaintext
List 1: 1 → 3 → 5 → null
List 2: 2 → 4 → 6 → null
```

**Output**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → null
```

The important requirement is that we must not create replacement data nodes.

## **Optimized implementation – iterative**

```javascript
function mergeSortedLists(list1, list2) {
  let first = list1.head;
  let second = list2.head;

  const dummy = new Node(null);
  let current = dummy;

  while (first && second) {
    if (first.value <= second.value) {
      const next = first.next;

      current.next = first;
      current = first;

      first = next;
    } else {
      const next = second.next;

      current.next = second;
      current = second;

      second = next;
    }
  }

  // Attach remaining nodes
  current.next = first || second;

  const mergedHead = dummy.next;

  // Find tail and size
  let tail = null;
  let size = 0;
  let node = mergedHead;

  while (node) {
    tail = node;
    size++;
    node = node.next;
  }

  const result = Object.create(LinkedList.prototype);
  result.head = mergedHead;
  result.tail = tail;
  result.size = size;

  // The input lists have been consumed.
  list1.head = list1.tail = null;
  list1.size = 0;

  list2.head = list2.tail = null;
  list2.size = 0;

  return result;
}
```

The dummy node is only a temporary helper; it is not part of the returned list. All actual data nodes are reused.

**Dry run**

| Comparison | Selected node | Result                |
| ---------- | ------------- | --------------------- |
| 1 vs 2     | 1             | 1                     |
| 3 vs 2     | 2             | 1 → 2                 |
| 3 vs 4     | 3             | 1 → 2 → 3             |
| 5 vs 4     | 4             | 1 → 2 → 3 → 4         |
| 5 vs 6     | 5             | 1 → 2 → 3 → 4 → 5     |
| Remaining  | 6             | 1 → 2 → 3 → 4 → 5 → 6 |

**Complexity**

- Time: O(N + M)
- Auxiliary space: O(1)
- New data nodes: 0

**Important edge cases**

- Either list is empty.
- Both lists are empty.
- Duplicate values.
- Negative values.
- One list is entirely smaller than the other.
- Both inputs must be acyclic.

**Interview insight:** This implementation consumes the input lists. If the requirement is to preserve both original lists, you must create copies or use a different non-mutating representation.

# **6. Find the middle node using slow and fast pointers**

## **Problem statement**

Find the middle node of a singly linked list in one traversal without calculating its length first.

**Input**

```plaintext
10 → 20 → 30 → 40 → 50 → null
```

**Output**

```plaintext
30
```

For an even-length list, we will return the **second middle**.

```plaintext
10 → 20 → 30 → 40 → null
          ↑     ↑
        First  Second
        middle middle
```

## **Implementation**

```javascript
function findMiddle(head) {
  let slow = head;
  let fast = head;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

**How it works**

- `slow` advances one node.
- `fast` advances two nodes.
- When `fast` reaches the end, `slow` is at the middle.

**Dry run**

| Iteration | Slow | Fast |
| --------- | ---- | ---- |
| Initial   | 10   | 10   |
| 1         | 20   | 30   |
| 2         | 30   | 50   |
| End       | 30   | null |

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)

### **Alternative: Return the first middle for even-length lists**

```javascript
function findFirstMiddle(head) {
  let slow = head;
  let fast = head?.next;

  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}
```

**Interview follow-up:** How would you find the middle of a circular linked list?

For a circular list, first establish a traversal boundary, such as using the known node count. Ordinary `while (fast && fast.next)` traversal does not terminate.

# **7. Find the kth node from the end in one traversal**

## **Problem statement**

Find the kth node from the end of a singly linked list.

Use 1-based indexing:

- K = 1 means the last node.
- K = 2 means the second-last node.

**Input**

```plaintext
10 → 20 → 30 → 40 → 50 → null

K = 2
```

**Output**

```plaintext
40
```

## **Optimized implementation – two pointers**

```javascript
function kthFromEnd(head, k) {
  if (!Number.isInteger(k) || k <= 0) {
    return null;
  }

  let fast = head;
  let slow = head;

  // Move fast k positions ahead
  for (let i = 0; i < k; i++) {
    if (!fast) return null;
    fast = fast.next;
  }

  // Move both pointers together
  while (fast) {
    slow = slow.next;
    fast = fast.next;
  }

  return slow;
}
```

**Dry run: K = 2**

```plaintext
10 → 20 → 30 → 40 → 50
     slow                fast initially moves 2 steps
```

After moving `fast` two positions ahead:

```plaintext
10 → 20 → 30 → 40 → 50
          slow         fast
```

Move both pointers together until `fast` becomes `null`:

```plaintext
10 → 20 → 30 → 40 → 50 → null
                    ↑
                   slow
```

Result: `40`.

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)
- One traversal of the list (the initial pointer gap is established before the paired traversal).

**Edge cases**

| Case                  | Result |
| --------------------- | ------ |
| Empty list            | null   |
| K = 0                 | null   |
| Negative K            | null   |
| K = 1                 | Tail   |
| K = list length       | Head   |
| K greater than length | null   |

**Interview insight:** This technique is often called the _two-pointer gap technique_. It is also useful for finding a node a fixed distance behind another moving pointer.

# **8. Detect a cycle and find its starting point**

## **Problem statement**

A linked list contains a cycle if following `next` pointers eventually revisits an existing node.

We need to return the actual node where the cycle begins, not just a Boolean.

**Input**

```plaintext
10 → 20 → 30 → 40 → 50
          ↑         |
          └─────────┘
```

The cycle begins at node `30`.

## **Implementation – Floyd's algorithm**

```javascript
function findCycleStart(head) {
  let slow = head;
  let fast = head;

  // Phase 1: Find the meeting point
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      break;
    }
  }

  // No cycle
  if (!fast || !fast.next) {
    return null;
  }

  // Phase 2: Find cycle entry
  slow = head;

  while (slow !== fast) {
    slow = slow.next;
    fast = fast.next;
  }

  return slow;
}
```

**Why does this work?**

Let:

- `L` = distance from head to cycle start.
- `C` = cycle length.
- `x` = distance from cycle start to meeting point.

At the meeting point, the fast pointer has travelled twice the distance of the slow pointer.

This gives:

\\[ 2(L+x)=L+x+mC \\]

Therefore:

\\[ L+x=mC \\]

So:

\\[ L=mC-x \\]

The distance from the meeting point to the cycle start is equivalent, modulo the cycle length, to the distance from the head to the cycle start.

Therefore, reset one pointer to the head and advance both one step at a time. Their next meeting point is the cycle entry.

**Test**

```javascript
const a = new Node(10);
const b = new Node(20);
const c = new Node(30);
const d = new Node(40);
const e = new Node(50);

a.next = b;
b.next = c;
c.next = d;
d.next = e;
e.next = c;

const cycleStart = findCycleStart(a);

console.log(cycleStart.value); // 30
console.log(cycleStart === c); // true
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)

**Important:** Compare node references (`slow === fast`), not node values. Duplicate values do not mean the same node.

# **9. Reverse linked-list nodes in groups of K**

## **Problem statement**

Reverse a singly linked list in groups of K nodes.

**Input**

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8

K = 3
```

**Output**

```plaintext
3 → 2 → 1 → 6 → 5 → 4 → 7 → 8
```

The final group has fewer than K nodes, so it remains unchanged.

## **Optimized implementation – iterative**

```javascript
function reverseKGroup(head, k) {
  if (!Number.isInteger(k) || k <= 1 || !head) {
    return head;
  }

  const dummy = new Node(null);
  dummy.next = head;

  let groupPrevious = dummy;

  while (true) {
    // Find kth node in current group
    let kth = groupPrevious;

    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    // Fewer than k nodes remain
    if (!kth) break;

    const groupNext = kth.next;

    // Reverse current group
    let previous = groupNext;
    let current = groupPrevious.next;

    while (current !== groupNext) {
      const next = current.next;

      current.next = previous;
      previous = current;
      current = next;
    }

    // Connect reversed group
    const oldGroupHead = groupPrevious.next;

    groupPrevious.next = kth;
    groupPrevious = oldGroupHead;
  }

  return dummy.next;
}
```

**Dry run**

Input:

```plaintext
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8
```

First group:

```plaintext
3 → 2 → 1
```

Second group:

```plaintext
6 → 5 → 4
```

Remaining nodes:

```plaintext
7 → 8
```

Final result:

```plaintext
3 → 2 → 1 → 6 → 5 → 4 → 7 → 8
```

**Complexity**

- Time: O(N)
- Auxiliary space: O(1)
- New data nodes: 0

**Important edge cases**

- K = 1: no change.
- K = 0 or negative: invalid input; this implementation leaves the list unchanged.
- K greater than list length: no change.
- List length exactly divisible by K.
- Last group smaller than K.
- Empty list.

### **Variant: Reverse the final incomplete group**

If the interviewer asks to reverse every group, including the final incomplete group, the group-reversal loop needs a different stopping condition. The current implementation intentionally leaves that final group unchanged.

# **10. Thread-safe conceptual Queue for asynchronous JavaScript processing**

## **Problem statement**

Imagine an application that receives asynchronous tasks:

```javascript
processTask(1);
processTask(2);
processTask(3);
processTask(4);
```

We want to:

1. Process tasks in FIFO order.
2. Limit the number of concurrent tasks.
3. Handle asynchronous success and failure.
4. Prevent one failed task from stopping the queue.
5. Return a Promise for each queued task.

### **Important JavaScript concept**

JavaScript normally executes synchronous code on a single event-loop thread.

Therefore, a normal JavaScript Queue does not need traditional thread synchronization when its operations execute synchronously without yielding.

However, asynchronous operations introduce coordination problems:

- Multiple tasks may finish out of order.
- Several tasks may be waiting.
- A queue must avoid starting more tasks than its concurrency limit.
- Errors must be handled independently.

For this interview problem, we'll implement an asynchronous task queue with controlled concurrency.

## **Implementation**

```javascript
class AsyncTaskQueue {
  constructor(concurrency = 1) {
    if (!Number.isInteger(concurrency) || concurrency < 1) {
      throw new RangeError("Invalid concurrency");
    }

    this.concurrency = concurrency;
    this.running = 0;

    this.head = null;
    this.tail = null;

    this.closed = false;
  }

  enqueue(task) {
    if (this.closed) {
      return Promise.reject(new Error("Queue is closed"));
    }

    if (typeof task !== "function") {
      return Promise.reject(new TypeError("Task must be a function"));
    }

    return new Promise((resolve, reject) => {
      const node = {
        task,
        resolve,
        reject,
        next: null,
      };

      if (!this.head) {
        this.head = this.tail = node;
      } else {
        this.tail.next = node;
        this.tail = node;
      }

      this.process();
    });
  }

  dequeue() {
    if (!this.head) return null;

    const node = this.head;
    this.head = node.next;

    if (!this.head) {
      this.tail = null;
    }

    node.next = null;

    return node;
  }

  process() {
    while (this.running < this.concurrency && this.head) {
      const node = this.dequeue();

      this.running++;

      // Start each task independently.
      Promise.resolve()
        .then(() => node.task())
        .then(node.resolve, node.reject)
        .finally(() => {
          this.running--;
          this.process();
        });
    }
  }

  close() {
    this.closed = true;
  }

  get pending() {
    let count = 0;
    let current = this.head;

    while (current) {
      count++;
      current = current.next;
    }

    return count;
  }

  get isIdle() {
    return this.running === 0 && this.head === null;
  }
}
```

## **Example usage**

```javascript
const queue = new AsyncTaskQueue(2);

function createTask(id, delay) {
  return async () => {
    console.log("Started:", id);

    await new Promise((resolve) => setTimeout(resolve, delay));

    console.log("Finished:", id);

    return `Result ${id}`;
  };
}

const results = await Promise.all([
  queue.enqueue(createTask(1, 1000)),
  queue.enqueue(createTask(2, 500)),
  queue.enqueue(createTask(3, 300)),
  queue.enqueue(createTask(4, 200)),
]);

console.log(results);
```

Possible execution:

```plaintext
Started: 1
Started: 2

Finished: 2
Started: 3

Finished: 1
Started: 4

Finished: 3
Finished: 4
```

Notice that task 2 finishes before task 1, but task 3 starts only after one execution slot becomes available.

The returned results still follow the order of the original `Promise.all()` input:

```javascript
["Result 1", "Result 2", "Result 3", "Result 4"];
```

## **Complexity analysis**

| Operation           | Complexity          |
| ------------------- | ------------------- |
| Enqueue             | O(1)                |
| Dequeue             | O(1)                |
| Start task          | O(1) queue overhead |
| Check pending count | O(N)                |
| Queue storage       | O(N)                |

The queue's linked-list operations are O(1). Actual task execution time depends on the tasks themselves.

## **Important edge cases**

1. Empty queue.
2. Concurrency of 1.
3. Invalid concurrency such as 0 or -1.
4. Synchronous exception inside a task.
5. Rejected Promise inside a task.
6. Tasks completing out of order.
7. Enqueue while another task is running.
8. Queue closed while tasks are pending.
9. Large numbers of pending tasks.
10. A task that never settles.

**Important distinction:** `close()` prevents new tasks from being added, but already queued tasks continue processing. This implementation does not provide cancellation or a wait-for-idle Promise.

### **Is this truly thread-safe?**

Not in the traditional multithreaded sense. This is a single-threaded asynchronous coordination mechanism.

If tasks are executed across actual worker threads, shared-memory access may require synchronization using mechanisms such as `SharedArrayBuffer` and `Atomics`, or message passing through worker communication.

For normal asynchronous JavaScript applications, this queue provides FIFO scheduling and a concurrency limit.

# **Additional senior-level interview insights**

## **11. Important problem-solving patterns**

| Problem            | Pattern                     | Main concept             |
| ------------------ | --------------------------- | ------------------------ |
| Merge sorted lists | Two pointers                | Reuse existing nodes     |
| Find middle        | Slow/fast pointers          | Relative pointer speed   |
| Kth from end       | Two pointers with gap       | One traversal            |
| Find cycle         | Floyd's algorithm           | Cycle detection          |
| Reverse K groups   | Pointer manipulation        | In-place reversal        |
| LRU Cache          | Hash Map + DLL              | O(1) lookup and eviction |
| Async Queue        | FIFO + Promise coordination | Concurrency control      |

## **12. Correct complexity comparison**

| Problem                | Time         | Auxiliary space      |
| ---------------------- | ------------ | -------------------- |
| Doubly `insertAt`      | O(N)         | O(1)                 |
| Doubly `removeAt`      | O(N)         | O(1)                 |
| Circular Queue enqueue | O(1)         | O(1) per node        |
| Circular Queue dequeue | O(1)         | O(1)                 |
| Deque operations       | O(1)         | O(1) per node        |
| LRU get/put            | O(1) average | O(capacity)          |
| Merge sorted lists     | O(N + M)     | O(1)                 |
| Find middle            | O(N)         | O(1)                 |
| Kth from end           | O(N)         | O(1)                 |
| Find cycle start       | O(N)         | O(1)                 |
| Reverse K groups       | O(N)         | O(1)                 |
| Async Queue enqueue    | O(1)         | O(1) per queued task |

## **13. Important correction: strict no-new-node merge**

The merge implementation in question 5 uses a temporary dummy node. It does not create any new data nodes, but if the interviewer literally prohibits creating even a temporary node, use this version instead:

```javascript
function mergeWithoutDummy(head1, head2) {
  let head = null;
  let tail = null;

  while (head1 && head2) {
    let selected;

    if (head1.value <= head2.value) {
      selected = head1;
      head1 = head1.next;
    } else {
      selected = head2;
      head2 = head2.next;
    }

    if (!head) {
      head = tail = selected;
    } else {
      tail.next = selected;
      tail = selected;
    }
  }

  const remaining = head1 || head2;

  if (!head) {
    return remaining;
  }

  tail.next = remaining;

  return head;
}
```

This version creates **zero nodes**, including temporary nodes. It returns the merged head. If you need a `LinkedList` wrapper, calculate its tail and size afterward.

## **14. Practice these next-level linked-list challenges**

These are particularly useful after mastering the ten implementations above.

| Problem                               | Difficulty | Main skill                 |
| ------------------------------------- | ---------- | -------------------------- |
| Reverse Linked List II                | Medium     | Partial pointer reversal   |
| Swap Nodes in Pairs                   | Medium     | Pointer rearrangement      |
| Rotate List                           | Medium     | Tail/head connection       |
| Partition List                        | Medium     | Multiple linked chains     |
| Reorder List                          | Medium     | Middle + reverse + merge   |
| Remove Duplicates from Sorted List II | Medium     | Pointer skipping           |
| Copy List with Random Pointer         | Medium     | Reference mapping          |
| Merge K Sorted Lists                  | Hard       | Heap + linked-list merging |
| Reverse Nodes in K Group              | Hard       | Group pointer manipulation |
| LRU Cache                             | Medium     | Map + doubly linked list   |

**My recommended next challenge:** Reorder List. It combines three fundamental interview techniques: finding the middle, reversing a linked list, and merging two lists alternately.
