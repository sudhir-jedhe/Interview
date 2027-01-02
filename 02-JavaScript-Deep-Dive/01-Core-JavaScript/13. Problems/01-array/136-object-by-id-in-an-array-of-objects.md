# object-by-id-in-an-array-of-objects

```js
// This is our array of Objects
let records = [
  { id: 1, name: "a" },
  { id: 2, name: "b" },
  { id: 3, name: "c" },
  { id: 4, name: "d" },
  { id: 5, name: "e" },
  { id: 6, name: "f" },
];

let targetId = 1;
let targetProperty = "name";

// Using Array.filter( ) method
// we are iterating through each
// items in the array and checking
// which item's id value is equal
// to the id we want

let matchingRecords = records.filter((record) => {
  return record.id == targetId;
});

// After using filter method we got
// an array of object. Now take its
// first element and use its
// 'targetProperty' key
let propertyValue = matchingRecords[0][targetProperty];

// Printing the property we want
console.log(propertyValue);

/****************************************** */

// This is our array of Objects
let records = [
  { id: 1, name: "a" },
  { id: 2, name: "b" },
  { id: 3, name: "c" },
  { id: 4, name: "d" },
  { id: 5, name: "e" },
  { id: 6, name: "f" },
];

let targetId = 2;
let targetProperty = "name";

// Using Array.find( ) we are searching
// in which object our searching id present

let matchingRecord = records.find((record) => {
  return record.id == targetId;
});

// Now print the property which you want
// from the object matchingRecord
// console.log(matchingRecord[targetProperty])
console.log(matchingRecord[targetProperty]);

/************************************** */
// This is our array of objects
let records = [
  { id: 1, name: "a" },
  { id: 2, name: "b" },
  { id: 3, name: "c" },
  { id: 4, name: "d" },
  { id: 5, name: "e" },
  { id: 6, name: "f" },
];

let targetId = 2;
let targetProperty = "name";

// Iterating over the array using for
// loop and searching in which object
// the id present
// After getting the object we print the
// property we wanted from the object

for (let recordIndex = 0; recordIndex < records.length; recordIndex++) {
  if (records[recordIndex].id == targetId) {
    console.log(records[recordIndex][targetProperty]);
  }
}
```
