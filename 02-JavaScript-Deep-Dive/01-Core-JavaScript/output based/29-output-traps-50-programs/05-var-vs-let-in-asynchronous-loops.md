# var vs. let in Asynchronous Loops (4.26.24 AM.jpg)

### 5. `var` vs. `let` in Asynchronous Loops (`4.26.24 AM.jpg`)

```javascript
for (var i = 0; i < 4; i++) {
  setTimeout(() => console.log(i), 5);
}

for (let i = 0; i < 4; i++) {
  setTimeout(() => console.log(i), 5);
}

```

* **`var i` Loop:** Shares a single function/global scoped variable `i`. By the time the timers fire, `i` has incremented to `4` $\rightarrow$ logs `4` four times.
* **`let i` Loop:** Creates a new lexical binding for `i` in each iteration $\rightarrow$ logs `0, 1, 2, 3`.
* **Output:**

```text
4
4
4
4
0
1
2
3

```

---

