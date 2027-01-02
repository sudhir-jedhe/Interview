# binary-tree-is-symmetric

```js
Given a binary tree it is symmetric if its one half is mirror of other half. If we cut the tree from middle then its left should be equal to its right.

Input:
     1
   /   \
  2     2
 / \   / \
3   4 4   3

Input:
    1
   / \
  2   2
   \   \
   3    3 This not


   const areMirrorSubtrees = (leftSubtreeNode, rightSubtreeNode) => {
    if(leftSubtreeNode === null && rightSubtreeNode === null){
      return true;
    }
    
    //Check if node at left and right corner are same or not
    if(leftSubtreeNode !== null && rightSubtreeNode !== null && leftSubtreeNode.val === rightSubtreeNode.val){
      return(areMirrorSubtrees(leftSubtreeNode.left, rightSubtreeNode.right) && areMirrorSubtrees(leftSubtreeNode.right, rightSubtreeNode.left));
    }
    
    return false;
  }

  Input:
function TreeNode(value) {
  this.val = value;
  this.left = null;
  this.right = null;
}

let rootNode = new TreeNode(1);
rootNode.left = new TreeNode(2);
rootNode.right = new TreeNode(2);
rootNode.left.left = new TreeNode(3);
rootNode.left.right = new TreeNode(4);
rootNode.right.left = new TreeNode(4);
rootNode.right.right = new TreeNode(3);

console.log(areMirrorSubtrees(rootNode, rootNode));

Output:
true



/************************** */
const isSymmetricTreeIterative = (rootNode) => {
    const nodeQueue = [];
    
    /* Initially, add left and right nodes of root */
    nodeQueue.unshift(rootNode.left);
    nodeQueue.unshift(rootNode.right);
    
    while(nodeQueue.length > 0){
      /* remove the front 2 nodes to check for equality */
      let leftNode = nodeQueue.pop();
      let rightNode = nodeQueue.pop();
      
      /* if both are null, continue and chcek for further elements */
      if(leftNode === null && rightNode === null){
          continue;
      }
      
      /* if only one is null*/
      if ((leftNode == null && rightNode != null) || (leftNode != null && rightNode == null)) {
          return false; 
      }
      
      /* if both left and right nodes exist, but 
      have different value*/
      if (leftNode.val !== rightNode.val) return false; 
        
       /* Note the order of insertion of elements to the queue : 
       1) left child of left subtree 
       2) right child of right subtree 
       3) right child of left subtree 
       4) left child of right subtree */
      nodeQueue.unshift(leftNode.left); 
      nodeQueue.unshift(rightNode.right); 
      nodeQueue.unshift(leftNode.right); 
      nodeQueue.unshift(rightNode.left);   
    }
    
    return true;
  }
```
