# 3sum-closest

```js
Input:
numbers = [1, -1, 2, -4]
targetSum = 1

Output:
2
Closest sum to the target is 2. (1 + (-1) +2).

Given an array of integers and a target, find a triplet in the array such that their sum is closest to the target. Return the closest sum.


const findClosestThreeSum = (numbers, targetSum) => {
    //sort the array
    numbers = numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);
  
    //object to store the result,
    //will be passed as reference
    const closestResult = {
        minDifference: Number.MAX_VALUE,
        closestSum: targetSum
    };
    
    //helper function to find the closest sum to target
    findClosestTripletSum(numbers, 0, 0, 3, 0, closestResult, targetSum);   
    
    //return the closest sum
    return closestResult.closestSum;
};

const findClosestTripletSum = (
    numbers,
    startIndex,
    selectedCount,
    tripletSize,
    currentSum,
    closestResult,
    targetSum
) => {
    //base case
    if (selectedCount > tripletSize) {
        return;
    }
  
    //if we have tripletSize(3) numbers combination 
    if (selectedCount === tripletSize) {
        //difference between target and sum
        let currentDifference = Math.abs(currentSum - targetSum);
        
        //closest sum
        if (currentDifference < closestResult.minDifference) {
            closestResult.closestSum = currentSum;
            closestResult.minDifference = currentDifference;
        }
      
        return;
    }
    
    //get sum of all tripletSize(3) combinations 
    for (let currentIndex = startIndex; currentIndex < numbers.length; currentIndex++) {
        findClosestTripletSum(
            numbers,
            currentIndex + 1,
            selectedCount + 1,
            tripletSize,
            currentSum + numbers[currentIndex],
            closestResult,
            targetSum
        );
    }
}

Input:
const inputNumbers = [-1, 2, 1, -4];
const targetSum = 1;
console.log(findClosestThreeSum(inputNumbers, targetSum));

Output:
2

/********************************************* */


const findClosestThreeSumTwoPointers = (numbers, targetSum) => {
    //sort the array;
    numbers = numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);
    
    //to store closestSum
    let closestSum = Infinity;
  
    //iterate the array
    for (let firstIndex = 0; firstIndex < numbers.length; firstIndex++) {
        //tracker
        let leftPointer = firstIndex + 1;
        let rightPointer = numbers.length - 1;
      
        //iterate till we have all the combinations
        while (leftPointer < rightPointer) {
            //sum of the triplets
            let tripletSum = numbers[firstIndex] + numbers[leftPointer] + numbers[rightPointer];
            
            // calc closestSum
            if (Math.abs(tripletSum - targetSum) < Math.abs(closestSum - targetSum)) {
                closestSum = tripletSum;
            }
          
            //update the tracker
            if (tripletSum > targetSum) {
                rightPointer--;
            } else {
                leftPointer++;
            }
        }
    }
    return closestSum;
};
```
