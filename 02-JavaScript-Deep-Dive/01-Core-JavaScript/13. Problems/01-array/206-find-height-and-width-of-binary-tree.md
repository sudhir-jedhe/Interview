# find-height-and-width-of-binary-tree

```js
Height of a binary tree
Height of a binary tree is the maximum depth of the tree. As you can see in the above diagram the height of it is 4 because it contains 4 levels of depth.

To find out the depth of the tree we will create an algorithm which will perform the following operations.

We will recursively find out the depth of the left sub tree and right sub tree.
Then get the max of both sides depth and return it.


const getBinaryTreeHeight = (currentNode) => {
    //If null return 0
    if(currentNode === null){
      return 0;
    }
    
    //Get left sub tree height
    const leftHeight = getBinaryTreeHeight(currentNode.left);
    
    //Get right sub tree height
    const rightHeight = getBinaryTreeHeight(currentNode.right);
    
    //Return the max of them
    return leftHeight > rightHeight ? leftHeight + 1 : rightHeight + 1;
  }


  Input:
const binarySearchTree = new BinarySearchTree();
binarySearchTree.insert(10);
binarySearchTree.insert(7);
binarySearchTree.insert(11);
binarySearchTree.insert(8);
binarySearchTree.insert(20);
binarySearchTree.insert(12);
binarySearchTree.insert(5);

const rootNode = binarySearchTree.getRoot();
console.log(getBinaryTreeHeight(rootNode));

Output:
4

Width of binary and binary search tree
The width of a binary tree is the number of nodes present at the given level. So here we will see how we can find the width at each level and return the maximum width of the tree.

We will use two different methods to find the width of BST.

Find width at each level and the return the max among them.
We will first get the height of the tree and then find the width by recursively checking number of nodes at every level.

const getLevelWidth = (currentNode, targetLevel) => {
    //If null return 0
    if(currentNode === null){
      return 0;
    }
    
    //If at root level return 1
    if(targetLevel === 1) return 1;
    
    //Else recursively find the width at each level
    if(targetLevel > 1){
      return getLevelWidth(currentNode.left, targetLevel - 1)  + getLevelWidth(currentNode.right, targetLevel - 1);
    };
    
    return 0;
  }

  const getMaxBinaryTreeWidth = (rootNode) => {
    let maxWidth = 0;
    let levelWidth, treeHeight = getBinaryTreeHeight(rootNode);
    
    /* Get width of each level and compare  
    the width with maximum width so far */
    for(let levelIndex = 1; levelIndex <= treeHeight; levelIndex++)  
    { 
      levelWidth = getLevelWidth(rootNode, levelIndex); 
      if (levelWidth > maxWidth) {
        maxWidth = levelWidth; 
      }
    } 
  
    return maxWidth; 
  }

  Input:
const binarySearchTree = new BinarySearchTree();
binarySearchTree.insert(10);
binarySearchTree.insert(7);
binarySearchTree.insert(11);
binarySearchTree.insert(8);
binarySearchTree.insert(20);
binarySearchTree.insert(12);
binarySearchTree.insert(5);

const rootNode = binarySearchTree.getRoot();
console.log(getMaxBinaryTreeWidth(rootNode));

Output:
3


/***************************** */

const getMaxWidthUsingQueue = (rootNode) => { 
    // Base case 
    if (rootNode === null){ 
      return 0; 
    }
  
    // Initialize result 
    let maxWidth = 0; 
  
    // Do Level order traversal keeping  
    // track of number of nodes at every level 
    const levelQueue = new Queue(); 
    levelQueue.enqueue(rootNode); 
  
    while (!levelQueue.isEmpty())  
    { 
      // Get the size of queue when the level order 
      // traversal for one level finishes 
      let levelNodeCount = levelQueue.size(); 
  
      // Update the maximum node count value 
      maxWidth = Math.max(maxWidth, levelNodeCount); 
  
      // Iterate for all the nodes in  
      // the queue currently 
      while (levelNodeCount > 0)  
      { 
        // Dequeue an node from queue 
        let dequeuedNode = levelQueue.dequeue(); 
  
        // Enqueue left and right children  
        // of dequeued node 
        if (dequeuedNode.left !== null)  
        { 
          levelQueue.enqueue(dequeuedNode.left); 
        } 
  
        if (dequeuedNode.right !== null)  
        { 
          levelQueue.enqueue(dequeuedNode.right); 
        } 
  
        levelNodeCount--;
      } 
    } 
  
    return maxWidth; 
  }

  
```
