# **Separate Chaining Hash Table Collisions in JavaScript**

Your three implementations demonstrate the same collision-resolution technique using different bucket structures:

1. **Linked List** – each bucket contains a linked list.
2. **Array** – each bucket contains an array of key-value pairs.
3. **Map** – each bucket contains a JavaScript `Map`.

All three are valid demonstrations of separate chaining, but there are some important improvements needed for a production-quality implementation.

## **1. Problem statement**

A hash table stores key-value pairs and uses a hash function to calculate the bucket index.

A collision occurs when different keys produce the same index.

For example, with your hash function:

```javascript
hash(key) {
    return key.length % this.table.length;
}
```

Both `"name"` and `"age"` produce index `4`? Actually, `"name"` has length 4 and `"age"` has length 3, so they occupy different buckets.

Keys such as `"name"` and `"city"` both have length 4, so they collide.

Separate chaining stores multiple key-value pairs in the same bucket.

**Example: bucket 4**

**Index 4**

`("name", "Bob")`

`("city", "Pune")`

Two different keys share one bucket. The bucket stores both entries.

## **2. Review of your implementations**

| Implementation | Correct?             | Main observation                                  |
| -------------- | -------------------- | ------------------------------------------------- |
| Linked List    | Mostly               | Duplicate keys create duplicate nodes             |
| Array          | Mostly               | Duplicate keys create duplicate entries           |
| Map            | Yes, for string keys | `Map.set()` automatically updates an existing key |

### **Important issues**

**1. Duplicate key handling**

Consider:

```javascript
hashTable.insert("name", "Bob");
hashTable.insert("name", "Alice");

console.log(hashTable.find("name"));
```

- Linked List: returns `"Bob"` because it finds the first node.
- Array: returns `"Bob"` because it finds the first pair.
- Map: returns `"Alice"` because `Map.set()` overwrites the previous value.

A conventional hash table should update an existing key rather than create duplicate entries.

**2. Weak hash function**

```javascript
return key.length % this.table.length;
```

This is useful for demonstrating collisions, but poor for real applications. Keys with equal lengths always collide, and many buckets may remain unused.

**3. Missing operations**

A practical hash table should generally support:

- `insert()` or `set()`
- `find()` or `get()`
- `delete()`
- `has()`
- `size`

**4. Invalid input**

Your implementation assumes that keys are strings because it accesses `key.length`. It also assumes the table size is positive.

## **3. Recommended implementation: Array-based separate chaining**

For interview purposes, an array of buckets is easy to understand and implement. Each bucket stores key-value pairs.

This version supports insertion, lookup, updating, deletion, checking existence, and automatic resizing.

```javascript
class SeparateChainingHashTable {
  constructor(capacity = 8) {
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new RangeError("Capacity must be a positive integer");
    }

    this.capacity = capacity;
    this.size = 0;
    this.table = Array.from({ length: capacity }, () => []);
  }

  // Polynomial rolling hash for string keys
  hash(key) {
    if (typeof key !== "string") {
      throw new TypeError("Key must be a string");
    }

    let hash = 0;
    const PRIME = 31;

    for (let i = 0; i < key.length; i++) {
      hash = (hash * PRIME + key.charCodeAt(i)) % this.capacity;
    }

    return hash;
  }

  set(key, value) {
    const index = this.hash(key);
    const bucket = this.table[index];

    // Update existing key
    for (const pair of bucket) {
      if (pair.key === key) {
        pair.value = value;
        return;
      }
    }

    // Insert new key
    bucket.push({ key, value });
    this.size++;

    // Resize when load factor exceeds 0.75
    if (this.size / this.capacity > 0.75) {
      this.resize(this.capacity * 2);
    }
  }

  get(key) {
    const index = this.hash(key);

    for (const pair of this.table[index]) {
      if (pair.key === key) {
        return pair.value;
      }
    }

    return undefined;
  }

  has(key) {
    const index = this.hash(key);

    return this.table[index].some((pair) => pair.key === key);
  }

  delete(key) {
    const index = this.hash(key);
    const bucket = this.table[index];

    const position = bucket.findIndex((pair) => pair.key === key);

    if (position === -1) {
      return false;
    }

    bucket.splice(position, 1);
    this.size--;

    return true;
  }

  resize(newCapacity) {
    const oldTable = this.table;

    this.capacity = newCapacity;
    this.table = Array.from({ length: newCapacity }, () => []);

    for (const bucket of oldTable) {
      for (const pair of bucket) {
        const index = this.hash(pair.key);
        this.table[index].push(pair);
      }
    }
  }
}
```

### **Example usage**

```javascript
const hashTable = new SeparateChainingHashTable(4);

hashTable.set("name", "Bob");
hashTable.set("city", "Pune");
hashTable.set("age", 26);

console.log(hashTable.get("name")); // Bob
console.log(hashTable.get("city")); // Pune
console.log(hashTable.get("age")); // 26

// Update existing key
hashTable.set("name", "Alice");
console.log(hashTable.get("name")); // Alice

console.log(hashTable.has("age")); // true

hashTable.delete("age");
console.log(hashTable.has("age")); // false

console.log(hashTable.size); // 2
```

### **Explanation**

The important part is the bucket lookup:

```javascript
const index = this.hash(key);
const bucket = this.table[index];
```

The hash function selects one bucket. We then search only that bucket for the requested key.

When inserting:

1. Calculate the bucket index.
2. Search the bucket for an existing key.
3. Update its value if found.
4. Otherwise, append a new key-value pair.
5. Resize when the load factor exceeds the threshold.

Resizing requires rehashing all existing keys because changing the capacity changes their bucket indices.

## **4. Complexity analysis**

Let:

- `N` = number of stored key-value pairs.
- `B` = number of buckets.
- `α = N / B` = load factor.

| Operation        | Average    | Worst case |
| ---------------- | ---------- | ---------- |
| Hash calculation | O(K)       | O(K)       |
| Insert           | O(K + 1)   | O(N + K)   |
| Search           | O(K + 1)   | O(N + K)   |
| Delete           | O(K + N/B) | O(N + K)   |
| Resize           | O(N × K)   | O(N × K)   |

Here, `K` is the length of the string key. For fixed or bounded-length keys, average insertion, search, and deletion are O(1).

Space complexity: O(B + N).

## **5. How to fix your three original implementations**

### **A. Linked-list chaining**

Update an existing node instead of appending another node with the same key.

```javascript
insert(key, value) {
    const index = this.hash(key);
    let current = this.table[index];

    while (current) {
        if (current.key === key) {
            current.value = value;
            return;
        }

        current = current.next;
    }

    const newNode = new Node(key, value);
    newNode.next = this.table[index];
    this.table[index] = newNode;
}
```

Notice that inserting at the beginning is O(1), whereas traversing to the end before inserting is O(L), where L is the bucket length.

### **B. Array chaining**

```javascript
insert(key, value) {
    const index = this.hash(key);
    const bucket = this.table[index];

    const existing = bucket.find(
        pair => pair.key === key
    );

    if (existing) {
        existing.value = value;
    } else {
        bucket.push({ key, value });
    }
}
```

### **C. Map chaining**

Your Map implementation already handles duplicate keys correctly:

```javascript
insert(key, value) {
    const index = this.hash(key);
    this.table[index].set(key, value);
}
```

`Map.set()` updates the existing value when the key is already present.

One important distinction: the outer array determines the bucket using your hash function. The inner `Map` stores the actual keys and values.

## **6. Comparison of the three approaches**

| Feature            | Linked List   | Array                 | Map           |
| ------------------ | ------------- | --------------------- | ------------- |
| Collision handling | Nodes         | Array entries         | Map entries   |
| Insert at bucket   | O(1) at head  | Amortized O(1) append | Average O(1)  |
| Search             | O(L)          | O(L)                  | Average O(1)  |
| Delete             | O(L)          | O(L)                  | Average O(1)  |
| Memory overhead    | Node pointers | Array entries         | Map internals |
| Implementation     | More complex  | Simple                | Simplest      |

Here, L represents the number of entries in the selected bucket.

## **7. Important interview edge cases**

| Scenario                | Expected behavior                           |
| ----------------------- | ------------------------------------------- |
| Empty key `""`          | Accept if string keys are supported         |
| Duplicate key           | Update existing value                       |
| Missing key             | Return `undefined`                          |
| Missing key deletion    | Return `false`                              |
| Same hash index         | Store both entries                          |
| Capacity = 0            | Reject                                      |
| Large number of entries | Resize                                      |
| Value is `undefined`    | Use `has()` to distinguish from missing key |

For example:

```javascript
hashTable.set("a", undefined);

console.log(hashTable.get("a")); // undefined
console.log(hashTable.has("a")); // true
```

This is why `get()` alone cannot distinguish a missing key from a key whose stored value is `undefined`.

## **8. Senior-level interview follow-up questions**

1. How would you implement separate chaining using a doubly linked list?
2. How would you prevent hash collision attacks?
3. What is the difference between separate chaining and open addressing?
4. How does load factor affect hash-table performance?
5. How would you implement dynamic resizing without blocking the main thread for a long time?
6. How would you support object keys instead of string keys?
7. How would you implement an LRU cache using a hash table and doubly linked list?
8. How would you handle concurrent reads and writes?
9. What happens when every key maps to the same bucket?
10. How would you benchmark linked-list chaining versus array chaining versus Map chaining?

**Key interview takeaway:** Separate chaining handles collisions by storing multiple entries in the same bucket. The hash function determines the bucket, while the bucket's data structure determines how entries are stored, searched, updated, and deleted.

# **Separate Chaining Hash Table – 10 Senior-Level Interview Questions**

These questions cover data-structure design, collision security, resizing, object identity, concurrency, and performance benchmarking.

## **1. How would you implement separate chaining using a doubly linked list?**

Each hash-table bucket stores the head of a doubly linked list.

Every node contains:

- `key`
- `value`
- `prev`
- `next`

The advantage over a singly linked list is that deleting a node is straightforward once you have its reference because you can update both neighboring pointers.

### **Implementation**

```javascript
class DoublyNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class DoublyChainingHashTable {
  constructor(capacity = 8) {
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new RangeError("Invalid capacity");
    }

    this.capacity = capacity;
    this.size = 0;
    this.table = new Array(capacity).fill(null);
  }

  hash(key) {
    if (typeof key !== "string") {
      throw new TypeError("String key required");
    }

    let hash = 0;

    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) % this.capacity;
    }

    return hash;
  }

  set(key, value) {
    const index = this.hash(key);
    let current = this.table[index];

    while (current) {
      if (current.key === key) {
        current.value = value;
        return;
      }

      current = current.next;
    }

    const node = new DoublyNode(key, value);
    node.next = this.table[index];

    if (this.table[index]) {
      this.table[index].prev = node;
    }

    this.table[index] = node;
    this.size++;
  }

  get(key) {
    let current = this.table[this.hash(key)];

    while (current) {
      if (current.key === key) {
        return current.value;
      }

      current = current.next;
    }

    return undefined;
  }

  delete(key) {
    const index = this.hash(key);
    let current = this.table[index];

    while (current) {
      if (current.key === key) {
        if (current.prev) {
          current.prev.next = current.next;
        } else {
          this.table[index] = current.next;
        }

        if (current.next) {
          current.next.prev = current.prev;
        }

        current.prev = null;
        current.next = null;

        this.size--;
        return true;
      }

      current = current.next;
    }

    return false;
  }
}
```

### **Example**

```javascript
const map = new DoublyChainingHashTable(4);

map.set("name", "Alice");
map.set("city", "Pune");
map.set("age", 30);

console.log(map.get("name")); // Alice

map.delete("city");

console.log(map.get("city")); // undefined
```

**Complexity**

| Operation | Average | Worst |
| --------- | ------- | ----- |
| Insert    | O(1)    | O(N)  |
| Search    | O(1)    | O(N)  |
| Delete    | O(1)    | O(N)  |

The average assumes a reasonably distributed hash function and bounded load factor. The doubly linked list does not automatically make lookup faster than a singly linked list.

## **2. How would you prevent hash collision attacks?**

A hash collision attack attempts to provide many different keys that map to the same bucket, degrading average O(1) operations toward O(N).

For example:

```javascript
hash(key) {
    return key.length % this.capacity;
}
```

An attacker could supply many different strings with the same length.

### **Prevention strategies**

**1. Use a strong hash function**

Avoid simplistic functions based on string length or character sums.

For untrusted input, use a keyed hash such as SipHash, with a secret random key.

**2. Randomize the hash seed**

Use a secret seed so an attacker cannot easily predict bucket placement.

**3. Limit input size**

```javascript
if (key.length > 1000) {
  throw new Error("Key too large");
}
```

**4. Monitor bucket lengths**

```javascript
function getMaxBucketLength(table) {
  let max = 0;

  for (const bucket of table) {
    max = Math.max(max, bucket.length);
  }

  return max;
}
```

If one bucket becomes unusually large, consider resizing or changing the hash seed.

**5. Enforce resource limits**

- Maximum entries.
- Maximum key length.
- Request rate limits.
- Maximum processing time.

**Senior interview point:** Resizing alone does not solve deliberate collisions. If all keys collide under the hash function, increasing capacity may not help. A stronger keyed hash is important.

## **3. What is the difference between separate chaining and open addressing?**

Both techniques handle collisions, but they store colliding entries differently.

[Perbandingan Kinerja Hashing dengan Teknik Probing dan Chaining | by Sita Maheswari | Medium](https://images.openai.com/static-rsc-4/gDrOH44Q8ZYyA0gvZ92usSgHpLG9aOD61uuTDljK0a8o1Exppi_GlDgrReFh4z07xFJbWNxbbAk4GZIZeZiZv65P6s8fUH0pAarj-8Cr6LFOSlwVeZnprkGFBG7PmFPShPRi_AGDUcEjQzSKcn2NFTSMNepLMPKG-syoZlKlGxo?purpose=inline)

**Separate chaining**

Multiple entries are stored in a bucket using a secondary structure, such as a linked list, array, or Map.

[Hashing - Algorithms - Computer Science Engineering (CSE) PDF Download](https://images.openai.com/static-rsc-4/_foBKy9GOvqGNq6yDtVRVTg3kAt-VnAx072bA-fGERl9jcx2GW5qU8pOlj9lLqyMYX5vNk8M68TLIdBM_4QCsV-bcjLbxtzvFsDAuulcMSwdhrmVwt5sUmkfvqoA7r3DUKfV2O5RA_0xkNDWxbq2ZWozMMp0lHS6PNa54zTqPx0?purpose=inline)

**Open addressing**

All entries are stored inside the table array. On collision, another available slot is searched.

| Feature            | Separate chaining                | Open addressing                       |
| ------------------ | -------------------------------- | ------------------------------------- |
| Storage            | Buckets + secondary structures   | Table array only                      |
| Collision handling | Store multiple entries in bucket | Probe another slot                    |
| Load factor        | Can exceed 1                     | Must stay below 1                     |
| Deletion           | Remove from bucket               | Requires tombstones or reorganization |
| Memory             | Extra bucket/node overhead       | Usually less pointer overhead         |
| Cache locality     | Often lower with linked lists    | Often better                          |
| Resizing           | Rehash entries                   | Reinsert entries                      |

### **Open addressing example: Linear probing**

```javascript
class LinearProbingHashTable {
  constructor(capacity = 8) {
    this.capacity = capacity;
    this.size = 0;
    this.table = new Array(capacity);
  }

  hash(key) {
    let hash = 0;

    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) % this.capacity;
    }

    return hash;
  }

  set(key, value) {
    if (this.size / this.capacity >= 0.7) {
      throw new Error("Resize required");
    }

    let index = this.hash(key);

    for (let i = 0; i < this.capacity; i++) {
      const slot = this.table[index];

      if (slot === undefined || slot.key === key) {
        if (slot === undefined) this.size++;

        this.table[index] = { key, value };
        return;
      }

      index = (index + 1) % this.capacity;
    }

    throw new Error("Hash table is full");
  }

  get(key) {
    let index = this.hash(key);

    for (let i = 0; i < this.capacity; i++) {
      const slot = this.table[index];

      // Stop only at a slot that has never been occupied.
      if (slot === undefined) return undefined;

      if (slot !== null && slot.key === key) {
        return slot.value;
      }

      index = (index + 1) % this.capacity;
    }

    return undefined;
  }
}
```

This is a simplified demonstration. `null` represents a deleted slot (a tombstone); a complete implementation needs deletion logic, tombstone management, and resizing.

**Interview takeaway:** Separate chaining is easier to delete from and tolerates higher load factors. Open addressing can offer better cache locality but requires careful probing and deletion handling.

## **4. How does load factor affect hash-table performance?**

Load factor measures how full a hash table is.

\\[ \alpha = \frac{\text{Number of entries}}{\text{Number of buckets}} \\]

Example:

```javascript
const size = 60;
const capacity = 100;

const loadFactor = size / capacity;

console.log(loadFactor); // 0.6
```

### **What happens as load factor increases?**

| Load factor | General behavior                            |
| ----------- | ------------------------------------------- |
| 0.25        | More empty buckets; less memory utilization |
| 0.50        | Relatively low collision probability        |
| 0.75        | Common resize threshold                     |
| 1.00        | One entry per bucket on average             |
| 2.00        | Average two entries per bucket              |

For separate chaining, under the assumption of uniform hashing, the expected bucket length is approximately α.

For example, with 1,000 entries and 100 buckets:

\\[ \alpha = 1000/100 = 10 \\]

That means approximately 10 entries per bucket on average.

### **Dynamic resizing**

A common strategy:

```javascript
if (this.size / this.capacity > 0.75) {
  this.resize(this.capacity * 2);
}
```

After doubling capacity, existing entries must be rehashed.

**Important:** A low load factor does not guarantee good performance if the hash function distributes keys poorly.

## **5. How would you implement dynamic resizing without blocking the main thread for a long time?**

A normal resize loops over all entries synchronously.

For a very large hash table, this can block JavaScript's main thread and make the UI unresponsive.

A solution is **incremental rehashing**.

Instead of moving every entry immediately:

1. Keep the old table.
2. Create a new, larger table.
3. Move a limited number of old buckets per processing step.
4. Route new insertions to the new table.
5. Search both tables while migration is in progress.
6. Finish when all old buckets have been migrated.

### **Simplified incremental rehashing**

```javascript
class IncrementalHashTable {
  constructor(capacity = 8) {
    this.capacity = capacity;
    this.table = Array.from({ length: capacity }, () => []);

    this.oldTable = null;
    this.migrateIndex = 0;
    this.size = 0;
  }

  hash(key, capacity) {
    let hash = 0;

    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) % capacity;
    }

    return hash;
  }

  findIn(bucket, key) {
    return bucket.find((pair) => pair.key === key);
  }

  migrateBuckets(count = 1) {
    if (!this.oldTable) return;

    while (count > 0 && this.migrateIndex < this.oldTable.length) {
      const bucket = this.oldTable[this.migrateIndex];

      for (const pair of bucket) {
        const index = this.hash(pair.key, this.capacity);
        this.table[index].push(pair);
      }

      this.oldTable[this.migrateIndex] = [];
      this.migrateIndex++;
      count--;
    }

    if (this.migrateIndex === this.oldTable.length) {
      this.oldTable = null;
      this.migrateIndex = 0;
    }
  }

  startResize() {
    if (this.oldTable) return;

    this.oldTable = this.table;
    this.capacity *= 2;
    this.table = Array.from({ length: this.capacity }, () => []);
    this.migrateIndex = 0;
  }

  set(key, value) {
    this.migrateBuckets(1);

    const index = this.hash(key, this.capacity);
    const existing = this.findIn(this.table[index], key);

    if (existing) {
      existing.value = value;
      return;
    }

    // Search unmigrated old buckets to avoid duplicate keys.
    if (this.oldTable) {
      const oldIndex = this.hash(key, this.oldTable.length);

      if (oldIndex >= this.migrateIndex) {
        const oldPair = this.findIn(this.oldTable[oldIndex], key);

        if (oldPair) {
          oldPair.value = value;
          return;
        }
      }
    }

    this.table[index].push({ key, value });
    this.size++;

    if (!this.oldTable && this.size / this.capacity > 0.75) {
      this.startResize();
    }
  }

  get(key) {
    this.migrateBuckets(1);

    const index = this.hash(key, this.capacity);
    const current = this.findIn(this.table[index], key);

    if (current) return current.value;

    if (this.oldTable) {
      const oldIndex = this.hash(key, this.oldTable.length);

      if (oldIndex >= this.migrateIndex) {
        const oldPair = this.findIn(this.oldTable[oldIndex], key);

        if (oldPair) return oldPair.value;
      }
    }

    return undefined;
  }
}
```

This is a teaching example, not a complete production hash table: deletion, iteration, migration scheduling, and more comprehensive resize invariants still need implementation.

### **How to schedule migration?**

In a browser application, migration can be spread across tasks:

```javascript
function scheduleMigration(hashTable) {
  function process() {
    hashTable.migrateBuckets(10);

    if (hashTable.oldTable) {
      setTimeout(process, 0);
    }
  }

  setTimeout(process, 0);
}
```

For computationally expensive work, a Web Worker can move the migration off the UI thread. However, transferring or sharing the underlying data needs careful design.

**Senior interview point:** Incremental resizing reduces individual pauses but increases implementation complexity because reads, writes, and deletes must work correctly while two tables coexist.

## **6. How would you support object keys instead of string keys?**

There are two different requirements:

- **Object identity:** Two objects are different keys even if their properties are identical.
- **Object value equality:** Two objects with equivalent properties should be treated as the same key.

JavaScript `Map` supports the first requirement natively.

### **Option A: Native Map — recommended**

```javascript
const cache = new Map();

const user1 = { id: 1 };
const user2 = { id: 1 };

cache.set(user1, "Alice");

console.log(cache.get(user1)); // Alice
console.log(cache.get(user2)); // undefined
```

Although the objects have identical properties, they are different object references.

### **Option B: WeakMap for object identity**

```javascript
const metadata = new WeakMap();

const user = { id: 1 };

metadata.set(user, {
  role: "admin",
});

console.log(metadata.get(user));
```

Advantages:

- Keys must be objects or non-registered symbols.
- Does not keep object keys alive solely because they are in the WeakMap.
- Not iterable and has no `size` property.

### **Option C: Value-based object keys**

If objects with identical contents should be treated as equivalent, you need a canonical representation.

For simple objects:

```javascript
function canonicalKey(obj) {
  return JSON.stringify(obj, Object.keys(obj).sort());
}
```

However, this is not a general-purpose solution. Nested objects, property ordering, circular references, special values, and type distinctions need careful handling.

For example, `JSON.stringify()` does not preserve every JavaScript value type.

**Interview takeaway:** Prefer `Map` for object identity. For structural equality, define an explicit equality and canonicalization strategy rather than assuming object references are interchangeable.

## **7. How would you implement an LRU cache using a hash table and doubly linked list?**

An LRU (Least Recently Used) cache removes the least recently accessed item when its capacity is exceeded.

Use two data structures:

1. **Map:** Provides average O(1) key lookup.
2. **Doubly linked list:** Maintains access order and allows O(1) node movement and deletion.

[When Memory is Limited: The Story of LRU vs LFU Cache | by Patilpriti | Mar, 2026 | Medium](https://images.openai.com/static-rsc-4/OMwdiWozCz1O48I2FPYvfJLid_dmXChAEVrWf7sUyvOKkethBC5U2qcNUCRnxGujam-754pvIUuUjUBfbpvD07QCtPCd8_GpRlYpJZoJoO4IBWpBevoGqXJsEuS17EdHSoQxXYAhp8INC1G0INJnFDZbPIvvgYK5q5wl5El3D4o?purpose=inline)

[medium.com](https://medium.com/%40patilpriti1930/when-memory-is-limited-the-story-of-lru-vs-lfu-cache-a9a526cc4f7d?utm_source=chatgpt.com)

- Head = Most Recently Used (MRU).
- Tail = Least Recently Used (LRU).

### **Implementation**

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
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new RangeError("Capacity must be positive");
    }

    this.capacity = capacity;
    this.cache = new Map();

    this.head = new LRUNode(null, null);
    this.tail = new LRUNode(null, null);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  addToFront(node) {
    node.prev = this.head;
    node.next = this.head.next;

    this.head.next.prev = node;
    this.head.next = node;
  }

  moveToFront(node) {
    this.remove(node);
    this.addToFront(node);
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const node = this.cache.get(key);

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
      const lruNode = this.tail.prev;

      this.remove(lruNode);
      this.cache.delete(lruNode.key);
    }
  }
}
```

### **Example**

```javascript
const lru = new LRUCache(2);

lru.put("a", 10);
lru.put("b", 20);

console.log(lru.get("a")); // 10

lru.put("c", 30);

console.log(lru.get("b")); // -1
console.log(lru.get("a")); // 10
console.log(lru.get("c")); // 30
```

After accessing `"a"`, the order becomes:

**MRU**

Most recently used

**a**

10

**b**

20

Least recently used

**LRU**

When `"c"` is inserted, `"b"` is evicted.

**Complexity**

| Operation   | Complexity   |
| ----------- | ------------ |
| Get         | O(1) average |
| Put         | O(1) average |
| Delete node | O(1)         |
| Space       | O(C)         |

Here, C is the cache capacity.

**Senior interview follow-ups:**

- How would you implement TTL expiration?
- How would you prevent cache stampedes?
- How would you support concurrent access?
- How would you implement LFU instead of LRU?
- How would you prevent unbounded memory consumption?

## **8. How would you handle concurrent reads and writes?**

JavaScript has an event loop, but that does not automatically make shared data structures safe.

Consider:

```javascript
// Operation A
const value = hashTable.get("user");

// Operation B
hashTable.delete("user");
```

In a single JavaScript thread, synchronous code runs to completion. These two synchronous operations won't interrupt each other halfway through.

However, problems arise when:

- Operations contain asynchronous steps.
- Multiple workers access shared memory.
- Multiple processes access the same underlying data.
- An operation exposes partially updated state.

### **Strategy 1: Keep mutations synchronous**

For a normal in-memory hash table, complete each mutation without an `await` in the middle.

```javascript
class SafeHashTable {
  constructor() {
    this.map = new Map();
  }

  set(key, value) {
    this.map.set(key, value);
  }

  get(key) {
    return this.map.get(key);
  }

  delete(key) {
    return this.map.delete(key);
  }
}
```

This is sufficient for ordinary single-threaded JavaScript access.

### **Strategy 2: Use a single writer**

For multiple workers, route mutations through one owner:

```plaintext
Worker A ──┐
Worker B ──┼──> Message Queue ──> Hash Table Owner
Worker C ──┘
```

The owner processes mutations sequentially.

### **Strategy 3: Shared-memory synchronization**

If workers use `SharedArrayBuffer`, use `Atomics` to coordinate shared state.

For example:

```javascript
const lock = new Int32Array(new SharedArrayBuffer(4));

function acquireLock() {
  while (Atomics.compareExchange(lock, 0, 0, 1) !== 0) {
    Atomics.wait(lock, 0, 1);
  }
}

function releaseLock() {
  Atomics.store(lock, 0, 0);
  Atomics.notify(lock, 0, 1);
}
```

This demonstrates a basic lock for an appropriate worker context. It does not make an ordinary JavaScript `Map` safe to share: the Map itself cannot be placed directly inside a SharedArrayBuffer.

**Senior interview takeaway:** Choose synchronization based on the execution model. A single-threaded Map does not need a mutex; shared-memory or distributed state requires explicit coordination, consistency rules, and failure handling.

## **9. What happens when every key maps to the same bucket?**

This is the worst-case collision scenario.

Suppose:

```javascript
hash(key) {
    return 0;
}
```

Every key goes into bucket zero.

**Hash table**

Bucket 0

`key1 → key2 → key3 → key4 → ... → keyN`

All entries are stored in one collision chain.

### **Complexity degradation**

| Operation | Expected average | Worst case |
| --------- | ---------------- | ---------- |
| Insert    | O(1)             | O(N)       |
| Search    | O(1)             | O(N)       |
| Delete    | O(1)             | O(N)       |

For a linked-list bucket, searching for the last entry requires visiting all N entries.

### **Possible solutions**

1. Improve the hash function.
2. Use a keyed hash for untrusted input.
3. Monitor maximum bucket length.
4. Rehash with a different seed when appropriate.
5. Use a balanced tree for unusually long buckets.
6. Enforce input and resource limits.

### **Balanced tree optimization**

If a bucket is represented by a balanced binary search tree, lookup and insertion can become O(log N) for that bucket, assuming a suitable key ordering.

However, tree conversion adds implementation complexity and does not eliminate the need for a good hash function.

**Important interview distinction:** Increasing capacity does not fix a hash function that always returns zero.

## **10. How would you benchmark linked-list chaining versus array chaining versus Map chaining?**

A benchmark should compare the implementations under identical conditions.

Measure:

- Insertion time.
- Successful lookup time.
- Unsuccessful lookup time.
- Deletion time.
- Memory usage.
- Performance with different collision distributions.

### **Benchmark implementation**

This example compares insertion and lookup using Node.js.

```javascript
const { performance } = require("node:perf_hooks");

class ListTable {
  constructor(size) {
    this.table = Array.from({ length: size }, () => null);
    this.size = size;
  }

  hash(key) {
    return key.length % this.size;
  }

  set(key, value) {
    const index = this.hash(key);
    let node = this.table[index];

    while (node) {
      if (node.key === key) {
        node.value = value;
        return;
      }
      node = node.next;
    }

    this.table[index] = {
      key,
      value,
      next: this.table[index],
    };
  }

  get(key) {
    let node = this.table[this.hash(key)];

    while (node) {
      if (node.key === key) return node.value;
      node = node.next;
    }

    return undefined;
  }
}

class ArrayTable {
  constructor(size) {
    this.table = Array.from({ length: size }, () => []);
    this.size = size;
  }

  hash(key) {
    return key.length % this.size;
  }

  set(key, value) {
    const bucket = this.table[this.hash(key)];
    const pair = bucket.find((item) => item.key === key);

    if (pair) pair.value = value;
    else bucket.push({ key, value });
  }

  get(key) {
    return this.table[this.hash(key)].find((item) => item.key === key)?.value;
  }
}

class MapTable {
  constructor(size) {
    this.table = Array.from({ length: size }, () => new Map());
    this.size = size;
  }

  hash(key) {
    return key.length % this.size;
  }

  set(key, value) {
    this.table[this.hash(key)].set(key, value);
  }

  get(key) {
    return this.table[this.hash(key)].get(key);
  }
}

function benchmark(name, createTable, keys) {
  const table = createTable();

  // Warm-up
  for (let i = 0; i < 1000; i++) {
    table.set(keys[i], i);
  }

  const insertStart = performance.now();

  for (let i = 0; i < keys.length; i++) {
    table.set(keys[i], i);
  }

  const insertTime = performance.now() - insertStart;

  const lookupStart = performance.now();

  let checksum = 0;

  for (const key of keys) {
    checksum += table.get(key) ?? 0;
  }

  const lookupTime = performance.now() - lookupStart;

  return {
    implementation: name,
    insertMs: insertTime.toFixed(2),
    lookupMs: lookupTime.toFixed(2),
    checksum,
  };
}

const N = 50000;

// Unique strings with identical length intentionally
// create a collision-heavy workload for this hash function.
const keys = Array.from(
  { length: N },
  (_, i) => `key${String(i).padStart(4996, "0")}`,
);

const results = [
  benchmark("Linked List", () => new ListTable(1000), keys),
  benchmark("Array", () => new ArrayTable(1000), keys),
  benchmark("Map", () => new MapTable(1000), keys),
];

console.table(results);
```

This workload deliberately creates collisions because all keys have the same length. It is useful for studying worst-case behavior, but it is not representative of a well-distributed production hash function.

### **What should you test?**

| Test scenario          | What it measures                   |
| ---------------------- | ---------------------------------- |
| Uniform distribution   | Normal performance                 |
| High collision rate    | Collision handling overhead        |
| All keys collide       | Worst-case behavior                |
| Repeated updates       | Existing-key lookup                |
| Missing-key lookup     | Unsuccessful search                |
| Small dataset          | Fixed overhead                     |
| Large dataset          | Scalability                        |
| Different load factors | Resizing and bucket length effects |

### **Benchmarking best practices**

1. Use the same input data for all implementations.
2. Warm up the JavaScript engine.
3. Run multiple trials.
4. Report median and percentile timings, not just one result.
5. Keep garbage collection and memory measurement in mind.
6. Avoid logging inside timed loops.
7. Benchmark both realistic and adversarial workloads.
8. Test on the same Node.js version and machine.

**Important:** The benchmark above intentionally uses a collision-heavy workload, so the results should not be interpreted as a general ranking of these data structures.

## **Final interview revision sheet**

| Question                       | Main concept                     |
| ------------------------------ | -------------------------------- |
| 1. Doubly linked chaining      | Bidirectional pointer management |
| 2. Collision attacks           | Keyed hashing and input limits   |
| 3. Chaining vs open addressing | Bucket storage vs probing        |
| 4. Load factor                 | Entries divided by buckets       |
| 5. Incremental resizing        | Background bucket migration      |
| 6. Object keys                 | Identity vs structural equality  |
| 7. LRU cache                   | Hash Map + doubly linked list    |
| 8. Concurrent access           | Event loop, locks, single writer |
| 9. All keys collide            | Worst-case O(N) operations       |
| 10. Benchmarking               | Workload design and measurement  |

**The most important senior-level connection:** A hash table is not just a lookup data structure. It is also a building block for caches, indexes, deduplication systems, routing tables, and high-throughput applications. Understanding collision behavior, resizing, memory overhead, and concurrency helps you choose the right implementation rather than simply assuming every hash-table operation is O(1).
