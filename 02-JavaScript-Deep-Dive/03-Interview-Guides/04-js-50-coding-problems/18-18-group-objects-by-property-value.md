# Group objects by property value

## **18. Group objects by property value**

```javascript
function groupBy(array, key) {
  return array.reduce((result, item) => {
    const group = item[key];

    if (!Object.hasOwn(result, group)) {
      result[group] = [];
    }

    result[group].push(item);

    return result;
  }, Object.create(null));
}

const employees = [
  { name: "A", department: "IT" },
  { name: "B", department: "HR" },
  { name: "C", department: "IT" },
];

console.log(groupBy(employees, "department"));
```

Result:

```javascript
{
  IT: [
    { name: "A", department: "IT" },
    { name: "C", department: "IT" }
  ],
  HR: [
    { name: "B", department: "HR" }
  ]
}
```

**Optimization:** Use `Map` instead of an object if group keys can be arbitrary values such as objects, symbols or `undefined`.

