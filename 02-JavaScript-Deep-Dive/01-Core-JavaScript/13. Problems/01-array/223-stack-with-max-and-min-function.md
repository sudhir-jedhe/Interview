# stack-with-max-and-min-function

```js
Input:
2 5 17 23 88 54 1 22

Output:
max: 88
min: 1


function StackWithMaxAndMin(){
    let stackEntries = [];
    let stackSize = 0;
  
    this.push = (pushedValue) => {
      //Check if stack is empty
      //Then add the current value at all place
      if(stackSize === 0){
        stackEntries[stackSize++] = {value: pushedValue, max: pushedValue, min: pushedValue};
      }else{
        //Else get the top data from stack
        const topEntry = this.peek();
        let {max: currentMax, min: currentMin} = topEntry;
        
        //If it is greater than previous then update the max
        currentMax = currentMax < pushedValue ? pushedValue : currentMax;
        
        //If it is lesser than previous then update the min
        currentMin = currentMin > pushedValue ? pushedValue : currentMin;
        
        //Add the new data
        stackEntries[stackSize++] = {value: pushedValue, max: currentMax, min: currentMin};
      }
    }
    
    //Remove the item from the stack
    this.pop = () => {
      return stackEntries[--stackSize];
    }
    
    //Get the top data
    this.peek = () => {
      return stackEntries[stackSize - 1];
    }
    
    //Get the max value
    this.max = () => {
      return stackEntries[stackSize - 1].max;
    }
    
    //Get the min value
    this.min = () => {
      return stackEntries[stackSize - 1].min;
    }
    
    //Get the size
    this.size = () => {
      return stackSize;
    }
    
    //Check if its empty
    this.isEmpty = () => {
      return stackSize === 0;
    }
    
    //Clear the stack
    this.clear = () => {
      stackSize = 0;
      stackEntries = [];
    }
}


Input:
let minMaxStack = new StackWithMaxAndMin();
minMaxStack.push(4);
minMaxStack.push(7);
minMaxStack.push(11);
minMaxStack.push(23);
minMaxStack.push(77);
minMaxStack.push(3);
minMaxStack.push(1);
minMaxStack.pop();
console.log(`max: ${minMaxStack.max()}`, `min: ${minMaxStack.min()}`);

Output:
"max: 77" "min: 3"
```
