# Approach 1: Standard Iterative Traversal with Dummy Node (Optimal)

### Approach 1: Standard Iterative Traversal with Dummy Node (Optimal)

Simulates standard digit-by-digit addition from least significant to most significant digit while maintaining a `carry`.

* **Time Complexity:** $\mathcal{O}(\max(N, M))$
* **Space Complexity:** $\mathcal{O}(\max(N, M))$

```javascript
function addTwoNumbers(firstListNode, secondListNode) {
  const dummyHead = new ListNode();
  let currentNode = dummyHead;
  let carry = 0;

  while (firstListNode !== null || secondListNode !== null || carry > 0) {
    let digitSum = carry;

    if (firstListNode !== null) {
      digitSum += firstListNode.val;
      firstListNode = firstListNode.next;
    }

    if (secondListNode !== null) {
      digitSum += secondListNode.val;
      secondListNode = secondListNode.next;
    }

    carry = Math.floor(digitSum / 10);
    currentNode.next = new ListNode(digitSum % 10);
    currentNode = currentNode.next;
  }

  return dummyHead.next;
}

```

---

