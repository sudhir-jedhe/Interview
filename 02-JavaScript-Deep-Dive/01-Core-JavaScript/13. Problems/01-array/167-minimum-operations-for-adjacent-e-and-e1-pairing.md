# minimum-operations-for-adjacent-e-and-e1-pairing

```js
// Input: N = 2, arr[] = {3, 0, 2, 1}
// Output: 1
// Explanation: Swap values 0 and 2, after that new array will be {3, 2, 0, 1} where 0 is adjacent to 1 and 2 is adjacent to 3.

// Input: N = 3, arr[] = {1, 0, 3, 2, 4, 5}
// Output: 0
// Explanations: Clearly all even number E is adjacent to E+1.

// Custom class to represent pairs
class Pair {
  constructor(first, second) {
    this.first = first;
    this.second = second;
  }

  hashCode() {
    return JSON.stringify([this.first, this.second]);
  }

  equals(otherPair) {
    if (this === otherPair) return true;
    if (
      otherPair == null ||
      typeof otherPair !== "object" ||
      otherPair.constructor !== Pair
    )
      return false;
    return this.first === otherPair.first && this.second === otherPair.second;
  }
}

// Initialize DSU
function initializeSet(pairNode, parentMap) {
  parentMap.set(pairNode, pairNode);
}

// Find the parent of each component
function findRootPair(pairNode, parentMap) {
  if (parentMap.get(pairNode).equals(pairNode)) return pairNode;
  return findRootPair(parentMap.get(pairNode), parentMap);
}

// Merge two components together
function unionPairs(firstPair, secondPair, parentMap) {
  firstPair = findRootPair(firstPair, parentMap);
  secondPair = findRootPair(secondPair, parentMap);
  if (!firstPair.equals(secondPair)) {
    parentMap.set(secondPair, firstPair);
  }
}

// Solve the problem
function countMinimumSwapsForAdjacentPairs(elements, pairCount) {
  let parentMap = new Map();

  // Initializing the DSU
  for (let pairIndex = 0; pairIndex < pairCount; pairIndex++) {
    let initialPair = new Pair(2 * pairIndex, 2 * pairIndex + 1);
    initializeSet(initialPair, parentMap);
  }

  // For all vertices firstPairIndex and secondPairIndex
  for (let firstPairIndex = 0; firstPairIndex < pairCount; firstPairIndex++) {
    for (
      let secondPairIndex = 0;
      secondPairIndex < pairCount;
      secondPairIndex++
    ) {
      if (firstPairIndex === secondPairIndex) continue;

      // Vertex formed by firstPairIndex
      let firstPair = new Pair(2 * firstPairIndex, 2 * firstPairIndex + 1);

      // Vertex formed by secondPairIndex
      let secondPair = new Pair(2 * secondPairIndex, 2 * secondPairIndex + 1);

      // Condition to find E and E+1 vertices
      if (
        elements[2 * firstPairIndex] / 2 ===
          elements[2 * secondPairIndex] / 2 ||
        elements[2 * firstPairIndex] / 2 ===
          elements[2 * secondPairIndex + 1] / 2 ||
        elements[2 * firstPairIndex + 1] / 2 ===
          elements[2 * secondPairIndex] / 2 ||
        elements[2 * firstPairIndex + 1] / 2 ===
          elements[2 * secondPairIndex + 1] / 2
      ) {
        // Union of valid vertices.
        unionPairs(firstPair, secondPair, parentMap);
      }
    }
  }

  let componentCounts = new Map();

  // Finding total unique components.
  for (let pairIndex = 0; pairIndex < pairCount; pairIndex++) {
    let rootComponent = findRootPair(
      new Pair(2 * pairIndex, 2 * pairIndex + 1),
      parentMap
    );
    componentCounts.set(
      rootComponent,
      (componentCounts.get(rootComponent) || 0) + 1
    );
  }

  // pairCount - unique components is our answer
  return pairCount - componentCounts.size;
}

// Driver function
let pairCount = 2;
let inputArray = [3, 0, 2, 1];

// Function call
console.log(countMinimumSwapsForAdjacentPairs(inputArray, pairCount));

// code contributed by shinjanpatra
```
