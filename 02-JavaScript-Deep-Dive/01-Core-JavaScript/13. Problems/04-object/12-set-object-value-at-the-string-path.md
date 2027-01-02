# set-object-value-at-the-string-path

```js
const targetObject = { a: [{ b: { c: 3 } }] };

setValueAtPath(targetObject, "a[0].b.c", 4);
console.log(targetObject.a[0].b.c);
// 4

setValueAtPath(targetObject, ["x", "0", "y", "z"], 5);
console.log(targetObject.x[0].y.z);
// 5

const setNestedValue = (currentTarget, pathSegments, newValue) => {
  // get the current and the remaining keys from the path
  let [currentKey, ...remainingKeys] = pathSegments;

  // if there are more keys
  // add the value as an object or array
  // depending upon the typeof key
  if (remainingKeys.length > 0) {
    // if there is no key present
    // create a new one
    if (!currentTarget[currentKey]) {
      // if the key is numeric
      // add an array
      // else add an object
      const isNextKeyArrayIndex = `${+remainingKeys[0]}` === remainingKeys[0];
      currentTarget[currentKey] = isNextKeyArrayIndex ? [] : {};
    }

    // recurisvely update the remaining path
    // if the last path is not of object type
    // but key is then
    // create an object or array based on the key
    // and update the value
    if (typeof currentTarget[currentKey] !== "object") {
      // determine if the key is string or numeric
      const isNextKeyArrayIndex = `${+remainingKeys[0]}` === remainingKeys[0];
      currentTarget[currentKey] = setNestedValue(
        isNextKeyArrayIndex ? [] : {},
        remainingKeys,
        newValue
      );
    }
    // else directly update value
    else {
      currentTarget[currentKey] = setNestedValue(
        currentTarget[currentKey],
        remainingKeys,
        newValue
      );
    }
  }
  // else directly assing the value to the key
  else {
    currentTarget[currentKey] = newValue;
  }

  // return the updated currentTarget
  return currentTarget;
};

const setValueAtPath = (targetObject, propertyPath, newValue) => {
  let pathSegments = propertyPath;

  // if path is of string type
  // replace the special characters
  // and split the string on . to get the path keys array
  if (typeof propertyPath === "string") {
    pathSegments = propertyPath.replace("[", ".").replace("]", "").split(".");
  }

  // use the setNestedValue helper function to update
  setNestedValue(targetObject, pathSegments, newValue);
};


Input:
const baseNestedObject = {
  a: {
    b: {
      c: [1, 2, 3]
    },
    d: {
      a: "hello"
    }
  }
};

// If it is string then filter all the special characters like [, ] and split the string on . to get all the path keys in an array.

// Then using a helper function we can assign the value to the provided path.

// Get only the first key from the path array and aggregate the rest of the keys.
// If there are no more keys left to update, assign the value to the current key.
// Else recursively call the same function with the current value for the next path.
// While moving to the next path, check the type of key, if it is numeric the value should be an array thus pass array, else if it is a string pass the object.

const sampleObject1 = JSON.parse(JSON.stringify(baseNestedObject));
setValueAtPath(sampleObject1, 'a.b.c', 'learnersbucket');
console.log(sampleObject1.a.b.c);

const sampleObject2 = JSON.parse(JSON.stringify(baseNestedObject));
setValueAtPath(sampleObject2, 'a.b.c.0', 'learnersbucket');
console.log(sampleObject2.a.b.c[0]);

const sampleObject3 = JSON.parse(JSON.stringify(baseNestedObject));
setValueAtPath(sampleObject3, 'a.b.c[1]', 'learnersbucket');
console.log(sampleObject3.a.b.c[1]);

const sampleObject4 = JSON.parse(JSON.stringify(baseNestedObject));
setValueAtPath(sampleObject4, ['a', 'b', 'c', '2'], 'learnersbucket');
console.log(sampleObject4.a.b.c[2]);

const sampleObject5 = JSON.parse(JSON.stringify(baseNestedObject));
setValueAtPath(sampleObject5, 'a.b.c[3]', 'learnersbucket');
console.log(sampleObject5.a.b.c[3])

const sampleObject6 = JSON.parse(JSON.stringify(baseNestedObject));
setValueAtPath(sampleObject6, 'a.c.d[0]', 'learnersbucket');
// valid digits treated as array elements
console.log(sampleObject6.a.c.d[0]);

const sampleObject7 = JSON.parse(JSON.stringify(baseNestedObject));
setValueAtPath(sampleObject7, 'a.d.01', 'learnersbucket');
// invalid digits treated as property string
console.log(sampleObject7.a.d['01']);

const nestedObject = { 'a': [{ 'b': { 'c': 3 } }] };
setValueAtPath(nestedObject, 'a[0].b.c', 4);
console.log(nestedObject.a[0].b.c);

setValueAtPath(nestedObject, ['x', '0', 'y', 'z'], 5);
console.log(nestedObject.x[0].y.z);

Output:
"learnersbucket"
"learnersbucket"
"learnersbucket"
"learnersbucket"
"learnersbucket"
"learnersbucket"
"learnersbucket"
4
5



const setValueAtPath = (targetObject, propertyPath, newValue) => {
  if (Object(targetObject) !== targetObject) return targetObject; // When targetObject is not an object
  if (!Array.isArray(propertyPath)) propertyPath = propertyPath.toString().match(/(^. (\))+/g) || ();
  propertyPath.slice(0,-1).reduce((currentObject, currentKey, keyIndex) =>
    Object(currentObject[currentKey]) === currentObject[currentKey] // Does the key exist and is an object?
      ? currentObject[currentKey]
      : (currentObject[currentKey] = Math.abs(propertyPath[keyIndex + 1]) >> 0 === +propertyPath[keyIndex + 1] ? [] : {}), targetObject)[propertyPath[propertyPath.length - 1]] = newValue;
  return targetObject;
};


const emptyObject = {};

setValueAtPath(emptyObject, 'a.b.c', 123);

console.log(emptyObject); // { a: { b: { c: 123 } } }
```
