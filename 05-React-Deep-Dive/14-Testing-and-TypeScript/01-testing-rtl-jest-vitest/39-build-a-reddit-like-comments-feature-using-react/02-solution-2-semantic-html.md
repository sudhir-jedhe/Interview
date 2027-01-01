# Solution 2: Semantic HTML

### **Solution 2: Semantic HTML**

Use semantic buttons and appropriate labels.

```js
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

```js
<button
  type="button"
  aria-label={`Upvote comment by ${comment.author}`}
  aria-pressed={comment.userVote === 1}
  onClick={handleUpvote}
>
  Upvote
</button>
```
