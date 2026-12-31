# Approach 1: Standard Iterative Traversal with Dummy Node (Optimal)

### Approach 1: Standard Iterative Traversal with Dummy Node (Optimal)

Simulates standard digit-by-digit addition from least significant to most significant digit while maintaining a `carry`.

* **Time Complexity:** $\mathcal{O}(\max(N, M))$
* **Space Complexity:** $\mathcal{O}(\max(N, M))$

```javascript
function addTwoNumbers(l1, l2) {
  const dummy = new ListNode();
  let current = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    let sum = carry;

    if (l1 !== null) {
      sum += l1.val;
      l1 = l1.next;
    }

    if (l2 !== null) {
      sum += l2.val;
      l2 = l2.next;
    }

    carry = Math.floor(sum / 10);
    current.next = new ListNode(sum % 10);
    current = current.next;
  }

  return dummy.next;
}

```

---

