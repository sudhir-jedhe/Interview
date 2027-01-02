# find-the-element-with-k-frequency-in-an-array

```js
Learn how to find the element with k frequency in an array.

Given an array of elements find an element which has occurred K times. If there are no such element then return -1.

Input:
[2, 4, 4, 3, 3, 7, 7, 7, 8] 3
[1, 2, 3, 4, 4] 3
Output:
7
-1


const findElementWithFrequency = (numbers, targetFrequency) => {
    // Store the number counts in an object
    const frequencyMap = numbers.reduce((frequencyAccumulator, currentNumber) => {
        if (!frequencyAccumulator[currentNumber]) {
        frequencyAccumulator[currentNumber] = 1;
        } else {
        frequencyAccumulator[currentNumber]++;
        }

        return frequencyAccumulator;
    }, {});

    // Find the number with targetFrequency count
    for (const [numberKey, frequency] of Object.entries(frequencyMap)) {
        if (frequency === targetFrequency) {
        return numberKey;
        }
    }

    return -1;
};


Input:
console.log(findElementWithFrequency([1, 1, 1, 2, 2, 2, 3, 3, 4], 2));
console.log( findElementWithFrequency([2, 2, 2, 3, 3, 3, 2, 5, 5, 5, 6, 6], 2));

Output:
3
6
```
