# Generator Functions and yield Execution (4.20.46 AM.png)

### 3. Generator Functions and `yield` Execution (`4.20.46 AM.png`)

```javascript
function* generatorFn(i) {
  console.log('A');
  yield i;
  console.log('B');
  yield i * 2;
}

const gen = generatorFn(10);
console.log(gen.next().value);
console.log(gen.next().value);

```

* **First `gen.next()`:** Runs up to the first `yield` $\rightarrow$ Logs `'A'`, yields `10` $\rightarrow$ Logs `10`.
* **Second `gen.next()`:** Resumes after the first `yield` $\rightarrow$ Logs `'B'`, yields $10 \times 2 = 20$ $\rightarrow$ Logs `20`.
* **Output:**

```text
A
10
B
20

```

---

