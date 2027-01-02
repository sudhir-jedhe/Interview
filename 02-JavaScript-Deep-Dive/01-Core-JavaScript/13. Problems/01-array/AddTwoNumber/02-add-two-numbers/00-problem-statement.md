Here is the clean, formatted Markdown file restructured for readability and clarity.

---

# 2. Add Two Numbers

You are given two **non-empty** linked lists representing two non-negative integers. The digits are stored in **reverse order**, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

Assume the two numbers do not contain any leading zero, except the number 0 itself.

---

### Examples

**Example 1:**

```text
Input: l1 = [2, 4, 3], l2 = [5, 6, 4]
Output: [7, 0, 8]
Explanation: 342 + 465 = 807.

```

**Example 2:**

```text
Input: l1 = [0], l2 = [0]
Output: [0]

```

**Example 3:**

```text
Input: l1 = [9, 9, 9, 9, 9, 9, 9], l2 = [9, 9, 9, 9]
Output: [8, 9, 9, 9, 0, 0, 0, 1]

```

---

### Shared Helper Functions & Definition

```javascript
class ListNode {
  constructor(value = 0, nextNode = null) {
    this.val = value;
    this.next = nextNode;
  }
}

// Convert an array into a singly-linked list
function convertArrayToLinkedList(digits) {
  if (digits.length === 0) return null;
  const dummyHead = new ListNode();
  let currentNode = dummyHead;
  for (const digit of digits) {
    currentNode.next = new ListNode(digit);
    currentNode = currentNode.next;
  }
  return dummyHead.next;
}

// Convert a singly-linked list into an array
function convertLinkedListToArray(headNode) {
  const digits = [];
  let currentNode = headNode;
  while (currentNode) {
    digits.push(currentNode.val);
    currentNode = currentNode.next;
  }
  return digits;
}

```

---

