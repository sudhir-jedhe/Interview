# Solution 2: Pass a Stable Prop from the Parent Component

#### Solution 2: Pass a Stable Prop from the Parent Component

Define the empty array outside the parent or pass a stable reference down:

```js
const EMPTY_PLAYERS = [];

function App() {
  return <Score players={EMPTY_PLAYERS} />;
}
```

---
