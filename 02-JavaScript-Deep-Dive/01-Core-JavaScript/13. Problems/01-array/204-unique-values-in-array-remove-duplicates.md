# unique-values-in-array-remove-duplicates

```js
Get all unique values in a JavaScript array & remove duplicates

Removing duplicates from an array in JavaScript can be done in a variety of ways, such as using Array.prototype.reduce(), Array.prototype.filter() or even a simple for loop. But there's a much simpler way to do it, using the built-in Set object.

Get all unique values in an array
A Set cannot contain duplicate values and can be easily initialized from the values of an array. Then, as it is iterable in itself, we can use the spread operator (...) to convert it back to an array of just the unique values.

const uniqueElements = items => [...new Set(items)];

uniqueElements([1, 2, 2, 3, 4, 4, 5]); // [1, 2, 3, 4, 5]
Check if an array contains duplicates
Set doesn't have a length property, but it does have a size property, instead. We can use this to check if an array contains duplicates.

const hasDuplicates = items => items.length !== new Set(items).size;

hasDuplicates([1, 2, 2, 3, 4, 4, 5]); // true
hasDuplicates([1, 2, 3, 4, 5]); // false
Inverting the condition, we can check if all the values of an array are distinct.

const allDistinct = items => items.length === new Set(items).size;

allDistinct([1, 2, 2, 3, 4, 4, 5]); // false
allDistinct([1, 2, 3, 4, 5]); // true
Remove array values that appear more than once
If we want to keep only values that are not duplicated, we can use the Array.prototype.filter() method. Elements that appear more than once have to appear in at least two different indexes, so we can use Array.prototype.indexOf() and Array.prototype.lastIndexOf() to check for this. If we expect the array to have many duplicate values, creating a Set from it first may improve performance.

const removeNonUnique = items =>
  [...new Set(items)].filter(item => items.indexOf(item) === items.lastIndexOf(item));

removeNonUnique([1, 2, 2, 3, 4, 4, 5]); // [1, 3, 5]
We can also do the opposite, and remove all values that appear only once. In this case the two indices have to be the same. Notice that using a Set for this operation will drop duplicates from the result.

const removeUnique = items =>
  [...new Set(items)].filter(item => items.indexOf(item) !== items.lastIndexOf(item));

removeUnique([1, 2, 2, 3, 4, 4, 5]); // [2, 4]
Using a function to find duplicates
More complex data, such as objects, can't be compared using equality comparison, so we need to use a function to check for duplicates. Set objects are not much use here, so we can use Array.prototype.reduce() and Array.prototype.some() to manually populate a new array with only the unique values. Using array methods, we can also check if an array contains duplicates, or remove all values that appear more than once.

const uniqueElementsBy = (items, comparator) =>
  items.reduce((uniqueItems, currentItem) => {
    if (!uniqueItems.some(existingItem => comparator(currentItem, existingItem))) uniqueItems.push(currentItem);
    return uniqueItems;
  }, []);

const hasDuplicatesBy = (items, keyMapper) =>
  items.length !== new Set(items.map(keyMapper)).size;

const removeNonUniqueBy = (items, comparator) =>
  items.filter((currentItem, currentIndex) => items.every((otherItem, otherIndex) => (currentIndex === otherIndex) === comparator(currentItem, otherItem, currentIndex, otherIndex)));

const records = [
  { id: 0, value: 'a' },
  { id: 1, value: 'b' },
  { id: 2, value: 'c' },
  { id: 1, value: 'd' },
  { id: 0, value: 'e' }
];
const idComparator = (firstRecord, secondRecord) => firstRecord.id == secondRecord.id;
const extractId = record => record.id;

uniqueElementsBy(records, idComparator);
// [ { id: 0, value: 'a' }, { id: 1, value: 'b' }, { id: 2, value: 'c' } ]
hasDuplicatesBy(records, extractId); // true
removeNonUniqueBy(records, idComparator);  // [ { id: 2, value: 'c' } ]
```
