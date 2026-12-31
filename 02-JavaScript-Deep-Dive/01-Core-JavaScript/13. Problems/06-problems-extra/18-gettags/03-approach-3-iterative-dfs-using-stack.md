# Approach 3: Iterative DFS using Stack

### Approach 3: Iterative DFS using Stack

```javascript
/**
 * @param {HTMLElement} tree
 * @return {string[]}
 */
function getTags(tree) {
  const set = new Set(); // Use a Set to ensure uniqueness
  const stack = [tree]; // Initialize the stack with the root node

  while (stack.length > 0) {
    const top = stack.pop(); // Get the last node in the stack
    set.add(top.tagName.toLowerCase()); // Add its tag name to the set
    stack.push(...top.children); // Add its children to the stack for further traversal
  }

  return [...set]; // Convert the Set to an array and return
}
```

### Explanation

- This is an **iterative DFS** approach, implemented using a stack.
- We start with the root node in the stack, and for each node, we add its tag name to a Set. Then, we add its children to the stack for further processing.
- The **Set** ensures that only unique tag names are stored.

### Performance Considerations

- **Time Complexity**: All three approaches have a time complexity of **O(n)**, where `n` is the number of elements in the tree, because we need to visit each element at least once.
- **Space Complexity**: In each case, we store the unique tag names in a Set (or an object in the DFS approach), leading to **O(m)** space complexity, where `m` is the number of unique tag names.

### Conclusion

- The **recursive DFS** approach (first one) is more elegant and easy to read but uses the call stack for recursion.
- The **TreeWalker API** (second one) is very efficient and also has good browser compatibility.
- The **iterative DFS with stack** (third one) is useful when avoiding recursion or deep call stacks is required.

All of these solutions correctly solve the problem and return a list of unique tag names in lowercase. You can choose any of them depending on your preference or context.
