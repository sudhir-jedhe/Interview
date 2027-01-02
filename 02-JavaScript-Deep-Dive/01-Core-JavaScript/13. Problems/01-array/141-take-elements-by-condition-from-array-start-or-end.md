# take-elements-by-condition-from-array-start-or-end

```js
Get elements from the start or end of a JavaScript array by condition

We've previously covered how to get the first or last n elements of a JavaScript array. This time, we'll be looking at how to get elements from the start or end of an array based on a given condition.

Get elements from the start of the array while condition is met
Modern JavaScript is full of useful array methods, which help us avoid writing for...of loops, which I personally find to be a bit old-fashioned. At the core of the problem we want to solve is a very simple task - find the index of the first element in the array that doesn't meet the condition. This is exactly what Array.prototype.findIndex() is for.

Having found the index, we can use Array.prototype.slice() to get the elements from the start of the array up to that index. There's a small caveat, though. Array.prototype.findIndex() returns -1 if no element in the array meets the condition. This means that we need to check for that value and return the entire array if that's the case.

const takeWhile = (elements, predicate) => {
  const firstFailingIndex = elements.findIndex(element => !predicate(element));
  return firstFailingIndex === -1 ? elements : elements.slice(0, firstFailingIndex);
};

takeWhile([1, 2, 3, 4], number => number < 0); // []
takeWhile([1, 2, 3, 4], number => number < 3); // [1, 2]
takeWhile([1, 2, 3, 4], number => number < 5); // [1, 2, 3, 4]
Get elements from the end of the array while condition is met
Getting elements from the end of the array is pretty similar. To find the index, we'll have to use Array.prototype.findLastIndex(). Additionally, we have to add 1 to the index, to account for the behavior of Array.prototype.slice().

const takeRightWhile = (elements, predicate) => {
  const lastFailingIndex = elements.findLastIndex(element => !predicate(element));
  return lastFailingIndex === -1 ? elements : elements.slice(lastFailingIndex + 1);
};

takeRightWhile([1, 2, 3, 4], number => number > 5); // []
takeRightWhile([1, 2, 3, 4], number => number > 2); // [3, 4]
takeRightWhile([1, 2, 3, 4], number => number > 0); // [1, 2, 3, 4]
```
