# left-view-of-a-binary-tree

```js
Input : 
                 1
               /   \
              2     3
             / \     \
            4   5     6             
Output : 1 2 4

Input :
        1
      /   \
    2       3
      \   
        4  
          \
            5
             \
               6
Output :1 2 4 5 6


let maxVisitedLevel = 0;
const printLeftViewRecursive = (currentNode, currentLevel) => {
  if (currentNode === null) {
    return;
  }

  if (maxVisitedLevel < currentLevel) {
    console.log(currentNode.value);
    maxVisitedLevel = currentLevel;
  }

  printLeftViewRecursive(currentNode.left, currentLevel + 1);
  printLeftViewRecursive(currentNode.right, currentLevel + 1);
};

Input:
function TreeNode(nodeValue) {
  this.value = nodeValue;
  this.left = null;
  this.right = null;
}

let rootNode = new TreeNode(4);
rootNode.left = new TreeNode(5);
rootNode.right = new TreeNode(2);
rootNode.left.left = new TreeNode(3);
rootNode.left.right = new TreeNode(1);
rootNode.right.right = new TreeNode(6);

printLeftViewRecursive(rootNode, 1);

Output:
4
5
3


/***************************** */

const printLeftViewIterative = (rootNode) => {
  if (rootNode === null) {
    return;
  }

  let levelQueue = [];

  levelQueue.unshift(rootNode);

  levelQueue.unshift(null);

  while (levelQueue.length > 0) {
    let currentNode = levelQueue[levelQueue.length - 1];

    if (currentNode !== null) {
      // Prints first node
      // of each level
      console.log(currentNode.value);

      // add children of all nodes at
      // current level
      while (levelQueue[levelQueue.length - 1] !== null) {
        // If left child is present
        // add into queue
        if (currentNode.left !== null) levelQueue.unshift(currentNode.left);

        // If right child is present
        // add into queue
        if (currentNode.right !== null) levelQueue.unshift(currentNode.right);

        // remove the current node
        levelQueue.pop();

        currentNode = levelQueue[levelQueue.length - 1];
      }

      // add delimiter
      // for the next level
      levelQueue.unshift(null);
    }

    // remove the delimiter of
    // the previous level
    levelQueue.pop();
  }
};

Input:
function TreeNodeIterative(nodeValue) {
  this.value = nodeValue;
  this.left = null;
  this.right = null;
}

let iterativeRootNode = new TreeNodeIterative(4);
iterativeRootNode.left = new TreeNodeIterative(5);
iterativeRootNode.right = new TreeNodeIterative(2);
iterativeRootNode.left.left = new TreeNodeIterative(3);
iterativeRootNode.left.right = new TreeNodeIterative(1);
iterativeRootNode.right.right = new TreeNodeIterative(6);
printLeftViewIterative(iterativeRootNode);

Output:
4
5
3
```
