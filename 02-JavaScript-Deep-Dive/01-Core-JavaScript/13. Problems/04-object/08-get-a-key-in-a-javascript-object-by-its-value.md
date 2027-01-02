# get-a-key-in-a-javascript-object-by-its-value

```js
function getKeyByValue(targetObject, targetValue) {
  for (let propertyKey in targetObject) {
    if (targetObject.hasOwnProperty(propertyKey)) {
      if (targetObject[propertyKey] === targetValue) return propertyKey;
    }
  }
}

const sampleObject = {
  key1: "Geeks",
  key2: 100,
  key3: "Javascript",
};

const matchingKey = getKeyByValue(sampleObject, 100);

console.log(matchingKey);

/*************************************************************** */

function getKeyByValue(targetObject, targetValue) {
  return Object.keys(targetObject).find(
    (propertyKey) => targetObject[propertyKey] === targetValue
  );
}

const sampleObject = {
  key1: "Geeks",
  key2: 100,
  key3: "Javascript",
};

const matchingKey = getKeyByValue(sampleObject, "Geeks");
console.log(matchingKey);

/*********************************************************************** */
function getKeyByValue(targetObject, targetValue) {
  return Object.keys(targetObject).filter(
    (propertyKey) => targetObject[propertyKey] === targetValue
  );
}

const sampleObject = {
  key1: "Geeks",
  key2: 100,
  key3: "Javascript",
};

const matchingKeys = getKeyByValue(sampleObject, "Geeks");
console.log(matchingKeys);

/************************************************************ */
function getKeyByValue(targetObject, targetValue) {
  return Object.entries(targetObject).reduce(
    (matchedKeys, [propertyKey, propertyValue]) => {
      if (propertyValue === targetValue) {
        matchedKeys.push(propertyKey);
      }
      return matchedKeys;
    },
    []
  );
}

const sampleObject = {
  key1: "Geeks",
  key2: 100,
  key3: "Javascript",
};

const matchingKeys = getKeyByValue(sampleObject, "Geeks");
console.log(matchingKeys);
```
