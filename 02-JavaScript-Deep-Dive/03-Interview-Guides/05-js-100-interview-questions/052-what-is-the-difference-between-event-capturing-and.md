# Question 52: What is the difference between event capturing and event bubbling in the DOM?

### Question 52: What is the difference between event capturing and event bubbling in the DOM?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** During **capturing**, an event travels downward from `window`/`document` through ancestors to the target; during **bubbling**, it travels back upward from the target to ancestors—which is the default phase for `addEventListener`.
- **Detailed Explanation:**
- DOM event flow follows three phases: **1. Capture Phase** $\rightarrow$ **2. Target Phase** $\rightarrow$ **3. Bubble Phase**.
- Register a capture listener using `el.addEventListener('click', fn, { capture: true })`.
- Note that certain events (like `focus`, `blur`, and `scroll` on elements) do not bubble (though `focusin`/`focusout` do).

- **Example:**

```javascript
parent.addEventListener("click", () => console.log("1. Capture"), true);
child.addEventListener("click", () => console.log("2. Target"));
parent.addEventListener("click", () => console.log("3. Bubble"));
```

- **Interview Map:** Keep **propagation order** (capture $\rightarrow$ target $\rightarrow$ bubble) distinct from **default browser actions** (like link navigation).

---

