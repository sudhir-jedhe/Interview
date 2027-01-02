# add-float-numbers

```js
const rawFloatSum = parseFloat("2.3") + parseFloat("2.4");
console.log("2.3 + 2.4 = " + rawFloatSum);

function printFixedFloatSum() {
  console.log(
    "2.3 + 2.4 = " + (parseFloat("2.3") + parseFloat("2.4")).toFixed(2)
  );
}
printFixedFloatSum();

// 2.3 + 2.4 = 4.699999999999999
// 2.3 + 2.4 = 4.70

/******************************** */
const unroundedFloatSum = parseFloat("2.3") + parseFloat("2.4");
console.log("2.3 + 2.4 = " + unroundedFloatSum);

function printRoundedFloatSum() {
  console.log(
    "2.3 + 2.4 = " +
      Math.round((parseFloat("2.3") + parseFloat("2.4")) * 100) / 100
  );
}
printRoundedFloatSum();
```
