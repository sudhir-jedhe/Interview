# sum-and-product-of-all-the-nodes-in-the-linked-list-which-are-less-than-k

```js
An algorithm to find the sum and product of all the nodes in the linked list which are less than k in javascript.

Input:
5 -> 15 -> 17 -> 3 -> 22 -> 9 -> 2 -> 13
k = 15

Output:
sum = 32, product = 3510


let calculateSumAndProductBelowLimit = (headNode, threshold) => {
    //calculate sum and product separately
    let totalSum = 0;
    let totalProduct = 1;
    let currentNode = headNode;
    
    //Loop the list
    while(currentNode){
      let nodeValue = currentNode.element;
      
      //Check if element is less than threshold
      //Add and Multiply it
      if(nodeValue < threshold){
        totalSum += nodeValue;
        totalProduct *= nodeValue;
      }
      
      currentNode = currentNode.next;
    }
   
   //Print the output
   console.log(`sum = ${totalSum}`, `product = ${totalProduct}`); 
  }


  Input:
let linkedList = new LinkedList();
linkedList.append(5);
linkedList.append(15);
linkedList.append(17);
linkedList.append(3);
linkedList.append(22);
linkedList.append(9);
linkedList.append(2);
linkedList.append(13);
let listHead = linkedList.getHead();
calculateSumAndProductBelowLimit(listHead, 15);

Output:
"sum = 32, product = 3510"
```
