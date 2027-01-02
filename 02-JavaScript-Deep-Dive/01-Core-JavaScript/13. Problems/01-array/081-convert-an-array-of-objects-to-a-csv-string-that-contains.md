# convert-an-array-of-objects-to-a-csv-string-that-contains-only-the-columns-specified

```js
const convertObjectsToCsv = function (records) {
  const csvRows = [];

  /* Get headers as every csv data format 
  has header (head means column name)
  so objects key is nothing but column name 
  for csv data using Object.key() function.
  We fetch key of object as column name for 
  csv */
  const headers = Object.keys(records[0]);

  /* Using push() method we push fetched 
  data into csvRows[] array */
  csvRows.push(headers.join(","));

  // Loop to get value of each objects key
  for (const row of records) {
    const values = headers.map((header) => {
      const cellValue = row[header];
      return `"${cellValue}"`;
    });

    // To add, separator between each value
    csvRows.push(values.join(","));
  }

  /* To add new line for each objects values
  and this return statement array csvRows
  to this function.*/
  return csvRows.join("\n");
};

const samplePeople = [
  {
    firstname: "geeks",
    lastname: "org",
    age: 12,
  },
  {
    firstname: "devendra",
    lastname: "salunke",
    age: 31,
  },
  {
    firstname: "virat",
    lastname: "kohli",
    age: 34,
  },
];

// Data passed as parameter
const csvOutput = convertObjectsToCsv(samplePeople);
console.log(csvOutput);
```
