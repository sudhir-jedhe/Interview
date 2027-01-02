# right-view-of-a-binary-tree

```js
Input:
          1
       /     \
     2        3
   /   \     /  \
  4     5   6    7
                  \
                   8

The right view is 1, 3, 7, 8


1                    -- level 0 (rightView[0] = 1)
/     \
2        3                -- level 1 (rightView[1] = 3)
/   \     /  \ 
4     5   6    7             -- level 2 (rightView[2] = 7)
           \
            8           -- level 3 (rightView[3] = 8)





            const getRightSideViewRecursive = (rootNode) => {
  //Store the result  
  const rightViewValues = [];
  
  //use level-order traversal to store the last element at each node
  const collectRightmostPerLevel = (currentNode, depthLevel) => {
      if (!currentNode) return;
      rightViewValues[depthLevel] = currentNode.value;
      collectRightmostPerLevel(currentNode.left, depthLevel + 1);
      collectRightmostPerLevel(currentNode.right, depthLevel + 1);
  };
  
  collectRightmostPerLevel(rootNode, 0);
  return rightViewValues;
};


Input:
function TreeNode(nodeValue) {
  this.value = nodeValue;
  this.left = null;
  this.right = null;
}

const binaryTreeRoot = new TreeNode(1);
binaryTreeRoot.left = new TreeNode(2);
binaryTreeRoot.right = new TreeNode(3);
binaryTreeRoot.left.left = new TreeNode(4);
binaryTreeRoot.left.right = new TreeNode(5);
binaryTreeRoot.right.left = new TreeNode(6);
binaryTreeRoot.right.right = new TreeNode(7);
binaryTreeRoot.right.left.right = new TreeNode(8);

console.log(getRightSideViewRecursive(binaryTreeRoot));

Output:
[1, 3, 7, 8]



const getRightSideViewIterative = (rootNode) => {
    if (!rootNode) return [];
    let currentLevelQueue = [rootNode],
        nextLevelNodes = [];
    const rightViewValues = [];
    
    //iterate for all the levels of the tree
    while (currentLevelQueue.length) {
        //Get the current level
        const currentNode = currentLevelQueue.shift();
        
        //Store its left and right values in temp variable
        if (currentNode.left) nextLevelNodes.push(currentNode.left);
        if (currentNode.right) nextLevelNodes.push(currentNode.right);
        
        //If the current node is last then store its value in result
        //And reuse the left and right child as new tree
        if (!currentLevelQueue.length) {
            rightViewValues.push(currentNode.value);
            currentLevelQueue = nextLevelNodes;
            nextLevelNodes = [];
        }
    }
  
    //Return the result
    return rightViewValues;
};

Input:
function TreeNode(nodeValue) {
  this.value = nodeValue;
  this.left = null;
  this.right = null;
}

const iterativeTreeRoot = new TreeNode(1);
iterativeTreeRoot.left = new TreeNode(2);
iterativeTreeRoot.right = new TreeNode(3);
iterativeTreeRoot.left.left = new TreeNode(4);
iterativeTreeRoot.left.right = new TreeNode(5);
iterativeTreeRoot.right.left = new TreeNode(6);
iterativeTreeRoot.right.right = new TreeNode(7);
iterativeTreeRoot.right.left.right = new TreeNode(8);

console.log(getRightSideViewIterative(iterativeTreeRoot));

Output:
[1, 3, 7, 8]
```
