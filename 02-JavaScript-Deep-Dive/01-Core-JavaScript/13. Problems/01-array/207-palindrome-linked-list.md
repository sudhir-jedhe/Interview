# -palindrome-linked-list

```js
Input:
D -> E -> N -> N -> E -> D
P -> R -> A -> S -> H -> A -> N-> T

Output:
true
false

let isLinkedListPalindrome = (headNode) => {
    let nodeValuesStack = new Stack();
    let currentNode = headNode;
    
    //Copy linked list elements to the stack
    while(currentNode){
      nodeValuesStack.push(currentNode.element);
      currentNode = currentNode.next;
    }
    
    //Check each elements with the one in stack
    currentNode = headNode;
    while(currentNode){
      //Get element from the stack
      let poppedValue = nodeValuesStack.pop();
      
      //If mismatch then return false
      if(currentNode.element !== poppedValue){
        return false;
      }
      
      currentNode = currentNode.next;
    }
    
    //Return true if palindrome
    return true;
  }


  Input:
let linkedList = new LinkedList();
linkedList.append('D');
linkedList.append('E');
linkedList.append('N');
linkedList.append('N');
linkedList.append('E');
linkedList.append('D');
let headNode = linkedList.getHead();
console.log(isLinkedListPalindrome(headNode));

Output:
true


//Function to reverse the linked list
let reverseLinkedList = (headNode) => {
    let previousNode = null;
    let currentNode = headNode;
    let nextNode = null;
    
    while(currentNode !== null){
       nextNode = currentNode.next; 
       currentNode.next = previousNode; 
       previousNode = currentNode; 
       currentNode = nextNode;
    }
    
    headNode = previousNode; 
    return headNode; 
  }
  
  let isLinkedListPalindrome = (headNode) => {
    //Original list
    let currentNode = headNode;
    
    //Reversed list with copy of original
    let clonedHeadNode = JSON.parse(JSON.stringify(headNode));
    let reversedNode = reverseLinkedList(clonedHeadNode);
    
    //Check each element
    while(currentNode){
      //If elements are not equal
      //Then return false
      if(currentNode.element !== reversedNode.element){
        return false;
      }
      
      currentNode = currentNode.next;
      reversedNode = reversedNode.next;
    }
    
    //Return true if palindrome
    return true;
  }



  //Function to reverse the linked list
const reverseLinkedList = (headNode) => {
    let previousNode = null;
    let currentNode = headNode;
    let nextNode = null;
    
    while(currentNode !== null){
       nextNode = currentNode.next; 
       currentNode.next = previousNode; 
       previousNode = currentNode; 
       currentNode = nextNode;
    }
    
    headNode = previousNode; 
    return headNode; 
  }
  
  const getMiddleNode = (headNode) => {
    let previousNode = null;
    let slowPointer = headNode, fastPointer = headNode;
    let hasOddLength = false;
    
    //Find middle node
    while(fastPointer !== null && fastPointer.next !== null){
      previousNode = slowPointer;
      slowPointer = slowPointer.next;
      fastPointer = fastPointer.next.next;
    }
    
    //For odd nodes, there is still last element in the fast pointer
    if(fastPointer !== null){
      hasOddLength = true;
    }
     
    //Make next of previous node null
    if(previousNode){
      previousNode.next = null;
    }
    
    //Return middle node based on the list type
    return hasOddLength ? slowPointer.next : slowPointer;
  }
  
  const isLinkedListPalindrome = (headNode) => {
    //If not headNode return true
    if(!headNode){
      return true;
    }
    
    //Get the middle of the node
    let secondHalfNode = getMiddleNode(headNode);
    
    //Reverse the value of secondHalfNode
    secondHalfNode = reverseLinkedList(secondHalfNode);
    
    //Compare the first half with second half
    while(headNode && secondHalfNode){
      if(headNode.element !== secondHalfNode.element){
        return false;
      }
      
      headNode = headNode.next;
      secondHalfNode = secondHalfNode.next;
    }
    
    return true;
  }


  let isLinkedListPalindrome = (headNode, rightPointer = headNode) => {
    leftPointer = headNode;
    
    //stop recursion
    if (!rightPointer) {
      return true;
    } 
    
    //Check sublist 
    let isSublistPalindrome = isLinkedListPalindrome(headNode, rightPointer.next);
    
    //If sublist is not palindrome 
    //Then return false
    if(!isSublistPalindrome){
      return false;
    }
    
    //Check if elements are equal
    isSublistPalindrome = (rightPointer.element === leftPointer.element);
    
    //Move the left pointer
    leftPointer = leftPointer.next;
    
    return isSublistPalindrome;
  }
```
