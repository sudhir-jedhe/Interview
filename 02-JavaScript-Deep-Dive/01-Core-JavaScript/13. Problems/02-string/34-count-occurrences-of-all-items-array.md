# Count occurrences of all items array

```js
let items = [
    'geeks', 2, 'geeks', 2, 'Javascript', 4,
    'Javascript', 5, 'for', 6, 'Javascript', 1,
    'for', 5, 7, 8, 'for'
];
 
const itemCounts = {};
 
items.forEach((currentItem) => {
    if (itemCounts[currentItem]) {
        itemCounts[currentItem] += 1;
    } else {
        itemCounts[currentItem] = 1;
    }
});
 
console.log(itemCounts)

/************************************* */

const items = [
    'geeks', 2, 'geeks', 2, 'Javascript', 4,
    'Javascript', 5, 'for', 6, 'Javascript', 1,
    'for', 5, 7, 8, 'for'
];
 
let occurrenceCounts = items.reduce(function (countsMap, currentItem) {
    return (
        countsMap[currentItem] ? ++countsMap[currentItem] : (countsMap[currentItem] = 1),
        countsMap
    );
}, {});
 
console.log(occurrenceCounts);

/****************************************** */



const items = [
    'geeks', 2, 'geeks', 2, 'Javascript', 4,
    'Javascript', 5, 'for', 6, 'Javascript', 1,
    'for', 5, 7, 8, 'for'
];
 
const countTargetItem = (itemsList, targetItem) => {
    return itemsList.filter((currentItem) => currentItem == targetItem).length;
};
 
console.log(countTargetItem(items, 'geeks'))

/*************************** */
const items = [
    'geeks', 2, 'geeks', 2, 'Javascript', 4,
    'Javascript', 5, 'for', 6, 'Javascript', 1,
    'for', 5, 7, 8, 'for'
];
 
const occurrenceCounts = {};
 
for (let currentItem of items) {
    if (occurrenceCounts[currentItem]) {
        occurrenceCounts[currentItem] += 1;
    } else {
        occurrenceCounts[currentItem] = 1;
    }
}
 
console.log(occurrenceCounts);
```
