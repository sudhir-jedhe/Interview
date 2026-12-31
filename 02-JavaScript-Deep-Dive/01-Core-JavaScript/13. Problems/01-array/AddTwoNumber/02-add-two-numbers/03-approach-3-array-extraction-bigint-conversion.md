# Approach 3: Array Extraction & BigInt Conversion

### Approach 3: Array Extraction & BigInt Conversion

Converts nodes to an array, joins them into full numeric strings, and evaluates the sum via `BigInt` before rebuilding the list.

> Note: While conceptually simple, this approach fails if list lengths exceed JavaScript engine memory limits for continuous strings, and requires additional traversals.

```javascript
var addTwoNumbersBigInt = function (l1, l2) {
  function convertReverseListNodeToArray(listNode) {
    let returnedArray = [];
    if (listNode.next !== null) {
      returnedArray = returnedArray.concat(
        convertReverseListNodeToArray(listNode.next)
      );
    }
    returnedArray.push(listNode.val);
    return returnedArray;
  }

  const l1Array = convertReverseListNodeToArray(l1);
  const l2Array = convertReverseListNodeToArray(l2);

  const newTotal = BigInt(l1Array.join("")) + BigInt(l2Array.join(""));
  const splitNewTotal = newTotal.toString().split("");

  let returnedListNode = null;
  for (let i = 0; i < splitNewTotal.length; i++) {
    returnedListNode = {
      val: Number(splitNewTotal[i]),
      next: returnedListNode,
    };
  }

  return returnedListNode;
};

```

---

### Supplement: Element-wise Array Summation (No Base-10 Carry)

For problems requiring direct element-wise vector addition between two arrays without base-10 carrying:

```javascript
function sumTwoLists(list1, list2) {
  const maxLength = Math.max(list1.length, list2.length);
  const result = new Array(maxLength).fill(0);

  for (let i = 0; i < maxLength; i++) {
    const val1 = list1[i] ?? 0;
    const val2 = list2[i] ?? 0;
    result[i] = val1 + val2;
  }

  return result;
}

// Example:
// sumTwoLists([2, 4, 3], [5, 6, 4]) => [7, 10, 7]

```
