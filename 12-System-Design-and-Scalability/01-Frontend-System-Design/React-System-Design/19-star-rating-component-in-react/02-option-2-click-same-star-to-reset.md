### Option 2: Click Same Star to Reset

If user clicks the currently selected star, reset it to 0.

Very intuitive UX.

Example:

```txt
Current Rating = 3
Click Star 3 → Reset to 0
```

---

## Reset Logic Inside Component

```jsx
function handleClick(newValue) {
  if (readOnly) return;

  if (value === newValue) {
    onChange(0);
  } else {
    onChange(newValue);
  }
}
```

---

## Reset Button UI

```jsx
{
  value > 0 && !readOnly && (
    <button className="reset-btn" onClick={() => onChange(0)}>
      Reset
    </button>
  );
}
```

---

## CSS

```css
.reset-btn {
  background: transparent;
  border: 1px solid #d1d5db;

  padding: 4px 10px;
  border-radius: 6px;

  cursor: pointer;
  color: #374151;

  font-size: 14px;
}

.reset-btn:hover {
  background: #f3f4f6;
}
```

---

## Behaviour

```txt
Value = 4
      ↓
Click Reset
      ↓
Value = 0

Or

Value = 3
      ↓
Click Star 3
      ↓
Value = 0
```

---

## Keyboard Reset

Extend keyboard handler:

```jsx
case "Delete":
case "Backspace":

  onChange(0);
  break;
```

Very useful for accessibility.

---

## Confirm Reset (Optional)

For destructive actions:

```jsx
function handleReset() {
  const confirmed = window.confirm("Reset rating?");

  if (confirmed) {
    onChange(0);
  }
}
```

---

# 2. Read-Only Mode

## Why?

Display existing ratings without user interaction.

Examples:

```txt
Product Cards
Reviews List
Restaurant Ratings
Movie IMDb Rating
Course Rating
User Testimonial
```

Users must **see, not click**.

---

## Approach

Add a `readOnly` prop.

When true:

✅ Hover disabled

✅ Click disabled

✅ Keyboard disabled

✅ Focus visible removed

✅ Cursor changed

✅ Reset button hidden

---

## Read-Only Logic

Already partially built in previous code:

```jsx
if (readOnly) return;
```

---

## Usage Example

```jsx
<StarRating value={4.2} readOnly />
```

Displays:

```txt
★★★★☆
```

Not interactive.

---

## Read-Only Behaviour

```txt
Hover → nothing happens
Click → nothing happens
Keyboard → disabled
Focus → optional
```

---

## Cursor Update

```jsx
style={{
  cursor: readOnly
    ? "default"
    : "pointer"
}}
```

---

## Prevent Focus Ring

```jsx
tabIndex={readOnly ? -1 : 0}
```

Removes tab focus.

---

## Hide Reset Button

```jsx
{
  value > 0 && !readOnly && <button>Reset</button>;
}
```

---

## Prevent Keyboard Handling

```jsx
onKeyDown={
  readOnly
    ? undefined
    : handleKeyDown
}
```

---

## Best Practice: Show Average Rating

Common product-card usage:

```jsx
<StarRating
  value={3.5}
  allowHalf
  readOnly
/>

<p>
  3.5 out of 5 (240 reviews)
</p>
```

---

## Optional Tooltip

Show info on hover in read-only mode:

```jsx
<div title={`Average rating: ${value}`}>
  <StarRating value={value} readOnly />
</div>
```

---

# Full Enhanced Component

```jsx
import { useState } from "react";

export default function StarRating({
  value = 0,
  onChange,
  max = 5,
  size = 24,
  readOnly = false,
  allowHalf = false,
  showReset = true,
}) {
  const [hover, setHover] = useState(0);

  const displayValue = hover || value;

  function handleClick(newValue) {
    if (readOnly) return;

    if (value === newValue) {
      onChange(0);
    } else {
      onChange(newValue);
    }
  }

  function handleKeyDown(event) {
    if (readOnly) return;

    const step = allowHalf ? 0.5 : 1;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();

        onChange(Math.min(value + step, max));
        break;

      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();

        onChange(Math.max(value - step, 0));
        break;

      case "Home":
        onChange(0);
        break;

      case "End":
        onChange(max);
        break;

      case "Delete":
      case "Backspace":
        onChange(0);
        break;

      default:
        break;
    }
  }

  return (
    <div
      className="star-rating"
      role="slider"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      tabIndex={readOnly ? -1 : 0}
      onKeyDown={handleKeyDown}
      style={{
        cursor: readOnly ? "default" : "pointer",
      }}
    >
      {Array.from({ length: max }, (_, index) => {
        const starIndex = index + 1;

        const filled = starIndex <= displayValue;

        return (
          <span
            key={starIndex}
            onMouseEnter={() => !readOnly && setHover(starIndex)}
            onMouseLeave={() => !readOnly && setHover(0)}
            onClick={() => handleClick(starIndex)}
            style={{
              fontSize: size,
              color: filled ? "#facc15" : "#e5e7eb",
            }}
          >
            ★
          </span>
        );
      })}

      {showReset && !readOnly && value > 0 && (
        <button className="reset-btn" onClick={() => onChange(0)}>
          Reset
        </button>
      )}
    </div>
  );
}
```

---

# Usage Examples

## Editable

```jsx
<StarRating value={rating} onChange={setRating} allowHalf />
```

---

## Read-Only

```jsx
<StarRating value={4.2} readOnly allowHalf />
```

---

## Reset Only

```jsx
<StarRating value={rating} onChange={setRating} showReset />
```

---

# Behaviour Flow

## Reset

```txt
Rating = 4
      ↓
Click Reset OR Press Delete
      ↓
Rating = 0
```

---

## Read-Only

```txt
Rating = 3.5
      ↓
Hover → No effect
Click → No effect
Keyboard → Disabled
```

---

# Senior React Interview Answer

> For a production-ready star rating component, I add two important features. First, a **reset mechanism** that allows the user to clear their rating either by clicking a Reset button, pressing Delete/Backspace on the keyboard, or clicking the same star again — offering intuitive UX consistent with Amazon and Zomato. Second, a **read-only mode** which disables all mouse, click, and keyboard interactions, updates the cursor, removes focus states, and hides the Reset button. This mode is essential for displaying static ratings on product cards or review lists. Combined with half-star support, keyboard accessibility, and async submission, this component becomes a fully accessible, reusable, and production-grade rating widget suitable for enterprise applications.
