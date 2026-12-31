## **36. Why are generators useful?**

Generators can pause and resume execution.

They use `function*` and `yield`.

```javascript
function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

const iterator = numbers();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

Generators are useful for:

- Lazy iteration.
- Custom iterators.
- Processing large sequences.
- Controlling execution flow.
- Some state-machine implementations.

Unlike ordinary functions, they don't execute their entire body immediately when called.

# **7. JavaScript Language Features and Type System**

