# 5. CSS Containment

## Problem

Without containment:

```text
Change Child
↓
Browser Unsure Impact
↓
Recalculate Parent
↓
Recalculate Siblings
↓
Recalculate Large DOM Area
```

---

## CSS Containment

```css
.card {
  contain: layout;
}
```

Tells browser:

> Changes inside this element stay inside this element.

---

## Types

### Layout Containment

```css
contain: layout;
```

Isolates layout calculations.

---

### Paint Containment

```css
contain: paint;
```

Limits repaint region.

---

### Content Containment

```css
contain: content;
```

Combines several containment rules.

---

### Strict Containment

```css
contain: strict;
```

Maximum isolation.

---

## Example

```css
.sidebar {
  contain: layout paint;
}
```

Now:

```text
Sidebar Changes
↓
Only Sidebar Recalculated
```

Instead of:

```text
Entire Page Recalculated
```

This significantly reduces rendering work on large applications. [7](https://modern-css-layouts.com/css-only-micro-interactions-animations/performance-gpu-acceleration/optimizing-css-animations-for-60fps/)

---

