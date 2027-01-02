# maximizing-stock-profit-with-cooldown

```js
// Given the prices of stock for n number of days. Every ith day tell the price of the stock on that day.
// Find the maximum profit that you can make by buying and selling stock with the restriction of
// after you sell your stock, you cannot buy stock on the next day (i.e., cooldown one day).

// Examples:

// Input: arr[] = {1, 2, 3, 0, 2}
// Output : 3
// Explanation: You first buy on day 1, sell on day 2 then cool down, then buy on day 4, and sell on day 5.
//The total profit earned is (2-1) + (2-0) = 3, which is the maximum achievable profit.

// Input: arr[] = {3, 1, 6, 1, 2, 4}
// Output: 7
// Explanation: You first buy on day 2 and sell on day 3 then cool down, then again you buy on day 5
//and then sell on day 6. Clearly, the total profit earned is (6-1) + (4-2) = 7, which is the
// maximum achievable profit.

// Javascript program to maximize profit by buying and
// selling stock with cooldown
function calculateMaxStockProfit(stockPrices) {
  var totalDays = stockPrices.length;
  var profitTable = new Array(totalDays + 1);
  for (var dayIndex = 0; dayIndex < totalDays + 1; dayIndex++) {
    profitTable[dayIndex] = new Array(3);
    for (var stateIndex = 0; stateIndex < 3; stateIndex++) {
      profitTable[dayIndex][stateIndex] = 0;
    }
  }
  profitTable[0][0] = -stockPrices[0];

  for (var dayIndex = 1; dayIndex <= totalDays; dayIndex++) {
    // Maximum of buy state profit till the previous day or
    // buying a new stock with the cooldown state of the previous day
    profitTable[dayIndex][0] = Math.max(
      profitTable[dayIndex - 1][0],
      profitTable[dayIndex - 1][2] - stockPrices[dayIndex - 1]
    );

    // Maximum of sold state profit till the previous day or
    // selling the stock on the current day with the buy state
    // of the previous day
    profitTable[dayIndex][1] = Math.max(
      profitTable[dayIndex - 1][1],
      profitTable[dayIndex - 1][0] + stockPrices[dayIndex - 1]
    );

    // Sold state of the previous day
    profitTable[dayIndex][2] = profitTable[dayIndex - 1][1];
  }
  // Return the sold state profit of the final day
  return profitTable[totalDays][1];
}

var samplePrices = [1, 2, 3, 0, 2];
console.log(calculateMaxStockProfit(samplePrices));

// This code is contributed by Tapesh(tapeshdua420)
```
