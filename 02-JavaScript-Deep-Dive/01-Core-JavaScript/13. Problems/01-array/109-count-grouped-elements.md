# count-grouped-elements

```js
// Count the occurrences of each value in an array
// You can use Array.prototype.reduce() to create an object with the unique values of an array as keys and their frequencies as the values. Use the nullish coalescing operator (??) to initialize the value of each key to 0 if it doesn't exist and increment it by 1 every time the same value is encountered.

const countValueFrequencies = values =>
  values.reduce((frequencyMap, currentValue) => {
    frequencyMap[currentValue] = (frequencyMap[currentValue] ?? 0) + 1;
    return frequencyMap;
  }, {});

countValueFrequencies(['a', 'b', 'a', 'c', 'a', 'a', 'b']);
// { a: 4, b: 2, c: 1 }
countValueFrequencies([...'ball']);
// { b: 1, a: 1, l: 2 }
// Group the elements of an array based on a function
// You can also group the elements of an array based on a given function and return the count of elements in each group. This can be useful when you want to group elements based on a specific property or a function.

// To do so, you can use Array.prototype.map() to map the values of an array to a function or property name, and then use Array.prototype.reduce() to create an object, where the keys are produced from the mapped results.

const countGroupedBy = (items, grouper) =>
  items
    .map(typeof grouper === 'function' ? grouper : currentItem => currentItem[grouper])
    .reduce((groupCounts, groupKey) => {
      groupCounts[groupKey] = (groupCounts[groupKey] || 0) + 1;
      return groupCounts;
    }, {});

countGroupedBy([6.1, 4.2, 6.3], Math.floor);
// {4: 1, 6: 2}
countGroupedBy(['one', 'two', 'three'], 'length');
// {3: 2, 5: 1}
countGroupedBy([{ count: 5 }, { count: 10 }, { count: 5 }], item => item.count);
// {5: 2, 10: 1}
```
