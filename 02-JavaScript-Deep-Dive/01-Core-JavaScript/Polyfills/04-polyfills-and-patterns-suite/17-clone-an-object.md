# Clone an Object

### 17. **Clone an Object**

You can clone objects using methods like `Object.assign()`, `JSON.parse()` and `JSON.stringify()`, or `structuredClone()`.

#### Example

```javascript
const original = { a: 1, b: 2 };

// Using Object.assign
const clone1 = Object.assign({}, original);

// Using spread operator
const clone2 = { ...original };

// Using JSON methods (deep clone)
const clone3 = JSON.parse(JSON.stringify(original));

console.log(clone1, clone2, clone3);
```

---

