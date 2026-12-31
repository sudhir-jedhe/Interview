# setTimeout inside a for loop

### 14. `setTimeout` inside a `for` loop

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

```

* **Output**: `3, 3, 3`
* **Why**: `var` is function-scoped. The loop finishes synchronously, leaving `i = 3`. Later, when the `setTimeout` callbacks execute from the task queue, all three closures reference the exact same global/function-scoped `i`.
* **Fix**: Use `let` instead of `var`. `let` creates a distinct lexical environment binding for each iteration of the loop, outputting `0, 1, 2`.

---

