# find-second-most-repeated-word-in-a-sequence

```js
function findSecondMostFrequentElement(elements) {
  let frequencyMap = new Map();

  // Counting frequency of each element
  for (let index = 0; index < elements.length; index++) {
    if (frequencyMap.has(elements[index])) {
      frequencyMap.set(elements[index], frequencyMap.get(elements[index]) + 1);
    } else {
      frequencyMap.set(elements[index], 1);
    }
  }
  let maxFrequency = Number.MIN_SAFE_INTEGER;
  let frequencies = [];

  // Finding the maximum frequency
  for (let [element, frequency] of frequencyMap) {
    if (frequency > maxFrequency) {
      maxFrequency = frequency;
    }
  }

  for (let [element, frequency] of frequencyMap) {
    if (frequency !== maxFrequency) {
      frequencies.push(frequency);
    }
  }
  frequencies.sort((firstFreq, secondFreq) => firstFreq - secondFreq);

  // Returning the second most frequent element
  for (let [element, frequency] of frequencyMap) {
    if (frequency === frequencies[frequencies.length - 1]) {
      return element;
    }
  }

  return "-1";
}

let sampleElements = ["1", "2", "3", "1", "1", "2"];
let secondMostFrequent = findSecondMostFrequentElement(sampleElements);
console.log(secondMostFrequent);

/************************************************************** */

// Function to find the second most repeated word
function findSecondMostRepeatedWordInArray(words) {
  // Store all the words with their occurrences
  let occurrences = new Map();
  for (let index = 0; index < words.length; index++) {
    if (occurrences.has(words[index])) {
      occurrences.set(words[index], occurrences.get(words[index]) + 1);
    } else {
      occurrences.set(words[index], 1);
    }
  }

  // Find the second largest occurrence
  let highestOccurrence = Number.MIN_VALUE,
    secondHighestOccurrence = Number.MIN_VALUE;
  for (let [word, count] of occurrences) {
    if (count > highestOccurrence) {
      secondHighestOccurrence = highestOccurrence;
      highestOccurrence = count;
    } else if (count > secondHighestOccurrence && count !== highestOccurrence) {
      secondHighestOccurrence = count;
    }
  }

  // Return the word with
  // an occurrence equal to secondHighestOccurrence
  for (let [word, count] of occurrences) {
    if (count === secondHighestOccurrence) {
      return word;
    }
  }
}

// Driver program
let wordsArray = ["a", "b", "c", "a", "a", "b"];
console.log(findSecondMostRepeatedWordInArray(wordsArray));

Input: {
  "1", "2", "1", "1", "2", "3";
}
Output: "2";

Input: {
  "a", "b", "c", "a", "a", "b";
}
Output: "b";
```
