# Build nested comment reply structure

## **48. Build nested comment reply structure**

```javascript
function buildComments(comments) {
  const map = new Map();

  comments.forEach((comment) => {
    map.set(comment.id, {
      ...comment,
      replies: [],
    });
  });

  const result = [];

  comments.forEach((comment) => {
    const current = map.get(comment.id);

    if (comment.parentId == null) {
      result.push(current);
    } else {
      const parent = map.get(comment.parentId);

      if (parent) {
        parent.replies.push(current);
      } else {
        result.push(current);
      }
    }
  });

  return result;
}

const comments = [
  { id: 1, text: "First comment", parentId: null },
  { id: 2, text: "Reply 1", parentId: 1 },
  { id: 3, text: "Reply 2", parentId: 1 },
  { id: 4, text: "Nested reply", parentId: 2 },
];

console.log(buildComments(comments));
```

Result:

```plaintext
First comment
 ├── Reply 1
 │    └── Nested reply
 └── Reply 2
```

**Optimization:**

- Use the same Map-based O(n) approach.
- Paginate replies.
- Lazy-load deep replies.
- Detect cycles in malformed data.
- Avoid rerendering the entire comment tree.

