# Method 2: Functional One-Liner using Array.prototype.reduce()

### Method 2: Functional One-Liner using `Array.prototype.reduce()`

If you prefer concise functional JavaScript:

```javascript
const countAllComments = (comments = []) =>
  comments.reduce(
    (acc, comment) =>
      acc + 1 + countAllComments(comment.replies || comment.children),
    0,
  );
```

---

### Example Data & Test Case

Given a comment thread with nested replies:

```javascript
const commentTree = [
  {
    id: "c1",
    text: "Top-level comment 1",
    replies: [
      {
        id: "c2",
        text: "Reply 1.1",
        replies: [
          { id: "c3", text: "Sub-reply 1.1.1", replies: [] },
          { id: "c4", text: "Sub-reply 1.1.2", replies: [] },
        ],
      },
    ],
  },
  {
    id: "c5",
    text: "Top-level comment 2",
    replies: [{ id: "c6", text: "Reply 2.1", replies: [] }],
  },
];

console.log(countAllComments(commentTree));
// Output: 6
```

---

