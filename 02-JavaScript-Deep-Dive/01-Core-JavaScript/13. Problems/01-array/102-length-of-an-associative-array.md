# length-of-an-associative-array

```js
// an associative array does not have a length property
// Function to calculate the
// length of an array
getAssociativeArrayLength = function (associativeArray) {
  // A variable to store
  // the size of arrays
  let entryCount = 0;

  // Traversing the array
  for (let propertyKey in associativeArray) {
    // Checking if key is present
    // in arrays or not
    if (associativeArray.hasOwnProperty(propertyKey)) {
      entryCount++;
    }
  }

  // Return the size
  return entryCount;
};

// Driver code
let fruitPrices = { apple: 10, grapes: 20 };
fruitPrices["guava"] = 30;
fruitPrices["banana"] = 40;

// Printing the array
console.log(fruitPrices);

// Printing the size
console.log("size = " + getAssociativeArrayLength(fruitPrices));

// Adding another element to array
fruitPrices["fruits"] = 100;

// Printing the array and size again
console.log(fruitPrices);
console.log("Size = " + getAssociativeArrayLength(fruitPrices));
/*
{ apple: 10, grapes: 20, guava: 30, banana: 40 }
size = 4
{ apple: 10, grapes: 20, guava: 30, banana: 40, fruits: 100 }
Size = 5
*/

/**************************************************** */

let fruitInventory = { apple: 10, grapes: 20 };
fruitInventory["guava"] = 30;
fruitInventory["banana"] = 40;

// Printing the array
// returned by keys() method
console.log(Object.keys(fruitInventory));

// printing the size
console.log("Size = " + Object.keys(fruitInventory).length);

/********************************************** */
let sampleObject = {
  key1: "1",
  key2: "2",
  key3: "3",
};
let objectLength = Object.entries(sampleObject).length;
console.log(objectLength);
```
