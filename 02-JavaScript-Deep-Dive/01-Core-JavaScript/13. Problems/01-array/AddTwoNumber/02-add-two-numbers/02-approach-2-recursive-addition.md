# Approach 2: Recursive Addition

### Approach 2: Recursive Addition

Carries forward the remainder to subsequent recursive calls until all nodes and remaining carries are exhausted.

* **Time Complexity:** $\mathcal{O}(\max(N, M))$
* **Space Complexity:** $\mathcal{O}(\max(N, M))$ recursion stack depth

```javascript
function addTwoNumbersRecursive(firstNode, secondNode, carry = 0) {
  if (!firstNode && !secondNode && carry === 0) {
    return null;
  }

  let digitSum = carry;
  if (firstNode) {
    digitSum += firstNode.val;
    firstNode = firstNode.next;
  }
  if (secondNode) {
    digitSum += secondNode.val;
    secondNode = secondNode.next;
  }

  const sumNode = new ListNode(digitSum % 10);
  sumNode.next = addTwoNumbersRecursive(
    firstNode,
    secondNode,
    Math.floor(digitSum / 10)
  );
  return sumNode;
}

```

---

