# check-if-binary-tree-has-path-sum

```js
const hasPathSum = (rootNode, targetSum) => {
  //Tracker
  const matchTracker = { isFound: false };

  //Traverse the tree
  //Start with 0 and keep adding to it
  traversePathSum(rootNode, 0, targetSum, matchTracker);

  return matchTracker["isFound"];
};

const traversePathSum = (currentNode, runningSum, targetSum, matchTracker) => {
  //If no node then return
  if (!currentNode) {
    return;
  }

  //Add the value with current sum
  runningSum += currentNode.val;

  //If sum is present and is leaf node then mark true
  if (runningSum === targetSum && !currentNode.left && !currentNode.right) {
    matchTracker["isFound"] = true;
  }

  //Traverse the left and right child nodes
  traversePathSum(currentNode.left, runningSum, targetSum, matchTracker);
  traversePathSum(currentNode.right, runningSum, targetSum, matchTracker);
};

//Assume that this input array will be converted to tree.
Input: hasPathSum([5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], 22);

Output: true;

Given a binary tree and a number check if there is a path in a binary tree from root to leaf (leaf is a node with no children) such that adding their sum equals to that number. If yes then return true else return false.
```
