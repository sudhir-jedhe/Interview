Use **Flexbox** to center a child element horizontally and vertically inside its parent container.

```css
.parent {
  display: flex;
  justify-content: center; /* Horizontal center */
  align-items: center;     /* Vertical center */
  height: 300px;
  border: 1px solid black;
}
```

```javascript
function App() {
  return (
    <div className="parent">
      <div className="child">
        I am centered!
      </div>
    </div>
  );
}
```

**Explanation:**

- `display: flex` – enables Flexbox.
- `justify-content: center` – centers horizontally.
- `align-items: center` – centers vertically.
- `height: 300px` – gives the parent a height so vertical centering is visible.

<details><summary>Show Expected Output</summary>


**I am centered!**

**Senior interview tip:** You can also achieve this using CSS Grid:

```css
.parent {
  display: grid;
  place-items: center;
  min-height: 300px;
}
```

`place-items: center` is a concise way to center content in both directions.

Yes! There are several ways to center a child element horizontally and vertically without using Flexbox.


</details>

## **1. CSS Grid – **`place-items`

```css
.parent {
  display: grid;
  place-items: center;
  height: 300px;
}
```

**Best for:** Simple horizontal and vertical centering.

## **2. Absolute Position + Transform**

```css
.parent {
  position: relative;
  height: 300px;
}

.child {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

**How it works:**

- `top: 50%` moves the child's top edge to the parent's vertical center.
- `left: 50%` moves its left edge to the parent's horizontal center.
- `translate(-50%, -50%)` shifts it back by half its own dimensions.

**Best for:** Modals, overlays and floating elements.

## **3. CSS Grid – Margin Auto**

```css
.parent {
  display: grid;
  height: 300px;
}

.child {
  margin: auto;
}
```

**Best for:** Centering a single child element.

## **4. Table Cell Method**

```css
.parent {
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  width: 500px;
  height: 300px;
}
```

**Best for:** Legacy CSS layouts. Not generally recommended for modern layouts.

## **5. Absolute Position + Inset + Margin Auto**

```css
.parent {
  position: relative;
  height: 300px;
}

.child {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 150px;
  height: 50px;
}
```

**Best for:** Centering a child with known dimensions.

## **Quick comparison**

| Method                 | Horizontal | Vertical | Recommendation   |
| ---------------------- | ---------- | -------- | ---------------- |
| Flexbox                | Yes        | Yes      | Excellent        |
| Grid `place-items`     | Yes        | Yes      | Excellent        |
| Absolute + Transform   | Yes        | Yes      | Overlays         |
| Grid + margin auto     | Yes        | Yes      | Simple layouts   |
| Table Cell             | Yes        | Yes      | Legacy only      |
| Absolute + margin auto | Yes        | Yes      | Fixed dimensions |

**Senior React interview tip:** If asked to center a modal, use absolute positioning or a full-screen Grid/Flexbox container. For normal page layouts, prefer Flexbox or Grid because they are responsive and easier to maintain.
