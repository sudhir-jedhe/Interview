# Method 3: Iterative Approach (Stack-Based)

### Method 3: Iterative Approach (Stack-Based)

If your comment thread is extremely deep (thousands of nested levels) and you want to prevent potential call-stack overflow errors from recursion:

```javascript
function countAllCommentsIterative(comments) {
  if (!Array.isArray(comments)) return 0;

  let total = 0;
  const stack = [...comments];

  while (stack.length > 0) {
    const current = stack.pop();
    total += 1; // Count current comment

    const replies = current.replies || current.children;
    if (Array.isArray(replies) && replies.length > 0) {
      stack.push(...replies);
    }
  }

  return total;
}
```

---

### Key Takeaways

| Approach                              | Time Complexity  | Space Complexity             | Best Used For                                                     |
| ------------------------------------- | ---------------- | ---------------------------- | ----------------------------------------------------------------- |
| **Recursive (`reduce` / `for...of`)** | $\mathcal{O}(n)$ | $\mathcal{O}(d)$ stack depth | Standard UI applications (Reddit / YouTube-style comment threads) |
| **Iterative (Stack)**                 | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ heap memory | Extremely deep hierarchies where call-stack limits are a concern  |
