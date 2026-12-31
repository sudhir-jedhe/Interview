# Two-Way Data Binding

**154. Two-Way Data Binding**

```javascript
function model(state, element) {
  element.value = state.value;
  Object.defineProperty(state, "value", {
    get: () => element.value,
    set: (val) => {
      element.value = val;
    },
  });
  element.addEventListener("input", (e) => {
    state.value = e.target.value;
  });
}
```

