# compare-two-objects-to-determine-the-first-object-contains-equivalent-property-values-to-the-second-objec

```js
/*

Input: firstObject: { name: "John", age: 23; degree: "CS" }
       secondObject: {age: 23, degree: "CS"}
       
Output: true

Input: firstObject: { name: "John", degree: "CS" }
       secondObject: {name: "Max", age: 23, degree: "CS"}
       
Output: false
*/

// Define the first object
let firstObject = {
  name: "John",
  age: 23,
  degree: "CS",
};

// Define the second object
let secondObject = {
  age: 23,
  degree: "CS",
};

// Define the function containsEquivalentProperties
function containsEquivalentProperties(firstObject, secondObject) {
  // Iterate the secondObject using for..in
  for (const propertyKey in secondObject) {
    // Check if both objects do
    // not have the equal values
    // of same key
    if (firstObject[propertyKey] !== secondObject[propertyKey]) {
      return false;
    }
  }
  return true;
}

// Call the function
console.log(containsEquivalentProperties(firstObject, secondObject));

/*************************** */

// Define the first object
let firstObject = {
  name: "John",
  age: 23,
  degree: "CS",
};

// Define the Second object
let secondObject = {
  age: 23,
  degree: "CS",
};

// Define the function containsEquivalentProperties
function containsEquivalentProperties(firstObject, secondObject) {
  return (
    Object

      // Get all the keys in array
      .keys(secondObject)
      .every(
        (propertyKey) =>
          firstObject.hasOwnProperty(propertyKey) &&
          firstObject[propertyKey] === secondObject[propertyKey]
      )
  );
}

// Call the function
console.log(containsEquivalentProperties(firstObject, secondObject));

/******************************************** */

function areObjectsEqual(firstObject, secondObject) {
  const serializedFirstObject = JSON.stringify(firstObject);
  const serializedSecondObject = JSON.stringify(secondObject);
  return serializedFirstObject === serializedSecondObject;
}

let firstObject = {
  name: "John",
  age: 23,
  degree: "CS",
};

let secondObject = {
  name: "John",
  age: 23,
  degree: "CS",
};

console.log(areObjectsEqual(firstObject, secondObject));

/**************************************** */

function areObjectsEqual(firstObject, secondObject) {
  const firstObjectKeys = Object.keys(firstObject);
  const secondObjectKeys = Object.keys(secondObject);

  if (firstObjectKeys.length !== secondObjectKeys.length) {
    return false;
  }

  for (const propertyKey of firstObjectKeys) {
    if (firstObject[propertyKey] !== secondObject[propertyKey]) {
      return false;
    }
  }

  return true;
}

let firstObject = {
  name: "John",
  age: 23,
  degree: "CS",
};

let secondObject = {
  name: "John",
  age: 23,
  degree: "CS",
};

console.log(areObjectsEqual(firstObject, secondObject));

/********************************************** */
function areObjectsEqual(firstObject, secondObject) {
  const firstObjectEntries = Object.entries(firstObject);
  const secondObjectEntries = Object.entries(secondObject);

  if (firstObjectEntries.length !== secondObjectEntries.length) {
    return false;
  }

  for (const [propertyKey, propertyValue] of firstObjectEntries) {
    if (
      !secondObject.hasOwnProperty(propertyKey) ||
      secondObject[propertyKey] !== propertyValue
    ) {
      return false;
    }
  }

  return true;
}

let firstObject = {
  name: "John",
  age: 23,
  degree: "CS",
};

let secondObject = {
  name: "John",
  age: 23,
  degree: "CS",
};

console.log(areObjectsEqual(firstObject, secondObject));
```
