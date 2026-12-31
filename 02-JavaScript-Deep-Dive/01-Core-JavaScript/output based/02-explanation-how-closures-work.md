# Explanation How Closures Work

```js
function outer() {
          var x = 1;
     function inner() {
        console.log(x);
     }
       x = 2;
      return inner;
}
const result = outer();
result();
```

The output of this code is:

```text
2

```

---

### Explanation: How Closures Work

1. When `outer()` executes, `var x` is initialized to `1`.
2. The function `inner` is declared. It creates a **closure** over `outer`'s lexical environment (a reference to the variable `x`, not a copy of its value at the time of definition).
3. `x = 2` reassigns the variable `x` before `outer` returns.
4. `outer()` returns the `inner` function reference and assigns it to `result`.
5. When `result()` is called, `inner` looks up `x` in its captured closure scope and finds the current value: **`2`**.
