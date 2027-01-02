# find index-from-a-json-object-with-value

```js
let technologies = [
  {
    name: "HTML",
    description: "HyperText Markup Language",
  },
  {
    name: "CSS",
    description: "Cascade Style Sheet",
  },
  {
    name: "JS",
    description: "JavaScript",
  },
];
let matchingIndex = -1;
let targetName = "JS";
let matchedTechnology = technologies.find(function (technology, currentIndex) {
  if (technology.name === targetName) {
    matchingIndex = currentIndex;
    return currentIndex;
  }
});

if (matchingIndex == -1) {
  console.log("Data not found!");
} else {
  console.log(matchedTechnology.name, "is at index", matchingIndex);
}

/********************************************* */
let technologies = [
  {
    name: "HTML",
    description: "HyperText Markup Language",
  },
  {
    name: "CSS",
    description: "Cascade Style Sheet",
  },
  {
    name: "JS",
    description: "JavaScript",
  },
];
let matchingIndex = -1;
matchingIndex = technologies.findIndex((technology) => technology.name == "CSS");

if (matchingIndex == -1) {
  console.log("Data not found!");
} else {
  console.log("Index is", matchingIndex);
}
```
