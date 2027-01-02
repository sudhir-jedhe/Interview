# find-distinct-ways-to-climb-the-stairs-in-javascript

```js
There are n stairs and you can climb either 1 or 2 steps at a time.

Input:
2
3

Output:
2
//Explanation
//1 step + 1 step
//2 steps

3
//Explanation
//1 step + 1 step + 1 step
//2 steps + 1 step
//1 step + 2 steps


let countClimbingWays = (totalStairs, currentStep = 0) => {
    //if currentStep is greater than totalStairs then return 0;
    if(currentStep > totalStairs){
        return 0;
    }
    
    //if it is equal to totalStairs then return 1.
    if(currentStep === totalStairs){
        return 1;
    }   
    
    //cal the same function recursively with possible steps that can be taken.
    return countClimbingWays(totalStairs, currentStep + 1) + countClimbingWays(totalStairs, currentStep + 2);
 };

 Input:
console.log(countClimbingWays(5));
console.log(countClimbingWays(3));

Output:
8
3


/************************* */
let countClimbingWaysMemoized = (totalStairs, currentStep = 0, waysByStep = []) => {
    //if currentStep is greater than totalStairs then return 0
    if(currentStep > totalStairs){
        return 0;
    }
    
    //if currentStep is eqaul to totalStairs then return 1
    if(currentStep === totalStairs){
        return 1;
    }
    
    //if the value is present for the given step then return it
    if(waysByStep[currentStep] > 0){
        return waysByStep[currentStep];
    }
    
    //compute the value for the given step and save it
    waysByStep[currentStep] = countClimbingWaysMemoized(totalStairs, currentStep + 1, waysByStep) + countClimbingWaysMemoized(totalStairs, currentStep + 2, waysByStep);
 
    return waysByStep[currentStep];
 };
```
