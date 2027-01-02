# equally-divide-into-two-sets-such-that-one-set-has-maximum-distinct-elements

```js
// Input : arr[] = [1, 1, 2, 2, 3, 3]
// Output: 3
// Explanation:
// There are three different kinds of resources (1, 2 and 3), and two for each kind. Optimal distribution: Process P1 has resources [1, 2, 3] and the process P2 has gifts [1, 2, 3], too. Process p2 has 3 distinct resources.

// Input: arr[] = [1, 1, 2, 1, 3, 4]
// Output: 3
// Explanation:
// There are three different kinds of resources (1, 2, 3, 4), 3 instances of 1 and  single instances of resource 2, 3, 4. Optimal distribution: Process P1 has resources [1, 1, 1] and the process P2 has gifts [2, 3, 4].
// Process p2 has 3 distinct resources.

// Javascript program to equally divide n elements
// into two sets such that second set has
// maximum distinct elements.

function getMaxDistinctResources(resources, totalCount) {
  resources.sort((firstResource, secondResource) => firstResource - secondResource);
  var distinctCount = 1;
  for (var resourceIndex = 1; resourceIndex < totalCount; resourceIndex++)
    if (resources[resourceIndex] > resources[resourceIndex - 1]) distinctCount++;

  return Math.min(distinctCount, parseInt(totalCount / 2));
}

// Driver code
var resources = [1, 1, 2, 1, 3, 4];
var totalCount = resources.length;
document.write(getMaxDistinctResources(resources, totalCount));

/********************************************************* */

// Javascript program to equally divide n elements
// into two sets such that second set has
// maximum distinct elements.
function getMaxDistinctResources(resources, totalCount) {
  let uniqueResources = new Set();

  // Insert all the resources in the set
  // There will be unique resources in the set
  for (let resourceIndex = 0; resourceIndex < totalCount; resourceIndex++)
    uniqueResources.add(resources[resourceIndex]);

  // return minimum of distinct resources
  // and totalCount / 2
  return Math.min(uniqueResources.size, parseInt(totalCount / 2, 10));
}

let resources = [1, 1, 2, 1, 3, 4];
let totalCount = resources.length;
document.write(getMaxDistinctResources(resources, totalCount) + "</br>");
```
