# loop-through-a-plain-object-with-the-objects-as-members

```js
let personProfile = {
  name: "John",
  age: 30,
  address: {
    street: "123 Main St",
    city: "Anytown",
    state: "CA",
    zip: "12345",
  },
};
for (let propertyKey in personProfile) {
  console.log(propertyKey + ": " + personProfile[propertyKey]);
}

/****************************** */

const peopleByKey = {
  prop1: { name: "John", age: 25 },
  prop2: { name: "Sarah", age: 30 },
  prop3: { name: "Tom", age: 20 },
};

const peopleWithIds = Object.keys(peopleByKey).map((entryKey) => {
  const personDetails = peopleByKey[entryKey];
  return { ...personDetails, id: entryKey };
  // Adding an id property to the object
});

console.log(peopleWithIds);

/************************ */
let detailedPerson = {
  name: "John",
  age: 30,
  address: {
    street: "123 Main St",
    city: "Anytown",
    state: "CA",
    zip: "12345",
  },
};
Object.entries(detailedPerson).forEach(([propertyKey, propertyValue]) => {
  console.log(propertyKey + ": " + propertyValue);
});

/*************************************** */
const peopleDirectory = {
  obj1: { name: "John", age: 30 },
  obj2: { name: "Jane", age: 25 },
  obj3: { name: "Bob", age: 40 },
};

Object.values(peopleDirectory).forEach((personRecord) => {
  console.log("name :" + personRecord.name, "age :" + personRecord.age);
});
```
