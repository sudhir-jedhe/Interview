# sort-an-object-array-by-dat

```js
let eventRecords = [
  { id: "1", date: "Mar 11 2012 10:00:00 AM" },
  { id: "2", date: "Mar 8 2012 08:00:00 AM" },
];

function sortAndLogEventRecords() {
  eventRecords.sort(function (firstRecord, secondRecord) {
    return new Date(firstRecord.date) - new Date(secondRecord.date);
  });

  console.log(JSON.stringify(eventRecords));
}

sortAndLogEventRecords();

/**************************************************************** */
let eventRecords = [
  { id: "1", date: "Mar 12 2012 10:00:00 AM" },
  { id: "2", date: "Mar 8 2012 08:00:00 AM" },
];

function sortAndLogEventRecords() {
  eventRecords.sort(compareRecordsByDate);
  console.log(JSON.stringify(eventRecords));
}

function compareRecordsByDate(firstRecord, secondRecord) {
  let firstTimestamp = new Date(firstRecord.date).getTime();
  let secondTimestamp = new Date(secondRecord.date).getTime();
  return firstTimestamp > secondTimestamp ? 1 : -1;
}

sortAndLogEventRecords();
```
