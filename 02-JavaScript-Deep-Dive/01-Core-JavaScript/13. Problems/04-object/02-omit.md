# omit

```js
function omit(sourceObject, keysToOmit) {
  const filteredObject = {};

  for (const propertyKey in sourceObject) {
    if (!keysToOmit.includes(propertyKey)) {
      filteredObject[propertyKey] = sourceObject[propertyKey];
    }
  }

  return filteredObject;
}

const crewMember = {
  name: "Will Riker",
  rank: "Commander",
  age: 29,
};

const filteredCrewMember = omit(crewMember, ["rank", "age"]);

console.log(filteredCrewMember); // { name: 'Will Riker' }
```
