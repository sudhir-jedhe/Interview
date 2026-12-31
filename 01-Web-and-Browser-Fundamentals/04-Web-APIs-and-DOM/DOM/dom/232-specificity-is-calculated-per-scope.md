# Specificity Is Calculated Per Scope

Think of Shadow DOM as creating:

```text
Page CSS Scope
```

and

```text
Shadow CSS Scope
```

independently.

---

## Without Shadow DOM

```css
button {
}
.container button {
}
#main button {
}
```

All rules compete.

---

## With Shadow DOM

```text
Global Scope
   ↓
Cannot compete directly with
   ↓
Shadow Scope
```

Most global selectors never enter the competition because they cannot reach inside the shadow tree.

---

