# Option 1: Using Destructuring in the map Method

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

