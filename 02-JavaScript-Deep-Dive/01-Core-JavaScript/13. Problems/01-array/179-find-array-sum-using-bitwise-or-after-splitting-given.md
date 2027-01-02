# find-array-sum-using-bitwise-or-after-splitting-given-array-in-two-halves-after-k-circular-shifts

```js
// Input: A[] = {12, 23, 4, 21, 22, 76}, Q = 1, K = 2
// Output: 117
// Explanation:
// Since K is 2, modified array A[]={22, 76, 12, 23, 4, 21}.
// Bitwise OR of first half of array = (22 | 76 | 12) = 94
// Bitwise OR of second half of array = (21 | 23 | 4) = 23
// Sum of OR values is 94 + 23 = 117

// Input: A[] = {7, 44, 19, 86, 65, 39, 75, 101}, Q = 1, K = 4
// Output: 238
// Since K is 4, modified array A[]={65, 39, 75, 101, 7, 44, 19, 86}.
// Bitwise OR of first half of array = 111
// Bitwise OR of second half of array = 127
// Sum of OR values is 111 + 127 = 238


<script>
// javascript program to find Bitwise OR of two
// equal halves of an array after performing
// K right circular shifts
 const MAX_ARRAY_SIZE = 100005;

 // Array for storing
 // the segment tree
 var segmentTree = Array(4 * MAX_ARRAY_SIZE).fill(0);

 // Function to build the segment tree
 function buildSegmentTree(treeNodeIndex, rangeStart, rangeEnd, numbers) {
  if (rangeStart == rangeEnd)
   segmentTree[treeNodeIndex] = numbers[rangeStart];

  else {
   var midIndex = parseInt((rangeStart + rangeEnd) / 2);

   buildSegmentTree(2 * treeNodeIndex, rangeStart, midIndex, numbers);
   buildSegmentTree(2 * treeNodeIndex + 1, midIndex + 1, rangeEnd, numbers);

   segmentTree[treeNodeIndex] = (segmentTree[2 * treeNodeIndex] | segmentTree[2 * treeNodeIndex + 1]);
  }
 }

 // Function to return the OR
 // of elements in the range [queryStart, queryEnd]
 function queryBitwiseOrRange(treeNodeIndex, rangeStart, rangeEnd, queryStart, queryEnd, numbers) {

  // Check for out of bound condition
  if (rangeStart > queryEnd || rangeEnd < queryStart)
   return 0;

  if (queryStart <= rangeStart && rangeEnd <= queryEnd)
   return segmentTree[treeNodeIndex];

  // Find middle of the range
  var midIndex = parseInt((rangeStart + rangeEnd) / 2);

  // Recurse for all the elements in array
  return (
   queryBitwiseOrRange(2 * treeNodeIndex, rangeStart, midIndex, queryStart, queryEnd, numbers) |
   queryBitwiseOrRange(2 * treeNodeIndex + 1, midIndex + 1, rangeEnd, queryStart, queryEnd, numbers)
  );
 }

 // Function to find the OR sum
 function computeShiftedHalvesOrSum(numbers, arrayLength, queryCount, shiftCounts) {

  // Function to build the segment Tree
  buildSegmentTree(1, 0, arrayLength - 1, numbers);

  // Loop to handle queryCount queries
  for (var queryIndex = 0; queryIndex < queryCount; queryIndex++) {

   // Effective number of
   // right circular shifts
   var effectiveShift = shiftCounts[queryIndex] % (arrayLength / 2);

   // Calculating the OR of
   // the two halves of the
   // array from the segment tree

   // OR of second half of the
   // array [arrayLength/2-effectiveShift, arrayLength-1-effectiveShift]
   var secondHalfOr = queryBitwiseOrRange(
    1,
    0,
    arrayLength - 1,
    arrayLength / 2 - effectiveShift,
    arrayLength - effectiveShift - 1,
    numbers
   );

   // OR of first half of the array
   // [arrayLength-effectiveShift, arrayLength-1]OR[0, arrayLength/2-1-effectiveShift]
   var firstHalfOr =
    queryBitwiseOrRange(1, 0, arrayLength - 1, 0, arrayLength / 2 - 1 - effectiveShift, numbers) |
    queryBitwiseOrRange(1, 0, arrayLength - 1, arrayLength - effectiveShift, arrayLength - 1, numbers);

   var totalOrSum = secondHalfOr + firstHalfOr;

   // Print final answer to the query
   document.write(totalOrSum + "<br/>");
  }
 }

 // Driver Code
  var numbers = [ 7, 44, 19, 86, 65, 39, 75, 101 ];
  var arrayLength = numbers.length;
  var queryCount = 2;

  var shiftCounts = [ 4, 2 ];

  computeShiftedHalvesOrSum(numbers, arrayLength, queryCount, shiftCounts);

// This code is contributed by Rajput-Ji. 
</script>
```
