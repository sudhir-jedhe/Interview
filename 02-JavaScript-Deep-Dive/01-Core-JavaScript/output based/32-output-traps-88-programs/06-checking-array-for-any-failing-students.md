# Checking Array for Any Failing Students (4.08.42 AM.png)

### 6. Checking Array for Any Failing Students (`4.08.42 AM.png`)

```javascript
const arr = [
  { id: 31, marks: 66 },
  { id: 88, marks: 10 },
  { id: 9, marks: 55 }
];
const PASSING_MARKS = 33;

// Best solution: Array.prototype.some()
const isAnyStudentFailed = arr.some(student => student.marks < PASSING_MARKS);

console.log(isAnyStudentFailed); // true

```

---

