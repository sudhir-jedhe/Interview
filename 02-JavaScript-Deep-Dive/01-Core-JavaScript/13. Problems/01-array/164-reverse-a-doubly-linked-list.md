# reverse-a-doubly-linked-list

```js
Input:
10 -> 20 -> 30 -> 40 -> 50

Output:
50 -> 40 -> 30 -> 20 -> 10

// swapping pointer
let reverseDoublyLinkedList = (headNode) => {
    let previousNode = null;
    let currentNode = headNode;
    
    while (currentNode) {
      previousNode = currentNode.prev;
      currentNode.prev = currentNode.next;
      currentNode.next = previousNode;
      currentNode = currentNode.prev;
    }
    
    if (previousNode != null) { 
      headNode = previousNode.prev; 
    }
  };

  Input:
let doublyLinkedList = new doubleLinkedList();
doublyLinkedList.append(10);
doublyLinkedList.append(20);
doublyLinkedList.append(30);
doublyLinkedList.append(40);
doublyLinkedList.append(50);
let headNode = doublyLinkedList.getHead();
reverseDoublyLinkedList(headNode);

Output:
//Head (Next nodes)
50 -> 40 -> 30 -> 20 -> 10

//Tail (Prev nodes)
50 <- 40 <- 30 <- 20 <-10

/***************************** */


//Add new node to the given list
let prependNode = (headNode, newNode) => {
    newNode.prev = null;
  
    //Add the new node if present
    newNode.next = headNode;
    
    //Mark the previous node
    if (headNode) {
      headNode.prev = newNode;
    }
    
    headNode = newNode;
    
    return headNode;
  };
  
  //swapping nodes
  let reverseDoublyLinkedListByPrepending = (headNode) => {
    if (headNode === null || headNode.next === null) {
      return null;
    }
    
    let reversedHead = null;
    let currentNode = headNode;
    let nextNode = null;
    
    //Push all the nodes in the new list
    while (currentNode) {
      nextNode = currentNode.next;
      reversedHead = prependNode(reversedHead, currentNode);
      currentNode = nextNode;
    }
    
    //Set the head to the reversed new list
    headNode = reversedHead;
  
    return headNode;
  };



  /***************************************** */
  //swapping data
let reverseDoublyLinkedListBySwappingData = (headNode) => {
    //Get the left and right end of the list
    let leftPointer = headNode,
      rightPointer = headNode;
    
    //Move to the right end
    while (rightPointer.next) {
      rightPointer = rightPointer.next;
    }
    
    //Swap the data at both the ends
    while (leftPointer !== rightPointer && leftPointer.prev !== rightPointer) {
      let swappedElement = leftPointer.element;
      leftPointer.element = rightPointer.element;
      rightPointer.element = swappedElement;
      leftPointer = leftPointer.next;
      rightPointer = rightPointer.prev;
    }
    
    //Return the reversed list
    return headNode;
  };


  Input:
let secondDoublyLinkedList = new doubleLinkedList();
secondDoublyLinkedList.append(10);
secondDoublyLinkedList.append(20);
secondDoublyLinkedList.append(30);
secondDoublyLinkedList.append(40);
secondDoublyLinkedList.append(50);
let secondHeadNode = secondDoublyLinkedList.getHead();
reverseDoublyLinkedListBySwappingData(secondHeadNode);

Output:
//Head (Next nodes)
50 -> 40 -> 30 -> 20 -> 10

//Tail (Prev nodes)
50 <- 40 <- 30 <- 20 <-10
```
