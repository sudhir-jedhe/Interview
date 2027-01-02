# max-min-value-of-an-attribute-in-an-array-of-objects

```js
let dataPoints = [
  { x: "3/10/2003", y: 0.023452007 },
  { x: "8/12/2002", y: 0.02504234 },
  { x: "1/16/2001", y: 0.024533546 },
  { x: "8/19/2006", y: 0.03123423457 },
];

console.log(JSON.stringify(dataPoints));

function logMaxYValue() {
  console.log(
    "Maximum value of y = " +
      Math.max.apply(
        Math,
        dataPoints.map(function (dataPoint) {
          return dataPoint.y;
        })
      )
  );
}

logMaxYValue();
// [{"x":"3/10/2003","y":0.023452007},{"x":"8/12/2002","y":0.02504234},{"x":"1/16/2001","y":0.024533546},{"x":"8/19/2006","y":0.03123423457}]
// Maximum value of y = 0.03123423457

let dataPoints = [
  { x: "3/10/2003", y: 0.023452007 },
  { x: "8/12/2002", y: 0.02504234 },
  { x: "1/16/2001", y: 0.024533546 },
  { x: "8/19/2006", y: 0.03123423457 },
];

console.log(JSON.stringify(dataPoints));

function logMinYRecord() {
  console.log(
    JSON.stringify(
      dataPoints.reduce(function (minimumRecord, currentRecord) {
        return minimumRecord.y < currentRecord.y ? minimumRecord : currentRecord;
      })
    )
  );
}

logMinYRecord();
```
