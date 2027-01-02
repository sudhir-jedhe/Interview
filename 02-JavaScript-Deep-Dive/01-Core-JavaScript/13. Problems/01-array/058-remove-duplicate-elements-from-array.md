# remove-duplicate-elements-from-array

```js
let fruits = ["apple", "mango", "apple", "orange", "mango", "mango"];

function removeDuplicates(items) {
  return items.filter((item, index) => items.indexOf(item) === index);
}
console.log(removeDuplicates(fruits));

/*********************************** */

function removeDuplicates(items) {
  return [...new Set(items)];
}

/********************************** */

let fruits = ["apple", "mango", "apple", "orange", "mango", "mango"];

function removeDuplicates(items) {
  let uniqueItems = [];
  items.forEach((element) => {
    if (!uniqueItems.includes(element)) {
      uniqueItems.push(element);
    }
  });
  return uniqueItems;
}
console.log(removeDuplicates(fruits));

/************************** */
let fruits = ["apple", "mango", "apple", "orange", "mango", "mango"];

function removeDuplicates(items) {
  let uniqueItems = items.reduce(function (uniqueAccumulator, currentItem) {
    if (!uniqueAccumulator.includes(currentItem)) uniqueAccumulator.push(currentItem);
    return uniqueAccumulator;
  }, []);
  return uniqueItems;
}
console.log(removeDuplicates(fruits));

/***************************************************** */
```
