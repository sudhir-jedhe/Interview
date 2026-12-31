# 3. What Triggers Repaint?

Repaint happens when:

```text
Visual appearance changes
BUT
Layout remains same
```

---

## Examples

### Text Colour

```javascript
element.style.color = "red";
```

---

### Background Colour

```javascript
element.style.background = "blue";
```

---

### Border Colour

```javascript
element.style.borderColor = "green";
```

---

### Visibility

```javascript
element.style.visibility = "hidden";
```

Layout remains reserved.

Only paint changes.

---

## Reflow vs Repaint

| Operation              | Reflow | Repaint |
| ---------------------- | ------ | ------- |
| Width Change           | ✅     | ✅      |
| Height Change          | ✅     | ✅      |
| Font Size Change       | ✅     | ✅      |
| Background Colour      | ❌     | ✅      |
| Text Colour            | ❌     | ✅      |
| Layout Position Change | ✅     | ✅      |

---

## Important Rule

Every reflow causes:

```text
Reflow
   ↓
Repaint
```

But:

```text
Repaint
```

does NOT necessarily cause:

```text
Reflow
```

---

