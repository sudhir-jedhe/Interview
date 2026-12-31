# Method 1: Clean Recursive Function ($\mathcal{O}(n)$ Time)

### Method 1: Clean Recursive Function ($\mathcal{O}(n)$ Time)

This approach iterates through each comment, adds `1` for the comment itself, and recursively sums the total counts of all its nested replies.

```javascript
/**
 * Counts all comments and replies in a nested comment tree.
 *
 * @param {Array<Object>} comments - Array of comment objects containing a `replies` or `children` array
 * @returns {number} The total count of all comments + sub-replies
 */
function countAllComments(comments) {
  if (!Array.isArray(comments) || comments.length === 0) {
    return 0;
  }

  let total = 0;

  for (const comment of comments) {
    // Count the current comment (1) + all nested replies inside it
    total += 1 + countAllComments(comment.replies || comment.children);
  }

  return total;
}
```

---

