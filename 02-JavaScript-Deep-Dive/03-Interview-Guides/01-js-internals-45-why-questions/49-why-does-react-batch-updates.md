# Why does React batch updates?

## **4. Why does React batch updates?**

React batches multiple state updates to reduce unnecessary rendering work.

```javascript
function handleClick() {
  setName("React");
  setAge(20);
  setActive(true);
}
```

Instead of rendering separately for every setter, React can process these updates together.

Benefits:

- Fewer render passes.
- Less reconciliation work.
- Better UI responsiveness.

React 18 and later support automatic batching in more situations, including Promise callbacks and timers when using modern roots.

