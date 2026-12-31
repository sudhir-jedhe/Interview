# Reverse a Linked List

**47. Reverse a Linked List**

```javascript
function reverseLinkedList(head) {
  let prev = null,
    curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}
```

