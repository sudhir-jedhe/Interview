# singleOccurence

```js
function findSingleOccurrence(numbers: number[]): number {
    let uniqueValue = numbers[0];
    for (let index = 1; index < numbers.length; index++) {
      uniqueValue ^= numbers[index];
    }
    return uniqueValue;
  }


  function findSingleOccurrence(numbers) {
    // your code here
    let uniqueNumbers = numbers.filter(
      (candidate) => numbers.indexOf(candidate) === numbers.lastIndexOf(candidate)
    );
    return +uniqueNumbers;
  }

  function findSingleOccurrence(numbers) {
    return numbers.reduce((accumulator, currentNumber) => accumulator ^ currentNumber);
  }


  function findSingleOccurrence(numbers) {
    if (!numbers || !numbers.length) {
      return;
    }
    let uniqueValue = numbers[0];
    for (let index = 1; index < numbers.length; index++) {
      uniqueValue ^= numbers[index];
    }
    return uniqueValue;
  }

  
  function findSingleOccurrence(numbers) {
    const frequencyMap = numbers.reduce((counts, currentNumber) => {
      if (!counts[currentNumber]) counts[currentNumber] = 0;
      counts[currentNumber] += 1;
      return counts;
    }, {});
    const [uniqueKey] = Object.entries(frequencyMap).find(
      ([valueKey, occurrenceCount]) => occurrenceCount == 1
    );
    return +uniqueKey;
  }
  

  function findSingleOccurrence(numbers) {
    for (let candidate of numbers) {
      if (numbers.indexOf(candidate) == numbers.lastIndexOf(candidate)) {
        return candidate;
      }
    }
  }


  function findSingleOccurrence(numbers) {
    const seenNumbers = new Set();
    numbers.forEach((currentNumber) => {
      if (seenNumbers.has(currentNumber)) {
        seenNumbers.delete(currentNumber);
      } else {
        seenNumbers.add(currentNumber);
      }
    });
    return seenNumbers.values().next().value;
  }
  const sampleNumbers = [10, 2, 2, 1, 0, 0, 10];
  console.log(findSingleOccurrence(sampleNumbers));



  function findSingleOccurrence(numbers) {
    // your code here
    // use a hashmap for the results;
    const seenCounts = {};
    for (let index = 0; index < numbers.length; index++) {
      if (!seenCounts[numbers[index]]) {
        // save the value in the hashmap
        seenCounts[numbers[index]] = 1;
      } else {
        // clean the hashmap in case of duplications 
        delete seenCounts[numbers[index]];
      }
    }
    // as we cleaned all the duplications return the remain value
    return Number(Object.keys(seenCounts)[0]);
```
