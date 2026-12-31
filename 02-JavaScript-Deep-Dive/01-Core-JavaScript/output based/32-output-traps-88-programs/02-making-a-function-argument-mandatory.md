# Making a Function Argument Mandatory (4.09.24 AM.png & 4.09.37 AM.png)

### 2. Making a Function Argument Mandatory (`4.09.24 AM.png` & `4.09.37 AM.png`)

Use default parameter evaluation with a helper function that throws an error when invoked:

```javascript
const isRequired = (paramName) => {
  throw new Error(`${paramName} is required!`);
};

function show(name = isRequired('name')) {
  console.log(name);
}

show("John"); // Logs: "John"
show();       // Throws: Error: name is required!

```

---

