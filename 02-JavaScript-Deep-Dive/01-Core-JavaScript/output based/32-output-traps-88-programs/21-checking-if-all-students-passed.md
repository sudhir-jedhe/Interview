# Checking if All Students Passed (4.08.47 AM.png)

### 2. Checking if All Students Passed (`4.08.47 AM.png`)

```javascript
const arr = [
  { id: 31, marks: 66 },
  { id: 88, marks: 40 },
  { id: 9, marks: 55 }
];
const PASSING_MARKS = 33;

// Best solution: Array.prototype.every()
const allPassed = arr.every(student => student.marks >= PASSING_MARKS);

console.log(allPassed); // true

```

---

