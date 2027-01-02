# -next-greater-element-in-the-array

```js
Input:
[4, 5, 2, 25]

Output:
4 ---> 5
5 ---> 25
2 ---> 25
25 ----> -1

let printNextGreaterElements = (numbers, arrayLength = numbers.length) => {
    for(let currentIndex = 0; currentIndex < arrayLength; currentIndex++){
      let nextGreaterValue = -1;
  
      //Find the next greater element
      for(let searchIndex = currentIndex; searchIndex < arrayLength; searchIndex++){
        if(numbers[currentIndex] < numbers[searchIndex]){
          nextGreaterValue = numbers[searchIndex];
          break;
        }
      }
      
      console.log(nextGreaterValue);
    }
  }


  let printNextGreaterWithStack = (numbers, arrayLength = numbers.length) => {
    let pendingStack = new stackUsingLL();
    let poppedElement, currentElement;
    
    //push the first element in the stack
    pendingStack.push(numbers[0]);
    
    for(let currentIndex = 0; currentIndex < arrayLength; currentIndex++){
      currentElement = numbers[currentIndex];
      
      if(!pendingStack.isEmpty()){
        poppedElement = pendingStack.pop();
        
        //Print the next greater element
        while(poppedElement < currentElement){
          console.log(currentElement);
          if(pendingStack.isEmpty()){
            break;
          }
          
          poppedElement = pendingStack.pop();
        }
        
        //If next element is smaller then add it to the stack
        if(poppedElement > currentElement){
          pendingStack.push(poppedElement)
        }
      }
      
      pendingStack.push(currentElement);
    }
    
    //Print the remaining next greaters
    while(!pendingStack.isEmpty()){
      poppedElement = pendingStack.pop();
      currentElement = -1;
      console.log(currentElement);
    }
  }


  Input:
printNextGreaterElements([11, 13, 21, 3]);

Output:
13
21
-1
-1
```
