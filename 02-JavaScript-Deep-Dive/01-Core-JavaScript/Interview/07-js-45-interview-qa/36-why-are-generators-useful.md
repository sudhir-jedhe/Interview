# Why are generators useful?

#### 36. Why are generators useful?

Generator functions (`function*`) can **pause execution (`yield`) and resume execution (`next()`)** on demand while maintaining their internal lexical state across yields.

They allow developers to build custom iterators, lazy-evaluated infinite data streams, and stateful saga control flows.

```javascript
function* infiniteIdGenerator() {
  let id = 1;
  while (true) {
    yield `ID_${id++}`;
  }
}

const gen = infiniteIdGenerator();
console.log(gen.next().value); // ID_1
console.log(gen.next().value); // ID_2

```

---

