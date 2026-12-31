# Why can JSON.parse(JSON.stringify()) fail for cloning?

#### 22. Why can `JSON.parse(JSON.stringify())` fail for cloning?

`JSON.stringify()` drops properties with `undefined` or `Function` values, converts `Date` objects to ISO strings, converts `NaN` / `Infinity` to `null`, and fails on circular references.

```javascript
const data = {
  date: new Date(),
  func: () => 'hello',
  missing: undefined,
  notANumber: NaN
};

const jsonCloned = JSON.parse(JSON.stringify(data));

console.log(typeof jsonCloned.date); // "string" (Lost Date instance!)
console.log(jsonCloned.func);        // undefined (Function dropped!)
console.log(jsonCloned.notANumber);  // null (NaN converted to null!)

```

---

