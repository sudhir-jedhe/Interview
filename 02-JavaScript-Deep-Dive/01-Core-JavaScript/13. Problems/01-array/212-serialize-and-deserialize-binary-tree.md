# serialize-and-deserialize-binary-tree

```js
Input:
          15
         /  \
 /    \
       10     20
              / \
             /   \
            16   25

Output:
Serialzied: 
[15, 10, null, null, 20, 16, null, null, 25, null, null] 
              or 
[15, 10, 20, null, null, 16, 25]

Deserialized:
          15
         /  \
 /    \
       10     20
              / \
             /   \
            16   25




            const serializeIterative = (rootNode) => {
                const serializedValues = [];
                //create a queue
                const nodeQueue = rootNode ? [rootNode] : [];
                
                //Iterate the queue
                while (nodeQueue.length) {
                    //Get the top node
                    let currentNode = nodeQueue.shift();
                    
                    //If node exists
                    if (currentNode) {
                        //Push the node value
                        serializedValues.push(currentNode.value);
                        
                        //Add the left and right child
                        nodeQueue.push(currentNode.left || null);
                        nodeQueue.push(currentNode.right || null);
                    } else {
                        //Else push null
                        serializedValues.push(null);
                    }
                }
                
                //Remove the trailing nulls to optimize it further
                while (serializedValues[serializedValues.length - 1] === null){ 
                  serializedValues.pop(); 
                }
              
                return serializedValues;
            };


            Input:
function TreeNode(value) {
  this.value = value;
  this.left = null;
  this.right = null;
}

const sampleTree = new TreeNode(1);  
sampleTree.left = new TreeNode(2);  
sampleTree.right = new TreeNode(3);   
sampleTree.right.left = new TreeNode(4);  
sampleTree.right.right = new TreeNode(5);

console.log(serializeIterative(sampleTree));

Output:
[1, 2, 3, null, null, 4, 5]



/*************************** */
const serializeRecursive = (rootNode) => {
    // array
    let serializedValues = [];

    // recursive function to perform pre order traversal on Binary Tree
    function preorderTraverse(currentNode) {
        // check for the first null value
        if(currentNode === null) {
            serializedValues.push(null);
            return;
        }

        serializedValues.push(currentNode.value);
        preorderTraverse(currentNode.left);
        preorderTraverse(currentNode.right)
    }

    // start the Traversal
    preorderTraverse(rootNode);
  
    return serializedValues; 
};


/************************************* */
const deserializeIterative = (serializedValues) => {
    //Base case
    if (!serializedValues.length){ 
      return null;
    }
    
    //Create the root from first value
    const rootNode = new TreeNode(serializedValues.shift());
    
    //Create the queue
    const nodeQueue = [rootNode];
  
    //Iterate the queue
    while (nodeQueue.length) {
        let currentNode = nodeQueue.shift(), nextValue;
        
        //Set the left and right child values
        currentNode.left = (nextValue = serializedValues.shift()) || nextValue === 0 ? new TreeNode(nextValue) : null;
        currentNode.right = (nextValue = serializedValues.shift()) || nextValue === 0 ? new TreeNode(nextValue) : null;
        
        //Add the left and right child to the queue
        if (currentNode.left) nodeQueue.push(currentNode.left);
        if (currentNode.right) nodeQueue.push(currentNode.right);
    }
  
    //return the tree
    return rootNode;
};


Input:
console.log(deserializeIterative([15, 10, 20, null, null, 16, 25]));

Output:
          15
         /  \
     /    \
       10     20
              / \
             /   \
            16   25


            const deserializeRecursive = (serializedValues) => {
                // recursive function
                function buildPreorderTree() {
            
                    // check for null or empty value
                    if(serializedValues.length == 0) {
                        return ;
                    }
            
                    // Remove the root node or first element
                    const currentValue = serializedValues.shift();
            
                    // check for the null and return null
                    if(currentValue == null) return null;
            
                    // Create a new Tree Node
                    let currentNode = new TreeNode(currentValue);
            
                    // First check for left elements in tree
                    currentNode.left = buildPreorderTree();
            
                    // Second check for right elements in tree
                    currentNode.right = buildPreorderTree();
            
                    // Return the node
                    return currentNode;
                }
            
                return buildPreorderTree();
            };


            Input:
console.log(deserializeRecursive([15, 10, null, null, 20, 16, null, null, 25, null, null]));

Output:
          15
         /  \
 /    \
       10     20
              / \
             /   \
            16   25
```
