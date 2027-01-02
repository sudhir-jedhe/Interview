# find-inorder-predecessor-of-a-given-key-in-a-bs

```js
Input:
       5
      /  \
     /    \
    2     12
   / \    / \
  /   \  /   \
 1    3 9    21


Key = 21,
key = 3,
key = 1    
         
Output:
predecessor of 21 = 12
predecessor of 3 = 2
predecessor of 1 = null    


const findMaximumValue = (currentNode) => {
    while(currentNode.right){
      currentNode = currentNode.right;
    }
    
    return currentNode.value;
  }

  const findPredecessorRecursive = (rootNode, predecessorNode, targetKey) => {
    //base case
    if(rootNode === null){
      return null;
    }
    
    // if node has same value as the key, 
    // then its predecessor is greatest value node in its left subtree
    if (rootNode.value === targetKey) {
      if (rootNode.left !== null) {
        return findMaximumValue(rootNode.left);
      }
    }
  
    // if node is greater than the key, recur for left subtree
    else if (targetKey < rootNode.value) {
      return findPredecessorRecursive(rootNode.left, predecessorNode, targetKey);
    }
  
    // if node is less than the key, recur for right subtree
    else {
      // update predecessor to current node
      predecessorNode = rootNode;
      return findPredecessorRecursive(rootNode.right, predecessorNode, targetKey);
    }
  
    return predecessorNode ? predecessorNode.value : null;
  }


  function TreeNode(nodeValue) {
    this.value = nodeValue;
    this.left = null;
    this.right = null;
  }
  
  const binarySearchTree = new TreeNode(5);  
  binarySearchTree.left = new TreeNode(2);  
  binarySearchTree.right = new TreeNode(12);  
  binarySearchTree.left.left = new TreeNode(1);  
  binarySearchTree.left.right = new TreeNode(3);  
  binarySearchTree.right.left = new TreeNode(9);  
  binarySearchTree.right.right = new TreeNode(21);
  
  console.log(findPredecessorRecursive(binarySearchTree, null, 9));
  
  Output:
         5
        /  \
       /    \
      2     12
     / \    / \
    /   \  /   \
   1    3 9    21
  
  5


  /************************************ */

  const findMaximumNode = (currentNode) => {
    while(currentNode.right){
      currentNode = currentNode.right;
    }
    
    return currentNode;
  }

  const findPredecessorIterative = (currentNode, targetKey) => {
    let predecessorNode = null;

    while (true) {
      // if node value is greater than key, go to left subtree
      if (targetKey < currentNode.value) {
        currentNode = currentNode.left;
      }

      // if node value is less than key, go to right subtree
      else if (targetKey > currentNode.value) {
        // update predecessor to current node
        predecessorNode = currentNode;
        currentNode = currentNode.right;
      }

      // if node has same value as the key, 
      // then its predecessor is greatest value node in its left subtree
      else {
        if (currentNode.left!= null) {
          predecessorNode = findMaximumNode(currentNode.left);
        }
        break;
      }

      // if key doesn't exist in binary tree
      if (currentNode == null)
        return null;
    }

    // return predecessor if any
    return predecessorNode ? predecessorNode.value : null;
}

function TreeNode(nodeValue) {
    this.value = nodeValue;
    this.left = null;
    this.right = null;
  }
  
  const binarySearchTree = new TreeNode(5);  
  binarySearchTree.left = new TreeNode(2);  
  binarySearchTree.right = new TreeNode(12);  
  binarySearchTree.left.left = new TreeNode(1);  
  binarySearchTree.left.right = new TreeNode(3);  
  binarySearchTree.right.left = new TreeNode(9);  
  binarySearchTree.right.right = new TreeNode(21);
  
  console.log(findPredecessorIterative(binarySearchTree, null, 9));
  
  Output:
         5
        /  \
       /    \
      2     12
     / \    / \
    /   \  /   \
   1    3 9    21 
  
  5
```
