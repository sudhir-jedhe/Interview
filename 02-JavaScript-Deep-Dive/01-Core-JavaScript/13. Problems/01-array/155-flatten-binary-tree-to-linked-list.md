# flatten-binary-tree-to-linked-list

```js
Given a binary tree we have to arrange all the elements of it to the right node of the parent node such that the new tree looks like a linked list and do this in place.

Input:
    1
   / \
  2   5
 / \   \
3   4   6

Output:
1
 \
  2
   \
    3
     \
      4
       \
        5
         \
          6


          Traverse the binary tree using pre-order traversal and store each element in the queue.
Then iterate the queue and add them to the right of the parent node in binary tree.


const flattenBinaryTree = (rootNode) => {
    const initialRoot = rootNode;
    let nodeValuesQueue = [];
    
    //To create new element
    class TreeNode {
      constructor(key){
        this.key = key,
        this.left = null,
        this.right = null
      }
    }
    
    //Store each element of tree in a queue using pre-order traversal
    (function collectPreOrderValues(currentNode){
        if (!currentNode) return;
      
        nodeValuesQueue.push(currentNode.key);
        collectPreOrderValues(currentNode.left)
        collectPreOrderValues(currentNode.right)
    }(initialRoot));
    
    //Update all the elements to the right
    (function rebuildRightLinkedList(currentNode){
        if (!currentNode) return;
        
        nodeValuesQueue.shift();
        currentNode.right = currentNode.left = null;
        while(nodeValuesQueue.length) {
            const nextKey = nodeValuesQueue.shift();
            currentNode.right = new TreeNode(nextKey);
            currentNode = currentNode.right;
        }
    }(rootNode));
};

Input:
const binarySearchTree = new BST();
binarySearchTree.insert(11);
binarySearchTree.insert(7);
binarySearchTree.insert(15);
binarySearchTree.insert(5);
binarySearchTree.insert(3);
binarySearchTree.insert(9);
const rootNode = binarySearchTree.getHead();
flattenBinaryTree(rootNode);
console.log(rootNode);

Output:
11
 \
  7
   \
    5
     \
      3
       \
        9
         \
          15



          /*********************************************** */

          const flattenBinaryTreeRecursive = (rootNode) => { 
            (function flattenSubtree(currentNode, trailingNode = null) {
                if (!currentNode) return trailingNode;
                
                //Traverse the list with DFS
                const flattenedRight = flattenSubtree(currentNode.right, trailingNode) || trailingNode;
                const flattenedLeft = flattenSubtree(currentNode.left, flattenedRight);
                
                //Flatten the tree
                currentNode.right = flattenedLeft;
                currentNode.left = null;
          
                return currentNode;
            }(rootNode))
          }
```
