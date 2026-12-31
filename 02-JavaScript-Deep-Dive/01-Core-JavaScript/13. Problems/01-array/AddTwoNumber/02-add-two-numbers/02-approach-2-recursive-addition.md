# Approach 2: Recursive Addition

### Approach 2: Recursive Addition

Carries forward the remainder to subsequent recursive calls until all nodes and remaining carries are exhausted.

* **Time Complexity:** $\mathcal{O}(\max(N, M))$
* **Space Complexity:** $\mathcal{O}(\max(N, M))$ recursion stack depth

```javascript
function addTwoNumbersRecursive(l1, l2, carry = 0) {
  if (!l1 && !l2 && carry === 0) {
    return null;
  }

  let sum = carry;
  if (l1) {
    sum += l1.val;
    l1 = l1.next;
  }
  if (l2) {
    sum += l2.val;
    l2 = l2.next;
  }

  const newNode = new ListNode(sum % 10);
  newNode.next = addTwoNumbersRecursive(l1, l2, Math.floor(sum / 10));
  return newNode;
}

```

---

