# -remove-falsy-values-from-an-array

```js
// Input: [23, 0, “gfg”, false, true, NaN, 12, “hi”, undefined, [], “”]
// Output: [23, “gfg”, true, 12, “hi”, []]
// Input: [“”, 0, false, undefined, NaN, null]
// Output: []

let mixedValues = [23, 0, "gfg", false, true, NaN, 12, "hi", undefined, [], ""];

function removeFalsyValues(values) {
  // newly created array
  let truthyValues = [];

  // Iterate the array using the forEach loop
  values.forEach((currentValue) => {
    // check for the truthy value
    if (currentValue) {
      truthyValues.push(currentValue);
    }
  });
  // return the new array
  return truthyValues;
}
console.log(removeFalsyValues(mixedValues));

/************************************************************** */

let falsyOnlyValues = ["", 0, false, undefined, NaN, null];

function removeFalsyValues(values) {
  // Applying the filter method on the array
  return values.filter((currentValue) => {
    // Checking if the value is truthy
    if (currentValue) {
      return currentValue;
    }
  });
}
console.log(removeFalsyValues(falsyOnlyValues));

/**************************************** */
let mixedValues = [23, 0, "gfg", false, true, NaN, 12, "hi", undefined, [], ""];

function removeFalsyValues(values) {
  // Return the first parameter of the callback function
  return values.filter((currentValue) => currentValue);
}

console.log(removeFalsyValues(mixedValues));

/*****************************************************************/
let mixedValues = [23, 0, "gfg", false, true, NaN, 12, "hi", undefined, [], ""];

function removeFalsyValues(values) {
  return values.reduce((truthyAccumulator, currentValue) => {
    // Check if truthy then return concatenated value truthyAccumulator with currentValue.
    // else return only truthyAccumulator.
    if (currentValue) {
      return [...truthyAccumulator, currentValue];
    } else {
      return truthyAccumulator;
    }
  }, []); // Initialize with an empty array
}

console.log(removeFalsyValues(mixedValues));

/************************************************* */
let mixedValues = [23, 0, "gfg", false, true, NaN, 12, "hi", undefined, [], ""];

function removeFalsyValues(values) {
  // Create a new array
  let truthyValues = [];
  for (let index = 0; index < values.length; index++) {
    if (values[index]) {
      truthyValues.push(values[index]);
    }
  }
  return truthyValues;
}
console.log(removeFalsyValues(mixedValues));
```
