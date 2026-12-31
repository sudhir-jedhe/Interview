# 4. Reflow vs Repaint

---

## Reflow (Layout)

Reflow occurs when layout changes.

Examples:

```js
element.style.width = "400px";

element.style.height = "300px";
```

Browser recalculates:

```text
Position
Width
Height
Layout
```

---

## Repaint

Visual changes only.

```js
element.style.color = "red";
```

No layout changes.

Browser updates:

```text
Color
Border
Background
```

---

## Cost

```text
Reflow
  ↓
Expensive

Repaint
  ↓
Less Expensive
```

---

## Interview Example

### Causes Reflow

```js
element.style.width = "200px";
```

### Causes Repaint Only

```js
element.style.background = "red";
```

---

## Layout Thrashing

Bad:

```js
for (let i = 0; i < 1000; i++) {
  element.style.width = i + "px";

  element.offsetWidth;
}
```

Every iteration:

```text
Write
Read
Write
Read
```

Forces repeated layouts.

---

## Better

```js
requestAnimationFrame(() => {
  element.style.width = "500px";
});
```

---

# 5. HTTP/1.1 vs HTTP/2

---

