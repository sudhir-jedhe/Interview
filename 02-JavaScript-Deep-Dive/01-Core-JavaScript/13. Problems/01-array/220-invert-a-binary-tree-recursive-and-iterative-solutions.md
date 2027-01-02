# invert-a-binary-tree-recursive-and-iterative-solutions

```js
Input:
     4
   /   \
  2     7
 / \   / \
1   3 6   9

Output:
     4
   /   \
  7     2
 / \   / \
9   6 3   1


//post order
Invert(left-subtree)
Invert(right-subtree)
Swap left and right subtrees.

//pre order
Swap left and right subtrees
Invert(left-subtree)
Invert(right-subtree)

//swap nodes
const swapChildNodes = (treeNode) => {
    const { left, right } = treeNode;
    treeNode.left = right;
    treeNode.right = left;
  }
  
  const invertBinaryTree = (rootNode) => {
    //Base case
    if(rootNode === null){
      return;
    } 
    
    //Swap the left subtree with right subtree
    swapChildNodes(rootNode);
    
    //Invert left subtree
    invertBinaryTree(rootNode.left);
    
    //Invert right subtree
    invertBinaryTree(rootNode.right)
  }


  Input:
const printPreorderTraversal = (treeNode) => {
  if(treeNode === null){
    return;
  }
  
  console.log(treeNode.value);
  printPreorderTraversal(treeNode.left);
  printPreorderTraversal(treeNode.right);
}

function TreeNode(nodeValue) {
  this.value = nodeValue;
  this.left = null;
  this.right = null;
}

const recursiveSampleTree = new TreeNode(4);  
recursiveSampleTree.left = new TreeNode(2);  
recursiveSampleTree.right = new TreeNode(7);  
recursiveSampleTree.left.left = new TreeNode(1);  
recursiveSampleTree.left.right = new TreeNode(3);  
recursiveSampleTree.right.left = new TreeNode(6);  
recursiveSampleTree.right.right = new TreeNode(9);  

invertBinaryTree(recursiveSampleTree);
printPreorderTraversal(recursiveSampleTree);

Output:
4 7 9 6 2 3 1


     4
   /   \
  7     2
 / \   / \
9   6 3   1


/************************************ */
const invertBinaryTreeWithQueue = (rootNode) => {
    //Base case
    if(rootNode === null){
      return;
    }
    
    //Create a queue and add the root at the top
    const nodeQueue = [];
    nodeQueue.unshift(rootNode);
    
    //iterate till queue has any node
    while(nodeQueue.length){
      //get top node
      const currentNode = nodeQueue.pop();
      
      //Swap left child with right child of the node
      swapChildNodes(currentNode);
       
      //Push left child to the queue
      if(currentNode.left !== null){
        nodeQueue.unshift(currentNode.left);
      }
      
      //Push right child to the queue
      if(currentNode.right !== null){
        nodeQueue.unshift(currentNode.right);
      }
    }
  }


  Input:
const queueSampleTree = new TreeNode(4);  
queueSampleTree.left = new TreeNode(2);  
queueSampleTree.right = new TreeNode(7);  
queueSampleTree.left.left = new TreeNode(1);  
queueSampleTree.left.right = new TreeNode(3);  
queueSampleTree.right.left = new TreeNode(6);  
queueSampleTree.right.right = new TreeNode(9);  

invertBinaryTreeWithQueue(queueSampleTree);
printPreorderTraversal(queueSampleTree);

Output:
4 7 9 6 2 3 1

     4
   /   \
  7     2
 / \   / \
9   6 3   1


/************************************** */
const invertBinaryTreeWithStack = (rootNode) => {
    //Base case
    if(rootNode === null){
      return;
    }
    
    //Create a stack and add the root node at the top
    const nodeStack = [];
    nodeStack.unshift(rootNode);
    
    //iterate till stack has any node
    while(nodeStack.length){
      //get top node from stack
      const currentNode = nodeStack.shift();
      
      //Swap left child with right child of the node
      swapChildNodes(currentNode);
       
      //Push left child to the stack
      if(currentNode.left !== null){
        nodeStack.unshift(currentNode.left);
      }
      
      //Push right child to the stack
      if(currentNode.right !== null){
        nodeStack.unshift(currentNode.right);
      }
    }
  }

  Input:
const stackSampleTree = new TreeNode(4);  
stackSampleTree.left = new TreeNode(2);  
stackSampleTree.right = new TreeNode(7);  
stackSampleTree.left.left = new TreeNode(1);  
stackSampleTree.left.right = new TreeNode(3);  
stackSampleTree.right.left = new TreeNode(6);  
stackSampleTree.right.right = new TreeNode(9);  

invertBinaryTreeWithStack(stackSampleTree);
printPreorderTraversal(stackSampleTree);

Output:
4 7 9 6 2 3 1

     4
   /   \
  7     2
 / \   / \
9   6 3   1
```
