# check-if-two-stacks-are-equal

```js
Input:
2 9 3 7 5
2 9 3 7 5

Output:
true


let areStacksEqual = (firstStack, secondStack) => {
    //If length is not equal
    //Then return false
    if(firstStack.size() !== secondStack.size()){
      return false;
    }
    
    //Check if each element in both the stack are equal
    while(!firstStack.isEmpty()){
      if(firstStack.peek() === secondStack.peek()){
        firstStack.pop();
        secondStack.pop();
      }else{
        return false;
      }
    }
    
    return true;
  }


  Input:
let firstStack = new LinkedListStack();
firstStack.push(2);
firstStack.push(9);
firstStack.push(3);
firstStack.push(7);
firstStack.push(5);

let secondStack = new LinkedListStack();
secondStack.push(2);
secondStack.push(9);
secondStack.push(3);
secondStack.push(7);
secondStack.push(5);

console.log(areStacksEqual(firstStack, secondStack));

Output:
true
```
