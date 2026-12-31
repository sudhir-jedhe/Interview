# 2 Possible Solutions to Repeat a String n Times (10.51.36 PM.png)

### 6. 2 Possible Solutions to Repeat a String `n` Times (`10.51.36 PM.png`)

```javascript
const input = "JS";
const count = 5;

// Solution 1: Built-in String.prototype.repeat()
const way1 = input.repeat(count);

// Solution 2: Array constructor + join()
const way2 = Array(count + 1).join(input);
// or: Array.from({ length: count }, () => input).join('');

console.log(way1); // "JSJSJSJSJS"

```

---

