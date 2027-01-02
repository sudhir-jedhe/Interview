# print-all-the-quadruplets-with-given-4-sum-algorithm

```js
Given an array of integers and sum we have to print all the unique quadruplets which are equal to the given target, This problem is extension of 4 sum algorithm.

Input:
arr = [2, 7, 4, 0, 9, 5, 1, 3]
sum = 20

Output:
[0, 4, 7, 9]
[1, 3, 7, 9]
[2, 4, 5, 9]


const printFourSumQuadruplets = (numbers, targetSum) => {
    //sort the array in increasing order
    numbers = numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);
    
    //explore all quadruplets
    for(let firstIndex = 0; firstIndex <= numbers.length - 4; firstIndex++){
      for(let secondIndex = firstIndex + 1; secondIndex <= numbers.length - 3; secondIndex++){
        
        //store pending target from the current pair
        let remainingTarget = targetSum - (numbers[firstIndex] + numbers[secondIndex]);
        
        //check for pending target in subarray
        let leftPointer = secondIndex + 1; 
        let rightPointer = numbers.length - 1;
        
        while(leftPointer < rightPointer){
          if(numbers[leftPointer] + numbers[rightPointer] < remainingTarget){
            leftPointer++;
          }else if(numbers[leftPointer] + numbers[rightPointer] > remainingTarget){
            rightPointer--;
          }else{
            //if a quadruplet is found, print it
            console.log(numbers[firstIndex], numbers[secondIndex], numbers[leftPointer], numbers[rightPointer]);
            leftPointer++;
            rightPointer--;
          }
        }
      }
    }
  }


  Input:
const inputNumbers = [1, 2, 3, 5, 6, 11, 15, 16, 17, 18];
const desiredSum = 20;
printFourSumQuadruplets(inputNumbers, desiredSum);

Output:
[1, 2, 6, 11]
[1, 3, 5, 11]
```
