# React Capture Phase

React provides capture handlers.

```js
<div
  onClickCapture={() => console.log("Capture")}
  onClick={() => console.log("Bubble")}
>
  <button>Click</button>
</div>
```

Output:

```text
Capture
Bubble
```

---
