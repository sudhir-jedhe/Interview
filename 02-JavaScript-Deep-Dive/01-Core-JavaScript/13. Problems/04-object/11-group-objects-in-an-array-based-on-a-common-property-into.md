# group objects in an array based on a common property into an array of arrays

```js
let fruits = [
  {
    fruit_name: "Apple",
    fruit_color: "Red",
  },
  {
    fruit_name: "Pomegranate",
    fruit_color: "Red",
  },
  {
    fruit_name: "Grapes",
    fruit_color: "Green",
  },
  {
    fruit_name: "Kiwi",
    fruit_color: "Green",
  },
];
let redFruits = fruits.filter((fruit) => fruit.fruit_color === "Red");
console.log(redFruits);

// [
//     { fruit_name: 'Apple', fruit_color: 'Red' },
//     { fruit_name: 'Pomegranate', fruit_color: 'Red' }
//   ]

/********************************************************* */

let fruits = [
  {
    fruit_name: "Apple",
    fruit_color: "Red",
  },
  {
    fruit_name: "Pomegranate",
    fruit_color: "Red",
  },
  {
    fruit_name: "Grapes",
    fruit_color: "Green",
  },
  {
    fruit_name: "Kiwi",
    fruit_color: "Green",
  },
];

let groupedFruitsByColor = Object.values(
  fruits.reduce((colorGroups, currentFruit) => {
    colorGroups[currentFruit.fruit_color] =
      colorGroups[currentFruit.fruit_color] ?? [];
    colorGroups[currentFruit.fruit_color].push(currentFruit);
    return colorGroups;
  }, {})
);
console.log(groupedFruitsByColor);

// [
//     [
//       { fruit_name: 'Apple', fruit_color: 'Red' },
//       { fruit_name: 'Pomegranate', fruit_color: 'Red' }
//     ],
//     [
//       { fruit_name: 'Grapes', fruit_color: 'Green' },
//       { fruit_name: 'Kiwi', fruit_color: 'green'}
//     ],
//     ...
// ]

const fruits = [
  {
    fruit_name: "Apple",
    fruit_color: "Red",
  },
  {
    fruit_name: "Pomegranate",
    fruit_color: "Red",
  },
  {
    fruit_name: "Grapes",
    fruit_color: "Green",
  },
  {
    fruit_name: "Kiwi",
    fruit_color: "Green",
  },
];

const groupedByColor = fruits.reduce((colorGroups, currentFruit) => {
  const fruitColor = currentFruit.fruit_color;
  (colorGroups[fruitColor] = colorGroups[fruitColor] || []).push(currentFruit);
  return colorGroups;
}, {});

const groupedFruitLists = Object.values(groupedByColor);
console.log(groupedFruitLists);

/**************************************************** */
const fruits = [
  {
    fruit_name: "Apple",
    fruit_color: "Red",
  },
  {
    fruit_name: "Pomegranate",
    fruit_color: "Red",
  },
  {
    fruit_name: "Grapes",
    fruit_color: "Green",
  },
  {
    fruit_name: "Kiwi",
    fruit_color: "Green",
  },
];

const groupedByColor = {};

for (const currentFruit of fruits) {
  const fruitColor = currentFruit.fruit_color;
  if (!groupedByColor[fruitColor]) {
    groupedByColor[fruitColor] = [currentFruit];
  } else {
    groupedByColor[fruitColor].push(currentFruit);
  }
}

const groupedFruitLists = Object.values(groupedByColor);
console.log(groupedFruitLists);

/**************************************** */
const fruits = [
  {
    fruit_name: "Apple",
    fruit_color: "Red",
  },
  {
    fruit_name: "Pomegranate",
    fruit_color: "Red",
  },
  {
    fruit_name: "Grapes",
    fruit_color: "Green",
  },
  {
    fruit_name: "Kiwi",
    fruit_color: "Green",
  },
];

const groupedByColor = {};

fruits.forEach((currentFruit) => {
  const fruitColor = currentFruit.fruit_color;
  groupedByColor[fruitColor] = groupedByColor[fruitColor] || [];
  groupedByColor[fruitColor].push(currentFruit);
});

const groupedFruitLists = Object.values(groupedByColor);
console.log(groupedFruitLists);
```
