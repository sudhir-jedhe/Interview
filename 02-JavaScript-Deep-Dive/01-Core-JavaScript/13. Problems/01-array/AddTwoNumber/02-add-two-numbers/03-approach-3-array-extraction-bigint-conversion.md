# Approach 3: Array Extraction & BigInt Conversion

### Approach 3: Array Extraction & BigInt Conversion

Converts nodes to an array, joins them into full numeric strings, and evaluates the sum via `BigInt` before rebuilding the list.

> Note: While conceptually simple, this approach fails if list lengths exceed JavaScript engine memory limits for continuous strings, and requires additional traversals.

```javascript
var addTwoNumbersBigInt = function (firstListHead, secondListHead) {
  function convertReverseListNodeToArray(currentNode) {
    let extractedDigits = [];
    if (currentNode.next !== null) {
      extractedDigits = extractedDigits.concat(
        convertReverseListNodeToArray(currentNode.next)
      );
    }
    extractedDigits.push(currentNode.val);
    return extractedDigits;
  }

  const firstNumberDigits = convertReverseListNodeToArray(firstListHead);
  const secondNumberDigits = convertReverseListNodeToArray(secondListHead);

  const totalSum =
    BigInt(firstNumberDigits.join("")) + BigInt(secondNumberDigits.join(""));
  const sumDigits = totalSum.toString().split("");

  let resultListHead = null;
  for (let digitIndex = 0; digitIndex < sumDigits.length; digitIndex++) {
    resultListHead = {
      val: Number(sumDigits[digitIndex]),
      next: resultListHead,
    };
  }

  return resultListHead;
};

```

---

### Supplement: Element-wise Array Summation (No Base-10 Carry)

For problems requiring direct element-wise vector addition between two arrays without base-10 carrying:

```javascript
function sumTwoLists(firstList, secondList) {
  const maxLength = Math.max(firstList.length, secondList.length);
  const elementWiseSums = new Array(maxLength).fill(0);

  for (let index = 0; index < maxLength; index++) {
    const firstValue = firstList[index] ?? 0;
    const secondValue = secondList[index] ?? 0;
    elementWiseSums[index] = firstValue + secondValue;
  }

  return elementWiseSums;
}

// Example:
// sumTwoLists([2, 4, 3], [5, 6, 4]) => [7, 10, 7]

```
