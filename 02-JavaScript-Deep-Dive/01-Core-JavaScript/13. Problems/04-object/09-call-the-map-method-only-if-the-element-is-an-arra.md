# call-the-map-method-only-if-the-element-is-an-arra

```js
/*

const person = {
    first_name: 'John',
    last_name: 'Doe',
    skill_set: ['C++', 'python', 'java',
                'javascript', 'pascal', 'C#'],
    fav_numbers: [10, 19, 17, 62.98, 76, 32.9],
    email: 'john@someplace.com'
}
 
 Output: (2) [Array(6), Array(6)]
      0: (6) ["C++", "python", "java",
              "javascript", "pascal", "C#"]
      1: (6) [10, 19, 17, 62.98, 76, 32.9]

      */

// The object literal personProfile from which we
// need to extract the arrays
const personProfile = {
  first_name: "John",
  last_name: "Doe",
  skill_set: ["C++", "python", "java", "javascript", "pascal", "C#"],
  fav_numbers: [10, 19, 17, 62.98, 76, 32.9],
  email: "john@someplace.com",
};

// Method 1 : Object.values converts the object
// literal into an array of its values
const arrayProperties = Object.values(personProfile)
  .filter(function (propertyValue) {
    //typeof array in javascript is 'object'
    // we can also do (typeof propertyValue) === (typeof []) here
    return typeof propertyValue === "object";
  })
  .map(function (arrayProperty) {
    return arrayProperty;
  });

//output the array containing the required arrays
console.log(arrayProperties);

/****************************************** */
const personDetails = [
  "John",
  8.6,
  ["C++", "python", "java", "javascript", "pascal", "C#"],
  "john@someplace.com",
  [10, 19, 17, 62.98, 76, 32.9],
];

const arrayEntries = personDetails
  .filter(function (entryValue) {
    // The typeof array in javascript is 'object'
    // We can also do (typeof entryValue) === (typeof []) here
    return typeof entryValue === "object";
  })
  .map(function (arrayEntry) {
    return arrayEntry;
  });

// Output the array containing the required arrays
console.log(arrayEntries);
```
