# find-square-of-a-number-without-using-and-pow

```js
const calculateSquare = (number) => {
  if (number < 0) return number;

  let squareSum = number;
  for (let additionStep = 1; additionStep < number; additionStep++) {
    squareSum += number;
  }

  return squareSum;
};


function calculateSquare(number){
    if number === 0 return 0;
    if number is even 
       return 4*calculateSquare(number/2) 
    if number is odd
       return 4*calculateSquare(floor(number/2)) + 4*floor(number/2) + 1 
  }
  
  Examples:
  calculateSquare(6) = 4*calculateSquare(3)
  calculateSquare(3) = 4*(calculateSquare(1)) + 4*1 + 1 = 9
  calculateSquare(7) = 4*calculateSquare(3) + 4*3 + 1 = 4*9 + 4*3 + 1 = 49

  const calculateSquareBitwise = (number) => { 
  
    // Base case 
    if (number == 0)  return 0; 
  
    // Handle negative number 
    if (number < 0)  number = -number; 
  
    // Get floor(number/2) using 
    // right shift 
    let halfNumber = number >> 1; 
  
    // If number is odd  
    if (number % 2 != 0){
      return ((calculateSquareBitwise(halfNumber) << 2) + (halfNumber << 2) + 1);
    }
    else { 
      // If number is even 
      return (calculateSquareBitwise(halfNumber) << 2);
    }
  }
```
