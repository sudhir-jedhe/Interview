# Normal CSS Specificity

Outside Shadow DOM:

```css
button {
  color: blue;
}
```

Specificity:

```text
0-0-1
```

---

```css
.container button {
  color: red;
}
```

Specificity:

```text
0-1-1
```

The browser compares specificity and applies the most specific rule.

---

