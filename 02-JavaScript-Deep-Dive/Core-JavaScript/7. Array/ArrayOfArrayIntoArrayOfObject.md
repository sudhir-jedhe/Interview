***ArrayOfArrayIntoArrayOfObject.md***

### Converting Arrays of Arrays to Arrays of Objects

You've provided an example of converting an array of arrays into an array of objects in two different scenarios. Let's break down and explain each part.

---

### 1. **Converting an Array of Key-Value Pairs to Objects**

Given the array:

```javascript
const arrayOfArrays = [
  ["name", "Alice"],
  ["age", 30],
  ["city", "New York"],
];
```

You can convert this array into an array of objects using `Array.prototype.map()` in combination with destructuring:

```javascript
const arrayOfObjects = arrayOfArrays.map(([key, value]) => ({ [key]: value }));

console.log(arrayOfObjects);
// Output: [{ name: 'Alice' }, { age: 30 }, { city: 'New York' }]
```

**Explanation:**

- `map(([key, value]) => ({ [key]: value }))` destructures each sub-array into `key` and `value`, and then constructs an object where the `key` becomes the property name and the `value` becomes the property value.
- The resulting array contains multiple objects where each object has a single property.

---

### 2. **Converting an Array of Arrays to an Array of Objects with Specific Keys**

Now, given the following `users` array:

```javascript
const users = [
  ["David", "USA", 30],
  ["Billy", "Japan", 35],
  ["Mike", "Singapore", 50],
];
```

You want to map each sub-array to an object with keys like `name`, `country`, and `age`. You can achieve this in a couple of ways:

#### Option 1: Using Destructuring in the `map` Method

```javascript
const output = users.map(([name, country, age]) => {
  return { name, country, age };
});

console.log(output);
// Output:
// [
//   { name: 'David', country: 'USA', age: 30 },
//   { name: 'Billy', country: 'Japan', age: 35 },
//   { name: 'Mike', country: 'Singapore', age: 50 }
// ]
```

**Explanation:**

- `map(([name, country, age]) => ({ name, country, age }))` destructures each sub-array into `name`, `country`, and `age`, and then returns an object with these properties.
- The resulting array is an array of objects, each representing a user with the properties `name`, `country`, and `age`.

#### Option 2: Using a Separate Variable to Destructure Inside the Map

```javascript
const output = users.map((user) => {
  const [name, country, age] = user;
  return { name, country, age };
});

console.log(output);
// Output:
// [
//   { name: 'David', country: 'USA', age: 30 },
//   { name: 'Billy', country: 'Japan', age: 35 },
//   { name: 'Mike', country: 'Singapore', age: 50 }
// ]
```

**Explanation:**

- This is essentially the same as Option 1 but uses a separate `const` statement to destructure the `user` array inside the map function.
- Both approaches are valid and will give you the same result.

---

### Conclusion

You can easily convert arrays of arrays into objects by leveraging JavaScript's `map()` and array destructuring. Whether you're converting key-value pairs into objects or transforming arrays of multiple values into a structured object format, both techniques are useful for data transformation.

# **JavaScript: Convert Array of Arrays into Array of Objects**

Your examples are correct. This is a common JavaScript interview problem involving `map()`, destructuring, computed property names, and `Object.fromEntries()`.

Let's explore the different approaches, including practical scenarios and edge cases.

## **1. Key-value pairs into separate objects**

**Input:**

```javascript
const data = [
    ["name", "Alice"],
    ["age", 30],
    ["city", "New York"]
];
```

**Approach 1: Using map() and destructuring**

```javascript
const result = data.map(([key, value]) => ({
    [key]: value
}));

console.log(result);
```

Output:

```javascript
[
    { name: "Alice" },
    { age: 30 },
    { city: "New York" }
]
```

**Explanation:**

- `[key, value]` extracts the two array elements.
- `[key]` uses a computed property name.
- `map()` creates a new object for every input pair.

## **2. Multiple values into objects with predefined keys**

**Input:**

```javascript
const users = [
    ["David", "USA", 30],
    ["Billy", "Japan", 35],
    ["Mike", "Singapore", 50]
];
```

**Approach 1: Using destructuring**

```javascript
const result = users.map(([name, country, age]) => ({
    name,
    country,
    age
}));

console.log(result);
```

Output:

```javascript
[
    { name: "David", country: "USA", age: 30 },
    { name: "Billy", country: "Japan", age: 35 },
    { name: "Mike", country: "Singapore", age: 50 }
]
```

**Approach 2: Using indexes**

```javascript
const result = users.map(user => ({
    name: user[0],
    country: user[1],
    age: user[2]
}));
```

Both approaches have O(n) time complexity.

## **3. Alternative: Using Object.fromEntries()**

This is particularly useful when you want to convert key-value pairs into one object.

```javascript
const data = [
    ["name", "Alice"],
    ["age", 30],
    ["city", "New York"]
];

const result = Object.fromEntries(data);

console.log(result);
```

Output:

```javascript
{
    name: "Alice",
    age: 30,
    city: "New York"
}
```

Notice the difference:

**Using map()**

```javascript
[
  { name: "Alice" },
  { age: 30 },
  { city: "New York" }
]
```

Creates an array containing multiple objects.

**Using Object.fromEntries()**

```javascript
{
  name: "Alice",
  age: 30,
  city: "New York"
}
```

Creates one object containing all key-value pairs.

## **4. Dynamic conversion using headers**

A common real-world scenario is converting CSV-like data into objects.

**Input:**

```javascript
const headers = ["id", "name", "salary", "department"];

const rows = [
    [101, "John", 50000, "IT"],
    [102, "Alice", 60000, "HR"],
    [103, "Bob", 55000, "Finance"]
];
```

**Solution:**

```javascript
function convertToObjects(headers, rows) {
    return rows.map(row =>
        Object.fromEntries(
            headers.map((header, index) => [
                header,
                row[index]
            ])
        )
    );
}

console.log(convertToObjects(headers, rows));
```

Output:

```javascript
[
    { id: 101, name: "John", salary: 50000, department: "IT" },
    { id: 102, name: "Alice", salary: 60000, department: "HR" },
    { id: 103, name: "Bob", salary: 55000, department: "Finance" }
]
```

**Complexity:**

- Time: O(n × m), where n is the number of rows and m is the number of headers.
- Space: O(n × m) for the resulting objects.

This approach is useful for CSV imports, Excel data processing, and API transformations.

## **5. Alternative: Using reduce()**

You can also implement the same transformation with `reduce()`.

```javascript
function convertToObjects(headers, rows) {
    return rows.reduce((result, row) => {
        const obj = {};

        headers.forEach((header, index) => {
            obj[header] = row[index];
        });

        result.push(obj);

        return result;
    }, []);
}
```

This is useful when additional processing is required during conversion, such as validation or filtering.

## **6. Important interview edge cases**

### **A. What happens when values are missing?**

```javascript
const users = [
    ["John", "USA", 30],
    ["Alice", "India"]
];

const result = users.map(([name, country, age]) => ({
    name,
    country,
    age
}));

console.log(result);
```

Output:

```javascript
[
    { name: "John", country: "USA", age: 30 },
    { name: "Alice", country: "India", age: undefined }
]
```

### **B. What happens when extra values exist?**

```javascript
const users = [
    ["John", "USA", 30, "Developer"]
];

const result = users.map(([name, country, age]) => ({
    name,
    country,
    age
}));
```

The fourth value is ignored because it is not destructured.

### **C. What happens with duplicate keys?**

```javascript
const entries = [
    ["name", "John"],
    ["age", 30],
    ["name", "Alice"]
];

console.log(Object.fromEntries(entries));
```

Output:

```javascript
{
    name: "Alice",
    age: 30
}
```

The last occurrence of a key overwrites the earlier value.

### **D. How do you handle missing or extra columns?**

You can validate the input before converting:

```javascript
function convertToObjects(headers, rows) {
    if (!Array.isArray(headers) || !Array.isArray(rows)) {
        throw new TypeError("Expected arrays");
    }

    return rows.map((row, index) => {
        if (!Array.isArray(row) || row.length !== headers.length) {
            throw new Error(`Invalid row at index ${index}`);
        }

        return Object.fromEntries(
            headers.map((header, i) => [header, row[i]])
        );
    });
}
```

This version requires every row to have exactly the same number of columns as the header.

## **7. Senior React developer scenarios**

**Scenario 1: Convert API table data into objects.**

```javascript
const columns = ["productId", "productName", "price"];

const apiResponse = [
    [1, "Laptop", 50000],
    [2, "Mobile", 20000],
    [3, "Tablet", 30000]
];

const products = apiResponse.map(row =>
    Object.fromEntries(
        columns.map((column, index) => [
            column,
            row[index]
        ])
    )
);
```

**Scenario 2: Convert objects back into arrays for export.**

```javascript
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 }
];

const headers = ["id", "name", "price"];

const rows = products.map(product =>
    headers.map(header => product[header])
);

console.log(rows);
```

Output:

```javascript
[
    [1, "Laptop", 50000],
    [2, "Mobile", 20000]
]
```

**Scenario 3: Convert key-value pairs into a lookup object.**

```javascript
const pairs = [
    ["IN", "India"],
    ["US", "United States"],
    ["JP", "Japan"]
];

const countryLookup = Object.fromEntries(pairs);

console.log(countryLookup.IN);
// India
```

## **8. Advanced interview questions**

**Interview practice**

10/10 revealed

1\. What is the difference between map() and Object.fromEntries()?

map() transforms each array element and returns an array. Object.fromEntries() converts an iterable of key-value pairs into one object.

2\. What is destructuring in JavaScript?

Destructuring extracts values from arrays or properties from objects into variables.

3\. What are computed property names?

They allow expressions to determine object property names, such as { [key]\: value }.

4\. What happens if two entries have the same key in Object.fromEntries()?

The last entry wins and overwrites the previous value.

5\. How do you dynamically convert CSV rows into objects?

Use headers.map() to pair each header with its corresponding row value, then Object.fromEntries().

6\. How do you convert an array of objects into an array of arrays?

Use map() to extract values in the required column order.

7\. What happens when an array row contains fewer values than headers?

The missing property receives undefined when accessed by index.

8\. How would you handle 100,000 rows?

Avoid unnecessary intermediate arrays, validate data efficiently, and process in chunks or streams if memory is constrained.

9\. Can Object.fromEntries() convert a Map into an object?

Yes. A Map is iterable and yields key-value pairs.

10\. Does map() modify the original array?

No. It returns a new array, although nested objects may still be shared references.

Hide all answers

## **Final interview cheat sheet**

| Requirement                   | Best approach                    |
| ----------------------------- | -------------------------------- |
| Pair into separate objects    | `map()` + destructuring          |
| Convert pairs into one object | `Object.fromEntries()`           |
| Dynamic column names          | `Object.fromEntries()` + `map()` |
| Convert objects into arrays   | `map()`                          |
| Complex transformation        | `reduce()`                       |
| Large datasets                | Chunked or streaming processing  |

**Senior interview tip:** Be able to explain when to use `map()`, `reduce()`, and `Object.fromEntries()`, especially when transforming API responses, CSV data, and table structures.
