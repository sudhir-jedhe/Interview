# prime-number

```js
Prime Number: A number that is divisble by only 1 and itself.

Input:
1
2
3
4
31
37

Output:
false
true
true
false
true
false


let isPrimeNumber = (candidateNumber) => {
    //if candidateNumber is less than 2 return false
    if(candidateNumber < 2){
      return false;
    }
    
    //check if candidateNumber is divisible by number less than its square root
    for(let divisor = 2; divisor <= Math.sqrt(candidateNumber); divisor++) {
  
       //if it is divisible then return false
       if(candidateNumber % divisor == 0){
          return false;
       }
    }
  
    //Else return true
    return true;
  }


  let isPrimeRecursive = (candidateNumber, divisor = 2) => {
    //Check if number is less than or equal 2  
    if(candidateNumber <= 2){
        //if number is equal to 2 then return true
        return (candidateNumber == 2 )? true : false;
     }
     
     //if number is divisible by any number then return false
     if( candidateNumber % divisor == 0){
        return false;
     }
     
     //if divisor squared is greater than the given number this returns true
     // it is same as divisor > Math.sqrt(candidateNumber)
     if( divisor * divisor > candidateNumber ){
        return true;
      }
    
    //call the same function with incremented value of divisor  
    return isPrimeRecursive(candidateNumber, divisor+1);
  }


  function checkPrimeOptimized(candidateNumber) {
   if(candidateNumber === 1) return false;
   const maxDivisor = Math.round(Math.sqrt(candidateNumber));
   
   for(let divisor=2; divisor<=maxDivisor; divisor++){
     if(candidateNumber % divisor === 0) return false;
   }
   return true;
 }

 
 function isPrimeCompact(candidateNumber) {
   // your code here
   for(let divisor = 2; divisor <= Math.sqrt(candidateNumber); divisor++) if(candidateNumber%divisor === 0) return false;
   return candidateNumber === 1 ? false : true;
 }
```
