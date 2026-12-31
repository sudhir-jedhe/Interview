# 2. What Triggers Reflow (Layout)?

Reflow occurs when the browser must recalculate:

```text
Position
Width
Height
Coordinates
Layout of other elements
```

Because layout changes can affect neighbouring nodes.

---

## Common Reflow Triggers

### 1. Adding/Removing DOM Elements

```javascript
parent.appendChild(div);
```

```javascript
element.remove();
```

Browser must recalculate layout.

---

### 2. Changing Element Size

```javascript
element.style.width = "500px";
```

```javascript
element.style.height = "200px";
```

---

### 3. Changing Font Properties

```javascript
element.style.fontSize = "20px";
```

Text dimensions change.

---

### 4. Window Resize

```javascript
window.onresize;
```

Responsive calculations must run again.

---

### 5. Reading Layout Properties

These force the browser to calculate layout immediately:

```javascript
element.offsetWidth;
element.offsetHeight;
element.clientWidth;
element.getBoundingClientRect();
```

This is called:

```text
Forced Synchronous Reflow
```

and is a major performance issue.

---

## Layout Thrashing

Bad Example:

```javascript
for (let i = 0; i < 1000; i++) {
  element.style.width = i + "px";

  console.log(element.offsetWidth);
}
```

Each read forces layout.

```text
Write
Read
Write
Read
Write
Read
```

1000 expensive recalculations.

---

## Cost of Reflow

```text
Low
 ↓
Single Element

High
 ↓
Entire Page Layout
 ↓
Nested Components
 ↓
Complex Tables
```

---

