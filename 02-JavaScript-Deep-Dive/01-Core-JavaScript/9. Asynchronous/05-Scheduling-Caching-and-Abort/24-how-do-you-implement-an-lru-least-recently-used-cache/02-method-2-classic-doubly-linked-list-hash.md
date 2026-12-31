# Method 2: Classic Doubly Linked List + Hash Map ($O(1)$)

### Method 2: Classic Doubly Linked List + Hash Map ($O(1)$)

This is the standard low-level implementation:

* **`HashMap`**: Stores `key -> ListNode` for $O(1)$ node lookup.
* **`DoublyLinkedList`**: Holds nodes ordered by usage with dummy `head` (Least Recently Used) and `tail` (Most Recently Used) sentinels for $O(1)$ node removal and insertion.

```javascript
class Node {
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCacheManual {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // key -> Node

    // Sentinel dummy nodes to eliminate edge-case null checks
    this.head = new Node(); // LRU side
    this.tail = new Node(); // MRU side
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // Remove a node from the linked list
  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  // Insert node right before tail (mark as Most Recently Used)
  _insert(node) {
    node.prev = this.tail.prev;
    node.next = this.tail;
    this.tail.prev.next = node;
    this.tail.prev = node;
  }

  get(key) {
    if (!this.map.has(key)) return -1;

    const node = this.map.get(key);
    this._remove(node);
    this._insert(node); // Move to MRU position
    return node.val;
  }

  put(key, value) {
    if (this.map.has(key)) {
      this._remove(this.map.get(key));
    }

    const newNode = new Node(key, value);
    this._insert(newNode);
    this.map.set(key, newNode);

    // Evict least recently used if exceeding capacity
    if (this.map.size > this.capacity) {
      const lruNode = this.head.next; // First real node after dummy head
      this._remove(lruNode);
      this.map.delete(lruNode.key);
    }
  }
}

```

---

### Verification & Test

```javascript
const lru = new LRUCache(2);

lru.put(1, 1); // cache is {1=1}
lru.put(2, 2); // cache is {1=1, 2=2}
console.log(lru.get(1));    // returns 1, marks key 1 as MRU -> cache is {2=2, 1=1}

lru.put(3, 3); // evicts key 2 -> cache is {1=1, 3=3}
console.log(lru.get(2));    // returns -1 (not found)

lru.put(4, 4); // evicts key 1 -> cache is {3=3, 4=4}
console.log(lru.get(1));    // returns -1 (not found)
console.log(lru.get(3));    // returns 3
console.log(lru.get(4));    // returns 4

```
