# Implementation 1: Basic Parsing

#### **Implementation 1: Basic Parsing**

```javascript
function parseJSON(input) {
  if (input === "") throw Error("Invalid JSON string");
  if (input === "null") return null;
  if (input === "true") return true;
  if (input === "false") return false;
  if (input[0] === '"') return input.slice(1, -1); // Remove quotes for strings
  if (!isNaN(Number(input))) return Number(input); // Convert numeric strings to numbers
  if (input[0] === "[") {
    return input
      .slice(1, -1)
      .split(",")
      .map((item) => parseJSON(item.trim())); // Parse array items
  }
  if (input[0] === "{") {
    return input
      .slice(1, -1)
      .split(",")
      .reduce((obj, item) => {
        const [key, value] = item.split(":").map((x) => x.trim());
        obj[parseJSON(key)] = parseJSON(value);
        return obj;
      }, {});
  }
}
```

#### **Test Cases**

```javascript
console.log(parseJSON('"hello"')); // Output: hello
console.log(parseJSON("true")); // Output: true
console.log(parseJSON("[1,2,3]")); // Output: [1, 2, 3]
console.log(parseJSON('{"key": "value", "num": 5}')); // Output: { key: 'value', num: 5 }
```

