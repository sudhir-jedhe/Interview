# hilbert-matrix

```js
// Input : N = 2
// Output : 1    0.5
//         0.5  0.33
// Input : N = 3
// Output : 1.0000    0.5000    0.3333
//         0.5000    0.3333    0.2500
//         0.3333    0.2500    0.2000

//         A Hilbert Matrix is a square matrix whose each element is a unit fraction.

// Let H be a Hilbert Matrix of NxN.
// Then
// H(i, j) = 1/(i+j-1)

// JavaScript program for Hilbert Matrix

// Function that generates a Hilbert matrix
function printHilbertMatrix(matrixOrder) {
  let hilbertMatrix = new Array(matrixOrder);

  for (var rowIndex = 0; rowIndex < matrixOrder; rowIndex++) {
    hilbertMatrix[rowIndex] = new Array(matrixOrder);
    for (var columnIndex = 0; columnIndex < matrixOrder; columnIndex++) {
      // using the formula to generate
      // hilbert matrix
      hilbertMatrix[rowIndex][columnIndex] = 1.0 / (rowIndex + 1 + (columnIndex + 1) - 1.0);
    }
  }

  for (var rowIndex = 0; rowIndex < matrixOrder; rowIndex++) {
    for (var columnIndex = 0; columnIndex < matrixOrder; columnIndex++) process.stdout.write(hilbertMatrix[rowIndex][columnIndex] + " ");
    process.stdout.write("\n");
  }
}

// driver function
let matrixOrder = 3;
printHilbertMatrix(matrixOrder);

// This code is contributed by phasing17
/*


1           0.5         0.333333 
0.5         0.333333    0.25 
0.333333    0.25        0.2 

*/
```
