# Hard Binding Immutability: bind() vs. call() (10.49.58 PM.png)

### 9. Hard Binding Immutability: `bind()` vs. `call()` (`10.49.58 PM.png`)

```javascript
const bird = { name: '🐥' };
const animal = { name: '🦁' };

function show() {
  console.log(this.name);
}

const objShow = show.bind(bird);
objShow.call(animal);

```

* **Core Concept:** Once a function is bound via `.bind()`, its `this` context is permanently locked to the first target (`bird`). Subsequent attempts to override `this` with `.call()` or `.apply()` are ignored.
* **Output:** `'🐥'`

Here are the explanations and answers for this set of questions:

---

