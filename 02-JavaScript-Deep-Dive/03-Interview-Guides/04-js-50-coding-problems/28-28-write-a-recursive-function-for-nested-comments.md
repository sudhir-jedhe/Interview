## **28. Write a recursive function for nested comments**

**Problem:** Render nested comments and replies.

```javascript
const comments = [
  {
    id: 1,
    text: "First comment",
    replies: [
      {
        id: 2,
        text: "First reply",
        replies: [
          {
            id: 3,
            text: "Nested reply",
            replies: [],
          },
        ],
      },
    ],
  },
];

function printComments(comments, depth = 0) {
  for (const comment of comments) {
    console.log(" ".repeat(depth * 2) + comment.text);

    printComments(comment.replies || [], depth + 1);
  }
}

printComments(comments);
```

Output:

```plaintext
First comment
  First reply
    Nested reply
```

**Complexity:** O(n) time for n comments.

**Production considerations:**

- Very deep nesting can overflow the call stack.
- Support lazy-loaded replies.
- Avoid rerendering the entire thread after a single reply.
- Virtualize large comment trees.
- Validate parent-child relationships.

# **Part 4: Browser and practical coding problems**

