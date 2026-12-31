# Question 45. Write code for merge two JavaScript Object dynamically

## Question 45. Write code for merge two JavaScript Object dynamically

Let say you have two objects

```javascript
var person = {
  name: "John",
  age: 24,
};

var address = {
  addressLine1: "Some Location x",
  addressLine2: "Some Location y",
  city: "NewYork",
};
```

Write merge function which will take two object and add all the own property of second object into first object.

<details><summary><b>Answer</b></summary>

```javascript
merge(person, address);

/* Now person should have 5 properties 
name , age , addressLine1 , addressLine2 , city */
```

**Method 1: Using ES6, Object.assign method**

```javascript
const merge = (toObj, fromObj) => Object.assign(toObj, fromObj);
```

**Method 2: Without using built-in function**

```javascript
function merge(toObj, fromObj) {
  // Make sure both of the parameter is an object
  if (typeof toObj === "object" && typeof fromObj === "object") {
    for (var pro in fromObj) {
      // Assign only own properties not inherited properties
      if (fromObj.hasOwnProperty(pro)) {
        // Assign property and value
        toObj[pro] = fromObj[pro];
      }
    }
  } else {
    throw "Merge function can apply only on object";
  }
}
```

</details>

