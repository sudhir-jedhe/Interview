# Solution 1: Partial application

### **Solution 1: Partial application**

```javascript
const multiplyBy3 = value => multiply(value, 3);

const pipeline = pipe(
  value => add(value, 5),
  multiplyBy3
);

console.log(pipeline(10));
// 45
```

Execution:

```plaintext
10
 |
 v
add(10, 5) = 15
 |
 v
multiply(15, 3) = 45
```

