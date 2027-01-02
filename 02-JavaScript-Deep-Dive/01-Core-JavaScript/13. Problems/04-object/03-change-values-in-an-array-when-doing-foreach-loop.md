# change-values-in-an-array-when-doing-foreach-loop

```js
let numbers = [1, 2, 3];
numbers.forEach((currentNumber, index) => {
  numbers[index] = currentNumber + 10;
});
console.log(numbers);

/***************************** */
let students = [
  { name: "Geeks", roll: 1 },
  { name: "For", roll: 2 },
  { name: "Geeks", roll: 3 },
];

students.forEach((student, index) => {
  students[index] = { name: "GFG", age: 4 };
});

console.log(students);

/******************************************* */
let students = [
  { name: "Geeks", roll: 1 },
  { name: "For", roll: 2 },
  { name: "Geeks", roll: 3 },
];

students.forEach(function (student, index) {
  students[index].name = "GFG";
});

console.log(students);
```
