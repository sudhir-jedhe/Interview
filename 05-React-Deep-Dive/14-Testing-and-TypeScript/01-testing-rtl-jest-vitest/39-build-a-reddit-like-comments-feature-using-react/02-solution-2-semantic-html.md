### **Solution 2: Semantic HTML**

Use semantic buttons and appropriate labels.

```jsx
<button
  type="button"
  aria-expanded={!isCollapsed}
  aria-controls={`replies-${comment.id}`}
  onClick={toggleCollapse}
>
  {isCollapsed ? "Expand replies" : "Collapse replies"}
</button>
```

For vote controls:

```jsx
<button
  type="button"
  aria-label={`Upvote comment by ${comment.author}`}
  aria-pressed={comment.userVote === 1}
  onClick={handleUpvote}
>
  Upvote
</button>
```

