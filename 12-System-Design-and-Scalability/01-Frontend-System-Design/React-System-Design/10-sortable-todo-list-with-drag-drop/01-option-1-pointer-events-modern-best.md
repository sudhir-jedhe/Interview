# Option 1: Pointer Events (Modern & Best)

## Option 1: Pointer Events (Modern & Best)

`pointerdown`, `pointermove`, and `pointerup` work for:

```txt
Mouse
Touch
Stylus
```

---

## State

```js
const [dragIndex, setDragIndex] = useState(null);
```

---

## Pointer Events

```js
function handlePointerDown(index) {
  setDragIndex(index);
}

function handlePointerEnter(index) {
  if (dragIndex === null || dragIndex === index) {
    return;
  }

  const updated = [...todos];

  const [item] = updated.splice(dragIndex, 1);

  updated.splice(index, 0, item);

  setDragIndex(index);
  setTodos(updated);
}

function handlePointerUp() {
  setDragIndex(null);
}
```

---

## Bind Events

```js
<li
  onPointerDown={() => handlePointerDown(index)}
  onPointerEnter={() => handlePointerEnter(index)}
  onPointerUp={handlePointerUp}
>
  {todo.text}
</li>
```

---

## Add CSS

```css
.todo-item {
  touch-action: none;
}
```

`touch-action: none` prevents page scrolling while dragging.

---

## Result

Works on:

```txt
Desktop
Android
iOS
Tablet
Stylus
```

---
