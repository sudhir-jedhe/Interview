# Duplicate Key Aliasing in Destructuring (10.47.09 PM.png)

### 4. Duplicate Key Aliasing in Destructuring (`10.47.09 PM.png`)

```javascript
let { x, x: y } = { x: 2 };

console.log('x=', x);
console.log('y=', y);

```

* **Explanation:** `x` extracts `{ x: 2 }` into variable `x` ($2$). `x: y` extracts the same source key `x` and assigns it to variable `y` ($2$).
* **Output:**

```text
x= 2
y= 2

```

---

