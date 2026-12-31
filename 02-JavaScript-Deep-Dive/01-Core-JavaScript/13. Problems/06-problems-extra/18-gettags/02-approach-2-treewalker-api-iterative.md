# Approach 2: TreeWalker API (Iterative)

### Approach 2: TreeWalker API (Iterative)

```javascript
/**
 * @param {HTMLElement} tree
 * @return {string[]}
 */
function getTags(tree) {
  // Create a TreeWalker to traverse the DOM tree
  const treeWalker = document.createTreeWalker(
    tree,
    NodeFilter.SHOW_ELEMENT,
    null,
    false,
  );

  const ans = new Set(); // Use a Set to ensure uniqueness
  let cur = treeWalker.currentNode;

  // Iterate over all the elements in the tree
  while (cur) {
    ans.add(cur.tagName.toLowerCase()); // Add the tag name to the set
    cur = treeWalker.nextNode(); // Move to the next node
  }

  return Array.from(ans); // Convert the Set to an array and return
}
```

### Explanation

- The **TreeWalker** API allows us to traverse a tree in an iterative manner.
- We use `NodeFilter.SHOW_ELEMENT` to filter and only show element nodes.
- A **Set** is used to store the tag names, ensuring uniqueness, and then we return the values as an array.

