# camelise-object

```js
export const camelise = (sourceValue) => {
  if (typeof sourceValue !== "object" || sourceValue === null) {
    return sourceValue;
  }
  if (Array.isArray(sourceValue)) {
    return sourceValue.map(camelise);
  }
  return Object.keys(sourceValue).reduce((camelisedObject, propertyKey) => {
    const camelCaseKey = propertyKey.replace(
      /_([a-z])/g,
      (matchedSegment, capturedLetter) => capturedLetter.toUpperCase()
    );
    const camelisedValue = camelise(sourceValue[propertyKey]);
    camelisedObject[camelCaseKey] = camelisedValue;
    return camelisedObject;
  }, {});
};

test("Camelise an object with one key", () => {
  const snakeCaseObject = { foo_bar: 42 };
  const expectedOutput = { fooBar: 42 };
  expect(camelise(snakeCaseObject)).toEqual(expectedOutput);
});

/************************** */

export const camelise = (sourceObject) => {
  const camelisedObject = {};
  const propertyKeys = Object.keys(sourceObject);

  for (let keyIndex = 0; keyIndex < propertyKeys.length; keyIndex++) {
    const propertyKey = propertyKeys[keyIndex];
    const propertyValue = sourceObject[propertyKey];

    if (Array.isArray(propertyValue)) {
      camelisedObject[toCamelCase(propertyKey)] = propertyValue.map(
        (arrayItem) => {
          if (typeof arrayItem === "object" && arrayItem !== null) {
            return camelise(arrayItem);
          } else {
            return arrayItem;
          }
        }
      );
    } else if (typeof propertyValue === "object" && propertyValue !== null) {
      camelisedObject[toCamelCase(propertyKey)] = camelise(propertyValue);
    } else {
      camelisedObject[toCamelCase(propertyKey)] = propertyValue;
    }
  }

  return camelisedObject;
};

function toCamelCase(snakeCaseKey) {
  return snakeCaseKey.replace(
    /_([a-z])/g,
    (matchedSegment, capturedLetter) => capturedLetter.toUpperCase()
  );
}
```
