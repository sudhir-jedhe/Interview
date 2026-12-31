# **Merge Two Sorted Linked Lists – JavaScript Interview Problem**

**Problem:** Given the heads of two sorted singly linked lists, merge them into one sorted linked list and return its head.

This is a common senior JavaScript interview question that tests linked-list traversal, pointer manipulation, and in-place merging.

## **1. Example**

**Input**

List 1

**1**

**2**

**4**

→ null

List 2

**1**

**3**

**4**

→ null

Output

**1**

**1**

**2**

**3**

**4**

**4**

→ null

## **2. Linked List Node implementation**

```javascript
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}
```

Helper function to create a linked list:

```javascript
function createList(arr) {
  const dummy = new ListNode();
  let current = dummy;

  for (const value of arr) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}
```

Helper function to display a linked list:

```javascript
function printList(head) {
  const result = [];

  while (head) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}
```

## **3. Optimal solution – Iterative approach**

Recommended – O(m + n)

Use three pointers:

- `list1`: Current node in the first list.
- `list2`: Current node in the second list.
- `current`: Last node in the merged list.

```javascript
function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(-1);
  let current = dummy;

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  // Attach remaining nodes
  current.next = list1 !== null ? list1 : list2;

  return dummy.next;
}
```

### **4. Dry run**

Input:

```javascript
list1 = [1, 2, 4]
list2 = [1, 3, 4]
```

| Step | Comparison            | Selected node         | Merged list           |
| ---- | --------------------- | --------------------- | --------------------- |
| 1    | 1 vs 1                | First list: 1         | 1                     |
| 2    | 2 vs 1                | Second list: 1        | 1 → 1                 |
| 3    | 2 vs 3                | First list: 2         | 1 → 1 → 2             |
| 4    | 4 vs 3                | Second list: 3        | 1 → 1 → 2 → 3         |
| 5    | 4 vs 4                | First list: 4         | 1 → 1 → 2 → 3 → 4     |
| 6    | Second list exhausted | Attach remaining node | 1 → 1 → 2 → 3 → 4 → 4 |

Final output:

```javascript
[1, 1, 2, 3, 4, 4]
```

## **5. Why do we use a dummy node?**

Without a dummy node, we need special handling to determine the head of the merged list.

Using a dummy node simplifies the implementation:

```javascript
const dummy = new ListNode(-1);
let current = dummy;
```

Every selected node is attached using:

```javascript
current.next = selectedNode;
current = current.next;
```

Finally:

```javascript
return dummy.next;
```

The dummy node itself is not included in the result.

## **6. Complete runnable implementation**

```javascript
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function createList(arr) {
  const dummy = new ListNode();
  let current = dummy;

  for (const value of arr) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}

function mergeTwoLists(list1, list2) {
  const dummy = new ListNode();
  let current = dummy;

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  current.next = list1 || list2;

  return dummy.next;
}

function printList(head) {
  const result = [];

  while (head) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

const list1 = createList([1, 2, 4]);
const list2 = createList([1, 3, 4]);

const merged = mergeTwoLists(list1, list2);

console.log(printList(merged));
// [1, 1, 2, 3, 4, 4]
```

## **7. Recursive solution**

Another approach is recursion.

```javascript
function mergeTwoListsRecursive(list1, list2) {
  if (!list1) return list2;
  if (!list2) return list1;

  if (list1.val <= list2.val) {
    list1.next = mergeTwoListsRecursive(
      list1.next,
      list2
    );

    return list1;
  }

  list2.next = mergeTwoListsRecursive(
    list1,
    list2.next
  );

  return list2;
}
```

The recursive solution is concise, but uses call-stack space.

## **8. Edge cases**

```javascript
// Both lists empty
mergeTwoLists(null, null);
// null

// First list empty
mergeTwoLists(null, createList([1, 2]));
// [1, 2]

// Second list empty
mergeTwoLists(createList([1, 2]), null);
// [1, 2]

// Duplicate values
mergeTwoLists(createList([1, 1]), createList([1, 1]));
// [1, 1, 1, 1]

// Completely different ranges
mergeTwoLists(createList([1, 2]), createList([5, 6]));
// [1, 2, 5, 6]

// Negative values
mergeTwoLists(createList([-5, -1]), createList([-3, 0]));
// [-5, -3, -1, 0]
```

## **9. Complexity analysis**

| Approach  | Time complexity | Extra space         |
| --------- | --------------- | ------------------- |
| Iterative | O(m + n)        | O(1)                |
| Recursive | O(m + n)        | O(m + n) call stack |

The iterative solution reuses existing nodes rather than creating new data nodes.

## **10. Senior interview questions**

Q1. Why do we use a dummy node?It avoids special handling for the first node and simplifies pointer manipulation.Q2. Why is the time complexity O(m+n)?Each node from both linked lists is visited and attached exactly once.Q3. Does the iterative solution create a new linked list?It creates one temporary dummy node but reuses the original data nodes by changing their next pointers.Q4. Why use <= instead of \<?Both produce sorted output. Using <= selects the first list's node when values are equal, making the merge stable with respect to the two input lists.Q5. What happens if one linked list becomes null?Attach the remaining nodes from the other list directly. They are already sorted.Q6. Which approach is better for production?The iterative approach generally avoids recursion stack growth and is preferable for long linked lists.Q7. Can this algorithm handle unsorted lists?

**Interview takeaway:** Use two pointers to compare nodes and a dummy node to build the result. The iterative solution achieves O(m+n) time and O(1) auxiliary space.
