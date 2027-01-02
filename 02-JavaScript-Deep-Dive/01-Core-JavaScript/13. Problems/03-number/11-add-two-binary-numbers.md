# add two binary numbers

```js
const addBinaryNumbers = (firstBinary, secondBinary) => {
  let binarySum = ""; //To store the final result
  let carry = 0; // To track the carry
  let firstBitIndex = firstBinary.length - 1;
  let secondBitIndex = secondBinary.length - 1;

  //Loop through both number while one of them has value
  while (firstBitIndex >= 0 || secondBitIndex >= 0) {
    const firstBit = firstBinary[firstBitIndex] || 0; // if value is present then use value else use 0
    const secondBit = secondBinary[secondBitIndex] || 0; // if value is present then use value else use 0

    //Add the digits and carry
    let bitSum = Number(firstBit) + Number(secondBit) + carry;

    //if sum is greater than 1
    if (bitSum > 1) {
      //Store the sum and carry
      bitSum = bitSum % 2;
      carry = 1;
    } else {
      //Else carry is zero
      carry = 0;
    }

    //store the result
    binarySum = bitSum + binarySum;

    firstBitIndex--;
    secondBitIndex--;
  }

  //If carry still has value then append it to the result
  if (carry) {
    binarySum = carry + binarySum;
  }

  return binarySum;
};


   Input:
console.log(addBinaryNumbers("1010", "1011"));

Output:
10101
```
