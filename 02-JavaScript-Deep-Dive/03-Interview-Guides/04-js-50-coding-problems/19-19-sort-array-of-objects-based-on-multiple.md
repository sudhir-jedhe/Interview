# Sort array of objects based on multiple keys

## **19. Sort array of objects based on multiple keys**

```javascript
const employees = [
  { name: "Alex", age: 30, salary: 50000 },
  { name: "John", age: 25, salary: 60000 },
  { name: "David", age: 30, salary: 40000 },
];

employees.sort((a, b) => {
  return a.age - b.age || b.salary - a.salary;
});

console.log(employees);
```

Sorting rules:

1. Age ascending.
2. If age is equal, salary descending.

**Reusable comparator:**

```javascript
function multiSort(rules) {
  return (a, b) => {
    for (const { key, direction = "asc" } of rules) {
      const comparison =
        typeof a[key] === "string"
          ? a[key].localeCompare(b[key])
          : a[key] - b[key];

      if (comparison !== 0) {
        return direction === "desc" ? -comparison : comparison;
      }
    }

    return 0;
  };
}

const sorted = [...employees].sort(
  multiSort([
    { key: "age", direction: "asc" },
    { key: "salary", direction: "desc" },
  ]),
);
```

**Senior follow-up:** `sort()` mutates the array. Use `toSorted()` where supported or spread into a copy first.

