# top-view-of-a-binary-tree

```js
Given a binary tree, print the top view of it.

The top views of the binary tree are the list of visible nodes when the tree is viewed from the top.

Input:
       5
      /  \
     /    \
    2     12
   / \    / \
  /   \  /   \
 1    3 9    21

Output:
1,2,5,12,21


We can solve this by traversing the tree recursively and using a Hashing to track the nodes.

Use the relative horizontal distance from the root node to the current nodes as a key and a pair of node value and current level as value and store them in hashmap.
Traverse the tree by performing pre-order traversal and check if the current level of the node is less than the maximum level seen so far for the same horizontal distance as current node’s or current horizontal distance is seen for first time, then update the value at the current distance in the map.
Do the same by recurring the left subtree by decreasing the distance by 1 and increasing the level by 1 and for right subtree increase the distance by 1 as well as the level by 1.


const collectTopViewNodes = (
  currentNode,
  horizontalDistance,
  depthLevel,
  topViewByDistance
) => {
  //base case
  if (currentNode === null) {
    return;
  }

  //if horizontal distance is not already cached or
  //current level < maximum level for same horizontal distance
  if (
    !topViewByDistance[horizontalDistance] ||
    depthLevel < topViewByDistance[horizontalDistance].depthLevel
  ) {
    // update value and level for current distance
    topViewByDistance[horizontalDistance] = {
      value: currentNode.value,
      depthLevel: depthLevel,
    };
  }

  // decrease horizontal distance and increase level by 1
  // for left subtree
  collectTopViewNodes(
    currentNode.left,
    horizontalDistance - 1,
    depthLevel + 1,
    topViewByDistance
  );

  // increase both level and horizontal distance by 1
  // for right subtree
  collectTopViewNodes(
    currentNode.right,
    horizontalDistance + 1,
    depthLevel + 1,
    topViewByDistance
  );
};


  Input:
function TreeNode(nodeValue) {
  this.value = nodeValue;
  this.left = null;
  this.right = null;
}

const binaryTreeRoot = new TreeNode(5);
binaryTreeRoot.left = new TreeNode(2);
binaryTreeRoot.right = new TreeNode(12);
binaryTreeRoot.left.left = new TreeNode(1);
binaryTreeRoot.left.right = new TreeNode(3);
binaryTreeRoot.right.left = new TreeNode(9);
binaryTreeRoot.right.right = new TreeNode(21);

//Use object as hashmap
const topViewByDistance = {};

//Get the top view nodes
collectTopViewNodes(binaryTreeRoot, 0, 0, topViewByDistance);

//Sort the keys in hashmap in ascending order and print them
Object.keys(topViewByDistance)
  .sort((firstDistance, secondDistance) => firstDistance - secondDistance)
  .forEach((distanceKey) => {
    console.log(topViewByDistance[distanceKey].value);
  });

Output:
1
2
5
12
21
```
