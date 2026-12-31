# Two-Way Data Binding (Simple model())

### 154. Two-Way Data Binding (Simple `model()`)

Synchronizes state updates between an input element's value and a state object.

```javascript
function model(state, element) {
  element.value = state.value;

  Object.defineProperty(state, 'value', {
    get() {
      return element.value;
    },
    set(newVal) {
      element.value = newVal;
    },
    configurable: true
  });

  element.addEventListener('input', (e) => {
    state.value = e.target.value;
  });
}

```

---

