# binary-representation-of-next-numbe

```js
function getNextBinaryString(binaryString) {
  let bitIndex = binaryString.length - 1;

  while (bitIndex >= 0) {
    if (binaryString[bitIndex] === "0") {
      binaryString =
        binaryString.substring(0, bitIndex) +
        "1" +
        binaryString.substring(bitIndex + 1);
      break;
    } else {
      binaryString =
        binaryString.substring(0, bitIndex) +
        "0" +
        binaryString.substring(bitIndex + 1);
    }
    bitIndex--;
  }

  if (bitIndex < 0) {
    binaryString = "1" + binaryString;
  }

  return binaryString;
}

// Driver program to test above
const firstBinaryInput = "1101";
console.log(
  "Binary representation of next number = " +
    getNextBinaryString(firstBinaryInput)
);

/****************************************** */

// JavaScript Code for the above approach
function getNextBinaryViaDecimal(binaryString) {
  // Convert binary string to integer
  const decimalValue = parseInt(binaryString, 2);

  // Increment integer by 1
  const nextDecimalValue = decimalValue + 1;

  // Convert integer back to binary string
  let nextBinaryString = nextDecimalValue.toString(2);

  // Remove leading zeros
  nextBinaryString = nextBinaryString.replace(/^0+/, "");

  return nextBinaryString;
}

// Driver code
const secondBinaryInput = "110011";
console.log(
  "Binary representation of next number =",
  getNextBinaryViaDecimal(secondBinaryInput)
);
```
