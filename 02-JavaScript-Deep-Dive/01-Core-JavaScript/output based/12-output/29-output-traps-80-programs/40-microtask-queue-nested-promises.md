# Microtask Queue & Nested Promises (9.01.33 PM.png)

### 2. Microtask Queue & Nested Promises (`9.01.33 PM.png`)

```javascript
new Promise((resolve) => {
  resolve("🥚");
  Promise.resolve().then(() => {
    console.log("🐥");
  });
}).then((data) => {
  console.log(data);
});

```

* **Execution Order:**

1. The outer promise resolves synchronously with `"🥚"`. Its `.then()` handler (`console.log(data)`) is scheduled as **Microtask 1**.
2. Next, `Promise.resolve().then(...)` schedules its callback (`console.log("🐥")`) as **Microtask 2**.
3. Microtasks run in FIFO (First-In, First-Out) order:

* Microtask 1 runs $\rightarrow$ Logs: `🥚`
* Microtask 2 runs $\rightarrow$ Logs: `🐥`

* **Output:**

```text
🥚
🐥

```

---

