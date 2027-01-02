# number-expressed-sum-five-consecutive-integers

```js
// Input : n = 15
// Output : 1 2 3 4 5
// 15 = 1 + 2 + 3 + 4 + 5

// Input : n = 18
// Output : -1

// JavaScript program to check if a number can
// be expressed as sum of five consecutive
// integers.

// function to check if a number can be
// expressed as sum of five consecutive
// integers.
function findFiveConsecutiveSum(targetNumber) {
  // if targetNumber is 0
  if (targetNumber == 0) {
    document.write("-2 -1 0 1 2");
    return;
  }

  var stepDirection;

  // if targetNumber is positive, increment loop by 1.
  if (targetNumber > 0) stepDirection = 1;
  // if targetNumber is negative, decrement loop by 1.
  else stepDirection = -1;

  // Running loop from 0 to targetNumber - 4
  for (
    var startingInteger = 0;
    startingInteger <= targetNumber - 4;
    startingInteger += stepDirection
  ) {
    // check if sum of five consecutive
    // integers is equal to targetNumber.
    if (
      startingInteger +
        (startingInteger + 1) +
        (startingInteger + 2) +
        (startingInteger + 3) +
        (startingInteger + 4) ==
      targetNumber
    ) {
      document.write(
        startingInteger +
          " " +
          (startingInteger + 1) +
          " " +
          (startingInteger + 2) +
          " " +
          (startingInteger + 3) +
          " " +
          (startingInteger + 4)
      );
      return;
    }
  }

  document.write("-1");
}

// Driver Program

var targetNumber = 15;
findFiveConsecutiveSum(targetNumber);

// This code contributed by gauravrajput1

/************************************ */

// javascript Program to check if a number can
// be expressed as sum of five consecutive
// integer.

// function to check if a number can
// be expressed as sum of five
// consecutive integers.
function findFiveConsecutiveSum(targetNumber) {
  // if targetNumber is multiple of 5
  if (targetNumber % 5 == 0)
    document.write(
      targetNumber / 5 -
        2 +
        " " +
        (targetNumber / 5 - 1) +
        " " +
        targetNumber / 5 +
        " " +
        (targetNumber / 5 + 1) +
        " " +
        (targetNumber / 5 + 2)
    );
  // else print "-1".
  else document.write("-1");
}

// Driver Program

var targetNumber = 15;
findFiveConsecutiveSum(targetNumber);

// This code is contributed by todaysgaurav
```
