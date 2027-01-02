# chainableAdd

```js
/**
 * Read FAQs section on the left for more information on how to use the editor
**/
/**
 * Read FAQs section on the left for more information on how to use the editor
**/
// DO NOT CHANGE FUNCTION NAME
function add(initialValue) {
    let runningTotal = initialValue;
    return {
      add: function (nextValue) {
        runningTotal += nextValue;
        return this;
      },
      sum: function () {
        if (!runningTotal) return 0;
        if (typeof runningTotal !== "number") throw new TypeError;
        return runningTotal;
      },
    };
  }
  
  // How to implement a chainable Add function to calculate the sum of numbers?
```
