# **Delete a Node in a Singly Linked List When Only a Pointer to That Node Is Given**

This is a classic linked-list interview problem. It tests your understanding of **node references, pointer manipulation, and the limitations of singly linked lists**.

Your approach uses the standard trick: copy the next node's data into the given node, then skip the next node.

However, your implementation has an important edge case.

## **1. Problem statement**

You are given a pointer/reference to a node that must be deleted from a singly linked list.

You are NOT given:

- The head of the linked list.
- The previous node.
- Any way to traverse from the head.

Delete the given node without accessing the head.

**Input:**

```plaintext
1 → 12 → 1 → 4 → 1 → null
```

Suppose the given pointer references the node containing `12`.

**Expected output:**

```plaintext
1 → 1 → 4 → 1 → null
```

## **2. Your approach — Copy next node's data**

Your code:

```javascript
function deleteNode(node) {
  var temp = node.next;
  node.data = temp.data;
  node.next = temp.next;
}
```

### **How does it work?**

Suppose we have:

```plaintext
10 → 20 → 30 → 40 → null
     ↑
   Given node
```

We cannot access the previous node (`10`), so we cannot directly change its `next` pointer.

Instead:

**Step 1: Copy the next node's data.**

```javascript
node.data = node.next.data;
```

Now:

```plaintext
10 → 30 → 30 → 40 → null
     ↑
   Given node
```

**Step 2: Skip the next node.**

```javascript
node.next = node.next.next;
```

Now:

```plaintext
10 → 30 → 40 → null
     ↑
   Given node
```

The original node containing `20` now contains `30`, and the original `30` node is no longer linked into the list.

The list appears as if the given node was deleted.

[algorithm - Remove node in a singly linked list - Stack Overflow](https://images.openai.com/static-rsc-4/xS_TKIM2yi6DsDJYSMWZnQnzSbDbH4OMSXx4fC5t-sQBhk4jZqkukdLj9ipOeHdD9Gyh5RAU9qq9Ol3FrJ9rsEJ_5TPOSyPCRUD2h2BbGNJRJ9_yRYcJVxdvqaoPNA9fKrg1hcgwD6Ggvau4pPXX-P8FjJc9lshandyZwb2TTPo?purpose=inline)

[stackoverflow.com](https://stackoverflow.com/questions/66405676/remove-node-in-a-singly-linked-list?utm_source=chatgpt.com)

## **3. Important bug in your implementation**

Your implementation assumes `node.next` always exists.

Consider:

```plaintext
10 → 20 → 30 → null
          ↑
       Given node
```

Here, the given node is the last node.

Your code:

```javascript
var temp = node.next;
node.data = temp.data;
```

`temp` will be `null`, so accessing `temp.data` throws an error.

**Why can't we delete the last node?**

To delete the last node, we need to change the previous node's `next` pointer to `null`.

But we don't have the previous node, and a singly linked list doesn't provide backward traversal.

Therefore, deleting the last node using only its own pointer is impossible.

## **4. Corrected implementation**

```javascript
function deleteNode(node) {
  // Cannot delete null or the last node.
  if (node === null || node.next === null) {
    return false;
  }

  // Copy next node's data.
  node.data = node.next.data;

  // Skip the next node.
  node.next = node.next.next;

  return true;
}
```

### **Complete runnable example**

```javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function deleteNode(node) {
  if (!node || !node.next) {
    return false;
  }

  node.data = node.next.data;
  node.next = node.next.next;

  return true;
}

function printList(node) {
  const result = [];

  while (node) {
    result.push(node.data);
    node = node.next;
  }

  console.log(result.join(" → "));
}

// Create linked list.
const head = new Node(1);
head.next = new Node(12);
head.next.next = new Node(1);
head.next.next.next = new Node(4);
head.next.next.next.next = new Node(1);

console.log("Before deletion:");
printList(head);

// Delete node containing 12.
const target = head.next;

console.log("Deleted:", deleteNode(target));

console.log("After deletion:");
printList(head);
```

**Output:**

```plaintext
Before deletion:
1 → 12 → 1 → 4 → 1

Deleted: true

After deletion:
1 → 1 → 4 → 1
```

Notice that your original example deletes the head itself:

```javascript
deleteNode(head);
```

That also works because the head has a next node. The head reference itself remains unchanged.

## **5. What actually happens to the node?**

This is an important senior-level interview detail.

Consider:

```javascript
const first = new Node(10);
const second = new Node(20);
const third = new Node(30);

first.next = second;
second.next = third;

const target = second;

deleteNode(target);
```

After deletion:

```plaintext
first → target(30) → null
```

The original `second` object now contains `30`.

The original `third` object is no longer linked into the list.

**Important:** We haven't physically deleted the object referenced by `target`. We have changed its value and bypassed its successor in the list.

JavaScript garbage collection can reclaim an unreferenced successor object when no other references to it remain.

If another variable references that successor, it remains accessible.

## **6. Complexity analysis**

| Operation           | Complexity |
| ------------------- | ---------- |
| Read next node      | O(1)       |
| Copy data           | O(1)       |
| Update next pointer | O(1)       |
| Total time          | **O(1)**   |
| Auxiliary space     | **O(1)**   |

No traversal is needed.

## **7. Important edge cases**

| Scenario                 | Can delete? | Reason                         |
| ------------------------ | ----------- | ------------------------------ |
| Middle node              | Yes         | Copy successor and bypass it   |
| Head node with successor | Yes         | Same technique                 |
| Second-last node         | Yes         | Copy tail data and bypass tail |
| Last node                | No          | Previous node unavailable      |
| Null pointer             | No          | No node exists                 |
| Single-node list         | No          | Given node is also the tail    |

## **8. Senior interview follow-up questions**

1. Why can't we delete the last node using only its pointer?
2. Does this technique preserve the identity of the original node?
3. What happens if another variable references the next node?
4. Does this technique work for a doubly linked list?
5. Can we delete a node without copying its data?
6. What happens if the node contains a complex object instead of a primitive value?
7. Is this operation still O(1) if the node contains a large payload?
8. How would you implement this if the linked list were immutable?

### **Key interview takeaway**

The trick works because we are not physically removing the given node. We are **replacing its value with its successor's value and bypassing the successor**.

The limitation is fundamental: without the previous node, we cannot unlink the tail.

# **Delete a Linked List Node — 8 Senior-Level Interview Questions**

Let's examine the deeper concepts behind the copy-and-skip technique, especially JavaScript object references, node identity, garbage collection, and immutable data structures.

## **1. Why can't we delete the last node using only its pointer?**

**Answer:** Because deleting the last node requires updating the previous node's `next` pointer to `null`.

Consider:

```plaintext
10 → 20 → 30 → null
          ↑
        target
```

To delete `30`, we need:

```javascript
previous.next = null;
```

But we only have:

```javascript
target; // Node containing 30
```

We cannot access `previous` because a singly linked list only maintains forward references.

The copy-and-skip technique also fails:

```javascript
target.data = target.next.data;
```

Because:

```javascript
target.next === null;
```

**Interview takeaway:** Deleting a tail node requires access to its predecessor, either through traversal from the head or through additional stored references.

## **2. Does this technique preserve the identity of the original node?**

**Answer:** No, it preserves the given node's object identity, but changes its data.

Consider:

```javascript
const first = new Node(10);
const second = new Node(20);
const third = new Node(30);

first.next = second;
second.next = third;

const target = second;

deleteNode(target);
```

Before deletion:

```plaintext
first → second(20) → third(30)
          ↑
        target
```

After deletion:

```plaintext
first → second(30) → null
          ↑
        target
```

Check:

```javascript
console.log(target === second); // true
console.log(target === third); // false
console.log(target.data); // 30
```

The original `second` object still exists, but its data has changed.

The original `third` object has been bypassed.

**Important distinction:**

- Node identity: preserved for the given node.
- Node value: changed.
- Successor identity: no longer part of the linked list.

This matters if other parts of the application store references to individual nodes.

## **3. What happens if another variable references the next node?**

**Answer:** The external reference remains valid even after the node is bypassed.

Example:

```javascript
const first = new Node(10);
const second = new Node(20);
const third = new Node(30);

first.next = second;
second.next = third;

const target = second;
const externalReference = third;

deleteNode(target);
```

The linked list becomes:

```plaintext
10 → 30 → null
```

But:

```javascript
console.log(externalReference.data); // 30
console.log(externalReference === target); // false
console.log(target.next); // null
```

The external variable still references the original third node.

### **What about garbage collection?**

JavaScript uses reachability-based garbage collection.

An object can be collected only when it is no longer reachable from relevant roots.

In this example, `externalReference` still references the original third node, so it cannot be collected.

**Senior-level consideration:** This technique changes the structure of the list, but it cannot guarantee that every external reference to the bypassed node becomes invalid.

## **4. Does this technique work for a doubly linked list?**

**Answer:** Yes, but we must also update the backward pointer of the successor's next node.

A doubly linked list has two pointers:

```javascript
node.next;
node.prev;
```

Suppose:

```plaintext
10 ⇄ 20 ⇄ 30 ⇄ 40
     ↑
   target
```

We can copy `30` into the target node and bypass the original `30` node.

```plaintext
10 ⇄ 30 ⇄ 40
     ↑
   target
```

### **Implementation**

```javascript
function deleteDoublyNode(node) {
  if (!node || !node.next) {
    return false;
  }

  const nextNode = node.next;

  // Copy successor's data.
  node.data = nextNode.data;

  // Bypass successor.
  node.next = nextNode.next;

  // Update backward pointer.
  if (node.next) {
    node.next.prev = node;
  }

  // Detach bypassed node.
  nextNode.prev = null;
  nextNode.next = null;

  return true;
}
```

**What about the tail?**

The same limitation applies: if the given node is the tail, we cannot update its predecessor without having access to that predecessor.

**Interview takeaway:** A doubly linked list provides backward traversal, but it doesn't automatically give you the previous node when you have only a pointer to the current node.

## **5. Can we delete a node without copying its data?**

**Answer:** Not in a singly linked list when we only have a pointer to the target node, and we must preserve the existing node structure and list semantics.

Normally, deletion requires:

```javascript
previous.next = node.next;
```

But we don't have `previous`.

The copy-and-skip technique works by changing the target node's data.

If copying or changing data is forbidden, we cannot perform the normal deletion using only the target reference.

### **What if we have the head?**

Then we can traverse to find the predecessor:

```javascript
function deleteNodeWithHead(head, target) {
  if (!head || !target) return head;

  if (head === target) {
    return head.next;
  }

  let current = head;

  while (current.next && current.next !== target) {
    current = current.next;
  }

  if (current.next === target) {
    current.next = target.next;
  }

  return head;
}
```

Here we physically unlink the target node without copying its data.

**Complexity:**

- Time: O(N).
- Auxiliary space: O(1).

## **6. What happens if the node contains a complex object instead of a primitive value?**

**Answer:** JavaScript assignment copies the object reference, not the entire object.

Consider:

```javascript
const node = {
  data: { name: "Sudhir", age: 25 },
  next: null,
};

const nextNode = {
  data: { name: "Alex", age: 30 },
  next: null,
};

node.next = nextNode;
```

Now perform:

```javascript
node.data = node.next.data;
node.next = node.next.next;
```

The result:

```javascript
console.log(node.data);
// { name: "Alex", age: 30 }
```

The target node now references the same object that was previously stored in the successor.

We can verify this with an external reference:

```javascript
const external = nextNode.data;

console.log(node.data === external); // true
```

### **Important distinction**

| Assignment                                   | Behavior                                  |
| -------------------------------------------- | ----------------------------------------- |
| `node.data = nextNode.data`                  | Copies the object reference               |
| `node.data = { ...nextNode.data }`           | Creates a shallow copy                    |
| `node.data = structuredClone(nextNode.data)` | Creates a deep clone for supported values |

For this linked-list operation, ordinary reference assignment is sufficient if sharing the object is acceptable.

However, if the application relies on object identity, this operation may change observable behavior.

For example, a UI component or cache holding a reference to the old payload might now observe different data through the target node.

## **7. Is this operation still O(1) if the node contains a large payload?**

**Answer:** It depends on what we mean by copying the data.

### **Case 1: Primitive value**

```javascript
node.data = nextNode.data;
```

For a numeric or Boolean value, assignment is O(1).

### **Case 2: Object reference**

```javascript
node.data = nextNode.data;
```

This copies a reference, not the entire object.

It is O(1) with respect to the payload size.

### **Case 3: Deep copy**

```javascript
node.data = structuredClone(nextNode.data);
```

This may require traversing the entire object graph.

If the payload contains M elements:

\\[ O(M) \\]

### **Comparison**

| Operation             | Complexity                                               |
| --------------------- | -------------------------------------------------------- |
| Copy primitive        | O(1)                                                     |
| Copy object reference | O(1)                                                     |
| Shallow copy object   | O(K), where K is its number of own enumerable properties |
| Deep copy object      | O(M), based on reachable supported data                  |

**Senior-level takeaway:** The linked-list pointer manipulation is O(1), but the total operation is not necessarily O(1) if payload copying requires traversing data.

## **8. How would you implement this if the linked list were immutable?**

**Answer:** In an immutable linked list, we cannot modify existing nodes or their `next` references.

Instead, we create new nodes and return a new list.

This is called **persistent data structure updating** or structural sharing.

### **Example immutable Node**

```javascript
class ImmutableNode {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;

    Object.freeze(this);
  }
}
```

Suppose the original list is:

```plaintext
10 → 20 → 30 → 40 → null
```

We want to remove `30`.

The new list becomes:

```plaintext
10 → 20 → 40 → null
```

We cannot modify the existing node containing `20`, so we create a replacement node.

### **Implementation**

```javascript
function deleteImmutable(head, target) {
  if (!head || !target) {
    return head;
  }

  // Target is the head.
  if (head === target) {
    return head.next;
  }

  const prefix = [];
  let current = head;

  // Find target and remember preceding nodes.
  while (current && current !== target) {
    prefix.push(current.data);
    current = current.next;
  }

  // Target was not found.
  if (!current) {
    return head;
  }

  // Skip target by using its successor.
  let newHead = target.next;

  // Rebuild the preceding nodes backward.
  for (let i = prefix.length - 1; i >= 0; i--) {
    newHead = new ImmutableNode(prefix[i], newHead);
  }

  return newHead;
}
```

### **Usage**

```javascript
const n4 = new ImmutableNode(40);
const n3 = new ImmutableNode(30, n4);
const n2 = new ImmutableNode(20, n3);
const n1 = new ImmutableNode(10, n2);

const newHead = deleteImmutable(n1, n3);
```

Original list:

```plaintext
10 → 20 → 30 → 40
```

New list:

```plaintext
10 → 20 → 40
```

The original list remains unchanged.

```javascript
console.log(n1.next.next.data); // 30
console.log(newHead.next.next.data); // 40
```

### **Complexity**

Let K be the number of nodes before the target.

| Metric            | Complexity |
| ----------------- | ---------- |
| Finding target    | O(N)       |
| Rebuilding prefix | O(K)       |
| Total time        | O(N)       |
| New nodes         | O(K)       |
| Auxiliary space   | O(K)       |

**Important:** This implementation needs the head reference. With only the target node and immutable nodes, we cannot update the predecessor's link or construct a new complete list.

## **Final interview revision**

| Question              | Key concept                                |
| --------------------- | ------------------------------------------ |
| Cannot delete tail?   | Previous node is unavailable               |
| Does identity remain? | Target identity remains, data changes      |
| External reference?   | Bypassed node remains accessible           |
| Doubly linked list?   | Update both `next` and `prev`              |
| Without copying data? | Need predecessor access                    |
| Complex object?       | Assignment copies reference                |
| Large payload?        | Reference copy O(1), deep copy can be O(M) |
| Immutable list?       | Rebuild prefix using structural sharing    |

## **Test your understanding**

**Four quick questions**

**1. After copy-and-skip deletion, what happens to the original target node?**

It is physically destroyed

Its identity remains, but its data changes

It becomes null

It changes its object identity

**2. Another variable references the bypassed successor. What happens?**

It automatically becomes null

It throws an error

It still references the original successor

It references the target node

**3. What is the complexity of assigning an object reference to node.data?**

O(N)

O(log N)

O(1) with respect to object size

O(N²)

**4. Why does immutable deletion require rebuilding the prefix?**

Because JavaScript cannot use linked lists

Because existing nodes and their links cannot be modified

Because Sets are required

Because recursion is mandatory

Check answers

**Most important senior-level insight:** There is a difference between removing a node from a linked list and destroying a JavaScript object. The linked-list operation changes reachability through `next` pointers; JavaScript garbage collection independently determines when an object can be reclaimed.
